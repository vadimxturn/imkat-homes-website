#!/usr/bin/env python3
"""Compare the <main> of pages on two running builds as element trees (attribute order, whitespace, React comments and
WP Rocket cache hashes ignored), and group the differences by kind.
Usage: python3 scripts/dom-check.py http://localhost:4410 http://localhost:4411 paths.txt   (needs: pip install beautifulsoup4)
paths.txt: one page address per line, e.g. /1-bedroom-adu-floor-plans/"""
import sys, re, json, urllib.request, collections
from concurrent.futures import ThreadPoolExecutor
from bs4 import BeautifulSoup, NavigableString, Comment
old, new, pf = sys.argv[1:4]; maxd = int(sys.argv[4]) if len(sys.argv) > 4 else 3
paths = [l.strip() for l in open(pf) if l.strip()]
def get(base, p):
    with urllib.request.urlopen(base + p) as r: return r.read().decode()
def norm(el, out, depth=0):
    for c in el.children:
        if isinstance(c, Comment): continue
        if isinstance(c, NavigableString):
            t = re.sub(r'\s+', ' ', str(c)).strip()
            if t: out.append(('T', t))
            continue
        # WP Rocket's cache hashes: no style or script reads them
        attrs = {k: (' '.join(v) if isinstance(v, list) else v) for k, v in c.attrs.items() if k != 'data-rocket-location-hash'}
        out.append(('<', c.name, tuple(sorted(attrs.items()))))
        norm(c, out, depth + 1)
        out.append(('>', c.name))
    return out
def tree(html):
    m = BeautifulSoup(html, 'html.parser').find('main')
    root = m.find(True)  # the template root: compared on its own
    return norm(root, [])
def cmp(p):
    try: a, b = tree(get(old, p)), tree(get(new, p))
    except Exception as e: return p, [f'ERROR {e}']
    if a == b: return p, []
    import difflib
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    diffs = []
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == 'equal': continue
        diffs.append(f'{op}: {a[i1:i2][:4]} -> {b[j1:j2][:4]}')
    return p, diffs
with ThreadPoolExecutor(8) as ex: res = list(ex.map(cmp, paths))
bad = [(p, d) for p, d in res if d]
print(f'{len(paths)} pages, {len(bad)} different')
kinds = collections.Counter()
for p, d in bad:
    for x in d: kinds[re.sub(r"'[^']{25,}'", "'…'", x)[:230]] += 1
for k, n in kinds.most_common(40): print(n, k)
