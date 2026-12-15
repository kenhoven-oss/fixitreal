# 09. Diagnostic tool: cost, time, difficulty and repair-or-replace estimator

Status: design only, 15 Dec 2026. Written by Sonnet 5.5. Not built. The snow blower engine in `src/lib/snow-blower/` stays frozen until 1 Feb 2027 (constraint C1). Needs Fable review before any build.

## What Ken asked for
- Estimated DIY repair cost, diagnostic difficulty, repair time, and relevant affiliate links in the diagnostic tool.
- A repair-versus-replace estimator using equipment age, condition, replacement cost, estimated parts cost, labor cost and repair difficulty.

## The honesty rule that shapes the design
FixItReal has no sourced price database for small-engine repairs, and the project rule is no invented prices, volumes or compatibility. So the tool must not print its own dollar figures for repairs.

## Design: three result cards, in order
1. **Likely cause and the safe next step.** From the diagnostic pathway, same as the snow blower tool. Warning first.
2. **Effort card.** Difficulty (easy, moderate, dealer job) and time (under 30 minutes, an hour or two, half a day or more) per cause. These are labelled "our estimate" and written by hand per cause, then reviewed by Opus. No dollars here.
3. **Parts and cost card.** Parts shown as tagged Amazon search links from the existing parts registry (warning first, no fit claims). Cost: the visitor can type the part price they find, and a dealer quote if they have one. The tool uses only numbers the visitor typed.

## Repair-or-replace estimator (separate step, optional)
Inputs, all visitor-entered unless noted:
- Equipment type (from the pathway) and age in years (bands: under 3, 3 to 7, 8 to 12, over 12).
- Condition (runs well when it runs, worn but working, rusted or cracked deck or frame, unsafe).
- Replacement cost of a comparable new unit (visitor types it; no tool-supplied price).
- Parts cost (visitor types it, or taken from the part price they typed).
- Labor: DIY (no labor cost), or a shop quote the visitor types.
- Repair difficulty (from the effort card).

Output is a plain comparison and a conservative message, not a verdict: total repair cost against replacement cost, the age band, and the condition. A rule such as "repair if the cost is under about half of replacement" is common advice but **we have no source for it**. Do not ship a numeric threshold until we find a citable one (manufacturer, extension service or consumer group). Until then the output shows the ratio and says "the closer this is to the replacement cost, the more a replacement makes sense, especially on an older or worn machine."
Always show: safety condition overrides cost. If the condition is "unsafe" (cracked deck, damaged guards, fuel leaks), the output says stop using it, regardless of numbers.

## Why this does not conflict with HomeRepairPlanner
HRP's ownership file (§2f, 14 Dec) gives outdoor power repair-or-replace and small-repair prices to FixItReal, and says FixItReal builds no HRP-style cost calculators. This design stays inside that line: no cost database, no regional price tables, no budget calculator. It only compares numbers the visitor typed. No HRP outdoor power content. Linking to HRP for large home projects is fine.
Fable should confirm that a comparison of visitor-entered numbers is not an "HRP-style calculator" before build.

## Affiliate links
- Only the existing `PartsSearchLinks` groups and `amazonSearch()` (tag `fixitreal-20`). Placement name `parts-search` or a tool-specific one, logged by the existing `affiliate_click` event.
- Replacement-unit shopping links: not in the first version. Revisit after Search Console data.
- No prices, ratings or urgency language shown by us.

## Safety scope
- Gas four-stroke, gas two-stroke, battery and corded electric as first question. No diesel (doc 07).
- Fuel system, electrical and blade steps always carry the warning first. Nothing tells the visitor to run an engine in an unsafe state (for example with a loose fuel cap).
- Opus reviews every cause, effort rating and warning against the actual manufacturer documents (see review standard in DECISIONS).

## Build order (after the 1 Feb gate)
1. Pathway data for lawn mowers first (largest demand), then trimmers and blowers.
2. Effort card with hand-written, reviewed ratings.
3. Parts card.
4. Estimator, only once a citable threshold exists or Fable approves the no-threshold wording.
5. Tool events from doc 08.
