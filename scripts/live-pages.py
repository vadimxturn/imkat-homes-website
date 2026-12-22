#!/usr/bin/env python3
"""Service, list and landing pages as components: one component per section, shared by every page that has it.

  python3 scripts/live-pages.py generate   writes the components (components/sections/live/<family>/) and the pages' data
                                           (content/live-pages/<family>/). Run it when a page has a section, widget or
                                           class the components do not draw, or a page type is added
  python3 scripts/live-pages.py extract    writes only the data, after a stored copy changed. Stops when the components
                                           do not draw the page

scripts/livepages/families.json names each family's pages; sections.json names the sections (Elementor id -> name; new
ones are named after their heading, change the name there). The pages are read as the site would draw them from the
stored copies (scripts/livepages/page-html.mjs): main site, Reno and the four offices.
  - A section's component is the union of that section on all pages; parts only some pages have are drawn when the page
    has data for them. Three or more equal neighbours (cards, steps) become one list.
  - WordPress copies a section with new ids: it is drawn by the same component, and the ids are the page's data ("ids").
    A section that pages of two families have is in components/sections/live/common/.
  - Every widget is read into data by scripts/citypages/widgets.py and scripts/livepages/blocks.py.
  - The main page holds its whole content; its Reno and office copies only what they say otherwise ("like").
  - The questions and reviews blocks use the components of components/sections/shared/; the sections of the client's own
    design ("imk-…") those of components/sections/client/, read by scripts/livepages/client.py.
"""
import collections, hashlib, json, re, subprocess, sys
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from citypages import widgets as W  # noqa: E402
from livepages import blocks, client  # noqa: E402

W.PHOTO_ATTRS.append('fetchpriority')
FAMILIES = json.loads((ROOT / 'scripts/livepages/families.json').read_text())
COMPONENTS = ROOT / 'components/sections/live'
NAMES = ROOT / 'scripts/livepages/sections.json'
CONTAINERS = ('box', 'carousel', 'template', 'section', 'column', 'offCanvas', 'tabs')
# the component of each container kind but the plain box
CONTAINER = {'carousel': 'Carousel', 'template': 'Template', 'section': 'Section', 'column': 'Column', 'offCanvas': 'OffCanvas', 'tabs': 'Tabs'}
SITES = ['', 'reno', 'walnut-creek', 'san-jose', 'sacramento', 'bay-area']
REVIEWS_TEMPLATE = '1442'
COMPONENT = {'heading': 'Heading', 'text': 'Text', 'image': 'Image', 'button': 'Button', 'iconList': 'IconList', 'counter': 'Counter', 'iconBox': 'IconBox',
             'icon': 'Icon', 'html': 'HtmlBlock', 'reviews': 'Reviews', 'models': 'Models', 'projectGrid': 'ProjectGrid', 'cityProjects': 'CityProjects',
             'accordion': 'Accordion', 'calculator': 'Calculator', 'cityDirectory': 'CityDirectory'}
BOX = 'e-con-full e-flex e-con e-child'
DEFAULT_WT = {'Heading': 'heading', 'Text': 'text-editor', 'Image': 'image', 'Button': 'button', 'IconList': 'icon-list', 'Counter': 'counter',
              'IconBox': 'icon-box', 'Icon': 'icon', 'HtmlBlock': 'html', 'Accordion': 'nested-accordion'}
DEFAULT_WT['FaqList'] = 'nested-accordion'
WIDGET_CLASS = {c: DEFAULT_WT.get(c, 'shortcode') for c in COMPONENT.values()} | {'Accordion': 'n-accordion', 'FaqList': 'n-accordion'}
TS_TYPE = {'heading': 'HeadingData', 'text': 'Html', 'image': 'ImageData', 'button': 'ButtonData', 'iconList': 'IconListData', 'counter': 'CounterData',
           'iconBox': 'IconBoxData', 'icon': 'IconData', 'html': 'Html', 'reviews': 'ReviewsData', 'models': 'ModelsData', 'projectGrid': 'ProjectGridData',
           'cityProjects': 'CityProjectsData', 'accordion': 'AccordionData', 'calculator': 'CalculatorData', 'cityDirectory': 'CityDirectoryData'}
NAME = {'heading': 'title', 'text': 'text', 'image': 'photo', 'button': 'button', 'iconList': 'list', 'iconBox': 'card', 'icon': 'icon', 'counter': 'counter',
        'html': 'html', 'accordion': 'questions', 'reviews': 'reviews', 'models': 'models', 'projectGrid': 'projects', 'cityProjects': 'projects',
        'calculator': 'calculator', 'cityDirectory': 'cities'}

TS_TYPE['link'], NAME['link'] = 'LinkTo', 'link'
# what a container holds of its own: the link of a box, the label of a slide-in panel, the titles of tabs
TS_TYPE['offCanvas'], NAME['offCanvas'] = 'OffCanvasData', 'panel'
TS_TYPE['tabs'], NAME['tabs'] = 'TabsData', 'tabs'
for _kind, (_read, _component, _type, _field) in blocks.BLOCKS.items():
    W.KINDS[_kind], COMPONENT[_kind], TS_TYPE[_kind], NAME[_kind] = (_read, None), _component, _type, _field
    WIDGET_CLASS.setdefault(_component, 'shortcode')
for _type, _kind in blocks.WIDGETS.items():
    WIDGET_CLASS[blocks.BLOCKS[_kind][1]] = DEFAULT_WT[blocks.BLOCKS[_kind][1]] = _type


def stop(msg):
    sys.exit(f'live-pages: {msg}')


class Unreadable(Exception):
    """A page holds something no reader knows yet: it stays drawn from its stored copy"""


TABS_LABEL = 'Tabs. Open items with Enter or Space, close with Escape and navigate using the Arrow keys.'
SECTION_INNER = {'section': 'elementor-container elementor-column-gap-default', 'column': 'elementor-widget-wrap elementor-element-populated'}
# the classes Elementor puts before a section's or column's id; a column's width (elementor-col-N) stays in its own ones
SECTION_LEAD = {'section': ['elementor-section', 'elementor-top-section'], 'column': ['elementor-column', None, 'elementor-top-column']}


