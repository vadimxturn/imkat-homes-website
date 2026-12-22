#!/usr/bin/env python3
"""Does our site still have the same sections as the LIVE WordPress site?

The job is a copy of https://imkatconstruction.com, not a redesign (CLAUDE.md, rule 0). This script compares the
section headings (h2/h3, in order) of every page with the live page and fails when a page drifts further from live.

  python3 scripts/live-check.py snapshot            read the live site once -> qa/live-sections.json (slow, ~10 min)
  python3 scripts/live-check.py compare BASE        e.g. http://localhost:4411 ; fails on NEW drift
  python3 scripts/live-check.py known BASE          re-record qa/live-sections-known.json (only after a restore,
                                                    so the list of pages that still differ gets SHORTER)

qa/live-sections-known.json lists the pages that differ from live today (the redesigns of December 10-14, to be undone
by the F tasks in HANDOFF.md). `compare` fails if a page outside that list differs, or a listed page differs more.
Not compared: the pages in content/client-design.json (the client's own designs, CLAUDE.md).
Ignored: the live mega menu, the footer, project/model card names (their order comes from the CMS), "200"/"250",
the Google rating 4.8/4.9 (one rating site-wide from content/reviews.json, lib/seo.js oneRating; live mixes both),
a live h2 that our page has as its h1 (same text and look; the h1 is kept for SEO, qa/seo-baseline.json).
"""
import concurrent.futures as cf, html, json, re, sys, urllib.error, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LIVE = 'https://imkatconstruction.com'
SNAP = ROOT / 'qa/live-sections.json'
KNOWN = ROOT / 'qa/live-sections-known.json'
CLIENT = ROOT / 'content/client-design.json'  # the client's own designs: rule 0 does not apply (CLAUDE.md)
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh) imkat-live-check'}
FOOTER = {'Company', 'ADU Services', 'Connect With Us', 'Models', 'Resources', 'Legal Pages',
          'Download Your ADU Design Brochure', 'See What We’re Building on Instagram'}


def fetch(url):
    try:
        r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40)
        return r.geturl(), r.read().decode('utf-8', 'replace')
    except (urllib.error.URLError, TimeoutError, ConnectionError):
        return None, ''


def norm(x):
    x = ' '.join(html.unescape(re.sub(r'<[^>]+>', ' ', x)).split())
    x = re.sub(r'\s+([?.!,])', r'\1', x)
    return re.sub(r'\b(200|250)\+?', 'N', x)[:90].strip()


def headings(page):
    page = re.sub(r'<script.*?</script>|<style.*?</style>|<header\b.*?</header>|<footer\b.*?</footer>', '', page, flags=re.S)
    out = []
    for x in re.findall(r'<h[23][^>]*>(.*?)</h[23]>', page, flags=re.S):
        x = norm(x)
        if x and x not in FOOTER and x not in out:
            out.append(x)
    return out


def h1s(page):
    return [norm(x) for x in re.findall(r'<h1[^>]*>(.*?)</h1>', page, flags=re.S)]


def key(x):  # spacing, case and punctuation are not a design change; nor is the Google rating (4.8/4.9)
    # norm() cuts at 90 characters, so a changed dash ("ADU — built" / "ADU: built") moves the cut: compare the first 64 letters
    return re.sub(r'[^a-z0-9]+', '', re.sub(r'\b4\.[89]\b', 'R', x).lower())[:64]


def card(x):  # names on project/model cards: order comes from the CMS, not a design change
    return re.fullmatch(r'(Model [A-Z0-9-]+|.*\bADU( Open House)?|\d+ SQFT.*)', x) is not None


def pages():
    return list(json.loads((ROOT / 'qa/seo-baseline.json').read_text())['pages'])


def snapshot():
    def one(p):
        url, body = fetch(LIVE + urllib.parse.quote(p, safe='/%'))
        if not url or urllib.parse.urlparse(url).path.rstrip('/') != urllib.parse.quote(p, safe='/%').rstrip('/'):
            return p, None  # not on live (new page) or live redirects it
        return p, headings(body)
    with cf.ThreadPoolExecutor(6) as ex:
        res = dict(ex.map(one, pages()))
    menu = {}  # headings on most live pages are the mega menu
    for h in res.values():
        for x in h or []:
            menu[x] = menu.get(x, 0) + 1
    common = {x for x, c in menu.items() if c > len(res) / 3}
    res = {p: (None if h is None else [x for x in h if x not in common]) for p, h in res.items()}
    SNAP.write_text(json.dumps({'live': LIVE, 'ignored': sorted(common), 'pages': res}, indent=1, ensure_ascii=False))
    print(f'{sum(h is not None for h in res.values())} live pages saved -> {SNAP.relative_to(ROOT)}')


def diff(base):
    snap = json.loads(SNAP.read_text())
    ign = set(snap['ignored'])
    mine = set(json.loads(CLIENT.read_text())['pages']) if CLIENT.exists() else set()
    todo = {p: h for p, h in snap['pages'].items() if h is not None and p not in mine}
    print(f'{len(mine)} pages in {CLIENT.relative_to(ROOT)} are the client\'s design and are not compared with live')

    def one(item):
        p, live = item
        _, body = fetch(base.rstrip('/') + urllib.parse.quote(p, safe='/%'))
        ours = [x for x in headings(body) if x not in ign]
        lk, ok = {key(x) for x in live}, {key(x) for x in ours}
        ok |= {key(x) for x in h1s(body)}  # the same heading made the page's h1 (SEO, qa/seo-baseline.json) is no change
        gone = [x for x in live if key(x) not in ok and not card(x)]
        new = [x for x in ours if key(x) not in lk and not card(x)]
        return p, {'removed': gone, 'added': new}
    with cf.ThreadPoolExecutor(8) as ex:
        return {p: d for p, d in ex.map(one, todo.items()) if d['removed'] or d['added']}


def main():
    if len(sys.argv) < 2 or sys.argv[1] not in ('snapshot', 'compare', 'known'):
        sys.exit(__doc__)
    if sys.argv[1] == 'snapshot':
        return snapshot()
    d = diff(sys.argv[2])
    if sys.argv[1] == 'known':
        KNOWN.write_text(json.dumps(d, indent=1, ensure_ascii=False))
        return print(f'{len(d)} pages still differ from live -> {KNOWN.relative_to(ROOT)}')
    known = json.loads(KNOWN.read_text()) if KNOWN.exists() else {}
    bad = []
    for p, x in sorted(d.items()):
        k = {'removed': [], 'added': [], **known.get(p, {})}  # an entry may hold only a note
        more = [('removed', s) for s in x['removed'] if s not in k['removed']] + \
               [('added', s) for s in x['added'] if s not in k['added']]
        if more:
            bad.append((p, more))
    fixed = [p for p in known if p not in d]
    print(f'{len(d)} pages differ from live ({len(known)} known), {len(fixed)} now match live again')
    for p, more in bad:
        print(f'  NEW DRIFT {p}: ' + '; '.join(f'{k} "{s}"' for k, s in more))
    if fixed:
        print('  Good: run "known" to record the pages that match live again: ' + ', '.join(fixed[:10]))
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
