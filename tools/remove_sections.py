"""Owner's small page edits kept across rebuilds: sections to remove and exact text to shorten.  usage: remove_sections.py REPO"""
import json, os, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
REMOVE = {
    "/about-us/": ["97a4e2f"],  # "Built with Heart. Backed by Skill." / 250+ / Join the IMKAT community (owner, 2026-12-13)
}
pages = json.load(open(os.path.join(REPO, "content", "wp", "pages.json")))
n = 0
for path, ids in REMOVE.items():
    fp = os.path.join(REPO, "content", "wp", "html", pages[path]["id"] + ".html")
    s = BeautifulSoup(open(fp).read(), "html.parser")
    for i in ids:
        el = s.find(attrs={"data-id": i})
        if el:
            el.decompose()
            n += 1
    open(fp, "w").write(str(s))
# exact text swaps (file names under content/wp/html/)
TEXT = {
    ("detached-adu.html", "reno/reno-detached-adu.html"): [("Add Space. Add Comfort. Add Value Without Moving", "Add Space Without Moving")],  # owner, 2026-12-13: fits on phones
}
t = 0
for files, swaps in TEXT.items():
    for f in files:
        fp = os.path.join(REPO, "content", "wp", "html", f)
        if not os.path.exists(fp):
            continue
        raw = open(fp).read()
        new = raw
        for a, b in swaps:
            new = new.replace(a, b)
        if new != raw:
            open(fp, "w").write(new)
            t += 1
print("sections removed:", n, "| text edits:", t)

# model pages: the "Let's turn your backyard into a beautiful, income-generating space" line and its
# "Book Your Free Consultation" button above the estimate block (owner, 2026-12-14). The estimate block stays.
import re
LINE = re.compile(r"turn your backyard into a beautiful, income-generating space")
r = 0
for f in ("1-bedroom-adu-model.html", "reno/reno-1-bedroom-adu-model.html", "reno/reno-2-bedroom-adu-models.html",
          "reno/reno-3-bedroom-adu-models.html", "reno/reno-duplex-adu-models.html"):
    fp = os.path.join(REPO, "content", "wp", "html", f)
    if not os.path.exists(fp):
        continue
    s = BeautifulSoup(open(fp).read(), "html.parser")
    hit = s.find(string=LINE)
    if not hit:
        continue
    box = next(p for p in hit.parents if "e-con" in (p.get("class") or []))
    nxt = box.find_next_sibling(attrs={"data-widget_type": "button.default"})
    if nxt and "Consultation" in nxt.get_text():
        nxt.decompose()
    box.decompose()
    open(fp, "w").write(str(s))
    r += 1
print("model pages: consultation line removed on", r)

