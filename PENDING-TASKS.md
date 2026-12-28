# IMKAT: tasks not done yet

Only unfinished work. Updated 2026-12-28. When a task is finished, delete its row here and move it to "Done" in
`HANDOFF.md`. Before you start a task that has no owner, put your name in the "Who" column and push.

**Start here (updated 2026-12-28)**
- Done 2026-12-28: CMS34, blog dates, categories and tags (`HANDOFF.md`).
- Done 2026-12-25: CMS14 to CMS46, CMS37, CMS38, the code of CMS30 and part 1 of CMS31 are merged (`HANDOFF.md`). All that is left is with
  the coordinator session on the owner's PC (owner, 2026-12-28; before: Personal Claude). CMS17 and CMS18 wait for the owner's access.
- Done 2026-12-22: Z1 to Z3, all pages are drawn from data and the unused WordPress code is gone (`HANDOFF.md`, Done).
- Done 2026-12-22: M1 to M7, the site matches the live site again (`HANDOFF.md`, Done).
- Done from the December 22 to-do: all 215 blog posts are in the online CMS (D4).
- A Claude session can start only a task it was given in that list.
- D5 done by the owner on 2026-12-22. CMS13 (photo uploads) is wanted after all (owner, 2026-12-23): done as CMS39.
- The website's code part is finished; its launch is with the client (steps: `docs/launch-check.md`).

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
| CMS28; CMS31 part 2 | Approved by the owner 2026-12-25, see `HANDOFF.md` | Sessions `cms28-preview-plan` and `cms31-menu-screens`, owner's PC | Both started 2026-12-28. CMS28 is only a plan until the owner's yes |
| CMS30, daily run | The code is merged and switched off | Coordinator, owner's PC | Waits for O24 |
| CMS17, CMS18, CMS22 | Checks on the online CMS | Coordinator, owner's PC | Wait for the owner's access; CMS22 for O20 |
| CMS35, CMS36 | Leads in the CMS; page builder | Coordinator, owner's PC | Wait for O22 and O23 |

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
| O20 | Reset emails: set `RESEND_API_KEY` and `EMAIL_FROM` (a sender verified in Resend) in the CMS project in Vercel, then deploy | CMS22 is merged; it is finished only after one real reset email arrives. Both values are set on the owner's computer (checked 2026-12-25); Vercel was not checked |
| O22 | CMS35, leads in the CMS: which service receives the leads today, who may see them in the CMS, and how long are they kept? | Not started until answered |
| O23 | CMS36, page builder: it breaks rule 0 (`CLAUDE.md`, fixed design). Does the client agree, and for which pages? A smaller choice: new pages made only from the sections the site already has | Not started until answered |
| O24 | CMS30: who receives the error emails, and where are the database copies kept (a private place, it holds user accounts)? | The code is merged; it is switched on after the answer. The choices and prices are in `docs/cms-backup.md` |
| O25 | In Vercel, website project > Firewall: a rate limit rule for the forms: path starts with `/api/lead`, method POST, 10 requests in 600 seconds per IP address, answer 429 | Goes with CMS37 |
| O26 | Blog dates: set `CRON_SECRET` (a random text of 16 or more characters) in the CMS project in Vercel, then deploy | CMS34 is merged. Until then the post form says that dates are switched off |
| O27 | Draft preview: log in to the online CMS, change a project, press “Save draft”, then “Preview draft”, and open the link after about three minutes | CMS28 is merged and set up (`docs/cms-preview.md`); only this real try is missing |
| O28 | The online CMS can run out of database connections (Supabase session pooler: 15; the CMS may take 10 per running copy). Seen 2026-12-28 after two deployments in a row: about nine minutes of errors | A smaller pool in `payload.config.ts` would prevent it. That file is locked by CMS31 part 2; do it after that merge |
| | | O4, O5 answered 2026-12-22: the 20 Reno articles and the 151 `/cities/` addresses **stay** |

## 6. Website forms

| # | Task | Who | Notes |
|---|------|-----|-------|
| L1b | Set `LEAD_WEBHOOK_URL` in Vercel (production) to the address that receives the forms, if it is not set yet | Client | **Low priority, not important at the current stage** (owner, 2026-12-25). Not checked from here. Without it every form shows an error and no lead arrives (`app/api/lead/route.js`) |

## 7. Later (not needed for launch)

| # | Task | Who | Notes |
|---|------|-----|-------|