def own_classes(el, page):
    """An element's classes after "elementor-element elementor-element-<id>", in its order; a column's width first"""
    cls = [c for c in el['class'] if c != 'e-lazyloaded']  # a class the page script adds as a section comes near (components/WpPage.tsx)
    lead = SECTION_LEAD.get(el.get('data-element_type'), [])
    width = []
    for i, want in enumerate(lead):
        if want is None and cls[i].startswith('elementor-col-'):
            width = [cls[i]]
        elif cls[i] != want:
            raise Unreadable(f'{page}: {el["data-id"]} has the classes {" ".join(cls)}')
    rest = cls[len(lead):]
    if rest[:2] != ['elementor-element', f'elementor-element-{el["data-id"]}']:
        raise Unreadable(f'{page}: {el["data-id"]} has the classes {" ".join(cls)}')
    return ' '.join(width + rest[2:])


# ---------- reading ----------
class Node:
    """One container, carousel or widget of a section: on one page, or of all pages together (see merge)"""

    def __init__(self, el, page):
        self.id = el['data-id']
        self.wt = el.get('data-widget_type')
        self.cls = own_classes(el, page)
        self.settings = el.get('data-settings')
        self.anchor = el.get('id')  # what links on the page point to (#financing)
        self.anchors = {page: self.anchor}
        self.attrs = {k: v for k, v in el.attrs.items() if k not in ('class', 'id', 'alt', *(('href', 'target', 'rel') if el.name == 'a' else ()), 'data-id', 'data-settings', 'data-widget_type', 'data-e-type', 'data-element_type', 'data-wpr-lazyrender')}
        # a container's own look (a drawing as its background); a page can have another (content/live-pages "styles")
        self.style = self.attrs.pop('style', None)
        self.styles = {page: self.style}
        if self.style and self.wt:
            raise Unreadable(f'{page}: widget {self.id} has a style of its own')
        self.pages = {page}
        self.classes = {page: self.cls}
        self.set = {page: self.settings}
        self.values, self.children, self.images = {}, [], {page: el._images} if hasattr(el, '_images') else {}
        self.template, self.boxed = None, False  # a saved block's number, and whether it is in Elementor's older inner box
        self.video = None  # the empty box Elementor puts a background video in
        self.bare = False
        self.order = {}  # page -> the ids of the children, in its order
        if self.wt == 'nested-carousel.default':
            self.kind = 'carousel'
            for s in el.select('.swiper-wrapper > .swiper-slide'):
                self.children.append(Node(W.only(s), page))
        elif self.wt == 'off-canvas.default':
            # a panel that slides in (Elementor's off-canvas): its label is the page's
            self.kind = 'offCanvas'
            box = W.only(el, 'div', 'e-off-canvas')
            if {k: v for k, v in box.attrs.items() if k != 'aria-label'} != {'aria-hidden': 'true', 'aria-modal': 'true', 'class': ['e-off-canvas'], 'data-delay-child-handlers': 'true', 'id': f'off-canvas-{self.id}', 'inert': '', 'role': 'dialog'}:
                raise Unreadable(f'{page}: panel {self.id} has other options')
            overlay, main = W.kids(box)
            if overlay['class'] != ['e-off-canvas__overlay'] or W.kids(overlay):
                raise Unreadable(f'{page}: panel {self.id} without its overlay')
            if main.attrs != {'class': ['e-off-canvas__main']}:
                raise Unreadable(f'{page}: panel {self.id} without its main box')
            self.values[page] = {'label': box['aria-label']}
            self.children = [Node(c, page) for c in W.kids(W.only(main, 'div', 'e-off-canvas__content'))]
        elif self.wt == 'nested-tabs.default':
            # Elementor's tabs: the titles and the number Elementor gave the widget are the page's; one container per tab
            self.kind = 'tabs'
            box = W.only(el, 'div', 'e-n-tabs')
            number = box['data-widget-number']
            if box.attrs != {'aria-label': TABS_LABEL, 'class': ['e-n-tabs'], 'data-widget-number': number}:
                raise Unreadable(f'{page}: tabs {self.id} have other options')
            head, body = W.kids(box)
            if head.attrs != {'class': ['e-n-tabs-heading'], 'role': 'tablist'} or body.attrs != {'class': ['e-n-tabs-content']}:
                raise Unreadable(f'{page}: tabs {self.id} parts')
            titles = []
            for i, b in enumerate(W.kids(head), 1):
                tab = f'{number}{i}'
                if b.attrs != {'aria-controls': f'e-n-tab-content-{tab}', 'aria-selected': 'true' if i == 1 else 'false', 'class': ['e-n-tab-title'], 'data-tab-index': str(i),
                               'data-tab-title-id': f'e-n-tab-title-{tab}', 'id': f'e-n-tab-title-{tab}', 'role': 'tab', 'style': f'--n-tabs-title-order: {i};', 'tabindex': '0' if i == 1 else '-1'}:
                    raise Unreadable(f'{page}: tab title {i} of {self.id}')
                titles.append(blocks.text_of(W.only(b, 'span', 'e-n-tab-title-text')))
            panels = W.kids(body)
            if len(panels) != len(titles):
                raise Unreadable(f'{page}: tabs {self.id} without a container per title')
            for i, c in enumerate(panels, 1):
                tab = f'{number}{i}'
                want = {'aria-labelledby': f'e-n-tab-title-{tab}', 'data-tab-index': str(i), 'id': f'e-n-tab-content-{tab}', 'role': 'tabpanel', 'style': f'--n-tabs-title-order: {i};'}
                if {k: c.get(k) for k in want} != want or (c['class'][0] == 'e-active') != (i == 1):
                    raise Unreadable(f'{page}: tab {i} of {self.id}')
                for k in want:
                    del c[k]  # drawn by the tabs (components/sections/live/widgets.tsx)
                if i == 1:
                    c['class'] = c['class'][1:]
            self.values[page] = {'number': number, 'titles': titles}
            self.children = [Node(c, page) for c in panels]
        elif el.get('data-element_type') in ('section', 'column'):
            # Elementor's older layout: a section of columns, each in its fixed inner boxes
            self.kind = el['data-element_type']
            inner = W.only(el, 'div', SECTION_INNER[self.kind])
            self.children = [Node(c, page) for c in W.kids(inner)]
            if self.kind == 'section' and any(c.kind != 'column' for c in self.children):
                raise Unreadable(f'{page}: section {self.id} holds more than columns')
        elif self.wt == 'template.default':
            # a block saved in WordPress and shown on several pages
            self.kind = 'template'
            box = W.only(el)
            self.boxed = box['class'] == ['elementor-widget-container']
            root = W.only(W.only(box, 'div', 'elementor-template') if self.boxed else box)
            self.template = root['data-elementor-id']
            if root['data-elementor-type'] != 'container' or root['class'] != ['elementor', f'elementor-{self.template}']:
                raise Unreadable(f'{page}: saved block {self.id}')
            self.children = [Node(c, page) for c in W.kids(root)]
        elif self.wt:
            self.kind = blocks.kind_of(el)
            if self.kind == 'faqList':
                # the client's questions in the widget that holds Elementor's own accordion on other pages: another part
                # of the section, drawn with the same Elementor id (the page's id ends at "-")
                self.id += '-list'
            if self.kind not in W.KINDS:
                raise Unreadable(f'{page}: widget {self.id} is {self.kind}')
            parse, render = W.KINDS[self.kind]
            try:
                data = parse(el)
            except W.Mismatch as e:
                raise Unreadable(f'{page}: widget {self.id} ({self.kind}): {e}')
            if render and not W.same(render(data), W.raw_inner(el)):
                raise Unreadable(f'{page}: widget {self.id} ({self.kind}) does not come out of its data the same: {W.first_difference(W.raw_inner(el), render(data))}')
            self.values[page] = data
        else:
            self.kind = 'box'
            if el.name == 'a':
                self.values[page] = W.parse_link(el)
                # a link with no words is named after the page it opens (lib/seo.js nameLinks, as on the stored pages)
                self.bare = not el.get_text().strip() and not re.search(r'\balt="[^"]+"|aria-label|<title>', W.raw_inner(el))
            elif el.name != 'div':
                raise Unreadable(f'{page}: container {self.id} is a <{el.name}>')
            inside = W.kids(el)
            if 'e-con-boxed' in el['class']:
                if len(inside) != 1 or inside[0]['class'] != ['e-con-inner']:
                    raise Unreadable(f'{page}: boxed container {self.id} without its inner box')
                inside = W.kids(inside[0])
            if inside and inside[0].get('class') == ['elementor-background-video-container']:
                self.video = 'embed' if inside[0].select_one('.elementor-background-video-embed') else 'hosted'
                inside = inside[1:]
            for c in inside:
                if not c.get('data-id'):
                    raise Unreadable(f'{page}: {self.id} holds a <{c.name} class="{" ".join(c.get("class", []))}">')
                self.children.append(Node(c, page))
        if self.children:
            self.order[page] = [c.id for c in self.children]

    def shape(self):
        """What makes two nodes the same drawing, whatever their ids and content"""
        return (self.kind, self.wt, self.template, self.video, self.bare, self.anchor, self.cls, strip_ids(self.settings), tuple(sorted(self.attrs)), tuple(c.shape() for c in self.children))

    def walk(self):
        yield self
        for c in self.children:
            yield from c.walk()


