# 07: Small-engine center, spring timing and model-specific opportunity

Written 2026-12-15 by Claude Sonnet 5.5 at Ken's request (10:51 ET). Fable has not reviewed it. It is queued in `REVIEW-FABLE.md` item 4 for 19 to 20 Dec.

Data: OpenRush, United States, pulled 14 and 15 Dec 2026 (`research/keywords-2026-12-14.csv`, `research/keywords-spring-2026-12-15.csv`). Volumes are monthly averages unless a peak is named. Overlapping variants are never summed as if they were separate searches.

## 1. Answers, in order

1. **Publish spring pages in January, not March.** Mower, riding mower and trimmer searches start rising in March and peak April to June. Pages that go live in January and early February have 8 to 12 weeks before the climb. The "6 to 10 weeks to be discovered and ranked" figure is a planning assumption, not a measured number. We will check it against Search Console on 1 Feb.
2. **The "small-engine center" already exists as `/outdoor-power`.** Do not build a second center URL. It would compete with the hub for the same broad intent. Add shared engine-procedure guides under it only where a real search exists.
3. **A shared diagnostic tool with equipment pathways is worth building, in February.** The snow blower engine stays frozen until 1 Feb (REVIEW-OPUS-RESULT C1). Extraction into a shared engine, plus a lawn mower pathway, is Phase 2.
4. **Model- and brand-specific guides are not a significant untapped opportunity today.** Demand is real but fragmented and small per term (section 5). Brand notes go inside the symptom pages, sourced from the manufacturer. Standalone brand pages wait for Search Console evidence.
5. **No cost calculators and no repair-or-replace tools on FixItReal beyond the existing text.** HomeRepairPlanner's ownership file (section 2f and the decision of 14 Dec) already assigns every outdoor power troubleshooting, repair, parts and repair-or-replace term to FixItReal and says HRP builds none. No new conflict.

## 2. Demand evidence

| Cluster | Avg / month | Peak | Competition and SERP | Status |
|---|---|---|---|---|
| lawn mower won't start | 5,400 | May 9,900 | Mixed; AI overview | Live: `/advice/lawn-mower-wont-start` |
| lawn mower starts then dies | 2,400 | May 5,400 | Weak to moderate (15 Dec). Page one: a 2024 blog ("16 ways"), a parts seller's 2022 post, JustAnswer 2024, a John Deere-specific blog, a 2013 forum thread, a parts seller. AI overview (leads with clogged carburetor or stale fuel, oil level, air filter, fuel cap vent), videos, PAA and "riding lawn mower starts then dies" as a related search. | **Candidate B** |
| riding mower won't start (+ "riding lawn mower") | 480 each, same cluster | Apr 1,000 | LOW. Page one: a parts seller's Nov 2026 article, JustAnswer 2023, a small site, a 2022 forum, a parts seller, ThriftyFun 2013. AI overview present, leads with interlocks and battery. | **Candidate A** |
| riding mower no clicking | 260 | Apr 480 | Same SERP family | Section of A, not its own page |
| lawn mower surging (+ ~20 variants, 50 to 210 each) | 320 | May 720 | Weak. Page one: mowing.expert (Dec 2025), 2002 and 2013 forum threads, Reddit, DIYChatroom 2023, JustAnswer 2010. AI overview present. | **Candidate C** |
| weed eater / string trimmer won't start | 590 | Jun 1,300 | Existing page `/advice/string-trimmer-wont-start` already owns it | Live. Brand notes only. |
| leaf blower won't start | 390 | Nov 1,000 | Not rechecked | Ship by September (fall peak) |
| chainsaw won't start | 880 | Oct 1,300 | | Live page for Stihl; generic later |
| zero turn mower won't start | 110 to 170 per brand | Apr 390 | | Section inside A, not its own page |
| electric lawn mower won't start | 90 | May 170 | | Section inside the lawn mower tool pathway (Phase 2) |
| two stroke engine won't start | 70, flat | | | No page |
| small engine troubleshooting (head term) | noisy results | | Generic "engine" results | Served by the hub only |
| small engine repair | 27,100 | Jul 33,100 | Service and near-me intent | Not targeted |
| lawn mower repair | 40,500 | | CPC $2.68, service intent | Not targeted |

Seasonal shape for the cluster we already own: "lawn mower won't start after winter" averages 720 but peaks at 3,600 in April and falls to 30 at its low point. January to February is the time to be indexed, not the time to expect clicks.

## 3. Spring timeline (what changes in the plan)

