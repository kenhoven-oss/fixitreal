# Fable strategic review, 22 Dec 2026 — plan for Opus

Full review (data, evidence, rulings): Claude doc "Strategic SEO and revenue review: HomeRepairPlanner and FixItReal, 22 Dec 2026", https://claude.ai/artifact/PMAvUPisUE95fxaTw9dND1. Read it before starting any task below.

## Bottom line
FixItReal: 1,259 Google clicks in 28 days to 22 Dec (574 before), position 12.2, 43% of clicks from AI Overviews; ~8 Networx leads and $14. The problem is conversion, not traffic. HomeRepairPlanner: ~10 clicks of its own, position 48.8, domain rank 0, 11 of 12 referring domains spam. HRP needs links and time, not pages.

## Tasks, in order (one branch each; Fable plan first where prices, safety text or page structure change)
| # | Site | Task | Measure, 28 days after release |
|---|---|---|---|
| 1 | FIR | "Get 3 quotes" CTA beside the price box on every /costs page, scrolling to the existing form (`quote_cta_click` exists) | Form interactions per 1,000 visits: 4 → 10+ |
| 2 | FIR | Inline quote form on /advice/water-leak-detection, /what-is-this/valve-near-water-heater, /advice/seized-water-shutoff-valve, /advice/exterior-outlet-no-gfci, /diy-or-hire/gfci-outlet, /costs/electrician-hourly; never inside safety steps | Form views on those pages: 0 → 150+ |
| 3 | FIR | Title/description tests: garbage disposal, smoke detector, leak detection, electrician service call; one page per 14 days; roll back if position drops 2 | CTR per page +1/3, position not down >1 |
| 4 | FIR | 4 Jan outreach batch (8 emails, scheduled); footer + claim check on the other 25 drafts; Ken approves each send; ken@homerepairplanner.com only | 10 new referring domains, spam score <20, by 1 Mar |
| 5 | FIR | Three category-specific Networx forms (water and mold: Restoration/Remediation + Mold Remediation + Plumbing; electrical: Electrical only; drywall), created by Ken or with his approval in the Networx form editor; wire each page's form ID in front matter. Never change the consent wording or forms 8224/8225 | Unmatched share under 30%; matched leads per month 1 → 4+ |
| 6 | FIR | Drain snakes: product boxes above the type guide, 14-day test, affiliate links unchanged | Amazon clicks per visit +50%, position held |
| 7 | HRP | Federal Pacific: three more cities with electricians' published prices, only if the 21 Dec update moved the San Francisco queries at the 11 Jan check | Each city query inside top 20 |
| 8 | Both | Rulings in PORTFOLIO_KEYWORD_OWNERSHIP.md: sump pump battery backup head-to-head (FIR 22.1 vs HRP 25.6) and FIR's /costs/plumber-hourly-rate-canada (10,820 impressions, position 22.6, Canadian query) | Written ruling; no page change before it |

Release order: 1, 2, 4 week of 4 Jan; 3 and 6 after the 11 Jan and 19 Jan checks; 5 when Ken opens the dashboard; 7 and 8 after 11 Jan. First full read of all measures 1 Feb 2027.

## Do not
- Edit FIR pages inside a measurement window: AC replacement, water heater comparison, shutoff valves, pressure gauges (changed 21 Dec; check 11 Jan); leak detection, garbage disposal, open hot outlet, drain snakes (changed 22 Dec; check 19 Jan).
- Build HRP calculators for "X replacement cost" head terms (positions 73–80 against Angi, Homewyse, Fixr) or location pages.
- Change any HRP page before the 11 Jan check.
- Add a page on either site whose main query the other site ranks for inside the top 30 (read Search Console first).

## Needs Ken
Networx: create the three category forms (task 5); Amazon Associates Nov–Dec earnings; Google Workspace renewal before 31 Dec (4 Jan emails depend on it); Windsor.ai paused on the free plan (check Facebook posting before paying).

## Networx account, read 22 Dec 2026 (payouts and December leads)
December: 9 leads, 1 matched ($14, drywall patching, ZIP 73012), 5 unmatched (no buyer in that ZIP: leak detection x2, exhaust fan, wiring, handyman), 2 disqualified, 1 call. November: 1 test lead, disqualified. Both live forms (8224 FixItReal, 8225 HRP) show the visitor all 43 categories. Garbage disposal has no Networx task.

