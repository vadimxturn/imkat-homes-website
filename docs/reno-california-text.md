# E5: California Text, Cities, Phones & Links on `/reno/` Pages

Date checked: `2026-12-16`. Branch: `antigravity/reno-text`.
Scanned all **267 HTTP 200 `/reno/` pages** served by `npm run dev` (`http://localhost:3012`), including header, footer, popups, home, about, process, contact, 26 `/reno/cities/` pages (plus `/reno/cities/`), 4 service pages, 15 `/reno/models/` pages (+ `/reno/adu-models/`, `/reno/models/`), 53 `/reno/project/` pages (+ `/reno/adu-projects/`, `/reno/project/`), 20 `/reno/events/` pages (+ `/reno/events/`), and 131 `/reno/blog/` & post pages.

### Passed checks (no issues)
- **California phone numbers (`916`, `925`, `408`, `510`, etc.):** **`0` found** anywhere on `/reno/` (header, footer, popups, or any of the 267 page bodies).
- **Popups:** **`0`** California text mentions or links leaving `/reno/` found in popup HTML.
- **Nevada contractor licence rule:** **`0`** claims of a Nevada contractor licence found; `#1094866 California license` is kept properly.

---

## 1. Site-wide Chrome (Header & Footer on every `/reno/` page)

| Where | Exact text or `href` seen | What is wrong | Severity |
|---|---|---|---|
| **Header** (`ADU Models` mega menu) | `"Explore move-in-ready layouts designed for comfort, function, and full California code compliance."` | Says `"California code compliance"` on the Reno, NV site. | **high** |
| **Footer** (marquee, 3x) | `"250+ ADUs Built Across California"` | Says `"Across California"` instead of `"in California"` / `"across the West"`. | **high** |
| **Footer** (Instagram CTA) | `"Follow us for behind-the-scenes builds, design inspiration, and construction updates from across California."` | Says `"from across California"` on the Reno site. | **high** |
| **Header & Footer** (Home / Logo link) | `href="/reno"` | Missing trailing slash (`/reno` instead of `/reno/` — `trailingSlash: true`). | **low** |

---

## 2. Links Leaving `/reno/`

| Page(s) | Exact link text & `href` seen | What is wrong | Severity |
|---|---|---|---|
| **All 20 `/reno/events/*` pages** (`pastCard`) | `"Next event"` → `/events/`<br>`"See upcoming events"` → `/events/` | Both buttons on every past Reno event page send visitors back to main CA `/events/` instead of `/reno/events/`. | **high** |
| `/reno/garage-conversion-cost-reno/` (new Reno article) | `"Get Your Local Estimate"` → `/adu-builder-bay-area/` | CTA on a Reno-specific article links to the California Bay Area landing page instead of `/reno/` or `/reno/contact-us/`. | **high** |
| `/reno/adu-impact-fees-in-california/`, `/reno/adu-utility-connections-separate-meters/`, `/reno/cost-to-build-an-adu-in-the-bay-area/`, `/reno/how-to-legalize-an-unpermitted-adu-in-california/` | `"garage conversion"` / `"Garage conversions"` → `/garage-conversion-cost-%D1%81alifornia/` | Links inside captured blog posts leave `/reno/` to the main CA garage-conversion guide. | **medium** |
| `/reno/adu-parking-requirements-in-california-what-you-need-to-know/`, `/reno/can-you-airbnb-an-adu-in-california/`, `/reno/cost-to-build-an-adu-in-san-jose-2026-pricing-guide/`, `/reno/is-an-adu-subject-to-rent-control/`, `/reno/sebastopol-adu-sale-announcement-sonoma-county/`, `/reno/sell-adu-separately-ab-1033/` | Links to `/cities/sacramento-adu-builder/`, `/cities/elk-grove-adu-builder/`, `/cities/san-jose-adu-builder/`, `/cities/berkeley-adu-builder/`, etc. | *Note:* Intentional `localLinks()` behavior per `HANDOFF.md` (linking CA city names in captured CA posts to main-site city pages). | info |
| `/reno/our-offices/` | Links to `/bay-area/`, `/sacramento/`, `/san-jose/`, `/walnut-creek/` | Intentional multi-office directory links. | info |

---

## 3. California Text & California Counties on Core, Service, City & Blog Pages

| Page(s) | Exact text seen | What is wrong | Severity |
|---|---|---|---|
| `/reno/about-us/` | `"IMKAT Homes has built over 250 ADUs across California and continues to deliver new projects every month."` / `"Why is IMKAT Homes considered one of California’s most trusted ADU builders?"` / `"From a small Sacramento team to one of California’s leading ADU builders, every milestone reflects..."` | Repeatedly calls IMKAT `"California’s most trusted / leading ADU builders"` and `"across California"` on the Reno About page instead of framing for Reno / Northern Nevada + CA heritage. | **high** |
| `/reno/adu-process/` | `"Homeowners with ADUs in California have seen their property values increase by..."` | Cites California property-value claim on the Reno ADU Process page. | **medium** |
| `/reno/adu-design/` | `"250+ ADUs built in California"` (hero/feature list) | Minor framing note (true as CA portfolio count, though listed without Nevada context). | **low** |
| `/reno/contact-us/` | `"Visit our office: 1300 National Dr #120, Sacramento, CA"` | Lists the Sacramento, CA office address on the Reno Contact Us page. | **medium** |
| `/reno/` & `/reno/adu-finance/` (Cost Calculator `<select name="County">`) | `Alameda Amador Butte Calaveras Colusa Contra Costa Jackson El Dorado Glenn Marin Napa Nevada County Placer Sacramento San Francisco San Joaquin San Mateo Santa Clara Solano Sonoma Stanislaus Sutter Yolo` | Cost calculator county dropdown on `/reno/` and `/reno/adu-finance/` includes **23 California counties** (plus `"Jackson"`, a city). On `/reno/adu-finance/`, California counties even appear **before** the 5 Nevada counties (`Washoe`, `Carson City`, `Storey`, `Douglas`, `Lyon`). | **medium** |
| All 26 `/reno/cities/*` pages + `/reno/cities/` | `"250+ ADUs completed in California"` | True as a CA portfolio stat (paired with `#1094866 California license`), noted for consistency. | info |
| `/reno/blog/` (87 captured CA posts) | Titles & excerpts: `"ADU Laws in California 2026"`, `"Can You Airbnb an ADU in California?"`, `"Pre-Approved ADU Plans in California"`, `"ADU Tax Benefits in California"`, `"ADU Appraisal ... A Guide for California Homeowners"`, etc. | Captured California-specific blog posts remain visible on `/reno/blog/` alongside the 20 new Reno articles. | **medium** |
| `/reno/attached-adu/`, `/reno/detached-adu/`, `/reno/adu-retirement/`, `/reno/adus-for-investors/`, `/reno/tiny-home-builder/`, `/reno/project/*` | Project cards (`Sacramento, CA`, `Citrus Heights, CA`, `Roseville CA`, `Folsom, CA`, `Orangevale, CA`, `Galt, CA`) & disclaimers (`"These are California builds"`, `"completed projects from our California portfolio while our Reno builds are underway"`, `"Here is what the numbers looked like on two California projects"`) | Properly labeled as California portfolio examples; no Nevada cities mislabeled. | info |
