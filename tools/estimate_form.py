"""Get an Estimate form (owner, 2026-12-18): no budget step; a ZIP code step comes first.

Changes every copy of the multi-step form (main and Reno popups, the landing pages' own copies). The ZIP is checked
in the browser by public/wp/js/app.js (initZipSteps): five digits, then looked up so only a real ZIP goes through.
It is sent as form_fields[zip_code]. Safe to re-run. usage: estimate_form.py REPO
"""
import json, os, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
PIN = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235A4B38' "
       "stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z'/%3E"
       "%3Ccircle cx='12' cy='9.5' r='2.5'/%3E%3C/svg%3E")
ZIP_STEP = f'''<div class="elementor-field-type-step elementor-field-group elementor-column elementor-field-group-ZipCode elementor-col-100">
<div class="e-field-step elementor-hidden" data-icon="" data-iconlibrary="" data-iconurl="{PIN}" data-label="ZIP Code" data-nextbutton="" data-previousbutton=""></div>
</div><div class="elementor-field-type-html elementor-field-group elementor-column elementor-field-group-zip_title elementor-col-100">
<label class="custom-field-label elementor-field-label" for="form-field-zip_code">
  Where will your ADU be built?<p class="form-field-instruction">Enter the ZIP code of the property so we can check your city's rules and costs.</p>
</label>
</div><div class="elementor-field-type-text elementor-field-group elementor-column elementor-field-group-zip_code elementor-col-100 elementor-field-required imk-zip">
<label class="elementor-field-label" for="form-field-zip_code">ZIP Code*</label>
<input class="elementor-field elementor-size-md elementor-field-textual" id="form-field-zip_code" name="form_fields[zip_code]" placeholder="e.g. 95814" required="required" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="5" pattern="[0-9]{{5}}" data-imk-zip=""/>
<p class="imk-zip__msg" aria-live="polite" data-imk-zip-msg=""></p>
</div>'''


def fix(html):
    s = BeautifulSoup(html, "html.parser")
    n = 0
    for form in s.find_all("form"):
        if not form.select_one('[name="form_fields[adu_project]"]'):
            continue
        radio = form.select_one('[name="form_fields[adu_project]"]').find_parent(class_="elementor-field-type-radio")
        marker = radio.find_previous_sibling(class_="elementor-field-type-step")
        tiles = radio.find_next_sibling()
        if tiles is not None and "elementor-field-type-html" in (tiles.get("class") or []) and "$150K" in tiles.get_text():
            tiles.decompose()
        if marker is not None and marker.find_next_sibling() is radio:
            marker.decompose()
        radio.decompose()
        wrap = form.select_one(".elementor-form-fields-wrapper")
        if not form.select_one("[data-imk-zip]"):
            first = wrap.find(class_="elementor-field-type-step", recursive=False)
            first.insert_before(BeautifulSoup(ZIP_STEP, "html.parser"))
        n += 1
    return str(s), n


total = 0
for name in ("shell.json", "shell-reno.json"):
    fp = os.path.join(REPO, "content", "wp", name)
    data = json.load(open(fp))
    for key, html in list(data["popups"].items()):
        if "adu_project" in html:
            data["popups"][key], n = fix(html)
            total += n
    open(fp, "w").write(json.dumps(data, ensure_ascii=False))
for rel in ("content/landing/popups/26482.html", "content/landing/single/google-ads-lp-bay-area.html", "content/landing/single/adu-sacramento-landing-page-2.html"):
    fp = os.path.join(REPO, rel)
    out, n = fix(open(fp).read())
    if n:
        open(fp, "w").write(out)
    total += n
print({"estimate forms changed": total})
