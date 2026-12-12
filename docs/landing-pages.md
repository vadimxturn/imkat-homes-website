# Ad landing pages

Brief for task C7 on the board (`HANDOFF.md`). Branch `session-c/landing-pages`.

## Why

The live domain has 31 landing pages for Google and Meta ads. They are hidden from search, so the first capture missed them, and here every one is a 404.
When the domain moves, a click on an ad that points to one of them would land on an error page.

**Goal:** every page below works at its exact live address, with the live page's sections, copy, photos, phone number and a working lead form.

## Source material

Saved on 2026-12-12 in `.captures/landing/<name>.html`. Git ignores the folder: **never commit it**. The pages are public, so stylesheets can be downloaded from the
addresses in the capture. Do not write new marketing copy, numbers, offers or reviews.

**Keep the live design.** The owner recently asked for the original sections back on other pages, so do not redesign these.

## Pages

**Step 1, city pages, one shared template (14).** They are the same page with the city changed. Build the template with `stockton`, then do the rest from data:
`adu-sacramento`, `davis-meta`, `fairfield-meta`, `freemont-lp-v1`, `hayward-meta`, `marin-county-lp-v1`, `napa-meta`, `pleasanton-meta`, `san-jose-lpv12`, `santa-cruz`,
`south-san-fransisco-lp-v1`, `stockton`, `vacaville-lp-v1`, `vallejo-meta`. **Build `stockton` and `santa-cruz`, then stop for review** before the other twelve.
`adu-sacramento` differs most (two forms with extra fields): check it line by line.

**Step 2, general pages, one shared template (4):** `general-landing`, `bay-general-landing`, `walnut-creek-general-landing`, `san-jose-general-landing`.

**Step 3, single pages (8):** `investment-landing`, `seminar-landing-page`, `landing-new` (has a video), `google-ads-lp-bay-area`, `adu-sacramento-landing-page-2`,
`adu-builder-sacramento-google`, `bay-area-fb`, `solar-promo`.

**Step 4, thank-you pages (3):** `thank-you`, `finance-thank-you`, `event-thank-you`.

**Not built, redirect only:** `general-landing-old` to `general-landing`, `investment-landing-old` to `investment-landing`, and the `/reno/` copies of any page above to the same
page without `/reno`. List these in `content/landing/redirects.json` as `{ "source": ..., "destination": ... }`. Do not edit `redirects.mjs`; session B connects the list.

## How to build it

- Your files: `content/landing/` (templates, data, page HTML), `lib/landingPages.js`, `public/wp/landing/` (stylesheets and images not on S3), `docs/landing-pages-progress.md`.
- `lib/content.js`: only the import and adding your pages to `pages` and `pageHtml`. See how `buildLocalSites` is connected there.
- `tools/build_wp.py` shows how captured Elementor pages become page HTML and stylesheets. Read it, but do not edit or run it: it rewrites files other sessions own.
- Remove WordPress scripts, plugin scripts and tracking code from the markup. Report the tracking IDs, do not add them.
- Pages without a site header or footer on the live site stay without one here.
- No links or images may point to `imkatconstruction.com`. Images already on `imkat-media.s3.amazonaws.com` stay there.
- Do not touch `components/`, `public/wp/css/custom.css`, `public/wp/js/app.js`, `content/wp/`, `content/local/`, `lib/localSites.js`, `redirects.mjs`, `tools/` or the `cms` branch.
  If you need a change there, write it in the report.

## Details that matter

- **Addresses stay exactly as they are**, including the misspelled `freemont-lp-v1` and `south-san-fransisco-lp-v1`, because ads point to them.
  In titles and visible text spell the cities correctly: Fremont, South San Francisco.
- Keep `noindex` on every page. None of them may appear in `/sitemap.xml`.
- Some titles are internal labels ("Hayward - Meta", "Landing New"). Use the pattern of the good ones: "ADU Builder in Hayward, CA | IMKAT Homes".
- Several phone links are broken, for example `tel:916-20702-7802` and `tel:%20(916)%20702-7802`. The link must dial the number shown on the page.
- (415) 592-6960 and (916) 249-2831 appear on some pages. Keep them, and list which pages use them so the owner can confirm they still work.
- Offers, prices and seminar dates: keep, and list every one that may be out of date.

## Lead forms

- Every field on the live form must reach `/api/lead`, including the page address, `utm_*`, `gclid` and `fbclid` from the link. Check what `public/wp/js/app.js` sends today and report what is missing.
- After sending, the visitor goes where the live form sends them (read it from the capture). On failure they see an error with the phone number, never a success message.
- **Never send a form on the live site or on Vercel.** Test only on your own machine, with `LEAD_WEBHOOK_URL` set to a small local server that prints what it receives.

## Done means

- `npm run build` passes with no new warnings.
- Every page returns 200 on `npm run start`, has one `<h1>`, the right title, phone and city, and no other city's name by mistake.
- Side by side with the live page at 375px and 1280px: same sections in the same order, no sideways scroll, no broken images. Put the screenshots outside the repo and say in the report that you looked.
- Pages that existed before are unchanged.
- Commit after every few pages. In `docs/landing-pages-progress.md`, add a row per page: address, checks done, form fields, where the form goes, phone, offers, open questions.
