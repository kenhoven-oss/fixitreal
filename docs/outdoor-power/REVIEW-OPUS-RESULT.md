# Architecture review: result (14 Dec 2026)

## Read this first: what kind of review this is

- **Reviewer:** Claude Opus 5.5, in the same chat session that wrote the plan.
- **Not independent.** No Sonnet session wrote the plan. Opus wrote it earlier in this session, so this is the author challenging its own work.
- **Fable's review on 19–20 Dec is the first independent check.** Fable should test every verdict below rather than accept it.

## Verdict

**Approve with corrections.**

- **The basic bet is sound.** Building a diagnostic-first troubleshooting resource inside FixItReal is the right move. Page one for these searches is mostly old forum and Q&A threads.
- **Three parts of the plan are wrong as written:**
  1. The timing of the engine rebuild.
  2. Treating the tool page as the page that ranks.
  3. Leaning on a parts database.
- **The revenue model is optimistic.** The $500/month target depends on things the plan did not include.

### Can it beat the established sites?

**As a parts site: no.** RepairClinic, PartSelect, eReplacementParts and Sears PartsDirect have licensed OEM exploded diagrams and model-to-part databases. FixItReal cannot match that, and at a 3% commission it should not try.

**As the place people go to find out what is wrong before they buy anything: yes.** That is where the search results are weak and where none of those sites compete well. Position FixItReal as "diagnose first, then buy the right part from wherever you trust", not as a parts store.

## Critical: resolve before any build

### C1. Do not migrate the snow blower engine before or during the January peak

The roadmap puts the shared-engine migration in late Dec – early Jan. The tool shipped on 14 Dec, is not indexed yet, and its busiest month is January. Rebuilding it now risks breaking the one live asset at the only moment it matters, to create an abstraction that has a single user.

**Instruction:**
- Freeze `src/lib/snow-blower/` logic until 1 Feb 2027. Content and copy fixes are allowed.
- Build the next module (generator or mower) as its own copy of the pattern.
- Extract the shared core only once two real modules exist, during the mower build in February. Keep the golden-output test plan as written.

### C2. The tool page and the article compete for the same search

- The article title is "Snow Blower Won't Start? 7 Checks…".
- The tool title is "Snow Blower Troubleshooter: Find Out Why It Won't Start".

Both target "won't start", which splits ranking signals between two FixItReal pages.

**Instruction (one search intent per URL):**
- The article owns "snow blower won't start" and the other symptom searches.
- The tool page owns "snow blower troubleshooting / troubleshooter / diagnosis".
- Retitle the tool page to drop "won't start", for example "Snow Blower Troubleshooting Tool: Diagnose Any Problem in 2 Minutes".
- Add a `KEYWORD-MAP.md` in this folder, one row per target search, before any new page is created.

### C3. Put the diagnostic inside the article, not only on a separate tool page

**Correction (14 Dec, during build):** the article already embedded the full tool; this review missed that. The embedded copy had two bugs (table-of-contents links wiped the visitor's answers through the shared URL hash, and the tool's h2 headings broke the article outline). Fixed in PR #102 with an `embedded` + `focus="wont-start"` mode. Handoff steps 1–2 are done.

The article is what ranks for problem searches. AI overviews answer with lists, so a separate tool URL rarely wins a "won't start" search on its own. The interactive narrowing should sit on the page that ranks.

**Instruction:**
- Add an embeddable mode to the troubleshooter component that is locked to one symptom.
- Place it inside each symptom article, after the quick answer and before the full checklist.
- Keep the standalone tool page as the all-symptoms hub.
- Effects: one ranking page per search, longer engagement, and the page can carry ads under the existing article policy. Today the most useful content earns nothing because tools are ad-free.

### C4. Generator content needs a scope line before anyone writes it

"Generator running but no power" fixes commonly include field flashing (putting voltage on the exciter with a drill or battery) and testing the AVR or brushes while the machine runs. That is energized electrical work, which the directive bars.

**Instruction:** The generator module covers only no-start, stalling, surging, choke and fuel problems, plus the circuit breaker and GFCI on the unit.

