# E1 (Task 10): Duplicate Titles Audit

> **Review (2026-12-16):** checked against `qa/seo-baseline.json` of 2026-12-16. Category A is already fixed: the event
> template (row 34) gave every event page its own title. Still open: groups 5 to 12 (alias pages in the sitemap, the
> Cyrillic "Сalifornia" title), the Reno copies of California events (canonical to the main page), and the
> "Citrus Heighrs" typo in the h1 of `/events/citrus-height-open-house/`.

Source checked: `qa/seo-baseline.json` (taken `2026-12-15T08:54:01.091Z`, `sitemapCount: 678`, `690` HTTP 200 indexable pages without `noindex`).
Result: **12 duplicate-title groups, 28 pages total** (same count both case-sensitive and case-insensitive).

Summary by root cause:
- **Category A — Competing self-canonical event pages (4 groups, 8 pages):** The only pages that actually compete in search results right now. Two California open houses share a generic title, and three `/reno/events/` pages duplicate main-site California events with self-canonicals.
- **Category B — Alias pages already canonicalized (4 groups, 8 pages):** `/models/`, `/reno/models/`, `/project/`, and `/reno/project/` already point their canonical at `/adu-models/`, `/reno/adu-models/`, `/adu-projects/`, and `/reno/adu-projects/`, with identical `textHash`. They are all listed in `sitemap.xml`, which should be cleaned up (or redirected).
- **Category C — Cyrillic `с` URL-encoding variants (4 groups, 12 pages):** Each `garage-conversion-cost-сalifornia` guide is crawled under three encodings (`%D1%81`, `%d1%81`, and raw UTF-8 Cyrillic `с`). All three share the same `textHash` and canonicalize to uppercase `%D1%81` (only `%D1%81` is in the sitemap).

Every proposed title below is under 60 characters and uses only facts shown on the page itself. No code or content was changed.

---

## Category A: Competing self-canonical event pages (4 groups, 8 pages)

### Group 1 — `500 SQFT ADU Open House - ADU Builder in Sacramento | Imkat Homes` (65 chars)

Two different California open houses share the exact same title, and both are labeled "Sacramento" even though one is in Mountain House and the other is in Alamo. Both are over 60 characters.

| Address | Current title | Canonical now | Proposed title / action | Length |
|---|---|---|---|---|
| `/events/500-sqft-adu-in-open-house/` | `500 SQFT ADU Open House - ADU Builder in Sacramento \| Imkat Homes` | self | `500 Sq Ft ADU Open House in Mountain House \| IMKAT Homes` | 56 chars |
| `/events/500-sqft-adu-open-house/` | `500 SQFT ADU Open House - ADU Builder in Sacramento \| Imkat Homes` | self | `500 Sq Ft ADU Open House in Alamo \| IMKAT Homes` | 47 chars |

*Basis:* Page H1s (`500 SQFT ADU Open House in Mountain House` and `500 SQFT ADU Open House in Alamo`) and descriptions (both 500 sq. ft., 1 bed, 1 bath).

### Group 2 — `694 ADU Open House San Jose` (27 chars)

The Reno copy is a self-canonical duplicate of the California San Jose open house event.

| Address | Current title | Canonical now | Proposed title / action | Length |
|---|---|---|---|---|
| `/events/san-jose-open-house/` | `694 ADU Open House San Jose` | self | `694 Sq Ft ADU Open House in San Jose \| IMKAT Homes` | 50 chars |
| `/reno/events/san-jose-open-house/` | `694 ADU Open House San Jose` | self | `canonical to /events/san-jose-open-house/` | — |

*Basis:* Both describe the same 694 sq. ft., 2-bed, 1-bath San Jose, California open house.

### Group 3 — `ADU Webinar` (11 chars)

Both pages promote the same free online ADU webinar and are self-canonical.

| Address | Current title | Canonical now | Proposed title / action | Length |
|---|---|---|---|---|
| `/events/adu-webinar/` | `ADU Webinar` | self | `Free Online ADU Webinar \| IMKAT Homes` | 37 chars |
| `/reno/events/adu-webinar/` | `ADU Webinar` | self | `canonical to /events/adu-webinar/` (or if Reno keeps it standalone: `Free Online ADU Webinar for Reno, NV \| IMKAT Homes`) | — / 50 chars |

*Basis:* Identical event description (`Join our free online webinar to learn how you can build an ADU...`).

