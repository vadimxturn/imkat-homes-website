# The CMS (`cms/`): where it stands and how to continue

Started 2026-12-17 (board row CMS1, "Session CMS" in `HANDOFF.md`). Owner's decisions: **Payload + Postgres**, and
**Publish writes into the site's content JSON files on GitHub** (the site keeps reading files, stays static, and every
build check still runs). The CMS is its own Next.js app in `cms/` with its own `package.json`; the public site's code
and its Next.js version are not touched. The old `cms` branch (MongoDB, rendering on captured HTML) is not used.

## What works (tested locally)

- `cms/` app: Payload 3.97, Next 16.5.3, React 19.2.9, `@payloadcms/db-postgres`. Admin at `/admin`, `/` redirects there.
- Users with roles (`src/access/roles.ts`): admin (users too), editor (edit and publish), author (drafts only; a publish
  by an author is refused with 403). The first user created becomes admin.
- Publish (`beforeChange` hook of each collection): writes the entry's file through `src/cityPages/store.ts`. Without
  `GITHUB_TOKEN` it writes to the local repo (not committed); with it, one commit per publish through the GitHub contents
  API. Each file carries its git blob id, so a publish does not overwrite a newer file.
- The first screens, "City pages (live copy, not shown)" and "City layouts", edited `content/city-pages/`. Nothing of theirs
  reached the website, so they are gone since CMS33 (2026-12-25), with their scripts and tables (migration
  `20261225_065953_cms33_old_city_screens`). The website still reads `content/city-pages/`; the CMS does not.
- `src/migrations/20261217_101033_initial.ts`: first migration, created from the schema above (not yet run on a server).

## City pages (client design), added 2026-12-21

Since December 19 the site shows the client's design on all 258 city pages (V4a in `HANDOFF.md`), drawn from
`content/cities/cities.json` (91 main), `content/extra/cities.json` (141 office-site cities) and
`content/extra/reno-cities.json` (26 Reno). The **City pages** collection
(`src/collections/ClientCityPages.ts`, `src/contentTypes/clientCities.ts`) edits those entries: texts, headings, the hero
photo (address or upload), the ADU options, stats row, hero check marks and nearby cities. A field shows only when the
city's file has it. Publish writes the city's entry back into its file; every other entry and key stays byte for byte,
a value changed on the site since import is kept or the publish is refused, authors only save drafts. Search title and
description of main-site cities stay in **SEO Pages** (`content/wp/pages.json`).

- Load: `npm run import:all -- client-cities` (after the deploy has run migration `20261221_060445_client_city_pages`).
- Checks: `npm run roundtrip:all` (258 cities written back unchanged, an edit changes one line) and
  `npm run check:all` (all 258 read back from the database unchanged).
- Tested locally on 2026-12-21: published edits on a main, an office and a Reno city changed only the edited lines and
  showed on the pages; an author's publish was refused (403).

## Run it locally

```bash
cd cms && npm install
cp .env.example .env      # set DATABASE_URL (any local Postgres) and PAYLOAD_SECRET
npm run dev               # http://localhost:3100/admin, create the first user
npm run import:all        # loads the content files (again later: refreshes the entries)
npm run roundtrip:all     # the file round trip check
```

## Next steps, in order

1. ~~`npm run build` in `cms/`~~ — **Done:** typecheck, build (`next build --webpack`), migrations, import and Publish pass locally.
2. **Deploy (owner action required — see Deployment section below):** set up the second Vercel project (`Root Directory: cms`), Postgres database, and env vars.
3. ~~Media: an upload collection (S3 or Vercel Blob)~~ — **Done:** `Media` collection (`src/collections/Media.ts`) with optional Vercel Blob (`BLOB_READ_WRITE_TOKEN`) and S3 (`S3_BUCKET`) storage in `payload.config.ts` (falls back to local `cms/media/` in dev).
4. ~~Next content types~~ — **Done:** added `Projects` (`content/cms/import-projects-{main,reno}.json`, `110`), `Events` (`content/cms/import-events-{main,reno}.json`, `49`), `Models` (`content/extra/model-styles.json`, `3`), `Posts` (`content/extra/reno-posts.json` + `.html`, `20`), and `SiteSettings` global (`content/settings/sites.json`). Verified with `npm run roundtrip:all` (byte-for-byte unchanged), `npm run import:all`, `npx payload run scripts/check-all.ts`, and `20261217_110634_add_content_types` migration.
5. ~~Editing a layout's shared defaults as a Payload global.~~ — Built as City layouts, removed in CMS33 (2026-12-25): the website did not show it.
6. ~~SEO role (titles, descriptions) once the SEO data has a file per page.~~ — **Done:** added `seo` role (`src/access/roles.ts`) and `SeoPages` collection (`src/collections/SeoPages.ts`, `src/contentTypes/seoPages.ts` for all `587` pages in `content/wp/pages*.json`, plus `Posts` SEO fields), verified in `roundtrip:all` & `check-all.ts`, migration `20261218_072249_add_seo_pages.ts`.

## Deployment (Vercel + Postgres)

Owner checklist to deploy `cms/` (do not run or commit secrets):

1. **Postgres database:** create a managed Postgres instance (e.g., Neon or Supabase) and copy the connection string (`DATABASE_URL`).
   **Supabase: use the Session pooler address, not the direct one.** The direct address `db.<project>.supabase.co` is
   IPv6 only and Vercel cannot reach it (`connect ENETUNREACH 2a05:…` in the build). In Supabase: the project >
   **Connect** > **Session pooler**: `postgresql://postgres.<project>:<password>@aws-<n>-<region>.pooler.supabase.com:5432/postgres`.
   `npm run migrate` checks this first (`scripts/check-db-url.mjs`) and says so.
