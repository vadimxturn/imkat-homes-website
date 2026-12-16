# E3: City Rules Recheck & Sacramento County Repeal

> **Review (2026-12-16): do not apply the `detached` and `attached` suggestions in Part 1.** The county's Appendix A
> does keep the size cap, citing Gov. Code 66321(b)(3): "ADUs may not exceed the square footage of the existing primary
> dwelling" (a larger new unit makes the house the ADU). The sentence "it cannot be larger than the main house" on our
> 20 entries stays. The rest of Part 1 (repeal date, AR/AG zones, short-term rental and JADU rules) matches the source.

Date checked: `2026-12-16`. No code or content files were changed. Only official city, county, or state pages that were actually opened and read are cited as confirmed; any page that timed out or could not be opened is marked **`not confirmed`**.

---

## Part 1: Sacramento County ADU Ordinance Repeal (CONFIRMED)

Applies to all **7 unincorporated Sacramento County pages** in `content/extra/city-details.json`:
- `/cities/antelope-adu-builder/`
- `/cities/arden-arcade-adu-builder/`
- `/cities/carmichael-adu-builder/`
- `/cities/fair-oaks-adu-builder/`
- `/cities/orangevale-adu-builder/`
- `/cities/rio-linda-adu-builder/`
- `/cities/north-highlands-adu-builder/`

### Official sources opened (`2026-12-16`)
- **User Guide Appendix A — ADU & JADU Guidelines:** https://landuse.saccounty.gov/szc/userguide_apdxa/
- **Interim State Legislation Guide (Amended Jan 1, 2026):** https://landuse.saccounty.gov/szc/b_legguide/
- **Shelf Ready ADU Plans:** https://development.saccounty.gov/us/en/building-permits-inspection/news/shelf-ready-adu-plans-now-available.html
- **Housing & Infill Zoning Code Amendment article (Dec 2, 2026):** https://www.saccounty.gov/us/en/articles/2026-articles/saccounty-updates-housing-rules-and-adopts-long-term-plan-for-no.html

### Key verbatim wording from Appendix A
- Repeal date & reason (`A.1`):
  > "Appendix A is not an Ordinance. The ADU Ordinance for Sacramento County was formally repealed on October 22, 2026 as requested by the California Department of Housing and Community Development."
- Authority & state-law primacy (`A.1.A`):
  > "Pursuant to Section 6.8.2.F of the Zoning Code, in case of any conflict between this Appendix and State ADU law provisions, State law provisions shall prevail. Where silent, provisions here shall defer to State ADU law codified in CA GOV § 66310-66342, as may be amended from time to time."
- Ministerial review (`A.2.A`):
  > "The County has no discretionary process for review of ADU applications and only imposes ministerial review through building permits for ADUs as is required by State law."
- AR / AG zones excluded (`A.2.B`):
  > "No, ADUs and JADUs are not permitted in the Agricultural-Residential (AR) or Agricultural (AG) zones as they are not 'single-family residential' or 'mixed-use' zones." *(Footnote notes SB 9 options may apply in AR zones within urban census tracts.)*
- Short-term rental ban (`A.2.D` & AB 1154 guide):
  > "An ADU shall not be used for short-term rental/lodging purposes (30 days or less) unless it was legally permitted as an ADU prior to January 1, 2020. JADUs shall not be used for short-term rental/lodging purposes (30 days or less) in any circumstance."
- JADU owner-occupancy & deed restriction (AB 1154, `A.5.A` & `szc/b_legguide/`):
  > "JADUs with shared bathroom facilities within the primary dwelling are permitted subject to property owner occupancy on the subject property, a recorded deed restriction, a separate exterior entrance from the primary dwelling, and an interior entry provided to the main living area of the primary dwelling to access the shared bathroom facilities."

### What changes across the 7 unincorporated pages

