"""Elementor widgets of the live city pages <-> typed data.

parse(kind, widget) reads one widget's content into data; render(kind, data) draws it again. extract-city-pages.py
checks every widget with both: the drawn markup must be the copied markup (same elements, attributes and text), so
nothing is lost on the way into the data. components/sections/city-live/widgets.tsx draws the same markup in the site.
"""
import re
from bs4 import BeautifulSoup, NavigableString, Comment, Tag

SPACE = ' \t\r\n\f'  # not the non-breaking space: a browser keeps it
WS = re.compile(f'[{SPACE}]+')


class Mismatch(Exception):
    pass


def html_of(node):
    """One node as HTML; text keeps its entities (&amp;, &lt;) so it reads back as the same text"""
    if isinstance(node, Tag):
        return node.decode(formatter='minimal')
    return node.output_ready(formatter='minimal')


def inner(el):
    """The element's content as HTML, spacing collapsed (as a browser shows it), comments dropped."""
    return WS.sub(' ', ''.join(html_of(c) for c in el.children if not isinstance(c, Comment))).strip(SPACE)


def raw_inner(el):
    """The content exactly as captured, for HTML widgets with their own <style> (only the outer spacing goes)."""
    return ''.join(html_of(c) for c in el.children if not isinstance(c, Comment)).strip(SPACE)


def kids(el):
    return [c for c in el.children if isinstance(c, Tag)]


def only(el, name=None, cls=None):
    k = kids(el)
    if len(k) != 1:
        raise Mismatch(f'expected one child in <{el.name} class="{" ".join(el.get("class", []))}">, found {len(k)}')
    c = k[0]
    if name and c.name != name:
        raise Mismatch(f'expected <{name}>, found <{c.name}>')
    if cls is not None and ' '.join(c.get('class', [])) != cls:
        raise Mismatch(f'expected class "{cls}", found "{" ".join(c.get("class", []))}"')
    return c


def text_of(el):
    """Plain text of an element that holds only text (trimmed)."""
    if kids(el):
        raise Mismatch(f'<{el.name}> holds markup, expected text only')
    return WS.sub(' ', el.get_text()).strip()


def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')


def attrs_html(pairs):
    return ''.join(f' {k}="{esc(str(v))}"' if v is not True else f' {k}' for k, v in pairs if v is not None and v is not False)


# ---------- photos ----------
PHOTO_ATTRS = ['src', 'alt', 'width', 'height', 'class', 'srcset', 'sizes', 'decoding', 'loading', 'title']


def parse_photo(img):
    extra = set(img.attrs) - set(PHOTO_ATTRS)
    if extra:
        raise Mismatch(f'photo with unknown attributes {sorted(extra)}')
    p = {}
    for a in PHOTO_ATTRS:
        if a in img.attrs:
            v = img[a]
            v = ' '.join(v) if isinstance(v, list) else v
            key = 'className' if a == 'class' else a
            p[key] = int(v) if a in ('width', 'height') and v.isdigit() else v
    if 'src' not in p:
        raise Mismatch('photo without src')
    return p


def render_photo(p):
    return '<img' + attrs_html([(a, p.get('className' if a == 'class' else a)) for a in PHOTO_ATTRS]) + '/>'


def parse_link(a):
    """Where a link goes: its address, and target and rel when it has them"""
    return {k: ' '.join(a[k]) if isinstance(a[k], list) else a[k] for k in ('href', 'target', 'rel') if a.get(k) is not None}


def link_attrs(to):
    return attrs_html([(k, to.get(k)) for k in ('href', 'target', 'rel')])


# ---------- one parser and drawer per widget kind ----------
def p_text(w):
    return inner(w)


def r_text(d):
    return d


HEADING_CLASS = 'elementor-heading-title elementor-size-default'


def p_heading(w):
    h = only(w)
    if ' '.join(h.get('class', [])) != HEADING_CLASS or set(h.attrs) != {'class'}:
        raise Mismatch(f'heading <{h.name}> with other attributes')
    return {'tag': h.name, 'html': inner(h)}


def r_heading(d):
    return f'<{d["tag"]} class="{HEADING_CLASS}">{d["html"]}</{d["tag"]}>'


def p_image(w):
    c = only(w)
    if c.name == 'img':
        return {'photo': parse_photo(c)}
    if c.name == 'svg':
        return {'svg': str(c)}
    if c.name == 'a' and not set(c.attrs) - {'href', 'target', 'rel'}:
        return {**p_image(c), 'to': parse_link(c)}
    raise Mismatch(f'image widget holding <{c.name}>')


def r_image(d):
    inside = render_photo(d['photo']) if 'photo' in d else d['svg']
    return f'<a{link_attrs(d["to"])}>{inside}</a>' if 'to' in d else inside