def strip_ids(settings):
    return re.sub(r'"_id":"\w+"', '', settings) if settings else settings


def merge(all_, one):
    if (all_.kind, all_.wt, all_.video, all_.attrs) != (one.kind, one.wt, one.video, one.attrs):
        stop(f'{one.id} is {one.kind, one.wt, one.video, one.attrs} on {one.pages} and {all_.id}: {all_.kind, all_.wt, all_.video, all_.attrs} on {sorted(all_.pages)[0]}')
    all_.pages |= one.pages
    all_.classes.update(one.classes)
    all_.anchors.update(one.anchors)
    all_.styles.update(one.styles)
    all_.set.update(one.set)
    all_.values.update(one.values)
    all_.images.update(one.images)
    all_.order.update(one.order)
    at = 0
    ids = [c.id for c in all_.children]
    for c in one.children:
        if c.id in ids:
            at = ids.index(c.id) + 1
            merge(all_.children[at - 1], c)
        else:
            all_.children.insert(at, c)
            ids.insert(at, c.id)
            at += 1


def settle(node):
    """The class and settings most pages have are the component's; the others are the page's own"""
    node.cls = collections.Counter(node.classes.values()).most_common(1)[0][0]
    node.anchor = collections.Counter(node.anchors.values()).most_common(1)[0][0]
    node.style = collections.Counter(node.styles.values()).most_common(1)[0][0]
    node.settings = collections.Counter(node.set.values()).most_common(1)[0][0]
    for c in node.children:
        settle(c)


def align(one, all_, ids):
    """Finds `one` (with other ids) in the component's tree `all_`: ids[component id] = its id"""
    if (one.kind, one.wt, one.template, one.video, one.attrs, strip_ids(one.settings)) != (all_.kind, all_.wt, all_.template, all_.video, all_.attrs, strip_ids(all_.settings)):
        return False
    ids[all_.id] = one.id
    at = 0
    for c in one.children:
        while at < len(all_.children):
            trial = {}
            at += 1
            if align(c, all_.children[at - 1], trial):
                ids.update(trial)
                break
        else:
            return False
    return True


def rename(node, back, page):
    node.own, node.id = node.id, back[node.id]
    for c in node.children:
        rename(c, back, page)
    if node.children:
        node.order = {page: [c.id for c in node.children]}


def question_block(sec):
    """The site's own questions design, or None"""
    if 'imk-faq' not in sec.get('class', []):
        return None
    t = lambda s: W.WS.sub(' ', sec.select_one(s).get_text()).strip()  # noqa: E731
    btn = sec.select_one('.imk-faq__btn')
    btn_text = W.WS.sub(' ', ''.join(x for x in btn.find_all(string=True, recursive=False))).strip()
    return {'head': {'eyebrow': t('.imk-faq__eyebrow'), 'title': t('.imk-faq__title'), 'text': t('.imk-faq__text'),
                     'help': {'title': t('.imk-faq__help strong'), 'text': t('.imk-faq__help > span'), 'link': {'label': btn_text, 'href': btn['href']}}},
            'items': [{'question': W.WS.sub(' ', d.select_one('summary > span').get_text()).strip(), 'answerHtml': W.inner(d.select_one('.imk-faq__a'))} for d in sec.select('details')]}