| Field | What our 7 pages say now (`content/extra/city-details.json`) | What Sacramento County Appendix A says now (`2026-12-16`) | Suggested new text |
|---|---|---|---|
| `permit` | "permitted by Sacramento County under state ADU law and the county’s ADU and JADU Guidelines." | The county ADU ordinance was **formally repealed on October 22, 2026** at HCD's request. Appendix A is now administrative guidance; CA Gov. Code `§§ 66310–66342` controls on any conflict or silence. Review is ministerial by building permit only; deviation requests are prohibited. | "A `<Place>` project is permitted by Sacramento County under California state ADU law (Government Code Sections 66310 through 66342) and the county’s administrative Appendix A guidelines. Sacramento County formally repealed its local ADU ordinance on October 22, 2026 at the state’s request, so state law controls. Review is ministerial through a building permit, with no discretionary hearing." *(Keep each community's existing sewer/septic, flood, oak, and airport sentences.)* |
| `lot` (missing zone exclusion & JADU rule) | Does not mention AR/AG zone exclusion, minimum size, STR ban, or JADU owner-occupancy rule. | ADUs and JADUs are **not permitted in AR (Agricultural-Residential) or AG (Agricultural) zones** (SB 9 footnote for urban-census-tract AR). Minimum size is **150 sq. ft.** STRs (30 days or less) are barred for ADUs permitted on or after Jan 1, 2020 and always barred for JADUs. JADU owner-occupancy and deed restriction apply **only when sharing a bathroom** with the primary dwelling. | Add to `lot`: "ADUs and junior ADUs are allowed in residential and mixed-use zones, not in Agricultural-Residential (AR) or Agricultural (AG) zones. Minimum size is 150 sq. ft. Short-term rentals of 30 days or less are prohibited for ADUs permitted on or after January 1, 2020 and for all junior ADUs. A junior ADU needs owner-occupancy and a recorded deed restriction only when it shares a bathroom with the main house." |
| `lot` (stock plans) | "The county also publishes stock plans at 460, 870, 1,000, and 1,184 sq. ft." | Matches the Shelf Ready ADU Program: Model A1 Laurel (460 sq. ft., metal roof), Model A2 Willow (460 sq. ft., pitched roof), Model B Redwood (870 sq. ft., 2 BR), Model C Elderberry (1,000 sq. ft., 2 BR), Model D Magnolia (1,184 sq. ft., 3 BR). | Accurate as written; optionally name the five Shelf Ready models and note a Hold Harmless Agreement is required. |
| `detached` | "A new detached ADU may be up to 1,200 sq. ft., **and it cannot be larger than the main house.**" | **Conflict:** Appendix A (`A.4.A`) caps new detached ADUs at **1,200 sq. ft.** with **no** "cannot be larger than the main house" cap. Setbacks (`A.6.A`), heights (`A.6.B`: 16 ft / 18 ft near transit or matching roof pitch), and parking (`A.5.C`: 1 space over 800 sq. ft. unless exempt) match our pages. | Remove "and it cannot be larger than the main house." Add: "ADUs must stay outside recorded public easements." |
| `attached` | "The size is the greater of half the house, 850 sq. ft. for a studio or one bedroom, or 1,000 sq. ft. for two or more bedrooms. **It still cannot be larger than the house.**" | **Conflict:** Appendix A (`A.4.C`) sets attached size as the **greater of 50% of habitable primary sq. ft., 850 sq. ft. (studio/1 BR), or 1,000 sq. ft. (2+ BR)** with **no** "cannot be larger than the house" cap. Setbacks (4 ft) and height (25 ft or primary height, whichever is less) match our pages. *(Note: Fair Oaks and Orangevale also include "The exterior materials and roof are drawn to match the house" — not stated as a general requirement in Appendix A; verify whether any design rule remains after repeal.)* | Remove "It still cannot be larger than the house." Clarify "50 percent of the habitable floor area of the main house." On Fair Oaks and Orangevale, confirm or remove the exterior-matching sentence for state-exempt units. |
| `garage` | "The conversion can expand by up to 150 sq. ft., and only for the entry." | Matches `A.4.C`. Appendix A `A.4.B` also allows up to **150 sq. ft.** for ingress/egress on a JADU converted out of existing space. | Keep existing text; optionally note JADUs converted from existing space also allow up to 150 sq. ft. for ingress/egress. |
| `fees` | "County permit fees, SMUD work, and water or sewer connection charges are separate. State law does not allow an impact fee on an ADU of 750 sq. ft. of interior livable space or less. A larger unit can be charged in proportion to its size." | Matches Appendix A (`"ADUs greater than 750 square feet are subject to impact fees"`). School fee 500 sq. ft. rule is not separately stated in Appendix A. | Keep existing text. County contacts confirmed: Planning `(916) 874-6141` (`SacPlan@saccounty.gov`), Building `(916) 875-5296`, impact fees `dssgeneralinfovm@saccounty.gov`. |
| `steps` | "...submit it to Sacramento County." | Matches ministerial building permit workflow under Appendix A. | Add the AR/AG zoning check to step 1 (especially helpful on Rio Linda, Orangevale, and North Highlands/Antelope rural parcels). |