def p_button(w):
    a = only(w, 'a')
    cls = ' '.join(a.get('class', []))
    href = a.get('href')
    usual = 'elementor-button elementor-button-link elementor-size-sm' if href is not None else 'elementor-button elementor-size-sm'
    if cls != usual and not cls.startswith(usual + ' elementor-animation-'):
        raise Mismatch(f'button class "{cls}"')
    if set(a.attrs) - {'class', 'href', 'target', 'role', 'rel'}:
        raise Mismatch(f'button attributes {sorted(a.attrs)}')
    if href is None and a.get('role') != 'button':
        raise Mismatch('button without link or role')
    wrap = only(a, 'span', 'elementor-button-content-wrapper')
    parts = kids(wrap)
    d = {}
    if href is not None:
        d['href'] = href
    if a.get('target'):
        d['target'] = a['target']
    if a.get('rel'):
        d['rel'] = ' '.join(a['rel'])
    if cls != usual:
        d['animation'] = cls[len(usual) + len(' elementor-animation-'):]
    for part in parts:
        c = ' '.join(part.get('class', []))
        if c == 'elementor-button-icon':
            if 'label' in d:
                raise Mismatch('button icon after its text')
            d['icon'] = inner(part)
        elif c == 'elementor-button-text':
            d['label'] = inner(part)
        else:
            raise Mismatch(f'button part "{c}"')
    if 'label' not in d:
        raise Mismatch('button without text')
    return d


def r_button(d):
    move = f' elementor-animation-{d["animation"]}' if 'animation' in d else ''
    a = [('class', ('elementor-button elementor-button-link elementor-size-sm' if 'href' in d else 'elementor-button elementor-size-sm') + move),
         ('href', d.get('href')), ('target', d.get('target')), ('rel', d.get('rel')), ('role', None if 'href' in d else 'button')]
    icon = f'<span class="elementor-button-icon">{d["icon"]}</span>' if 'icon' in d else ''
    return f'<a{attrs_html(a)}><span class="elementor-button-content-wrapper">{icon}<span class="elementor-button-text">{d["label"]}</span></span></a>'


def p_icon_list(w):
    ul = only(w, 'ul')
    cls = ' '.join(ul.get('class', []))
    if cls not in ('elementor-icon-list-items', 'elementor-icon-list-items elementor-inline-items'):
        raise Mismatch(f'icon list class "{cls}"')
    inline = 'elementor-inline-items' in cls
    items = []
    for li in kids(ul):
        want = 'elementor-icon-list-item elementor-inline-item' if inline else 'elementor-icon-list-item'
        if li.name != 'li' or ' '.join(li.get('class', [])) != want or set(li.attrs) != {'class'}:
            raise Mismatch('icon list item')
        item = {}
        parts = kids(li)
        if len(parts) == 1 and parts[0].name == 'a' and not set(parts[0].attrs) - {'href', 'target', 'rel'}:
            item['to'] = parse_link(parts[0])
            parts = kids(parts[0])
        for part in parts:
            c = ' '.join(part.get('class', []))
            if part.name == 'span' and c == 'elementor-icon-list-icon' and 'html' not in item:
                item['icon'] = inner(part)
            elif part.name == 'span' and c == 'elementor-icon-list-text':
                item['html'] = inner(part)
            else:
                raise Mismatch(f'icon list part <{part.name} class="{c}">')
        if 'html' not in item:
            raise Mismatch('icon list item without text')
        items.append(item)
    return {'inline': inline, 'items': items}


def r_icon_list(d):
    li = 'elementor-icon-list-item elementor-inline-item' if d['inline'] else 'elementor-icon-list-item'
    ul = 'elementor-icon-list-items elementor-inline-items' if d['inline'] else 'elementor-icon-list-items'
    rows = ''.join(f'<li class="{li}">' + (f'<a{link_attrs(i["to"])}>' if 'to' in i else '') + (f'<span class="elementor-icon-list-icon">{i["icon"]}</span>' if 'icon' in i else '') +
                   f'<span class="elementor-icon-list-text">{i["html"]}</span>' + ('</a>' if 'to' in i else '') + '</li>' for i in d['items'])
    return f'<ul class="{ul}">{rows}</ul>'


def p_counter(w):
    box = only(w, 'div', 'elementor-counter')
    parts = kids(box)
    if [' '.join(p.get('class', [])) for p in parts] not in (['elementor-counter-title', 'elementor-counter-number-wrapper'], ['elementor-counter-number-wrapper']):
        raise Mismatch('counter parts')
    title, wrap = parts if len(parts) == 2 else (None, parts[0])
    spans = kids(wrap)
    if [' '.join(s.get('class', [])) for s in spans] != ['elementor-counter-number-prefix', 'elementor-counter-number', 'elementor-counter-number-suffix']:
        raise Mismatch('counter number parts')
    pre, num, suf = spans
    if set(num.attrs) != {'class', 'data-delimiter', 'data-duration', 'data-from-value', 'data-to-value'}:
        raise Mismatch('counter number attributes')
    named = {} if title is None else {'title': inner(title), **({'titleTag': title.name} if title.name != 'div' else {})}
    return {**named, 'prefix': text_of(pre), 'from': num['data-from-value'], 'to': num['data-to-value'],
            'duration': num['data-duration'], 'delimiter': num['data-delimiter'], 'shown': text_of(num), 'suffix': text_of(suf)}


