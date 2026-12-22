# IMKAT: tasks not done yet

Only unfinished work. Updated 2026-12-22. When a task is finished, delete its row here and move it to "Done" in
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
| | None open | | |

## 2. CMS work

| # | Task | Who | Notes |
|---|------|-----|-------|
| CMS10 | Blog: an editor for the about 195 posts that have none (only the 20 Reno articles do), and creating a new post | Open | Posts are still read from the captured files |
| CMS11 | Create a new project and a new event in the CMS (today only existing ones can be changed) | Session cms-create-new | In progress since 2026-12-22 |
| CMS12 | Editors for the 14 city ad landing pages, the 30 model pages, the package pages, reviews and the shared questions in `content/faq/` | Open | |
| CMS13 | Photo uploads online: connect a Vercel Blob store, if not done yet, to the CMS project (`BLOB_READ_WRITE_TOKEN`), then try choosing an uploaded photo in Website pages | Owner | `docs/cms.md`, Deployment |

CMS4 to CMS9 are done, see `HANDOFF.md`.

## 3. Database work (online CMS database)

| # | Task | Who | Notes |
|---|------|-----|-------|
| D3 | Import the changed texts into the online CMS database: the em dashes were removed (0194970) and the sentences that broke were fixed (2026-12-22) in the files, not in the database. Run `check:all` first to see what differs, then `import:all`. **Also loads the new Website pages (CMS9), which are empty online until then;** wait for the CMS deploy first, it adds their tables | Owner (needs the database login) | `docs/cms.md` |

## 4. Re-work and design changes

| # | Task | Who | Notes |
|---|------|-----|-------|
| | None open | | |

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
| O14 | 3 ad landing pages fix spelling that live has wrong: `/fairfield-meta/` ("Fairfield build" -> "Fairfield homeowners build"), `/freemont-lp-v1/` (Freemont -> Fremont), `/south-san-fransisco-lp-v1/` (Fransisco -> Francisco). Keep the fixes or go back to live? | Found by Claude 2 during R1, 2026-12-21; listed in `qa/live-sections-known.json` |
| O15 | "Our Journey So Far" on the About pages of Sacramento, San Jose and Walnut Creek: still the milestone pictures; the main and Bay Area pages have the new text timeline. Timeline on these three too? | Then remove `PICTURE_STORY` in `lib/localSites.js` and `content/local/about-story.html`, run `live-pages.py extract` |
| O16 | The estimate card on the Reno pages says "Licensed, bonded and insured", but IMKAT has only the California licence. Keep, or take "Licensed" off on Reno? | `components/ui/EstimateCta.tsx` |
| O17 | 5 pages no other page links to since the client designs came back: `/cities/travis-afb-adu-builder/`, `/project/duplex-adu/`, `/project/office-adu/`, `/project/studio-adu/`, `/project/u-st-adu/` (they work and are in the sitemap; projects still show with "Load more"). Add links, or fine? | Found during R9, 2026-12-22 |
