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
print(json.dumps({"applied": done}))
