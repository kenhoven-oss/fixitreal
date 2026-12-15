# Decision log (append-only)

Format: date — decision — who decided — reason.

- 2026-12-14 — Build the outdoor power repair center inside FixItReal, not as a new site — Ken (directive), Claude recommended — New domain starts with no authority; FixItReal already earns traffic and has the snow blower tool.
- 2026-12-14 — Snow blowers first, generators and carburetor cleaning in January, lawn mowers before March — Claude (Opus), per directive season order — Measured seasonal peaks (`02-research.md`).
- 2026-12-14 — Generalise the existing snow blower engine rather than write a new one; golden-output test required before the old module is removed — Claude (Opus), proposal pending Opus review — Protects the live tool and its shared links.
- 2026-12-14 — Do not target "lawn mower carburetor" and other shopping or "near me" terms with articles — Claude (Opus) — Live SERP is all retailers; local-service intent.
- 2026-12-14 — Phase 1 is docs only; engine rebuild and mower module deferred — Ken (chat, 17:16 ET) — Usage allowance at about 70% today.
- 2026-12-14 — Proceed with the repair center; the ~$500/month aggressive scenario is a worthwhile target — Ken (chat, 17:16 ET) — Plan aims for top-3 rankings, with generator content (highest CPC) prioritised for ad value.
- 2026-12-14 — Handoff steps 1–2 shipped (PR #102): tool page retitled to troubleshooting intent; article embed gets no-start focus, no hash sync, nested headings; analytics events gain `placement`; `KEYWORD-MAP.md` added — Claude (Opus), Ken said "do it" — Review C2/C3.
- 2026-12-14 — Handoff step 4 shipped (PR #103): `/advice/small-engine-model-number`, every location from the manufacturer's own page. HRP registry row added (HRP PR #147): outdoor power equipment, including repair-or-replace, belongs to FixItReal — Claude (Opus), Ken: "continue work for 1 hour".
- 2026-12-14 — Handoff step 6 brought forward and shipped as text-only (PR #104): `/advice/clean-small-engine-carburetor`, manufacturer-sourced (Briggs & Stratton, Toro, Honda, CPSC). No diagrams yet; Opus must check any diagram before it is added. Safety wording self-checked by Opus in the same session (not independent): flagged for Fable — Claude (Opus) — Carburetor search is the largest single term (33,100 re-verified).
- 2026-12-14 — Generator guide (`/advice/generator-wont-start`) built to scope C4 — Claude (Opus) — January search spike.
- 2026-12-14 — Ken: "attack and capture weak key words that will generate a lot of traffic". Guides built from the competitor-gap list: generator, chainsaw sharpening, mower oil, mower smoke, Stihl start, snow blower auger, mower no-start, trimmer no-start. Each manufacturer-sourced; safety-heavy pages reviewed by a fresh-context subagent before merge.
- 2026-12-14 — Ken's tip (his own words, labelled as Ken's Take, not presented as a manufacturer rule): always use ethanol-free gas and drain the carburetor for winter/off-season storage. Added to carburetor, snow blower, generator, oil-change, Stihl, mower no-start and trimmer pages. Supported where possible by manufacturer storage guidance (Honda: run the carburetor out of fuel if unused 3 to 4 weeks; Husqvarna: empty fuel before long-term storage).
- 2026-12-14 — Embedded troubleshooter gains `focus="auger"` (preset symptom only; no engine logic change, C1 freeze respected).

## Reviews actually performed

- 2026-12-14 — Opus 5.5 architecture review, result in `REVIEW-OPUS-RESULT.md`. NOT independent: same model and same session that wrote the plan. Verdict: approve with corrections (freeze snow blower engine until 1 Feb, one search intent per URL, diagnostic embedded in articles, generator scope line, projections corrected). Independent Fable review: planned for 19–20 Dec 2026 (`REVIEW-FABLE.md`).
- 2026-12-14 — Fresh-context Opus subagent safety review (separate agent, not the author's context) of `/advice/generator-wont-start` and `/advice/clean-small-engine-carburetor`: no critical issues; 6 should-fix and 6 minor items (911 step, flooding wait time per Champion, fuel-handling warnings at the step, outdoors for run-dry, plug wire before tipping/removing, unsourced carport and battery-switch claims). All applied before the generator page shipped. Same model family as the author, so Fable's review remains the first fully independent check.
- 2026-12-14 — Same fresh-context subagent reviewed chainsaw sharpening, Stihl start and mower smoke pages: no critical issues; should-fix items applied (fuel/kickback warnings at the step, unsourced phrasing removed, attribution tightened). Where the reviewer could not load a cited page (Cub Cadet support, Briggs Top 5 tips), claims were kept only because the text was confirmed in search results at write time.

## 2026-12-14 (evening) — Pressure washer unloader valve guide
- Built `/advice/pressure-washer-unloader-valve` as the pressure washer entry page (unloader cluster: 4,400 main term; repair 1,600; fix 1,300; replacement 1,000; volumes overlap, not summed). Page one today is Pinterest, Facebook, one explainer and parts sellers. Search demand is seasonal (May peak 8,100, Nov 1,600), so the page is live before spring.
- Sources: AR North America, CAT Pumps data sheets, Generac/DeWalt/Delta/Graco manuals, Briggs & Stratton FAQ, Sears PartsDirect, CDC, Kaiser Permanente, Merck.
- Independent fresh-context safety review done (same reviewer agent as #106–#114): no critical findings; all should-fix and minor items applied (pump-test cautions, removed unsourced 2,000 PSI arithmetic, attribution fixes, trigger lock, burn warning).
- Ken's Take limited to his stated engine fuel tip (ethanol-free gas; drain carburetor before winter).