2. **GitHub token:** create a fine-grained Personal Access Token with **Contents: Read and write** on `vadimxturn/imkat-homes-website` (`GITHUB_TOKEN`).
3. **Vercel project:** create a **second Vercel project** linked to `vadimxturn/imkat-homes-website` with:
   - **Root Directory:** `cms` (framework, install and build commands come from `cms/vercel.json`; without
     `"framework": "nextjs"` Vercel treats it as a static site and fails with "No Output Directory named public")
   - **Git:** the CMS project is on Harshik's Vercel (Pro), connected to `harry-turnxmedia/imkat-homes-website`, which
     cannot connect the client's repo. That repo keeps a branch **`upstream`** equal to this repo's `main`: its workflow
     `.github/workflows/sync-upstream.yml` copies it every 10 minutes (no force-push) and then calls the CMS project's
     Deploy Hook (secret `VERCEL_DEPLOY_HOOK`). In Vercel: Settings > Environments > Production > Branch Tracking =
     `upstream`; Settings > Git > Deploy Hooks: a hook for `upstream`, saved as that secret.
   - **Build Command:** `npm run migrate && npm run build` (runs `payload migrate` against `DATABASE_URL` before `next build --webpack`)
   - **Install Command:** `npm install`
4. **Environment variables** (from `cms/.env.example` — select **All Environments: Production, Preview, and Development** in Vercel so `npm run migrate && npm run build` can read them during builds):
   - `DATABASE_URL` — Postgres connection string
   - `PAYLOAD_SECRET` — random 32+ char hex secret (`openssl rand -hex 32`)
   - `GITHUB_TOKEN` — a **classic** token (scope `repo`) of an account with write access to `vadimxturn/imkat-homes-website`
     (a collaborator works). Fine-grained tokens cannot reach a repo owned by another personal account.
   - `GITHUB_REPO` — `vadimxturn/imkat-homes-website` (where the site deploys from; never the `harry-turnxmedia` copy)
   - `GITHUB_BRANCH` — `main`
   - `SITE_URL` — `https://imkatconstruction.com`
   - `BLOB_READ_WRITE_TOKEN` — from a Vercel Blob store connected to this project (Storage tab): photo uploads; without it
     uploads are lost on Vercel
   - `RESEND_API_KEY` — Resend API key for password reset emails
   - `EMAIL_FROM` — verified Resend sender address (e.g. `name@domain` or `IMKAT CMS <name@domain>`); without both
     `RESEND_API_KEY` and `EMAIL_FROM`, the CMS still starts and logs that emails are off
   - `CMS_URL` — optional address override for password reset links; `Users.ts` (`auth.forgotPassword.generateEmailHTML`)
     resolves `CMS_URL`, then `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL` (or `http://localhost:<port>` locally)
     without setting Payload's global `serverURL`, so upload addresses and preview logins behave as before
   - `CRON_SECRET` — random text of 16 or more characters: publishes blog posts on their date ("Blog tools"); without it that is off
5. **First login & initial import:** after deploy, open `https://<cms-domain>/admin` to create the first admin user, then run `npm run import:all` once against the production `DATABASE_URL` to load the content files.

## Review notes (session CMS, 2026-12-17)

- Projects and Events used to publish to files the site does not read; fixed on 2026-12-18 (Events) and 2026-12-19 (Projects), see below.
- `GITHUB_REPO` must name the repository the site's Vercel project builds from (the build log clones
  `harry-turnxmedia/imkat-homes-website`); check it is the same as the one written here.
- `engines.node` is pinned to `22.x` (Vercel was building with Node 26).

## SEO Pages: what reaches the site (2026-12-18)

- The site shows the title and description of `content/wp/pages*.json`, the files SEO Pages edits. The overrides in code
  (`OWN_META`, `buyerMeta`) were moved into those files. Titles and descriptions follow the live site
  (owner, 2026-12-22). Some model descriptions still name a typical cost from the calculator: edit them when prices change.
- A description that is empty or under 50 characters is not used: the site writes one from the page's text.
- One record does not reach its page: `/reno/project/` (shows the record of `/reno/adu-projects/`). The office sites, landing pages and new Reno articles
  are not in SEO Pages; the Reno articles are edited under Blog posts.
- **After this change, run `npm run import:all` against the CMS database before anyone edits SEO Pages.** A record
  imported earlier still has the old title, and publishing it would put that title on the site.

## Importing into the online database (2026-12-18)

- `npm run import:all` did nothing before 2026-12-18: the script never called its own import (nor did `check-all.ts`).
  Everything has therefore to be imported again, also online.
- From this computer: set `DATABASE_URL` in `cms/.env` to the online address (Session pooler), run `npm run import:all`,
  check with `npm run check:all` (0 would change), and set the local address back. The log names the database host it writes to.
- An entry with an unpublished draft is left alone and listed; `npm run import:all -- force` replaces it too.
- Scripts change the tables only of a database on this computer. An online one gets its tables from the migrations only
  (`push` in `src/payload.config.ts`); without that, the next `payload migrate` on Vercel would stop with a question.

## Edit in the online CMS, not on localhost

`localhost:3100` saves to the files of this folder, not to the website. With the online `DATABASE_URL` in `cms/.env` and
no `GITHUB_TOKEN` it now refuses to publish (before 2026-12-18 it said "published" and the site never got the change).
Set the local address back after an import.

## Events (2026-12-18)

- **Events are live.** Publish writes `content/event-pages/<main|reno>/<slug>.json` (51 pages: title, date, times, place,
  map address, text, photo). Since 2026-12-19 the event pages are drawn straight from these files
  (`lib/data/eventPages.ts`, `components/sections/event/`): both reservation cards, the forms, the map. The event's card
  on `/events/` and `/open-event/` follows too (`lib/data/eventEdits.ts`).