def r_counter(d):
    num = attrs_html([('class', 'elementor-counter-number'), ('data-delimiter', d['delimiter']), ('data-duration', d['duration']),
                      ('data-from-value', d['from']), ('data-to-value', d['to'])])
    tag = d.get('titleTag', 'div')
    title = f'<{tag} class="elementor-counter-title">{d["title"]}</{tag}>' if 'title' in d else ''
    return (f'<div class="elementor-counter">{title}<div class="elementor-counter-number-wrapper">'
            f'<span class="elementor-counter-number-prefix">{esc(d["prefix"])}</span><span{num}>{esc(d["shown"])}</span>'
            f'<span class="elementor-counter-number-suffix">{esc(d["suffix"])}</span></div></div>')


def p_icon_box(w):
    wrap = only(w, 'div', 'elementor-icon-box-wrapper')
    d = {}
    for part in kids(wrap):
        c = ' '.join(part.get('class', []))
        if c == 'elementor-icon-box-icon':
            icon = only(part)
            if ' '.join(icon.get('class', [])) != 'elementor-icon':
                raise Mismatch('icon box icon')
            d['icon'] = inner(icon)
            if icon.name == 'a':
                d['iconLabel'] = icon.get('aria-label', '')
        elif c == 'elementor-icon-box-content':
            for x in kids(part):
                xc = ' '.join(x.get('class', []))
                if xc == 'elementor-icon-box-title':
                    d['titleTag'] = x.name
                    t = only(x)
                    if t.name == 'a' and not set(t.attrs) - {'href', 'target', 'rel'}:
                        d['to'] = parse_link(t)
                    elif t.name != 'span':
                        raise Mismatch(f'icon box title <{t.name}>')
                    d['title'] = inner(t)
                elif xc == 'elementor-icon-box-description' and x.name == 'p':
                    d['description'] = inner(x)
                else:
                    raise Mismatch(f'icon box content <{x.name} class="{xc}">')
        else:
            raise Mismatch(f'icon box part "{c}"')
    return d


def r_icon_box(d):
    to = link_attrs(d['to']) if 'to' in d else ''
    tag = 'a' if to else 'span'
    icon_attrs = f'{to}{attrs_html([("aria-label", d["iconLabel"]), ("tabindex", -1)])}' if 'iconLabel' in d else ''
    icon = f'<div class="elementor-icon-box-icon"><{tag} class="elementor-icon"{icon_attrs}>{d["icon"]}</{tag}></div>' if 'icon' in d else ''
    title = f'<{d["titleTag"]} class="elementor-icon-box-title"><{tag}{to}>{d["title"]}</{tag}></{d["titleTag"]}>' if 'title' in d else ''
    desc = f'<p class="elementor-icon-box-description">{d["description"]}</p>' if 'description' in d else ''
    return f'<div class="elementor-icon-box-wrapper">{icon}<div class="elementor-icon-box-content">{title}{desc}</div></div>'


def p_icon(w):
    icon = only(only(w, 'div', 'elementor-icon-wrapper'), None, 'elementor-icon')
    if icon.name == 'a' and not set(icon.attrs) - {'class', 'href', 'target', 'rel'}:
        return {'svg': inner(icon), 'to': parse_link(icon)}
    if icon.name != 'div':
        raise Mismatch(f'icon in a <{icon.name}>')
    return {'svg': inner(icon)}


def r_icon(d):
    tag = 'a' if 'to' in d else 'div'
    return f'<div class="elementor-icon-wrapper"><{tag} class="elementor-icon"{link_attrs(d["to"]) if "to" in d else ""}>{d["svg"]}</{tag}></div>'


def p_html(w):
    return raw_inner(w)


def r_html(d):
    return d


# ---------- shortcodes and the other blocks WordPress drew ----------
def shortcode_body(w):
    return only(w, 'div', 'elementor-shortcode')


def p_reviews(w):
    box = shortcode_body(w)
    if kids(box) or box.get_text().strip():
        raise Mismatch('reviews slot is not empty')
    return {}


def r_reviews(d):
    return '<div class="elementor-shortcode"></div>'


def p_models(w):
    box = only(shortcode_body(w), 'div', 'models-wrapper')
    if dict(box.attrs) != {'class': ['models-wrapper'], 'data-count': box['data-count'], 'id': 'models-wrapper'}:
        raise Mismatch('models block attributes')
    tabs, grid = kids(box)
    if tabs.name != 'ul' or tabs.get('id') != 'models-tabs' or grid.get('id') != 'models-grid' or kids(grid):
        raise Mismatch('models block parts')
    items = []
    for li in kids(tabs):
        if set(li.attrs) - {'class', 'data-bedroom'}:
            raise Mismatch('models tab attributes')
        items.append({'bedroom': li['data-bedroom'], 'label': text_of(li), 'active': 'active' in li.get('class', [])})
    return {'count': box['data-count'], 'tabs': items}


