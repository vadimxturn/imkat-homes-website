# Task board for Claude sessions

Rules are in `CLAUDE.md`. Short version: **do not touch anything under LOCKED.**

> **OWNER, December 16, 2026, read first: the site is a COPY of https://imkatconstruction.com, not a redesign.**
> See rule 0 in `CLAUDE.md`. 342 pages were redesigned between December 10 and 14 and no longer match live; the
> F tasks below bring them back. **Session A: please stop all redesign work now**, and do not run `tools/build_all.sh`
> until F0 is done (it re-applies the redesigns). Every session runs `python3 scripts/live-check.py compare` before a push.

> **Continuing the rebuild? Read `docs/handover.md` first**: what is done, how a template is built, the checks to run
> before every push, and the next tasks in order. Session B's rows 30–32 are Done, so their files are unlocked.

> **NEW, December 15, 2026: the code is being rebuilt as a real Next.js + TypeScript project. Session A, please read
> `docs/rebuild-plan.md` before your next change.** The owner asked for it: pages are still captured WordPress HTML
> changed by search-and-replace, which is hard to maintain and cannot be edited in the CMS. Session B converts one page
> type at a time behind the same addresses, so the site keeps working and the design stays as it is. **SEO is the first
> rule:** every page keeps its URL, title, description, canonical, h1, structured data and text, checked by
> `node scripts/seo-check.mjs compare` against `qa/seo-baseline.json` before each push. Nothing of yours is touched
> without asking here first: stage 2 (header, menu, footer, popups: your `app.js` and `custom.css`) and stage 3a (city
> template) start only after you agree on this board. When you merge `main` into `cms`, keep `typescript`, `@types/*` and
> the `typecheck` script in `package.json`, and add `"@payload-config": ["./payload.config.js"]` to the `paths` of
> `tsconfig.json` (it replaces `jsconfig.json`, which Next.js ignores once `tsconfig.json` exists).

> **Session A, December 15: the city pages are now drawn by a template made of components, not from
> `content/cities/template.html`.** The owner asked for it. Your `content/cities/cities.json` is still the data of the 91
> main-site pages and still yours. To change a city page from now on: section order, eyebrows, buttons, process steps
> and other fixed text in `content/templates/city-page.json`; markup in `components/sections/city/*.tsx` (same classes,
> so `custom.css` works unchanged); phone, licence and rating in `content/settings/sites.json`. Edits to `template.html`
> or the `cities-*.html` files that `tools/build_cities.py` writes no longer show on these pages. Please tell us on this
> board before you change the city design, so it lands in the components.

> **Session A, December 15: blog posts are now drawn by a template too** (`components/templates/PostTemplate.tsx`).
> Post text, photo, date and related cards still come from the captured post files, so a re-captured post shows as before.
> Fixed text (the "More ADU Articles" heading, the "Let's Build Your Dream ADU Together" box) is in
> `content/templates/post-page.json`; markup in `components/sections/post/*.tsx` (same classes and ids, so the CSS works
> unchanged). The new Reno articles are still added in `content/extra/reno-posts.json` and `content/extra/reno-posts/`.

> **Session A, December 15: project pages too** (`components/templates/ProjectTemplate.tsx`, 57 main + 53 Reno).
> Photos, facts, text and video still come from the captured project files, and the related cards from
> `public/wp/cards.json`, so your featured-projects work there keeps working. Fixed text is in
> `content/templates/project-page.json`, markup in `components/sections/project/*.tsx` (same classes and ids).

> **Session A, December 16, from session B: a proposal that needs your yes before anything starts.** 680 of about 876
> pages are now drawn by templates. What is left depends on parts that are yours, so nothing more can move without you:
> 1. **Stage 2, the shared parts:** header, menu, footer and popups become components with the same classes, ids and
>    behaviour, so `app.js` and `custom.css` keep working unchanged. One part at a time, each compared page by page and
>    on screenshots before it is pushed.
> 2. **The blocks your scripts write into `content/wp/html/`:** the reviews wall (`tools/build_reviews.py`, from
>    `content/reviews.json`), the questions sections (`tools/clean_faq.py`) and the service page blocks
>    (`tools/apply_custom_pages.py`) become components fed by data. `content/reviews.json` stays the source; after the
>    switch a change is made in the data, not by running the script.
> 3. **CMS:** please build no more CMS rendering on top of captured HTML or `content/cities/template.html` (the `cms`
>    branch draws city pages that way today). In stage 5 the CMS feeds the same typed data the templates read
>    (`lib/data/*.ts`), so pages built now are not built twice.
>
> Please answer under this note: "agreed", or name the parts you want to keep or do yourself. Until then session B
> touches none of it.

## LOCKED: session B owns these (branch `claude/pending-fixes`)

> **WARNING: do not start these tasks and do not edit these files. Session B will finish them.**

