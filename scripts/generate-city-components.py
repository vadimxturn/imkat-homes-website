#!/usr/bin/env python3
"""Writes the city page components from the live layouts: run it only when live changes the structure of a city page.

scripts/extract-city-pages.py stops when a copied city page has a section structure the components do not draw. Then:
  1. check on https://imkatconstruction.com that the change is real (CLAUDE.md, rule 0: live wins)
  2. if a section or widget is new, name it below (SECTIONS, and RATING for a heading holding the Google rating)
  3. python3 scripts/generate-city-components.py
  4. python3 scripts/extract-city-pages.py, then npx tsc --noEmit and the checks of docs/rebuild-plan.md

The stored copies of the city pages were removed on 2026-12-22: every city page is the client's own design now
(content/client-design.json) and nothing read them. Before running this, put them back from git history:
  git log --diff-filter=D --format=%h -1 -- content/wp/html/cities-alameda-adu-builder.html
  git checkout <that commit>^ -- content/wp/html

It reads one copied page per layout (REP: the one with every optional widget) and every city page of
content/wp/recaptured.json, and writes:
  components/sections/city-live/l<layout>/<Section>.tsx   each section's containers, classes and settings as on live,
                                                         and one widget component per widget, fed from the page data
  scripts/citypages/fields.json                          which page field each widget fills, its class, and the
                                                         section structures the extractor accepts
  types/cityPage.ts (from "The sections of the live city layout" on)   the data type of each layout
Widgets with the same content on every page (a title drawn for phones and for desktops) share one field. The first
four photos of a page load at once (eager), the rest lazily.
"""
import json, re, sys, collections
from pathlib import Path
from bs4 import BeautifulSoup, Tag

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / 'scripts'))
from citypages import read as core, widgets as W  # noqa: E402

OUT = REPO / 'components' / 'sections' / 'city-live'
FIELDS = REPO / 'scripts' / 'citypages' / 'fields.json'
TYPES = REPO / 'types' / 'cityPage.ts'
TYPES_START = '/** The sections of the live city layout '

SECTIONS = {
    '29170': {'2f679a42': 'hero', '206c86de': 'trusted', '1b150d67': 'regulations', '55c1ae07': 'types', '7ae276f6': 'cost',
              '646b0e2': 'projects', '513bf337': 'process', '65b7d1b9': 'reasons', '2eb5df05': 'estimate'},
    '7699': {'7e163fc': 'hero', 'f549484': 'trusted', '10673e0': 'stats', '7040c78': 'models', '3df1448': 'calculator',
             'a895c5b': 'slideshow', '63d7d45': 'reasons', 'd627439': 'types', '7f06aeb': 'walkthrough', 'fbc4e93': 'regulations',
             '8476f17': 'projects', 'e2f69a9': 'process', 'd899e2a': 'compare', '6e4926e': 'marquee', 'd2c95ba': 'financing',
             'ca8c3bb': 'reviews', 'd29ef5c': 'dream', 'e087b81': 'faq'},
    '29183': {'645fd075': 'hero', '7d8142f0': 'coverage', '58f2df64': 'directory', '487c6594': 'why', '43245857': 'oneTeam',
              '243c93d': 'estimate'},
}
# representative page per layout: the one with every optional widget
REP = {'29170': 'content/wp/html/cities-alameda-adu-builder.html', '7699': 'content/wp/html/cities-rio-linda-adu-builder.html',
       '29183': 'content/wp/html/cities.html'}
NAMES = {'heading': 'heading', 'text': 'text', 'image': 'photo', 'button': 'button', 'iconList': 'list', 'counter': 'counter',
         'iconBox': 'box', 'icon': 'icon', 'html': 'html'}
TS_TYPE = {'heading': 'HeadingData', 'text': 'Html', 'image': 'ImageData', 'button': 'ButtonData', 'iconList': 'IconListData',
           'counter': 'CounterData', 'iconBox': 'IconBoxData', 'icon': 'IconData', 'html': 'Html', 'reviews': 'ReviewsData',
           'models': 'ModelsData', 'projectGrid': 'ProjectGridData', 'cityProjects': 'CityProjectsData', 'accordion': 'AccordionData',
           'calculator': 'CalculatorData', 'cityDirectory': 'CityDirectoryData'}