| Window | Work | Gate |
|---|---|---|
| Now to 31 Dec | Strategy review queue; pull SERPs for candidate B; riding mower manual research | None |
| 5 to 16 Jan | **A: riding mower won't start** (one URL) | KEYWORD-MAP row before the page exists; fresh-context safety review |
| 19 to 30 Jan | **B: lawn mower starts then dies** | Same |
| 1 Feb | Search Console read: impressions and indexing on the hub, snow blower, mower, trimmer and A | Decides whether C and the shared engine go ahead |
| 2 to 13 Feb | **C: lawn mower surging** (only if the 1 Feb read is healthy) and shared engine extraction (C1 freeze ends) | Opus review for any new SVG that shows a safety-critical step |
| Late Feb to Mar | Lawn mower pathway in the shared tool; electric and battery branch | |
| Apr to Jun | Trimmer brand notes, leaf blower (publish by September), chainsaw generic, pressure washer additions | Search Console |

Indexing quota: Search Console allows about 10 URL requests a day, shared across Ken's sites. New pages are requested in order of priority, two or three a day, and the sitemap carries the rest.

## 4. Small-engine center and the diagnostic tool

**Center.** `/outdoor-power` is the center. It stays navigational. Shared engine procedures that already exist (`/advice/small-engine-model-number`, `/advice/clean-small-engine-carburetor`) stay owned where they are. A new shared guide is allowed only when the keyword map shows a search with its own volume and no owner. Candidates to check later, not approved: spark plug inspection, fresh fuel and storage, air filter service. Do not write them without a volume.

**Tool.** Recommended design, built after 1 Feb:
- One engine under `src/lib/small-engine/`, extracted from the snow blower engine without changing snow blower behavior (a test file proves identical results for every existing snow blower path).
- First question is the power type: gas four-stroke, gas two-stroke, battery, or corded electric. Each type gets its own symptom list.
- Gas four-stroke: no-start, starts then dies, surging, smoke, hard to pull. Existing mower and snow blower content feeds this.
- Gas two-stroke (trimmers, leaf blowers, chainsaws): fuel mix, plug, carburetor, air filter. The mix ratio is whatever the operator's manual or fuel cap says. The tool never states a ratio.
- Battery: battery seated, safety key, bail lever or handle position, charger and contacts. Echo's support page and Ryobi's support pages describe the safety key and handle checks, and Ryobi says to remove the battery and key before checking the blade. No battery internals, no cell testing.
- Corded electric: plug, cord, switch, breaker only. Nothing inside the housing.
- Diesel: out of scope. No demand found and nothing in the planned equipment list uses it. If a reader selects it, the tool says so and sends them to the manual and a dealer.
- Deterministic result lists, no probabilities and no "likely cause" percentages. Same safety scope as C4: no live electrical testing, no bypassing interlocks, no field flashing, no transfer switch work.
- Riding mowers and zero-turns get an interlock pathway: the tool lists the conditions the machine checks (seat, brake or clutch pedal, blade control, reverse) and never describes bypassing one.

Build effort is moderate. It is worth it because no competitor in the research offers a structured diagnostic (`02-research.md`), but it is not urgent. Articles come first because they are what Google will index before March.

## 5. Model- and brand-specific opportunity

Using the existing 222-keyword file, 40 brand-prefixed "won't start / starts then dies" rows sum to about 11,800 a month, spread across 11 brands. The sum double counts overlapping variants, and some rows are the same search worded two ways, so the true figure is lower. Largest by sum: Stihl about 3,500 (several rows), Toro about 2,300, Craftsman about 2,200, Ryobi about 800, Troy-Bilt about 900. Individual terms sit at 100 to 600 a month, with peaks about two to three times the average.

Why this is not a large untapped opportunity:
- Per-term volume is small, and the same causes apply across brands (fuel, spark, air, carburetor). A page per brand repeats the symptom page.
- The manufacturers publish the generic checks themselves. Briggs & Stratton's troubleshooting FAQ covers stale fuel, air filter, spark plug and oil. Honda's engine owner's manuals carry "taking care of unexpected problems" tables (fuel, spark plug, oil alert, take it to a dealer). Those are the sources we cite.
- Model-specific content invites compatibility and part-number claims, which we do not make.
- Thin near-duplicate pages are the exact failure we were told to avoid.