def live_questions(sec):
    """The live site's questions block (components/sections/shared/LiveFaq.tsx), or None"""
    acc = sec.select('[data-widget_type^="nested-accordion"]')
    if len(acc) != 1 or len([n for n in sec.select('[data-widget_type]') if n.find_parent(attrs={'data-widget_type': True}) is None]) != 5:
        return None
    n = [sec] + [x for x in sec.select('[data-id]') if x.find_parent(attrs={'data-widget_type': True}) is None]
    if len(n) != 9:
        return None
    d = W.p_accordion(acc[0])
    button = W.p_button(n[6])
    ids = dict(zip(['section', 'aside', 'card', 'title', 'text', 'contact', 'button', 'list', 'accordion'], [x['data-id'] for x in n]))
    ids['items'] = [[i['item'], i['container'], i['widget']] for i in d['items']]
    faq = {'title': W.p_heading(n[3])['html'], 'text': W.inner(n[4]), 'contact': W.inner(n[5]), 'button': button['label'],
           'questions': [{'question': i['question'], 'answer': i['answer']} for i in d['items']], 'schema': d.get('schema', '')}
    return {'ids': ids, 'faq': faq, 'href': button['href'], **({'newTab': True} if button.get('target') == '_blank' else {}), **({'settings': sec['data-settings']} if sec.get('data-settings') else {})}


def reviews_block(sec):
    """The reviews: the saved template of the live site, or the site's own design; None when it is neither"""
    if 'imk-rev' in sec.get('class', []):
        return 'reviewsWall', {'text': W.WS.sub(' ', sec.select_one('.imk-rev__sub').get_text()).strip(), **({} if sec.select_one('.imk-rev__badge') else {'noBadge': True})}
    t = sec.select_one(f'[data-elementor-id="{REVIEWS_TEMPLATE}"]')
    if t is None:
        return None
    w = t.find_parent(attrs={'data-widget_type': True})
    if w is None or w.parent is not sec:
        return None
    slot = t.select_one('.elementor-shortcode')
    return 'liveReviews', {'ids': {'section': sec['data-id'], 'widget': w['data-id']}, 'text': W.inner(t.select_one('[data-id="b0d96b"]')), **({'filled': True} if slot.find(True) else {})}


def page_list(name):
    """(site, slug, address) of every page of a family; a slug is one name, or one per site where they differ"""
    out = []
    for entry in FAMILIES[name]['pages']:
        slugs = entry if isinstance(entry, dict) else {s: entry for s in SITES}
        main = next(iter(slugs.values()))
        out += [(s, main, f'/{s + "/" if s else ""}{slugs[s] + "/" if slugs[s] else ""}') for s in SITES if s in slugs]
    return out


def node_script(*args):
    return json.loads(subprocess.check_output(['node', str(ROOT / 'scripts/livepages/page-html.mjs'), *args], stderr=subprocess.DEVNULL))


def read_pages():
    known = set(node_script('--list'))
    paths = [(name, *p) for name in FAMILIES for p in page_list(name) if p[2] in known]
    html = node_script(*[p[3] for p in paths])
    pages, left = {}, {}
    for family, site, slug, path in paths:
        soup = BeautifulSoup(html[path], 'html.parser')
        top = soup.find_all(recursive=False)
        root = top[-1]
        if len(top) != 1 or not root.get('data-elementor-id'):
            left[path] = (f'not one Elementor page: {[x.name for x in top]}')
            continue
        for el in root.select('[data-rocket-location-hash]'):
            del el['data-rocket-location-hash']  # WP Rocket's own bookkeeping
        for el in root.select('.e-lazyloaded'):
            el['class'].remove('e-lazyloaded')  # the page script adds it as a section comes near (components/WpPage.tsx)
        for i, img in enumerate(root.find_all('img')):
            img._n = i
        for w in root.select('[data-widget_type]'):
            w._images = [i._n for i in w.find_all('img')]
        rec = {'family': family, 'slug': slug, 'site': site, 'tree': [],
               'root': {'id': root['data-elementor-id'], 'postType': root['data-elementor-post-type'], 'type': root['data-elementor-type'], 'cls': ' '.join(root['class']), **({'custom': root['data-imk-custom']} if root.get('data-imk-custom') else {})}}
        try:
            for sec in root.find_all(recursive=False):
                own = question_block(sec)
                if own:
                    rec['tree'].append(('faq', own))
                    continue
                shared = reviews_block(sec)
                if shared:
                    rec['tree'].append(shared)
                    continue
                own = client.read(sec)
                if own:
                    rec['tree'].append(own)
                    continue
                if sec.name == 'script' and sec.attrs == {'type': 'text/imkat-inline'}:
                    rec['tree'].append(('script', {'code': sec.string}))  # the page's own script, run by the site's script loader
                    continue
                if not sec.get('data-id'):
                    raise Unreadable(f'{path}: a section of its own: <{sec.name} class="{" ".join(sec.get("class", []))}">')
                live = live_questions(sec)
                if live:
                    rec['tree'].append(('liveFaq', live))
                    continue
                rec['tree'].append((sec['data-id'], Node(sec, path)))
        except (Unreadable, W.Mismatch, ValueError) as e:
            left[path] = str(e)
            continue
        pages[path] = rec
    if left:
        print(f'{len(left)} pages stay drawn from their stored copy:', *[f'  {p}: {why}' for p, why in left.items()], sep='\n')
    return pages


def single_ids(union, pages):
    """A part that stands in one container on some pages and in another on others is two parts of the component:
    the second gets the id "<id>-2" (the page's own id is what comes before the dash)"""
    seen = collections.Counter()

    def walk(node):
        for c in node.children:
            seen[c.id] += 1
            if seen[c.id] > 1:
                old, c.id = c.id, f'{c.id}-{seen[c.id]}'
                for p, order in node.order.items():
                    node.order[p] = [c.id if i == old and p in c.pages else i for i in order]
                for p in c.pages:
                    if old in pages[p].get('ids', {}):
                        pages[p]['ids'][c.id] = pages[p]['ids'][old]
            walk(c)
    seen[union.id] += 1
    walk(union)


def close_to(one, all_):
    """Whether a section is another one with other ids, not only a small part of it or one that looks otherwise: the ids"""
    ids = {}
    if not align(one, all_, ids):
        return None
    own, shared = {n.id: n for n in one.walk()}, {n.id: n for n in all_.walk()}
    same = sum(own[mine].cls == shared[its].cls for its, mine in ids.items())
    return ids if len(own) >= 0.75 * len(shared) and same >= 0.8 * len(own) else None