- Refused on Publish: an empty value the page shows, a map address on the pages without a map, a date not written like
  "December 18, 2026", and a file changed since the import.
- The search title and description are under SEO Pages. Not for the two events kept in `content/extra/pages.json`
  (`/events/duplex-adu-open-house/`, `/events/748-sqft-adu-open-house/`): their search texts, which name the date, are
  edited in that file.
- A new event is made with **Create new** (CMS11, below). Only to copy one from live again: `tools/recapture.py`, then
  `node scripts/extract-event-pages.mjs` (with `--check`, and `--reset <path>` where the live text is the one to keep)
  and `npm run import:all -- events`.
- `npm run import:all -- events` loads only the events (any of: site-settings, blog-categories, menus, redirects, posts, projects, events, seo-pages,
  client-cities, franchises, site-pages, landing-pages, model-pages, package-pages, faq-sets, google-reviews).
- **The client's event pages.** 50 of the 51 events are in his own design (`content/client-design.json`). Since 2026-12-22
  (Z1) they are components too, drawn from the same files: `components/templates/ClientEventTemplate.tsx`,
  `components/sections/event-client/`, `lib/data/clientEvents.ts`. What else is an event's own (form titles, "What you'll
  learn", host, photo sizes) is in `content/event-layout/client.json`, written by `extract-event-pages.mjs`. New events use
  the same design. The questions are the shared sets, so a change under Shared questions shows on the event pages.

## Projects (2026-12-19)

- **Projects are live.** Publish writes `content/project-pages/<main|reno>/<slug>.json` (110 pages: title, location, area,
  bedrooms, bathrooms, year, style, both texts, video and its cover, 3D tour link, top photos, gallery). The site
  draws the page from this file (`lib/data/projects.ts`) and `content/page-copies/projects/` (photo sizes, related cards),
  and changes the project's cards on other pages where a value is not the copied one (`lib/data/projectEdits.ts`).
- The first top photo is the main one: large on computers, first in the phone slider, and on the cards. The number of top
  photos is fixed; the gallery can grow and shrink, and "VIEW ALL n PHOTOS" follows.
- The main and the Reno page of one project are two entries: edit both. Not followed: a project's name in running text,
  and the search title and description (SEO Pages).
- A new project is made with **Create new** (CMS11, below). Only to copy one from live again: `tools/recapture.py`, then
  `node scripts/extract-copies.mjs` (`--check` first; `--reset <path>` where the live text is the one to keep)
  and `npm run import:all -- projects`.
- The videos of 37 Reno projects were missing in the CMS (the form showed them empty); they are in the files since Z2. Run
  `npm run import:all -- projects` on the online database, or publishing one of these 37 is refused.
- **After the deploy of this change run `npm run import:all -- projects` once on the online database.** Until then the
  online entries hold the old data, and publishing one is refused.

## Publishing over a newer value (2026-12-19)

SEO Pages and Posts each share one file (so do the city ad pages, packages and reviews of CMS12), so the file's id cannot tell whether an entry is out of date. Publish now
compares every value with what was loaded into the CMS and with the site (`src/contentTypes/mergePublish.ts`): a value the
editor did not touch keeps the site's newer text; a value changed on both sides is refused, and the message shows the
site's text. To go on, put that text in the field and publish, then make the change.

`/cities/` has the owner's own design and is not drawn from the CMS (`OWNER_DESIGN` in `lib/content.js`).

## No Unpublish (CMS15, 2026-12-24)

Payload's Unpublish only marked the entry as a draft in the CMS; the website's file, and so the page, stayed as it was.
`src/admin/noUnpublish.ts` (a plugin in `payload.config.ts`) takes it off every collection and global with drafts: no button,
and a request that would put a draft in the place of a published entry is refused (400). On projects, events and posts the
refusal names "Take off the website". A script that saves an entry has to
send `_status: 'published'` or `draft: true`. The Unpublish button of the lists is hidden in `custom.css`: Payload has no option for it.

## Uploaded photos (2026-12-19)

- With Vercel Blob or S3 a photo's address is now its public one. Before, the CMS wrote `/api/media/…` into the page, an
  address the website does not have. A photo without a public address (no storage set up) is refused on Publish.
- The storage needs columns in `media` (`_objectKey`, etc.) from `…_project_pages` and later migrations; they exist
  with and without a storage (`alwaysInsertFields: true`).
- **From the browser straight to Vercel Blob (`clientUploads: true`):** Vercel refuses requests over 4.5 MB, so a photo does
  not pass through the CMS server. Only super and franchise admins get a place for a file; an SEO editor or someone who is
  not logged in gets 403. The store must be **public** (a private one refuses every upload).
- **Every photo has its own address:** `<random folder>/<name>-<random part>.jpg`. The random part in the name comes from
  `directUploads` in `payload.config.ts`. Do not remove it: without it, for a name that is already in Photos, the plugin
  (3.97.0) saves an address without a file, and a third photo with that name replaces the second. `addRandomSuffix` does
  the same for the files that do go through the CMS server (SVG, a photo cropped later).
- **Only images:** another file is refused before the upload. The message then is the plugin's own: "Failed to initialize
  Vercel Blob client upload". A file that only pretends to be an image is refused after the upload; it gets no entry in
  Photos, but stays in the store until someone deletes it in Vercel.
- **Deleting a photo, or giving its entry another file:** only a super admin deletes. The old file is removed from the store,
  but published pages keep its address and show a broken photo (people who saw it before may still see it from their
  browser). Put another photo on those pages and publish them first.

Tested with the real store on 2026-12-25 (CMS39): JPG, PNG, WebP and a photo of 4.9 MB in the browser, the same name three
times, replace, crop, SVG, delete; published in a project, an event, a post, website pages and a city page, and seen on the
built website.

