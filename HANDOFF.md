# Task board for Claude sessions

Rules are in `CLAUDE.md`. Short version: **do not touch anything under LOCKED.**

## LOCKED: session B owns these (branch `claude/pending-fixes`)

> **WARNING: do not start these tasks and do not edit these files. Session B will finish them.**

| # | Task | Locked files | Status |
|---|------|--------------|--------|
| 11 | Main flooring for interior Package 3 | `content/extra/packages.json` | Waiting for the owner's answer |

### Merging into `cms`

Session B's work is on `main` but not on `cms` yet. Merging `main` into `cms` conflicts in two files; resolve them like this:

- `package.json`: keep the `cms` version (it is already on Next 16).
- `app/api/lead/route.js`: keep the `cms` version, but when the lead was neither saved nor forwarded, return `{ ok: false }` with status 503 instead of `{ ok: true }`.

The Dec 18 Duplex ADU Open House also has to be added as an event in the CMS, because `cms` builds its events list from there.

### If you run `tools/build_all.sh`

It regenerates `content/wp/html/`, which would bring back the "Lorem ipsum" FAQ and drop the Dec 18 event card. Restore `attached-adu.html` and `events.html` from git afterwards.

## Session A (cloud; pushes to `main`, merges into `cms`)

Page design, main-site city pages, `public/wp/css/custom.css`, `public/wp/js/app.js`, `tools/`, and the CMS (`cms/`, `payload.config.js`). Session B stays out of these. Session A: add your own tasks here.

| Task | Files | Status |
|------|-------|--------|
| City pages redesign: 91 pages (80 existing + 11 new) from `content/cities/cities.json` + `content/cities/template.html`, map on each page | `content/cities/`, `tools/extract_cities.py`, `tools/build_cities.py`, `content/wp/html/cities-*.html` | Done, on `main` and `cms` |
| Cities collection in the CMS (`/admin` → City pages), CMS-first rendering of `/cities/<slug>/` | `cms/collections/Cities.js`, `cms/lib/*`, `app/cms-import/route.js` (cms branch) | Done; data import waits for the first admin login |
| Merged session B's `main` into `cms` (package.json: cms version; lead route: cms version + 503 when a lead is neither saved nor forwarded) | | Done 2026-12-12 |
| Still to do: add the Dec 18 Duplex ADU Open House as a CMS event (needs the admin login) | | Open |

Note: `tools/extract_cities.py` must read the ORIGINAL captured city pages (it refuses redesigned ones). `tools/build_cities.py` runs last in `tools/build_all.sh`.

## Done

Merged into `main` by session B on 2026-12-12. These files are unlocked, but please keep the behaviour:

- Redirects for 44 dead links: add new ones to `redirects.mjs`
- `/api/lead` never reports success when a lead reaches nobody
- Next.js 15.5.29 security update
- Descriptions, alt text and same-site links added at render time: `lib/seo.js`, `lib/content.js`, `components/WpPage.jsx`
- Real FAQ on `/attached-adu/`
- Duplex ADU Open House (Dec 18 2026) and interior package pages 1-4, main and Reno: `content/extra/`, `lib/extra.js`, `lib/packages.js`, `public/wp/css/packages.css`
- One `<h1>` per page: `lib/seo.js`
- `/sacramento/` and `/bay-area/` office sites redirect here: `redirects.mjs`
- 130 more city pages that only existed on the `/sacramento/` and `/bay-area/` office sites: data in `content/extra/cities.json`, rendered by `lib/moreCities.js` with `content/cities/template.html` (template changes apply to them automatically; a new `{{MARKER}}` also needs a value in `lib/moreCities.js`). They are added to the `/cities/` list when it renders, so `cities.html` is unchanged. They are not in the CMS; a CMS city with the same slug wins.
