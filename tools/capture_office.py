#!/usr/bin/env python3
"""Copy office-site pages (/sacramento/, /san-jose/, /bay-area/, /walnut-creek/) from the LIVE WordPress site.

The office sites are WordPress sub-sites with their own pages (like /reno/), but they were never captured: until
2026-12-16 we drew them as main-site pages with swapped text (lib/localSites.js). This reads the live page and keeps:
  content/local/pages/<site>/<slug>.html   the page body (the Elementor "wp-page" root), inline scripts stored as
                                           <script type="text/imkat-inline"> like tools/insert_scripts.py does
  public/wp/<site>/css/<slug>.css          the page's own Elementor CSS (uploads/sites/<n>/elementor/css/post-<id>.css)
  content/local/pages/index.json           which pages are captured, their CSS, WordPress page id and capture date
Taken out: the Trustindex reviews script (an outside script; lib/reviews.js fills that slot with our copy of the same
Google reviews). Then tools/fix_adu_count.py runs (agreed count "250+"). The plugin calculator markup is turned into
ours at render time (lib/calculator/fromCompact.ts). lib/localSites.js draws a captured page from its body instead of
the main page.

usage: python3 tools/capture_office.py SITE [PATH ...]     e.g.  capture_office.py sacramento /sacramento/
       (no PATH: every page of content/franchises/<SITE>.json)
"""
import datetime, json, re, subprocess, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LIVE = 'https://imkatconstruction.com'
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh) imkat-capture'}
INDEX = ROOT / 'content/local/pages/index.json'


def get(url):
    r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60)
    return r.geturl(), r.read().decode('utf-8', 'replace')


def element(html, start):
    """The whole element that opens at `start` (balanced <div>s)."""
    tag = re.compile(r'<(/?)div\b[^>]*>', re.S)
    depth = 0
    for m in tag.finditer(html, start):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return html[start:m.end()]
    raise ValueError('unbalanced page body')


def inline_scripts(body):
    def sub(m):
        attrs, code = m.group(1), m.group(2)
        if 'trustindex' in attrs:  # the outside reviews widget: we load no outside scripts (lib/reviews.js fills the slot)
            return ''
        if 'src=' in attrs or 'application/ld+json' in attrs:
            return m.group(0)
        return f'<script type="text/imkat-inline">{code}</script>'
    return re.sub(r'<script\b([^>]*)>(.*?)</script>', sub, body, flags=re.S)


def capture(site, path):
    if path in json.loads((ROOT / 'content/client-design.json').read_text())['pages']:
        raise ValueError(f'{path}: the client keeps his own design here (content/client-design.json), not the live page')
    url, html = get(LIVE + path)
    if not url.rstrip('/').endswith(path.rstrip('/')):
        raise SystemExit(f'{path}: live redirects to {url}')
    # a page, or the city list (an "archive" template, e.g. /bay-area/cities/)
    m = re.search(r'<div\b[^>]*data-elementor-type="(?:wp-page|archive)"', html)
    if not m:
        raise ValueError(f'{path}: no page body')
    start = m.start()
    body = inline_scripts(element(html, start))
    page_id = re.search(r'data-elementor-id="(\d+)"', body[:400]).group(1)
    css_url = re.search(rf"""href=['"]([^'"]*/elementor/css/post-{page_id}\.css)""", html)
    slug = path.strip('/').split('/', 1)[1].replace('/', '-') if path.strip('/') != site else 'home'
    out = ROOT / 'content/local/pages' / site / f'{slug}.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(body + '\n')
    css = None
    if css_url:
        _, text = get(css_url.group(1) if css_url.group(1).startswith('http') else LIVE + css_url.group(1))
        css_file = ROOT / 'public/wp' / site / 'css' / f'{slug}.css'
        css_file.parent.mkdir(parents=True, exist_ok=True)
        css_file.write_text(f'/* {css_url.group(1).replace(LIVE, "")} */\n' + text.replace('url(//', 'url(https://'))
        css = f'/wp/{site}/css/{slug}.css'
    return {'file': str(out.relative_to(ROOT)), 'css': css, 'wpPageId': page_id,
            'captured': datetime.date.today().isoformat(), 'from': LIVE + path}


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    site = sys.argv[1]
    paths = sys.argv[2:] or list(json.loads((ROOT / f'content/franchises/{site}.json').read_text())['pages'])
    index = json.loads(INDEX.read_text()) if INDEX.exists() else {}
    for p in paths:
        try:
            index[p] = capture(site, p)
        except ValueError as e:
            print('SKIPPED', e)
            continue
        print(p, '->', index[p]['file'], index[p]['css'])
    INDEX.write_text(json.dumps(dict(sorted(index.items())), indent=1) + '\n')
    # the agreed ADU count ("250+", owner 2026-12-13) on the copied pages too
    subprocess.run([sys.executable, str(ROOT / 'tools/fix_adu_count.py'), str(ROOT)], check=True)


if __name__ == '__main__':
    main()