COMPONENT = {'heading': 'Heading', 'text': 'Text', 'image': 'Image', 'button': 'Button', 'iconList': 'IconList', 'counter': 'Counter',
             'iconBox': 'IconBox', 'icon': 'Icon', 'html': 'HtmlBlock', 'reviews': 'Reviews', 'models': 'Models', 'projectGrid': 'ProjectGrid',
             'cityProjects': 'CityProjects', 'accordion': 'Accordion', 'calculator': 'Calculator', 'cityDirectory': 'CityDirectory'}
# a heading that holds only the Google rating figure; its label is the next widget
RATING = {'1e55a1fa'}
SINGLE = {'reviews': 'reviews', 'models': 'models', 'projectGrid': 'projects', 'cityProjects': 'projects', 'accordion': 'questions',
          'calculator': 'calculator', 'cityDirectory': 'cities'}

rec = json.loads((REPO / 'content/wp/recaptured.json').read_text())
pages = {}
for p, v in rec.items():
    if not re.match(r"^/(reno/)?cities/([^/]+/)?$", p): continue
    r = core.read_page(REPO / v['file'])
    pages[p] = r
by_layout = collections.defaultdict(list)
for p, r in pages.items():
    by_layout[r['layout']].append(p)

fields = {}
types_out = []
for layout, secnames in SECTIONS.items():
    paths = by_layout[layout]
    rep = BeautifulSoup((REPO / REP[layout]).read_text(), 'html.parser').find('div')
    # every widget's data on every page of the layout, to name mirrored widgets once
    values = collections.defaultdict(dict)
    for p in paths:
        for s in pages[p]['sections']:
            for wid, (kind, data) in s['widgets'].items():
                values[wid][p] = json.dumps(data, sort_keys=True)
    fmap = {'sections': [], 'widgets': {}}
    img_seen = 0
    first_title = None
    for sec in rep.find_all(recursive=False):
        sid = sec['data-id']
        sname = secnames[sid]
        fps = sorted({next(s['fingerprint'] for s in pages[p]['sections'] if s['id'] == sid) for p in paths})
        fmap['sections'].append({'id': sid, 'name': sname, 'structures': fps})
        counters = collections.Counter()
        names = {}  # wid -> field
        kinds = {}
        optional = set()
        for w in sec.select('[data-widget_type]'):
            if w.find_parent(attrs={'data-widget_type': True}) is not None:
                continue
            wid = w['data-id']
            kind = W.kind_of(w)
            kinds[wid] = kind
            if len(values[wid]) < len(paths):
                optional.add(wid)
            # the same content as an earlier widget on every page: draw it from the same field
            twin = next((o for o in names if kinds[o] == kind and values[o] == values[wid]), None)
            if twin:
                names[wid] = names[twin]
                continue
            if w['data-widget_type'].startswith('theme-post-title'):
                names[wid] = 'title'
            elif kind in SINGLE and SINGLE[kind] not in names.values():
                names[wid] = SINGLE[kind]
            else:
                counters[kind] += 1
                names[wid] = f'{NAMES.get(kind, kind)}{counters[kind]}'
            fmap['widgets'][wid] = {'section': sname, 'field': names[wid], 'kind': kind, 'class': ' '.join(w['class'])}
        for w in sec.select('[data-widget_type]'):
            wid = w['data-id']
            if wid in names:
                fmap['widgets'].setdefault(wid, {'section': sname, 'field': names[wid], 'kind': kinds[wid], 'class': ' '.join(w['class'])})

        # ---- the component ----
        used = set()
        lines = []

        def attrs_of(el, skip):
            return {k: (' '.join(v) if isinstance(v, list) else v) for k, v in el.attrs.items() if k not in skip}

        def emit(el, depth):
            global img_seen, first_title
            pad = '  ' * depth
            if el.get('data-widget_type'):
                wid = el['data-id']
                kind = kinds[wid]
                comp = COMPONENT[kind]
                used.add(comp)
                cls = ' '.join(el['class'])
                prefix = f'elementor-element elementor-element-{wid} '
                assert cls.startswith(prefix), cls
                rest = attrs_of(el, {'class', 'data-id', 'data-element_type', 'data-e-type', 'data-settings', 'data-widget_type'})
                assert not rest, rest
                props = [f'id="{wid}"', f'cls="{cls[len(prefix):]}"']
                wt = el['data-widget_type']
                default_wt = {'Heading': 'heading.default', 'Text': 'text-editor.default', 'Image': 'image.default', 'Button': 'button.default',
                              'IconList': 'icon-list.default', 'Counter': 'counter.default', 'IconBox': 'icon-box.default', 'Icon': 'icon.default',
                              'HtmlBlock': 'html.default', 'Accordion': 'nested-accordion.default'}.get(comp, 'shortcode.default')
                if wt != default_wt:
                    props.append(f'wt="{wt}"')
                if el.get('data-settings'):
                    props.append(f"settings={{{json.dumps(el['data-settings'])}}}")
                if wid in RATING:
                    props.append('ratingLabel={s.text5}')  # the label widget that follows it
                n_img = len(el.find_all('img'))
                if n_img and img_seen < 4:
                    props.append(f'eager={{{min(n_img, 4 - img_seen)}}}')
                img_seen += n_img
                field = names[wid]
                ref = f's.{field}'
                if wt.startswith('theme-post-title'):
                    if first_title is None:
                        first_title = ref
                    else:
                        props.append(f'copyOf={{{first_title}}}')
                line = f'{pad}<{comp} {" ".join(props)} d={{{ref}}} c={{c}} />'
                if wid in optional:
                    line = f'{pad}{{{ref} && <{comp} {" ".join(props)} d={{{ref}}} c={{c}} />}}'
                lines.append(line)
                return
            assert el.get('data-element_type') == 'container', el.name
            cid = el['data-id']
            cls = ' '.join(el['class'])
            prefix = f'elementor-element elementor-element-{cid} '
            assert cls.startswith(prefix), cls
            rest = attrs_of(el, {'class', 'data-id', 'data-element_type', 'data-e-type', 'data-settings', 'data-wpr-lazyrender'})
            assert not rest, rest
            props = [f'id="{cid}"', f'cls="{cls[len(prefix):]}"']
            if el.get('data-settings'):
                props.append(f"settings={{{json.dumps(el['data-settings'])}}}")
            children = [c for c in el.children if isinstance(c, Tag)]
            boxed = 'e-con-boxed' in el['class']
            if boxed:
                assert len(children) == 1 and children[0]['class'] == ['e-con-inner'], cid
                children = [c for c in children[0].children if isinstance(c, Tag)]
            used.add('Box')
            if not children:
                lines.append(f'{pad}<Box {" ".join(props)} />')
                return
            lines.append(f'{pad}<Box {" ".join(props)}>')
            for ch in children:
                emit(ch, depth + 1)
            lines.append(f'{pad}</Box>')

        emit(sec, 2)
        file_name = sname[0].upper() + sname[1:]
        comp_name = file_name + 'Section'
        doc = f'// Section "{sname}" of the live city layout {layout} (Elementor container {sid}). The structure is the live page\'s;\n// the content of every widget comes from the page\'s data (content/city-pages/).'
        src = [doc, f"import {{ {', '.join(sorted(used))} }} from '@/components/sections/city-live/widgets';",
               f"import type {{ CityPageSections{layout} }} from '@/types/cityPage';",
               "import type { CityPageContext } from '@/components/sections/city-live/context';", '',
               f"export default function {comp_name}({{ s, c }}: {{ s: CityPageSections{layout}['{sname}']; c: CityPageContext }}) {{",
               '  return (', *lines, '  );', '}', '']
        d = OUT / f'l{layout}'
        d.mkdir(parents=True, exist_ok=True)
        (d / f'{file_name}.tsx').write_text('\n'.join(src))
        # ---- its type ----
        tfields = {}
        for wid, f in names.items():
            tfields.setdefault(f, (TS_TYPE[kinds[wid]], wid in optional))
        types_out.append((layout, sname, tfields))
    fields[layout] = fmap

FIELDS.write_text(json.dumps(fields, indent=1) + '\n')
t = []
for layout in SECTIONS:
    t.append(f'/** The sections of the live city layout {layout}, in page order, and the content of each widget */')
    t.append(f'export interface CityPageSections{layout} {{')
    for (l, sname, tf) in types_out:
        if l != layout:
            continue
        t.append(f'  {sname}: {{')
        for f, (ty, opt) in tf.items():
            t.append(f'    {f}{"?" if opt else ""}: {ty};')
        t.append('  };')
    t.append('}')
    t.append('')
old = TYPES.read_text()
TYPES.write_text(old[:old.index(TYPES_START)] + '\n'.join(t))
print({l: len(f['widgets']) for l, f in fields.items()})
