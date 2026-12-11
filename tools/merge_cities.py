"""Merge the city-pages capture (imkat-cities.json) into the base capture files.

The city capture stores inline <style> text per page (not keys) and the full JSON-LD list.
usage: merge_cities.py CITIES.json DESIGN.json EXTRA.json SCRIPTS.json POPUP_8318.html
"""
import hashlib, json, sys

cap_p, design_p, extra_p, scripts_p, popup_p = sys.argv[1:6]
cap = json.load(open(cap_p))
design = json.load(open(design_p))
extra = json.load(open(extra_p))
scripts = json.load(open(scripts_p))

by_text = {v: k for k, v in design["inline"].items()}
added_inline = 0
for path, p in cap["pages"].items():
    keys = []
    for text in p.pop("styles"):
        k = by_text.get(text)
        if not k:
            k = "c" + hashlib.sha1(text.encode()).hexdigest()[:10]
            design["inline"][k] = text
            by_text[text] = k
            added_inline += 1
        keys.append(k)
    p["inline"] = keys
    p.pop("canonical", None)
    design["pages"][path] = p

for u, t in cap["css"].items():
    design["css"].setdefault(u, t)
for u, b in cap.get("fonts", {}).items():
    design["fonts"].setdefault(u, b)
extra["map"].update(cap["map"])
extra["popups"].setdefault("8318", open(popup_p).read())
scripts["scripts"].update(cap["scripts"])

json.dump(design, open(design_p, "w"))
json.dump(extra, open(extra_p, "w"))
json.dump(scripts, open(scripts_p, "w"))
print(json.dumps({"pages": len(design["pages"]), "newInline": added_inline, "css": len(design["css"]),
                  "popups": sorted(extra["popups"]), "scriptPages": len(scripts["scripts"])}))