def unions(pages):
    """Section id -> the section of all pages that have it, under this id or others"""
    by_id, users = {}, collections.defaultdict(list)
    for p, rec in pages.items():
        for key, node in rec['tree']:
            if isinstance(node, Node):
                if key in by_id:
                    merge(by_id[key], node)
                else:
                    by_id[key] = copy_of(node)
                users[key].append(p)
    for u in by_id.values():
        settle(u)
    out = {}
    # the fullest section first: the others are drawn by leaving parts out
    for key in sorted(by_id, key=lambda k: (-len(list(by_id[k].walk())), -len(users[k]), k)):
        for sid, u in out.items():
            ids = None if set(users[sid]) & set(users[key]) else close_to(by_id[key], u)
            if not ids:
                continue
            for p in users[key]:
                rec = pages[p]
                i = next(i for i, (k, _) in enumerate(rec['tree']) if k == key)
                node = rec['tree'][i][1]
                rename(node, {v: k for k, v in ids.items()}, p)
                present = {n.id for n in node.walk()}
                rec.setdefault('ids', {}).update({k: v for k, v in ids.items() if k in present})
                rec['tree'][i] = (sid, node)
                merge(u, node)
            users[sid] += users[key]
            settle(u)
            break
        else:
            out[key] = by_id[key]
    for sid, u in out.items():
        single_ids(u, pages)
    return out, users


WEAK = set('a an and the of for in on to with your our we you is are it that this by from or at as be what why how who adu adus imkat homes'.split())


def name_sections(union, users, pages):
    """Section id -> (family, name): names.json, and for a new section the first words of its heading"""
    names = json.loads(NAMES.read_text()) if NAMES.exists() else {}
    for sid in [s for rec in pages.values() for s, n in rec['tree'] if isinstance(n, Node)]:
        if sid in names:
            continue
        values = [(n.kind, v) for n in union[sid].walk() for v in [next(iter(n.values.values()), None)] if v]
        heads = [v for k, v in values if k == 'heading'] or [{'tag': '', 'html': v} for k, v in values if k == 'text'] or [{'tag': '', 'html': values[0][0] if values else 'space'}]
        words = re.findall(r'[a-z]+', re.sub(r'<[^>]+>|&\w+;', ' ', heads[0]['html']).replace('\u2019', '').lower())
        strong = [w for w in words if w not in WEAK][:3] or ['part']
        name = 'hero' if heads[0]['tag'] == 'h1' else strong[0] + ''.join(w.capitalize() for w in strong[1:])
        families = {pages[p]['family'] for p in users[sid]}
        taken = {n for s, n in names.items() if s in union and (len(families) > 1 or {pages[p]['family'] for p in users[s]} & families or len({pages[p]['family'] for p in users[s]}) > 1)}
        n = 2
        base = name
        while name in taken:
            name, n = f'{base}{n}', n + 1
        names[sid] = name
    names = {s: n for s, n in names.items() if s in union}
    NAMES.write_text(json.dumps(names, indent=1) + '\n')
    home = {}
    for sid in union:
        families = {pages[p]['family'] for p in users[sid]}
        home[sid] = (families.pop() if len(families) == 1 else 'common', names[sid])
    # a page finds its sections by name, in its family and in `common`
    for (folder, name), n in collections.Counter(home.values()).items():
        if n > 1 or folder != 'common' and ('common', name) in home.values():
            stop(f'two sections are called {name} ({folder}): give one another name in scripts/livepages/sections.json')
    return home


def copy_of(node):
    n = Node.__new__(Node)
    n.__dict__.update({k: (dict(v) if isinstance(v, dict) else set(v) if isinstance(v, set) else v) for k, v in node.__dict__.items()})
    n.children = [copy_of(c) for c in node.children]
    return n


# ---------- naming: which field of the page data fills each widget ----------
class Field:
    def __init__(self, name, node=None, items=None, scope=None):
        self.name, self.node, self.items, self.scope = name, node, items, scope


def runs(children):
    """Neighbours that draw the same: [node] or [node, node, …]"""
    i = 0
    while i < len(children):
        j = i + 1
        while j < len(children) and children[j].shape() == children[i].shape():
            j += 1
        group = children[i:j]
        enough = len(group) >= (2 if group[0].kind == 'box' and len(list(group[0].walk())) > 2 else 3)
        # on every page the list is its first items
        full = all(not (b.pages - a.pages) for a, b in zip(group, group[1:]))
        if enough and full:
            yield group
        else:
            for g in group:
                yield [g]
        i = j


def content(node, page):
    """What a page puts into a node and everything in it"""
    if page not in node.pages:
        return None
    return json.dumps([node.values.get(page)] + [content(c, page) for c in node.children], sort_keys=True)


class Scope:
    """The fields of a section, or of one item of a list in it"""

    def __init__(self, nodes, pages):
        self.nodes, self.pages = nodes, pages  # nodes: the same place in each item of the list (one for a section)
        self.count, self.fields, self.twins, self.seen_title = collections.Counter(), {}, [], False
        self.plan = {}
        self.visit(nodes)

    def name(self, kind):
        base = NAME[kind]
        if kind == 'text' and not self.seen_title and not self.count['eyebrow']:
            base = 'eyebrow'
        if kind == 'heading':
            self.seen_title = True
        self.count[base] += 1
        return base if self.count[base] == 1 else f'{base}{self.count[base]}'

    def visit(self, nodes):
        first = nodes[0]
        if first.kind not in CONTAINERS:
            same = [[content(n, p) for p in self.pages] for n in nodes]
            twin = next((f for k, v, f in self.twins if k == first.kind and v == same), None)
            if twin is None:
                twin = self.name(first.kind)
                self.twins.append((first.kind, same, twin))
                self.fields[twin] = ('widget', first.kind, nodes)
            self.plan[first.id] = twin
            return
        if first.values:
            kind = 'link' if first.kind == 'box' else first.kind
            field = self.name(kind)
            self.fields[field] = ('widget', kind, nodes)
            self.plan['link ' + first.id] = field
        groups = []
        at = 0
        for group in runs(first.children) if len(nodes) == 1 else ([c] for c in first.children):
            groups.append(group)
            if len(group) == 1:
                self.visit([n.children[at] for n in nodes])
            else:
                same = [content(g, p) for g in group for p in self.pages]
                twin = next((f for k, v, f in self.twins if k == 'list' and v == same), None)
                inner = Scope(group, self.pages)
                if twin is None:
                    single = group[0].kind not in CONTAINERS
                    base = NAME[group[0].kind] + 's' if single else 'items'
                    self.count[base] += 1
                    twin = base if self.count[base] == 1 else f'{base}{self.count[base]}'
                    self.twins.append(('list', same, twin))
                    self.fields[twin] = ('list', inner, group)
                self.plan[group[0].id] = (twin, inner, group)
            at += len(group)
        self.plan['groups ' + first.id] = [g[0].id for g in groups]


