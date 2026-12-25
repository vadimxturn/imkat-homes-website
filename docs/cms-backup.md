# Copies of the CMS database, and error emails (CMS30, 2026-12-25)

Published content is also in GitHub. **Drafts, older versions and users are only in the database.** This page says how to
make a copy, how to check it, what to do after an accident, and which ways there are to do it every day.

**Nothing runs by itself yet.** The owner still has to choose where copies are kept, and who gets the error emails.

## Making a copy

Needed once: Postgres on the computer (`brew install postgresql@17`; `pg_dump` must be as new as the database or newer),
and in `cms/.env`:

| Setting | What |
|---|---|
| `DATABASE_URL` | The database to copy. For the online one: the Session pooler address (port 5432, see `docs/cms.md`) |
| `BACKUP_DIR` | Full path of a folder that exists. Not in a git repository, and not in a folder that others can open |
| `BACKUP_PASSWORD` | At least 16 characters (`openssl rand -base64 24`). **Keep it in a password manager too: without it no copy can be opened** |

In `cms/`:

```bash
npm run backup
```

It writes `imkat-cms-<date>.backup`: everything of the CMS (all tables in `public`: entries, drafts, versions, users),
encrypted with AES-256-GCM. People can go on working in the CMS meanwhile. Afterwards put the local `DATABASE_URL` back.

Not in the copy: the photos themselves (they are in Vercel Blob), the settings in Vercel, and Supabase's own parts
(its logins, storage and extensions; the CMS does not use them).

## Checking a copy

With the **local** `DATABASE_URL` in `cms/.env`:

```bash
npm run backup:check -- /path/to/imkat-cms-2026-12-25T10-00-00Z.backup
```

It restores the copy into a new database on this computer, compares the number of rows of every table with the numbers
counted when the copy was made, and removes that database. It refuses to run against a database that is not local.

| Message | What it means |
|---|---|
| Wrong password | `BACKUP_PASSWORD` is not the one the copy was made with |
| The copy is damaged | The file changed or was cut off. Nothing was restored. Use another copy |
| `pg_dump` was not found, or is an older version | Install the Postgres version the message names |
| `BACKUP_DIR` is inside a git repository | Choose another folder; this repository is public |

## After an accident

**One entry is wrong or gone:** first look at the entry's Versions in the CMS. Otherwise restore a copy on this computer
(`createdb imkat_old`, `DATABASE_URL=postgres://localhost:5432/imkat_old`, the command below, `npm run dev`), and take the
text over by hand.

**The whole database is lost or broken:**

1. Do not delete the old Supabase project: its own copies go with it.
2. Make a new, empty Supabase project, with the same Postgres version or a newer one.
3. Turn its Data API off (Integrations > Data API): the CMS does not use it, and it can give others access to the tables.
4. Put its Session pooler address in `cms/.env` as `DATABASE_URL`, and run in `cms/`:

   ```bash
   npm run backup:restore -- /path/to/imkat-cms-2026-12-25T10-00-00Z.backup
   ```

   It restores all or nothing, only into an empty database, and compares the rows.
5. In Vercel, put the new address in `DATABASE_URL` of the CMS project (all environments) and deploy again. The deploy runs
   the migrations that are newer than the copy. Leave `PAYLOAD_SECRET` as it is. Users keep their passwords.
6. What was published after the copy is in GitHub: `git pull`, then `npm run import:all`. An entry with an unpublished draft
   is left alone and listed. Drafts and users newer than the copy are lost.
7. Log in, open a few entries, then put the local address back in `cms/.env`.

## A copy every day: the choices

Prices from the official pages (links below), read on **2026-12-25**, in US dollars, without tax. The test database (all
content, few versions) gives a copy of 4.7 MB; the online one was not measured.

