#!/usr/bin/env python3
"""Turns the city pages copied from the live site into typed data for the city components.

The city pages (/cities/*, /reno/cities/* and the two lists) are copied from https://imkatconstruction.com by
tools/recapture.py into content/wp/html/ (listed in content/wp/recaptured.json). The site draws them with
components/sections/city-live/, which hold each live layout's structure (Elementor's containers, classes and settings)
and take the content of every widget from content/city-pages/. This script writes that content:

  content/city-pages/layouts/<layout>.json   per live layout (29170, 7699, 29183): its sections in order, the fields of
                                             each section, and the value most pages share for each field
  content/city-pages/pages/<id>.json         per page: its address, layout, the post classes of its root, the
                                             widgets whose class differs from the components', and the fields whose
                                             value differs from the layout's

It stops, naming the page and widget, when a page has a structure the components do not draw (the live layout
changed: the components must change first) or a widget whose content it cannot read back exactly: every widget is
drawn again from its data (scripts/citypages/widgets.py, the same drawing as lib/render/cityWidgets.ts) and compared.
Run it after copying city pages again: python3 scripts/extract-city-pages.py
"""
import collections, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from citypages import widgets as W  # noqa: E402
from citypages.read import read_page  # noqa: E402

FIELDS = json.loads((Path(__file__).resolve().parent / 'citypages' / 'fields.json').read_text())
OUT = ROOT / 'content' / 'city-pages'
CITY = re.compile(r'^/(reno/)?cities/([^/]+/)?$')


def main():
    copies = json.loads((ROOT / 'content/wp/recaptured.json').read_text())
    client = json.loads((ROOT / 'content/client-design.json').read_text())['pages']  # his own design: keep their stored data
    pages = {}
    for path, rec in sorted(copies.items()):
        if not CITY.match(path) or path in client:
            continue
        page = read_page(ROOT / rec['file'])
        spec = FIELDS.get(page['layout'])
        if not spec:
            sys.exit(f'{path}: live layout {page["layout"]} has no components: add it to scripts/generate-city-components.py')
        order = [s['id'] for s in spec['sections']]
        if [s['id'] for s in page['sections']] != order:
            sys.exit(f'{path}: its sections are not those of layout {page["layout"]}: {[s["id"] for s in page["sections"]]}')
        sections = collections.defaultdict(dict)
        classes = {}
        for sec, known in zip(page['sections'], spec['sections']):
            if sec['fingerprint'] not in known['structures']:
                sys.exit(f'{path}: section {known["name"]} ({sec["id"]}) has a structure the components do not draw; '
                         'compare it with the live page, then run scripts/generate-city-components.py first')
            for wid, (kind, data) in sec['widgets'].items():
                f = spec['widgets'].get(wid)
                if not f or f['kind'] != kind or f['section'] != known['name']:
                    sys.exit(f'{path}: widget {wid} ({kind}) is not one the components draw')
                old = sections[f['section']].get(f['field'])
                if old is not None and old != data:
                    sys.exit(f'{path}: widgets {wid} and its twin give field {f["section"]}.{f["field"]} different content')
                sections[f['section']][f['field']] = data
                if sec['classes'][wid] != f['class']:
                    classes[wid] = sec['classes'][wid]  # e.g. a widget hidden on this page only
        pages[path] = {'path': path, 'id': Path(rec['file']).stem, 'layout': page['layout'], 'root': page['root'],
                       'copiedFrom': rec['from'], 'captured': rec['captured'], **({'classes': classes} if classes else {}),
                       'sections': sections}

    # a project's card is the same on every page that shows it: kept once, pages name it by its address
    projects = {}
    for p in pages.values():
        for fs in p['sections'].values():
            for name, data in fs.items():
                if isinstance(data, dict) and 'cards' in data and 'viewAll' in data:
                    refs = []
                    for c in data['cards']:
                        card = {k: v for k, v in c.items() if k != 'hidden'}
                        if projects.setdefault(card['href'], card) != card:
                            sys.exit(f'{p["path"]}: the project {card["href"]} has a card unlike its card on other pages')
                        refs.append({'project': card['href'], **({'hidden': True} if c.get('hidden') else {})})
                    data['cards'] = refs
    (OUT / 'projects.json').parent.mkdir(parents=True, exist_ok=True)
    (OUT / 'projects.json').write_text(json.dumps(dict(sorted(projects.items())), indent=1, ensure_ascii=False) + '\n')
    (OUT / 'pages').mkdir(parents=True, exist_ok=True)
    (OUT / 'layouts').mkdir(parents=True, exist_ok=True)
    for layout, spec in FIELDS.items():
        mine = [p for p in pages.values() if p['layout'] == layout]
        fields = collections.defaultdict(dict)
        for wid, f in spec['widgets'].items():
            present = sum(1 for p in mine if f['field'] in p['sections'][f['section']])
            fields[f['section']][f['field']] = {'kind': f['kind'], 'optional': present < len(mine)}
        defaults = collections.defaultdict(dict)
        for s, fs in fields.items():
            for name in fs:
                seen = collections.Counter(json.dumps(p['sections'][s][name], sort_keys=True) for p in mine if name in p['sections'][s])
                if seen:
                    value, n = seen.most_common(1)[0]
                    if n > 1:
                        defaults[s][name] = json.loads(value)
        for p in mine:
            for s, fs in fields.items():
                own = p['sections'][s]
                for name in fs:
                    if name not in own:
                        if name in defaults[s]:
                            own[name] = None  # a widget this page does not have, though most pages do
                    elif name in defaults[s] and own[name] == defaults[s][name]:
                        del own[name]
            p['sections'] = {s: fs for s, fs in p['sections'].items() if fs}
        doc = {'layout': layout, 'sections': [{'name': s['name'], 'id': s['id']} for s in spec['sections']],
               'fields': fields, 'defaults': defaults}
        (OUT / 'layouts' / f'{layout}.json').write_text(json.dumps(doc, indent=1, ensure_ascii=False) + '\n')
    for p in pages.values():
        (OUT / 'pages' / f'{p["id"]}.json').write_text(json.dumps(p, indent=1, ensure_ascii=False) + '\n')
    print(f'{len(pages)} city pages -> content/city-pages/')


if __name__ == '__main__':
    try:
        main()
    except W.Mismatch as e:
        sys.exit(str(e))
