"""Point navigation links at newer pages (header menus + phone menu) on both sites.
Usage: python3 tools/menu_links.py <repo>
"""
import json, os, sys

REPO = sys.argv[1]
SWAPS = {'href="/garage-conversion-cost-%d1%81alifornia/"': 'href="/garage-conversion/"',
         'href="/garage-conversion-cost-сalifornia/"': 'href="/garage-conversion/"'}
for fn in ("shell.json", "shell-reno.json"):
    fp = os.path.join(REPO, "content", "wp", fn)
    sh = json.load(open(fp))
    n = 0
    for group in ("parts", "popups"):
        for k, v in sh.get(group, {}).items():
            is_nav = group == "popups" and k.split(":")[-1] == "128" or group == "parts" and "elementor-location-header" in v[:400]
            if not is_nav:
                continue
            for a, b in SWAPS.items():
                if a in v:
                    n += v.count(a)
                    v = v.replace(a, b)
            sh[group][k] = v
    json.dump(sh, open(fp, "w"), ensure_ascii=False)
    print(fn, "menu links swapped:", n)
