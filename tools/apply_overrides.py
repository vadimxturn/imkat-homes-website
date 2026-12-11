"""Swap redesigned sections into the captured WordPress pages.

content/overrides/<page-id>/<elementor data-id>.html replaces the element with that data-id.
Run after build_wp.py and insert_scripts.py.
"""
import os, sys, json
from bs4 import BeautifulSoup

REPO = sys.argv[1]
root = os.path.join(REPO, "content", "overrides")
done = []
for page_id in sorted(os.listdir(root)) if os.path.isdir(root) else []:
    fpath = os.path.join(REPO, "content", "wp", "html", page_id + ".html")
    if not os.path.exists(fpath):
        continue
    soup = BeautifulSoup(open(fpath).read(), "html.parser")
    for name in sorted(os.listdir(os.path.join(root, page_id))):
        data_id = name.rsplit(".", 1)[0]
        target = soup.find(attrs={"data-id": data_id})
        if target is None:
            print("not found:", page_id, data_id)
            continue
        new = BeautifulSoup(open(os.path.join(root, page_id, name)).read(), "html.parser")
        target.replace_with(new)
        done.append(f"{page_id}/{data_id}")
    open(fpath, "w").write(str(soup))
# Global: replace every "Homeowners Love Building With IMKAT" testimonials section with the reviews wall
reviews_file = os.path.join(root, "_global", "reviews.html")
if os.path.exists(reviews_file):
    reviews_html = open(reviews_file).read()
    html_dir = os.path.join(REPO, "content", "wp", "html")
    for name in sorted(os.listdir(html_dir)):
        fpath = os.path.join(html_dir, name)
        if not os.path.isfile(fpath):
            continue  # sub-site folders (e.g. reno/) keep their own live testimonials
        raw = open(fpath).read()
        if "Homeowners Love Building With IMKAT" not in raw:
            continue
        soup = BeautifulSoup(raw, "html.parser")
        page_root = soup.find(attrs={"data-elementor-type": True})
        changed = False
        for h in soup.find_all(["h2", "h3"]):
            if "Homeowners Love Building With IMKAT" not in h.get_text(" ", strip=True):
                continue
            # climb to the top-level section of the page
            node = h
            while node.parent is not None and node.parent is not page_root:
                node = node.parent
            if node.parent is page_root:
                node.replace_with(BeautifulSoup(reviews_html, "html.parser"))
                changed = True
        if changed:
            open(fpath, "w").write(str(soup))
            done.append("reviews:" + name)

# Global: redesigned sections that replace the top-level section holding a heading, on both sites
GLOBAL = [("open-house.html", "Join Our Open House"), ("interior.html", "Explore Our Interior Design Packages"), ("finance.html", "Finance Your ADU with Flexible Options")]
html_root = os.path.join(REPO, "content", "wp", "html")
for fname, heading in GLOBAL:
    fp = os.path.join(root, "_global", fname)
    if not os.path.exists(fp):
        continue
    tpl = open(fp).read()
    for sub, prefix in (("", ""), ("reno", "/reno")):
        d = os.path.join(html_root, sub)
        if not os.path.isdir(d):
            continue
        for name in sorted(os.listdir(d)):
            fpath = os.path.join(d, name)
            if not os.path.isfile(fpath):
                continue
            raw = open(fpath).read()
            if heading not in raw:
                continue
            soup = BeautifulSoup(raw, "html.parser")
            page_root = soup.find(attrs={"data-elementor-type": True})
            changed = False
            for h in soup.find_all(["h1", "h2", "h3"]):
                if heading not in h.get_text(" ", strip=True):
                    continue
                node = h
                while node.parent is not None and node.parent is not page_root:
                    node = node.parent
                if node.parent is page_root:
                    node.replace_with(BeautifulSoup(tpl.replace("{{PREFIX}}", prefix), "html.parser"))
                    changed = True
            if changed:
                open(fpath, "w").write(str(soup))
                done.append(f"{fname}:{sub or 'main'}/{name}")
print(json.dumps({"applied": len(done), "global": sorted({d.split(':')[0] for d in done if ':' in d})}))
