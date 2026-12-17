"""Reads one copied city page into its sections and the data of each widget (see scripts/extract-city-pages.py)."""
import hashlib, re
from pathlib import Path
from bs4 import BeautifulSoup, Comment
from . import widgets as W

ROOT_CLASS = re.compile(r'^elementor elementor-(\d+) elementor-location-(single|archive)(?: (.*))?$')
ROOT_ATTRS = {'class', 'data-elementor-id', 'data-elementor-post-type', 'data-elementor-type'}


def skeleton(section):
    """A section with every widget's content and class taken out: what the components draw without data."""
    s = BeautifulSoup(str(section), 'html.parser')
    for w in s.select('[data-widget_type]'):
        w.clear()
        del w['class']  # a page's own widget class is data (classes in content/city-pages/pages/)
    for c in s.find_all(string=lambda x: isinstance(x, Comment)):
        c.extract()
    # WP Rocket's lazy-render mark: the site takes it out of every page (lib/render/polish.ts)
    return re.sub(r'>\s+<', '><', re.sub(r' data-wpr-lazyrender(="[^"]*")?', '', str(s))).strip()


def fingerprint(section):
    return hashlib.sha1(skeleton(section).encode()).hexdigest()[:12]


def read_page(file):
    soup = BeautifulSoup(Path(file).read_text(), 'html.parser')
    root = soup.find('div')
    m = ROOT_CLASS.match(' '.join(root.get('class', [])))
    kind = root.get('data-elementor-type')
    if not m or set(root.attrs) != ROOT_ATTRS or root['data-elementor-id'] != m[1] or root['data-elementor-post-type'] != 'elementor_library' \
            or (m[2], kind) not in (('single', 'single-post'), ('archive', 'archive')):
        raise W.Mismatch(f'{file}: not the root of a live city page or city list')
    sections = []
    for sec in root.find_all(recursive=False):
        ws, classes = {}, {}
        for w in sec.select('[data-widget_type]'):
            if w.find_parent(attrs={'data-widget_type': True}) is not None:
                continue  # a widget inside a widget (the answers of the questions) is part of that widget
            kind_ = W.kind_of(w)
            if kind_ not in W.KINDS:
                raise W.Mismatch(f'{file}: widget {w["data-id"]} is {kind_}')
            parse, render = W.KINDS[kind_]
            try:
                data = parse(w)
            except W.Mismatch as e:
                raise W.Mismatch(f'{file}: widget {w["data-id"]} ({kind_}): {e}')
            if render:
                original = W.raw_inner(w)
                drawn = render(data)
                if not W.same(drawn, original):
                    raise W.Mismatch(f'{file}: widget {w["data-id"]} ({kind_}) does not come out of its data the same: {W.first_difference(original, drawn)}')
            ws[w['data-id']] = (kind_, data)
            classes[w['data-id']] = ' '.join(w.get('class', []))
        sections.append({'id': sec['data-id'], 'fingerprint': fingerprint(sec), 'widgets': ws, 'classes': classes})
    return {'layout': m[1], 'root': {'type': kind, 'post': m[3] or ''}, 'sections': sections}
