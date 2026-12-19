"""/adu-process/ (owner, 2026-12-18): the three phases become one journey. A curved line winds down through all 11
steps; cards alternate left and right, numbered dots sit on the line, the two "Did you know" facts are stops on it.
Same words and photos as the page had (taken from the page and its Elementor CSS). The line is drawn by initJourney in
public/wp/js/app.js and fills in as the visitor scrolls. Safe to re-run. usage: process_journey.py REPO
"""
import os, re, sys
from html import escape as e
from bs4 import BeautifulSoup

REPO = sys.argv[1]
fp = os.path.join(REPO, "content", "wp", "html", "adu-process.html")
s = BeautifulSoup(open(fp).read(), "html.parser")
DONE = bool(s.select_one("section.imk-jrn"))
if DONE:
    print("process journey: already built")
css = open(os.path.join(REPO, "public/wp/css/f/wp-content-uploads-elementor-css-post-1080-css.css")).read()
T = lambda n: re.sub(r"\s+", " ", n.get_text(" ", strip=True)).replace(" ,", ",").replace(" .", ".")
bg = lambda i: (re.findall(r"\.elementor-element-" + i + r'[^{]*\{[^}]*?background-image:url\("?([^")]+)', css) or [""])[0]

PHASES = [("609b68c", "37eae8c"), ("9194499", "300600b"), ("81a6e15", "36aa025")]
FACTS = [("5a52a37", "586c48b"), ("73cbb0f", "4fbca75")]   # after phase 1, after phase 2


def fact(sec_id, img_id):
    sec = s.find(attrs={"data-id": sec_id})
    h = sec.find(["h2", "h3"])
    p = next(w for w in sec.select(".elementor-widget-text-editor, .elementor-widget-text-editor p") if len(T(w)) > 30)
    return (f'<div class="imk-jrn__stop imk-jrn__fact" data-jrn-point><figure><img src="{bg(img_id)}" alt="" loading="lazy"></figure>'
            f'<div><p class="imk-jrn__fact-tag">Fun fact</p><p class="imk-jrn__fact-title">{e(T(h))}</p><p class="imk-jrn__fact-text">{e(T(p))}</p></div></div>')


if not DONE:
    parts, n = [], 0
    for pi, (ph_id, col_id) in enumerate(PHASES):
        ph = [T(w) for w in s.find(attrs={"data-id": ph_id}).select(".elementor-widget")][:3]
        parts.append(f'<div class="imk-jrn__stop imk-jrn__phase" data-jrn-point><span class="imk-jrn__phase-tag">{e(ph[0])}</span>'
                     f'<h3 class="imk-jrn__phase-title">{e(ph[1])}</h3><p class="imk-jrn__phase-text">{e(ph[2])}</p></div>')
        col = s.find(attrs={"data-id": col_id})
        for card in col.find_all(attrs={"data-id": True}, recursive=False):
            n += 1
            title = T(card.find(["h3", "h2"]))
            text = next(T(w) for w in card.select(".elementor-widget-text-editor") if len(T(w)) > 30)
            side = "is-left" if n % 2 else "is-right"
            parts.append(f'<article class="imk-jrn__step {side}"><span class="imk-jrn__node" data-jrn-point aria-hidden="true">{n:02d}</span>'
                         f'<div class="imk-jrn__card"><figure><img src="{bg(card["data-id"])}" alt="{e(title)}" loading="lazy"></figure>'
                         f'<div class="imk-jrn__body"><p class="imk-jrn__num">Step {n:02d}</p><h3>{e(title)}</h3><p>{e(text)}</p></div></div></article>')
        if pi < len(FACTS):
            parts.append(fact(*FACTS[pi]))

    head = s.find(attrs={"data-id": "dccb6cd"}).find("h2")
    section = f'''<section class="imk-jrn" aria-labelledby="imk-jrn-title" data-imk-journey>
    <div class="imk-jrn__inner">
    <div class="imk-jrn__head"><p class="imk-eyebrow">Our process</p><h2 class="imk-jrn__title" id="imk-jrn-title">{e(T(head))}</h2>
    <p class="imk-jrn__lead">Three phases, {n} steps, one team. Here is every step from the first call to the day you get the keys.</p></div>
    <div class="imk-jrn__track"><svg class="imk-jrn__svg" aria-hidden="true" focusable="false"><path class="imk-jrn__line-bg"/><path class="imk-jrn__line"/></svg>
    {"".join(parts)}
    </div></div></section>'''
    first = s.find(attrs={"data-id": "dccb6cd"})
    first.replace_with(BeautifulSoup(section, "html.parser"))
    for sid in ("5a52a37", "61f2238", "73cbb0f", "6f3eb39"):
        s.find(attrs={"data-id": sid}).decompose()
    open(fp, "w").write(str(s))
    print("process journey:", n, "steps")


# photos that match each step's title (owner, 2026-12-18), from the site's own library; applied on every run
B = "https://imkat-media.s3.amazonaws.com/wp-content/uploads/"
STEP_PHOTOS = {
    "Talk to Us": "/wp/img/process/talk-to-us.webp",  # owner's photo, 2026-12-18
    "Site Assessment": "/wp/img/process/site-assessment.webp",  # owner's photo
    "Receive an Estimate": "/wp/img/process/receive-an-estimate.webp",  # owner's photo
    "Showroom Tour": "2025/12/04130730/ADU-Kitchen-Finish-Selection.png",
    "Sign the Contract": "/wp/img/process/sign-the-contract.webp",  # owner's photo
    "Pay the Deposit": "2026/06/10144832/2-Is-Building-an-ADU-Worth-It_-The-Real-ROI.jpg",
    "Architectural Design Phase": "2025/12/04114443/California-ADU-Plans-Review.png",
    "Permit Process": "2025/12/04133421/ADU-Design-Permits-Engineering.png",
    "Interior Design": "2026/02/01060539/DSC0177-scaled-1.jpg",  # a real IMKAT kitchen (owner, 2026-12-18)
    "Site Preparation & Construction": "2026/07/21213549/2-Phase-3_-Construction.jpg",
    "Hand-Off": "2026/12/09085221/F02A9093.jpg",
}
s = BeautifulSoup(open(fp).read(), "html.parser")
changed = 0
for step in s.select(".imk-jrn__step"):
    title = T(step.find("h3"))
    img = step.find("img")
    src = STEP_PHOTOS.get(title)
    src = src if not src or src.startswith("/") else B + src   # site files start with /
    if src and img is not None and img.get("src") != src:
        img["src"] = src; changed += 1
if changed:
    open(fp, "w").write(str(s))
print("process journey: step photos set", changed)
