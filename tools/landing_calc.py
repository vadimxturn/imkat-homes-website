"""Landing pages: swap the old WordPress cost calculator for the site's compact one (same as tools/clean_calc.py).

The button uses a differently spelled (but equivalent) popup link, so lib/landingPages.js still finds the
same 5th estimate button on /adu-sacramento/ (it counts the encoded spelling). usage: landing_calc.py REPO
"""
import glob, os, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
ns = {}
src = open(os.path.join(REPO, "tools", "clean_calc.py")).read().split("\ndone = 0")[0]
exec(compile(src.replace("REPO = sys.argv[1]", "REPO = None"), "clean_calc", "exec"), ns)
ALT = "#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ=="
files = [os.path.join(REPO, "content/landing/templates/city-lp.html")] + sorted(glob.glob(os.path.join(REPO, "content/landing/general/*.html"))) + sorted(glob.glob(os.path.join(REPO, "content/landing/single/*.html")))
done = 0
for fp in files:
    raw = open(fp).read()
    if "adu_county_check" not in raw:
        continue
    s = BeautifulSoup(raw, "html.parser")
    for sel in s.select(".adu_county_check"):
        root = sel.find_parent(class_="adu_max_container")  # the calculator only, never its whole widget
        if not root:
            continue
        options = [(o.get_text(strip=True), o.get("value", "0")) for o in sel.find_all("option")]
        html = ns["calc_html"](options, "Estimate Your ADU Cost" in str(root), False).replace(ns["ESTIMATE"], ALT)
        root.replace_with(BeautifulSoup(html, "html.parser"))
        done += 1
    open(fp, "w").write(str(s))
print({"landing calculators": done})
