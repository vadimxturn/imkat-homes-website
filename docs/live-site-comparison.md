# Live WordPress site compared with this site

Checked on 2026-12-14. Every published address of the six WordPress sites (main, `/reno/`, `/sacramento/`, `/bay-area/`,
`/san-jose/`, `/walnut-creek/`) was listed from the sitemaps and the public page lists, opened on this site, and the text of
each pair of pages was compared.

## Result

- 1,827 old addresses tested. All of them open a page here, directly or through a redirect.
- No page here loads a file from the old WordPress server.

## Added

| What | Where |
|---|---|
| 11 city pages that only existed on the office sites: Alum Rock, Burbank, Diablo, East Foothills, Fruitdale, Lexington Hills, Los Altos Hills, Monte Sereno, San Martin, Stanford, Travis AFB | `content/extra/cities.json` |
| "What You Can Build in <city>" on 55 city pages: code section, sizes, setbacks, height, fees and neighborhoods, from the office sites' own city pages | `content/extra/city-details.json`, `lib/cityDetails.js` |
| Pool house pages for San Jose and Walnut Creek | `content/local/san-jose.json`, `content/local/walnut-creek.json` |
| Redirects: two expired offers, two old Reno landing pages, page 2 and up of old lists, the old sitemap address, Saratoga | `redirects.mjs` |

## Fixed in the text

- "adu-retirement home", "adu-retirement plan" and similar now say "retirement". A search and replace on WordPress caused it, and
  the live site still has it.
- Wrong or broken sentences in the live city text were not copied: the Arden-Arcade page named Antelope, and the Hayward page was
  a copy of Fremont. **Hayward has no local rules section until there is text for Hayward.**
- Antelope, Arden-Arcade, Carmichael, Fair Oaks, Gold River, North Highlands, Orangevale, Rio Linda and Vineyard: the live site
  still cites the county's own ADU ordinance, which Sacramento County repealed on October 22, 2026. Here they follow state law and
  the county's guidelines, like the other county pages.

## Left as it is, on purpose

- Citrus Heights, Danville, Davis, Dublin, El Dorado Hills, Folsom, Fremont, Oakland, Pleasanton, Rocklin and Santa Clara already
  have their own rules text with figures on the main page, so they did not get a second one.
- American Canyon, Benicia, Daly City, Dixon, Fairfield, Mill Valley, Napa, Novato, Pacifica, Redwood City, San Mateo, San Rafael
  and Walnut Creek had no figures on the live site either.
- Parkway (`/sacramento/cities/parkway-adu-builder/`) is an empty page on the live site. It opens the list of cities.
- Other page text that differs is the new copy written for this site.

## To check or decide

- The city rules were checked on December 14, 2026: see `city-details-check.md`. All 55 against state law, seven against the city's or county's own text. Nine places may have newer rules that a person has to confirm.
- Ad and visitor tracking (Google Tag Manager, CallRail, Ahrefs, Cloudflare, Trustindex) runs on the live site and not here. On hold.
