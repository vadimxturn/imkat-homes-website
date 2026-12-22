#!/usr/bin/env python3
"""Copy main-site and Reno pages again from the LIVE WordPress site (Rule 0, CLAUDE.md).

Between 2026-12-10 and 12-14 the stored copies of many pages (content/wp/html/<id>.html) were rewritten with new
designs, so the stored copy is no longer the live page. This puts the live page back: it reads the live page and
replaces the stored body with the same Elementor root (same data-elementor-type and id as the stored copy, e.g. the
"single-post" city template 29170 or a "wp-page"), inline scripts kept as <script type="text/imkat-inline"> like
tools/insert_scripts.py does, the Trustindex script taken out (lib/reviews.js fills that slot). Then
tools/fix_adu_count.py runs (agreed count "250+"). Links, uploads and the calculator are turned into ours at render
time (lib/seo.js, lib/calculator/fromCompact.ts), as for every stored page. The page's CSS files are not touched.
content/wp/recaptured.json lists the pages copied again; lib/content.js draws them from the copy, not a template.

Live's page-specific style block (<style id="elementor-frontend-inline-css">, e.g. a template page's hero photo) is
kept in front of the body. Note: the city pages are drawn by components from data extracted from their copies
(scripts/extract-city-pages.py, F3b); re-run that script after copying a city page again.
Projects, models and blog posts are kept as data only: run `node scripts/extract-copies.mjs` after copying one again; it
turns the HTML into data and removes it.

Do NOT run tools/build_all.sh afterwards to "clean" these pages: some of its steps are not repeatable (project cards).

City pages that are on live only under an office site (content/extra/cities.json, e.g. /cities/alamo-adu-builder/ is
https://imkatconstruction.com/bay-area/cities/alamo-adu-builder/) are copied from there into
content/wp/html/cities-<slug>.html; lib/moreCities.ts gives them the record of a main city page on the same template.

usage: python3 tools/recapture.py PATH [PATH ...]      e.g.  recapture.py /cities/alameda-adu-builder/
       python3 tools/recapture.py --list FILE           one path per line
"""
import datetime, json, re, subprocess, sys, time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from capture_office import LIVE, ROOT, element, inline_scripts  # noqa: E402
from capture_office import get as get_once  # noqa: E402


def get(url, tries=4):
    """The live server drops connections now and then: try again."""
    for n in range(tries):
        try:
            return get_once(url)
        except OSError:
            if n == tries - 1:
                raise
            time.sleep(5 * (n + 1))

INDEX = ROOT / 'content/wp/recaptured.json'  # pages drawn from their live copy (lib/content.js skips the templates)
PAGES = {**json.loads((ROOT / 'content/wp/pages.json').read_text()),
         **json.loads((ROOT / 'content/wp/pages-reno.json').read_text())}


def elementor_root(html):
    """(type, id) of the Elementor root that opens the page body, whatever the attribute order."""
    tag = re.match(r'\s*(?:<style\b[^>]*>.*?</style>\s*)?(<div\b[^>]*>)', html, re.S)
    tag = tag and [tag[1]]
    kind = tag and re.search(r'data-elementor-type="([a-z-]+)"', tag[0])
    num = tag and re.search(r'data-elementor-id="(\d+)"', tag[0])
    return (kind[1], num[1]) if kind and num else None


EXTRA = json.loads((ROOT / 'content/extra/pages.json').read_text())  # pages added later, with their own file
PACKAGES = json.loads((ROOT / 'content/package-pages.json').read_text())['pages']  # drawn from this file, not from the copy
OFFICE_CITIES = json.loads((ROOT / 'content/extra/cities.json').read_text())
CLIENT_DESIGN = json.loads((ROOT / 'content/client-design.json').read_text())['pages']  # never copied from live
OFFICES = ['bay-area', 'sacramento', 'san-jose', 'walnut-creek']


def office_source(path):
    """The live office-site page of a city that has no main-site page on live (/cities/x/ -> /bay-area/cities/x/)."""
    slug = path.split('/')[2]
    for office in OFFICES:
        try:
            url, _ = get(f'{LIVE}/{office}/cities/{slug}/')
        except OSError:
            continue
        if url.rstrip('/').endswith(slug):
            return f'/{office}/cities/{slug}/'
    raise ValueError(f'{path}: on no live office site')