---

## Part 2: The 8 "Not confirmed" cities in `docs/city-details-check.md`

### Update after retry (`2026-12-16`)
- **`hcd.ca.gov` returned HTTP 403 — scheduled maintenance:** `"Site is temporarily unavailable. Scheduled maintenance is currently in progress. Please check back soon."` All 5 HCD review letters (`Sacramento`, `Roseville`, `West Sacramento`, `Vacaville`, `Berkeley`) therefore remain **`not confirmed`** until HCD returns online.
- **City of Sacramento (`CDD-0423`, Revised `01-29-2026`) — CONFIRMED (partial):** Opened and read the official ADU page (`https://www.cityofsacramento.gov/community-development/planning/housing/accessory-dwelling-units`) and downloaded/read the full 2-page `CDD-0423` handout (`https://www.cityofsacramento.gov/content/dam/portal/cdd/Building/Forms/CDD-0423_Accessory-Dwelling-Units-(ADU)-Handout.pdf`):
  - **Matches our page:** Two ADUs total per lot (attached or detached), combined detached max `1,200 sq. ft.` (excluding garages); attached greater of `50%` of primary or `850 sq. ft.` (studio/1 BR) / `1,000 sq. ft.` (2+ BR); free permit-ready ADU plans for City of Sacramento residents (`preapproved-adu-program-ab1332`).
  - **Useful additions confirmed in `CDD-0423`:** Building Division at `300 Richards Blvd., 3rd Floor, Sacramento, CA 95811` (`916-264-5011`); separate address request form (`CDD-0104`) and alley signage requirement; single water service connection per lot (`City Code § 13.04.070`, no separate meter tap required, submeter `(916) 808-1400`); optional `$164` fee estimate service (`CDD-0278`, `ezpermit@cityofsacramento.org`); fire sprinkler exemption for detached ≤`1,200 sq. ft.` or attached ≤`50%` and total ≤`3,600 sq. ft.` when main home is unsprinklered; 6 school districts listed (Elk Grove Unified, Twin Rivers Unified, Robla Elementary, Natomas Unified, Sacramento City Unified, San Juan Unified).
  - **Outdated wording on `CDD-0423` page 2 (still dated `09-19-2022`):** says impact fees waived for `"less than 750 ft²"` (state law exempts **750 sq. ft. or less**), omits the **500 sq. ft.** school-fee exemption, and says a wrecking permit must be obtained first (state law requires concurrent review for detached garage demolition with the ADU permit).
  - **Still `not confirmed`:** `Ord. No. 2026-0001` (Jan 13, 2026), `Res. No. 2026-0074` (Mar 24, 2026), and HCD's Aug 18, 2026 letter (`hcd.ca.gov` maintenance; `codelibrary.amlegal.com` & `adu.cityofsacramento.org` browser prompts timed out).
- **Other 7 cities:** Remain **`not confirmed`** (`hcd.ca.gov` down for maintenance; browser domain-approval prompts timed out after 60s for `roseville.ca.us`, `placer.ca.gov`, `adu.cityofsacramento.org`, and `codelibrary.amlegal.com`).

Per E3 rules, **no rule is marked confirmed from memory or search summaries**.

