# The CMS (`cms/`): where it stands and how to continue

Started 2026-12-17 (board row CMS1, "Session CMS" in `HANDOFF.md`). Owner's decisions: **Payload + Postgres**, and
**Publish writes into the site's content JSON files on GitHub** (the site keeps reading files, stays static, and every
build check still runs). The CMS is its own Next.js app in `cms/` with its own `package.json`; the public site's code
and its Next.js version are not touched. The old `cms` branch (MongoDB, rendering on captured HTML) is not used.

## What works (tested locally)

- `cms/` app: Payload 3.97, Next 16.5.3, React 19.2.9, `@payloadcms/db-postgres`. Admin at `/admin`, `/` redirects there.
- Users with roles (`src/access/roles.ts`): admin (users too), editor (edit and publish), author (drafts only; a publish
  by an author is refused with 403). The first user created becomes admin.
- **City pages** collection (`src/collections/CityPages.ts`, db name `city`): the 249 pages of `content/city-pages/pages/`.
  Fields are generated from the live layouts (`src/cityPages/fields.ts` from `src/cityPages/schema.json`, which
  `scripts/sync-schema.mjs` copies from `content/city-pages/layouts/`): one tab per section, one field per widget.
  Texts, headings, buttons, photos (src/alt), icon lists, counters, icon boxes and the FAQ accordion have real fields;
  the rest (project cards, calculator, city directory, models) are JSON fields.
- `src/cityPages/convert.ts`: file to fields and back. Unchanged widgets are written exactly as they were; changed widgets
  keep what the CMS does not show (icons, srcset, Elementor ids) and the key order; a widget that came from the layout
  defaults becomes the page's own only when edited; the FAQ's Google data (`schema`) is rewritten from the questions.
- Publish (`beforeChange` hook): writes the page file through `src/cityPages/store.ts`. Without `GITHUB_TOKEN` it writes
  to the local repo (not committed); with it, one commit per publish through the GitHub contents API. Each file carries
  its git blob id: a publish on a file changed since import is refused (409) and says to re-import.
- Checks run and passing: `npm run roundtrip` (no database: all 249 files written back byte for byte, also with
  database-style sorted keys and nulls; edits change only the edited widget), `npx payload run scripts/check-db.ts`
  (after import: all 249 read back from Postgres write their files unchanged), and in the browser: edit the Alameda h1 and
  Publish changed exactly that one line of `content/city-pages/pages/cities-alameda-adu-builder.json` (reverted after).
- `src/migrations/20261217_101033_initial.ts`: first migration, created from the schema above (not yet run on a server).

## Run it locally

```bash
cd cms && npm install
cp .env.example .env      # set DATABASE_URL (any local Postgres) and PAYLOAD_SECRET
npm run dev               # http://localhost:3100/admin, create the first user
npm run import            # loads the 249 city pages (again later: refreshes pages whose file changed)
npm run roundtrip         # the file round trip check
```

## Next steps, in order

1. `npm run build` in `cms/` has not been run yet: run it, fix what fails (`next.config.mjs` has `agentRules: false`
   and `experimental.agentUpgrade: false` to stop Next writing an `AGENTS.md`; drop them if Next rejects them).
   `npm run typecheck` passes.
2. Deploy: a second Vercel project with Root Directory `cms`, a Postgres database (Neon or Supabase), env vars from
   `.env.example` (`DATABASE_URL`, `PAYLOAD_SECRET`, `GITHUB_TOKEN` fine-grained with Contents read/write on this repo,
   `GITHUB_REPO`, `GITHUB_BRANCH=main`, `SITE_URL`). Run migrations on deploy (e.g. build = `payload migrate && ...`).
   The import must read from GitHub there (it does when `GITHUB_TOKEN` is set). These need the owner's accounts.
3. Media: an upload collection (S3 or Vercel Blob) so photos can be chosen instead of typed as addresses.
4. Next content types, the same way (a collection generated from the typed data, convert + round trip check, publish to
   the file): projects, events, models, posts, office settings (`content/settings/sites.json`). Do not take files that
   a LOCKED task on the board is changing (F6 was on project pages when this was written).
5. Editing a layout's shared defaults (one change for all pages of a layout) as a Payload global.
6. SEO role (titles, descriptions) once the SEO data has a file per page.

## Rules that still apply

- Rule 0 of `CLAUDE.md`: the site is a copy of the live site. The CMS edits text and photos; it adds no sections.
- When `src/cityPages/schema.json` changes (`node scripts/sync-schema.mjs` after a layout change), create a migration:
  `npx payload migrate:create <name>`. `npm run build` stops when the schema is out of date.
- If someone re-runs `scripts/extract-city-pages.py`, run `npm run import` so the CMS loads the new files.