def value_of(node, page):
    return node.values[page]


def data_of(scope, page, i=0):
    out = {}
    for f, spec in scope.fields.items():
        if spec[0] == 'widget':
            node = spec[2][i]
            if page in node.pages:
                out[f] = value_of(node, page)
        else:
            _, inner, group = spec
            items = [data_of(inner, page, k) for k, g in enumerate(group) if page in g.pages]
            if items:
                out[f] = items
    return out


# ---------- writing the components ----------
def js(s):
    return json.dumps(s, ensure_ascii=False)


class Writer:
    def __init__(self, scope, total):
        self.used, self.consts, self.total, self.known, self.titles = set(), [], total, [], []
        self.lines = self.node(scope.nodes[0], scope, 2, 's', None)

    def props(self, node, ids):
        key = ids and ids[node.id]
        out = [f'id={{id.{key}}}' if ids else f'id="{node.id}"']
        if node.kind == 'box':
            if node.cls != BOX:
                out.append(f'cls="{node.cls}"')
        elif node.kind in CONTAINER:
            out.append(f'cls="{node.cls}"')
        else:
            usual = f'elementor-widget elementor-widget-{WIDGET_CLASS[COMPONENT[node.kind]]}'
            if not node.cls.endswith(usual):
                out.append(f'whole="{node.cls}"')
            elif node.cls != usual:
                out.append(f'cls="{node.cls[:-len(usual)].strip()}"')
        if node.settings is not None:
            quoted = f"'{node.settings}'" if "'" not in node.settings else f'{{{js(node.settings)}}}'
            out.append(f'settings={quoted}')
        if node.anchor:
            out.append(f'anchor="{node.anchor}"')
        return out

    def node(self, node, scope, depth, ref, ids):
        pad = '  ' * depth
        optional = len(node.pages) < len(scope.nodes[0].pages) if scope.nodes[0] is not node else False
        if len(scope.nodes) > 1 and scope.nodes[0] is not node:
            optional = any(len(n.pages) < len(root.pages) for root, n in zip(scope.nodes, [find(r, node.id, scope.nodes[0]) for r in scope.nodes]))
        if node.kind not in CONTAINERS:
            field = scope.plan[node.id]
            comp = COMPONENT[node.kind]
            self.used.add(comp)
            props = self.props(node, ids)
            if node.wt != f'{DEFAULT_WT.get(comp, "shortcode")}.default':
                props.append(f'wt="{node.wt}"')
            twins = [node] if len(scope.nodes) == 1 else [find(r, node.id, scope.nodes[0]) for r in scope.nodes]
            eager = [max([sum(1 for i in im if i < 4) for im in t.images.values()] or [0]) for t in twins]
            if any(eager):
                k = sum(1 for e in eager if e)
                props.append(f'eager={{{max(eager)}}}' if k == len(eager) else f'eager={{i < {k} ? {max(eager)} : 0}}')
            value = f'{ref}.{field}' if ref else field
            if node.kind == 'heading' and any(v['tag'] == 'h1' for v in node.values.values()):
                # the same page title drawn again for phones is not a second <h1>
                if value in self.titles:
                    props.append('copy')
                self.titles.append(value)
            line = f'<{comp} {" ".join(props)} d={{{value}}} c={{c}} />'
            # an HTML block can be empty ('') and is drawn all the same
            test = f'{value} !== undefined' if TS_TYPE[node.kind] == 'Html' else value
            return [f'{pad}{{{test} && {line}}}' if optional and value not in self.known else f'{pad}{line}']
        comp = CONTAINER.get(node.kind, 'Box')
        self.used.add(comp)
        props = self.props(node, ids)
        if 'link ' + node.id in scope.plan:
            props.append(f'{"to" if node.kind == "box" else "d"}={{{ref}.{scope.plan["link " + node.id]}}}')
        if node.bare:
            props.append('bare')
        if node.style:
            props.append(f'css={js(node.style)}' if '"' not in node.style else f'css={{{js(node.style)}}}')
        if node.attrs:
            stop(f'container {node.id} has attributes {node.attrs}')
        if node.template:
            props.append(f'template="{node.template}"')
            if node.boxed:
                props.append('boxed')
        if node.video:
            props.append(f'video="{node.video}"')
        props.append('c={c}')
        test = self.test(node, scope, ref) if optional else None
        guarded = optional and test not in self.known
        if guarded:
            self.known.append(test)
        body = []
        by_id = {c.id: c for c in node.children}
        for first in scope.plan['groups ' + node.id]:
            entry = scope.plan.get(first)
            if isinstance(entry, tuple):
                body += self.list(entry, depth + 1, ref)
            else:
                body += self.node(by_id[first], scope, depth + 1, ref, ids)
        if guarded:
            self.known.pop()
        gap = '  ' if guarded else ''
        out = [f'{pad}{gap}<{comp} {" ".join(props)}>', *[gap + b for b in body], f'{pad}{gap}</{comp}>'] if body else [f'{pad}{gap}<{comp} {" ".join(props)} />']
        return [f'{pad}{{{test} && (', *out, f'{pad})}}'] if guarded else out

    def test(self, node, scope, ref):
        """The field that tells whether a page has a part only some pages have"""
        inside = [(n, f) for n, f in self.fields_in(node, scope, ref) if not self.elsewhere(scope, node, f, ref)]
        if not inside:
            if ref != 's':
                stop(f'nothing tells whether a page has container {node.id} of a list')
            node.flag = True
            return f"c.has('{node.id}')"
        always = [f for n, f in inside if n.pages == node.pages]
        return always[0] if always else '(' + ' || '.join(dict.fromkeys(f for _, f in inside)) + ')'

    def fields_in(self, node, scope, ref):
        out = []
        for n in node.walk():
            e = scope.plan.get(n.id)
            if isinstance(e, tuple):
                out.append((e[2][0], f'{ref}.{e[0]}'))
            elif isinstance(e, str):
                out.append((n, f'{ref}.{e}'))
        return out

    def elsewhere(self, scope, node, field, ref):
        """Whether a page without `node` has `field` all the same (a twin drawn elsewhere)"""
        name = field.split('.')[-1]
        spec = scope.fields[name]
        nodes = spec[2] if spec[0] == 'widget' else [spec[2][0]]
        return bool(set().union(*[n.pages for n in nodes]) - node.pages) if len(scope.nodes) == 1 else False

    def list(self, entry, depth, ref):
        field, inner, group = entry
        pad = '  ' * depth
        single = group[0].kind not in CONTAINERS
        keys, taken = {}, collections.Counter()
        for n in group[0].walk():
            base = scope_key(inner, n)
            taken[base] += 1
            keys[n.id] = base if taken[base] == 1 else f'{base}{taken[base]}'
        rows = []
        for g in group:
            rows.append({keys[a.id]: b.id for a, b in zip(group[0].walk(), g.walk())})
        const = re.sub(r'([A-Z0-9]+)', r'_\1', field).upper() + '_IDS'
        n = 2
        while any(c.startswith(f'const {const} ') for c in self.consts):
            const = re.sub(r'(_\d+)?_IDS$', f'_{n}_IDS', const)
            n += 1
        self.consts.append(f'const {const} = [\n' + ''.join('  { ' + ', '.join(f"{k}: '{v}'" for k, v in r.items()) + ' },\n' for r in rows) + '] as const;')
        body = self.node(group[0], inner, depth + 2, 'item', keys)
        body[0] = re.sub(r'^(\s*<\w+)', r'\1 key={id.' + keys[group[0].id] + '}', body[0])
        missing = any(len(g.pages) < len(self.total) for g in group) and not all(g.pages >= self.total for g in group)
        opt = '?' if missing and f'{ref}.{field}' not in self.known else ''
        return [f'{pad}{{{ref}.{field}{opt}.map((item, i) => {{', f'{pad}  const id = {const}[i]!;', f'{pad}  return (', *body, f'{pad}  );', f'{pad}}})}}']


