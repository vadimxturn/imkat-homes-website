"""Merge an additional capture (e.g. projects + blog posts) into the base capture files.

usage: merge_capture.py NEW.json DESIGN.json EXTRA.json SCRIPTS.json
"""
import json, sys

new_p, design_p, extra_p, scripts_p = sys.argv[1:5]
new = json.load(open(new_p))
design = json.load(open(design_p))
extra = json.load(open(extra_p))
scripts = json.load(open(scripts_p))

design["pages"].update(new["pages"])
design["css"].update({k: v for k, v in new["css"].items() if k not in design["css"]})
design["inline"].update(new["inline"])
design["fonts"].update({k: v for k, v in new["fonts"].items() if k not in design["fonts"]})

extra["parts"].update({k: v for k, v in new["parts"].items() if k not in extra["parts"]})
extra["map"].update(new["map"])
extra["popups"].update({k: v for k, v in new["popups"].items() if k not in extra["popups"]})
extra["css"].update({k: v for k, v in new["css"].items() if k not in extra["css"] and "/elementor/css/post-" in k})

scripts["scripts"].update(new["scripts"])

json.dump(design, open(design_p, "w"))
json.dump(extra, open(extra_p, "w"))
json.dump(scripts, open(scripts_p, "w"))
print(json.dumps({"pages": len(design["pages"]), "parts": list(extra["parts"]), "popups": len(extra["popups"]), "scriptPages": len(scripts["scripts"])}))
