"""Tidy every page's leftovers from WordPress, plus city-page copy fixes.

1. Drop top-level sections whose content is switched off on every device in WordPress (they only
   rendered as empty, padded gaps).
2. City pages: the template's visible copy says "San Jose" on other cities' pages; use the page's city.
Usage: python3 tools/clean_cities.py <repo>
"""
import glob, json, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
ALL_HIDDEN = {"elementor-hidden-desktop", "elementor-hidden-tablet", "elementor-hidden-mobile"}


def hidden_everywhere(el):
    return ALL_HIDDEN.issubset(set(el.get("class") or []))


def empty_section(sec):
    if hidden_everywhere(sec):
        return True
    import copy as _c
    probe = _c.copy(sec)
    for el in probe.find_all(class_="elementor-hidden-desktop"):
        if el.attrs is not None and hidden_everywhere(el):
            el.decompose()
    if not probe.get_text(strip=True) and not probe.find(["img", "iframe", "video", "svg", "form"]):
        return True
    kids = [c for c in sec.find_all(recursive=False) if getattr(c, "name", None)]
    inner = sec.find(class_="e-con-inner", recursive=False)
    if inner is not None:
        kids = [c for c in inner.find_all(recursive=False) if getattr(c, "name", None)]
    return bool(kids) and all(hidden_everywhere(k) for k in kids)


removed = fixed = 0
LOG = []
city_ids = {}
for fn, sub in (("pages.json", ""), ("pages-reno.json", "")):
    for p, m in json.load(open(os.path.join(REPO, "content", "wp", fn))).items():
        city_ids[m["id"]] = p

for fp in glob.glob(os.path.join(REPO, "content/wp/html/*.html")) + glob.glob(os.path.join(REPO, "content/wp/html/reno/*.html")):
    pid = os.path.relpath(fp, os.path.join(REPO, "content/wp/html"))[:-5]
    s = BeautifulSoup(open(fp).read(), "html.parser")
    root = s.find(attrs={"data-elementor-type": True})
    if root is None:
        continue
    changed = False
    for sec in list(root.find_all(recursive=False)):
        if getattr(sec, "name", None) and sec.get("data-id") and empty_section(sec):
            LOG.append((pid, sec.get("data-id"), (sec.get_text(" ", strip=True) or "")[:40]))
            sec.decompose()
            removed += 1
            changed = True
    for w in root.select('.models-wrapper[data-count="12"]'):
        w["data-count"] = "6"
        changed = True
    path = city_ids.get(pid, "")
    is_city = re.match(r"^(/reno)?/cities/[^/]+/$", path or "")
    if is_city and "san-jose" not in path:
        h1 = s.find("h1")
        city = re.sub(r".*\bin\s+", "", h1.get_text(" ", strip=True)) if h1 else ""
        city = re.sub(r",?\s*(California|CA)\b.*", "", city).strip()
        if city:
            for span in root.select(".city-title"):
                trail = " " if span.get_text().endswith(" ") else ""
                span.string = city + trail
                fixed += 1
                changed = True
        if city and city != "San Jose":
            for node in root.find_all(string=re.compile("San Jose")):
                if node.find_parent(class_="imk-faq") or node.find_parent("script"):
                    continue
                if any(hidden_everywhere(a) for a in node.parents if getattr(a, "get", None)):
                    continue
                node.replace_with(node.replace("San Jose", city))
                fixed += 1
                changed = True
    if changed:
        open(fp, "w").write(str(s))
print("empty sections removed:", removed, "| San Jose copy fixed:", fixed)
json.dump(LOG, open("/tmp/removed_sections.json", "w"))
