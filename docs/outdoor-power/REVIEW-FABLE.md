# Fable review package (planned: weekend of 19–20 Dec 2026)

Status: NOT YET REVIEWED.

## What to review

1. **The six guides moved from HomeRepairPlanner to FixItReal (14 Dec 2026, done without a Fable plan at Ken's request).**
   - FixItReal PR #99 (commit `61e3046`): five new articles, one expanded (`/diy-or-hire/repair-drywall`).
   - HRP PR #145 (commit `098172c`): six 308 redirects to FixItReal, guide files removed.
   - Check: prices and sources on the new pages, safety wording (dryer 240V, basement structural cracks, roof work), redirect correctness.
2. **This folder (Phase 1 plan for the outdoor power repair center).**
   - Strategy and prioritisation (`02-research.md`, `04-roadmap.md`).
   - Projections and their assumptions (`05-projections.md`). Ken's target is the ~$500/month aggressive scenario.
   - Safety gate (`03-architecture.md` §8).
   - Opus review outcome, if it has happened by then (`DECISIONS.md`).

## Expected output

Findings by severity, each with the file and the fix. Record the review in `DECISIONS.md`.
3. **Hub, parts-search framework and expansion plan (15 Dec 2026, written and built by Claude Sonnet 5.5, not by Fable).**
   - `06-hub-and-expansion-plan.md`: strategy, gates, phase order, cannibalization map.
   - `/outdoor-power`, `src/content/outdoor-power-hub.ts`, `src/content/outdoor-power-parts.ts`, `src/components/outdoor-power/PartsSearchLinks.tsx`, `tests/outdoor-power-parts.test.ts`.
   - Check: compatibility and safety wording for shear pins, belts, starters, carburetor and fuel filter; any claim that reads as a fit guarantee; whether the "Check before you buy" and "Safety" text is accurate and sufficient; whether the parts blocks sit only where the page explains the fault; the homepage section (hero untouched); the expansion order, especially riding mowers, chainsaws and generators.

4. **Small-engine center, spring timing and model-specific verdict (15 Dec 2026, written by Claude Sonnet 5.5, not by Fable).**
   - `07-small-engine-center-and-spring-strategy.md` and `research/keywords-spring-2026-12-15.csv`.
   - Check: whether January publishing is justified by the data; whether the 100-impression rule for brand pages is right; whether the shared tool design (power-type first question, no diesel, interlock pathway that never describes bypassing) is safe and worth building; whether the riding mower scope line is strict enough; whether any statement about manufacturer documents goes beyond what was opened.
