# Local sites: `/walnut-creek/`, `/san-jose/`, `/sacramento/`

Brief for task C5 on the board (`HANDOFF.md`). Branch `session-c/local-sites`.

## Why

The live domain has a separate site for each of these offices. Here, `/walnut-creek/` and `/san-jose/` are 404s and
`/sacramento/` redirects to the home page. When the domain moves, those pages and their Google rankings would be lost.
Their copy is their own, not a mirror of the main site: local rules, rents, neighborhoods and phone numbers.

**Goal:** every page in the tables below works at its live address, in this site's new design, with the live page's own local copy.

## Source material

The live pages were saved on 2026-12-12 in `.captures/<site>/<page>.html` (`home.html` is the front page). The folder is ignored by
git: **never commit it**. Copy comes only from there. Do not write new marketing copy, numbers or reviews.

| Site | Phone | Pages |
|------|-------|-------|
| `walnut-creek` | (925) 940-3904 | 24 |
| `san-jose` | (669) 348-3233 | 26 |
| `sacramento` | (916) 702-7802 | 5 |

## Pages to build, in this order

**Step 1, front pages:** `/walnut-creek/`, `/san-jose/`, `/sacramento/`. Stop after this step for review.

**Step 2, service pages** (Walnut Creek, then San Jose): `adu-process`, `detached-adu`, `adu-finance`, `adu-retirement`, `adus-for-investors`,
`tiny-home-builder`, `permits`, `pre-construction`, `engineering`, `adu-design`, `garage-conversion-cost-сalifornia`
(the live address has a Cyrillic "с"; keep it), `faq`. Sacramento: `about-us`, `adu-process`, `open-event`.

**Step 3, the rest** (Walnut Creek, then San Jose): `about-us`, `adu-models`, `1-bedroom-adu-model`, `2-bedroom-adu-models`, `3-bedroom-adu-models`,
`duplex-adu-models`, `adu-projects`, `interior`, `customize-adu`, `open-event`, `cities`. San Jose only: `contact-us`, `refer-a-client`.
Sacramento: `cities`.

**Everything else** under these three addresses (for example `attached-adu`, `blog`, `privacy-policy`, `career`, and Sacramento's other service pages)
has the same copy as the main page, or nearly. Do not build it: a duplicate page hurts rankings. It must redirect to the main page instead.
City pages such as `/walnut-creek/cities/alamo-adu-builder/` redirect to `/cities/alamo-adu-builder/`.

## How to build it

Follow the Nevada service pages, which already work this way: read `lib/renoServices.js` and `content/extra/reno-services.json` first.

1. One data file per site, `content/franchises/<site>.json`: phone, and for each page its title, meta description and a map of main-page line to local line.
   Take title, description and canonical from the capture's `<head>`.
2. `lib/localSites.js` renders the **main site's current page** with those lines swapped. Do not copy the old layout or its CSS: the main pages are
   being redesigned right now, and this way the local pages follow automatically.
3. A local section with no matching place on the main page goes in as its own block, using `imk-` classes that already exist in `custom.css`.
4. If a mapped line no longer exists on the main page, print a build warning, as `renoServices.js` does. Finish each step with no warnings.
5. Links stay inside the local site when that page is built, otherwise go to the main page. This includes the header, footer and popups.
   Make local copies of those parts (`'<site>:f759'` and so on) instead of changing the shared ones, and put the site's phone number in them.
6. The local FAQ replaces the main one, and its FAQ search data must match the visible questions.
7. Add `HomeAndConstructionBusiness` search data with the site's own phone and `areaServed`. No street address unless it is a real office:
   1300 National Dr #120, Sacramento, or 415 Boulder Ct STE 200, Pleasanton. There is **no** Walnut Creek or San Jose office address.

### Small edits allowed outside your own files

- `lib/content.js`: only the import, adding the local pages to `pages` and `pageHtml`, and adding the local parts and popups to `shell`.
- `redirects.mjs`: only the office-site block. `/sacramento/` and every page you build must stop redirecting (redirects run before pages, so build the
  exclusion from `content/local/*.json`). Add `walnut-creek` and `san-jose` for what is not built. Use `permanent: false` for redirects you add. A rule may not exceed 4096 characters.

Do not touch `components/WpPage.jsx`, `public/wp/css/custom.css`, `public/wp/js/app.js`, `content/wp/`, `content/custom/`, `content/cities/`, `tools/` or the `cms` branch.

## Copy problems already found

- Walnut Creek's front page shows editor notes to visitors: "Creating Spaces Where Families Grow Closer **Subline**" and "**CTA:** Build Your Walnut Creek ADU Today".
  Also "**.A full-service ADU builder**". Fix these, and list any others you find.
- Walnut Creek and San Jose quote rules (850 and 1,000 sq. ft. caps, heights, parking, fees). Keep the wording, but check each number against the city's own page.
  If the official page says otherwise, write it in the report. Do not change it yourself.
- Keep "750 sq. ft. of interior livable space or less" for the state impact-fee rule (Gov. Code 66311.5(c)(1)).
- "this quarter take $5,000 off" and other offers: keep, and list them in the report so the owner can confirm they still apply.
- Company facts differ between pages (ADUs built: 150+, 200+, 250+; Google reviews: 68, 100+, 110; founded 2016 or 2017). Keep what each page says and list them.

## Done means

- `npm run build` passes with no warnings from `lib/localSites.js`.
- Every listed page returns 200 on `npm run start`, and has one `<h1>`, its own title, description and canonical, and the right phone number.
- No other city's name left in the local copy by mistake, no "Subline", "CTA:" or similar notes, and no links to `imkatconstruction.com`.
- Every other captured address of the three sites redirects to a working page in one step.
- At 375px and 1280px: no sideways scroll, no broken images, menu and popups work. Do not submit any form.
- All pages that existed before look the same.
- Commit after every few pages. In `docs/local-sites-progress.md`, add a row per page: address, copy source, checks done, open questions.
