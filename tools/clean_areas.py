"""Redesign the "Areas We Serve" section (city links) into a clean, searchable chip grid on both sites.

Finds each top-level section whose heading reads "Areas We Serve" and that holds a posts widget of /cities/ links.
Usage: python3 tools/clean_areas.py <repo>
"""
import glob, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]


def txt(n):
    return re.sub(r"\s+", " ", n.get_text(" ", strip=True)).strip() if n else ""


def build(node, idx):
    links, seen = [], set()
    for a in node.select('[data-widget_type^="posts"] a[href*="/cities/"]'):
        name = txt(a)
        if not name or a["href"] in seen:
            continue
        seen.add(a["href"])
        links.append((a["href"], name[:1].upper() + name[1:]))
    if len(links) < 4:
        return None
    links.sort(key=lambda x: x[1].lower())
    intro = ""
    for w in node.select('[data-widget_type="text-editor.default"]'):
        t = txt(w)
        if len(t) > 30:
            intro = t
            break
    chips = "".join(f'<li><a class="imk-areas__chip" href="{h}">{n}<span aria-hidden="true">→</span></a></li>' for h, n in links)
    fid = f"imk-areas-q{idx}"
    return f"""<section class="imk-areas" aria-labelledby="imk-areas-title{idx}">
<div class="imk-areas__inner">
<div class="imk-areas__head">
<div>
<p class="imk-eyebrow">Cities</p>
<h2 class="imk-areas__title" id="imk-areas-title{idx}">Areas We Serve</h2>
<p class="imk-areas__text">{intro}</p>
</div>
<div class="imk-areas__tools">
<label class="imk-areas__search" for="{fid}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="{fid}" type="search" placeholder="Find your city" autocomplete="off" aria-label="Find your city"></label>
<span class="imk-areas__count"><b>{len(links)}</b> cities served</span>
</div>
</div>
<ul class="imk-areas__grid">{chips}</ul>
<p class="imk-areas__empty" hidden>Don’t see your city? <a href="{'/reno' if '/reno/' in links[0][0] else ''}/contact-us/">Ask us</a>, we may still build there.</p>
<button type="button" class="imk-areas__more">Show all cities</button>
</div>
</section>"""


n = 0
files = glob.glob(os.path.join(REPO, "content/wp/html/*.html")) + glob.glob(os.path.join(REPO, "content/wp/html/reno/*.html"))
for fp in sorted(files):
    raw = open(fp).read()
    if "Areas We Serve" not in raw:
        continue
    s = BeautifulSoup(raw, "html.parser")
    root = s.find(attrs={"data-elementor-type": True})
    changed = False
    for i, h in enumerate([h for h in s.find_all(["h2", "h3"]) if txt(h) == "Areas We Serve"]):
        node = h
        while node.parent is not None and node.parent is not root:
            node = node.parent
        if node.parent is not root:
            continue
        new = build(node, i)
        if new:
            node.replace_with(BeautifulSoup(new, "html.parser"))
            changed = True
    if changed:
        open(fp, "w").write(str(s))
        n += 1
print("areas pages:", n)
