# 06: Hub, parts-links framework and phased expansion plan

Written 15 Dec 2026 by Claude Sonnet 5.5 at Ken's direction ("Approved. Proceed with the following…", 10-point brief). **Not written by Fable and not yet reviewed by Fable.** Ken's rule is that Fable writes plans; Fable was unavailable (usage limit, resets 18 Dec) and Ken said to proceed, so this plan goes into the Fable review package (`REVIEW-FABLE.md`). Where it conflicts with `REVIEW-OPUS-RESULT.md`, that file's constraints win unless this plan says why not.

## 1. What already exists (researched 15 Dec before any new page)

- **Live guides (each owns one search, see `KEYWORD-MAP.md`):** snow blower won't start; snow blower auger not turning; lawn mower won't start; lawn mower smoking; change lawn mower oil; string trimmer won't start; generator won't start; sharpen a chainsaw; start a Stihl chainsaw; pressure washer unloader valve; clean a small-engine carburetor; find your engine model number.
- **Live tool:** `/tools/snow-blower-troubleshooter` (frozen logic until 1 Feb 2027, review C1).
- **Linked from:** `/tools` hub (PR #120) and `/advice`. Not linked from the homepage.
- **No hub, no parts framework, no outdoor-power link on the homepage.** `03-architecture.md` already names `/outdoor-power` as the hub URL.
- **No ProductPicks or affiliate links on any outdoor power page.** `src/lib/amazon.ts` (`amazonSearch`) and `AffiliateAnchor` already exist and are the only allowed way to build links.

## 2. Decisions for this build

| # | Decision | Reason |
|---|---|---|
| 1 | Build `/outdoor-power` now, although `REVIEW-OPUS-RESULT.md` said "wait for three equipment modules" | That review counted tool modules. Ken has since asked for the hub, and there are now guides for six equipment types plus two shared component guides. The hub is a navigation page and owns only the broad "outdoor power equipment troubleshooting and repair" intent, which no article targets |
| 2 | Hub content comes from a registry (`src/content/outdoor-power-hub.ts`) that resolves article titles at build time | Adding a guide later is a one-line data change; titles never drift |
| 3 | Parts use **labelled Amazon search links only** (`amazonSearch()`), grouped in `src/content/outdoor-power-parts.ts`. No part numbers, no ASINs, no fit claims | Directive and `REVIEW-OPUS-RESULT.md` "Unnecessary" list. Fit cannot be verified without the manufacturer's parts diagram for the visitor's model |
| 4 | Every parts block carries a compatibility warning, a "find your model number" link and, for safety-critical parts, a specific rule | Wrong shear pins, belts and starters cause damage or injury |
| 5 | Parts blocks appear only where the page already explains why the part matters: snow blower tool page, snow blower no-start article (spark plug), auger article (shear pins, belts), carburetor guide (carburetor, fuel filter) and the hub | "Genuinely assist users". No parts blocks on pages that do not discuss the part |
| 6 | No new articles in this build | One search intent per URL (C2). New articles are Phase 1+ below, each gated on data |
| 7 | Homepage: one new section below the existing "Browse by system" block. Hero and everything above it untouched | Protected-page rule |
| 8 | No change to the sitewide header or footer | Sitewide chrome affects every page and the affiliate guard forbids affiliate links there; the hub is reachable from the homepage section, `/tools`, the guides and the sitemap |
| 9 | Ads: hub and tool pages stay ad-free. Articles keep the existing advice policy. `PartsSearchLinks` is added to the ad-avoid list | Affiliate buttons and ads never sit together (`ad-policy.ts` header) |
| 10 | The snow blower engine and its tests are not touched | C1 freeze until 1 Feb |

## 3. Cannibalization map for the hub and parts blocks

| Page | Intent it owns | Intent it must not compete with |
|---|---|---|
| `/outdoor-power` | outdoor power equipment repair / troubleshooting (broad); small engine troubleshooting (broad) | Every symptom search in `KEYWORD-MAP.md`: the hub only links to them, never restates a checklist |
| Parts blocks | none (outbound links) | "replacement part" shopping terms are not targeted by any page (Decision of 14 Dec) |
| Homepage section | none (navigation) | — |

`KEYWORD-MAP.md` gets one new row for the hub.

## 4. Parts framework

- **Data:** `src/content/outdoor-power-parts.ts`. One entry per part type: id, display name, a generic search phrase, which equipment it applies to, why a visitor would need it (tied to a cause the site already explains), a compatibility warning, and a `safetyCritical` flag with a specific rule.
- **Component:** `PartsSearchLinks`, usable from MDX with string attributes (`group="snow-blower-auger"`), from server pages with a list of ids. Renders each part with its warning first and the link second, a model-number link, and the standard affiliate disclosure beside the links.
- **Tracking:** existing `AffiliateAnchor` (`affiliate_click`), `placement="parts-search"`, product name carries the part and equipment. No personal data.
- **Wording rules (enforced by tests):** no part numbers, no ASINs, no prices, no ratings, no "approved", "guaranteed fit", "compatible with" or "OEM" claims written as fact. Search phrases are generic (for example "snow blower shear pins") and the page tells the visitor to add their brand and model.
- **Safety-critical parts** (shear pins, belts, starter assemblies, carburettors, fuel filters): the warning says to use the part the manual lists and to power the machine down before fitting.
- **Verified-part upgrade path:** if Ken adds a SiteStripe link to `docs/product-links.csv`, or a manufacturer part number with a source URL is verified for a top engine, swap that one entry. The search link stays the floor.

## 5. Phased expansion (gates and order)

Season sets the order (`04-roadmap.md`). A phase starts only when the gate before it is met. No mass generation: every article has its own search data, sources, safety review and parts logic.

| Phase | When | Work | Gate to start |
|---|---|---|---|
| 0 | 15 Dec 2026 | Hub, parts framework, homepage section, cross-links (this build) | — |
| 1 | Late Dec – Jan | **Snow blowers:** articles for the two symptoms the tool already covers and that have measured demand (not throwing snow, starts then runs rough or dies), each with the embedded single-symptom tool. **Generators:** separate module, scope line C4 (no field flashing, AVR, transfer switch or backfeeding), CO warning on every page, Opus safety review before release | Hub live; tool page indexed or getting impressions |
| 1b | Jan | **General small-engine:** spark plug guide (type, gap and reading the plug, from manufacturer manuals), fuel storage and winterizing guide (includes Ken's Take, labelled), air filter. Each only if keyword data shows a distinct intent | Fresh keyword pull per page |
| Gate | 1 Feb | Review Search Console and Analytics for snow blower and generator pages. Continue only if indexed and earning impressions | Ken decides |
| 2 | Feb – Mar | Extract the shared diagnostic engine (typed traits, golden-output test for the snow blower module; hash format and analytics names locked). **Lawn mowers:** tool plus articles for starts then dies, surging, only runs on choke, won't start after winter (already live), with parts blocks (spark plug, fuel filter, blade, belt) | 1 Feb gate passed |
| 2b | Mar | **Riding mowers:** only the symptoms that differ from push mowers (clicks but won't crank, blades won't engage, battery and safety-switch diagnosis). **Safety interlocks are diagnosed, never bypassed.** Data pull first; no data found yet in the 14 Dec export | Mower module live; data pull |
| 3 | Apr – Jun | **String trimmers** tool; **leaf blowers** (two-stroke handheld; demand peaks November, so ship by September); **chainsaws** tool (chain brake, chain tension, flooded start) with Opus safety review; **pressure washers** after a symptom-level keyword pull (surging, no pressure, leaking) | Mower module indexed; data pull per topic |
| 4 | Ongoing | Repair-or-replace section per module (H2; HRP registry row done); printable seasonal maintenance schedules; manual and model-number decoders from manufacturer-published rules only; verified parts for the few top engines if traffic justifies | Search Console shows demand |

Equipment beyond this list (robotic mowers, log splitters, chippers, edgers, pumps) waits until the first four types earn clicks.

## 6. Visuals

1. Original SVG components are the single source (existing `snow-blower/Diagrams.tsx` pattern). Phase 1 adds: fuel path, spark plug gap, carburetor float bowl, recoil starter, shear pin positions.
2. Export each to `public/images/outdoor-power/*.svg` and WebP with alt text, `ImageObject` data and the image sitemap (review H3). Not built in this PR.
3. Ken's own photos first (review H6; shot list: carburetor bowl, spark plug, air filter, shear pins, auger, fuel cap vent, model sticker). Every external image needs a licence row before it ships.
4. **Opus checks every complex or safety-critical illustration before it is published.** No diagram is added in Phase 0.

## 7. AdSense and affiliate architecture

- Ads are off until AdSense approves FixItReal. When on, the existing `ad-policy.ts` applies to the advice pillar (max two slots, never beside a safety box, a tool, or a parts block).
- Hub and tools: ad-free now. After the February review, the hub may take up to two slots between equipment sections if the data supports it; decide then.
- Affiliate: search links only, always labelled; disclosure beside the links; no affiliate links in header or footer (`check-affiliate-tags` enforces); no more than one parts block per article.
- Editorial integrity: a part is never recommended on a page that does not first explain how to tell the part is the problem.

## 8. Checks and measurement

- Build gates: tsc, lint, unit tests (parts wording tests added in this build), `check-affiliate-tags`, `check-all`, content-qa, structured-data validation.
- Live checks after each deploy: HTTP 200, canonical, sitemap entry, mobile layout, links both ways, Search Console indexing status.
- Measure at 4 weeks (about 12 Jan) and 8 weeks (about 9 Feb): hub impressions and clicks, hub → guide click-through, `affiliate_click` by placement `parts-search`, "not fixed" feedback by cause.

## 9. Risks

| Risk | Mitigation |
|---|---|
| A parts link sends someone to the wrong part | Warning before the link, model-number guide, no fit claim, search phrase only |
| Hub competes with symptom pages | Hub links only; never restates checklists |
| Thin hub | The hub carries a real structure: equipment sections with live guides, a parts-safety explanation, a model-number path and sourced safety principles |
| Parallel sessions edit the same files | Check open PRs and `git log` before each PR; hub registry is one file |
| Search Console quota (about 10 per day, shared by three sites) | Queue: article not yet indexed, hub, new guides |
