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