def scope_key(scope, node):
    e = scope.plan.get(node.id)
    if isinstance(e, str):
        return e
    return 'box' if node.kind == 'box' else node.kind


def find(root, id_, first):
    """The node of the item `root` at the place `id_` has in the first item"""
    for a, b in zip(first.walk(), root.walk()):
        if a.id == id_:
            return b


def ts_fields(scope, pages, ind):
    out, used = [], set()
    for f, spec in scope.fields.items():
        if spec[0] == 'widget':
            opt = any(n.pages != root.pages for n, root in zip(spec[2], scope.nodes))
            used.add(TS_TYPE[spec[1]])
            out.append(f'{ind}{f}{"?" if opt else ""}: {TS_TYPE[spec[1]]};')
        else:
            inner, u = ts_fields(spec[1], pages, ind + '  ')
            used |= u
            opt = spec[2][0].pages != scope.nodes[0].pages
            out += [f'{ind}{f}{"?" if opt else ""}: {{', *inner, f'{ind}}}[];']
    return out, used


def generate(scopes, union, home):
    """{file: text} of every component"""
    files = {}
    for folder in sorted({f for f, _ in home.values()}):
        about = 'sections of several page types' if folder == 'common' else FAMILIES[folder]['about']
        types, used, index = [], set(), []
        for sid in [s for s in home if home[s][0] == folder]:
            scope, sname = scopes[sid], home[sid][1]
            w = Writer(scope, union[sid].pages)
            comp = sname[0].upper() + sname[1:]
            lines, u = ts_fields(scope, union[sid].pages, '  ')
            if comp in w.used or f'{comp}Data' in u:
                # the component imports the widgets and their data types by their names
                stop(f'section {sname} ({folder}) has the name of a widget it holds: give it another in scripts/livepages/sections.json')
            used |= u
            types.append(f'export interface {comp}Data {{\n' + '\n'.join(lines) + '\n}\n' if lines else f'export type {comp}Data = Record<string, never>;\n')
            index.append((sname, comp))
            args = '{ s, c }' if lines else '{ c }'
            files[f'{folder}/{comp}.tsx'] = '\n'.join([
                f'// Elementor section {sid} ({about}). Written by scripts/live-pages.py; its content: content/live-pages/.',
                f"import {{ {', '.join(sorted(w.used))} }} from '@/components/sections/live/widgets';",
                "import type { SectionProps } from '@/components/sections/live/context';", f"import type {{ {comp}Data }} from './types';", '',
                *([x + '\n' for x in w.consts]),
                f'export default function {comp}({args}: SectionProps<{comp}Data>) {{', '  return (', *w.lines, '  );', '}', ''])
        own = ({b[2] for b in blocks.BLOCKS.values()} | {TS_TYPE['offCanvas'], TS_TYPE['tabs']}) - blocks.SHARED_TYPES
        imports = ''.join(f"import type {{ {', '.join(sorted(names))} }} from '{file}';\n" for names, file in ((used - own, '@/types/cityPageWidgets'), (used & own, '@/types/liveBlocks')) if names)
        files[f'{folder}/types.ts'] = f'// What each section holds ({about}). Written by scripts/live-pages.py.\n{imports}\n' + '\n'.join(types)
        files[f'{folder}/index.ts'] = (f'// The sections by the names the page data uses ({about}). Written by scripts/live-pages.py.\n' +
                                       ''.join(f"import {c} from './{c}';\n" for _, c in index) + '\nexport const SECTIONS = { ' + ', '.join(f'{n}: {c}' for n, c in index) + ' };\n')
    folders = sorted({f.split('/')[0] for f in files})
    var = lambda f: re.sub(r'-(\w)', lambda m: m[1].upper(), f)  # noqa: E731
    files['families.ts'] = ('// The section components of each family of live pages; `common`: those of several. Written by scripts/live-pages.py.\n'
                            "import type { ComponentType } from 'react';\n" + ''.join(f"import {{ SECTIONS as {var(f)} }} from './{f}';\n" for f in folders) +
                            '\nexport const FAMILIES: Record<string, Record<string, ComponentType<never>>> = {\n' +
                            ''.join(f"  {f if var(f) == f else repr(f) + ': ' + var(f)},\n" for f in folders) + '};\n')
    return files