def r_models(d):
    tabs = ''.join(f'<li{attrs_html([("class", "active" if t["active"] else None), ("data-bedroom", t["bedroom"])])}>{esc(t["label"])}</li>' for t in d['tabs'])
    return (f'<div class="elementor-shortcode"><div class="models-wrapper" data-count="{esc(d["count"])}" id="models-wrapper">'
            f'<ul id="models-tabs">{tabs}</ul><div class="models-grid" id="models-grid"></div></div></div>')


# project cards: the same card in the city project list and the project grid
CARD_ICONS = {}


def p_card(item):
    """One project card (div.project-item)."""
    if dict(item.attrs) != {'class': ['project-item']}:
        raise Mismatch('project card attributes')
    image, tab = kids(item)
    if ' '.join(image.get('class', [])) != 'project-image' or ' '.join(tab.get('class', [])) != 'project-details-tab':
        raise Mismatch('project card parts')
    a = only(image, 'a')
    photos = kids(a)
    if len(photos) != 2 or set(a.attrs) != {'href'}:
        raise Mismatch('project card photos')
    link = only(tab, 'a')
    if link.attrs != a.attrs:
        raise Mismatch('project card links differ')
    title_tab, location, meta = kids(link)
    h2, arrow = kids(title_tab)
    loc_icon, loc_p = kids(location)
    meta_parts = kids(meta)
    d = {'href': a['href'], 'photo': parse_photo(photos[0]), 'hover': parse_photo(photos[1]),
         'title': text_of(h2), 'location': text_of(loc_p), 'facts': []}
    icons = {'arrow': str(arrow), 'location': str(loc_icon)}
    for part in meta_parts:
        icon, p = kids(part)
        d['facts'].append({'kind': ' '.join(part['class']), 'text': text_of(p)})
        icons[' '.join(part['class'])] = str(icon)
    return d, icons


def r_card(d, icons):
    icons = {**icons, **d.get('icons', {})}
    facts = ''.join(f'<div class="{f["kind"]}">{icons[f["kind"]]}<p>{esc(f["text"])}</p></div>' for f in d['facts'])
    href = esc(d['href'])
    return (f'<div class="project-item"><div class="project-image"><a href="{href}">{render_photo(d["photo"])}{render_photo(d["hover"])}</a></div>'
            f'<div class="project-details-tab"><a href="{href}"><div class="project-title-tab"><h2 class="project-title">{esc(d["title"])}</h2>{icons["arrow"]}</div>'
            f'<div class="project-location">{icons["location"]}<p>{esc(d["location"])}</p></div><div class="project-meta">{facts}</div></a></div></div>')


def p_project_grid(w):
    body = shortcode_body(w)
    parts = kids(body)
    box = parts[0]
    if box['class'] != ['projects-wrapper'] or len(parts) > 2:
        raise Mismatch('project grid parts')
    cards, icons = [], {}
    for item in kids(box):
        c, i = p_card(item)
        # a card WordPress drew with another drawing than the cards before it keeps its own
        own = {k: v for k, v in i.items() if icons.setdefault(k, v) != v}
        cards.append({**c, 'icons': own} if own else c)
    d = {'cards': cards, 'icons': icons}
    if len(parts) == 2:
        d['phone'] = p_phone_grid(parts[1])
    return d


def r_project_grid(d):
    phone = r_phone_grid(d['phone']) if 'phone' in d else ''
    return '<div class="elementor-shortcode"><div class="projects-wrapper">' + ''.join(r_card(c, d['icons']) for c in d['cards']) + '</div>' + phone + '</div>'


def p_phone_card(item):
    """One small project card (div.project-item-mg) and its drawings"""
    image, details = kids(item)
    a = only(image, 'a')
    row, loc, meta = kids(details)
    h3, arrow = kids(row)
    link = only(h3, 'a')
    if item['class'] != ['project-item-mg'] or image['class'] != ['project-image-mg'] or details['class'] != ['project-details-mg'] \
            or link['href'] != a['href'] or arrow.get('href') != a['href'] or set(arrow.attrs) != {'aria-label', 'class', 'href'}:
        raise Mismatch('phone project card')
    licon, lp = kids(loc)
    facts = []
    micons = []
    for span in kids(meta):
        svg = only(span, 'svg')
        micons.append(str(svg))
        facts.append(WS.sub(' ', span.get_text()).strip())
    shown = {'arrow': inner(arrow), 'arrowLabel': arrow['aria-label'], 'location': str(licon), 'facts': micons}
    return {'href': a['href'], 'photo': parse_photo(only(a, 'img')), 'title': text_of(link), 'location': text_of(lp), 'facts': facts}, shown


