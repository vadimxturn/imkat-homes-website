"""Swap a captured page's body for a redesigned template, keeping its URL, metadata and schema.

Templates live in content/custom/pages/<page-id>.html (Reno pages under reno/). Placeholders:
  {{HTML:<css selector>}}  the first matching element from the captured page (model cards, projects, ...)
  {{REVIEWS}} {{FAQ}}      the page's reviews / FAQ sections (already redesigned)
  {{FINANCE}}              the shared finance section
  {{QUOTE}}                the "get an estimate" popup link
Usage: python3 tools/apply_custom_pages.py <repo>
"""
import glob, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
QUOTE = "#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjY1MzEiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D"
TPL_DIR = os.path.join(REPO, "content", "custom", "pages")

n = 0
for tpl_path in sorted(glob.glob(os.path.join(TPL_DIR, "**", "*.html"), recursive=True)):
    rel = os.path.relpath(tpl_path, TPL_DIR)
    page_fp = os.path.join(REPO, "content", "wp", "html", rel)
    if not os.path.exists(page_fp):
        print("no page for", rel)
        continue
    soup = BeautifulSoup(open(page_fp).read(), "html.parser")
    root = soup.find(attrs={"data-elementor-type": True})
    if root is None or root.get("data-imk-custom"):
        continue
    prefix = "/reno" if rel.startswith("reno/") else ""
    tpl = open(tpl_path).read()

    def grab(sel):
        el = soup.select_one(sel)
        if el is None:
            print(f"  {rel}: nothing matches {sel}")
            return ""
        return str(el)

    tpl = re.sub(r"\{\{HTML:(.+?)\}\}", lambda m: grab(m.group(1)), tpl)

    def projects(m):
        # {{PROJECTS:duplex}}: six project cards, the ones matching the word first
        import json as _j
        cards = _j.load(open(os.path.join(REPO, "public", "wp", "reno" if prefix else "", "cards.json")))["projects"]
        word = m.group(1).lower() or "\x00"
        first = [c for c in cards if word in c["href"].lower() or word in c["html"].lower()]
        rest = [c for c in cards if c not in first]
        return '<div class="projects-wrapper">' + "".join(c["html"] for c in (first + rest)[:6]) + "</div>"

    tpl = re.sub(r"\{\{PROJECTS:(\w+)\}\}", projects, tpl)
    tpl = re.sub(r"\{\{PROJECTS()\}\}", projects, tpl)  # plain {{PROJECTS}}: site order (featured first)
    if "{{MODELS}}" in tpl:  # six model cards (same grid as the city pages; Load more adds the rest)
        mc = __import__("json").load(open(os.path.join(REPO, "public", "wp", "reno" if prefix else "", "cards.json")))["models"]
        tpl = tpl.replace("{{MODELS}}", '<div class="models-wrapper models-grid city-models">' + "".join(m["html"] for m in mc[:6]) + "</div>")
    if "{{REVIEWS}}" in tpl: tpl = tpl.replace("{{REVIEWS}}", grab(".imk-rev"))
    if "{{FAQ}}" in tpl: tpl = tpl.replace("{{FAQ}}", grab(".imk-faq") if soup.select_one(".imk-faq") else "")
    if "{{FINANCE}}" in tpl:
        fin = open(os.path.join(REPO, "content", "overrides", "_global", "finance.html")).read()
        tpl = tpl.replace("{{FINANCE}}", fin.replace("{{PREFIX}}", prefix))
    tpl = tpl.replace('data-count="12"', 'data-count="6"')  # long model grids start at 6; "Load more" shows the rest
    tpl = tpl.replace("{{QUOTE}}", QUOTE).replace("{{PREFIX}}", prefix)

    root.clear()
    root["data-imk-custom"] = "1"
    root["class"] = (root.get("class") or []) + ["imk-svc"]
    root.append(BeautifulSoup(tpl, "html.parser"))
    open(page_fp, "w").write(str(soup))
    n += 1
    print("custom page:", rel)
print("custom pages:", n)
