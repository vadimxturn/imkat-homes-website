"""Re-insert the inline scripts that live inside Elementor HTML widgets, at their original positions.

Scripts are stored as <script type="text/imkat-inline"> so they don't run during React hydration;
public/wp/js/app.js executes them in order once the page (and jQuery) are ready.
"""
import json, os, sys
from bs4 import BeautifulSoup

SRC, REPO = sys.argv[1], sys.argv[2]
SITE = sys.argv[3] if len(sys.argv) > 3 else "main"
SUF = "" if SITE == "main" else "-" + SITE
WEB = "wp" if SITE == "main" else "wp/" + SITE
cap = json.load(open(SRC))
pages = json.load(open(os.path.join(REPO, "content", "wp", f"pages{SUF}.json")))
SKIP = {"script", "noscript", "style", "link", "meta", "i-style"}


def el_kids(tag):
    return [c for c in tag.children if getattr(c, "name", None) and c.name not in SKIP]


done, missed = 0, []
for path, scripts in cap["scripts"].items():
    meta = pages.get(path)
    if not meta:
        missed.append((path, "page not built"))
        continue
    fpath = os.path.join(REPO, "content", "wp", "html", meta["id"] + ".html")
    soup = BeautifulSoup(open(fpath).read(), "html.parser")
    root = soup.find(attrs={"data-elementor-type": True})
    for s in scripts:
        anchor = root if s["anchor"] == "__main__" else soup.find(attrs={"data-id": s["anchor"]})
        if anchor is None:
            missed.append((path, s["anchor"]))
            continue
        parent = anchor
        ok = True
        for idx in s["path"]:
            kids = el_kids(parent)
            if idx >= len(kids):
                ok = False
                break
            parent = kids[idx]
        if not ok:
            missed.append((path, s["anchor"], "path"))
            parent = anchor
        tag = soup.new_tag("script", type="text/imkat-inline")
        tag.string = s["code"]
        kids = el_kids(parent)
        if ok and s["sibIndex"] < len(kids):
            kids[s["sibIndex"]].insert_before(tag)
        else:
            parent.append(tag)
        done += 1
    open(fpath, "w").write(str(soup))

json.dump(cap.get("blog", {}), open(os.path.join(REPO, "public", WEB, "blog.json"), "w"), ensure_ascii=False)
print(json.dumps({"inserted": done, "missed": missed, "blogTerms": list(cap.get("blog", {}).keys())}))
