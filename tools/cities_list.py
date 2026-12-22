"""/cities/ (owner, 2026-12-18): the December design (coverage map, sections as before F3), and the "Find Your City"
photo cards replaced by the city boxes of the home page's "Areas We Serve" (search, 91 cities, "Show all cities").
The boxes are copied from content/wp/html/home.html so both stay the same. Safe to re-run. usage: cities_list.py REPO
"""
import os, re, sys
from bs4 import BeautifulSoup

REPO = sys.argv[1]
fp = os.path.join(REPO, "content", "wp", "html", "cities.html")
s = BeautifulSoup(open(fp).read(), "html.parser")
home = BeautifulSoup(open(os.path.join(REPO, "content", "wp", "html", "home.html")).read(), "html.parser")
areas = home.select_one("section.imk-areas")
old = s.find(attrs={"data-id": "58f2df64"})
if old is not None and areas is not None:
    title = re.sub(r"\s+", " ", old.find(attrs={"data-id": "7606d365"}).get_text(" ", strip=True))
    text = re.sub(r"\s+", " ", old.find(attrs={"data-id": "443c9d16"}).get_text(" ", strip=True)).replace(" ?", "?")
    new = BeautifulSoup(str(areas), "html.parser").section
    new["aria-labelledby"] = "imk-areas-title-cities"
    new["class"] = new.get("class", []) + ["imk-areas--cities"]
    h = new.select_one(".imk-areas__title")
    h["id"] = "imk-areas-title-cities"
    h.string = title
    new.select_one(".imk-areas__text").string = text
    new.select_one(".imk-eyebrow").string = "Find your city"
    lab = new.select_one(".imk-areas__search"); lab["for"] = "imk-areas-q-cities"
    inp = new.select_one(".imk-areas__search input"); inp["id"] = "imk-areas-q-cities"
    old.replace_with(new)
    open(fp, "w").write(str(s))
    print("cities list: city boxes as on the home page")
else:
    print("cities list: already done")

# ---- coverage section: the five offices (owner, 2026-12-18) -- card wording, office cards, office pins on the map
import json as _json
from html import escape as _e
OFFICES = [
    {"name": "Sacramento", "lat": 38.6455, "lng": -121.5150, "addr": "1300 National Dr #120, Sacramento, CA", "url": "/sacramento/",
     "serves": "Sacramento, Elk Grove, Roseville, Folsom, Davis and up to Yuba City"},
    {"name": "Pleasanton", "lat": 37.6930, "lng": -121.8870, "addr": "415 Boulder Ct STE 200, Pleasanton, CA 94566", "url": "/bay-area/",
     "serves": "Pleasanton, Dublin, Livermore, Fremont and the Tri-Valley"},
    {"name": "Walnut Creek", "lat": 37.9101, "lng": -122.0652, "addr": "Walnut Creek, CA", "url": "/walnut-creek/",
     "serves": "Walnut Creek, Concord, Lafayette, Danville and the East Bay"},
    {"name": "Stockton", "lat": 37.9577, "lng": -121.2908, "addr": "Stockton, CA", "url": "/cities/stockton-adu-builder/",
     "serves": "Stockton, Lodi, Manteca, Tracy, Lathrop and San Joaquin County"},
    {"name": "San Jose", "lat": 37.3382, "lng": -121.8863, "addr": "San Jose, CA", "url": "/san-jose/",
     "serves": "San Jose, Santa Clara, Cupertino, Palo Alto, Santa Cruz and Gilroy"},
    {"name": "Reno", "lat": 39.5296, "lng": -119.8138, "addr": "Reno, NV", "url": "/reno/",
     "serves": "Reno, Sparks, Carson City and Northern Nevada"},
]
s = BeautifulSoup(open(fp).read(), "html.parser")
cov = s.select_one("section.imk-cov")
if cov is not None and not cov.select_one(".imk-cov__offices"):
    m = cov.select_one("#imk-cov-map")
    m["aria-label"] = "Map of IMKAT Homes offices in Sacramento, Pleasanton, Walnut Creek, Stockton, San Jose and Reno, and the cities each one serves"
    m["data-offices"] = _json.dumps([{k: o[k] for k in ("name", "lat", "lng", "addr", "url")} for o in OFFICES], separators=(",", ":"))
    card = cov.select_one(".imk-cov__card")
    card.select_one(".imk-eyebrow").string = "Our offices"
    card.select_one(".imk-cov__title").string = "Six Local Offices, One Team"
    t = card.select_one(".imk-cov__text"); t.clear()
    t.append("We design and build ADUs from six local offices: Sacramento, Pleasanton, Walnut Creek, Stockton, San Jose and Reno. "
             "Each one covers the cities around it, so your project is run by a team that knows your city's rules.")
    card.select_one(".imk-cov__stats").replace_with(BeautifulSoup(
        '<div class="imk-cov__stats"><div><strong>6</strong><span>local offices</span></div>'
        '<div><strong>90+</strong><span>cities served</span></div><div><strong>250+</strong><span>ADUs built</span></div></div>', "html.parser"))
    cards = "".join(
        f'<article class="imk-cov__office"><p class="imk-cov__office-tag">Office</p><h3>{_e(o["name"])}</h3>'
        f'<p class="imk-cov__office-addr">{_e(o["addr"])}</p><p class="imk-cov__office-serves">Serves {_e(o["serves"])}.</p>'
        f'<p class="imk-cov__office-links"><a href="{o["url"]}">Visit Website <span aria-hidden="true">→</span></a></p></article>'
        for o in OFFICES)
    cov.select_one(".imk-cov__regions").replace_with(BeautifulSoup(f'<div class="imk-cov__offices">{cards}</div>', "html.parser"))
    open(fp, "w").write(str(s))
    print("cities list: coverage shows the five offices")
