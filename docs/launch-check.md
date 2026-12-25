# Launch check (2026-12-22, session cms12-editors; the first one was 2026-12-14, session B)

Checked on a local production build of `main`. Run it again after the last change before launch, and after the domain moves:

```
node scripts/launch-check.mjs http://localhost:<port>            # pages, titles, search data, links, files (about 4 minutes)
node scripts/launch-browser.mjs speed http://localhost:<port>    # phone speed; run it alone
LEAD_WEBHOOK_URL=http://127.0.0.1:4599/ npx next start -p 4412   # with a receiver of your own on port 4599
node scripts/launch-browser.mjs forms http://localhost:4412      # every kind of form; refuses any other computer
```

## Result, December 22

| Check | Result |
|---|---|
| Old addresses: 1,780 (`qa/legacy-urls.json`, all six sites) | All reach a working page: 696 keep their address, 1,084 redirect (9 of them in two steps). Only `/reno/imkhome/`, an old home page, goes to a home page |
| Pages in the sitemap: 679 | All open; one `<h1>` each |
| 730 internal links, 4,832 images and files | None broken. 18 links on model pages and in four articles go through a redirect, as on live |
| 772 links to other websites | None broken; `insurance.ca.gov` does not answer automatic checks, open it once by hand |
| Title and canonical address | On every page. `/models/` and `/project/` (main and Reno) point Google to `/adu-models/` and `/adu-projects/` on purpose |
| Description | On every page but `/cities/sacramento-adu-builder/` (live has none either). 28 are used twice, mostly by an event or page and its Reno copy (O18) |
| Structured data | Readable on every page; questions and answers complete. `/faq/` and `/reno/faq/` have five question lists each, as on live |
| Picture when a page is shared | On every page. The city pictures are on our own domain, so they show once the domain moves |
| Images without a description, buttons without a name | None |
| Links without a name for screen readers | **Fixed:** the logo in the phone menu and the pop-ups had lost its name (873 pages). Left, as on live: 829 photos in the galleries of project pages have no description (it can be written per photo in the CMS, Projects), and 6 photo links in one article |
| Forms: all 13 kinds, 21 sent on 12 pages, step by step in Chrome, to a local receiver | All arrive with their fields; the job application carries its file |
| Nevada licence | No page says IMKAT has one. Four Reno pages say plans are "stamped by a Nevada-licensed engineer" (O19) |

Phone speed (Chrome as a phone, slow 4G, 4x slower processor; "main item" is the largest item of the first screen; two runs of
the same page differ by up to 2 seconds):

| Page | Main item | First load | WordPress site, same day |
|---|---|---|---|
| `/` | 6.0 to 7.9 s | 1.6 MB | 26.7 s, 8.8 MB |
| `/reno/` | 5.5 to 7.3 s | 1.5 MB | 21.2 s, 9.3 MB |
| `/blog/` | 4.9 s | 1.3 MB | |
| `/detached-adu/` | 6.7 s | 1.4 MB | |
| `/adu-models/` | 6.5 s | 1.1 MB | |
| `/interior/` | 6.5 s | 1.3 MB | |
| `/attached-adu/` | 4.9 s | 1.4 MB | |
| `/cities/antioch-adu-builder/` | 5.8 s | 1.0 MB | |

`/reno/`, `/detached-adu/` and `/interior/` were faster on December 14 (3.0, 3.1 and 4.5 s), before they went back to the live
layout. The photos are asked for at once; the wait is the page itself (up to 1.3 MB of HTML before compression) and its many
style files. Z2 and Z3 make both smaller. 33 photos are over 1.5 MB, the largest 7.4 MB on `/events/748-sqft-adu/`.

## To do on launch day

1. Set `NEXT_PUBLIC_SITE_URL=https://imkatconstruction.com` in Vercel (production). Until then `robots.txt` blocks Google on purpose.
2. Point the domain at Vercel.
3. Open `/robots.txt` and `/sitemap.xml` on the real domain, then send the sitemap to Google Search Console.
4. Send one test of each form and confirm that it arrives.
5. Run the old address check again on the real domain.

## Good to know

- Event photos are large: the Duplex photo is 1.1 MB on wide screens. Phones already get a small copy.
- Job application files are limited to 3 MB (PDF, Word, text or image), because Vercel refuses requests over 4.5 MB.
- Page speed on 2026-12-14, for comparison, in Chrome as a phone on slow 4G with a slow processor. "Main photo" is when the largest item of the first screen is drawn. The "after" column was measured on a local copy of the build.

  | Page | Main photo before | after | First load before | after |
  |---|---|---|---|---|
  | `/` | 11.8 s | 6.3 s | 3.1 MB | 1.4 MB |
  | `/reno/` | 6.7 s | 3.0 s | 5.1 MB | 0.9 MB |
  | `/blog/` | 22.1 s | 4.1 s | 10.2 MB | 1.0 MB |
  | `/detached-adu/` | 16.0 s | 3.1 s | 4.4 MB | 1.5 MB |
  | `/adu-models/` | 16.0 s | 5.5 s | 3.0 MB | 1.1 MB |
  | `/interior/` | 6.9 s | 4.5 s | 1.3 MB | 1.2 MB |

  Still heavy, because no smaller copy exists on the server: a 6.8 MB drawing on `/attached-adu/`, a 21 MB animated picture, the home page's phone photo (290 KB), about 50 small background pictures and about 110 PNG photos whose "small" copies are still up to 1.5 MB.

## Launch steps (moved here from `PENDING-TASKS.md`, 2026-12-25)

Not part of the development task board (owner, 2026-12-25).

| # | Step | Who | Notes |
|---|------|-----|-------|
| L2 | Set `NEXT_PUBLIC_SITE_URL=https://imkatconstruction.com` in Vercel (production) | Client | Not done: `/robots.txt` on the test site still blocks everything, on purpose. Do it on launch day, then deploy again |
| L3 | Point the domain to Vercel | Client | Not done: the domain still shows WordPress |
| L4 | Check `/robots.txt` and `/sitemap.xml` on the real domain, then send the sitemap to Google Search Console | Client, Claude can check the files | After L2 and L3 |
| L5 | Send one test of every form and confirm it arrives | Client, with Claude | After L3 |
| L6 | Check the old addresses again on the real domain | Claude | After L3 |

Keep the WordPress site running until L5 and L6 pass.
