# Task board for Claude sessions

Rules are in `CLAUDE.md`. Short version: **do not touch anything under LOCKED.**

## LOCKED: session B owns these (branch `claude/pending-fixes`)

> **WARNING: do not start these tasks and do not edit these files. Session B will finish them.**

| # | Task | Locked files | Status |
|---|------|--------------|--------|
| 11 | Main flooring for interior Package 3 | `content/extra/packages.json` | Waiting for the owner's answer |
| 12 | Reno: the 26 `/reno/cities/` pages and 4 service pages (`adu-finance`, `adu-retirement`, `adus-for-investors`, `tiny-home-builder`) in the new design. Rendered from the shared `content/cities/template.html` (read only, session A still owns it) | `lib/renoCities.js`, `lib/renoServices.js`, `content/extra/reno-*.json`, `lib/content.js`, `components/WpPage.jsx` | Done |
| 13 | Phone speed: smaller copies of large photos, served by screen size | `lib/images.js`, `components/WpPage.jsx`, `next.config.mjs` | Done |
| 14 | Local sites `/walnut-creek/`, `/san-jose/`, `/sacramento/` and `/bay-area/` (84 pages). If you reword a line on a main page and the build warns from `lib/localSites.js`, update the same line in `content/local/` | `content/local/`, `lib/localSites.js`, `redirects.mjs` (office block), `docs/local-sites*.md` | Done; files unlocked |

### Merging into `cms`

Session B's work is on `main` but not on `cms` yet. Merging `main` into `cms` conflicts in two files; resolve them like this:

- `package.json`: keep the `cms` version (it is already on Next 16).
- `app/api/lead/route.js`: keep the `cms` version, but when the lead was neither saved nor forwarded, return `{ ok: false }` with status 503 instead of `{ ok: true }`.

The Dec 18 Duplex ADU Open House also has to be added as an event in the CMS, because `cms` builds its events list from there.

### If you run `tools/build_all.sh`

It regenerates `content/wp/html/`, which would bring back the "Lorem ipsum" FAQ and drop the Dec 18 event card. Restore `attached-adu.html` and `events.html` from git afterwards.

## LOCKED: session C (separate copies, reviewed by session B)

> **WARNING: other sessions, do not start these tasks or edit these files.**

| # | Task | Branch | Only these files may be changed | Status |
|---|------|--------|---------------------------------|--------|
| C1 | Check the ADU rules and fees on the 130 office-site city pages against official city or county sources | `session-c/city-rules` | `content/extra/cities.json`, `docs/city-rules-check.md` | Done, reviewed and merged by session B |
| C2 | Check pages at phone width (do this first) | `session-c/photos-phone` | `docs/phone-check.md` | Done, reviewed by session B |
| C3 | Exact source page for each rule in the city rules report, and a recheck of the numbers | `main` | None: files unlocked | Done by session B. All 130 rows updated. Open points are marked "not confirmed" in `docs/city-rules-check.md` |
| C4 | Real photos for the 41 cities below | `session-c/photos-phone` | `public/wp/img/cities/` | On hold until the owner supplies photos |
| **C5** | **Build the local sites `/walnut-creek/`, `/san-jose/` and `/sacramento/`** (about 55 pages, full brief in `docs/local-sites.md`) | `session-c/local-sites` | `content/local/`, `lib/localSites.js`, `docs/local-sites-progress.md`; small edits named in the brief to `lib/content.js` and the office block of `redirects.mjs` | Done by session B (task 14). Session C: nothing left to do here |
| C6 | The same for `/bay-area/` | `session-c/local-sites` | As C5 | Done by session B (task 14). Session C: nothing left to do here |
| C7 | Ad landing pages: 29 pages and their 31 redirects (`docs/landing-pages.md`) | `session-c/landing-pages` | None: files unlocked | Done, compared with the live pages, corrected and merged by session B. Session C: nothing left to do here |
| **C8** | **A real blog for Reno: 20 articles for Nevada homeowners** (full brief in `docs/reno-blog.md`). Write the first 3, then stop for review | `session-c/reno-blog` | `content/extra/reno-posts.json`, `content/extra/reno-posts/`, `lib/renoPosts.js`, `docs/reno-blog-sources.md`, `docs/reno-blog-progress.md`; in `lib/content.js` only the import and adding these pages | **Start here** |

