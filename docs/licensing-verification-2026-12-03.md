# State licensing data — re-verification, 2026-12-03

First annual re-check of `src/content/state-licensing.ts`, as called for in
`docs/remediation-report-2026-09-20.md` (item 5: 24 of 29 states had not been
checked against a source). Every one of the 64 trade/home-improvement entries
was checked against its `sourceUrl` (or, where that page was dead or silent,
one further official page on the same government domain, which is now the
`sourceUrl`). Three parallel review passes, all fetches on 2026-12-03.

| Result | Count | Meaning |
|---|---:|---|
| Confirmed | 28 | Source supports every claim; no change |
| Minor | 26 | Dead or generic URL, renamed agency, vague scope wording — corrected |
| Wrong | 7 | A level/scope/note was materially wrong — corrected (below) |
| Unverifiable | 3 | Source unreachable on the day; kept with `verified: V_PRIOR` (2026-09-20) |

No `level` value was wrong anywhere. Every substantive defect was in `scope`,
`note`, `body` or `sourceUrl`.

## The 7 substantive corrections

| State | Entry | Was | Now | Source |
|---|---|---|---|---|
| California | electrician, plumber | "any job of $500 or more" | $1,000 or more, or any job needing a permit or hired workers — raised from $500 on 2025-01-01 (AB 2622) | cslb.ca.gov press release on AB 2622 |
| South Carolina | electrician, plumber | "over $200 requires a residential specialty registration or license" | over **$500** requires a Residential Electrician / Residential Plumber License; commercial over $10,000 via the Contractor's Licensing Board | llr.sc.gov/res/reselectric.aspx, resplumber.aspx |
| Maryland | plumber | scope "statewide" | statewide **except Baltimore County and the WSSC area**, which issue their own plumbing licenses and code | labor.maryland.gov/license/pl/ |
| Ohio | homeImprovement | "Ohio Attorney General, Home Construction Service Supplier registration" | No statewide registration exists; AG enforces the HCSSA (new-home contracts > $25,000) and the Consumer Sales Practices Act; many cities license locally | ohioattorneygeneral.gov consumer tips, Home Improvement |
| Pennsylvania | homeImprovement | "deposits over $1,000 are capped at one-third" | on contracts **over $5,000** the deposit is capped at one-third plus special-order materials named in the contract | AG Act 132 (HICPA) guide §517.9(10) |

## Minor corrections applied (26)

- **Permanent redirects followed** (NJ → dca.njoag.gov, Utah → commerce.utah.gov/dopl/…, Oregon, Washington L&I, NC) after running `npm run check-licensing-urls`.
- **Dead or moved URLs replaced**: CA homeImprovement, FL (both; now www2.myfloridalicense.com), GA (both; sos.ga.gov restructure), IL electrician (Chicago DOB licensing page), KY (both; division pages), LA electrician (lslbc.gov), LA plumber (spbla.com), MD (all three; labor.maryland.gov), MA homeImprovement, MI (both), MN plumber, NV (both; nvcontractorsboard.com), NY (both; new DOB page paths), PA (all three; AG registration page), TN (both; LLE/LLP pages), UT (both; commerce.utah.gov).
- **Agency renames**: Maryland State Board of **Electricians** (was "Master Electricians"); Utah **Division of Professional Licensing** (DOPL); Michigan BCC **Licensing Section** (no "Electrical/Plumbing Division" exists); Georgia State Construction Industry Licensing Board **divisions**; Massachusetts **OCABR** HIC program; Louisiana **State Plumbing Board of Louisiana**.
- **Scope/note tightened**: KY electrician ("required at every level" → the actual license classes); NV (permit-or-$1,000 repair/maintenance wording per the statute); TN (Division of Fire Prevention jurisdictions; LLP $500 maintenance exemption); MI electrician (Detroit licenses locally); LA electrician ($7,500 home-improvement registration note); NJ homeImprovement (2024 Act converting registration to licensure).

## Things to re-check on a date

- **Louisiana plumbing moves to the LSLBC on 2027-01-01** (Act 908 of 2026). Update `body` and `sourceUrl` in January 2027.
- **New Jersey** home-improvement registration is being converted to licensure under P.L.2023 c.237; wording will need updating once the Division of Consumer Affairs publishes the licensing rules.

## Unverifiable on 2026-12-03 (kept at the prior date)

- Missouri electrician — pr.mo.gov electrical-contractors page unreachable (4 tries).
- Missouri plumber — source is the agency home page and silent; the boards list shows no plumbing board, which is consistent with `local`.
- New Jersey plumber — njconsumeraffairs.gov/plu/ returned a client error (4 tries).

## Method note

Nothing in this pass changes the page templates. `licensingSentence()` still
generates the copy from these fields, and each state page prints the entry's
`verified` date. Next re-check due December 2027, or sooner for the two dated
items above. A plain HEAD request on every `sourceUrl` would have caught 18 of
the 26 minor items without reading a page — worth adding to the content-qa
script.
