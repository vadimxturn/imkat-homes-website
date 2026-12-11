"""Turn one or more browser captures of a WordPress (sub)site into the design/extra/scripts files
that build_wp.py, insert_scripts.py understand.

usage: site_capture_to_design.py OUT_DIR CAPTURE.json [CAPTURE2.json ...]
writes OUT_DIR/design.json, OUT_DIR/extra.json, OUT_DIR/scripts.json
"""
import hashlib, json, os, sys

out_dir, caps = sys.argv[1], sys.argv[2:]
design = {"shell": {"popups": {}, "bodyClass": ""}, "pages": {}, "css": {}, "inline": {}, "fonts": {}}
extra = {"parts": {}, "map": {}, "css": {}, "inline": {}, "popups": {}, "ajax": {}}
scripts = {"scripts": {}, "blog": {}}
by_text = {}

for cp in caps:
    cap = json.load(open(cp))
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
    extra["ajax"].update(cap.get("ajax", {}))
    scripts["scripts"].update(cap.get("scripts", {}))
    if cap.get("blog"):
        scripts["blog"] = cap["blog"]

os.makedirs(out_dir, exist_ok=True)
for name, obj in (("design", design), ("extra", extra), ("scripts", scripts)):
    json.dump(obj, open(os.path.join(out_dir, name + ".json"), "w"))
print(json.dumps({"pages": len(design["pages"]), "css": len(design["css"]), "fonts": len(design["fonts"]),
                  "inline": len(design["inline"]), "parts": list(extra["parts"]), "popups": list(extra["popups"]),
                  "ajax": len(extra["ajax"]), "scriptPages": len(scripts["scripts"])}))