### Group 4 — `Citrus Heights Open House` (25 chars)

The Reno copy is a self-canonical duplicate of the California Citrus Heights open house event. *(Side note for proofreading: both pages have a typo in their `<h1>`, `"Citrus Heighrs"`.)*

| Address | Current title | Canonical now | Proposed title / action | Length |
|---|---|---|---|---|
| `/events/citrus-height-open-house/` | `Citrus Heights Open House` | self | `748 Sq Ft ADU Open House in Citrus Heights \| IMKAT Homes` | 56 chars |
| `/reno/events/citrus-height-open-house/` | `Citrus Heights Open House` | self | `canonical to /events/citrus-height-open-house/` | — |

*Basis:* Both describe the same 748 sq. ft., 2-bed, 1-bath Citrus Heights, California open house.

---

## Category B: Alias pages already canonicalized (4 groups, 8 pages)

Each alias already points its canonical to the main URL and has the exact same `textHash`. Recommendation: keep the canonicals as they are and **remove the 4 alias URLs from `sitemap.xml`** (or 301-redirect them to their canonical targets).

### Group 5 — `ADU Floor Plans & Models | IMKAT Homes` (38 chars)

| Address | Current title | Canonical now | `inSitemap` | Proposed title / action |
|---|---|---|---|---|
| `/adu-models/` | `ADU Floor Plans & Models \| IMKAT Homes` | self | true | Keep current title |
| `/models/` | `ADU Floor Plans & Models \| IMKAT Homes` | `/adu-models/` | true | `canonical to /adu-models/` (already set; remove from sitemap or redirect) |

### Group 6 — `ADU Floor Plans from 462 to 1,200 Sq Ft | Imkat Homes Reno` (58 chars)

| Address | Current title | Canonical now | `inSitemap` | Proposed title / action |
|---|---|---|---|---|
| `/reno/adu-models/` | `ADU Floor Plans from 462 to 1,200 Sq Ft \| Imkat Homes Reno` | self | true | Keep current title |
| `/reno/models/` | `ADU Floor Plans from 462 to 1,200 Sq Ft \| Imkat Homes Reno` | `/reno/adu-models/` | true | `canonical to /reno/adu-models/` (already set; remove from sitemap or redirect) |

### Group 7 — `IMKAT Homes ADU Projects | Reno Backyard ADU Builds` (51 chars)

| Address | Current title | Canonical now | `inSitemap` | Proposed title / action |
|---|---|---|---|---|
| `/reno/adu-projects/` | `IMKAT Homes ADU Projects \| Reno Backyard ADU Builds` | self | true | Keep current title |
| `/reno/project/` | `IMKAT Homes ADU Projects \| Reno Backyard ADU Builds` | `/reno/adu-projects/` | true | `canonical to /reno/adu-projects/` (already set; remove from sitemap or redirect) |

### Group 8 — `IMKAT Homes ADU Projects | Sacramento Backyard ADU Builds` (57 chars)

| Address | Current title | Canonical now | `inSitemap` | Proposed title / action |
|---|---|---|---|---|
| `/adu-projects/` | `IMKAT Homes ADU Projects \| Sacramento Backyard ADU Builds` | self | true | Keep current title |
| `/project/` | `IMKAT Homes ADU Projects \| Sacramento Backyard ADU Builds` | `/adu-projects/` | true | `canonical to /adu-projects/` (already set; remove from sitemap or redirect) |

---

## Category C: Cyrillic `с` URL-encoding variants (4 groups, 12 pages)

All four `garage-conversion-cost-сalifornia` slugs contain a **Cyrillic `с` (U+0441)** instead of ASCII `c`. The SEO checker sees three variants per page (uppercase `%D1%81`, lowercase `%d1%81`, and raw UTF-8 `с`), all with identical `textHash` and canonicals pointing to uppercase `%D1%81`. Only the `%D1%81` URL appears in `sitemap.xml`.

### Group 9 — `Garage Conversion Cost in the Bay Area (2026 Guide)` (51 chars)

