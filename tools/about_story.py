"""About Us, "Our Journey So Far" (owner, 2026-12-21: redesign). The four milestone pictures (text baked into images)
become real text: a pinned intro on the left, the milestones down a line on the right that fills in as you scroll
(initStory in public/wp/js/app.js). The milestones are the ones the page already tells in its hero text.
Writes content/live-pages/about/about-us.json (sections.scrollStory.html, what the page draws) and the same block in
content/wp/html/about-us.html. Safe to re-run. usage: about_story.py REPO
"""
import json, os, re, sys

REPO = sys.argv[1]
MILESTONES = [
    ("2016", "Founded in Sacramento", "Brothers Ivan and Vitaly Katrenyak start IMKAT as a water restoration and drywall repair company."),
    ("2019", "Into general contracting", "We grow into home remodels, new construction and commercial projects."),
    ("2020", "Our first ADU", "We design and build our first custom accessory dwelling unit in Sacramento."),
    ("2021", "All in on ADUs", "We commit to one thing: becoming Sacramento’s leading ADU builder, known for high-quality, functional homes."),
    ("Today", "250+ ADUs and five offices", "Homeowners across Northern California and Reno build with us, from offices in Sacramento, Pleasanton, Walnut Creek, San Jose and Reno."),
]
items = "".join(
    f'<li class="imk-story__item"><span class="imk-story__dot" aria-hidden="true"></span><p class="imk-story__year">{y}</p>'
    f'<h3 class="imk-story__title">{t}</h3><p class="imk-story__text">{x}</p></li>' for y, t, x in MILESTONES)
HTML = f'''<section class="imk-story" data-imk-story aria-labelledby="imk-story-title">
<div class="imk-story__inner">
<div class="imk-story__intro">
<p class="imk-eyebrow">The IMKAT Story</p>
<h2 class="imk-story__heading" id="imk-story-title">Our Journey So Far</h2>
<p class="imk-story__lead">From a small Sacramento team to one of California’s leading ADU builders — every milestone reflects our dedication to quality, trust, and innovation.</p>
<div class="imk-story__stats"><div><strong>2016</strong><span>founded</span></div><div><strong>250+</strong><span>ADUs built</span></div><div><strong>5</strong><span>offices</span></div></div>
</div>
<div class="imk-story__track"><span class="imk-story__line" aria-hidden="true"><span class="imk-story__fill"></span></span>
<ol class="imk-story__list">{items}</ol>
</div>
</div>
</section>'''

n = 0
fp = os.path.join(REPO, "content/live-pages/about/about-us.json")
raw = open(fp).read(); d = json.loads(raw)
if d["sections"]["scrollStory"]["html"] != HTML:
    d["sections"]["scrollStory"]["html"] = HTML
    open(fp, "w").write(json.dumps(d, ensure_ascii=False, indent=1) + ("\n" if raw.endswith("\n") else "")); n += 1
fp = os.path.join(REPO, "content/wp/html/about-us.html")
h = open(fp).read()
m = re.search(r'<div class="sticky-wrapper" id="wrapper">.*?</script>', h, re.S)
if m:
    open(fp, "w").write(h[:m.start()] + HTML + h[m.end():]); n += 1
print("about story: files changed", n)
