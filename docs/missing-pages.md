# E14: Missing Pages & Sitemap Cross-Check

Date checked: `2026-12-17`. Branch: `antigravity/missing-pages`.
Checked all `345` URLs from `https://imkatconstruction.com/sitemap_index.xml` (8 child sitemaps) against our production server (`port 3021`), and all `678` URLs in our `/sitemap.xml` against `https://imkatconstruction.com`.

## Summary
- **Live sitemap URLs (`345`):** `337` return `200` on our site, **`1` returns `404`**, and **`7` redirect** to another page.
- **Our `/sitemap.xml` URLs not in live `sitemap_index.xml` (`345`):** `191` return `200` on live (mostly `/reno/` subsite pages), **`3` redirect (`301`)** on live, and **`151` return `404`** on live (new `/cities/*` pages).

---

## 1. Live Sitemap URLs That 404 or Redirect Elsewhere on Our Site (8)

| Address | Live Sitemap | Our Status | Redirects To | How bad it is |
|---|---|---|---|---|
| `/events/748-sqft-adu-open-house/` | event-sitemap.xml | **404** | — | **high** |
| `/category/cost/` | in live sitemap | 307 | `/blog/` (200) | **low** |
| `/category/design/` | in live sitemap | 307 | `/blog/` (200) | **low** |
| `/category/featured/` | in live sitemap | 307 | `/blog/` (200) | **low** |
| `/category/guide/` | in live sitemap | 307 | `/blog/` (200) | **low** |
| `/category/uncategorized/` | in live sitemap | 307 | `/blog/` (200) | **low** |
| `/city/` | in live sitemap | 308 | `/cities/` (200) | **low** |
| `/packages/` | in live sitemap | 307 | `/interior/` (200) | **low** |

---

## 2. Our Sitemap URLs That 301-Redirect on Live (3)

| Address | Live Status | Live Redirects To | Notes |
|---|---|---|---|
| `/cities/el-dorado-adu-builder/` | 301 | `/cities/el-dorado-hills-adu-builder/` | Present in our `/sitemap.xml`, redirects on live |
| `/garage-conversion/` | 301 | `/` | Present in our `/sitemap.xml`, redirects on live |
| `/reno/models/` | 301 | `/reno/adu-models/` | Present in our `/sitemap.xml`, redirects on live |

---

## 3. Our Sitemap URLs That 404 on Live (151 new `/cities/*` pages)

All `151` are new city pages built in our repo (`200` locally, `404` on `imkatconstruction.com`):