| # | City / County | Page(s) in `content/extra/city-details.json` | Item to verify (from `docs/city-details-check.md`) | Status | Official URLs to open next |
|---|---|---|---|---|---|
| 1 | **Sacramento** | `/cities/sacramento-adu-builder/` | Ordinance No. `2026-0001` (Jan 13, 2026), Resolution `2026-0074` (Mar 24, 2026), and HCD review letter of Aug 18, 2026 | **Partial** (`CDD-0423` Jan 29, 2026 confirmed; Ord/Res & HCD letter `not confirmed` — `hcd.ca.gov` maintenance) | `https://codelibrary.amlegal.com/codes/sacramentoca/latest/sacramento_ca/0-0-0-36106`, `https://www.cityofsacramento.gov/community-development/planning/housing/accessory-dwelling-units/ADUDesignObjectiveStandards`, `https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units` |
| 2 | **Roseville** | `/cities/roseville-adu-builder/` | HCD review letter of Jan 6, 2026 and whether May 2026 council ordinance amendment to Chapter 19.60 was adopted | **`not confirmed`** (`roseville.ca.us` permission prompt timed out; `hcd.ca.gov` maintenance) | `https://www.roseville.ca.us/` (ADU page & Ch. 19.60), `https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units` (Jan 6, 2026 letter) |
| 3 | **Placer County** (Granite Bay, Penryn) | `/cities/granite-bay-adu-builder/`, `/cities/penryn-adu-builder/` | Board of Supervisors vote on Aug 25, 2026 for Zoning Text Amendment `PLN26-00038` (County Code `§ 17.56.200`) | **`not confirmed`** (`placer.ca.gov` permission prompt timed out) | `https://www.placer.ca.gov/` (Aug 25, 2026 BOS minutes / adopted ordinance) |
| 4 | **Los Gatos** | `/cities/los-gatos-adu-builder/` | Town Council vote on Aug 4, 2026 for draft ADU ordinance (Ch. 29, Div. 7). Current page still states `"A 2026 draft update has not been adopted."` | **Partial (city page live `2026-12-16`)** — `losgatosca.gov` still lists it as a draft update (`"Planning Commission ... June 10, 2026. The Town Council will review the draft ordinance at its meeting of August 4, 2026."`); final vote not yet posted there. | `https://www.losgatosca.gov/2481/Accessory-Dwelling-Unit-Information`, `https://www.losgatosca.gov/DocumentCenter/View/46194/ADU-Draft-Ordinance2026` |
| 5 | **Alameda** | `/cities/alameda-adu-builder/` | October 2026 ordinance amendment to `§ 30-5.18` (e.g., AB 1033 condo conversions / STR ordinance) | **`not confirmed`** (not opened after consecutive prompt timeouts) | `https://www.alamedaca.gov/` (City Council Oct 2026 minutes / `§ 30-5.18`) |
| 6 | **West Sacramento** | `/cities/west-sacramento-adu-builder/` | HCD review letter of April 7, 2026 (`§ 17.30.040`) | **`not confirmed`** (`hcd.ca.gov` maintenance) | `https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units` (Apr 7, 2026 letter), `https://www.cityofwestsacramento.org/` |
| 7 | **Vacaville** | `/cities/vacaville-adu-builder/` | HCD review letter of Feb 18, 2026 (`Ord. No. 2001` / `Ord. No. 2013`, `§ 14.09.270.040`) | **`not confirmed`** (`hcd.ca.gov` maintenance) | `https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units` (Feb 18, 2026 letter), `https://www.cityofvacaville.gov/` |
| 8 | **Berkeley** | `/cities/berkeley-adu-builder/` | HCD review letter of June 16, 2026 asking for changes to `Ch. 23.306` | **Partial (Aug 20, 2026 PDF confirmed)** — `ADU Info Sheet_v2026-08-20 FINAL.pdf` read in full; HCD June 16 letter itself `not confirmed` (`hcd.ca.gov` maintenance). | `https://berkeleyca.gov/sites/default/files/ADU%20Info%20Sheet_v2026-08-20%20FINAL.pdf`, `https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units` |

### Newly confirmed details — Los Gatos & Berkeley (`2026-12-16`)

#### Los Gatos (`https://www.losgatosca.gov/2481/Accessory-Dwelling-Unit-Information`)
- Town page verbatim status: `"The Town is in the process of updating its Accessory Dwelling Unit (ADU) ordinance. The Planning Commission reviewed the Draft Ordinance and made a recommendation of approval to the Town Council on June 10, 2026. The Town Council will review the draft ordinance at its meeting of August 4, 2026."`
- Consistent with our current page saying `"A 2026 draft update has not been adopted."` Final council vote outcome is not posted on that page.
- Useful additions confirmed: **AB 1332 ADU Plans Gallery** (`townoflosgatos.aduaccelerator.org`) — `"modifications or customizations to pre-approved ADU plans are not allowed, regardless of how minor the changes are."`; Planning `(408) 354-6874`; Building `Building@LosGatosCA.gov` / `(408) 354-6876`.