**Rules for session C**

- Work only in your own copy and on your own branch. Change only your files in the table. Need another file? Write it down in your `docs/` report instead.
- Commit to your branch in small steps. **Do not push, merge, switch branches, or touch `main` or `cms`.** Session B reviews and merges.
- Run `npm run build` before your last commit and say in your report whether it passed.

**C1**
- Keep the JSON structure and key order, and keep 1-space indentation. Change text values only, never paths, photos or coordinates.
- Correct a rule or fee only when an official city, county or state page says otherwise. Never guess. If you find no official source, leave the text and list it as "not confirmed".
- In `docs/city-rules-check.md`, add a row per city: city, what was checked, old text, new text, source link, date checked.

**C2**
- At 375px wide, look for sideways scrolling, cut-off or overlapping text, broken images, and menus, buttons, sliders and popups that do not work. Check at least these on the main site and, where it exists, the `/reno/` copy: `/`, `/adu-models/`, one model page, `/adu-projects/`, one project, `/cities/`, two city pages, `/blog/`, two posts, `/events/`, `/events/duplex-adu-open-house/`, `/interior/`, `/packages/package-1/`, `/adu-finance/`, `/garage-conversion/`, `/contact-us/`.
- Do not submit any forms. Do not fix anything.
- In `docs/phone-check.md`, list every page checked, including the ones with no problem. For each problem: page, what is wrong, how to see it, and how bad it is (high, medium, low).

**C3**
- All 130 rows in `docs/city-rules-check.md` point to home pages. For each city, find the official page or code section that states the rule and put that link in the row.
- Compare every number on the page (size, height, setback, fee, deadline) with that source. Change `content/extra/cities.json` only when the source clearly says otherwise, and quote the source wording in the row.
- If you cannot open a source, write "not confirmed". Never mark a rule as checked from memory or from a search summary.
- Keep "750 sq. ft. of interior livable space or less" for the state impact-fee rule. It is the wording of Government Code 66311.5(c)(1) since SB 543.
- Commit every 10 cities.

**C4**
- Use only photos the owner supplies or IMKAT already owns. No images from Google, stock sites or AI generators.
- Save each as `public/wp/img/cities/<name>.webp`, at most 1200px wide and about 200 KB. Session B connects them to the pages.
- Names: albany, cameron-park, clarksburg, clayton, colfax, courtland, diamond-springs, el-cerrito, el-dorado, emeryville, florin, foothill-farms, foresthill, freeport, hercules, hood, isleton, kings-beach, knights-landing, la-riviera, live-oak, mcclellan-park, meadow-vista, moraga, newark, newcastle, north-auburn, oakley, olympic-valley, orinda, piedmont, pinole, pittsburg, rescue, rio-oso, shingle-springs, south-lake-tahoe, sutter, tahoe-city, union-city, west-plainfield

## Session A (cloud; pushes to `main`, merges into `cms`)

Page design, main-site city pages, `public/wp/css/custom.css`, `public/wp/js/app.js`, `tools/`, and the CMS (`cms/`, `payload.config.js`). Session B stays out of these. Session A: add your own tasks here.

**Note for session A (from session B):** Sacramento County repealed its own ADU ordinance on October 22, 2026. Unincorporated areas (Antelope, Arden-Arcade, Carmichael, Fair Oaks, Orangevale, Rio Linda, North Highlands and others) now follow state law and the county’s ADU and JADU Guidelines: https://landuse.saccounty.gov/szc/userguide_apdxa/ . ADUs are not allowed on agricultural or agricultural-residential land there; "agricultural accessory dwellings" apply instead. Do not cite Section 5.4.5.B on any page.