Value per lead sent = average payout x share of US ZIPs with a buyer (demand file, 21 Dec, 1,228,536 rows, `/home/claude/work/nx/demand.csv` in the Claude workspace):

| Task | ZIP coverage | Avg payout | Value per lead sent |
|---|---|---|---|
| Storm/Water Restoration | 73% | $73 | $53 |
| Mold Remediation | 63% | $57 | $36 |
| French Drains | 76% | $25 | $19 |
| Electrical Panel Upgrade | 43% | $29 | $12 |
| Drywall Repair/Patching | 63% | $16 | $10 |
| Heat Pump Install | 28% | $32 | $9 |
| Central A/C Install | 28% | $27 | $8 |
| Electrical Wiring/Rewiring | 39% | $19 | $7 |
| Switches/Outlets - Install | 41% | $15 | $6 |
| Plumbing (general) | 22% | $25 | $6 |
| Water Heater - Install/Replace | 25% | $18 | $4 |
| Wired Smoke Detector | 40% | $11 | $4 |
| Exhaust Fan - Install | 36% | $11 | $4 |
| Plumbing Leak Detection/Repair | 23% | $14 | $3 |
| Sump Pump | 20% | $12 | $2 |
| Handyman | 17% | $12 | $2 |

Consequences: water-damage and mold pages get the form at the top and leak/water-leak pages offer the restoration path explicitly; plumbing and electrical pages keep the form but expect $3–$7 per lead; the garbage disposal page is affiliate/ad revenue, not leads.

## Deployed 22 Dec 2026 (tasks 1, 2, 5)
- Networx forms created: 8414 water damage/leaks/mold (Restoration, Mold, Plumbing), 8415 electricians (Electrical), 8416 drywall (Drywall); all `custom_id=fixitreal`. Form 8224 stays the default.
- FixItReal PR #184, merged as `3a21088`, production verified 22 Dec: "Get free quotes" button under the first price box on 21 `/costs/*` pages; `networxForm` front matter on 21 pages; inline form added to water-leak-detection, seized-water-shutoff-valve, exterior-outlet-no-gfci, gfci-outlet, electrician-hourly (not valve-near-water-heater: with ads on, the form would sit under the gas-smell safety bullet). `form` property on `quote_form_*` events. Sitemap 351.
- Measure on 19 Jan 2027: form interactions per 1,000 visits (baseline 4), Networx unmatched share (baseline 5 of 9), matched leads (baseline 1).

## Addendum, 23 Dec 2026: three-month Search Console export read (no new tasks, nothing built)
Ken sent the Search Console export for 23 Sep to 22 Dec (2,204 clicks, 506,636 impressions; last 28 days 1,346 clicks against 574) and asked for a build plan. Ruling after checking the repository and live Search Console: **no build, tasks above stand as written.**

- **No bulk title or description rewrite.** The export shows 21 page-one pages with 3,000+ impressions and click-through under 1.3%. 15 of them had content or title changes between 19 and 22 Dec and are inside the windows in "Do not" above. The export cannot show the effect of those changes. Task 3 keeps its order and dates.
- **Do not measure title tests on page click-through.** In the 28 days to 23 Dec, Google's AI features were 23.4% of impressions and 44.1% of clicks, and Google gives no queries for them. Measure each test on clicks and on position for the page's named queries.
- **Ignore templated machine queries in baselines.** `/tools/best-water-leak-detectors` shows 18,010 impressions and 6 clicks in the export, mostly from queries such as "best analog water leak sensor 2026" and "best programmable water leak sensor 2026". Last 28 days: 2,753 impressions, 5 clicks, position 16.6; the real head terms ("best water leak detector", "best water detection device") sit at positions 33 to 41. This is a ranking problem, not a title problem. The "water heater / furnace / faucet / central air renovation cost" queries (9,623 impressions, 0 clicks) are the same pattern.
- **Pages outside every window were checked and are not title candidates.** `/what-is-this/pipe-under-sink`, `/senior-home-safety/who-installs-grab-bars` and `/senior-home-safety/grab-bar-installation-cost` show average positions of 7 to 9, but their named queries sit at positions 12 to 22 with under 170 impressions each in three months. Candidates for content work after the 19 Jan check, one Fable plan per page.
- **Watch, do not act:** weekly clicks went 397, 361, 300 (weeks starting 2, 9 and 16 Dec) while impressions rose from 70,642 to 79,074. Read again at the 11 Jan check before attributing it to any change; the holiday weeks are the likely cause.