## Franchises on the website (CMS5, 2026-12-21)

One file per office franchise in `content/franchises/<id>.json` (`bay-area`, `sacramento`, `san-jose`, `walnut-creek`),
in the format of `docs/cms-franchise-plan.md` (the old `content/local/<id>.json`, moved unchanged). The site reads the
folder (`lib/franchises.mjs`), so **a new file is a new office site** at `/<id>/`; the CMS (CMS6) only has to write it.

- Drawn with the office template (`lib/localSites.js`): its own name, phone and links, its pages in the sitemap, and
  its other addresses redirected to the main site (`redirects.mjs`). `"hidden": true` builds none of its pages.
  Tried 2026-12-21 with a test `fresno.json` in a throwaway copy: 25 pages with its own name, phone, titles and links.
- Reno has no file: its pages and settings (phone, licence) stay in `content/extra/` and `content/settings/sites.json`.
- Licence: an office site's pages are the main site's, which show the California licence, so the build stops for a
  file whose `address.addressRegion` is not `CA`. Never a Nevada licence.
- Check before a build: `node scripts/check-franchises.mjs` (phone format, tel, home page, page addresses, `mainPath`).
- Pages copied from the live office sites stay in `content/local/pages/` (`tools/capture_office.py`).

## Rules that still apply

- Rule 0 of `CLAUDE.md`: the site is a copy of the live site. The CMS edits text and photos; it adds no sections.
- When the fields of a collection or global change, create a migration: `npx payload migrate:create <name>`.

## Roles and sites (CMS4, 2026-12-21)

Plan: `docs/cms-franchise-plan.md`. Code: `src/access/roles.ts`, `src/access/sites.ts`.

- **Super admin**: everything, users, the main site and Site settings.
- **Franchise admin**: reads, edits and publishes only the entries of the franchises ticked on their user. Uploads photos.
- **SEO editor**: reads the entries of their franchises, edits and publishes only SEO Pages there.
- Every entry has a read-only **Site** (`franchise` column): from its address (`/reno/…` is Reno, `/bay-area/…` Bay
  Area, everything else the main site), for Projects and Events from their `site`. It is worked out again on each save
  from the stored entry, so the API cannot move an entry to another site.
- Checked on the server for lists, single entries, versions and publish. Only a super admin adds users or changes a
  role or franchises; the first user of an empty database becomes super admin; the last super admin cannot step down or
  be deleted. (Before, anyone could create a user through the API while logged out, with any role.)
- The migration `…_roles_sites` moves old users: admin → super admin, seo → SEO editor of all five franchises, editor
  and author → franchise admin with **no franchise** (they see nothing until a super admin ticks some).
- **Today the CMS holds only main-site and Reno entries.** The office sites (Sacramento, Bay Area, Walnut Creek,
  San Jose) are not in the CMS yet: their pages come with CMS5 and CMS6. Their city pages at `/cities/…` are main-site
  pages, so a super admin edits them.

## Franchises (CMS6, 2026-12-21)

File format: `docs/cms-franchise-plan.md`, "File format shared by CMS5 and CMS6". Code: `src/collections/Franchises.ts`,
`src/collections/FranchisePages.ts`, `src/contentTypes/franchises.ts`.

- **Franchises**: one entry per franchise; its id is its address name (`bay-area`). Office franchises read and write
  `content/franchises/<id>.json`, or `content/local/<id>.json` while CMS5 has not moved it. Reno is an entry without a
  file (its pages are its own; its settings are under Site settings).
- **Add franchise** (super admin, "Create new" under Franchises): address name, name, phone, county, areas, address,
  and the franchise to start from. Publish writes `content/franchises/<id>.json` with every page of that franchise at
  `/<id>/…`, its name, county, phone and addresses replaced, and adds the pages under Franchise pages. **The texts
  still need reading**: the swap does not know local facts or grammar. Refused: a name already used by a franchise or
  a website page, a bad phone, no source. Never a licence field, so no Nevada licence.
