# Outdoor Power Equipment Repair Center: project file

Owner: Ken Hoven. Started 14 Dec 2026 from Ken's master directive ("FixItReal.com Outdoor Power Equipment Repair Center") and his follow-up directive on photography and illustrations. Both arrived cut off: the first was re-sent in full; the illustrations directive ends mid-sentence ("Use Opus to review complex and…"), so its last rule is unknown.

This folder is the single source of truth for the project. Read it before doing anything; it exists so nobody (Sonnet, Opus, Fable or a human) has to repeat research.

| File | What it holds |
|---|---|
| `01-baseline.md` | Pre-development baseline of the live site and the rollback plan |
| `02-research.md` | Keyword and competitor findings, with the data source for every number |
| `03-architecture.md` | Proposed architecture: engine, data model, URLs, parts and affiliate, ads, images and diagrams, SEO and safety gates |
| `04-roadmap.md` | Prioritised, season-driven build order |
| `05-projections.md` | Conservative, moderate and aggressive scenarios. All assumptions labelled |
| `DECISIONS.md` | Decision log (append-only) |
| `RISKS.md` | Open risks and unresolved questions |
| `REVIEW-OPUS.md` | Architecture review request |
| `REVIEW-OPUS-RESULT.md` | Review result, required corrections and the revised execution order (supersedes `04-roadmap.md` where they differ) |
| `REVIEW-FABLE.md` | Consolidated review package for Fable (weekend of 19–20 Dec 2026) |
| `research/keywords-2026-12-14.csv` | Raw keyword export (222 rows, OpenRush search index, US) |

## Status (update at the end of every session)

- 14 Dec 2026: Phase 1 research and architecture written. No site code changed. Independent Opus review requested (see `REVIEW-OPUS.md`). Opus self-review done (not independent): approve with corrections; follow the handoff table in `REVIEW-OPUS-RESULT.md`. Fable has reviewed nothing yet.
- 14 Dec 2026: handoff steps 1–2 shipped (PR #102); step 4 model-number guide (PR #103); carburetor guide (PR #104, text only); HRP registry row (HRP PR #147); competitor gap research (`02-research.md` §5). Evening: generator, chainsaw sharpening, mower oil, mower smoke and Stihl start guides live (PRs #106-#111, incl. Ken's fuel tip); auger, mower no-start and trimmer no-start in review (PRs #112-#114). Next: Search Console index requests for all new URLs (quota exhausted 14 Dec), pressure washer unloader valve explainer, diagrams (Opus check).
- 15 Dec 2026: hub `/outdoor-power`, parts-search framework (`src/content/outdoor-power-parts.ts`), homepage section and cross-links built at Ken's request; plan in `06-hub-and-expansion-plan.md`. Not yet reviewed by Fable (19–20 Dec). Next: live verification, Search Console requests (quota), Ken's photos, Phase 1 symptom articles.
- 15 Dec 2026 (afternoon): spring timing, small-engine center and model-specific verdict written in `07-small-engine-center-and-spring-strategy.md`. Spring pages A, B and C scheduled Jan to Feb 2027. Queued for Fable (`REVIEW-FABLE.md` item 4).

## Ground rules that apply to every task here

1. FixItReal's existing URLs, rankings, revenue and running jobs are protected. Incremental, reversible changes only.
2. No fabricated part numbers, compatibility, specifications, prices, statistics, experience, testing, reviews or credentials. Unverified compatibility → a labelled parts-search link with a "verify your model and engine number" instruction.
3. Safety is a publication gate (see `03-architecture.md` §8). Never advise bypassing an interlock, guard or safety switch. No generator backfeeding.
4. Every externally sourced image needs a license record before it ships (`03-architecture.md` §7).
5. Never claim another model reviewed something unless that review happened and is recorded in `DECISIONS.md`.
6. Measured numbers and projections are always labelled as such.
- 08 tracking plan, 09 diagnostic tool estimator design, 10 illustration library: plans written 15 Dec 2026, not built.
