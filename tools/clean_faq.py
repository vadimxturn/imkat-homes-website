"""Rebuild every FAQ section (heading + nested accordion) on both sites into clean .imk-faq markup.

Left: eyebrow, the section's own heading (kept as h2), intro text and a "Didn't find your answer?" card
with the section's button. Right: native <details> rows (one open at a time). No photo.
Usage: python3 tools/clean_faq.py <repo>
"""
import glob, os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
HEAD_RE = re.compile(r"Frequently Asked|FAQ|Questions About", re.I)


def txt(n):
    return re.sub(r"\s+", " ", n.get_text(" ", strip=True)).strip() if n else ""


def answer_html(region):
    parts = []
    for w in region.select('[data-widget_type]'):
        if w.find_parent(attrs={"data-widget_type": True}) is not None:
            continue
        if w["data-widget_type"].startswith("text-editor"):
            parts.append(w.decode_contents().strip())
        else:
            parts.append(str(w))
    return "".join(parts) or region.decode_contents()


def build(node, idx):
    heads = [h for h in node.find_all(["h2", "h3"]) if HEAD_RE.search(txt(h)) and not h.find_parent("details")]
    if not heads:
        return None
    head = heads[0]
    acc = node.select_one('[data-widget_type="nested-accordion.default"]')
    items = []
    for d in acc.select("details.e-n-accordion-item"):
        q = txt(d.select_one(".e-n-accordion-item-title-text") or d.find("summary"))
        region = d.find(attrs={"role": "region"}) or d
        if q:
            items.append((q, answer_html(region)))
    if not items:
        return None
    # intro: first text widget after the heading that is not the "didn't find" line
    texts = [w for w in node.select('[data-widget_type="text-editor.default"]') if not w.find_parent("details")]
    intro, help_line = "", ""
    for w in texts:
        t = txt(w)
        if re.search(r"didn.t find", t, re.I):
            help_line = t
        elif not intro and len(t) > 40:
            intro = t
    btn = None
    for b in node.select('[data-widget_type="button.default"] a[href]'):
        if not b.find_parent("details"):
            btn = b
            break
    help_card = ""
    if btn is not None:
        help_card = (f'<div class="imk-faq__help"><strong>{help_line or "Didn’t find your answer?"}</strong>'
                     f'<span>Our team is happy to walk you through it.</span>'
                     f'<a class="imk-faq__btn" href="{btn["href"]}">{txt(btn)}<span aria-hidden="true">→</span></a></div>')
    rows = "".join(
        f'<details class="imk-faq__item" name="imk-faq-{idx}"{" open" if i == 0 else ""}>'
        f'<summary><span>{q}</span><i class="imk-faq__icon" aria-hidden="true"></i></summary>'
        f'<div class="imk-faq__a">{a}</div></details>'
        for i, (q, a) in enumerate(items))
    tag = head.name
    return (f'<section class="imk-faq"><div class="imk-faq__inner"><div class="imk-faq__head">'
            f'<p class="imk-faq__eyebrow"><span></span>FAQ</p><{tag} class="imk-faq__title">{txt(head)}</{tag}>'
            + (f'<p class="imk-faq__text">{intro}</p>' if intro else "")
            + help_card + f'</div><div class="imk-faq__list">{rows}</div></div></section>')


n = 0
files = glob.glob(os.path.join(REPO, "content/wp/html/*.html")) + glob.glob(os.path.join(REPO, "content/wp/html/reno/*.html"))
for fp in sorted(files):
    raw = open(fp).read()
    if "nested-accordion.default" not in raw:
        continue
    s = BeautifulSoup(raw, "html.parser")
    root = s.find(attrs={"data-elementor-type": True})
    if root is None:
        continue
    changed = False
    seen = set()
    for i, acc in enumerate(s.select('[data-widget_type="nested-accordion.default"]')):
        node = acc
        while node.parent is not None and node.parent is not root:
            node = node.parent
        if node.parent is not root or id(node) in seen:
            continue
        seen.add(id(node))
        if len(node.select('[data-widget_type="nested-accordion.default"]')) != 1:
            continue  # multi-accordion layouts (the /faq/ page) keep their own design
        new = build(node, i)
        if new:
            node.replace_with(BeautifulSoup(new, "html.parser"))
            changed = True
    if changed:
        open(fp, "w").write(str(s))
        n += 1
print("faq pages:", n)