#### Berkeley (`https://berkeleyca.gov/sites/default/files/ADU%20Info%20Sheet_v2026-08-20%20FINAL.pdf`, v. `8/20/2026`)
- **All existing figures on our Berkeley page match:** `1,200 sq. ft.` / `25 ft` outside Hillside Overlay; `850` (studio/1 BR) or `1,000 sq. ft.` (2+ BR) / `20 ft` detached inside Hillside Overlay; `25 ft` or existing building height (whichever is lower) attached inside Hillside Overlay; `4 ft` rear/interior-side/street-side setbacks; no parking required; `$250` zoning plan check; `$500` neighbor notice (mailed within 10 working days); BUSD school fee over `500 sq. ft.`.
- **Important missing rules to consider adding:**
  - **ADU condominium subdivision / separate sale (`BMC Chapter 21.29`):** Allowed ministerially (≤10 total condo units on lot; JADUs ineligible; tenant protections apply for Covered Rental ADUs).
  - **JADU owner-occupancy:** Required **only** when sharing sanitation facilities with the primary dwelling (not required with separate sanitation or qualified agency/nonprofit ownership).
  - **Minimum ADU size:** `190 sq. ft.`
  - **Lot coverage & GFA exclusion:** Up to `800 sq. ft.` excluded (`BMC 23.106.020(B)(5)` / `23.106.030(B)(6)`).
  - **Roof decks & projections:** Roof decks permitted (Hillside Overlay allows +`9 ft` solely for rooftop access and protective railings, `BMC 23.306.030(D)`); architectural projections `2 ft` into front/side setbacks outside H Overlay (keeping `2 ft` from lot line), not permitted in H Overlay.
  - **Addresses & deed restrictions:** Separate address required for ADU (Address Assignment Request); JADUs cannot have a separate address. Short-term rentals barred except qualifying pre-April 1, 2017 ADUs (`BMC 23.314.040(D)`). `$500` Zoning Officer fee to rescind/replace old owner-occupancy Notices of Limitation.
  - **Multifamily:** Existing MF allows up to `8` detached/new ADUs (not exceeding existing unit count) + at least 1 interior ADU up to `25%` of existing units; proposed MF allows `2` new ADUs.
  - **Contact:** Planning and Development, `1947 Center St, 2nd Floor, Berkeley, CA 94704`, `planning@berkeleyca.gov`, `(510) 981-7410`.

### Snapshot of current text to compare once remaining pages are approved/opened
- **Sacramento:** Says `"Under the city’s local ordinance, a lot can have up to two ADUs"` + `§ 66323` sentence; detached combined max `1,200 sq. ft.`; attached greater of half / `850` / `1,000 sq. ft.`. Does not mention `Ord. 2026-0001` or `Res. 2026-0074` historic rules.
- **Roseville:** Cites `Chapter 19.60`, `850 / 1,000 sq. ft.` livable cap, `4 ft` setbacks, `16 / 18 + 2 ft` height, April 21, 2021 fee policy.
- **Placer County (Granite Bay, Penryn):** Cites `§ 17.56.200`, `850 / 1,200 sq. ft.` cap, `§ 66323` combo, `4 ft` setbacks, `16 / 18 / 20 ft` height. If `PLN26-00038` was adopted on Aug 25, 2026, update the code reference and any changed unit-count/design/fee text.
- **Los Gatos:** Cites `Ord. 2351` (`Nov 21, 2023`) and explicitly says `"A 2026 draft update has not been adopted."` Must be updated if the Aug 4, 2026 council meeting adopted it.
- **Alameda:** Cites `§ 30-5.18`, `1,200 sq. ft.`, `18 + 2 ft` height, `4 ft` side/rear, `5 ft` street-side, no impact fee, no mention of AB 1033 condo sale or Oct 2026 STR ordinance.
- **West Sacramento:** Cites `§ 17.30.040`, `850 / 1,000 sq. ft.` (`1,200 sq. ft.` over 1 acre), `4 ft` setbacks, state-law height defaults.
- **Vacaville:** Already cites `Ord. No. 2013` (`Feb 10, 2026`), `§ 14.09.270.040`, `1,200 sq. ft.` detached, `31`-day minimum rental; `fees` is only one placeholder sentence (`"Permit fees and utility work are separate from our build price."`).
- **Berkeley:** Cites `Ch. 23.306`, `1,200 / 25 ft` outside Hillside Overlay, `850/1,000 / 20 ft` inside Hillside Overlay, `$250` zoning plan check, `$500` neighbor notice, BUSD fee over `500 sq. ft.`.
