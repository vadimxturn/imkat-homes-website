# Local sites: what is built

Four office sites, 84 pages: `/walnut-creek/` (24), `/san-jose/` (26), `/sacramento/` (5) and `/bay-area/` (29).
Each page is the main site's current page with the local wording from the live office site. Data: `content/franchises/<site>.json`. Code: `lib/localSites.js`.

## How the text is matched

- `text` maps a main-page line to its local line. `""` removes the line; a list gives one value per occurrence.
- The local lines were matched section by section against the live office pages, so every line sits under the heading it has on the live site.
- If a main-page line is reworded, the build prints a warning from `lib/localSites.js`. Update the same key in the local files.
- `regions` is the county list on the tiny home page. `cityCards` limits the city directory to that site's cities; cards are matched by page address.
- Addresses that only repeat a main page (`/bay-area/blog/`, `/privacy-policy/`, `/attached-adu/` and so on) are not built. They redirect to the main page.

## Changed from the live text on purpose

- Copy mistakes: "Subline" and "CTA:" notes, "We IMKAT is", "Sacramento" on pages for another office, two-bedroom text on a three-bedroom page, "my Sacramento?" in a question.
- The rent table on the two-bedroom pages was labelled "Sacramento monthly rent" on all three Bay Area sites. It now uses the rents given elsewhere on the same live pages.
- Project and model cards keep their real names and places.
- Review and rating numbers stay the same as the main site.
- Cities without a page (Diablo, Alum Rock, Monte Sereno and others) are listed without a link and are not in the city directory.

## For the owner to confirm

- Is the $5,000 offer still running on all four sites?
- Is the "3 months of free in-home care" offer on the retirement pages still valid?
- `/walnut-creek/detached-adu/` is about attached ADUs and home extensions on the live site, and so here.
- The sites count 200+ ADUs in some places and 250+ in others.
- Rent: the two-bedroom pages show "From about $4,300" for three bedrooms, taken from the live Bay Area three-bedroom page.

## Pages

| Address | Text lines | Questions |
|---|---|---|
| `/walnut-creek/` | 39 | 9 |
| `/walnut-creek/adu-process/` | 20 | 6 |
| `/walnut-creek/detached-adu/` | 36 | 6 |
| `/walnut-creek/adu-finance/` | 30 | 5 |
| `/walnut-creek/adu-retirement/` | 51 | 5 |
| `/walnut-creek/adus-for-investors/` | 53 | 5 |
| `/walnut-creek/tiny-home-builder/` | 37 | - |
| `/walnut-creek/permits/` | 37 | 4 |
| `/walnut-creek/pre-construction/` | 40 | 9 |
| `/walnut-creek/engineering/` | 41 | 4 |
| `/walnut-creek/adu-design/` | 42 | 6 |
| `/walnut-creek/garage-conversion-cost-сalifornia/` | 27 | - |
| `/walnut-creek/faq/` | 2 | 20 |
| `/walnut-creek/about-us/` | 9 | 4 |
| `/walnut-creek/adu-models/` | 7 | 9 |
| `/walnut-creek/1-bedroom-adu-model/` | 59 | - |
| `/walnut-creek/2-bedroom-adu-models/` | 126 | 9 |
| `/walnut-creek/3-bedroom-adu-models/` | 57 | 9 |
| `/walnut-creek/duplex-adu-models/` | 55 | 9 |
| `/walnut-creek/adu-projects/` | 7 | 9 |
| `/walnut-creek/interior/` | 6 | 9 |
| `/walnut-creek/customize-adu/` | 14 | 9 |
| `/walnut-creek/open-event/` | 31 | 3 |
| `/walnut-creek/cities/` | 50 | - |
| `/san-jose/` | 33 | 9 |
| `/san-jose/adu-process/` | 27 | 6 |
| `/san-jose/detached-adu/` | 56 | 6 |
| `/san-jose/adu-finance/` | 71 | 5 |
| `/san-jose/adu-retirement/` | 47 | 6 |
| `/san-jose/adus-for-investors/` | 65 | 5 |
| `/san-jose/tiny-home-builder/` | 58 | - |
| `/san-jose/permits/` | 58 | 6 |
| `/san-jose/pre-construction/` | 34 | 9 |
| `/san-jose/engineering/` | 45 | 4 |
| `/san-jose/adu-design/` | 33 | 6 |
| `/san-jose/garage-conversion-cost-сalifornia/` | 29 | - |
| `/san-jose/faq/` | 3 | 20 |
| `/san-jose/about-us/` | 11 | 3 |
| `/san-jose/adu-models/` | 11 | 9 |
| `/san-jose/1-bedroom-adu-model/` | 41 | - |
| `/san-jose/2-bedroom-adu-models/` | 87 | 9 |
| `/san-jose/3-bedroom-adu-models/` | 38 | 9 |
| `/san-jose/duplex-adu-models/` | 41 | 9 |
| `/san-jose/adu-projects/` | 12 | 9 |
| `/san-jose/interior/` | 11 | 9 |
| `/san-jose/customize-adu/` | 13 | 9 |
| `/san-jose/open-event/` | 25 | 4 |
| `/san-jose/cities/` | 49 | - |
| `/san-jose/contact-us/` | 2 | 9 |
| `/san-jose/refer-a-client/` | 23 | 5 |
| `/sacramento/` | 26 | 9 |
| `/sacramento/about-us/` | 9 | 3 |
| `/sacramento/adu-process/` | 22 | 6 |
| `/sacramento/open-event/` | 29 | 4 |
| `/sacramento/cities/` | 10 | - |
| `/bay-area/` | 29 | 9 |
| `/bay-area/adu-process/` | 18 | 6 |
| `/bay-area/detached-adu/` | 45 | 6 |
| `/bay-area/adu-finance/` | 36 | 5 |
| `/bay-area/adu-retirement/` | 34 | 6 |
| `/bay-area/adus-for-investors/` | 24 | 6 |
| `/bay-area/tiny-home-builder/` | 35 | - |
| `/bay-area/permits/` | 47 | 5 |
| `/bay-area/pre-construction/` | 25 | 9 |
| `/bay-area/engineering/` | 32 | 5 |
| `/bay-area/adu-design/` | 18 | 6 |
| `/bay-area/garage-conversion-cost-сalifornia/` | 17 | - |
| `/bay-area/faq/` | 2 | 21 |
| `/bay-area/about-us/` | 7 | 3 |
| `/bay-area/adu-models/` | 3 | 9 |
| `/bay-area/1-bedroom-adu-model/` | 33 | - |
| `/bay-area/2-bedroom-adu-models/` | 62 | 9 |
| `/bay-area/3-bedroom-adu-models/` | 37 | 9 |
| `/bay-area/duplex-adu-models/` | 31 | 9 |
| `/bay-area/adu-projects/` | 8 | 9 |
| `/bay-area/interior/` | 6 | 9 |
| `/bay-area/customize-adu/` | 6 | 11 |
| `/bay-area/open-event/` | 28 | 5 |
| `/bay-area/cities/` | 40 | - |
| `/bay-area/contact-us/` | 2 | 9 |
| `/bay-area/career/` | 12 | - |
| `/bay-area/pool-house-adu-builder-sacramento/` | 29 | 5 |
| `/bay-area/pre-approved-plans/` | 25 | 9 |
| `/bay-area/pre-planned/` | 29 | 9 |
