# 02: Keyword and competitor research (14 Dec 2026)

All numbers come from OpenRush (`research_keywords`: search index, US, 12-month averages with monthly trend; `inspect_serp`: live Google SERP fetched 14 Dec 2026 22:12 UTC; `inspect_domain`: search-index estimates). Volumes are third-party estimates, not Google Search Console data. Raw export: `research/keywords-2026-12-14.csv`.

## 1. Demand by cluster (troubleshooting intent only)

Twelve-month average monthly searches, summed over the keywords in each cluster that the research returned. These are the measured head terms only. Long-tail variants exist but were not counted.

| Cluster | Keywords counted | Avg searches / month | Peak month (2026 data) |
|---|---|---|---|
| Lawn mower won't start / starts then dies / won't stay running | 30 | 21,920 | May (e.g. "lawn mower won't start" 9,900 in Apr–May vs 880 in Dec–Feb) |
| Snow blower won't start / auger won't turn | 14 | 6,170 | January ("snow blower won't start" 12,100 in Jan vs ~210 in summer) |
| Chainsaw won't start / won't stay running | 17 | 5,120 | Fairly flat, slightly higher Aug–Oct |
| Generator won't start / won't stay running / only runs on choke | 13 | 3,120 | January spike (e.g. "why won't my generator start" 1,600 in Jan vs ~320 typical) |
| String trimmer / weed eater won't start | 8 | 2,450 | May–July |
| Leaf blower won't start | 9 | 1,690 | November |

### Carburetor cleaning: the largest single opportunity