What we do instead:
1. Add a short, sourced "Brand notes" section inside the symptom page only where the manufacturer documents something specific (for example Echo's support page on mix ratio, Ryobi's safety key and handle checks, Honda's flywheel brake lever, oil alert or fuel valve). The note says where to look in the manual and does not invent steps.
2. Track brand variants in Search Console. Promotion rule: a brand and symptom combination gets its own page only after the symptom page shows at least 100 impressions in 28 days on that brand's queries, and the manufacturer has published enough specific material to make a page that is not a copy.
3. Model-number lookup stays the shared `/advice/small-engine-model-number` guide. We link to the manufacturer's own manual search and never list manuals we have not opened.

Verdict: a modest opportunity to capture inside existing pages. Not a reason to publish a catalog.

## 6. Amazon affiliate purchase intent

- Shopping terms are large ("lawn mower spark plug" 8,100; "lawn mower carburetor" 8,100; "lawn mower parts" 9,900) but page one is parts retailers. We do not target them.
- Revenue comes from readers who reach a fault and then search for a generic part. The parts framework (PR #121) already handles that with labelled search links, a warning on every block, and no fit claims.
- Amazon pays 3% on Lawn & Garden and Tools (`03-architecture.md`). Parts are cheap. Expect small amounts. Projections stay in `05-projections.md`.
- A and B get one parts block each from the existing groups. Riding mower has no new parts group yet (battery, fuse, starter solenoid, spark plug). A new group needs a safety `rule` line for each safety-critical part and a unit test. Battery and solenoid are electrical, so the block will say so and stay at "search for" level.

## 7. Illustrations

- Original SVG React components only, plus Ken's photos. No external images, no hotlinking, no scraped manufacturer art.
- Order of use: (1) riding mower interlock overview diagram (seat, brake or clutch, blade control, reverse) as a simple flow, (2) four-stroke versus two-stroke fuel check diagram, (3) carburetor bowl and fuel path labelled schematic (Phase 2).
- Any diagram that shows a safety-critical step gets an Opus review before it ships. A fresh-context Opus agent is the minimum.
- Ken's photo shot list (unchanged): carburetor bowl, spark plug, air filter, shear pins, auger, fuel cap vent, model sticker, plus riding mower seat switch, battery terminals and the fuse location on a mower he owns. Never ask him to photograph anything that needs power on.
- Every diagram has alt text and a text equivalent. No decorative clip art.

## 8. Cross-linking

- Every equipment guide links to `/outdoor-power` (done).
- A links to B and to the model-number guide. B links to the carburetor guide, to A and to the mower no-start guide. C links back to B. No guide links to a "planned" page.
- Brand notes link to the manufacturer's page, never to a third-party seller.
- The hub lists each new guide in `outdoor-power-hub.ts` on the day it ships. Planned items stay plain text.

## 9. Cannibalization map for the new candidates

| New page | Owns | Must not target | Links to |
|---|---|---|---|
| A: `/advice/riding-mower-wont-start` (slug to confirm) | riding mower / lawn tractor / zero turn no-start, no clicking, cranks but won't start | push mower no-start (owned) | B, model-number guide, hub |
| B: lawn mower starts then dies | starts then dies, stalls after a few seconds | no-start; surging | mower no-start guide, carburetor guide, C |
| C: lawn mower surging | surging, hunting, revving up and down | starts then dies | B, carburetor guide |

`/advice/lawn-mower-wont-start` lists "lawn mower starts then dies" in its frontmatter keywords. Before B ships, remove that keyword from the old page's frontmatter (a one-line change with no content edit) and bump nothing else, or accept that B is the more specific match. Decide when writing the KEYWORD-MAP row.

## 10. Risks

| Risk | Control |
|---|---|
| Interlock bypass advice | Riding mower content never describes bypassing a switch, jumping a solenoid or tricking a seat switch. Scope line on every page. |
| Battery and charging hazards | Say only: battery seated or connected, corrosion, charge, and "have the charger and battery tested by a dealer if in doubt". |
| Fuel and fire | Existing fuel handling warnings on each page. Spark plug wire off first (Briggs & Stratton's own safety tip). |
| Manufacturer claims we cannot verify | Cite only pages opened and read. Quote under 15 words. |
| Thin or repetitive pages | One intent per URL. No template pages. A fresh-context review checks for duplication. |
| Overreach on search-volume claims | Every number carries its source and date. Overlapping variants are labeled. |
| Homepage and protected pages | Not touched. `claude/protected-pages-and-baselines.md` checked before every PR. |
| HomeRepairPlanner overlap | None. HRP builds no outdoor power page. FixItReal builds no calculator. |
| AI overviews on nearly every troubleshooting query | Lead with the checks in order and the safety rule, then the interactive tool. Original photos and diagrams are the differentiator. |

## 11. Sources opened for this document

- Briggs & Stratton, engine problem solving tips (US and UK FAQ): stale fuel, air filter, spark plug, oil; remove the spark plug wire before repair; dealer for compression tests.
- Honda engine owner's manuals (GCV and GXV series on ManualsLib): fuel, spark plug, oil alert and dealer steps. Third-party host; confirm against Honda's own PDF before citing in an article.
- Echo support: use the mix ratio in the operator's manual.
- Ryobi support (Australia and New Zealand sites): safety key must be inserted; remove battery and key before checking the blade.
- OpenRush keyword and SERP pulls, 14 and 15 Dec 2026.