- `/cities/alamo-adu-builder/`
- `/cities/albany-adu-builder/`
- `/cities/alum-rock-adu-builder/`
- `/cities/angwin-adu-builder/`
- `/cities/ashland-adu-builder/`
- `/cities/atherton-adu-builder/`
- `/cities/bay-point-adu-builder/`
- `/cities/belmont-adu-builder/`
- `/cities/belvedere-adu-builder/`
- `/cities/blackhawk-adu-builder/`
- `/cities/boyes-hot-springs-adu-builder/`
- `/cities/brisbane-adu-builder/`
- `/cities/burbank-adu-builder/`
- `/cities/burlingame-adu-builder/`
- `/cities/calistoga-adu-builder/`
- `/cities/cameron-park-adu-builder/`
- `/cities/capitola-adu-builder/`
- `/cities/cherryland-adu-builder/`
- `/cities/clarksburg-adu-builder/`
- `/cities/clayton-adu-builder/`
- `/cities/cloverdale-adu-builder/`
- `/cities/colfax/`
- `/cities/colma-adu-builder/`
- `/cities/cordelia-adu-builder/`
- `/cities/corte-madera-adu-builder/`
- `/cities/cotati-adu-builder/`
- `/cities/courtland-adu-builder/`
- `/cities/deer-park-adu-builder/`
- `/cities/diablo-adu-builder/`
- `/cities/diamond-springs-adu-builder/`
- `/cities/east-foothills-adu-builder/`
- `/cities/east-palo-alto-adu-builder/`
- `/cities/el-cerrito-adu-builder/`
- `/cities/el-granada-adu-builder/`
- `/cities/el-sobrante-adu-builder/`
- `/cities/el-verano-adu-builder/`
- `/cities/elverta-adu-builder/`
- `/cities/emerald-lake-hills-adu-builder/`
- `/cities/emeryville-adu-builder/`
- `/cities/esparto-adu-builder/`
- `/cities/fairfax-adu-builder/`
- `/cities/fairview-adu-builder/`
- `/cities/fetters-hot-springs-agua-caliente-adu-builder/`
- `/cities/florin-adu-builder/`
- `/cities/foothill-farms-adu-builder/`
- `/cities/foresthill-adu-builder/`
- `/cities/foster-city-adu-builder/`
- `/cities/freeport-adu-builder/`
- `/cities/fruitdale-adu-builder/`
- `/cities/galt-adu-builder/`
- `/cities/georgetown-adu-builder/`
- `/cities/glen-ellen-adu-builder/`
- `/cities/green-valley-adu-builder/`
- `/cities/guerneville-adu-builder/`
- `/cities/half-moon-bay-adu-builder/`
- `/cities/healdsburg-adu-builder/`
- `/cities/hercules-adu-builder/`
- `/cities/highlands-baywood-park-adu-builder/`
- `/cities/hillsborough-adu-builder/`
- `/cities/hood-adu-builder/`
- `/cities/isleton-adu-builder/`
- `/cities/kensington-adu-builder/`
- `/cities/kentfield-adu-builder/`
- `/cities/kings-beach-adu-builder/`
- `/cities/knights-landing-adu-builder/`
- `/cities/la-riviera-adu-builder/`
- `/cities/ladera-adu-builder/`
- `/cities/larkfield-wikiup-adu-builder/`
- `/cities/larkspur-adu-builder/`
- `/cities/lexington-hills-adu-builder/`
- `/cities/linda-adu-builder/`
- `/cities/live-oak-adu-builder/`
- `/cities/lodi-adu-builder/`
- `/cities/los-altos-hills-adu-builder/`
- `/cities/manteca-adu-builder/`
- `/cities/marin-city-adu-builder/`
- `/cities/marysville-adu-builder/`
- `/cities/mcclellan-park-adu-builder/`
- `/cities/meadow-vista-adu-builder/`
- `/cities/menlo-park-adu-builder/`
- `/cities/millbrae-adu-builder/`
- `/cities/montara-adu-builder/`
- `/cities/monte-sereno-adu-builder/`
- `/cities/moraga-adu-builder/`
- `/cities/moss-beach-adu-builder/`
- `/cities/newark-adu-builder/`
- `/cities/newcastle-adu-builder/`
- `/cities/north-auburn-adu-builder/`
- `/cities/north-fair-oaks-adu-builders/`
- `/cities/north-richmond-adu-builder/`
- `/cities/oakley-adu-builder/`
- `/cities/oakville-adu-builder/`
- `/cities/olivehurst-adu-builder/`
- `/cities/olympic-valley-adu-builder/`
- `/cities/orinda-adu-builder/`
- `/cities/pacheco-adu-builder/`
- `/cities/penngrove-adu-builder/`
- `/cities/petaluma-adu-builder/`
- `/cities/piedmont-adu-builder/`
- `/cities/pinole-adu-builder/`
- `/cities/pittsburg-adu-builder/`
- `/cities/plumas-lake-adu-builder/`
- `/cities/pollock-pines-adu-builder/`
- `/cities/portola-valley-adu-builder/`
- `/cities/rescue-adu-builder/`
- `/cities/rio-oso-adu-builder/`
- `/cities/rio-vista-adu-builder/`
- `/cities/rodeo-adu-builder/`
- `/cities/rohnert-park-adu-builder/`
- `/cities/roseland-adu-builder/`
- `/cities/rosemont-adu-builder/`
- `/cities/ross-adu-builder/`
- `/cities/rutherford-adu-builder/`
- `/cities/san-anselmo-adu-builder/`
- `/cities/san-bruno-adu-builder/`
- `/cities/san-carlos-adu-builder/`
- `/cities/san-geronimo-adu-builder/`
- `/cities/san-lorenzo-adu-builder/`
- `/cities/san-martin-adu-builder/`
- `/cities/san-pablo-adu-builder/`
- `/cities/santa-cruz-adu-builder/`
- `/cities/saranap-adu-builder/`
- `/cities/sausalito-adu-builder/`
- `/cities/scotts-valley-adu-builder/`
- `/cities/shingle-springs-adu-builder/`
- `/cities/south-lake-tahoe-adu-builder/`
- `/cities/south-san-francisco-adu-builder/`
- `/cities/st-helena-adu-builder/`
- `/cities/stanford-adu-builder/`
- `/cities/stockton-adu-builder/`
- `/cities/strawberry-adu-builder/`
- `/cities/suisun-city-adu-builder/`
- `/cities/sunol-adu-builder/`
- `/cities/sutter-adu-builder/`
- `/cities/tahoe-city-adu-builder/`
- `/cities/tam-valley-adu-builder/`
- `/cities/tiburon-adu-builder/`
- `/cities/tracy-adu-builder/`
- `/cities/travis-afb-adu-builder/`
- `/cities/union-city-adu-builder/`
- `/cities/walnut-grove-adu-builder/`
- `/cities/watsonville-adu-builder/`
- `/cities/west-plainfield-adu-builder/`
- `/cities/wheatland-adu-builder/`
- `/cities/wilton-adu-builder/`
- `/cities/windsor-adu-builder/`
- `/cities/winters-adu-builder/`
- `/cities/woodacre-adu-builder/`
- `/cities/woodside-adu-builder/`
- `/cities/yountville-adu-builder/`
- `/cities/yuba-city-adu-builder/`

---

## 4. Our Sitemap URLs Not in Live Main Sitemap That Return 200 on Live (191)

191 URLs (mostly `/reno/...` subsite pages) return `200` on `imkatconstruction.com` even though they are omitted from live's main `sitemap_index.xml`.
