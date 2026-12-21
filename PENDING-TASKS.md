# IMKAT: tasks not done yet

Only unfinished work. Updated 2026-12-21. When a task is finished, delete its row here and move it to "Done" in
`HANDOFF.md`. Before you start a task that has no owner, put your name in the "Who" column and push.

**Who is who**
- **Claude 1**: session "Imkat pending work list" (made this list)
- **Claude 2**: session "HTML code progress" (branch `claude/convert-pages`)
- **Owner**: Harshik or the client (Vadim). A Claude session cannot finish these alone.

## 1. In progress

| # | Task | Who | Notes |
|---|------|-----|-------|
| P1 | F5c: the last 28 pages as components (open-event x5, `/events/`, FAQ x3, `/reno/adu-finance/`, `/imkhome/`, blog x2, adu-builder-bay-area, reno/city, reno/what-is-a-casita, 12 ad landing pages) | Claude 2 | `python3 scripts/live-pages.py generate` gives the reason for each page |
| P2 | Featured projects first in the project grids (`tools/feature_projects.py`) | Session A (cloud) | Started before Dec 16, no news since |

## 2. CMS work

| # | Task | Who | Notes |
|---|------|-----|-------|
| C1 | The CMS City pages editor no longer reaches the client's city pages (V4a). Connect it to his data (`content/cities/`, `content/extra/cities.json`, `content/extra/reno-cities.json`) | Claude 1 | The user chose this on 2026-12-19 |
| C2 | CMS event edits no longer reach the client's event pages (V4b): `lib/html/eventFields.mjs` reads only the live layout. Teach it his event markup | Claude 1 | After C1 |
| C3 | Refresh the CMS imports: the casita post has no sections, the webinar event has no intro | Claude 1 | Session A list, "Restored by session B" row |
| C4 | CMS user roles | Owner first | Build nothing until the client's list of roles arrives (`docs/rebuild-plan.md`, "User roles") |

## 3. Database work (online CMS database)

| # | Task | Who | Notes |
|---|------|-----|-------|
| D1 | After the CMS deploy: `npm run import:all -- projects` on the online database | Owner (needs the database login) | CMS3, `docs/cms.md` |
| D2 | Add the Dec 18 Duplex ADU Open House as an event in the CMS | Owner (needs the admin login) | Session A list |

## 4. Re-work and design changes

| # | Task | Who | Notes |
|---|------|-----|-------|
| R1 | 12 ad landing pages still differ from live (a hero heading missing): `/general-landing/`, `/bay-general-landing/`, `/walnut-creek-general-landing/`, `/adu-builder-sacramento-google/`, `/adu-sacramento-landing-page-2/`, `/bay-area-fb/`, `/google-ads-lp-bay-area/`, `/investment-landing/`, `/landing-new/`, `/seminar-landing-page/`, `/fairfield-meta/`, `/freemont-lp-v1/`, `/south-san-fransisco-lp-v1/` | Claude 2 | Part of P1. Listed in `qa/live-sections-known.json` |
| R2 | `/reno/project/` misses 3 live sections ("adu builders in your city", "ADU MODELS", "Popular ADU models…") | Claude 1 | Check against live first |
| R3 | Branch `fix/phone-375-design`: one CSS rule for the `/cities/` checklist at 375px, never merged | Claude 1 | `/cities/` is now the owner's design: check it is still needed |
| R4 | Phone fixes at 375px still open: contact page email breaks inside ".com", `/blog/` hero label under the header, filter tabs cut off | Claude 1 | `docs/phone-check.md`; check each one is still there |
| R5 | Error phone number (916) 347-5679 and the career form résumé, fixed at the source in `public/wp/js/app.js` | Not taken | Works today through `site-extra.js`; change both together |
| R6 | Project grids ask `/cms-feed/…` first and get a 404 in the console | Not taken | Harmless (falls back to `cards.json`); `app.js` `feedOk` |
| R7 | Stop `tools/clean_calc.py` from emptying an article that holds a calculator | Not taken | It emptied `/what-is-a-casita/` once |

## 5. Waiting for the owner or the client

| # | Question or material needed | Notes |
|---|-----------------------------|-------|
| O1 | Main flooring for interior Package 3 | HANDOFF row 11 |
| O2 | Photos for 41 city pages | C4 (list of names in HANDOFF) |
| O3 | Style pictures: L-1 Spanish, Modern, Farmhouse; B2 Classic; B3 Modern | Rows 45, E6 |
| O4 | Approve the 20 new Reno articles | C8 |
| O5 | Keep or drop the ~11 city pages and 151 `/cities/` addresses live does not have | F3, `docs/missing-pages.md` |
| O6 | `/garage-conversion/`: live sends it to the home page, we show a page | `docs/pages-vs-live.md` |
| O7 | `/detached-adu/`: our real detached page or live's home-addition page | Row 21 |
| O8 | SEO tags that differ from live on 434 pages: keep ours or go back to live | `docs/seo-vs-live.md` |
| O9 | One Google rating: some pages say 4.9, most say 4.8 | Row 36, V3 |
| O10 | `/reno/detached-adu/`: both "Ready to Build…" headings say "Attached ADU in Reno" | `docs/pages-vs-live.md` |
| O11 | Thank-you pages (`/thank-you/`, `/finance-thank-you/`, `/event-thank-you/`): keep session A's Dec 14 design or go back to live | `qa/live-sections-known.json` |
| O12 | ADU rules not confirmed in 5 places (state site was down) | `docs/city-details-check.md` |
