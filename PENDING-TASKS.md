# IMKAT: tasks not done yet

Only unfinished work. Updated 2026-12-22. When a task is finished, delete its row here and move it to "Done" in
`HANDOFF.md`. Before you start a task that has no owner, put your name in the "Who" column and push.

**Start here (checked 2026-12-22 against the code, git and the test site)**
- In progress: Z1 (Claude 5, session cms12-editors). Nothing else.
- Done from the December 22 to-do: all 215 blog posts are in the online CMS (D4).
- **A Claude session can start now: M1 to M7 (section 4), needed before launch.** Z1 is taken; Z2 and Z3 follow it. Put your name in "Who" and push first.
- Waiting for the owner: CMS13, D5, L2 to L6 and section 5. Nothing waits for the client.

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

## 4. Match the live site (owner's decision, 2026-12-22)

**The owner's answer to the open questions (O1 to O17): "keep same as the live site". Do not send them to the client.**
Live was checked on 2026-12-22. Open the live page again before each change. Finish M1 to M7 before launch.

| # | Task | Who | Notes |
|---|------|-----|-------|
| M1 (O9) | Google rating **4.9** everywhere, also in the search data | Open (Claude) | Live says 4.9 on the pages checked, and 4.8 on none. We say 4.8 on most. `content/reviews.json` has 4.8, `content/settings/sites.json` has 4.9, and about 290 content and code files contain "4.8" (not all of them are the rating). Only the number changes, also on the client's pages |
| M2 (O6) | `/garage-conversion/` redirects to `/`, as on live | Open (Claude) | Page: `app/(site)/garage-conversion/`. Take it out of the sitemap and check the links that lead to it |
| M3 (O7) | `/detached-adu/`: live's page back | Open (Claude) | Ours comes from `content/extra/main-copy.json`. Not in `content/client-design.json`. Check the office versions against their own live page |
| M4 (O10) | `/reno/detached-adu/`: of the two "Ready to Build Your…" headings, one says "Attached" and one "Detached", in live's order | Open (Claude) | Ours says "Attached" twice (`lib/renoCopy.js:11` changes both). Live says "in Sacramento" there; keep "in Reno" |
| M5 (O11) | `/thank-you/`, `/finance-thank-you/`, `/event-thank-you/`: live's design back | Open (Claude) | Not in `content/client-design.json`. The forms must still lead there |
| M6 (O14) | `/fairfield-meta/`, `/freemont-lp-v1/`, `/south-san-fransisco-lp-v1/`: live's text back, with its spelling | Open (Claude) | Then update `qa/live-sections-known.json` for the three |
| M7 (O8, O18) | SEO tags as on live (434 pages, `docs/seo-vs-live.md`) | Open (Claude) | Title, description, share title and picture, structured data. Where live has no value, ours stays. Compare again first, the list is from 2026-12-17. Then record `qa/seo-baseline.json` again. After M1 to M6 |

Decided, nothing to do:
- O1: live shows the same Package 3 flooring text as we do. O2: no new city photos.
- O3: no new model pictures. The style buttons that showed another plan stay off (bug fix of 2026-12-16).
- O12: the ADU rules text stays. O17: no new links.
- O13, O15: `/cities/` and the About timelines stay: the client's design, or the owner's request of December 18.
- O16, O19: live's Reno pages also say "Licensed, bonded & insured" and "stamped by a Nevada-licensed engineer", so both
  stay. Still never write that IMKAT is licensed in Nevada.

## 5. Waiting for the owner

| # | Question | Notes |
|---|----------|-------|
| O4, O5 | Take off what live does not have? The 20 new Reno articles, and the 151 `/cities/` addresses | **Remove nothing until the owner says so.** 140 of the 151 are on the client's design list (`content/client-design.json`). Many exist on live at an office address (`/bay-area/cities/albany-adu-builder/`), which we redirect to `/cities/…` |

## 6. Launch

| # | Task | Who | Notes |
|---|------|-----|-------|
| L2 | Set `NEXT_PUBLIC_SITE_URL=https://imkatconstruction.com` in Vercel (production) | Owner | Not done: `/robots.txt` on the test site still blocks everything, on purpose. Do it on launch day |
| L3 | Point the domain to Vercel | Owner | Not done: the domain still shows WordPress. After M1 to M7 |
| L4 | Check `/robots.txt` and `/sitemap.xml` on the real domain, then send the sitemap to Google Search Console | Owner, Claude can check the files | After L2 and L3 |
| L5 | Send one test of every form and confirm it arrives | Owner, with Claude | After L3 |
| L6 | Check the old addresses again on the real domain | Claude | After L3 |

## 7. Later (not needed for launch)

| # | Task | Who | Notes |
|---|------|-----|-------|
| Z1 | Convert the remaining HTML pages to components: 50 event pages in the client's design, and some one-off pages | Claude 5 (session cms12-editors), in progress since 2026-12-22 | The design must stay exactly as it is (`content/client-design.json`). The live-layout `EventTemplate` does not fit them: `lib/content.js` skips it for these pages |
| Z2 | Move project, model and blog content out of `content/wp/html/`, then delete those files | Open (Claude) | After Z1. Started: values edited in the CMS are in `content/project-pages/` and `content/blog-posts/`, but `lib/data/projects.ts`, `models.ts` and `posts.ts` still read the HTML |
| Z3 | Remove the leftover WordPress code and styles | Open (Claude) | Last, after Z2 |