def p_phone_grid(box):
    """The phone version of the project grid: small cards and a Load more button"""
    if box['class'] != ['projects-mobile-grid-container'] or set(box.attrs) != {'class', 'data-initial-count', 'data-page', 'data-per-page', 'data-total'}:
        raise Mismatch('phone project grid')
    lst, more = kids(box)
    if lst['class'] != ['projects-wrapper-new', 'layout-mobile-grid'] or set(lst.attrs) != {'class', 'id'}:
        raise Mismatch('phone project list')
    btn = only(more, 'button')
    if more['class'] != ['load-more-mg-wrap'] or set(btn.attrs) != {'class', 'id', 'type'} or btn['class'] != ['load-more-mg-btn']:
        raise Mismatch('phone project list button')
    cards, icons = [], {}
    for item in kids(lst):
        c, shown = p_phone_card(item)
        own = {k: v for k, v in shown.items() if icons.setdefault(k, v) != v}
        cards.append({**c, 'icons': own} if own else c)
    return {'initialCount': box['data-initial-count'], 'page': box['data-page'], 'perPage': box['data-per-page'], 'total': box['data-total'],
            'listId': lst['id'], 'buttonId': btn['id'], 'button': text_of(btn), 'cards': cards, 'icons': icons}


def r_phone_grid(d):
    cards = ''.join(
        f'<div class="project-item-mg"><div class="project-image-mg"><a href="{esc(c["href"])}">{render_photo(c["photo"])}</a></div><div class="project-details-mg">'
        f'<div class="project-title-row-mg"><h3 class="project-title-mg"><a href="{esc(c["href"])}">{esc(c["title"])}</a></h3>'
        f'<a aria-label="{esc(i["arrowLabel"])}" class="project-arrow-mg" href="{esc(c["href"])}">{i["arrow"]}</a></div>'
        f'<div class="project-location-mg">{i["location"]}<p>{esc(c["location"])}</p></div><div class="project-meta-mg">'
        + ''.join(f'<span class="meta-item-mg">{svg} {esc(t)}</span>' for svg, t in zip(i['facts'], c['facts'])) + '</div></div></div>'
        for c in d['cards'] for i in [{**d['icons'], **c.get('icons', {})}])
    return (f'<div class="projects-mobile-grid-container" data-initial-count="{esc(d["initialCount"])}" data-page="{esc(d["page"])}" data-per-page="{esc(d["perPage"])}" data-total="{esc(d["total"])}">'
            f'<div class="projects-wrapper-new layout-mobile-grid" id="{esc(d["listId"])}">{cards}</div>'
            f'<div class="load-more-mg-wrap"><button class="load-more-mg-btn" id="{esc(d["buttonId"])}" type="button">{esc(d["button"])}</button></div></div>')


def p_city_projects(w):
    sec = only(shortcode_body(w), 'section', 'city-region-projects')
    parts = kids(sec)
    if len(parts) not in (2, 3):
        raise Mismatch('city project list parts')
    head, grid, more = parts if len(parts) == 3 else (*parts, None)
    h2, right = kids(head)
    desc, viewall = kids(right)
    span, varrow = kids(viewall)
    cards, icons = [], {}
    for wrap in kids(grid):
        if set(wrap.attrs) != {'class', 'data-project-id'} or wrap['class'] not in (['project-card-wrap'], ['project-card-wrap', 'is-hidden']):
            raise Mismatch('city project card wrapper')
        c, i = p_card(only(wrap))
        c['id'] = wrap['data-project-id']
        if 'is-hidden' in wrap['class']:
            c['hidden'] = True
        cards.append(c)
        icons.update(i)
    d = {'initial': sec['data-initial'], 'title': text_of(h2), 'description': text_of(desc),
         'viewAll': {'href': viewall['href'], 'label': text_of(span)}, 'cards': cards, 'icons': {**icons, 'viewAll': str(varrow)}}
    if more is not None:
        if more['class'] != ['city-region-projects__more-wrap']:
            raise Mismatch('city project list: more button')
        btn = only(more, 'button')
        label, marrow = kids(btn)
        d['more'] = {'remaining': btn['data-remaining'], 'label': text_of(label)}
        d['icons']['more'] = str(marrow)
    return d


def r_city_projects(d):
    i = d['icons']
    cards = ''.join(f'<div class="project-card-wrap{" is-hidden" if c.get("hidden") else ""}" data-project-id="{esc(c["id"])}">{r_card(c, i)}</div>' for c in d['cards'])
    more = (f'<div class="city-region-projects__more-wrap"><button class="city-region-projects__more" data-remaining="{esc(d["more"]["remaining"])}" type="button">'
            f'<span class="city-region-projects__more-label">{esc(d["more"]["label"])}</span>{i["more"]}</button></div>') if 'more' in d else ''
    return (f'<div class="elementor-shortcode"><section class="city-region-projects" data-initial="{esc(d["initial"])}"><div class="city-region-projects__head">'
            f'<h2 class="city-region-projects__title">{esc(d["title"])}</h2><div class="city-region-projects__head-right"><p class="city-region-projects__desc">{esc(d["description"])}</p>'
            f'<a class="city-region-projects__viewall" href="{esc(d["viewAll"]["href"])}"><span>{esc(d["viewAll"]["label"])}</span>{i["viewAll"]}</a></div></div>'
            f'<div class="city-region-projects__grid">{cards}</div>{more}</section></div>')


