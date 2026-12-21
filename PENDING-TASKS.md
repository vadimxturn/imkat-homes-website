# IMKAT: tasks not done yet

Only unfinished work. Updated 2026-12-21. When a task is finished, delete its row here and move it to "Done" in
`HANDOFF.md`. Before you start a task that has no owner, put your name in the "Who" column and push.

**Who is who**
- **Claude 1**: session "Imkat pending work list" (made this list)
- **Claude 2**: session "HTML code progress" (branch `claude/convert-pages`)
- **Claude 3**: session "Non-blocking pending tasks" (branch `claude/non-blocking-pending-tasks-9d24fc`)
- **Claude 4**: new session on `main`, from 2026-12-21 (took R3 and R4 from Claude 1, owner's choice)
- **CMS-A**: the CMS session (CMS1 to CMS3); **CMS-B**: a second session for the CMS plan
- **Owner**: Harshik or the client (Vadim). A Claude session cannot finish these alone.

## 1. In progress

| # | Task | Who | Notes |
|---|------|-----|-------|
| P1 | F5c: the last 28 pages as components (open-event x5, `/events/`, FAQ x3, `/reno/adu-finance/`, `/imkhome/`, blog x2, adu-builder-bay-area, reno/city, reno/what-is-a-casita, 12 ad landing pages) | Claude 2 | `python3 scripts/live-pages.py generate` gives the reason for each page |
| P2 | Featured projects first in the project grids (`tools/feature_projects.py`) | Session A (cloud) | Started before Dec 16, no news since |

## 2. CMS work

| # | Task | Who | Notes |
|---|------|-----|-------|
| C2 | CMS event edits no longer reach the client's event pages (V4b): `lib/html/eventFields.mjs` reads only the live layout. Teach it his event markup | Claude 1 | Next |
| C3 | Refresh the CMS imports: the casita post has no sections, the webinar event has no intro | Claude 1 | Session A list, "Restored by session B" row |
| C4 | CMS roles, site-wise admin, franchises, simpler screens: CMS4 to CMS8 in `docs/cms-franchise-plan.md` (roles from the owner, 2026-12-21: super admin, franchise admin, SEO editor) | CMS-A and CMS-B | CMS4 done 2026-12-21. Next: CMS5 (CMS-B); CMS6 (CMS-A) after it; CMS7 (CMS-B) can start |

## 3. Database work (online CMS database)

| # | Task | Who | Notes |
|---|------|-----|-------|
| D1 | After the CMS deploy: `npm run import:all -- projects client-cities` on the online database (the deploy runs the new migration by itself) | Owner (needs the database login) | CMS3 and C1, `docs/cms.md` |
| D2 | Add the Dec 18 Duplex ADU Open House as an event in the CMS | Owner (needs the admin login) | Session A list |

## 4. Re-work and design changes

| # | Task | Who | Notes |
|---|------|-----|-------|
| R1 | 12 ad landing pages still differ from live (a hero heading missing): `/general-landing/`, `/bay-general-landing/`, `/walnut-creek-general-landing/`, `/adu-builder-sacramento-google/`, `/adu-sacramento-landing-page-2/`, `/bay-area-fb/`, `/google-ads-lp-bay-area/`, `/investment-landing/`, `/landing-new/`, `/seminar-landing-page/`, `/fairfield-meta/`, `/freemont-lp-v1/`, `/south-san-fransisco-lp-v1/` | Claude 2 | Part of P1. Listed in `qa/live-sections-known.json` |
| R2 | `/reno/project/` misses 3 live sections ("adu builders in your city", "ADU MODELS", "Popular ADU models…") | Claude 1 | Check against live first |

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
| O13 | `/cities/` at 375px: the first checklist line ("30+ years of combined experience") wraps to two centred lines next to a left icon. It is the client's design, so we left it. Fix it (one CSS rule, branch `fix/phone-375-design`) or keep it? | Was R3, checked by Claude 4 on 2026-12-21 |