def data_root(path):
    kind = re.match(r'(?:/reno)?/(project|models)/', path)
    return {'project': ('single-page', '7233'), 'models': ('single-post', '2347')}[kind[1]] if kind else ('single-post', '2068')


def recapture(path):
    """Copy `path` again from live; returns (stored file, live path it came from)."""
    if path in CLIENT_DESIGN:
        raise ValueError(f'{path}: the client keeps his own design here (content/client-design.json), not the live page')
    page = PAGES.get(path)
    source = path
    if page:
        out = ROOT / 'content/wp/html' / f"{page['id']}.html"
        # projects, models and blog posts are kept as data (content/page-copies/), not as HTML
        root = elementor_root(out.read_text()) if out.exists() else data_root(path)
    elif path in PACKAGES:  # live template 25011; lib/extra.js draws the copy with that template's CSS
        out = ROOT / 'content/extra/packages' / (path.strip('/').replace('/', '-') + '.html')
        out.parent.mkdir(exist_ok=True)
        root = ('single-post', '25011')
    elif path in EXTRA:
        out = ROOT / 'content/extra' / EXTRA[path]['file']
        root = elementor_root(out.read_text())
    elif path in OFFICE_CITIES:  # drawn by the city template until now (lib/moreCities.ts)
        source = office_source(path)
        out = ROOT / 'content/wp/html' / f"cities-{path.split('/')[2]}.html"
        root = ('single-post', '29170')
    else:
        raise SystemExit(f'{path}: not a stored page')
    if not root:  # rewritten past recognition: take the root of the first stored copy (git)
        first = subprocess.run(['git', 'log', '--diff-filter=A', '--format=%H', '--', str(out)], cwd=ROOT,
                               capture_output=True, text=True).stdout.split()
        if first:
            root = elementor_root(subprocess.run(['git', 'show', f'{first[-1]}:{out.relative_to(ROOT)}'], cwd=ROOT,
                                                 capture_output=True, text=True).stdout)
    if not root:
        raise ValueError(f'{path}: the stored copy has no Elementor root')
    url, html = get(LIVE + source)
    if not url.rstrip('/').endswith(source.rstrip('/')):
        raise ValueError(f'{path}: live redirects to {url}')
    # live may have moved the page to another template of the same kind (city pages: 29170 or 7699)
    found = [m for m in re.finditer(r'<div\b[^>]*>', html)
             if f'data-elementor-type="{root[0]}"' in m[0] and 'data-elementor-id=' in m[0]]
    same = [m for m in found if f'data-elementor-id="{root[1]}"' in m[0]]
    if not (same or len(found) == 1):
        raise ValueError(f'{path}: live has no single {root[0]} root ({len(found)})')
    i = (same or found)[0].start()
    body = inline_scripts(element(html, i))
    # the page's own styles that Elementor puts in the head (e.g. the hero photo of a template page)
    own = re.search(r'<style id="elementor-frontend-inline-css"[^>]*>.*?</style>', html, re.S)
    if own:
        body = own[0] + '\n' + body
    # the cache plugin's marker (WP Rocket), not part of the page
    out.write_text(re.sub(r' data-rocket-location-hash="[^"]*"', '', body) + '\n')
    return out.relative_to(ROOT), source


def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    paths = Path(args[1]).read_text().split() if args[0] == '--list' else args
    index = json.loads(INDEX.read_text()) if INDEX.exists() else {}
    copied = 0
    for p in paths:
        try:
            out, source = recapture(p)
            print(p, '->', out)
            copied += 1
            index[p] = {'captured': datetime.date.today().isoformat(), 'from': LIVE + source, 'file': str(out)}
            INDEX.write_text(json.dumps(dict(sorted(index.items())), indent=1) + '\n')
        except ValueError as e:
            print('SKIPPED', e)
    INDEX.write_text(json.dumps(dict(sorted(index.items())), indent=1) + '\n')
    # the count fix is for the pages just copied: nothing copied, nothing to fix
    if copied:
        subprocess.run([sys.executable, str(ROOT / 'tools/fix_adu_count.py'), str(ROOT)], check=True)


if __name__ == '__main__':
    main()