KINDS = {
    'text': (p_text, r_text), 'heading': (p_heading, r_heading), 'image': (p_image, r_image), 'button': (p_button, r_button),
    'iconList': (p_icon_list, r_icon_list), 'counter': (p_counter, r_counter), 'iconBox': (p_icon_box, r_icon_box),
    'icon': (p_icon, r_icon), 'html': (p_html, r_html), 'reviews': (p_reviews, r_reviews), 'models': (p_models, r_models),
    'projectGrid': (p_project_grid, r_project_grid), 'cityProjects': (p_city_projects, r_city_projects),
}


def kind_of(w):
    """The data kind of a widget, from its Elementor type and, for shortcodes, what WordPress drew in it."""
    t = w['data-widget_type'].split('.')[0]
    if t == 'shortcode':
        body = shortcode_body(w)
        first = kids(body)[0] if kids(body) else None
        cls = ' '.join(first.get('class', [])) if first else ''
        return {'': 'reviews', 'models-wrapper': 'models', 'projects-wrapper': 'projectGrid', 'city-region-projects': 'cityProjects',
                'adu_max_container': 'calculator', 'adu-cities-dir adu-cities-dir--cards': 'cityDirectory'}.get(cls, 'unknown:' + cls)
    return {'text-editor': 'text', 'heading': 'heading', 'theme-post-title': 'heading', 'image': 'image', 'button': 'button',
            'icon-list': 'iconList', 'counter': 'counter', 'icon-box': 'iconBox', 'icon': 'icon', 'html': 'html',
            'template': 'html', 'nested-accordion': 'accordion'}.get(t, 'unknown:' + t)


# ---------- comparing markup the way a browser reads it ----------
def tree(html):
    out = []

    def walk(el):
        for c in el.children:
            if isinstance(c, Comment):
                continue
            if isinstance(c, NavigableString):
                t = WS.sub(' ', str(c)).strip(SPACE)
                if t:
                    out.append(('T', t))
                continue
            # a style's line breaks are spacing too (inner() collapses them)
            a = tuple(sorted((k, ' '.join(v) if isinstance(v, list) else WS.sub(' ', v) if k == 'style' else v) for k, v in c.attrs.items()))
            out.append(('<', c.name, a))
            if c.name not in ('style', 'script'):
                walk(c)
            else:
                out.append(('T', WS.sub(' ', c.get_text()).strip()))
            out.append(('>', c.name))
    walk(BeautifulSoup(html, 'html.parser'))
    return out


def same(a, b):
    return tree(a) == tree(b)


def first_difference(a, b):
    x, y = tree(a), tree(b)
    for i, (p, q) in enumerate(zip(x, y)):
        if p != q:
            return f'{p} != {q}'
    return f'length {len(x)} != {len(y)}'


# ---------- the questions (Elementor's nested accordion: each answer is a container holding one text widget) ----------
def p_accordion(w):
    parts = kids(w)
    box = parts[0]
    schema = None
    if len(parts) == 2 and parts[1].name == 'script' and dict(parts[1].attrs) == {'type': 'application/ld+json'}:
        schema = parts[1].string
    elif len(parts) != 1:
        raise Mismatch('accordion parts')
    if box.get('class') != ['e-n-accordion']:
        raise Mismatch('accordion box')
    if set(box.attrs) != {'class', 'aria-label'}:
        raise Mismatch('accordion attributes')
    items, icons = [], {}
    for i, det in enumerate(kids(box)):
        item_id = det.get('id', '')
        m = re.fullmatch(r'e-n-accordion-item-(\d+)', item_id)
        if det.name != 'details' or not m or det['class'] != ['e-n-accordion-item'] or set(det.attrs) - {'id', 'class', 'open'}:
            raise Mismatch('accordion item')
        summary, region = kids(det)
        is_open = 'open' in det.attrs
        want = {'class': ['e-n-accordion-item-title'], 'data-accordion-index': str(i + 1), 'tabindex': '0' if i == 0 else '-1',
                'aria-expanded': 'true' if is_open else 'false', 'aria-controls': item_id}
        if dict(summary.attrs) != want:
            raise Mismatch(f'accordion title attributes {dict(summary.attrs)}')
        header, icon = kids(summary)
        title = only(header, 'div', 'e-n-accordion-item-title-text')
        opened, closed = kids(icon)
        icons = {'opened': inner(opened), 'closed': inner(closed)}
        cid = region['data-id']
        if dict(region.attrs) != {'role': 'region', 'aria-labelledby': item_id, 'data-id': cid, 'data-element_type': 'container', 'data-e-type': 'container',
                                  'class': ['elementor-element', f'elementor-element-{cid}', 'e-con-full', 'e-flex', 'e-con', 'e-child']}:
            raise Mismatch('accordion answer container')
        text = only(region)
        wid = text['data-id']
        if dict(text.attrs) != {'class': ['elementor-element', f'elementor-element-{wid}', 'elementor-widget', 'elementor-widget-text-editor'],
                                'data-e-type': 'widget', 'data-element_type': 'widget', 'data-id': wid, 'data-widget_type': 'text-editor.default'}:
            raise Mismatch('accordion answer widget')
        items.append({'item': m[1], 'open': is_open, 'question': inner(title), 'container': cid, 'widget': wid, 'answer': inner(text)})
    d = {'label': box['aria-label'], 'items': items, 'icons': icons}
    if schema is not None:
        d['schema'] = schema
    return d


