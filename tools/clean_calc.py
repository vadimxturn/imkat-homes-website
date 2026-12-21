"""Replace the WordPress ADU cost calculator (every page, both sites) with a compact, phone-first one.

Same pricing as the original (base price per size x 1.4 x county markup, +-8% range, 0.7%/mo);
Run after apply_overrides.py.  usage: clean_calc.py REPO

Since 2026-12-16 the site shows the ORIGINAL calculator again: lib/calculator/fromCompact.ts turns the markup
written here into it at render time (prices: lib/calculator/pricing.ts), so this markup only carries the start choices.
"""
import html, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
e = lambda s: html.escape(s or "", quote=True)
ESTIMATE = "#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D"
SIZES = [("Studio", 350), ("1 Bed", 600), ("2 Bed", 750), ("3 Bed", 1200)]
NV = {"Washoe", "Carson City", "Storey", "Douglas", "Lyon"}


def calc_html(options, with_head, reno):
    opts = [(t, v) for t, v in options if t and t != "Select County"]
    if reno:
        opts = [o for o in opts if o[0] in NV] + [o for o in opts if o[0] not in NV]
    default = "Washoe" if reno else "Sacramento"
    o = ['<div class="imk-calc" data-imk-calc>']
    if with_head:
        o.append('<div class="imk-calc__head"><p class="imk-calc__eyebrow"><span></span>Cost Calculator</p>'
                 '<h2 class="imk-calc__title">Estimate your ADU cost in seconds.</h2>'
                 '<p class="imk-calc__sub">Pick a size and county. No email needed.</p></div>')
    o.append('<div class="imk-calc__card">')
    o.append('<div class="imk-calc__result" aria-live="polite"><span class="imk-calc__label">Estimated total</span>'
             '<span class="imk-calc__range"><b data-low>$165K</b> – <b data-high>$194K</b></span>'
             '<span class="imk-calc__monthly">or about <b data-monthly>$1,256</b>/mo with financing*</span></div>')
    o.append('<div class="imk-calc__field"><span class="imk-calc__flabel">Size</span><div class="imk-calc__sizes" role="radiogroup" aria-label="ADU size">')
    for label, sf in SIZES:
        on = ' aria-checked="true"' if sf == 600 else ' aria-checked="false"'
        o.append(f'<button type="button" role="radio" class="imk-calc__size" data-size="{sf}"{on}><b>{label}</b><span>{sf:,} sq ft</span></button>')
    o.append('</div><div class="imk-calc__stepper"><button type="button" data-step="-50" aria-label="Smaller">−</button>'
             '<output data-size-out>600 sq ft</output><button type="button" data-step="50" aria-label="Larger">+</button></div></div>')
    o.append('<label class="imk-calc__field"><span class="imk-calc__flabel">County</span><select class="imk-calc__county" data-county>')
    for t, v in opts:
        sel = " selected" if t == default else ""
        o.append(f'<option value="{e(v)}"{sel}>{e(t)}</option>')
    o.append("</select></label>")
    o.append(f'<a class="imk-calc__cta" href="{ESTIMATE}">Get My Exact Quote</a>')
    o.append('<p class="imk-calc__note">Includes design, engineering &amp; construction. Permits and utility connections are quoted separately. *Monthly estimate depends on credit and lender.</p>')
    o.append("</div></div>")
    return "".join(o)


done = 0
for sub in ("", "reno"):
    d = os.path.join(REPO, "content", "wp", "html", sub)
    for name in sorted(os.listdir(d)):
        fp = os.path.join(d, name)
        if not os.path.isfile(fp):
            continue
        raw = open(fp).read()
        if "adu_county_check" not in raw:
            continue
        s = BeautifulSoup(raw, "html.parser")
        for sel in s.select(".adu_county_check"):
            # replace only the calculator itself: clearing its widget emptied /what-is-a-casita/, whose article holds it
            root = sel.find_parent(class_="adu_max_container")
            if not root:
                continue
            options = [(o.get_text(strip=True), o.get("value", "0")) for o in sel.find_all("option")]
            with_head = "Estimate Your ADU Cost" in str(root)
            root.replace_with(BeautifulSoup(calc_html(options, with_head, bool(sub)), "html.parser"))
            done += 1
        open(fp, "w").write(str(s))
print({"calculators": done})
