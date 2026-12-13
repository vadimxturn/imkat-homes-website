"""Sections the owner asked to remove, kept removed across rebuilds.  usage: remove_sections.py REPO"""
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
print("sections removed:", n)
