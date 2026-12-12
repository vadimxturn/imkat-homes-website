# Task board for Claude sessions

Rules are in `CLAUDE.md`. Short version: **do not touch anything under LOCKED.**

## LOCKED: session B owns these (branch `claude/pending-fixes`)

> **WARNING: do not start these tasks and do not edit these files. Session B will finish and merge them.**

| # | Task | Locked files | Status |
|---|------|--------------|--------|
| 1 | Redirect dead links | `redirects.mjs`, and the line in `next.config.mjs` that loads it | Built, tested, not merged |
| 2 | Never show "successful" when a lead reaches nobody | `app/api/lead/route.js` | Built for `main`; `cms` version to do |
| 3 | Next.js security update on `main` (15.5.7 to 15.5.29) | `package.json` on `main` | Built, tested, not merged |
| 4 | Descriptions for the 110 pages without one | `lib/content.js`, `lib/seo.js` | Built, tested, not merged |
| 5 | Image alt text; links to the old domain stay on this site | `components/WpPage.jsx`, `lib/seo.js` | Built, tested, not merged |
| 6 | Real FAQ on Attached ADU instead of "Lorem ipsum" | `content/wp/html/attached-adu.html` | Built, tested, not merged |
| 7 | Missing event: Duplex ADU Open House, Dec 18 2026 | `content/extra/`, `content/wp/html/events.html` | Built for `main`; on `cms` it must be added as an event |
| 8 | Interior package pages 1-4, main and Reno | `content/extra/`, `lib/extra.js`, `lib/packages.js`, `public/wp/css/packages.css` | Built, tested, not merged |
| 9 | Double `<h1>` on the Reno city pages | `content/wp/html/reno/reno-cities-*` | To do |
| 10 | `/sacramento/` and `/bay-area/` office sites | any new `/sacramento/` or `/bay-area/` route | Waiting for the owner's decision |

### Merging into `cms`

`main` merges cleanly. `cms` conflicts in two files; resolve them like this:

- `package.json`: keep the `cms` version (it is already on Next 16).
- `app/api/lead/route.js`: keep the `cms` version, but when the lead was neither saved nor forwarded, return `{ ok: false }` with status 503 instead of `{ ok: true }`.

### If you run `tools/build_all.sh`

It regenerates `content/wp/html/`, which would bring back the "Lorem ipsum" FAQ and drop the Dec 18 event card. Restore `attached-adu.html` and `events.html` from git afterwards.

## Session A (cloud; pushes to `main`, merges into `cms`)

Page design, main-site city pages, `public/wp/css/custom.css`, `public/wp/js/app.js`, `tools/`, and the CMS (`cms/`, `payload.config.js`). Session B stays out of these. Session A: add your own tasks here.

## Done

Nothing merged yet.
