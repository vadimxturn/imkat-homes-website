"""Merge a generic page capture (pages with inline <style> text, parts, popups, css, fonts, scripts)
into an existing design/extra/scripts set.  usage: merge_capture_into.py CAPTURE DESIGN EXTRA SCRIPTS"""
import hashlib, json, sys

cap_p, design_p, extra_p, scripts_p = sys.argv[1:5]
cap, design, extra, scripts = (json.load(open(p)) for p in (cap_p, design_p, extra_p, scripts_p))
by_text = {v: k for k, v in design["inline"].items()}
for path, p in cap["pages"].items():
    keys = []
    for text in p.pop("styles"):
        k = by_text.get(text)
        if not k:
            k = "s" + hashlib.sha1(text.encode()).hexdigest()[:12]
            design["inline"][k] = text
            by_text[text] = k
        keys.append(k)
    p["inline"] = keys
    for drop in ("canonical", "noRoot", "htmlClass"):
        p.pop(drop, None)
    design["pages"][path] = p
for u, t in cap.get("css", {}).items():
    design["css"].setdefault(u, t)
for u, b in cap.get("fonts", {}).items():
    design["fonts"].setdefault(u, b)
for k, v in cap.get("parts", {}).items():
    extra["parts"].setdefault(k, v)
for k, v in cap.get("popups", {}).items():
    extra["popups"].setdefault(k, v)
extra["map"].update(cap.get("map", {}))
scripts["scripts"].update(cap.get("scripts", {}))
for name, obj in ((design_p, design), (extra_p, extra), (scripts_p, scripts)):
    json.dump(obj, open(name, "w"))
print(json.dumps({"pages": len(design["pages"]), "parts": list(extra["parts"]), "popups": sorted(extra["popups"])}))
