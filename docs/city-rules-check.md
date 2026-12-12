# City Rules & Fees Check (Task C1)

Branch: `session-c/city-rules`
Data file checked: `content/extra/cities.json` (first 10 of 130 cities)
Date started: 2026-12-12

No changes were made to `content/extra/cities.json` in this batch because no rule or fee claim was contradicted by an official city, county, or state source. Items where a specific local code number or threshold could not be confirmed verbatim from an official page are noted below as `not confirmed`.

| City | What was checked | Old text | New text | Source link | Date checked |
|------|------------------|----------|----------|-------------|--------------|
| Alamo | Unincorporated status; Contra Costa County handles ADU permits (Ch. 82-24). No specific size/height/fee numbers claimed in text. | (no change) | (no change) | https://www.contracosta.ca.gov/ | 2026-12-12 |
| Albany | City of Albany, AMC §20.20.080: 60-day ministerial review & deemed approved; deed restriction recorded before final inspection; JADU 500 sq. ft.; attached/detached 850 sq. ft. (≤1 BR) / 1,000 sq. ft. (>1 BR); detached height 20 ft; attached height 25 ft / 28 ft matching roof pitch; side/rear setbacks 3 ft; state impact-fee exemption <750 sq. ft. Exact 15 ft front setback and 6 ft building separation (for >800 sq. ft.) figures: **not confirmed** verbatim from eCode360 text. | (no change) | (no change) | https://www.albanyca.gov/ ; https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units | 2026-12-12 |
| Angwin | Unincorporated status; Napa County planning/building handles ADUs. No specific size/height/fee numbers claimed in text. | (no change) | (no change) | https://www.napacounty.gov/ | 2026-12-12 |
| Ashland | Unincorporated Alameda County, Zoning Ordinance Ch. 17.55: ministerial review; >30-day rental term; JADU owner-occupancy only when sharing a bathroom (AB 1154); single-family 1 new ADU + 1 conversion + 1 JADU (≤500 sq. ft.); detached 850 sq. ft. (≤1 BR) / 1,200 sq. ft. (2+ BR); attached 50% up to 850/1,000 sq. ft. (850 sq. ft. guaranteed); multifamily detached max 8 or existing units (SB 1211); park dedication fee exempt <750 sq. ft. & JADUs; detached height 16 ft / 18 ft near transit / 20 ft matching roof pitch; attached 25 ft or zone limit; side/street-side/rear setbacks 4 ft; 150 sq. ft. entry expansion. | (no change) | (no change) | https://www.acgov.org/ ; https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units | 2026-12-12 |
| Atherton | Incorporated Town of Atherton; own ADU permitting and Heritage Tree Ordinance (Ch. 8.10). Text accurately states tree protection can influence site planning. (Note: under state law, ADUs ≤800 sq. ft. and JADUs ≤500 sq. ft. have exemptions from strict local tree hurdles.) | (no change) | (no change) | https://www.ci.atherton.ca.us/ | 2026-12-12 |
| Bay Point | Unincorporated status; Contra Costa County handles ADU permits (Ch. 82-24). No specific size/height/fee numbers claimed in text. | (no change) | (no change) | https://www.contracosta.ca.gov/ | 2026-12-12 |
| Belmont | Incorporated City of Belmont; own planning/building ADU process; hillside constraints. City also offers a pre-approved ADU design program. No specific size/height/fee numbers claimed in text. | (no change) | (no change) | https://www.belmont.gov/ | 2026-12-12 |
| Belvedere | Incorporated City of Belvedere (BMC Ch. 19.79); own planning/building ADU process; waterfront/island/hillside conditions. No specific size/height/fee numbers claimed in text. | (no change) | (no change) | https://www.cityofbelvedere.org/ | 2026-12-12 |
| Blackhawk | Unincorporated community in Contra Costa County (Ch. 82-24); HOA/architectural guidelines still apply (cannot outright ban ADUs under state law). Text says "The appropriate permitting authority depends on the property’s jurisdiction" — vague but not factually wrong. **Copy typos flagged below (not changed per C1 rule).** | (no change) | (no change) | https://www.contracosta.ca.gov/ | 2026-12-12 |
| Boyes Hot Springs | Unincorporated Sonoma County, Zoning Code §26-24-020: single-family new ADU up to 1,200 sq. ft.; lot coverage applies only over 800 sq. ft.; up to 800 sq. ft. may sit in front setback; 4 ft side/rear setbacks; height limit 35 ft; ministerial review, 60-day clock; Permit Sonoma address 2550 Ventura Avenue; Sonoma Valley Fire District; state exemptions (impact fee <750 sq. ft., school fee <500 sq. ft.). | (no change) | (no change) | https://permitsonoma.org/ ; https://www.sonomavalleyfire.org/ ; https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units | 2026-12-12 |

## Non-rule issues flagged for review (not edited)

- **Blackhawk** (`/cities/blackhawk-adu-builder/`):
  - `intro`: typo `"MKAT designs, permits, and builds ADUs in Blackhawk..."` (missing leading `I` in `IMKAT`).
  - `options[2].text` (`Garage conversions`): duplicates the `Attached ADUs` text word-for-word instead of describing garage conversions.
- **Blackhawk** (`trusted`): could be tightened to state directly that Blackhawk is unincorporated Contra Costa County (permitted under County Code Chapter 82-24), matching Alamo and Bay Point.

## Build check

`npm run build` passed on 2026-12-12 (Next.js 15.5.29, 733/733 static pages generated).