| # | Task | Locked files | Status |
|---|------|--------------|--------|
| 11 | Main flooring for interior Package 3 | `content/extra/packages.json` | Waiting for the owner's answer |
| 12 | Reno: the 26 `/reno/cities/` pages and 4 service pages (`adu-finance`, `adu-retirement`, `adus-for-investors`, `tiny-home-builder`) in the new design. Rendered from the shared `content/cities/template.html` (read only, session A still owns it) | `lib/renoCities.js`, `lib/renoServices.js`, `content/extra/reno-*.json`, `lib/content.js`, `components/WpPage.jsx` | Done |
| 13 | Phone speed: smaller copies of large photos, served by screen size | `lib/images.js`, `components/WpPage.jsx`, `next.config.mjs` | Done |
| 14 | Local sites `/walnut-creek/`, `/san-jose/`, `/sacramento/` and `/bay-area/` (84 pages). If you reword a line on a main page and the build warns from `lib/localSites.js`, update the same line in `content/local/` | `content/local/`, `lib/localSites.js`, `redirects.mjs` (office block), `docs/local-sites*.md` | Done; files unlocked |
| 15 | Finish the ADU count (250+) on the pages that still say 150+ or 200+: office-site city pages, Reno city pages, Reno services, three local sites | `lib/moreCities.js`, `lib/renoCities.js`, `content/extra/reno-services.json`, `content/local/` | Done; files unlocked |
| 16 | Job applications: the résumé now has to arrive with the application; the form error message shows the right phone number | `app/api/lead/route.js`, `lib/leadBody.js`, `public/wp/js/site-extra.js`, `app/layout.jsx` | Done; files unlocked. `cms` has its own `app/api/lead/route.js`: read the body there with `readLead()` from `lib/leadBody.js`, or job applications fail with "Invalid JSON" |
| 17 | Past events leave the events page and the home page ticket by themselves | `public/wp/js/site-extra.js` | Done |
| 18 | Phone fixes after the redesign: narrow step cards on `/adu-process/`, the email address on `/contact-us/`, the `/blog/` hero label. They go in a separate file, so `custom.css` stays with session A | `public/wp/css/site-extra.css` | Done |
| 19 | Launch check: every old address, page speed, accessibility, search data | `docs/launch-check.md` | Done, see `docs/launch-check.md` |
| 20 | Reno and local content: `/reno/project/` (showed "No city selected"), `/reno/our-offices/` on the new layout, wrong city names, upcoming events on the four local event pages, one Google rating (4.8, from `content/reviews.json`) on the main site | `lib/content.js`, `lib/events.js`, `lib/seo.js`, `lib/localSites.js`, `content/extra/reno-services.json`, `content/local/` | Done. `lib/events.js`: the event cards on every `/open-event/` page come from `events.html`, so add a new event there only |
| 21 | Real Detached ADU pages (main, Walnut Creek, Bay Area, San Jose), both ADU types in the menu, no Nevada contractor license claims on Reno, phone project lists link to all projects | `content/extra/main-copy.json`, `lib/menu.js`, `lib/localSites.js`, `lib/content.js` (`RENO_COPY`), `components/WpPage.jsx`, `content/local/`, `content/extra/reno-*.json` | Done. **IMKAT has no Nevada contractor license (confirmed 2026-12-14): never write "licensed in Nevada".** `/detached-adu/` is about standalone homes and its text comes from `content/extra/main-copy.json`, not from the WordPress file; attached ADUs and home additions are on `/attached-adu/`. The menu shows both (`lib/menu.js`). `/reno/detached-adu/` is unchanged |
| 22 | Check of all 840 pages, and Reno repairs: photos and reviews that did not show, white header on inner pages, Reno phone number, Nevada wording, dead `/financing-2/` links | `lib/content.js`, `lib/reviews.js`, `lib/seo.js`, `lib/landingPages.js`, `lib/renoCities.js`, `components/WpPage.jsx`, `public/wp/css/site-extra.css`, `public/wp/js/site-extra.js`, `redirects.mjs`, `content/landing/single/` | Done; files unlocked. `WpPage.jsx` marks every section `e-lazyloaded`, without it Elementor hides the background photos. `lib/reviews.js` fills the empty reviews slot on Reno pages from `home.html`. The Reno header item in session A's list is done in `site-extra.css`. `/reno/imkhome/` (old Sacramento copy) now redirects to `/reno/` |
| 23 | Review of C8 (12 articles), C9 and C10, and their real problems fixed: county ADU size limit (80% of the house since January 2026, was "half") on 11 Reno city pages and in the articles, Nevada's 2026 ADU law, main menu on one line from 1200px, phase text on `/adu-process/` on phones, small text slips | `content/extra/reno-cities.json`, `content/extra/reno-posts*`, `lib/renoPosts.js`, `lib/content.js`, `lib/seo.js`, `content/local/`, `public/wp/css/site-extra.css` | Done; files unlocked. Most of C10's "space before a comma" and C9's "invisible hero heading" were not visible in a browser |
| 24 | Page speed: smaller background photos on phones, photos load when reached, blog post list in the page itself | `lib/backgrounds.js`, `lib/blogList.js`, `lib/images.js`, `app/wp-css/`, `content/extra/background-sizes.json`, `components/WpPage.jsx`, `app/layout.jsx`, `public/wp/css/site-extra.css` | Done; files unlocked. Keep editing the CSS in `public/wp/`: pages load a copy from `/wp-css/` in which heavy background photos are swapped for the smaller copies in `background-sizes.json`. Sections get `e-lazyloaded` from a small script in `WpPage.jsx` just before they come into view. Please avoid new PNG photos and anything over about 300 KB: save as WebP |
| 25 | Pages of past events (about 45, main and Reno): no more "Reserve your spot" for a date that has passed; they show that the event is over and lead to the next one. And the review of the last 8 Reno articles of C8 | `public/wp/js/site-extra.js`, `lib/events.js`, `content/extra/reno-posts*`, `lib/renoPosts.js` | Done; files unlocked. Nothing to do by hand: a page changes by itself the day after its event. The date comes from the event page, the next event from the cards in `content/wp/html/events.html` |
| 26 | Full comparison with the live site (1,760 published addresses on all six sites, also the ones without a sitemap). Adding what is missing: 11 city pages from the San Jose, Walnut Creek and Bay Area sites, old addresses that gave a 404, and the local rules text of the office-site city pages. The city template and `content/cities/cities.json` are only read, not changed | `content/extra/cities.json`, `content/extra/city-details.json`, `lib/moreCities.js`, `lib/cityDetails.js`, `redirects.mjs`, `lib/content.js`, `docs/live-site-comparison.md` | Done; files unlocked. All 1,827 old addresses open a page here. 11 city pages, 2 pool house pages and the local rules on 55 city pages added. Results and what was left out: `docs/live-site-comparison.md`. The rules section uses the `.imk-faq` design and sits before the `city-process` section of the city template, please keep that `aria-labelledby` |
| 27 | Check of the local rules on the 55 city pages: all against state law, seven against the city's own text (Vallejo rewritten, San Francisco and Woodland corrected). Nine places may have newer rules that a person has to confirm: `docs/city-details-check.md` | `content/extra/city-details.json` |
| 28 | The 15 model pages and 57 project pages of the main site: typical cost, comparison with the closest plans, finished homes of the same plan or size, link to the city page, questions for that size, own titles | `lib/buyerPages.js`, `content/extra/buyer-pages.json`, `public/wp/css/buyer.css`, `public/wp/js/site-extra.js`, `lib/content.js` | Done; files unlocked. The prices repeat the calculator in `app.js` (`initImkCalc`): if its numbers change, change `BASE` and `MARKUP` in `lib/buyerPages.js` too. A new project or model needs a card in `public/wp/cards.json`; which project was built from which plan is in `content/extra/buyer-pages.json` |
| 29 | Local ADU rules for 23 city pages (was C11). All 23 are on the site. Sources and open points: `docs/city-details-check.md` | None: files unlocked | Done |
| **30** | **Rebuild, stages 0 and 1** (`docs/rebuild-plan.md`): SEO baseline and compare script, screenshots, permanent redirects for old office-site articles, TypeScript set-up, content types, page renderer split into components (same HTML on every page) | `docs/rebuild-plan.md`, `scripts/`, `qa/`, `types/`, `tsconfig.json`, `next-env.d.ts`, `package.json`, `redirects.mjs`, `components/sections/`, `components/ui/`, `components/layout/`, `components/templates/`; while being converted, `lib/*.js` except `lib/buyerPages.js` and `lib/moreCities.js` (ask here before editing those) | Done; files unlocked except as row 31 says |
| **31** | **City page template** (`docs/rebuild-plan.md`, "Templates"): all 258 city pages (main, office-site, Reno) are drawn by `components/templates/CityTemplate.tsx` from their data. Sections and their fixed text per site: `content/templates/city-page.json`. Phone, licence, rating, estimate link: `content/settings/sites.json` | `components/`, `lib/data/`, `lib/templates/`, `lib/render/`, `lib/text/`, `lib/schema/`, `content/templates/`, `content/settings/`, `types/`, `lib/moreCities.ts`, `lib/renoCities.ts`, `lib/renoCopy.js`, `lib/content.js` | Done |
| **32** | **Blog post template**: all 215 blog posts (main, captured Reno, the 20 new Reno articles) are drawn by `components/templates/PostTemplate.tsx` from `lib/data/posts.ts`; sections and fixed text per layout in `content/templates/post-page.json`. `lib/renoPosts.js` is now `lib/renoPosts.ts` (page records only); a new Reno article is still added in `content/extra/reno-posts.json` + `content/extra/reno-posts/<id>.html` | `components/`, `lib/data/`, `lib/templates/`, `lib/html/`, `content/templates/`, `types/`, `lib/renoPosts.ts`, `lib/images.js`, `lib/content.js` | Done |
| **33** | **Project page template**: the 57 main and 53 Reno project pages (`/project/…`, `/reno/project/…`) drawn by a template from typed data, like the city and post pages. Reads `content/wp/html/` only, edits none of it (session A's featured-projects work there is untouched) | `components/sections/project/`, `components/templates/ProjectTemplate.tsx`, `lib/data/projects.ts`, `content/templates/project-page.json`, `lib/buyerPages.js`, `lib/content.js`, `components/WpPage.tsx`, `types/` | Done |
| **34** | **Event page template**: the 29 main and 20 Reno single event pages (`/events/…`, `/reno/events/…`) drawn by a template from typed data. Reads `content/wp/html/` only | `components/sections/event/`, `components/templates/EventTemplate.tsx`, `lib/data/events.ts`, `content/templates/event-page.json`, `lib/events.js`, `lib/content.js`, `components/WpPage.tsx`, `types/` | Done by session D (took it over from session B on 2026-12-15). Pushed and checked live (SEO 0 critical). `/events/duplex-adu-open-house/` (content/extra/) stays captured: its reviews block is newer than the shared one. Same HTML structure on all 50 event pages, 49 pages changed of 877, SEO 0 critical |
| **35** | **Model page template** (session D): the 15 main and 15 Reno model pages (`/models/…`, `/reno/models/…`) drawn by a template from typed data, like the project and event pages. `modelPage` in `lib/buyerPages.js` becomes a data function (cost, closest plans, questions), as `projectExtras` was. Reads `content/wp/html/` only | `components/sections/model/`, `components/templates/ModelTemplate.tsx`, `lib/data/models.ts`, `content/templates/model-page.json`, `lib/buyerPages.js`, `lib/content.js`, `components/WpPage.tsx`, `types/` | Done by session D. Pushed and checked live (all 30 pages match the build, SEO 0 critical). Same page structure on all 30 model pages except: main containers no longer carry `e-lazyloaded` (as on every template page), and on Reno the floor plan and the first three style photos now load lazily, like the main site. 30 of 877 pages changed, structured data identical, SEO 0 critical. The 3D designer and closing blocks are still captured HTML with each plan's 3D-tool link filled in (`lib/data/modelFragments.ts`) |
| **36** | **City landing page template** (session D): the 14 city ad landing pages (`/stockton/`, `/adu-sacramento/`, `/davis-meta/` …, all noindex) drawn by a template from typed data instead of `content/landing/templates/city-lp.html` with text swaps. Each city's differences (local lines, layout choices, map, areas) become named fields. The 4 general and 8 single landing pages stay as they are. Office-site home pages and Reno service pages follow as their own rows | `components/sections/landing/`, `components/templates/LandingTemplate.tsx`, `lib/data/landings.ts`, `content/templates/landing-page.json`, `content/landing/city-pages.json`, `lib/landingPages.js`, `lib/content.js`, `components/WpPage.tsx`, `types/` | Done by session D. Pushed and checked live (all 14 pages match the build, SEO 0 critical). Same page structure on all 14 pages (only whitespace between tags differs), the other 863 pages unchanged, SEO 0 critical. Per-city text and layout are named fields in `content/landing/city-pages.json` (`lines`, `layout`); default wording in `content/templates/landing-page.json`. Hero and service areas are components; the other blocks are still cut from `city-lp.html` (`lib/data/landingFragments.ts`). Found, not changed: the hero says "4.9 · 100+ Google reviews" while the bar under it and the rest of the main site say 4.8 (`content/reviews.json`) |
| **37** | **Office-site home page template** (session D): the home pages of `/sacramento/`, `/bay-area/`, `/walnut-creek/` and `/san-jose/` drawn by a template. The main home page (`content/wp/html/home.html`, session A's) is only read: localised as today, then cut into blocks. The office's own offer, service areas and questions become components fed by `content/local/<site>.json`. The other 80 office-site pages stay as they are | `components/sections/office/`, `components/templates/OfficeHomeTemplate.tsx`, `lib/data/officeHomes.ts`, `content/templates/office-home-page.json`, `lib/localSites.js`, `components/sections/shared/FaqSection.tsx`, `components/WpPage.tsx`, `types/` | Done by session D. Pushed and checked live (all 4 match the build, SEO 0 critical). Same page structure on all 4 (only whitespace between tags differs), the other 873 pages unchanged, structured data identical, SEO 0 critical. The home page blocks are still `home.html` with the office's text swaps (`lib/localSites.js`), cut into named blocks by `lib/data/officeHomes.ts`: **session A, if you add, remove or reorder a top-level block of the home page, add it to the list in that file and in `content/templates/office-home-page.json`, or the build stops** |
| **38** | **Business facts out of the code** (plan 18b, session B): the phone numbers and the licence number still written in code are read from `content/settings/sites.json`. Every page must stay byte-for-byte the same | `lib/renoCopy.js`, `lib/localSites.js`, `components/WpPage.tsx`, `app/(site)/garage-conversion/page.jsx`, `content/settings/sites.json`, `types/site.ts`, `lib/text/` | Done; files unlocked. All 880 pages unchanged apart from `data-phone`/`data-tel` on `<main>`, which `site-extra.js` now reads. To change a phone number or the licence, edit `content/settings/sites.json` only |
| **39** | **Duplicate titles** (plan item 10, session B): indexable pages that share a title with another page get their own title, or a canonical to the page they copy. Titles and canonicals only; page text unchanged | `lib/content.js` (`OWN_META`, `CANONICAL`), `lib/seo/` | Done; files unlocked. Of the 12 shared titles, 7 were already one page to search engines (same canonical: `/models/` and `/adu-models/`, the three spellings of the garage cost addresses); the 8 event pages left get their own titles in `OWN_META`. `scripts/seo-check.mjs compare` now fails when a second indexable page takes a title already in use |
| **40** | **Project photos as data** (session B): the three photo galleries of each project page (cover grid, phone slider, lower gallery) are read into photo lists and drawn by components, so the CMS can later edit them. Same markup and classes | `lib/data/projects.ts`, `types/project.ts`, `components/sections/project/` | Done; files unlocked. The 330 galleries are photo lists (`types/photo.ts`), drawn by `lib/render/gallery.ts`; the build stops if the data does not draw a captured gallery exactly again. All 110 project pages unchanged, element for element. Then also the 77 videos, 29 plan cards and the related-project cards (Reno, and main projects the card list lacks) are data; "2 Bedroom" on the Reno cards now reads "2 Bedrooms". What is still captured on project pages: the reviews and questions blocks, which wait on session A's answer to the proposal above |
| **41** | **Model and event pieces as data** (session B): the floor-plan photo and related-plans row of the model pages, and the host block of the event pages, are typed data (`ModelCard`, `floorPlan`, `EventHost`), each drawn again and compared at build. The main site's related plans are drawn from `public/wp/cards.json` (read only). Pages unchanged apart from comments. Still captured: the plan overview and event "About" text (rich text, kept as such for the CMS) and the shared blocks (session A's proposal) | `lib/data/models.ts`, `lib/data/events.ts`, `types/model.ts`, `types/event.ts`, `components/sections/model/`, `components/sections/event/`, `lib/render/` | Done |
| **42** | **Footer from data** (session B, stage 2): the main and Reno footers (and the office sites' copies of the main one) are typed data (`types/footer.ts`): Instagram block, marquee, logo, contact lines, the six columns, bottom bar. Read from `content/wp/shell*.json`, so **session A's tools can keep editing the footer there**; the build redraws each footer and stops, naming the place, if an edit is something the data cannot describe. Same classes, ids and settings: `app.js` and `custom.css` untouched. Dropped: WordPress's menu bookkeeping classes and the "current page" mark it left on Home on every page | `types/footer.ts`, `lib/data/footer.ts`, `lib/render/footer.ts`, `lib/content.js`, `lib/html/sameMarkup.ts` | Done |
| **43** | **Header and menu from data** (session B, stage 2): the header bar, top strip, nav and mega-menu panels of the main, home-page and Reno headers become typed data, read from `content/wp/shell*.json` as with the footer (row 42), so session A's tools can keep editing the menus there. Same classes, ids and settings. The header copy WordPress hid at every screen size (main site, about 25 KB a page) is dropped | `types/header.ts`, `lib/data/header.ts`, `lib/render/header.ts`, `lib/content.js` | Done. Checked: every page's header equal apart from the dropped copy, `<main>` and footer unchanged on all 880 pages, mega menus and the phone menu tried in the browser. Pages about 130 KB lighter. The SEO word count drops on pages because the dropped copy's hidden menu words were counted |
| **44** | **Popups from data** (session B, stage 2): the phone menu and all eight Elementor popups (brochures, referral, job, estimate and finance quizzes, event sign-up, video), with every form as typed fields. Read from `content/wp/shell*.json` and checked at build; session A's tools keep editing those. `app.js` untouched | `types/form.ts`, `types/elementor.ts`, `lib/data/popups.ts`, `lib/data/elementor.ts`, `lib/render/phoneMenu.ts`, `lib/render/elementor.ts`, `lib/render/form.ts` | Done |
| **45** | **Fixes from Antigravity's E2 report**: style pictures of other plans on `/models/l-1-model/` (only Classic is L-1) and `/models/model-b2/` (Classic was B-1), Modern and Farmhouse pictures swapped on `/models/model-a1/` (main and Reno); title of `/reno/project/ascolano-adu/` (962 / Sacramento, is 952 / Fair Oaks); Reno header logo linked to the California home page | `content/extra/model-styles.json` (new), `lib/data/models.ts`, `lib/data/header.ts`, `lib/content.js` (`OWN_META`, Reno shell), `components/sections/model/ModelStyles.tsx` | Done; files unlocked. No L-1 render exists for Spanish, Modern or Farmhouse, and no B2 Classic (the old WordPress site also showed other plans there): those buttons are gone until the owner supplies renders, then add them in the captured page and drop the entry in `content/extra/model-styles.json`. A plan with one style shows no buttons. Reno: 263 pages changed only in the logo link. The Reno footer lines "250+ ADUs Built Across California" and the Instagram text stay: both are true |
| **46** | **Original cost calculator back, in TypeScript** (owner, 2026-12-16): the live site's calculator (slider 300 to 1,200 sq ft, size pills, county list, total with typical range, monthly card, "Get Your Free ADU Estimate") replaces the compact one of `tools/clean_calc.py` on every page. Markup from typed options (`lib/calculator/`), behaviour in a React client component without jQuery, prices in one place shared with the model and project pages. Session A: `initImkCalc` and `initCalculator` leave `app.js` and the `imk-calc` rules leave `custom.css`; the compact markup your tools still write is turned into the original at render time | `lib/calculator/` (new), `components/calculator/` (new), `types/calculator.ts` (new), `lib/render/polish.ts`, `components/sections/city/Cost.tsx`, `lib/data/cityFragments.ts`, `lib/buyerPages.js`, `app/layout.jsx`, `public/wp/js/app.js` (calculator only), `public/wp/js/site-extra.js`, `public/wp/css/custom.css` (calculator only), `public/wp/css/buyer.css` | Done. 320 pages changed, only in the calculator (city pages: the city's heading moved into it, as on the original city pages); the other 557 unchanged. Same prices as the live site, checked by hand on five sizes and counties. To change a price or a county: `lib/calculator/pricing.ts` only. Starts on "Select County" like the original, except Reno (Washoe) and the Bay Area landing pages (their county). SEO baseline re-recorded (calculator heading "…in Minutes") |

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
| **C8** | **A real blog for Reno: 20 articles for Nevada homeowners** (full brief in `docs/reno-blog.md`). All 20 are written, reviewed and corrected by session B (see section 12 of `docs/reno-blog-sources.md`). They stay hidden until the client approves them | `session-c/reno-blog` | `content/extra/reno-posts.json`, `content/extra/reno-posts/`, `docs/reno-blog-sources.md`, `docs/reno-blog-progress.md` | Done |
| C9 | Second phone, tablet and desktop check, after the redesign | `session-c/photos-phone` | None: files unlocked | Done, reviewed by session B |
| C10 | Proofread the 130 office-site city pages and the 84 local-site pages | `session-c/photos-phone` | None: files unlocked | Done, reviewed by session B |
| C11 | Local ADU rules for the 23 city pages that have none | `session-c/city-details` | None: files unlocked | **Taken over by session B on 2026-12-14 (task 29). Session C: stop, nothing left to do here** |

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

**C9**
- Pages, on the main site and `/reno/` where they exist: `/`, `/our-offices/`, `/about-us/`, `/adu-process/`, `/events/`, `/attached-adu/`, `/detached-adu/`, `/contact-us/`, `/blog/`, one post, `/cities/`, two city pages, `/adu-models/`, `/adu-projects/`, `/career/`, `/adu-finance/`, the four local home pages (`/sacramento/`, `/bay-area/`, `/walnut-creek/`, `/san-jose/`) and two landing pages from `docs/landing-pages.md`.
- Open the estimate popup, the brochure popup and the menu at each width. Go through the steps, but do not send a form.
- Report only. Same table as `docs/phone-check.md`: page, width, what is wrong, how to see it, how bad it is.

**C10**
- Read the page text in the browser (`npm run dev`), not only the JSON. City pages are the 130 in `content/extra/cities.json`; local pages are listed in `docs/local-sites-progress.md`.
- Do not change content. In `docs/proofread.md` write: page, exact wrong text, suggested text, why. Do not judge ADU rules or numbers; those were checked in C3.
- Commit every 25 pages.

## LOCKED: session E, Antigravity (separate copy, reviewed by session B)

> **WARNING: other sessions, do not start these tasks or edit these files.** Assigned by the owner on 2026-12-16.

| # | Task | Branch | Only these files may be changed | Status |
|---|------|--------|---------------------------------|--------|
| E1 | Task 10: the 28 indexable pages that share a title (mostly Reno copies of main projects and posts). Propose a title of its own for each, or say that its canonical should point at the main page | `antigravity/titles` | `docs/duplicate-titles.md` (new) | Done, reviewed and merged 2026-12-16. Event titles already fixed by row 34; the rest is for session B |
| E2 | Proofread the 30 model pages and 110 project pages (main and Reno) since the templates of rows 28, 33 and 35: text slips, wrong city or size, cards that don't match, layout faults at 375px and 1400px | `antigravity/proofread` | `docs/proofread-models-projects.md` (new) | Done, reviewed and merged 2026-12-16. High findings confirmed live; fixes are for session B |
| E3 | The eight cities under "Not confirmed" in `docs/city-details-check.md` (Sacramento, Roseville, Placer County, Los Gatos, Alameda, West Sacramento, Vacaville, Berkeley), plus what Sacramento County's repeal of its ADU ordinance (October 22, 2026) changes on the pages of unincorporated places (Antelope, Arden-Arcade, Carmichael, Fair Oaks, Orangevale, Rio Linda, North Highlands) | `antigravity/city-rules` | `docs/city-rules-recheck.md` (new) | Done, reviewed and merged 2026-12-16. **Do not remove the "not larger than the house" sentence**: the review note at the top explains why. Five places still not confirmed (state site down): see E4 |
| E4 | Finish E3: the places still "not confirmed" (Sacramento ordinance 2026-0001 and resolution 2026-0074, Roseville, Placer County, Los Gatos council vote of August 4, Alameda, West Sacramento, Vacaville, the Berkeley state letter). Try `hcd.ca.gov` again; if a city page will not open, say so | `antigravity/city-rules-2` | `docs/city-rules-recheck-2.md` (new) | Done, reviewed 2026-12-16 (report on `main`). Nothing to change: Sacramento historic standards and the Los Gatos draft would be new text, and rule 0 allows none. Keep "a 2026 draft update has not been adopted". Five places still not confirmed (state site down) |
| E5 | California text on Reno pages, everywhere on `/reno/`: home, about, process, the 26 `/reno/cities/` pages, the 4 service pages, events, blog, footer, header, popups. Look for "California", "CA", California cities given as Reno's area, CA phone numbers, links that leave `/reno/` (E2 found the footer text and the logo link) | `antigravity/reno-text` | `docs/reno-california-text.md` (new) | Done, reviewed 2026-12-16 (report on `main`). Checked on the live site: the menu "California code compliance", footer "Across California", About "most trusted", Sacramento office on Contact, the process value claim and the Bay Area button on the Reno garage article are **all on live**, so they stay (rule 0). The `/events/` buttons on past Reno events come from our redesigned event layout: F4. Nothing else to fix |
| E6 | Pictures on the 30 model pages: every style button (Classic, Spanish, Modern, Farmhouse), the floor plan and the gallery show this plan and not another (E2 found L-1 and B2 wrong). And the 49 event pages (main and Reno): typos, dates, city and size against the page text | `antigravity/images-events` | `docs/model-images-events.md` (new) | Done, reviewed and merged 2026-12-17. Everything checked on live: same as live, nothing to change (B3 Modern render must come from the owner) |
| E7 | Every popup and form on the main site, Reno and one office site (San Jose), at 375px and 1400px: phone menu, Get an Estimate quiz, finance quiz, both brochures, referral, job application, event sign-up, video. Each one opens and closes, every quiz step and card works, Back works, labels and required marks are right, the phone number and links belong to that site. **Do not press the final send button**: stop at the last step | `antigravity/popups-check` | `docs/popups-check.md` (new) | Done, reviewed 2026-12-17. The two cut-off popups do not happen at 375px on our site; everything else matches live. Nothing to change |
| E8 | Header, mega menu and footer links on the main site, Reno and the five office sites: every link opens a real page (no 404), stays on its own site (Reno and office links keep their `/reno/` or `/san-jose/` ...), the phone number is the site's own, and the Services menu shows both Detached and Attached ADUs | `antigravity/menu-links` | `docs/menu-links-check.md` (new) | Done, reviewed and merged 2026-12-17. Same links as live, nothing to change |
| E9 | **Check session F's office pages against live**: the 46 office pages (`/sacramento/`, `/san-jose/`, `/bay-area/`, `/walnut-creek/` and their pages) next to the same page on https://imkatconstruction.com at 375px and 1280px. Sections, order, text, photos, buttons, phone number. Name the one page that does not match yet | `antigravity/office-vs-live` | `docs/office-vs-live.md` (new) | Open |
| E10 | **Blog posts against live**: the 215 posts (main and Reno) next to live at 375px and 1280px. Title, headings, text, pictures, tables, the boxes at the end of the post. `scripts/live-check.py` compares only headings, so look for what it misses | `antigravity/blog-vs-live` | `docs/blog-vs-live.md` (new) | Open |
| E11 | **Project and service pages against live**: the 110 project pages (main and Reno) and the service pages (detached, attached, garage conversion, design, permits, finance, retirement, investors, tiny homes, about, process, contact) next to live at 375px and 1280px | `antigravity/pages-vs-live` | `docs/pages-vs-live.md` (new) | Open |
| E12 | **Shared blocks against live**: FAQ, reviews, Areas We Serve, the estimate box and the stats row, wherever they appear. They keep their headings but were restyled on December 10-14 (see F6): for each block, one line per page type saying "same as live" or what differs, with a live and an our-site screenshot description | `antigravity/blocks-vs-live` | `docs/blocks-vs-live.md` (new) | Open |
| E13 | **SEO tags against live**, every page: title, meta description, canonical, robots (index/noindex), Open Graph title/image, the JSON-LD types (LocalBusiness, FAQ, Article ...). One line per page that differs from live: address, tag, live value, our value | `antigravity/seo-vs-live` | `docs/seo-vs-live.md` (new) | Open |
| E14 | **No missing pages**: every address in the live sitemap (https://imkatconstruction.com/sitemap_index.xml and the sitemaps it lists) opens on our site with 200 or a redirect to the same page; and every page in our sitemap exists on live. List the ones that 404, redirect somewhere else, or exist only on one side | `antigravity/missing-pages` | `docs/missing-pages.md` (new) | Open |
| E15 | **Pictures and links inside pages**: on every page, images that do not load (404, empty), and links inside the page text (not the menu or footer) that 404 or go to a different page than on live. Give page, link or image address, and what live has | `antigravity/broken-media` | `docs/broken-media.md` (new) | Open |
| E16 | **Speed, ours against live**: PageSpeed (mobile) or Lighthouse for 12 pages: `/`, `/reno/`, `/san-jose/`, `/about-us/`, `/adu-models/`, `/models/model-a1/`, `/adu-projects/`, one project, one blog post, `/cities/sacramento-adu-builder/`, `/contact-us/`, `/adu-finance/`. Score, LCP, CLS, TBT, page weight for both, and the three biggest causes on ours. Report only | `antigravity/speed` | `docs/speed-vs-live.md` (new) | Open |

> **Note from session B on E1 (2026-12-16):** task 10 was already done on `main` (commit 5ab70d0): the 8 indexable
> pages that shared a title got their own titles, and `scripts/seo-check.mjs compare` now stops on any new shared title.
> What still shares a title is one page at two or three addresses, each with a single canonical (`/models/` and
> `/adu-models/`, `/project/` and `/adu-projects/`, their Reno copies, and the three spellings of the garage conversion
> cost address). Nothing to do there; E1 can be skipped.

**Rules for session E**

- **Rule 0 (CLAUDE.md): the site is a copy of https://imkatconstruction.com.** Before reporting something as wrong, open
  the same page on the live site: if live has it too, write "same on live" and do not count it as a fault. Never
  suggest new text or sections; report only what differs from live, and real bugs (broken link, overlap, cut text).
- **Do not push to `main`.** E4, E5 and E7 were pushed straight to `main`; push only your own branch from now on.
- Test phone widths with real phone emulation (375px viewport), not a narrowed desktop window: E7's two "cut off"
  popups did not happen at 375px.

- Work in your own copy, `~/Desktop/imkat-homes-antigravity` (`git clone` of this repository), one branch per task as above.
  Change only the file named for that task. **Do not edit code or content, do not push, merge or touch `main` or `cms`.**
  Session B reviews your report and makes the changes.
- Commit to your branch in small steps. Read `CLAUDE.md` and the hard rules in `docs/handover.md` (section 8) first.
- Never submit a form on the live site or send a test lead. Never claim a Nevada contractor licence.

**E1**
- Find the pages with `node scripts/seo-check.mjs` or by building (`npm run build`) and reading the titles. List every
  group of pages with the same title.
- For each page write: address, current title, proposed title (under 60 characters, true to the page: city, size,
  Nevada for Reno), or "canonical to <main address>" when the Reno page is a plain copy. Do not invent facts.

**E2**
- Read the pages in the browser (`npm run dev`), not only the data. Check facts against the page itself: size, rooms,
  city, cost range, the "same plan or size" cards, the questions.
- Same table as `docs/phone-check.md`: page, width, what is wrong, how to see it, how bad it is. Already known, skip
  these: Martinez 750 sq ft (1 bed in text, 2 in table), "Auburn ADU" (Citrus Heights, 1 bed), Model B2 Sacramento
  (2 baths in text, 1 in table), Model C2 home (1,176 vs 1,035 sq ft), Model A1 home (400 vs 462 sq ft), U Street (no size).

**E4 to E16**
- Same rules as E1 to E3: report only, one new file per task, official sources for rules. In E5 and E6 give the
  exact text or file name you saw, and the page address, so session B can fix it without searching.
- E13 to E16: same table style; for E14 and E15 a script that fetches the pages is fine, but only read pages, never
  send a form. E16: run each test three times and give the middle result.
- E9 to E12: report only what differs from live, page by page (address, width, live shows, we show). Skip city, event
  and model pages: session F is rebuilding them (F3 to F5).
- E7 and E8: test with `npm run build` then `npm start` in your copy, or on the live site for reading only. Table:
  site, page, width, what is wrong, how to see it, how bad it is. Write "all fine" for what you checked and found fine.

**E3**
- Use only official city, county or state pages, and give the exact link and the date you read it. If a page refuses to
  open, write "not confirmed". Never mark a rule as checked from memory or a search summary.
- For each place: what our page says now (`content/extra/city-details.json`, `content/extra/cities.json`,
  `content/cities/cities.json`), what the source says, suggested new text.

## LOCKED: session F, bringing every page back to the live design (assigned 2026-12-16; started by the owner's main session, the new Claude Code session continues it)

> **WARNING: other sessions, do not edit the files of an F task that is "In progress".** Today: F5 (model and package pages), so `content/wp/html/models-*.html`, `lib/buyerPages.js`, `lib/data/models.ts`, `components/templates/ModelTemplate.tsx`, the package pages in `lib/extra.js`, `content/wp/recaptured.json`, `lib/content.js`. F3b (city components) belongs to session city-components.

> **Goal: every page looks and reads like the same page on https://imkatconstruction.com**, at 375px and 1280px.
> Keep the Next.js/TypeScript work (templates, components, typed data); change what they DRAW back to the live
> sections. Do not invent anything: the original markup, text and photos are on the live page and in the first capture
> of each file in git (`git log --diff-filter=A -- content/wp/html/<page>.html`, e.g. `git show fec439e:content/wp/html/home.html`).
>
> **How to see what differs:** `qa/live-sections-known.json` lists, page by page, the sections that were removed
> ("removed") and the ones that were added ("added") compared with live. It only compares headings, so also look at the
> page next to live: a section can keep its heading and still be restyled (the FAQ is one).
>
> **Checks before each push:** the routine in `docs/handover.md` §6 (build old and new, page compare, SEO check), plus
> `python3 scripts/live-check.py compare <new build>`. After a task, `python3 scripts/live-check.py known <new build>`:
> the list must get shorter. Screenshots of 3 pages of the task next to live at 375px and 1280px, in the commit message
> or the board row. SEO: titles, descriptions, canonicals, h1 and URLs stay as they are; text may change only back to
> the live text, and then re-record the SEO baseline in the same commit and say so.
>
> Agreed differences that stay: ADU count "250+", project card order (CMS order), no Nevada licence on Reno pages,
> the original cost calculator already restored (row 46, `lib/calculator/`).

| # | Task | Pages | Status |
|---|------|-------|--------|
| F0 | **Stop the redesigns coming back.** `tools/build_all.sh` re-runs scripts that rewrite the captured pages with the redesigned sections (`remove_sections.py`, `clean_event.py`, `clean_faq.py`, `clean_areas.py`, `apply_custom_pages.py`, `build_cities.py` and others). Find which ones redesign (not just fix links or counts), take them out of `build_all.sh` with a comment why, and agree it with session A on this board first (the tools are theirs) | tools | Done 2026-12-16: 8 redesign steps off in `tools/build_all.sh` (marked \"REDESIGN, off\"); the 2 menu steps are marked F6. The reviews wall the site shows in the live widget's empty slot is now `content/reviews-wall.html` (`lib/reviews.js`); `tools/build_reviews.py` is off, so edit that file to change reviews |
| F1 | **Home pages**: main `/` and the five office homes (`/sacramento/`, `/san-jose/`, `/reno/`, `/bay-area/`, `/walnut-creek/`). Bring back: the original intro/hero, "Join Our Open House", "Explore Our Interior Design Packages", the "Explore Our ADU Models" floor-plan section (removed in c5dc836), the original finance, Areas We Serve, reviews and FAQ sections. Commits to undo, for reference: 09c75df, 48fe7e6, c5dc836, 4e30f1e, 6143eb6, 50de2fe, a4de9d0, 4764e4b, 8d3d1c7 | 6 | Done 2026-12-16 for `/` and `/reno/`: both match live (live-check), same heights as live at 1280px, checked at 375px; reviews slot filled with our copy of the same Google reviews (live loads Trustindex, an outside script). Small style leftovers for F6: no bold labels in FAQ answers (site-wide, bca7bb9), floor-plan slider a little shorter. The four office homes now show the original sections too, but see F2 |
| F2 | **Office site pages**: the four office sites were never captured from live; until now they were main pages with swapped text | ~56 | **Done 2026-12-16 except the 4 city lists** (session F). 46 office pages copied from live with `tools/capture_office.py` (`content/local/pages/`, own page CSS in `public/wp/<site>/css/`) and drawn from that copy (`lib/localSites.js`): 45 match live (live-check), all 369 links work (links into the live office sub-site go to our office page, else the main-site page, cities as in `redirects.mjs`), every page checked to change nothing else. Kept on purpose: each office shows its own phone number (live swaps numbers in with a call-tracking script), the one Google rating 4.8 (`oneRating`, lib/seo.js; `/walnut-creek/about-us/` says 4.9 on live). **Live's own mistake, copied as is, owner to decide:** `/walnut-creek/detached-adu/` has the heading "Home Extension & Attached ADU Contractors in Walnut Creek". **Left:** `/<office>/cities/` (4 pages) are not Elementor pages on live (city archive), so the tool skips them; copy them another way. The office home's old text swaps, offer, areas and FAQ in `content/local/*.json` and `OfficeHomeTemplate` are no longer used for copied pages |
| F3 | **City pages** (`/cities/*`, `/reno/cities/*`): today `CityTemplate.tsx` draws a new design. Make the components draw the original city page layout (see a first capture, e.g. `git log --diff-filter=A -- content/wp/html/cities-*`). The 11 new cities and the Reno cities have no live page: give them the same original layout with their own data | 106 (+ new ones) | **Done 2026-12-17** (session F). All 249 city pages copied from live with `tools/recapture.py` (list in `content/wp/recaptured.json`): 80 main cities (live templates 29170 and 7699), 26 Reno cities, the lists `/cities/`, `/reno/cities/` and the 4 office lists (`tools/capture_office.py`), and the 141 office-site cities we serve at `/cities/<slug>/`, copied from `/<office>/cities/<slug>/` with their links mapped to our pages (`officeLinks`, lib/localSites.js). `lib/content.js` draws them from the copy; `CityTemplate.tsx` now draws only the ~11 city pages that are not on live (owner to decide), from a frozen reference (`content/overrides/_global/city-template-reference.html`). All match live (live-check), word counts and headings as live, all 626 links work, no Nevada licence. Live-check now ignores the Google rating 4.8/4.9 (one rating site-wide, lib/seo.js `oneRating`). Left for F6 (site-wide CSS): project/model cards, FAQ, calculator height. 24 pages (mostly Reno blog posts) were linked only from the redesigned city pages; now as on live. **Next: F3b** converts the city pages into components (session city-components) |
| F4 | **Event pages** (`/events/*`, `/reno/events/*`): bring back the live layout with date, times, address and the "RSVP Now: Limited Spots Available!" block (`EventTemplate.tsx`, `tools/clean_event.py`) | 50 | **Done 2026-12-17** (session F). All 51 event pages (main, Reno, the lists, the Dec 18 Duplex open house) copied from live with `tools/recapture.py` and drawn from the copy (`lib/content.js` skips `EventTemplate` for them); all match live, word counts as live, links work. Added `/events/748-sqft-adu-open-house/` (`content/extra/`), published on live on Dec 15 after our capture. `EventTemplate`/`lib/data/events.ts` now draw no page: convert events to components like F3b, or remove them. **Note for the owner:** live is still getting new pages (events); copy each new one with `tools/recapture.py` (new extra pages: entry in `content/extra/pages.json` first) |
| F3b | **City pages as components** (session city-components): the 249 pages of `content/wp/recaptured.json` that F3 copied (`/cities/*`, `/reno/cities/*`, the lists `/cities/` and `/reno/cities/`) drawn by TSX components of the three live layouts (Elementor 29170, 7699, archive 29183) from typed data extracted from the copies, not from the copied HTML. Same sections, markup, text and photos as the copy; checked page by page against it | 249 | **Done 2026-12-17** (session city-components), commit d910a5a; files unlocked. Drawn by `components/sections/city-live/` (one component per section of the live layouts 29170, 7699, 29183) from `content/city-pages/` (layout defaults, page values, `projects.json`), loaded and checked by `lib/data/cityPages.ts`. After copying city pages from live again, run `python3 scripts/extract-city-pages.py`: it stops on any section structure the components do not draw. Same DOM as the copy on all 249 pages, no other page changed, heights equal to the copy at 375/1280 on 42 pages, SEO 0 critical, live-check no new drift. The copies in `content/wp/html/` stay: the extraction source, and still read for the hero preload and the description fallback |
| F5 | **Model pages** (`/models/*`): remove the sections added on December 16 (row 28, `lib/buyerPages.js`: "What … costs to build", "… next to the closest plans", "Questions about …") and bring back the live "similar models" row. **Interior packages** (`/packages/*`, both sites): the live layout, not the new finish lists | 15 + 8 | In progress (session F) |
| F6 | **The rest** in `qa/live-sections-known.json`: About Us blocks ("Building Together", stats), retirement, finance and other pages. Then the restyled-but-same-heading sections, starting with the FAQ (8d3d1c7). Also site-wide: project and model cards were restyled as photo cards with the title on the photo (5b416e2, `custom.css`); live has the title and icons under the photo

## Later: the CMS (do not start yet)

Turned on just before launch, when the design is approved. Still missing on `cms`: the 156 city pages that are not in the collection, the Reno design, the `/cities/` list and the sitemap. Then import everything once and test.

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
| ADU count is 250 everywhere (owner, 2026-12-13): `tools/fix_adu_count.py` runs in `build_all.sh` after the pages are rebuilt; `content/local/` keys updated to match. **Session B, please:** `lib/renoCities.js` still says `150+ ADUs built across California` / `150+ ADUs completed` and `content/extra/reno-services.json` keys still read `200+ backyard homes completed` (main pages now say 250+, so those keys no longer match). Both are your locked files, so I left them. Also: `tools/remove_sections.py` (About Us community section removed), no bold keywords inside paragraphs (CSS) | `tools/fix_adu_count.py`, `tools/remove_sections.py`, `public/wp/css/custom.css` | Done (Session B: done 2026-12-14) |
| Thank-you pages (owner, 2026-12-14): `/thank-you/` and `/finance-thank-you/` get a confirmation card with next steps and the team photo, same wording and buttons; those two and `/event-thank-you/` now use the current project cards and FAQ. Made by `tools/build_thankyou.py` (safe to re-run). Also hid the old WordPress Load More button on `/adu-projects/` (it showed next to ours) | `content/landing/single/*thank-you.html`, `tools/build_thankyou.py`, `public/wp/css/custom.css`, `public/wp/js/app.js` | Done |
| From the phone check (`docs/phone-check.md`), design fixes at 375px, requested by session B: the contact page email wraps inside ".com"; the `/blog/` hero badge sits under the header; filter tabs are cut off with no scroll hint; the `/cities/` checklist centres wrapped lines | `public/wp/css/custom.css`, `public/wp/js/app.js` | Open |
| Found by session B after the "Why IMKAT" redesign: at 1280px wide the licence number in the stats row breaks as "#109486 / 6" on every city page. Four columns are too narrow for it; a smaller number size, `white-space: nowrap`, or two columns up to about 1400px would fix it | `public/wp/css/custom.css` (`.imk-city-team__stats`) | Done in dc71b1d (stat values never wrap; columns drop to 3 or 2 when narrow) |
| Found by session B, 2026-12-14, after the Events redesign (fixed in `public/wp/css/site-extra.css`, nothing to do unless you rework the page): the label and intro on `/events/` are `::before`/`::after` of an Elementor box, which Elementor stretches over the title; and the event photos had a blank gap below. `site-extra.css` loads after `custom.css`, and `site-extra.js` before `app.js`: if a change of yours seems ignored, look there. The main menu labels wrapped to two lines at 1280px: fixed in `site-extra.css` from 1200px up | `public/wp/css/custom.css` | Done |
| Found by session B, form test of 2026-12-12 (every form sent to a local test receiver; all others pass): (1) the "An error occurred. Please call (916) 347-5679" message uses a number that appears nowhere else on the old or new site; the main number is (916) 702-7802. (2) The career form sends JSON, so the required resume file is lost and only `{}` arrives | `public/wp/js/app.js` (`initForms`); (2) also needs `app/api/lead/route.js` to accept a file | Open. Worked around by session B on 2026-12-14 in `public/wp/js/site-extra.js` |
| Restored by session B on 2026-12-12: the text of `/what-is-a-casita/` (`tools/clean_calc.py` had cleared the whole article, because the old calculator sat inside it), the description of `/events/adu-webinar/` (main and Reno), and the loan form behind "Get Pre-Approved Today" on `/adu-finance/` (it opened the estimate form). Still needed: stop `clean_calc.py` from clearing an article, and refresh the CMS imports, where the casita post has no sections and the webinar no intro | `tools/clean_calc.py`, `content/cms/import-main.json` (cms branch), `content/cms/import-events-*.json` | Open |

Note: `tools/extract_cities.py` must read the ORIGINAL captured city pages (it refuses redesigned ones). `tools/build_cities.py` runs last in `tools/build_all.sh`.

## Done

Merged into `main` by session B on 2026-12-12. These files are unlocked, but please keep the behaviour:

- `public/wp/js/site-extra.js` (2026-12-14): past events disappear by themselves, the home page ticket shows the next one, brochure requests open `/brochure-thank-you/`, job applications send their file. Event dates must stay readable, like "December 18, 2026"
- Own titles, descriptions and a standard share picture: `OWN_META` and `SHARE_IMAGE` in `lib/content.js`. Names for logo and photo links: `nameLinks()` in `lib/seo.js`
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
