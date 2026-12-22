# IMKAT: tasks not done yet

Only unfinished work. Updated 2026-12-22. When a task is finished, delete its row here and move it to "Done" in
`HANDOFF.md`. Before you start a task that has no owner, put your name in the "Who" column and push.

**Start here (checked 2026-12-22 against the code, git and the test site)**
- In progress: Z3 (Claude 5, session cms12-editors).
- Done 2026-12-22: M1 to M7, the site matches the live site again (`HANDOFF.md`, Done).
- Done from the December 22 to-do: all 215 blog posts are in the online CMS (D4).
- **A Claude session can start now: nothing, Z3 is taken.** Put your name in "Who" and push first.
- Waiting for the owner: CMS13, D5, L2 to L6. Nothing waits for the client.

**Who is who**
- **Claude 1**: session "Imkat pending work list" (made this list)
- **Claude 2**: session "HTML code progress" (branch `claude/convert-pages`)
- **Claude 3**: session "Non-blocking pending tasks" (branch `claude/non-blocking-pending-tasks-9d24fc`)
- **Claude 4**: new session on `main`, from 2026-12-21 (took R3 and R4 from Claude 1, owner's choice)
- **Claude 5**: session cms12-editors, from 2026-12-22 (Z3; owner's choice)
- **Claude 6**: session match-live, from 2026-12-22 (M1 to M7; branch `claude/match-live`)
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
| D5 | After the CMS12 deploy: load the new screens on the online database. In `cms/`, with the online `DATABASE_URL`: `npm run import:all` (everything: M1 to M7 also changed titles, live pages, offices and the rating), then `npm run check:all` (must say 0 would change), then set the local address back | Owner | Open. Until then Models, Interior packages, City ad pages, Shared questions and Google reviews are empty in the CMS, and 37 Reno projects (their videos were missing) cannot be published; the website is not affected |

## 4. Match the live site (owner's decision, 2026-12-22)

**The owner's answer to the open questions (O1 to O17): "keep same as the live site". Do not send them to the client.**
M1 to M7 are done (2026-12-22).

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
| | None open | O4, O5 answered 2026-12-22: the 20 Reno articles and the 151 `/cities/` addresses **stay** |

## 6. Launch

| # | Task | Who | Notes |
|---|------|-----|-------|
| L2 | Set `NEXT_PUBLIC_SITE_URL=https://imkatconstruction.com` in Vercel (production) | Owner | Not done: `/robots.txt` on the test site still blocks everything, on purpose. Do it on launch day |
| L3 | Point the domain to Vercel | Owner | Not done: the domain still shows WordPress |
| L4 | Check `/robots.txt` and `/sitemap.xml` on the real domain, then send the sitemap to Google Search Console | Owner, Claude can check the files | After L2 and L3 |
| L5 | Send one test of every form and confirm it arrives | Owner, with Claude | After L3 |
| L6 | Check the old addresses again on the real domain | Claude | After L3 |

## 7. Later (not needed for launch)

| # | Task | Who | Notes |
|---|------|-----|-------|
| Z3 | Remove the leftover WordPress code and styles | Claude 5 (session cms12-editors), in progress since 2026-12-22 | Last, after Z2 |
