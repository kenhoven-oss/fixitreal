# 03: Proposed architecture (draft for Opus review)

Status: PROPOSAL. Nothing here is built yet beyond the existing snow blower troubleshooter.

## 1. Principle

One reusable diagnostic engine plus per-equipment data modules. A new equipment type should take data and tests, with no engine changes. The existing snow blower module is the reference implementation and must keep producing the same answers after migration.

## 2. Engine generalisation

Current state (`src/lib/snow-blower/`): the engine is pure and deterministic, but its types are snow-blower-specific (`MachineType` = gas-single/two/three, battery, corded; `Stage` single/two/three).

Proposed shared core (`src/lib/diagnostics/`):

| File | Purpose |
|---|---|
| `types.ts` | Generic `Equipment`, `MachineProfile` (a set of trait key/values, e.g. `power: gas`, `cycle: 4-stroke`, `drive: self-propelled`, `stage: two`), `Symptom`, `Question`, `Cause`, `CauseRef` (`requires`/`prefers` against traits and answers), `SourceRef`, `SafetyRef` |
| `engine.ts` | `rankCauses(module, symptomId, profile, answers)`: filter on `requires` (never drop on "unsure"), sort by `prefers` matches then `baseRank`. Same algorithm as today, with traits replacing the hard-coded stage/power fields |
| `validate.ts` | Build-time checks: every cause has ≥1 source, every referenced safety id exists, every question id is used, no orphaned causes |
| `enumerate.ts` | `enumerateAnswers` moved here for tests |

Per-equipment module: `src/lib/diagnostics/equipment/<type>/` with `profile.ts` (machine types → traits), `symptoms.ts`, `causes.ts`, `compat.ts` (verified brand matrix only), and safety ids drawn from a **shared** safety library (`src/lib/diagnostics/safety.ts`: spark plug lead off, clear-a-clog with a tool not hands, fuel away from flame, carbon monoxide outdoors only, no backfeeding, chainsaw chain brake, pressure-washer injection injury).

Shared causes (carburetor varnish, stale fuel, fouled spark plug, clogged air filter, stuck float, blocked fuel cap vent, flywheel key) live once in `src/lib/diagnostics/shared/causes.ts` and are referenced by each equipment module. Cause text can carry per-equipment notes.

### Migration safety (non-negotiable)

1. Write a golden-output test first: for every snow blower machine type × symptom × answer combination (`enumerateAnswers`), record the current ranked cause ids.
2. Port the snow blower data onto the shared engine.
3. Byte-identical output is required before the old module is removed. The old module stays one release as a fallback.
4. The page URL `/tools/snow-blower-troubleshooter` and its hash-state format do not change. Old shared links must still open the same result.

## 3. URL structure (additive only)

| Page type | URL | Notes |
|---|---|---|
| Hub | `/outdoor-power` | Links every tool and guide. Built once there are at least 2 equipment types |
| Tool per equipment | `/tools/<type>-troubleshooter` (existing pattern) | snow-blower (live), lawn-mower, generator, chainsaw, string-trimmer, pressure-washer |
| Symptom article | `/advice/<type>-<symptom>` (existing pillar) | e.g. `/advice/lawn-mower-starts-then-dies`. Only for symptoms with measured search demand |
| Shared component guide | `/advice/<component>-<task>` | e.g. `/advice/clean-small-engine-carburetor` serving mower, snow blower and generator searches |

No model-number pages, no brand × symptom × model combinations (scaled-content risk). Brand pages only where a real difference exists (different engine, different fix), and only after Search Console shows demand reaching us.

## 4. Crawlable content

The tool is client-side; every tool page also renders, server-side: what the tool covers, the symptom list with plain-text summaries of top causes, safety notes, FAQs and sources. The interactive part adds the narrowing, not the substance. (Same pattern as the snow blower page today.)

## 5. Parts and affiliate framework

- Parts are recorded in `src/lib/diagnostics/parts.ts` with: generic part type, verified OEM part number (only with a manufacturer source URL and verified date), verified fit list, and a link.
- Where fit is not verified, show a tagged Amazon **search** link (`amazonSearch()`), labelled "Check that the part matches your model and engine number before buying." No ASINs unless pulled from SiteStripe by Ken.
- Generic consumables (fresh fuel stabiliser, carburetor cleaner, spark plug gapper, fuel line) can use verified product links in `ProductPicks`, which is the current FixItReal policy.
- Tracking: extend `affiliate_click` with `equipment`, `symptom`, `cause`, `part_type` properties (no personal data).
- Commission context: Amazon pays a fixed 3% for Lawn & Garden and Tools (Associates Central, fee schedule). Affiliate revenue per visitor will be small; see `05-projections.md`.

## 6. Ads

- Tools stay ad-free (existing policy).
- Articles: existing `ad-policy.ts` limits (max 2 slots, never beside `<SafetyWarning>`, never inside numbered steps).
- New rule proposed: no ad slot before the first diagnostic step on symptom articles.

## 7. Images and illustrations

- Default: original SVG illustrations coded in React (like `snow-blower/Diagrams.tsx`): engine overview, fuel path, carburetor float bowl, spark plug gap, auger shear pin, recoil starter. Labelled generic diagrams, never traced from manufacturer manuals.
- Photos: Ken's own photos first. External images only with a license record.
- License record (`docs/outdoor-power/image-licenses.csv`, created when the first external image is added): filename, source URL, owner, license, commercial use (y/n), modification allowed (y/n), attribution text, verified date, verified by, pages using it.
- Build check (to add): any image under `public/images/outdoor-power/` without a license row (or an `original` / `ken-photo` marker) fails `check-all`.
- Opus reviews complex and safety-critical technical illustrations before publication (Ken's illustrations directive, full version).
- Amazon product images: authorized means only (Creators API once eligible); no scraping or caching. See `REVIEW-OPUS-RESULT.md` H3–H4 for image-search export and Amazon image rules.

## 8. Safety gate

A cause or article cannot ship unless:
1. Every repair step that touches the blade, auger, chain, spark plug or fuel has the matching shared safety id.
2. No step bypasses an interlock, guard, operator-presence control or safety switch. Diagnosis may say "a failed safety switch can cause this; replace the switch". Never "jump it".
3. Generators: carbon monoxide warning on every page; no backfeed or "suicide cord" content; transfer switch = licensed electrician.
4. Opus reviews every new equipment module's safety content before it goes live, and the review is logged in `DECISIONS.md`.

The gate is enforced in `validate.ts` (missing safety ids fail the build) plus human/model review for wording.

## 9. Testing

Unit tests per module (every symptom reachable, every cause reachable from at least one answer path, `requires` never drops on "unsure"), golden-output test for the migration, existing `check-all`, and a Playwright smoke test of each tool page on the Vercel preview.

## 10. Monitoring

- Search Console via OpenRush (`get_search_performance`) weekly: queries containing mower / snow blower / generator / chainsaw / trimmer / carburetor.
- Vercel Analytics events: `<type>_symptom`, `<type>_feedback` (fixed / not fixed), `affiliate_click` with equipment properties.
- "Not fixed" feedback by cause is the signal for which content to improve first.