def r_accordion(d):
    out = []
    for i, it in enumerate(d['items']):
        iid = f'e-n-accordion-item-{it["item"]}'
        summary = attrs_html([('class', 'e-n-accordion-item-title'), ('data-accordion-index', i + 1), ('tabindex', 0 if i == 0 else -1),
                              ('aria-expanded', 'true' if it['open'] else 'false'), ('aria-controls', iid)])
        out.append(f'<details id="{iid}" class="e-n-accordion-item"{" open" if it["open"] else ""}><summary{summary}>'
                   f'<span class="e-n-accordion-item-title-header"><div class="e-n-accordion-item-title-text">{it["question"]}</div></span>'
                   f'<span class="e-n-accordion-item-title-icon"><span class="e-opened">{d["icons"]["opened"]}</span><span class="e-closed">{d["icons"]["closed"]}</span></span></summary>'
                   f'<div role="region" aria-labelledby="{iid}" class="elementor-element elementor-element-{it["container"]} e-con-full e-flex e-con e-child" data-id="{it["container"]}" data-element_type="container" data-e-type="container">'
                   f'<div class="elementor-element elementor-element-{it["widget"]} elementor-widget elementor-widget-text-editor" data-e-type="widget" data-element_type="widget" data-id="{it["widget"]}" data-widget_type="text-editor.default">{it["answer"]}</div></div></details>')
    schema = f'<script type="application/ld+json">{d["schema"]}</script>' if 'schema' in d else ''
    return f'<div class="e-n-accordion" aria-label="{esc(d["label"])}">{"".join(out)}</div>{schema}'


# ---------- the cost calculator: the site draws its own (lib/calculator/), from the choices the live one starts with ----------
COUNTY_ORDER = None


def p_calculator(w):
    """The same choices lib/calculator/fromCompact.ts (pluginOptionsOf) reads from the plugin's markup."""
    body = shortcode_body(w)
    block = only(body, 'div', 'adu_max_container')
    h2 = block.find('h2')
    head = None
    if h2 is not None:
        sub = block.find(class_='adun_ter_subhead')
        p = h2.find_next_sibling('p')
        head = {'eyebrow': text_of(sub) if sub else '', 'title': WS.sub(' ', h2.get_text()).strip(), 'text': WS.sub(' ', p.get_text()).strip() if p else ''}
    options = [(WS.sub(' ', o.get_text()).strip(), o.get('value', ''), 'selected' in o.attrs) for o in block.find_all('option')]
    options = [o for o in options if o[1] != '' and o[0] != 'Select County']
    pills = [{'label': WS.sub(' ', p.find(class_='adu_pill_title').get_text()).strip(), 'size': int(p['data-size'])}
             for p in block.find_all(class_='adu_pill') if p.name == 'div']
    shown = block.find(class_='adu_size_val_text')
    d = {'size': int(shown.get_text().strip()) if shown and shown.get_text().strip().isdigit() else 0, 'presets': pills,
         'counties': [o[0] for o in options]}
    chosen = [o[0] for o in options if o[2]]
    if head:
        d['head'] = head
    if chosen:
        d['county'] = chosen[0]
    return d


KINDS['accordion'] = (p_accordion, r_accordion)
KINDS['calculator'] = (p_calculator, None)


