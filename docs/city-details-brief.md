# C11: local ADU rules for the 23 city pages that have none

55 city pages show a section "What You Can Build in <city>" with that city's own rules. These 23 pages only have general text.
Write the same section for them, from official sources only.

Read two finished examples first: `/cities/livermore-adu-builder/` and `/cities/berkeley-adu-builder/` in
`content/extra/city-details.json`, and how they look on https://imkat-homes-website.vercel.app/cities/livermore-adu-builder/

## Files you may change

- `content/extra/city-details-new.json` (new file, same format as `city-details.json`). It is not shown on the site. Session B
  reviews it and moves the text over.
- `docs/city-details-sources.md` (new file)

Do not edit `content/extra/city-details.json`, `lib/` or anything else.

## Cities, in this order

1. Walnut Creek, Contra Costa County: `/cities/walnut-creek-adu-builder/`
2. Hayward, Alameda County: `/cities/hayward-adu-builder/`
3. Stockton, San Joaquin County: `/cities/stockton-adu-builder/`
4. American Canyon, Napa County: `/cities/american-canyon-adu-builder/`
5. Benicia, Solano County: `/cities/benicia-adu-builder/`
6. Capitola, Santa Cruz County: `/cities/capitola-adu-builder/`
7. Daly City, San Mateo County: `/cities/daly-city-adu-builder/`
8. Dixon, Solano County: `/cities/dixon-adu-builder/`
9. Fairfield, Solano County: `/cities/fairfield-adu-builder/`
10. Grass Valley, Nevada County: `/cities/grass-valley-adu-builder/`
11. Lodi, San Joaquin County: `/cities/lodi-adu-builder/`
12. Manteca, San Joaquin County: `/cities/manteca-adu-builder/`
13. Mill Valley, Marin County: `/cities/mill-valley-adu-builder/`
14. Napa, Napa County: `/cities/napa-adu-builder/`
15. Novato, Marin County: `/cities/novato-adu-builder/`
16. Pacifica, San Mateo County: `/cities/pacifica-adu-builder/`
17. Redwood City, San Mateo County: `/cities/redwood-city-adu-builder/`
18. San Mateo, San Mateo County: `/cities/san-mateo-adu-builder/`
19. San Rafael, Marin County: `/cities/san-rafael-adu-builder/`
20. Santa Cruz, Santa Cruz County: `/cities/santa-cruz-adu-builder/`
21. Scotts Valley, Santa Cruz County: `/cities/scotts-valley-adu-builder/`
22. Tracy, San Joaquin County: `/cities/tracy-adu-builder/`
23. Watsonville, Santa Cruz County: `/cities/watsonville-adu-builder/`

## What to write

One entry per page address, with these 8 keys, in this order:

| Key | What it says |
|---|---|
| `permit` | Which office issues the permit, the exact code section or chapter, ministerial review, the 60-day limit, recorded restrictions |
| `where` | Real neighborhoods inside the city, and which nearby places are NOT in the city and who permits there |
| `lot` | How many ADUs and junior ADUs fit on one single-family lot |
| `detached` | Largest size, height, side, rear and front setbacks, parking |
| `attached` | Largest size, height, setbacks, entrance |
| `garage` | Garage or other existing building turned into an ADU: setbacks, the 150 sq. ft. entry addition, replacement parking |
| `fees` | What is charged and what is not |
| `steps` | What happens from the address to move-in, with the city's own office |

Plain sentences, 3 to 10 per key. No headings, lists or links inside the text. Write "sq. ft." and "ft" like the examples.

## Rules

1. **Official sources only:** the city's website, its municipal code, the city's ADU handout, HCD (hcd.ca.gov) or the
   California Government Code (leginfo.legislature.ca.gov). No builder blogs, news sites, AI answers or search summaries.
2. **Open the page and read it.** If you cannot open it, the fact does not go in the text. Write "not confirmed" in the sources file.
   Leaving something out is fine. Guessing is not.
3. In `docs/city-details-sources.md`, one table per city: the fact, the exact words from the source in quotes, the link to that
   exact page or section (never a home page), and the date you opened it. Every number in the text needs a row.
4. Where a city's code is stricter than state law, say what the code says and that state law controls.
5. State rules to keep right: a junior ADU is up to 500 sq. ft. inside the house. Impact fees are not charged on an ADU of
   750 sq. ft. of interior livable space or less. The decision is due within 60 days of a complete application. A city cannot block
   an 800 sq. ft. unit with 4 ft side and rear setbacks.
   The owner has to live on the property for a junior ADU only when that unit shares a bathroom with the house. No school fee under
   500 sq. ft. State law also lets one lot combine a conversion, a detached unit of up to 800 sq. ft. and a junior ADU (Section 66323).
   Check whether the city adopted new ADU rules in 2026: several did.
6. Do not write about prices, rent, financing, the number of homes IMKAT built there, or anything about IMKAT that is not in the examples.
7. Do not copy sentences from another city's entry and only change the name. If a fact is not confirmed for this city, leave it out.

## How to work

- Folder: `/Users/antonio/Desktop/imkat-homes-reno-blog`, branch `session-c/city-details`. Do not switch branches, push or merge.
- Commit after every 3 cities, with the sources.
- After the first 3 cities, stop and tell the user, so session B can check the quality before you go on.
- Before the last commit, run `npm run build` and write in the sources file whether it passed.

## Review of the first 9 cities (session B, December 14, 2026)

The sources table is very good: keep doing it exactly like that. The 9 texts are corrected and on the site
(`content/extra/city-details.json`). Compare yours with the published ones, then write the other 14 the same way:

1. **Length: 500 to 700 words per city in total.** The drafts had 800 to 1,230. Keep what a homeowner needs. Leave out code paragraph
   numbers, meter sizes, appeal periods and building-code details.
2. **No research notes in the text.** Never write "could not be opened", "not confirmed", "during research", "the PDF was not readable".
   Those go in `docs/city-details-sources.md` only. If a fact is missing, leave the sentence out.
3. **Do not explain conflicts** ("the code still cites older numbering"). Write the rule that applies today.
4. **An old local code is not the rule.** If a city's code is from before 2020, look for the city's ADU handout first. Daly City was
   written from its 2017 code, but its own guide says state law replaced it.
5. **If a PDF is a scan,** take a screenshot of each page and read it. Do not skip it.
6. **Check that each neighborhood is really inside the city.** Lincoln Village is county land, not Stockton.
7. No email addresses or phone numbers.
8. Commit only. Do not push and do not merge into `main`: session B does that after the check.