For "no power output" it stops at four checks: the breaker reset, the GFCI reset, extension cord and load checks, then "have the AVR, brushes and windings tested by a technician".

Never cover:
- field flashing;
- AVR or brush testing under power;
- transfer-switch wiring;
- backfeeding.

Every generator page carries the carbon monoxide warning at the relevant step. Opus reviews the module's safety wording before it ships.

## High priority

### H1. Correct the projections and the $500/month target

- **The demand base mixes data sources.** The biggest term, "clean a lawn mower carburetor" (33,100), came from a domain-ranking lookup, not the keyword pull, and YouTube dominates that search. Mark it as unverified, or re-pull it with `research_keywords`.
- **The aggressive case assumes 12% capture of all tracked searches.** That means a top-3 position on nearly every search, under AI overviews, from a domain new to this topic. Treat it as an 18–24 month best case, not a year-1 plan.
- **Section 20 items are missing:** development cost, recurring cost and break-even. Recurring infrastructure cost is $0 (Vercel, no paid APIs). The real cost is Claude usage and Ken's review time. Add this.
- **Average order value ignores the biggest affiliate lever: replacement equipment** (see H2). Keep $500/month as Ken's target, and state plainly that reaching it depends on H2 and the generator content, not on spark plugs.

### H2. Add "repair or replace?" for each equipment type, owned by FixItReal

The directive allows linking to new equipment when repair is not worth it. One snow blower or mower sale at 3% earns more than dozens of spark plug sales.

**Instruction:**
- Add a short section to each equipment module's results: machine age, engine type, repair cost band (only where a published source exists), and a rule of thumb labelled as an assumption.
- Link to tagged Amazon category searches for replacement machines. No ASINs, prices or ratings.
- **HRP conflict:** HRP's rules say HRP owns "repair-vs-replace financial comparisons". Before shipping, add a row to `homerepairplanner/docs/PORTFOLIO_KEYWORD_OWNERSHIP.md` giving outdoor power equipment repair-or-replace and troubleshooting to FixItReal. Directive §3 already decides this, but the registry has no row for it.
- Do not create HRP-style cost calculators on FixItReal.

### H3. Make the diagrams findable in Google Images and linkable

The diagrams are inline React SVG, and Google Images does not index inline SVG as an image. The directive's image-search and backlink goals need real image files.

**Instruction:**
- Keep the React SVG components as the single source.
- At build time, also export each diagram to `public/images/outdoor-power/<descriptive-name>.svg` plus a WebP version.
- Show them with `<img>`, real alt text and a caption, and include them in the image sitemap.
- Add `ImageObject` structured data with `creator` (FixItReal), `license` and `acquireLicensePage` (a short "use this diagram with attribution" page). This makes the diagrams eligible for Google's Licensable badge and gives other sites a reason to link back.

### H4. Amazon product images: use text links for now

