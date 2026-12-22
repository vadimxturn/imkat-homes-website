# IMKAT: tasks not done yet

Only unfinished work. Updated 2026-12-22. When a task is finished, delete its row here and move it to "Done" in
`HANDOFF.md`. Before you start a task that has no owner, put your name in the "Who" column and push.

**Start here (checked 2026-12-22 against the code, git and the test site)**
- In progress: Z1 (Claude 5, session cms12-editors). Nothing else.
- Done from the December 22 to-do: all 215 blog posts are in the online CMS (D4).
- **A Claude session can start now: nothing, Z1 is taken; Z2 and Z3 follow it.** Put your name in "Who" and push first.
- Waiting for the owner: CMS13, L2 to L6. Waiting for the client's answers: section 5.

**Who is who**
- **Claude 1**: session "Imkat pending work list" (made this list)
- **Claude 2**: session "HTML code progress" (branch `claude/convert-pages`)
- **Claude 3**: session "Non-blocking pending tasks" (branch `claude/non-blocking-pending-tasks-9d24fc`)
- **Claude 4**: new session on `main`, from 2026-12-21 (took R3 and R4 from Claude 1, owner's choice)
- **Claude 5**: session cms12-editors, from 2026-12-22 (Z1, then Z2, Z3; owner's choice)
- **CMS-A**: the CMS session (CMS1 to CMS3); **CMS-B**: a second session for the CMS plan
- **Owner**: Harshik or the client (Vadim). A Claude session cannot finish these alone.

## 1. In progress

| # | Task | Who | Notes |
|---|------|-----|-------|
| | None open | | |

## 2. CMS work

| # | Task | Who | Notes |
|---|------|-----|-------|
| CMS13 | Photo uploads online: connect a Vercel Blob store, if not done yet, to the CMS project (`BLOB_READ_WRITE_TOKEN`), then try choosing an uploaded photo in Website pages | Owner | `docs/cms.md`, Deployment |

CMS4 to CMS11 are done, see `HANDOFF.md`.

## 3. Database work (online CMS database)

| # | Task | Who | Notes |
|---|------|-----|-------|
| D5 | After the CMS12 deploy: load the new screens on the online database. In `cms/`, with the online `DATABASE_URL`: `npm run import:all -- landing-pages model-pages package-pages faq-sets google-reviews`, then `npm run check:all` (must say 0 would change), then set the local address back | Owner | Open. Until then Models, Interior packages, City ad pages, Shared questions and Google reviews are empty in the CMS; the website is not affected |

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
| O9 | One Google rating: some pages say 4.9, most say 4.8 | Row 36, V3. On the test site 2026-12-22, sitemap pages only: 4.9 is on 44 pages (the first ones listed are all Reno), 4.8 on 491 |
| O10 | `/reno/detached-adu/`: both "Ready to Build…" headings say "Attached ADU in Reno" | `docs/pages-vs-live.md` |
| O11 | Thank-you pages (`/thank-you/`, `/finance-thank-you/`, `/event-thank-you/`): keep session A's Dec 14 design or go back to live | `qa/live-sections-known.json` |
| O12 | ADU rules not confirmed in 5 places (state site was down) | `docs/city-details-check.md` |
| O13 | `/cities/` at 375px: the first checklist line ("30+ years of combined experience") wraps to two centred lines next to a left icon. It is the client's design, so we left it. Fix it (one CSS rule, branch `fix/phone-375-design`) or keep it? | Was R3, checked by Claude 4 on 2026-12-21 |
| O14 | 3 ad landing pages fix spelling that live has wrong: `/fairfield-meta/` ("Fairfield build" -> "Fairfield homeowners build"), `/freemont-lp-v1/` (Freemont -> Fremont), `/south-san-fransisco-lp-v1/` (Fransisco -> Francisco). Keep the fixes or go back to live? | Found by Claude 2 during R1, 2026-12-21; listed in `qa/live-sections-known.json` |
| O15 | "Our Journey So Far" on the About pages of Sacramento, San Jose and Walnut Creek: still the milestone pictures; the main and Bay Area pages have the new text timeline. Timeline on these three too? | Then remove `PICTURE_STORY` in `lib/localSites.js` and `content/local/about-story.html`, run `live-pages.py extract` |
| O16 | The estimate card on the Reno pages says "Licensed, bonded and insured", but IMKAT has only the California licence. Keep, or take "Licensed" off on Reno? | `components/ui/EstimateCta.tsx`. On the test site 2026-12-22: 27 Reno pages, `/reno/cities/` and Reno city pages. **Settle before launch** |
| O17 | 5 pages no other page links to since the client designs came back: `/cities/travis-afb-adu-builder/`, `/project/duplex-adu/`, `/project/office-adu/`, `/project/studio-adu/`, `/project/u-st-adu/` (they work and are in the sitemap; projects still show with "Load more"). Add links, or fine? | Found during R9, 2026-12-22 |
| O18 | Google descriptions: `/cities/sacramento-adu-builder/` has none (live neither), and 28 are used on two pages, mostly a page and its Reno copy; `/reno/terms-and-conditions/` has the text of the privacy policy. Write own ones, or keep as on live | L1, `docs/launch-check.md` |
| O19 | `/reno/engineering/`, `/reno/permits/`, `/reno/pre-construction/` and `/reno/faq/` say plans are "stamped by a Nevada-licensed engineer" (or design professional). That is about the engineer, not IMKAT. Confirm that you work with one | L1; belongs with O16 |

## 6. Launch

| # | Task | Who | Notes |
|---|------|-----|-------|
| L2 | Set `NEXT_PUBLIC_SITE_URL=https://imkatconstruction.com` in Vercel (production) | Owner | Not done: `/robots.txt` on the test site still blocks everything, on purpose. Do it on launch day |
| L3 | Point the domain to Vercel | Owner | Not done: the domain still shows WordPress. After O16 is settled |
| L4 | Check `/robots.txt` and `/sitemap.xml` on the real domain, then send the sitemap to Google Search Console | Owner, Claude can check the files | After L2 and L3 |
| L5 | Send one test of every form and confirm it arrives | Owner, with Claude | After L3 |
| L6 | Check the old addresses again on the real domain | Claude | After L3 |

## 7. Later (not needed for launch)

| # | Task | Who | Notes |
|---|------|-----|-------|
| Z1 | Convert the remaining HTML pages to components: 50 event pages in the client's design, and some one-off pages | Claude 5 (session cms12-editors), in progress since 2026-12-22 | The design must stay exactly as it is (`content/client-design.json`). The live-layout `EventTemplate` does not fit them: `lib/content.js` skips it for these pages |
| Z2 | Move project, model and blog content out of `content/wp/html/`, then delete those files | Open (Claude) | After Z1. Started: values edited in the CMS are in `content/project-pages/` and `content/blog-posts/`, but `lib/data/projects.ts`, `models.ts` and `posts.ts` still read the HTML |
| Z3 | Remove the leftover WordPress code and styles | Open (Claude) | Last, after Z2 |