| | What it needs | Kept | Price |
|---|---|---|---|
| **1. Supabase's own daily backups** | The Pro plan. Nothing to build | 7 days (Team plan, from $599 a month: 14) | From $25 a month. The Free plan has **no** backups, and pauses a project after a week without use |
| **2. Supabase point in time recovery** | Pro plan and this add-on; it replaces the daily backups | 7, 14 or 28 days, to about 2 minutes before the accident | About $100, $200 or $400 a month, on top of the plan |
| **3. Scheduled job with `npm run backup`, into a private Cloudflare R2 bucket** | A **private** GitHub repository for the job, a Cloudflare account, and the online address, password and bucket key as secrets there. To build: one workflow file with an upload step | As long as we set; a rule on the bucket deletes older ones (for example after 90 days) | Probably $0: 10 GB a month are free, then $0.015 per GB ($0.0185 for new accounts from January 1, 2027). GitHub Free includes $12 of run time a month; a run of 3 minutes a day is about $0.54 |
| **4. The same job, into a private Vercel Blob store** | A **second** Blob store, set to private: the photo store is public and must never hold a copy | We have to delete old ones ourselves, or set an end date for each file | Within the Vercel plan's credit, then by use; Vercel's example counts $0.023 per GB |
| **5. By hand** | Someone who runs `npm run backup` every week, and a disk or private folder | As long as wanted | $0 |

Good to know:

- **Choice 1** restores into the same project with a few clicks, and the CMS is offline meanwhile. The copies are in the same
  account: **deleting the project deletes them too**. Newer projects cannot download them.
- **Choices 3 and 4** survive the loss of the Supabase account. A scheduled GitHub job can start late, and at busy times one can
  be left out. In a public repository it also stops after 60 days without activity, and what a run stores there can be
  seen by others: never use this repository for it.
- A **Vercel cron job** alone does not work: `pg_dump` is not installed where Vercel runs functions.
- Whatever is chosen: run `npm run backup:check` on a copy once a month. A copy nobody has restored is not a proven copy.

**Suggestion: 1 and 3 together.** Supabase Pro for the quick way back (and no pausing), the scheduled job for a copy outside
Supabase that is kept 90 days. If only one: choice 1. Until the owner decides: choice 5, once a week.

Sources: [Supabase prices](https://supabase.com/pricing), [Supabase backups](https://supabase.com/docs/guides/platform/backups),
[point in time recovery](https://supabase.com/docs/guides/platform/manage-your-usage/point-in-time-recovery),
[restoring a downloaded backup](https://supabase.com/docs/guides/platform/migrating-within-supabase/dashboard-restore),
[R2 prices](https://developers.cloudflare.com/r2/pricing/), [R2 delete rules](https://developers.cloudflare.com/r2/buckets/object-lifecycles/),
[Vercel Blob prices](https://vercel.com/docs/vercel-blob/usage-and-pricing), [private Blob stores](https://vercel.com/docs/vercel-blob/private-storage),
[GitHub Actions prices](https://docs.github.com/en/billing/concepts/product-billing/github-actions),
[scheduled workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule).

## Error emails

Code: `cms/src/alerts.ts`. An unexpected error (status 500 and above, or without a status) sends one email to `ALERT_EMAIL`:
when, which address and screen, the user's role, and the error text. Passwords, tokens, addresses of the database, what the
user typed, names and email addresses are taken out.

- **To switch it on:** in the CMS project in Vercel add `ALERT_EMAIL` (more than one: with commas between), next to
  `RESEND_API_KEY` and `EMAIL_FROM` (O20). Without all three nothing is sent.
- **The same error comes at most once an hour.** Vercel runs several copies of the CMS that do not know of each other, so now
  and then a second email comes.
- **Not reported:** normal refusals (400, 401, 403, 404, 409), a CMS that cannot start at all, an error while a screen is
  drawn on the server, and the website's forms (CMS37). Errors of the CMS itself are always in Vercel's log.

Tests of both parts: `cms/tests/backup-alerts.mjs`, run by `npm test`.
