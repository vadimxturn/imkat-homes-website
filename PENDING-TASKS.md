# IMKAT: tasks not done yet

Only unfinished work. Updated 2026-12-25. When a task is finished, delete its row here and move it to "Done" in
`HANDOFF.md`. Before you start a task that has no owner, put your name in the "Who" column and push.

**Start here (updated 2026-12-25)**
- Done 2026-12-25: all CMS tasks given out, CMS14 to CMS44, are merged (`HANDOFF.md`). CMS17 and CMS18 wait for the owner's access.
- Done 2026-12-22: Z1 to Z3, all pages are drawn from data and the unused WordPress code is gone (`HANDOFF.md`, Done).
- Done 2026-12-22: M1 to M7, the site matches the live site again (`HANDOFF.md`, Done).
- Done from the December 22 to-do: all 215 blog posts are in the online CMS (D4).
- A Claude session can start only a task it was given in that list.
- D5 done by the owner on 2026-12-22. CMS13 (photo uploads) is wanted after all (owner, 2026-12-23): done as CMS39.
- The website's code part is finished; its launch (section 6) is with the client.

**Who is who**
- **Claude 1**: session "Imkat pending work list" (made this list)
- **Claude 2**: session "HTML code progress" (branch `claude/convert-pages`)
- **Claude 3**: session "Non-blocking pending tasks" (branch `claude/non-blocking-pending-tasks-9d24fc`)
- **Claude 4**: new session on `main`, from 2026-12-21 (took R3 and R4 from Claude 1, owner's choice)
- **Claude 5**: session cms12-editors, from 2026-12-22 (CMS12, L1, Z1 to Z3; owner's choice)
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
| | "Regional Office" dropdown on City pages (owner, 2026-12-23): choose the office of a city, stored in `content/city-regions.json` | Not given out yet | Unblocked: CMS14 to CMS44 are merged. Waits for the owner's answers: who may move a city; does its last address redirect to the new one (today it would give 404: `cityRedirects()` in `lib/regions.mjs` covers only the oldest address); may a city move between Reno and a California office |

CMS4 to CMS12 are done, see `HANDOFF.md`.

## 3. Database work (online CMS database)

| # | Task | Who | Notes |
|---|------|-----|-------|
| | None open | | |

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
| O20 | Reset emails: set `RESEND_API_KEY` and `EMAIL_FROM` (a sender verified in Resend) in the CMS project in Vercel, then deploy | CMS22 is merged. Until then the reset screen says success but no email is sent. After it, one real test |
| | | O4, O5 answered 2026-12-22: the 20 Reno articles and the 151 `/cities/` addresses **stay** |

## 6. Launch

| # | Task | Who | Notes |
|---|------|-----|-------|
| L1b | Set `LEAD_WEBHOOK_URL` in Vercel (production) to the address that receives the forms, if it is not set yet | Client | Not checked from here. Without it every form shows an error and no lead arrives (`app/api/lead/route.js`) |
| L2 | Set `NEXT_PUBLIC_SITE_URL=https://imkatconstruction.com` in Vercel (production) | Client | Not done: `/robots.txt` on the test site still blocks everything, on purpose. Do it on launch day, then deploy again |
| L3 | Point the domain to Vercel | Client | Not done: the domain still shows WordPress |
| L4 | Check `/robots.txt` and `/sitemap.xml` on the real domain, then send the sitemap to Google Search Console | Client, Claude can check the files | After L2 and L3 |
| L5 | Send one test of every form and confirm it arrives | Client, with Claude | After L3 |
| L6 | Check the old addresses again on the real domain | Claude | After L3 |

Keep the WordPress site running until L5 and L6 pass.

## 7. Later (not needed for launch)

| # | Task | Who | Notes |
|---|------|-----|-------|
