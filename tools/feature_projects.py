"""Featured projects: these show first everywhere projects are listed on the main site.

- content/cms/import-projects-main.json: featured get order 1-6 (CMS order and cards.json order follow it)
- public/wp/cards.json: re-sorted (used by Load more, city pages and custom service pages)
- every captured project grid (.projects-wrapper, the /adu-projects/ listing): featured cards first, same card count
  (related-project rows on single project pages are left alone; /adus-for-investors/ keeps duplexes first)
Runs after build_cards.py. Change the list below to change the featured projects.
Usage: python3 tools/feature_projects.py <repo>
"""
import json, os, sys, glob
from bs4 import BeautifulSoup

FEATURED = [
    "/project/spanish-adu/",        # Spanish ADU, 684 sqft
    "/project/davis-adu-project/",  # Davis ADU
    "/project/749-sqft-adu/",
    "/project/auburn-adu-2/",       # Auburn ADU, 700 sqft
    "/project/736-sqft-adu/",
    "/project/larch-adu-2/",        # Larch ADU
]
SKIP_PAGES = {"/adus-for-investors/"}
# pages whose projects row starts with its own projects (owner, 2026-12-13)
ATTACHED = ["/project/attached-adu-2/", "/project/attached-adu/", "/project/farmhouse-adu/"]  # Elk Grove, Folsom, Farmhouse ADU in Penryn
PAGE_FIRST = {"/detached-adu/": ATTACHED, "/attached-adu/": ATTACHED}

REPO = sys.argv[1]
slug = lambda h: h.strip("/").split("/")[-1]

# 1) CMS import order
imp_path = os.path.join(REPO, "content", "cms", "import-projects-main.json")
data = json.load(open(imp_path))
fs = [slug(h) for h in FEATURED]
for d in data:
    if d.get("slug") in fs:
        d["order"] = fs.index(d["slug"]) + 1
    elif isinstance(d.get("order"), (int, float)) and d["order"] <= 6:
        d["order"] = d["order"] + 6
json.dump(data, open(imp_path, "w"), ensure_ascii=False, indent=1)

# 2) cards.json
cards_path = os.path.join(REPO, "public", "wp", "cards.json")
cards = json.load(open(cards_path))
rank = {h: i for i, h in enumerate(FEATURED)}
cards["projects"].sort(key=lambda p: rank.get(p["href"], len(FEATURED)))  # stable: the rest keep their order
json.dump(cards, open(cards_path, "w"), ensure_ascii=False)
card_html = {p["href"]: p["html"] for p in cards["projects"]}
missing = [h for h in FEATURED if h not in card_html]
if missing:
    print("feature_projects: no card for", missing)


def href_of(item):
    a = item.find("a", href=True)
    return a["href"] if a else ""


# 3) captured project grids
pages = json.load(open(os.path.join(REPO, "content", "wp", "pages.json")))
changed = 0
for path, meta in pages.items():
    if path.startswith("/reno/") or path in SKIP_PAGES:
        continue
    fp = os.path.join(REPO, "content", "wp", "html", meta["id"] + ".html")
    if not os.path.exists(fp):
        continue
    raw = open(fp).read()
    if "project-item" not in raw:
        continue
    s = BeautifulSoup(raw, "html.parser")
    touched = False
    for w in s.select(".projects-wrapper"):
        if "related-projects-wrapper" in (w.get("class") or []):
            continue
        items = w.select(".project-item")
        if not items:
            continue
        parent = items[0].parent
        if any(i.parent is not parent for i in items):
            continue
        n = len(items)
        current = [href_of(i) for i in items]
        first = PAGE_FIRST.get(path, [])
        want = [h for h in first if h in card_html] + [h for h in FEATURED if h in card_html and h not in first] + [h for h in current if h not in rank and h not in first]
        want = want[:n]
        if want == current:
            continue
        by_href = {href_of(i): i for i in items}
        for i in items:
            i.extract()
        for h in want:
            parent.append(by_href.get(h) or BeautifulSoup(card_html[h], "html.parser"))
        touched = True
    # the /adu-projects/ listing: each card sits in its own .project-card-wrap; Load more continues from
    # cards.json, so the first cards here must be exactly the first cards of cards.json
    for w in s.select("#projects-wrapper.projects-listing-wrapper"):
        wraps = [x for x in w.select(".project-card-wrap") if x.select_one(".project-item")]
        order = [p["href"] for p in cards["projects"]][: len(wraps)]
        if [href_of(x.select_one(".project-item")) for x in wraps] == order:
            continue
        for x, h in zip(wraps, order):
            x.select_one(".project-item").replace_with(BeautifulSoup(card_html[h], "html.parser"))
        touched = True
    if touched:
        open(fp, "w").write(str(s))
        changed += 1
print("featured projects: grids updated on", changed, "pages")