- **Franchise pages**: the office pages, one entry each. Tabs: search fields; Texts (each main-site line and the
  franchise's line; empty removes it); Sections (offer, FAQ, cities, regions, city cards). Publish writes only that
  page, with the same three-way check as SEO Pages. SEO editors change only the search tab.
- A super admin hides a franchise (the file gets `hidden: true`) or removes a page other than its home page.
- Users' franchises are now a link to Franchises, so a new franchise can be given to users at once.
- **The website builds a franchise from its file only once CMS5 is merged.** Until then an added franchise exists in
  the files and the CMS, not on the site.
- Migrations: `…_sites_as_text` (site values become plain text, users' franchises kept aside) and `…_franchises` (new
  tables, the five franchises, users' franchises back). After the deploy: `npm run import:all -- franchises`.
- Field names: a list called `texts` breaks Payload's Postgres queries (it uses `<collection>_texts` itself), so the
  lines list is called `lines`.
- Fixed from CMS4: a user created by a script (nobody logged in) became super admin; now only the first user does.

## Simpler screens (CMS7, 2026-12-21)

Code: `src/admin/plain.ts`, `src/components/` (`SitePicker`, `Home`, `SuperOnlyField`), the `admin:` part of each
collection, the `admin` block of `payload.config.ts`, styles in `src/app/(payload)/custom.css`.

- **Site picker** at the top: the user's own sites (a super admin also gets "Main site" and "All my sites"). The pick is
  a cookie (`cms-site`); every list filters on it (`admin.baseFilter`, by the entry's Site, Franchises by id). Access
  still decides what a user may see at all: the picker only narrows.
- **Home screen** (`admin.components.views.dashboard`): big buttons (Pages, City pages, Projects, Events, SEO, Photos,
  Franchises, Users), each shown only when the user has entries there, and "Recently changed" for the picked site.
- **Menu**: groups Pages, Projects and events, Blog, SEO, Photos, Settings. Users and Site settings:
  super admin only (`admin.hidden`). Projects, Events, Blog, City pages and SEO hold only
  main-site and Reno entries, so office-franchise users do not get them.
- **Technical fields** (file, path, layout, key, slug, page address, kind) are drawn only for the super admin
  (`SuperOnlyField`). Not `admin.condition`: that makes Payload type the required fields as optional. The values stay
  and are saved unchanged (checked with Save Draft as a franchise admin).
- **Fewer columns**, plain descriptions, and a **View on website** button on each entry (`admin.preview`; the label is
  set in `i18n`).
- Fixed on the way (CMS4 code): a new entry got Site "main" whatever its address, because on create Payload passes an
  empty `originalDoc` (`src/access/sites.ts`; online entries were set by the migration, only later creates were
  wrong); and the edit screen was blank for every user but the super admin, because the versions count used the
  read rule `franchise in …` where versions have `version.franchise` (`onVersions` in `src/access/roles.ts`).
- Known, not from CMS7: on Windows, `roundtrip:all` stops at `sites.json` and `check:all` reports every client city
  page, post and the site settings as changed. Both compare against text with `\r\n` line ends; the same happens on
  main before CMS5.

## Website pages and UI Stacks screens (CMS9, 2026-12-22)

**Website pages** (`src/collections/SitePages.ts`, slug `site-pages`; data model in `src/contentTypes/sitePages.ts`): one
entry per file of `content/live-pages/` (183: home, about, services, FAQ, contact, ADU types, office copies). Before
this no screen could change them.

- The editor (`src/components/PageEditor.tsx`) finds every text, link, photo and question of a page by itself and groups
  them by section. Only texts, links, photos and questions can change; layout and classes cannot. Undo per field.
- **Publish** writes only the places that changed, onto the file as it is on the site now. A place changed on both sides
  is refused (409).
- **Office and Reno pages follow the main page** (`like`): a text changed on the main page also changes there, unless
  that page has its own. The editor shows which pages follow. A page that had differences inside a list which changes on
  the main page gets the whole list as its own, so its answers stay with their questions: a question added to the main
  page then has to be added there by hand.
- Refused: an empty text, code, a broken link, a photo that is not https, the same question twice, a Nevada licence on
  `/reno/`.
- After questions change, the file gets `faqEdited: true` and `lib/content.js` writes the page's FAQ data for Google
  from the questions on the page.
- `scripts/live-pages.py` keeps pages that have a commit starting with `CMS: ` (it says which). `drop-cms-edits` writes
  over them.
- **Franchise pages, a fix**: 82 of the 86 office pages are drawn from `content/live-pages/`, so edits in their Texts and
  Sections tabs never reached the website. Those tabs are now hidden there (`textsElsewhere`), with a pointer to
  Website pages. Their search fields still work.
- Migration `20261222_063503_site_pages` runs with the deploy. It only adds. **Then run once against the online
  database** (see "Importing into the online database"): `npm run import:all -- site-pages franchises`. Until then
  Website pages is empty and the old franchise tabs still show.

**Look**: the free UI Stacks components (uistacks.dev, MIT, licence in `src/components/ui/LICENSE`) with Tailwind 4, used
in the home screen and the page editor. Colours are in `src/app/(payload)/ui.css`; Payload's own screens get the same
look from `custom.css`. Tailwind's reset works only inside `.uis`, so Payload's screens are not affected. This is the
CMS only; the website's design is not touched.

Choosing an uploaded photo in the page editor: tested in CMS39.

## New projects and events (CMS11, 2026-12-22)

**Create new** works in Projects and Events, for the main site and Reno. The office sites show the main site's lists.

- **Who**: the super admin (both sites), and a franchise admin who has Reno (Reno only). A draft can be deleted until
  its first Publish; after that nobody can delete the entry, and its address is fixed.
- **Address**: made from the title, or typed in "Address name". Refused: other signs than a-z, 0-9 and single "-", an
  address the website, another entry or an unpublished draft has, and an old address that redirects.
- **Needed for a project**: title, place, area, bedrooms, bathrooms, details, exactly 5 top photos, at least 1 gallery
  photo. The video must be on YouTube. **For an event**: title, a date still to come, start time, place, text, photo.
  Without a map address the page has no map. Text with unclosed tags and a Nevada licence are refused.
- **Search title and description** are on the entry itself (not under Google results), and are filled in when empty.
- **The file** is the same as for the other entries (`content/project-pages/<site>/<slug>.json`,
  `content/event-pages/<site>/<slug>.json`) with `path`, `created` (this marks it as new) and `search`. The website
  makes the rest from it (`lib/data/newEntries.ts`): the page in the same design as the others, sitemap, search data,
  cards. A file with a mistake stops the website's build, so the old website stays up.
- **Cards**: a new project comes after the six featured ones on the main site, and first on Reno; the list still shows
  the same number, the rest is under "Load more". It can also be a related project of others. An event stands by its
  date and leaves the lists after its day. The first Reno event replaces "No events found".
- **Google and Reno**: a new Reno project is hidden from Google only when the main site has one with the same address
  (it is a copy then); otherwise Google may show it. Main and Reno are two entries, made one by one.
- To take a published page down, tick "Take off the website" (next section).
- Migration `20261222_070219_new_entries` runs with the deploy. It only adds columns; no import is needed.
- Check: `npm run roundtrip:all` also writes and reads a new project and event for both sites.

Not tested: a new entry with an uploaded photo (existing entries: tested in CMS39).

## Take off the website: projects, events, posts (CMS21, 2026-12-24)

Every project, event and post that is on the website, copied from live or made in the CMS, main site and Reno (also the 20
Reno guides), has the box **Take off the website** in the sidebar. Tick it and publish: the entry is off after the
website's next build. Untick and publish: it is back as it was. Nothing is deleted.

- **While an entry is off**: its page is not built; it is gone from the lists, cards, sliders, related items, the blog
  list, the data the browser loads (`cards.json`, `ajax.json`, `blog.json`) and the sitemap. Its address redirects
  temporarily (307) to the list of its own site: `/adu-projects/`, `/events/`, `/blog/`, or the same under `/reno/`.
- **Rows stay full**: another project or post takes the free place (related projects: the closest in size; posts: the
  newest). Events are not replaced; a list without events says "No events found."
- **Links inside a text** to an entry that is off stay and follow the redirect.
- **The main and the Reno page are two entries**: take off both if both should go.
- **Who**: whoever may publish the entry. The super admin all; a franchise admin with Reno the Reno ones; SEO editors none.
- **The address stays taken** while the entry is off, so nothing new can be made there.
- **Find them** with the list filter "Take off the website" equals true.
- **An older version** brings back its own setting too: restoring one from before an entry was taken off puts it back.
- The redirect is temporary because browsers remember a permanent one: a page that is put back would stay unreachable for
  people who came before.
- **In the files**: `"hidden": true` in the entry's file, or in its entry in `content/extra/reno-posts.json`; no line
  when it is on. `lib/takenOff.mjs` reads them (page, redirects, cards in stored HTML), `lib/data/takenOff.ts` changes
  the card rows. `extract-copies.mjs --reset` and `extract-event-pages.mjs --reset` write a file anew, without the
  line: tick the box again after it.
- Migration `20261224_103755_cms21_take_down` adds the box to projects and events. It only adds columns; no import is needed.
- Check: `npm run roundtrip:all` takes every project, event and guide, and a post of each site, off and puts it back.

## Blog posts (CMS10, 2026-12-22)

**Blog posts** (`src/collections/Posts.ts`, `src/contentTypes/posts.ts`, `src/components/PostFields.tsx`) holds all 215
posts and makes new ones. One form for every post: title, photo, article, category, date, Google title and description.

- **After the deploy, run once on the online database: `npm run import:all -- posts`** (see "Importing into the online
  database"), then `check:all`. Until then only the 20 Reno guide articles are there; the migration
  `20261222_070822_blog_posts` keeps them, their versions and their unpublished drafts.
- **Three kinds, stored apart**: the 195 posts copied from live and the new ones in
  `content/blog-posts/<main|reno>/<slug>.json`; the 20 Reno guides stay in `content/extra/reno-posts.json` and
  `reno-posts/`. The search texts of a copied post stay in `content/wp/pages*.json`: Google results (SEO) shows the same
  ones, and a change in one place shows in the other.
- **The article** is a list of parts, each with a heading (it is also in "In this article"). Parts can be added, moved and
  removed. Only text, bold, links, lists and small headings; code and a Nevada licence on Reno are refused.
- **An edited copied post** changes its page and its cards on every page and in the blog lists. The website draws
  the page from this file and `content/page-copies/posts/` (`lib/data/posts.ts`); cards change where a value is not the
  copied one (`lib/data/postEdits.ts`).
- **A new post** ("Create new"): the super admin for both blogs, a franchise admin who has Reno for Reno only. The address
  comes from the title and is fixed after the first Publish. Refused: an address the website uses or redirects. The page
  has the design of the others; the post is in the blog list, its category, the newest posts, the sitemap.
- **To remove a post** tick "Take off the website" and publish (section above). A draft that was never published can be
  deleted; other posts cannot.
- **Publish** compares each value with the website (see "Publishing over a newer value"): a clash is refused (409).
- Not followed: other posts' "More articles" keep their own three posts, so a new post is not added there. The headline in
  a copied post's search data (JSON-LD) stays as copied when its Google title changes.
- `/reno/what-is-a-casita/` has a layout of its own: it is under Website pages, not here.
- After copying a post from live again: `node scripts/extract-copies.mjs --check` lists what differs from live,
  `--reset <path>` takes the live text. `tools/blog_categories.py` keeps a category changed in the CMS.
- Check: `npm run roundtrip:all` writes every post back unchanged, and a new post for both blogs.

A post with the address of an uploaded photo: tested in CMS39. Not tested: choosing it on the post's screen.

## Models, packages, city ad pages, shared questions, reviews (CMS12, 2026-12-22)

Five screens that work the same way. `src/contentTypes/valueTypes.ts` says for each kind which files it reads and writes and
what it refuses; `src/collections/publishValues.ts` publishes them all; the fields are in `src/collections/ValuePages.ts`.

- **After the deploy, run once on the online database:
  `npm run import:all -- landing-pages model-pages package-pages faq-sets google-reviews`**, then `check:all`. Until then
  the five screens are empty. The migration `20261222_080309_cms12_editors` makes the tables.

| Screen | Entries | File | Who |
|---|---|---|---|
| Models | 30 (15 main, 15 Reno) | `content/model-pages/<main\|reno>/<slug>.json` | Super admin; Reno's admin for the Reno ones |
| Interior packages | 4, each for the main and the Reno page | `content/extra/packages.json`, `content/package-pages.json` | Super admin |
| City ad pages | 14 | `content/landing/city-pages.json` | Super admin |
| Shared questions | 4 sets | `content/faq/` | Super admin; Reno's admin for the two Reno sets |
| Google reviews | 1 | `content/reviews.json` | Super admin |

- **Nothing can be added or deleted**, only changed. Lists the page has fixed places for (areas, questions, groups of
  finishes) keep their number; styles, finishes, photos and reviews (at least 10) can be added and removed.
- **Models.** The website draws the page from this file and `content/page-copies/models/` (`lib/data/models.ts`). An edit also changes the plan's cards on other pages. Prices follow the size (cost calculator).
  The size filter of the plan list keeps the old groups. This screen replaces the old one with the style rules: the three
  rules are now part of the values, so after copying these again `scripts/extract-copies.mjs --check` lists `/reno/models/l-1-model/`, `model-a1`
  and `model-b2` as edited. After copying a page from live again, `--reset <path>` takes the live values.
- **Packages.** What a visitor sees comes from `content/extra/packages.json` (the client's design); the search title,
  description and share picture from `content/package-pages.json`. Publish writes both. The `finishes` in the second file
  belong to the live layout, which no page shows, and are not changed.
- **City ad pages.** An empty line in "This city's own wording" shows the text all 14 share (`content/templates/landing-page.json`).
  `phone` and `tel` in the file are not read by the website, so the screen does not have them.
- **Shared questions.** Where each set shows:

  | Set | Pages |
  |---|---|
  | `common` | All project pages (main and Reno), the main site's model pages, the main site's event pages |
  | `reno` | The Reno model pages |
  | `events-reno` (builds on `common`) | The Reno event pages |
  | `packages` (builds on `common`) | None now: the package pages show the questions of the Interior page |

  City, blog and office pages have **their own copies** of these questions: they do not change here.
  A set that builds on another has only the answers that differ, by question `id`; a change in the base shows in it.
  After the first Publish the file has `"edited": true`, and the search data is made from the questions (`lib/data/faq.ts`).
- **Reviews.** `content/reviews.json` is the only source: every wall and rating badge is drawn from it, also the ones inside
  stored pages (`lib/reviews.js`). `content/reviews-wall.html` and `tools/build_reviews.py` are gone. The pages where the
  text itself says 4.9 are not changed by it (O9 in `PENDING-TASKS.md`).
- **Refused on Publish**: an empty text, code, an unclosed tag, a Nevada licence (Reno pages, packages, questions), a photo
  without a public address, a style name used twice, a design link to another website.
- Check: `npm run roundtrip:all` writes every entry back unchanged, changes each value alone and reads it back.

Not tested: a photo upload (CMS13; photo addresses work).

## Website build state on the home screen (CMS26, 2026-12-24)

Under the first text of the home screen, one line says if the website has the published changes:

| Vercel status on the newest commit | Line |
|---|---|
| `pending`, or none yet and the commit is younger than 10 minutes | The website is updating now. Started Dec 24, 3:45 PM. |
| `success` | All published changes are online. Last update Dec 24, 3:45 PM. |
| `failure`, `error` | Update failed Dec 24, 3:45 PM. The last changes are not online yet. Tell the super admin. |
| not known: GitHub does not answer in 4 seconds or refuses the token, no status after 10 minutes, `pending` for over an hour | nothing |

- `src/app/(payload)/api/build-status/route.ts` reads the status with the context `Vercel` (GitHub commit status API) with
  `GITHUB_TOKEN`, `GITHUB_REPO` and `GITHUB_BRANCH`. It answers logged-in users only (401 for others), with `state` and
  `time` and nothing else. One answer is shared by all open screens for 10 seconds. When GitHub does not answer, the
  server log gets one line with the reason, never the token.
- The home screen opens first and asks afterwards. It asks again every 15 seconds while the website is updating, and stops
  when the build is done, when the tab is hidden, or after 5 answers without a state. Coming back to the tab asks again.
- Without `GITHUB_TOKEN` (a CMS on your computer) there is no line and no request.

## Regional Office: moving a city to another office (CMS45, 2026-12-25)

Every city page is at `/<office>/cities/<slug>/`. `content/city-regions.json` says which office serves which city; its
keys are the cities' oldest addresses, which are also the `path` of their records in **City pages**. The dropdown
**Regional Office** (field `office`; `region` is a text of the page) changes it. Code: `src/collections/ClientCityPages.ts`,
`src/contentTypes/cityRegions.ts`; on the website `lib/regions.mjs`.

- **Only a super admin moves a city.** The other roles see the office read-only; a value they send is ignored.
- **Publish** writes the new office into that city's entry. Save Draft and "Restore as draft" write nothing. Restore of a
  version with another office is a move, with the same rules.
- The office the city leaves goes into its entry as an earlier address, in `before`. A city that never moved has no `before`:

  ```json
  "/cities/davis-adu-builder/": {
   "office": "stockton",
   "slug": "davis",
   "name": "Davis",
   "before": [
    "/sacramento/cities/davis/"
   ]
  }
  ```

  The website redirects the oldest address and each one in `before` straight to the current one, and changes links to them.
  Moved back, the current address comes out of `before`, so nothing redirects in a circle. The website's build stops when an
  address in `before` is also the address of a city.
- **Refused (400):** an unknown office (also in a draft); a move between Reno and a California office, also for the four
  California towns of the Reno office; an address another city has or had; moving the last city out of an office.
- **Two files, two commits:** the texts first, then `city-regions.json`, after every check. When the second one fails, the
  message says what was saved; publishing again writes only the rest.
- **A newer office on the website stays** when the editor did not change the office; a move over it is refused (409).
- **Site** (`franchise`) comes from `path` and does not change: who sees a city in the CMS stays the same.
- **After the deploy** (migration `20261225_080121_cms45_regional_office`): `npm run import:all -- client-cities`. Until then the
  field is empty, which means "not loaded": texts can be published, a move is refused (409), and the file is not changed.
- Checks: `npm run roundtrip:all` (every allowed move and back), `npm run check:all`, `npm test`.

## Blog tools: dates, categories, tags (CMS34, 2026-12-25)

After the deploy (migration `20261225_113505_cms34_blog_tools`): `npm run import:all -- blog-categories`.

### Publish on a date

A draft with a day and time in **Publish on a date** (`publishAt`, California time) is published by itself, through the same
hook and checks as the Publish button. Code: `src/collections/Posts.ts`, `PostSchedule` in `src/components/PostFields.tsx`.

- **To switch it on**, set `CRON_SECRET` in the CMS project in Vercel (a random text of 16 or more characters) and deploy
  again. The cron job in `cms/vercel.json` calls `GET /api/posts/publish-due` every 5 minutes with that secret; any other call
  gets 401. Every 5 minutes needs Vercel Pro: on Hobby a deploy with this cron job fails. Without the secret the CMS works as
  before, the form says that dates are switched off, and a date is refused (400). A date set before the secret was taken away
  stays, and the form says that the post will not be published on it.
- **Set a date:** pick it and press "Save draft". Publish is refused while a date is set. The date can be changed or
  removed until its time. The shown date of the post (field `date`) is another field and does not change.
- **What is published** is the newest draft at that moment, in the name of the user who set the date. Their right to publish
  is checked when they set it and again when it runs.
- **Refused at that time** (400, 403 or 409): the website stays, the post stays a draft, its date is taken off and the form
  shows the reason. It is not tried again; a new date or Publish does that. A run that was cut off shows on the post as well.
- **Twice at the same moment:** one database statement takes the date off the draft, so only one run gets the post.
- **The CMS was down at that time:** the first run after it is back publishes the post, however late. At most 10 posts a run.
- **Publish only.** A date together with "Take off the website" is refused. Payload's own `schedulePublish` is not used: it can
  also unpublish (CMS15), and shows a failure only in a hidden table.
- Restoring an old version never brings its date back.

### Categories

**Blog categories** (super admin; `src/globals/BlogCategories.ts`) is the list a post can choose from, kept in
`content/settings/blog-categories.json`. It has no drafts: Save writes the file.

- **Refused (400):** an empty name, a name that is the same in the filter (other capitals or signs), code, a Nevada licence,
  more than 40 characters; removing or renaming one that a post has, also in a draft. A list changed on the website since it
  was loaded: 409.
- **On the website** a new category gets its button before "Featured" on the blog that has a published post with it
  (`lib/blogList.js`, `withBlogPosts` in `lib/data/postEdits.ts`). A removed category loses its button, also one of the first
  six. With the six of the beginning the pages are as before.
- The 20 Reno guide articles are not in the blog list, so their category makes no button.

### Tags

**Tags** on a post are for searching and filtering the list in the CMS. They are never written to a file.

## Menu and footer, Redirects (CMS31, 2026-12-28)

Three screens under Settings, only for the super admin; the other roles cannot read them either. **After the deploy** (migration
`20261228_062851_cms31_menus_redirects`) run once on the online database: `npm run import:all -- menus redirects`, then
`check:all`. Until then the screens are empty and refuse to save.

Code: `src/globals/publishFile.ts` (what the screens have in common), `Menus.ts`, `Redirects.ts`; `src/contentTypes/menus.ts`,
`redirects.ts`, `websiteAddresses.ts`.

- **One screen is one file.** Publish writes only that file, based on the version that was loaded. A tab that was opened before the
  last Publish gets 409, also for a draft. A file changed on the website gives 409: import again.
- Save Draft and "Restore as draft" write nothing. Restore of a published version writes the file; Restore of a draft is refused.

### Menu and footer

**Menu and footer: main site** (`content/settings/menus.json`, also shown by the office sites) and **: Reno** (`menus-reno.json`).

- **Editable:** the texts and links that are there. Items cannot be added, moved or removed. What is fixed (only in one menu, opens a
  pop-up, its place in the phone menu) stands beside the item's name.
- The header and the phone menu share a text, except where a field "in the phone menu" is shown. The footer has its own texts.
- **An office site** follows an edit where it shows the same value; it keeps the links to its own pages.
- **Refused (400):** an empty text, code, a Nevada licence (also "NV"; on both sites), a link that is not a page of the website or
  an https address. An old address is refused with the page it leads to. A value that is there today can stay (the e-mail link,
  `/sitemap.xml`, the http link of the web agency).
- Not here: phone numbers and the licence (Site & Office Settings), logos, the text under the footer logo. The four general ad pages
  (`content/landing/general/`) have a footer of their own that does not follow.

### Redirects

The list is `content/settings/redirects.json`, `[{ "from": "/old/", "to": "/new/" }]`; `redirects.mjs` reads it after the rules in code.
The rules in code are not on the screen.

- Permanent (308), like the other old addresses: browsers remember it. While the new page is taken off the website, the old address
  leads temporarily (307) to the list of its site.
- **Refused (400), with the reason:** an old address that is a page or a file of the website, or that already redirects (rules in code,
  earlier city addresses, entries taken off, office addresses that lead to the main site); a new address that is no page, or is an
  old address itself; itself; a chain or circle; the same address twice (capitals do not count: the website does not tell them
  apart); patterns (`:` `*` `(`). A row that is on the website already is not looked up again.
- **The other way round:** a new project, event, post or office, and a city that moves, cannot get an address that is in the list.
- An address without a page on an office site (`/sacramento/old/`) first goes to the main site (`/old/`) and from there on.
- **How the CMS knows the addresses:** `websiteAddresses.ts` reads the content files, and `redirects.mjs` and `next.config.mjs` as text.
  After a new kind of rule in those two files run `npm run roundtrip:all`: it compares about 5,600 addresses with what the website
  really does, and fails when the CMS reads them wrongly.