- PA-API 5 is deprecated, and Amazon now points publishers to the Creators API.
- Reaching PA-API data through the Creators API requires 10 qualifying sales in the past 30 days (Amazon's Creators API documentation).
- FixItReal's actual sales count is unknown here; Ken can check it in Associates Central.

**Instruction:**
- Do not hotlink, download or cache Amazon product images.
- Use text links and `ProductPicks` as now.
- Add a monitor note: once Associates Central shows 10 or more qualifying sales in 30 days, Ken registers for the Creators API (his login) and the integration becomes a separate task.

### H5. Engine-model approach instead of model-number databases

Directive §7 asks for manufacturer, model and engine selection. Model-level data cannot be verified at reasonable cost.

**Instruction:**
- Reject model-specific diagnostics and record why in `DECISIONS.md`.
- Instead, build one "Find your engine model number" guide: sticker locations by engine maker and equipment type, linking to each manufacturer's official model lookup and manual pages.
- Every parts recommendation links to this guide.
- This is low risk, genuinely useful and likely to attract links. Use only manufacturer-published locations, with sources.

### H6. Use Ken's real repair photos

The directive puts real repair photos first, and no competitor can copy them.

**Instruction:**
- Ask Ken whether he has a snow blower, mower or generator he can photograph during routine maintenance. Provide a shot list: carburetor bowl, spark plug, air filter, shear pins, auger, fuel cap vent, model sticker.
- Store originals with a `ken-photo` marker so they pass the image-license check.

## Medium priority

- **M1. Typed traits instead of key/value strings.** If extraction happens (February), give each equipment module a typed trait schema. A generic `rankCauses<T>` keeps compile-time checks; string traits lose them.
- **M2. Share pages and libraries, not cause objects.**
  - Share: component guide pages (carburetor, spark plug, fuel system), the source library and the safety library.
  - Each module keeps its own causes and links to the component pages.
  - Reason: shared cause objects with per-equipment notes break as soon as steps differ (2-stroke vs 4-stroke, mower vs snow blower carburetor removal).
- **M3. Cheap competitor gap check.** Run one `compare_keyword_coverage` of FixItReal against repairclinic.com for snow blower, mower and generator terms before the mower build. Skip backlink gap analysis for now.
- **M4. Pull the missing keyword sets before their builds:** mower surging, only runs on choke, white smoke; pressure washer pulsing and unloader valve; snow blower not throwing snow and won't move.
- **M5. Golden test scope.** When the migration happens, also lock the URL hash format and the analytics event names, not just the ranked cause ids.
- **M6. Tool page ads.** Leave tools ad-free for now. Revisit only after C3 (the embedded diagnostic in articles), which captures most of the ad value without touching tool UX.

## Future opportunity (after launch)

- Printable seasonal maintenance schedules (snow blower end-of-season storage, spring mower prep). Free on FixItReal; useful and linkable.
- Manufacturer manual directory linking to official manual lookups only.
- Briggs & Stratton and similar engine-model decoders, only from manufacturer-published decoding rules, with sources.
- Embeddable diagrams with an attribution link (follows H3).
- YouTube shorts from Ken's photo shoots, linking to the matching article.

## Unnecessary: remove from the plan

- **Engine extraction before February** (C1).
- **`parts.ts` with OEM part numbers in Phase 1 and 2.** Verifying OEM numbers costs too much for 3% returns. Use generic part types and labelled search links. Revisit only for the few top engines once traffic exists.
- **`/outdoor-power` hub before three equipment modules are live.** Until then, the snow blower tool page is the hub.
- **Shared cause objects** (M2).
- **Manufacturer/model selectors and brand × symptom pages** (H5).
- **Equipment beyond snow blower, generator, mower, trimmer, chainsaw and pressure washer** (robotic mowers, log splitters, chippers, edgers, pumps) until Search Console shows the first four earning clicks.

## Revised execution handoff (in order)

| # | When | Task | Model | Ships |
|---|---|---|---|---|
| 1 | Now | Retitle the snow blower tool page (C2); add `KEYWORD-MAP.md` | Sonnet | Small PR |
| 2 | Before 24 Dec | Embedded single-symptom troubleshooter in `/advice/snow-blower-wont-start` (C3). No engine logic changes | Sonnet; Opus check of the diff | PR + preview check |
| 3 | Before 24 Dec | Request indexing of the tool and article (quota permitting) | Sonnet | — |
| 4 | Late Dec | "Find your engine model number" guide (H5), sourced | Sonnet | Article |
| 5 | Late Dec – early Jan | Generator module as a separate copy of the pattern, scoped per C4; article(s) with embedded tool | Sonnet builds; **Opus safety review before release** | PR |
| 6 | Early Jan | Small-engine carburetor cleaning component guide (re-verify the 33,100 figure first); diagrams exported as images (H3) | Sonnet; Opus checks diagram accuracy (safety-critical illustrations) | Article + image files |
| 7 | Jan | HRP registry row (H2), then the repair-or-replace section in the snow blower and generator results | Sonnet | Two PRs (HRP docs, FixItReal) |
| 8 | 1 Feb gate | Review Search Console and Analytics for snow blower and generator. Continue to mowers only if the pages are indexed and getting impressions | Sonnet reports; Ken decides | — |
| 9 | Feb | Extract the shared engine (typed traits, M1/M2) with the golden-output test, then the mower module | Opus for the extraction design; Sonnet builds | PRs |

Rejected items and their reasons go into `DECISIONS.md` as they are actioned.