| Task | Files | Status |
|------|-------|--------|
| City pages redesign: 91 pages (80 existing + 11 new) from `content/cities/cities.json` + `content/cities/template.html`, map on each page | `content/cities/`, `tools/extract_cities.py`, `tools/build_cities.py`, `content/wp/html/cities-*.html` | Done, on `main` and `cms` |
| Cities collection in the CMS (`/admin` → City pages), CMS-first rendering of `/cities/<slug>/` | `cms/collections/Cities.js`, `cms/lib/*`, `app/cms-import/route.js` (cms branch) | Done; data import waits for the first admin login |
| Merged session B's `main` into `cms` (package.json: cms version; lead route: cms version + 503 when a lead is neither saved nor forwarded) | | Done 2026-12-12 |
| Still to do: add the Dec 18 Duplex ADU Open House as a CMS event (needs the admin login) | | Open |
| City page map → real Google Maps embed (new `{{MAP_Q}}` marker; value added in `lib/moreCities.js`) | `content/cities/template.html`, `tools/build_cities.py`, `lib/moreCities.js` (one line), `public/wp/css/custom.css`, `cms/lib/renderEntries.js` | Done, on `main` and `cms` |
| City pages: redesign the "Why IMKAT" section (team photo + stats row); project cards show the city above the name | `content/cities/template.html`, `public/wp/css/custom.css`, `content/wp/html/cities-*.html` | Done, on `main` and `cms` |
| Featured projects: 6 chosen projects first in every main-site project grid, Load more and CMS order (`tools/feature_projects.py`, runs after `build_cards.py`) | `tools/feature_projects.py`, `tools/build_all.sh`, `content/cms/import-projects-main.json`, `public/wp/cards.json`, `content/wp/html/*` (project grids only) | In progress |
| Page redesigns: owner preferred the ORIGINAL sections with their assets. Rebuilt templates removed for Detached, Attached, About Us, ADU Process, ADU Design, Customize, Interior, Pre-Construction, Engineering, Permits, Pre-Planned, Pre-Approved Plans, Refer, Career, landing pages, Models/Projects/Blog listings; only light CSS clean-up on top. Still redesigned: Our Offices, legal pages, blog post template + Events listing (styles). Rule: keep original assets; clean up, don't rebuild | `public/wp/css/custom.css` | Done 2026-12-12 |
| ADU count is 250 everywhere (owner, 2026-12-13): `tools/fix_adu_count.py` runs in `build_all.sh` after the pages are rebuilt; `content/local/` keys updated to match. **Session B, please:** `lib/renoCities.js` still says `150+ ADUs built across California` / `150+ ADUs completed` and `content/extra/reno-services.json` keys still read `200+ backyard homes completed` (main pages now say 250+, so those keys no longer match). Both are your locked files, so I left them. Also: `tools/remove_sections.py` (About Us community section removed), no bold keywords inside paragraphs (CSS) | `tools/fix_adu_count.py`, `tools/remove_sections.py`, `public/wp/css/custom.css` | Done |
| From the phone check (`docs/phone-check.md`), design fixes at 375px, requested by session B: the Reno header turns dark grey behind a dark logo (the main site uses a white header); the contact page email wraps inside ".com"; the `/blog/` hero badge sits under the header; filter tabs are cut off with no scroll hint; the `/cities/` checklist centres wrapped lines | `public/wp/css/custom.css`, `public/wp/js/app.js` | Open |
| Found by session B after the "Why IMKAT" redesign: at 1280px wide the licence number in the stats row breaks as "#109486 / 6" on every city page. Four columns are too narrow for it; a smaller number size, `white-space: nowrap`, or two columns up to about 1400px would fix it | `public/wp/css/custom.css` (`.imk-city-team__stats`) | Done in dc71b1d (stat values never wrap; columns drop to 3 or 2 when narrow) |
| Found by session B, form test of 2026-12-12 (every form sent to a local test receiver; all others pass): (1) the "An error occurred. Please call (916) 347-5679" message uses a number that appears nowhere else on the old or new site; the main number is (916) 702-7802. (2) The career form sends JSON, so the required resume file is lost and only `{}` arrives | `public/wp/js/app.js` (`initForms`); (2) also needs `app/api/lead/route.js` to accept a file | Open |
| Restored by session B on 2026-12-12: the text of `/what-is-a-casita/` (`tools/clean_calc.py` had cleared the whole article, because the old calculator sat inside it), the description of `/events/adu-webinar/` (main and Reno), and the loan form behind "Get Pre-Approved Today" on `/adu-finance/` (it opened the estimate form). Still needed: stop `clean_calc.py` from clearing an article, and refresh the CMS imports, where the casita post has no sections and the webinar no intro | `tools/clean_calc.py`, `content/cms/import-main.json` (cms branch), `content/cms/import-events-*.json` | Open |