# ---------- the city list of /cities/ and /reno/cities/: search box, city cards, "Show more" ----------
def p_city_card(item, base, extra):
    """One city card: its classes are `base`, then `extra` on the cards a "Show more" button shows. Returns it and its arrow"""
    want = base.split()
    if item['class'][:len(want)] != want or item['class'][len(want):] not in ([], [extra]) or set(item.attrs) - {'data-city'} != {'class'}:
        raise Mismatch('city card')
    image, meta = kids(item) if len(kids(item)) == 2 else (None, only(item))
    mparts = kids(meta)
    h3, lw = kids(mparts[0])
    a = only(lw, 'a')
    if set(a.attrs) - {'aria-label'} != {'href'} or image is not None and image['class'] != ['model-city-image'] or meta['class'] != ['model-city-meta']:
        raise Mismatch('city card parts')
    card = {**({'city': item['data-city']} if item.get('data-city') is not None else {}), **({} if image is None else {'photo': parse_photo(only(image, 'img'))}),
            'title': text_of(h3), 'href': a['href'], **({'label': a['aria-label']} if a.get('aria-label') is not None else {})}
    if extra in item['class']:
        card['extra'] = True
    if len(mparts) == 2:
        if mparts[1]['class'] != ['model-city-description']:
            raise Mismatch('city card description')
        card['description'] = inner(mparts[1])
    elif len(mparts) != 1:
        raise Mismatch('city card meta')
    return card, inner(a)


def r_city_card(c, arrow, base, extra):
    label = f' aria-label="{esc(c["label"])}"' if 'label' in c else ''
    return (f'<div class="{base}{" " + extra if c.get("extra") else ""}"' + (f' data-city="{esc(c["city"])}"' if 'city' in c else '') + '>'
            + (f'<div class="model-city-image">{render_photo(c["photo"])}</div>' if 'photo' in c else '') +
            f'<div class="model-city-meta"><div class="model-city-title-wrapper"><h3 class="model-city-title">{esc(c["title"])}</h3>'
            f'<div class="model-city-link-wrapper"><a{label} href="{esc(c["href"])}">{arrow}</a></div></div>'
            + (f'<div class="model-city-description">{c["description"]}</div>' if 'description' in c else '') + '</div></div>')


DIR_CARD = 'model-city-item adu-cities-dir__card'


def p_city_directory(w):
    body = shortcode_body(w)
    parts = kids(body)
    if len(parts) != 2 or parts[1].name != 'script' or dict(parts[1].attrs) != {'type': 'text/imkat-inline'}:
        raise Mismatch('city list parts')
    box, script = parts
    if box['class'] != ['adu-cities-dir', 'adu-cities-dir--cards'] or set(box.attrs) != {'class'}:
        raise Mismatch('city list box')
    searchwrap, region, empty = kids(box)
    label = only(searchwrap, 'label', 'adu-cities-dir__search')
    sicon, field = kids(label)
    if field.name != 'input' or set(field.attrs) != {'aria-label', 'placeholder', 'type'} or field['type'] != 'text':
        raise Mismatch('city list search')
    if region.name != 'section' or region['class'] != ['adu-cities-dir__region'] or set(region.attrs) != {'class', 'data-region'}:
        raise Mismatch('city list region')
    grid, morewrap = kids(region)
    if grid['class'] != ['adu-cities-dir__grid'] or morewrap['class'] != ['adu-cities-dir__morewrap']:
        raise Mismatch('city list grid')
    btn = only(morewrap, 'button', 'adu-cities-dir__more')
    blabel, bicon = kids(btn)
    cards, arrow = [], None
    for item in kids(grid):
        card, arrow = p_city_card(item, DIR_CARD, 'is-extra')
        if 'city' not in card or 'label' not in card:
            raise Mismatch('city card without its city')
        cards.append(card)
    if empty.name != 'p' or empty['class'] != ['adu-cities-dir__empty'] or set(empty.attrs) != {'class', 'hidden'}:
        raise Mismatch('city list empty line')
    return {'search': {'label': field['aria-label'], 'placeholder': field['placeholder']}, 'region': region['data-region'], 'cards': cards,
            'more': {'label': text_of(blabel), 'more': btn['data-more'], 'less': btn['data-less']}, 'empty': inner(empty),
            'icons': {'search': str(sicon), 'arrow': arrow, 'more': str(bicon)}, 'script': script.string}


def r_city_directory(d):
    i = d['icons']
    cards = ''.join(r_city_card(c, i['arrow'], DIR_CARD, 'is-extra') for c in d['cards'])
    m = d['more']
    return (f'<div class="elementor-shortcode"><div class="adu-cities-dir adu-cities-dir--cards"><div class="adu-cities-dir__searchwrap"><label class="adu-cities-dir__search">{i["search"]}'
            f'<input aria-label="{esc(d["search"]["label"])}" placeholder="{esc(d["search"]["placeholder"])}" type="text"/></label></div>'
            f'<section class="adu-cities-dir__region" data-region="{esc(d["region"])}"><div class="adu-cities-dir__grid">{cards}</div>'
            f'<div class="adu-cities-dir__morewrap"><button class="adu-cities-dir__more" data-less="{esc(m["less"])}" data-more="{esc(m["more"])}" type="button"><span>{esc(m["label"])}</span>{i["more"]}</button></div></section>'
            f'<p class="adu-cities-dir__empty" hidden>{d["empty"]}</p></div><script type="text/imkat-inline">{d["script"]}</script></div>')


KINDS['cityDirectory'] = (p_city_directory, r_city_directory)
