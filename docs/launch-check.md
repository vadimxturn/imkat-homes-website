# Launch check (2026-12-14, session B)

Checked on a local production build of `main`. Run it again after the domain moves.

## Result

| Check | Result |
|---|---|
| Old addresses: 759 from the sitemaps of the main, Reno, Sacramento, Bay Area and San Jose sites | All reach a working page. 477 keep their address, 282 redirect to the matching page, none is sent to the home page |
| Pages in the new sitemap: 665 | All open; one `<h1>` each |
| Links, images and files used by those pages: 1,246 | None broken |
| Title, description and canonical address | On every page; canonical addresses use `https://imkatconstruction.com` |
| Structured data | Readable on every page that has it |
| Picture when a page is shared | 67 pages had none; they now use a standard photo |
| Titles used twice | Reno blog, contact and design tool, and six articles now have their own. Left: pages that point Google to their twin (`/models/`, `/project/`), and some events |
| Images without a description, buttons without a name | None |
| Links without a name for screen readers | Logo, social and project photo links are now named from where they go. Empty links left over from the old site remain, about two a page |
| Page size | 85 to 170 KB compressed for the HTML |
| Forms | Estimate, brochure and job application tested against a local receiver. Brochure requests now open the download page; job applications carry the file |

## To do on launch day

1. Set `NEXT_PUBLIC_SITE_URL=https://imkatconstruction.com` in Vercel (production). Until then `robots.txt` blocks Google on purpose.
2. Point the domain at Vercel.
3. Open `/robots.txt` and `/sitemap.xml` on the real domain, then send the sitemap to Google Search Console.
4. Send one test of each form and confirm that it arrives.
5. Run the old address check again on the real domain.

## Good to know

- Event photos are large: the Duplex photo is 1.1 MB on wide screens. Phones already get a small copy.
- Job application files are limited to 3 MB (PDF, Word, text or image), because Vercel refuses requests over 4.5 MB.
- Page speed, measured 2026-12-14 in Chrome as a phone on slow 4G with a slow processor. "Main photo" is when the largest item of the first screen is drawn. The "after" column was measured on a local copy of the build.

  | Page | Main photo before | after | First load before | after |
  |---|---|---|---|---|
  | `/` | 11.8 s | 6.3 s | 3.1 MB | 1.4 MB |
  | `/reno/` | 6.7 s | 3.0 s | 5.1 MB | 0.9 MB |
  | `/blog/` | 22.1 s | 4.1 s | 10.2 MB | 1.0 MB |
  | `/detached-adu/` | 16.0 s | 3.1 s | 4.4 MB | 1.5 MB |
  | `/adu-models/` | 16.0 s | 5.5 s | 3.0 MB | 1.1 MB |
  | `/interior/` | 6.9 s | 4.5 s | 1.3 MB | 1.2 MB |

  Still heavy, because no smaller copy exists on the server: a 6.8 MB drawing on `/attached-adu/`, a 21 MB animated picture, the home page's phone photo (290 KB), about 50 small background pictures and about 110 PNG photos whose "small" copies are still up to 1.5 MB.