| Keyword | Avg / month | Notes |
|---|---|---|
| clean a lawn mower carburetor | 33,100 | `inspect_domain` (lawnmowerfixed.com ranks #14) |
| carburetor cleaning snowblower | 9,900 | wildwoodsmallenginerepair.com ranks #3 |
| generator carburetor cleaning | 4,400 | 22,200 in Jan 2026 |
| carburetor cleaner for small engines | 2,900 | product intent |

Carburetor cleaning is the shared repair behind most "starts then dies", "only runs on choke" and "surging" symptoms across mowers, snow blowers, generators and two-strokes. It is the natural first **shared component resource** (directive §8).

### Brand-qualified variants

Brand + symptom searches are numerous but individually small (typically 110–1,000/month): Toro, Craftsman, Ariens, Cub Cadet, Troy-Bilt (snow blowers); Honda, Ryobi, Craftsman, John Deere (mowers); Stihl, Husqvarna, Echo, Poulan (chainsaws); Predator, Champion, Generac, Firman, Westinghouse (generators). Generator brand terms carry the highest advertiser bids in the set (e.g. "generac generator won't start" CPC $16.13, "generac generator not starting" $31.36). Mower and chainsaw troubleshooting terms are cheap ($0.02–$0.28 CPC), which matters for AdSense value (see `05-projections.md`).

### What not to target with content

- Bare product and shopping terms ("lawn mower" 368,000, "toro lawn mower" 74,000, "lawn mower carburetor" 8,100): the live SERP for "lawn mower carburetor" is eBay, PartsTree, Amazon and parts retailers only (no AI overview, no editorial pages). Shopping intent; FixItReal cannot win it with articles.
- "near me" repair terms (60,500 each): local-service intent; independent repair shops win them with city pages. Not FixItReal's lane.

## 2. Who ranks (live SERPs, 14 Dec 2026)

| Query | What occupies page one |
|---|---|
| snow blower won't start | AI overview + YouTube; JustAnswer (2025 and a 2015 thread), House Digest, video results, forum thread |
| lawn mower won't start | AI overview citing Briggs & Stratton and Cub Cadet; wildwoodsmallenginerepair.com (#1, Nov 2026 article), JustAnswer, lawnstuff.com, forum threads |
| lawn mower starts then dies | Forum/Reddit threads, lawnmowerfixed.com (2019), JustAnswer (2011), Facebook post, eReplacementParts symptom page |
| generator running but no power | northsidepower.com, RV and garage forums, a diesel-generator repair firm, Garage Journal (2011) |
| chainsaw won't start | Videos, JustAnswer (2015, 2025), farmsunseed.com, firewood-for-life.com |
| pressure washer no pressure | activeproducts.com, answers.com, JustAnswer, Sears PartsDirect, DIY Chatroom (2012) |
| snowblower auger won't turn | DoItYourself.com forum threads (2007, 2011), RepairClinic (2016), JustAnswer (2008, 2010), AppliancePartsPros, Facebook post |

### What this shows

1. **The bar is low.** Page one is mostly old Q&A threads, forums and thin articles. Parts sellers (RepairClinic, eReplacementParts, Sears PartsDirect, AppliancePartsPros) appear but rarely at the top for problem queries.
2. **Small independent sites can rank.** wildwoodsmallenginerepair.com (est. 2,982 organic visits/month, 4,806 keywords; most traffic is "near me" city pages) holds #1 for "lawn mower won't start" with a Nov 2026 article and #3 for "carburetor cleaning snowblower". lawnmowerfixed.com ranks with 2019 articles (est. 110 visits/month).
3. **AI overviews sit on top of almost every troubleshooting query**, citing manufacturers (Briggs & Stratton, Cub Cadet), YouTube and Reddit. Expect lower click-through than the position suggests. Being a cited source in the overview is the realistic win: clear, sourced, step-ordered answers.
4. **Video is everywhere.** Ken's YouTube channel (@kenhoven1845) and his own repair footage are an asset no competitor can copy.
5. **Nobody offers a structured diagnostic.** Competitors list causes; none narrow them with questions. That is FixItReal's differentiator (the snow blower troubleshooter already does it).

## 3. Not researched yet (limits of this pass)

- Backlink profiles of competitors (`compare_backlink_gap` not run; cost/time).
- RepairClinic, eReplacementParts, PartSelect, Jack's Small Engines domain-level keyword maps (`inspect_domain` not run on them; their SERP positions above are observed directly).
- Reddit / YouTube channel analysis beyond their SERP presence.
- Pressure washer and tiller keyword clusters were pulled but returned mostly brand/shopping terms; a symptom-level pull ("pressure washer pulsing", "unloader valve") is still needed.
- Mower "surging" and "white smoke" clusters (directive examples) were not in the returned sets; pull before the mower build.

## 4. Addendum, 14 Dec 2026 evening (second keyword pull, OpenRush `research_keywords`, US)

**Carburetor figure re-verified.** "clean lawn mower carburetor" returns 33,100/month average from the keyword tool itself (peak 74,000 in Apr–May 2026, low 2,400 in Nov). Several phrasings ("clean a lawn mower carburetor", "clean carburetor on lawn mower") return the identical number and trend: these are one grouped bucket, not separate demand. Count it once. "how to clean a carburetor on a lawn mower" is a separate bucket at 2,900.

**Grouped variants inflate cluster totals slightly.** Collapsing rows with identical volume and trend: mower no-start 21,920 → ~20,780; snow blower 6,170 → ~6,000; chainsaw 5,120 → ~3,170. `05-projections.md` used the raw totals; the effect is within the projection's uncertainty but chainsaw demand is lower than first stated.

| Cluster (new pull) | Head term avg / month | Peak | Notes |
|---|---|---|---|
| Lawn mower smoking | "lawn mower smoking white" 1,900; "lawn mower smoking" 1,000; "why is my lawn mower smoking" 880 | 3,600 (Apr–Aug) | Best mower symptom found after no-start; CPC ~$0.03 |
| Lawn mower surging | "lawn mower surging" 320; "lawn mower engine surging" 210 | 720 (May) | Small |
| Only runs on choke | "lawn mower only runs with choke on" 110 | 210 (May) | Small; fold into a carburetor/starts-then-dies page |
| Snow blower not throwing snow | 170 | 880 (Jan) | Already covered by the tool's "throws little or no snow" symptom |
| Snow blower parts (shopping) | "cub cadet snow blower shear pins" 1,000; "toro snow blower carburetor" 720 | 5,400 / 2,900 (Jan) | Parts intent: link from the shear pin and carburetor causes, do not target with articles |
| Pressure washer | "pressure washer unloader valve" 4,400 (CPC $1.39); "pressure washer pulsing" 70 | 8,100 (May) | Unloader valve is the pressure washer opportunity, not "pulsing" |
| Model number location | Toro and Craftsman variants ~90 each; "lawn mower model number" 30 | Apr–Jun | Small, as expected; the guide exists to support parts links (review H5), not for traffic |

**Implication for the mower build (Feb–Mar):** symptom priority is no-start (largest), smoking (second), then starts-then-dies with surging and choke folded in. Carburetor cleaning stays the biggest single page.

## 5. Competitor weakness and keyword gaps (14 Dec 2026, 18:05 ET)

Method: OpenRush `compare_keyword_coverage` (FixItReal vs lawnmowerfixed.com, lawnstuff.com, firewood-for-life.com, northsidepower.com, farmsunseed.com: 1,690 gap terms, top 100 by volume read) and a first run against wildwoodsmallenginerepair.com, jackssmallengines.com, ereplacementparts.com, repairclinic.com (top 100 dominated by "near me" and brand terms, discarded). Live SERPs fetched 23:06 UTC for four terms.

### Gaps where the ranking competitor is weak (position 10–30)

| Term | Avg / month | Who ranks, where | Fit for FixItReal |
|---|---|---|---|
| clean a lawn mower carburetor | 33,100 | lawnmowerfixed.com #14 | Now targeted (`/advice/clean-small-engine-carburetor`, PR #104) |
| how to sharpen a chainsaw (+ by hand, sharpening a chainsaw) | 9,900 + 6,600 | firewood-for-life.com #17–23 | Strong: maintenance how-to, sharpening tools and chains are natural affiliate items |
| change oil on lawn mower (5 variants) | 5,400 (CPC $1.91) | lawnmowerfixed.com #20–30 | Strong: maintenance how-to, oil is an affiliate item, spring peak |
| how to start a Stihl chainsaw (10 variants) | 5,400 | firewood-for-life.com #20–24 | Good, from the Stihl manual; brand page justified by distinct procedure |
| generator quieter | 14,800 | northsidepower.com #24 | Possible but safety-heavy (CO, never enclose a running generator); Opus review required |
| generac generators repair | 14,800 (CPC $19.94) | northsidepower.com #29 | Mostly local-service intent; troubleshooting angle only |
| gas chainsaws / inexpensive lawn mowers | 12,100–22,200 | firewood-for-life, lawnstuff #16–26 | Buying-guide intent; only with real sourcing (FixItReal `/tools/best-*` policy) |
| cord of firewood dimensions | 9,900–14,800 | firewood-for-life.com #25–30 | Not FixItReal's lane; skip |

### What the live results pages show

| Query | Page one | Weakness |
|---|---|---|
| clean lawn mower carburetor | urbanorganicyield.com (2009), mexcavator.com (Nov 2026), Facebook, two YouTube videos; AI overview | #1 is a 2009 page; no manufacturer-sourced text page in the top 5 |
| lawn mower smoking white (1,900) | Two Reddit threads, a Q&A, mexcavator.com, JustAnswer (2022), Facebook; AI overview cites Bethel Power, Briggs & Stratton | No authoritative text page ranks; strong mower target |
| string trimmer won't start | JustAnswer (2010) #1, RepairClinic (Milwaukee page), forums, a 2019 blog | Old Q&A on top |
| pressure washer unloader valve (4,400) | Parts sellers, Walmart, eBay, one explainer (thetotalwash.com) | Shopping-led; room for one "what it does / signs it failed" explainer |

### Patterns across competitors

1. Old content holds top spots (JustAnswer 2010, a 2009 carburetor page).
2. Forums and social posts fill page one (Reddit, Facebook, JustAnswer), which means Google lacks a good text answer.
3. Repair-shop sites (wildwoodsmallenginerepair.com, northsidepower.com) put their effort into "near me" city pages, not how-to depth.
4. Parts sellers rank for symptom terms but don't diagnose.
5. Nobody offers a step-by-step diagnostic tool.
6. Few pages cite manufacturer documentation.
7. Watch: mexcavator.com appears on two of four SERPs with Sep–Nov 2026 pages; a new, fast-moving competitor.

### Added to the roadmap (not built)

- Mower build (Feb–Mar): add "change lawn mower oil" and "lawn mower smoking white" pages alongside the no-start tool.
- Chainsaw build: lead with "how to sharpen a chainsaw" and "how to start a Stihl chainsaw" (manual-sourced), then troubleshooting.
- Pressure washer build: lead with the unloader valve explainer.