def on_disk():
    out = {str(f.relative_to(COMPONENTS)): f.read_text() for f in COMPONENTS.glob('*/*.ts*')}
    f = COMPONENTS / 'families.ts'
    return {**out, **({'families.ts': f.read_text()} if f.exists() else {})}


def write_components(files):
    for name in on_disk():
        if name not in files:
            (COMPONENTS / name).unlink()
    for name, text in files.items():
        (COMPONENTS / name).parent.mkdir(exist_ok=True)
        (COMPONENTS / name).write_text(text)


# ---------- writing the data ----------
def diff(base, own):
    """What `own` says otherwise than `base`: objects field by field, lists of the same length item by item; null: not there"""
    if isinstance(base, dict) and isinstance(own, dict):
        out = {k: diff(base[k], v) if k in base else v for k, v in own.items()}
        out = {k: v for k, v in out.items() if v is not SAME}
        out.update({k: None for k in base if k not in own})
        return out or SAME
    if isinstance(base, list) and isinstance(own, list) and len(base) == len(own) and base and all(isinstance(x, dict) for x in base + own):
        d = {str(i): diff(a, b) for i, (a, b) in enumerate(zip(base, own))}
        d = {k: v for k, v in d.items() if v is not SAME}
        return {'$items': d} if d else SAME
    return SAME if base == own else own


SAME = object()


ICONS = ROOT / 'content' / 'live-pages' / 'icons.json'
icons = json.loads(ICONS.read_text()) if ICONS.exists() else {}


def with_icons(value):
    """Drawings are kept once, in icons.json, and named in the data"""
    if isinstance(value, dict):
        return {k: with_icons(v) for k, v in value.items()}
    if isinstance(value, list):
        return [with_icons(v) for v in value]
    if isinstance(value, str) and re.fullmatch(r'\s*<svg[^>]*>(?:(?!<svg)[\s\S])*</svg>\s*', value):
        name = hashlib.sha1(value.strip().encode()).hexdigest()[:8]
        icons[name] = value.strip()
        return f'@icon/{name}'
    return value


def write_icons():
    used = set()
    for f in ICONS.parent.glob('*/*.json'):
        used |= set(re.findall(r'"@icon/(\w+)"', f.read_text()))
    ICONS.write_text(json.dumps({k: icons[k] for k in sorted(used)}, indent=1) + '\n')


def write_data(pages, scopes, union, home):
    out = ROOT / 'content' / 'live-pages'
    # pages edited in the CMS (Website pages, cms/src/collections/SitePages.ts) are no longer what the stored copies say:
    # they stay as they are, unless `drop-cms-edits` is given
    log = subprocess.run(['git', '-c', 'core.quotePath=false', 'log', '--format=', '--name-only', '--grep=^CMS: ', '--', 'content/live-pages'], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    edited = {ROOT / f for f in log.split('\n') if f} if 'drop-cms-edits' not in sys.argv else set()
    for old in out.glob('*/*.json'):
        if old not in edited:
            old.unlink()
    full = {}
    for path, rec in pages.items():
        sections, classes, settings, moved, anchors, styles, parts = {}, {}, {}, {}, {}, {}, []
        times = collections.Counter()
        for key, node in rec['tree']:
            name = home[key][1] if isinstance(node, Node) else key
            if not isinstance(node, Node):
                # a block a page has twice: "split", "split-2"
                times[key] += 1
                name = key if times[key] == 1 else f'{key}-{times[key]}'
            if name in sections:
                stop(f'{path}: two {name} sections')
            if not isinstance(node, Node):
                sections[name] = node
                continue
            sections[name] = data_of(scopes[key], path)
            for n in union[key].walk():
                if path in n.pages:
                    if n.classes[path] != n.cls:
                        classes[n.id] = n.classes[path]
                    if getattr(n, 'flag', False):
                        parts.append(n.id)
                    if n.anchors[path] != n.anchor:
                        anchors[n.id] = n.anchors[path] or ''
                    if n.styles[path] != n.style:
                        styles[n.id] = n.styles[path] or ''
                    if strip_ids(n.set[path]) != strip_ids(n.settings):
                        settings[n.id] = n.set[path] or ''  # '': none on this page
                    if n.children and n.order.get(path, []) != [c.id for c in n.children if path in c.pages]:
                        moved[n.id] = n.order.get(path, [])
        doc = {'path': path, 'root': rec['root'], 'order': list(sections)}
        for k, v in (('classes', classes), ('settings', settings), ('moved', moved), ('anchors', anchors), ('styles', styles), ('parts', parts), ('ids', rec.get('ids'))):
            if v:
                doc[k] = v
        doc['sections'] = sections
        full[path] = doc
    for path, doc in full.items():
        rec = pages[path]
        like = FAMILIES[rec['family']].get('copies', {}).get(path) or next((p for p, r in pages.items() if not r['site'] and r['slug'] == rec['slug'] and p != path and rec['site']), None)
        if like:
            base = {k: v for k, v in full[like].items() if k != 'path'}
            d = diff(base, {k: v for k, v in doc.items() if k != 'path'})
            doc = {'path': path, 'like': like, **({} if d is SAME else d)}
        file = out / rec['family'] / ((path.strip('/').replace('/', '-') or 'home') + '.json')
        file.parent.mkdir(parents=True, exist_ok=True)
        if file in edited and file.exists():
            print(f'kept, edited in the CMS: {path}')
            continue
        file.write_text(json.dumps(with_icons(doc), indent=1, ensure_ascii=False) + '\n')
    write_icons()
    print(f'{len(full)} pages, {len(union)} sections')


def main():
    if [a for a in sys.argv[1:] if a != 'drop-cms-edits'] not in (['generate'], ['extract']) or sys.argv[1] == 'drop-cms-edits':
        stop('generate or extract (then drop-cms-edits, to write over pages edited in the CMS)')
    pages = read_pages()
    union, users = unions(pages)
    home = name_sections(union, users, pages)
    scopes = {sid: Scope([u], sorted(u.pages)) for sid, u in union.items()}
    files = generate(scopes, union, home)
    if sys.argv[1] == 'extract':
        before = on_disk()
        changed = sorted(f for f in {*files, *before} if files.get(f) != before.get(f))
        if changed:
            stop(f'the pages need other components ({", ".join(changed)}): check the change on the live site, then run generate')
    write_components(files)
    write_data(pages, scopes, union, home)


if __name__ == '__main__':
    main()