Note: `tools/extract_cities.py` must read the ORIGINAL captured city pages (it refuses redesigned ones). `tools/build_cities.py` runs last in `tools/build_all.sh`.

## Done

Merged into `main` by session B on 2026-12-12. These files are unlocked, but please keep the behaviour:

- Redirects for 44 dead links: add new ones to `redirects.mjs`
- `/api/lead` never reports success when a lead reaches nobody
- Next.js 15.5.29 security update
- Descriptions, alt text and same-site links added at render time: `lib/seo.js`, `lib/content.js`, `components/WpPage.jsx`
- 29 ad landing pages (`noindex`, not in the sitemap): `content/landing/`, `lib/landingPages.js`, `public/wp/landing/`. Their reviews come from the review block in `content/wp/html/home.html`
- Option ids inside popups start with `popup-<id>-`, so a label never ticks a field in another form: `components/WpPage.jsx`
- jQuery, slick and `app.js` load in order (`async={false}` in `app/layout.jsx`); without it the sliders sometimes do not start
- Real FAQ on `/attached-adu/`
- Duplex ADU Open House (Dec 18 2026) and interior package pages 1-4, main and Reno: `content/extra/`, `lib/extra.js`, `lib/packages.js`, `public/wp/css/packages.css`
- One `<h1>` per page: `lib/seo.js`
- `/sacramento/`, `/bay-area/`, `/walnut-creek/` and `/san-jose/`: built pages are in `content/local/`; every other old office address redirects to the main page: `redirects.mjs`
- 130 more city pages that only existed on the `/sacramento/` and `/bay-area/` office sites: data in `content/extra/cities.json`, rendered by `lib/moreCities.js` with `content/cities/template.html` (template changes apply to them automatically; a new `{{MARKER}}` also needs a value in `lib/moreCities.js`). They are added to the `/cities/` list when it renders, so `cities.html` is unchanged. They are not in the CMS; a CMS city with the same slug wins.
- Images from the old WordPress server now live in `public/wp/img/old/`, listed in `content/extra/old-media.json` and swapped in by `localMedia()` in `lib/seo.js`. Do not add new links to `imkatconstruction.com/.../uploads/`. `tools/build_all.sh` would undo the one edit in `public/wp/reno/css/global.css` (footer background).
- Reno posts link straight to main-site city pages that have no Reno copy: `localLinks()` in `lib/seo.js`
- Large drawings in the footer and popups are served once from `/wp-svg/` instead of inside every page (pages are about 30% smaller): `lib/svg.js`, `app/wp-svg/`, `components/WpPage.jsx`
- Reno city hero photos, Reno icon fonts and two event page fonts now load from this repo. `tools/build_all.sh` would undo these edits in `public/wp/reno/css/` and `public/wp/css/p/`.
- Copy slips ("462 sq", "We IMKAT is"): `fixCopy()` in `lib/seo.js`
