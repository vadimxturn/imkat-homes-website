# E4: Follow-Up Recheck of Remaining "Not Confirmed" Cities

Date checked: `2026-12-16`. Branch: `antigravity/city-rules-2`.
No code or content files were changed. Only official city, county, or state pages that were actually opened and read are cited as confirmed; any page that returned HTTP 403, HTTP 502, or could not be opened is marked **`not confirmed`**.

---

## Summary Table (all 8 places from E4)

| # | City / County | What E4 asked to check | Result (`2026-12-16`) | Exact URLs tried |
|---|---|---|---|---|
| 1 | **Sacramento** | `Ord. No. 2026-0001`, `Res. No. 2026-0074`, HCD Aug 18, 2026 letter | **Partial (Historic ADU Design Standards PDF confirmed; Ord. 2026-0001 & HCD letter `not confirmed`)** — `cityofsacramento.gov` Historic ADU Design Standards PDF read in full (16 pages); `codelibrary.amlegal.com` returned `403`, `hcd.ca.gov` returned `403` (maintenance). | https://www.cityofsacramento.gov/community-development/planning/housing/accessory-dwelling-units/ADUDesignObjectiveStandards<br>https://www.cityofsacramento.gov/content/dam/portal/cdd/Planning/Historic-Preservation/4-Accessory%20Dwelling%20Unit%20Design%20Standards%20for%20Historic%20Properties.pdf<br>https://codelibrary.amlegal.com/codes/sacramentoca/latest/sacramento_ca/0-0-0-36106 (`403`)<br>https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units (`403`) |
| 2 | **Roseville** | HCD Jan 6, 2026 letter & May 2026 council update (`Ch. 19.60`) | **`not confirmed`** — `roseville.ca.us` returned `502`; `hcd.ca.gov` returned `403` (maintenance). | https://www.roseville.ca.us/government/departments/development_services/planning/accessory_dwelling_units (`502`)<br>https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units (`403`) |
| 3 | **Placer County** (Granite Bay, Penryn) | Aug 25, 2026 BOS vote on `PLN26-00038` (`§ 17.56.200`) | **`not confirmed`** — `placer.ca.gov` returned `403`. | https://www.placer.ca.gov/2414/Accessory-Dwelling-Units (`403`) |
| 4 | **Los Gatos** | Aug 4, 2026 Town Council vote on draft ADU ordinance | **Partial (20-page Draft Ordinance PDF confirmed; Aug 4 final vote `not confirmed`)** — `losgatosca.gov` ADU page & `ADU-Draft-Ordinance2026` PDF read in full (still watermarked `DRAFT` with blank adoption dates); `losgatos-ca.municodemeetings.com` is a JS SPA so minutes were not readable via HTTP fetch. | https://www.losgatosca.gov/2481/Accessory-Dwelling-Unit-Information (`200`)<br>https://www.losgatosca.gov/DocumentCenter/View/46194/ADU-Draft-Ordinance2026 (`200`)<br>https://losgatos-ca.municodemeetings.com/ (`200` SPA) |
| 5 | **Alameda** | Oct 2026 ordinance (`§ 30-5.18` / File `2026-6314`) | **`not confirmed`** — `alamedaca.gov` and `alameda.legistar.com` both returned `403`. | https://www.alamedaca.gov/Departments/Planning-Building-and-Transportation/Planning-Division/Accessory-Dwelling-Units (`403`)<br>https://alameda.legistar.com/LegislationDetail.aspx?ID=6962710&GUID=C42416DE-8D43-417A-B981-061099E44F3A (`403`) |
| 6 | **West Sacramento** | HCD Apr 7, 2026 letter (`§ 17.30.040`) | **`not confirmed`** — `cityofwestsacramento.org` and `hcd.ca.gov` both returned `403`. | https://www.cityofwestsacramento.org/government/departments/community-development/building-division/accessory-dwelling-units (`403`)<br>https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units (`403`) |
| 7 | **Vacaville** | HCD Feb 18, 2026 letter (`Ord. 2001` / `Ord. 2013`) | **`not confirmed`** — `cityofvacaville.gov` and `hcd.ca.gov` both returned `403`. | https://www.cityofvacaville.gov/government/community-development/planning-division (`403`)<br>https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units (`403`) |
| 8 | **Berkeley** | HCD June 16, 2026 letter (`Ch. 23.306`) | **`not confirmed`** — `hcd.ca.gov` returned `403` (maintenance). *(Berkeley's Aug 20, 2026 ADU Info Sheet PDF was already confirmed in E3.)* | https://www.hcd.ca.gov/policy-and-research/accessory-dwelling-units (`403`) |

---

## Newly Confirmed Details (`2026-12-16`)

### 1. City of Sacramento — Historic ADU Objective Design Standards (`16-page PDF`)
- **Source:** https://www.cityofsacramento.gov/content/dam/portal/cdd/Planning/Historic-Preservation/4-Accessory%20Dwelling%20Unit%20Design%20Standards%20for%20Historic%20Properties.pdf
- **What our page says now (`content/extra/city-details.json`):**
  - `where`: `"Central-city lots are smaller and some sit in historic districts, which adds design standards."`
  - `steps`: `"We start with the address: zoning, setbacks, trees, and whether the lot is in a historic district or an overlay that limits the number of ADUs."`
- **What the official source says:**
  - Applies to **detached ADUs** in historic districts and on landmark-designated properties, supplementing `City Code § 17.228.105.B` (and prevailing on conflict), while explicitly stating: `"local standards do not override state-mandated allowances under Government Code Section 66323."` (p. 3).
  - Alterations to primary historic structures (e.g., attached ADUs) or deviations from objective standards require discretionary **Site Plan and Design Review (SPDR)**.
  - **Key objective standards:** `30 ft` minimum separation from a contributing resource on lots `>100 ft` deep (`4 ft` on lots `≤100 ft` deep); alley-fronting detached ADUs must sit `≤5 ft` from the alley line with ≥2 operable windows, 1 ground-level operable door (no sliding doors facing alley), and paneled garage doors with glazed upper sections; height capped at `150%` of any adjacent/same-parcel contributing resource or landmark; width no wider than the contributing resource on the same parcel; wood or fiber-cement siding (no vinyl, aluminum, or T-1-11); no sliding windows or internal grids; no exposed exterior piping/conduit; ogee or round gutters in Central City; flush/low-profile roof-parallel solar.
- **Suggested addition for `where` / `steps`:**
  - Confirm in `where` / `steps` that Sacramento publishes objective design standards for detached ADUs in historic districts and on landmark properties (including `30 ft` separation on lots over `100 ft` deep, `≤5 ft` alley placement, and `150%` historic-neighbor height limit), while Government Code `§ 66323` by-right allowances still control; attached alterations to historic structures require Site Plan and Design Review.

### 2. Town of Los Gatos — 2026 Draft Ordinance (`20-page PDF`)
- **Source:** https://www.losgatosca.gov/DocumentCenter/View/46194/ADU-Draft-Ordinance2026 (linked on https://www.losgatosca.gov/2481/Accessory-Dwelling-Unit-Information)
- **What our page says now (`content/extra/city-details.json`):**
  - `permit`: `"A Los Gatos project is permitted by the Town of Los Gatos under Town Code Chapter 29, Division 7, Sections 29.10.305 through 29.10.365, adopted as Ordinance 2351 on November 21, 2023. ... A 2026 draft update has not been adopted."`
- **What the official source says:**
  - The linked PDF is still watermarked **`DRAFT`** with blank Town Council public-hearing and adoption dates (pp. 2, 20). The Town's ADU page still states the Planning Commission recommended approval on June 10, 2026 and the Town Council would review it on August 4, 2026. Final council vote outcome remains `not confirmed`.
  - **If/when adopted, the draft changes:** updates citations to Gov. Code `§§ 66310–66342`; adds `15`-business-day completeness review and `10`-day Planning Commission appeal; splits **Town-standard ADUs** (`Sec. 29.10.325`, `10%` FAR increase `800–1,200 sq. ft.`, `5 ft` separation from other structures, `4 ft` side/rear) from **By-right ADUs** (`§ 66323`, `Table 1-3`); sets detached height to `16 ft` (`18 ft` + `2 ft` pitch near transit; `18 ft` MF multistory) and `25 ft` or zone limit attached to 2-story primary; bars new balconies, rooftop terraces, and 2nd-story decks; updates **JADU owner-occupancy** to apply **only when sharing sanitation facilities** (`Sec. 29.10.330(g)`); and adds pre-2020 unpermitted unit amnesty (`Sec. 29.10.335`).
- **Suggested action for Session B:** Keep `"A 2026 draft update has not been adopted"` until the August 4, 2026 Council minutes in `losgatos-ca.municodemeetings.com` are checked in an interactive browser.