| Address | Current title | Canonical now | `inSitemap` | Proposed title / action |
|---|---|---|---|---|
| `/bay-area/garage-conversion-cost-%D1%81alifornia/` | `Garage Conversion Cost in the Bay Area (2026 Guide)` | self | true | Keep current title |
| `/bay-area/garage-conversion-cost-%d1%81alifornia/` | `Garage Conversion Cost in the Bay Area (2026 Guide)` | `/bay-area/garage-conversion-cost-%D1%81alifornia/` | false | `canonical to /bay-area/garage-conversion-cost-%D1%81alifornia/` (already set) |
| `/bay-area/garage-conversion-cost-сalifornia/` | `Garage Conversion Cost in the Bay Area (2026 Guide)` | `/bay-area/garage-conversion-cost-%D1%81alifornia/` | false | `canonical to /bay-area/garage-conversion-cost-%D1%81alifornia/` (already set) |

### Group 10 — `Garage Conversion Cost Сalifornia - ADU Builder in Sacramento | Imkat Homes` (75 chars)

*Extra issue:* The title itself contains a **Cyrillic `С` (U+0421)** in `"Сalifornia"` and is 75 characters long (over 60).

| Address | Current title | Canonical now | `inSitemap` | Proposed title / action |
|---|---|---|---|---|
| `/garage-conversion-cost-%D1%81alifornia/` | `Garage Conversion Cost Сalifornia - ADU Builder in Sacramento \| Imkat Homes` | self | true | `Garage Conversion Cost in California (2026) \| IMKAT` (51 chars, ASCII `C`) |
| `/garage-conversion-cost-%d1%81alifornia/` | *(same)* | `/garage-conversion-cost-%D1%81alifornia/` | false | `canonical to /garage-conversion-cost-%D1%81alifornia/` (already set) |
| `/garage-conversion-cost-сalifornia/` | *(same)* | `/garage-conversion-cost-%D1%81alifornia/` | false | `canonical to /garage-conversion-cost-%D1%81alifornia/` (already set) |

### Group 11 — `San Jose Garage Conversion ADU Builder | IMKAT Homes` (52 chars)

| Address | Current title | Canonical now | `inSitemap` | Proposed title / action |
|---|---|---|---|---|
| `/san-jose/garage-conversion-cost-%D1%81alifornia/` | `San Jose Garage Conversion ADU Builder \| IMKAT Homes` | self | true | Keep current title |
| `/san-jose/garage-conversion-cost-%d1%81alifornia/` | `San Jose Garage Conversion ADU Builder \| IMKAT Homes` | `/san-jose/garage-conversion-cost-%D1%81alifornia/` | false | `canonical to /san-jose/garage-conversion-cost-%D1%81alifornia/` (already set) |
| `/san-jose/garage-conversion-cost-сalifornia/` | `San Jose Garage Conversion ADU Builder \| IMKAT Homes` | `/san-jose/garage-conversion-cost-%D1%81alifornia/` | false | `canonical to /san-jose/garage-conversion-cost-%D1%81alifornia/` (already set) |

### Group 12 — `Walnut Creek Garage Conversion Cost Guide (2026) | IMKAT` (56 chars)

| Address | Current title | Canonical now | `inSitemap` | Proposed title / action |
|---|---|---|---|---|
| `/walnut-creek/garage-conversion-cost-%D1%81alifornia/` | `Walnut Creek Garage Conversion Cost Guide (2026) \| IMKAT` | self | true | Keep current title |
| `/walnut-creek/garage-conversion-cost-%d1%81alifornia/` | `Walnut Creek Garage Conversion Cost Guide (2026) \| IMKAT` | `/walnut-creek/garage-conversion-cost-%D1%81alifornia/` | false | `canonical to /walnut-creek/garage-conversion-cost-%D1%81alifornia/` (already set) |
| `/walnut-creek/garage-conversion-cost-сalifornia/` | `Walnut Creek Garage Conversion Cost Guide (2026) \| IMKAT` | `/walnut-creek/garage-conversion-cost-%D1%81alifornia/` | false | `canonical to /walnut-creek/garage-conversion-cost-%D1%81alifornia/` (already set) |

---

## Check notes for Session B

- Fixing **Category A** (4 groups) resolves every competing self-canonical duplicate title on the site.
- Fixing **Group 10's** title removes the Cyrillic `С` and brings it under 60 characters.
- Removing the 4 alias URLs in **Category B** from `sitemap.xml` (or redirecting them) prevents search engines from crawling duplicate sitemap entries.
- Long-term cleanup for **Category C**: optionally 301-redirect all three Cyrillic `с` variants per site to clean ASCII `garage-conversion-cost-california/` slugs (not required just to clear duplicate titles, since canonicals already point to `%D1%81`).
- Remember to update `qa/seo-baseline.json` after any intended title/canonical change.
