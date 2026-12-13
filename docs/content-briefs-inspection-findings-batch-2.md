# Content briefs: inspection-finding pages, batch 2 (2026-12-12)

Plan for six new `/advice/` pages. Written before the build; the builder follows it, the reviewer checks the result against it.

## Why these six

Search Console, 28 days to 2026-12-12: the six inspection-finding pages published 2026-11-07 (open hot outlet, exterior outlet without GFCI, seized shutoff valve, tub spout diverter, open knockouts, no main disconnect) went from 10 to 143 clicks and rank at positions 5-9. This batch repeats that format on topics the site does not cover yet.

Monthly US search volumes below are keyword-index ESTIMATES (pulled 2026-12-12), not measured demand.

| Slug | Main queries (est. monthly searches) |
|---|---|
| `open-ground-outlet` | open ground outlet 2,400; ungrounded outlet 880; bootleg ground 390; how to ground an ungrounded outlet 320 |
| `hot-neutral-reversed-outlet` | hot neutral reversed 1,600; reversed polarity outlet 880; hot ground reverse fix 480; hot ground reversed 210 |
| `open-neutral-outlet` | open neutral outlet 1,600; open neutral meaning 720; how to fix open neutral 320 |
| `double-tapped-breaker` | double tapped breaker 1,300; double tap breaker 1,300; double tapping electrical 320; double tapped neutral 260 |
| `federal-pacific-stab-lok-panel` | federal pacific panel 5,400; federal pacific electrical panel 5,400; federal pacific breakers 3,600 |
| `aluminum-wiring-in-house` | aluminum wiring in house 1,600; aluminum wiring pigtail 480; when was aluminum wiring used in homes 260 |

Rejected: "GFCI won't reset" (already covered by `/advice/gfci-outlet-keeps-tripping`); knob-and-tube and expansion-tank topics (head terms, too competitive for one night).

## Rules for every page

**Files.** One file per page: `src/content/articles/advice/<slug>.mdx`. Create only your assigned files. Do not edit, rename or delete anything else. Do not run `npm run build`, do not commit, do not push.

**Template.** Model the structure on `src/content/articles/advice/open-hot-outlet.mdx` (read it first, including its correction note: this site has already published one wrong electrical explanation, so accuracy outranks everything else here).

**Frontmatter** (schema: `src/lib/articles.ts`):
- `title`: 30-60 characters, sentence case, leads with the search phrase.
- `slug`: exactly as assigned. `pillar: "advice"`. `author: "ken-hoven"`. `ymyl: true`.
- `description`: 100-160 characters, says what it means, whether it is dangerous, who fixes it.
- `publishedAt` and `updatedAt`: `"2026-12-12"`.
- `readingMinutes`: body words divided by 250, rounded.
- `keywords`: 5-8, from the table above plus close variants.
- `citations`: 3-5. Start from the sources listed in your brief. Open every URL and confirm it loads and supports what the page says. You may add up to two more, only from: manufacturer documentation, CPSC, NFPA, OSHA, ESFI, UL, InterNACHI, JLC, EC&M, a utility, or a court/government record. No contractor blogs, no Wikipedia, no forums, no InspectAPedia.
- `related`: 5-6 entries, `path` + `label`. Only paths from the allowed list at the bottom.
- `faq`: 4 entries, answers 40-90 words, each answering a real query variant from the table. No FAQ may repeat an H2 word for word.

**Body.**
- 1,000-1,600 words. H2 sections only (H3 only if truly needed). No H1 (the template renders the title).
- The first paragraph answers the query in 2-3 sentences: what the term means, how serious it is, who fixes it. This is the passage search engines quote, so it must be exactly right and stand alone.
- Then, in an order that suits the topic: what it means; why it matters; how to tell how big the problem is (one outlet or many; warning signs); the fixes; what not to do; what it costs; buying or selling a house with it; bottom line.
- Plain language for a homeowner holding an inspection report. Define each trade term once.
- Allowed MDX components: `<SafetyWarning title="...">...</SafetyWarning>` (at most one per page). No other components, no images.
- Do not write raw `<`, `>`, `{` or `}` characters in prose (MDX will break). Write "under 5", "240 volts".

**Honesty rules (owner's standing rules, not negotiable).**
- No first-person singular, no anecdotes, no "we tested", no invented experience, statistics, survey results or quotes. The byline is a homeowner, not a licensed electrician; claim nothing more.
- Every factual claim must be supported by a cited source or by the fact sheet in your brief. If you cannot verify a claim from the fact sheet, leave it out and list it in your hand-back.
- No Amazon or other affiliate links, no product recommendations, no phone numbers, no quote forms or "get quotes" calls to action (the page template inserts those).
- Never state which lights a tester shows by position. Say the pattern varies by brand and to read the legend printed on the tester.
- Code references: use only the NEC section numbers given in the brief, call it "the National Electrical Code (NEC)", and say local adoption and amendments vary. Say "not permitted by the NEC", never "illegal".
- Safety line: anything inside the breaker panel is electrician work, full stop. Replacing a receptacle is described only as a careful-homeowner job with the breaker off and the outlet verified dead with a non-contact tester, as the open-hot page does.

**Costs.** Use only figures already published on FixItReal, and link the page they come from:
- Electrician trip fee $80-$200 covering the first 30-60 minutes, then $60-$130 per hour: `/costs/electrician-service-call`.
- A simple one-visit repair, visit and repair together, typically $150-$350: stated on `/advice/open-hot-outlet`, consistent with the service-call guide.
- Electrician swap of one GFCI receptacle $100-$185: `/diy-or-hire/gfci-outlet`.
- Opening drywall to reach a hidden connection adds $200-$600 with patching: stated on `/advice/open-hot-outlet`.
- Panel replacement $1,500-$4,500: `/tools/diy-or-hire/replace-panel`.
Give no other dollar figure. Where the site has no figure (rewiring, running new grounds, aluminum remediation), explain what drives the price and say to get itemized quotes.

**Mechanical checks before you hand back.**
```
node --experimental-strip-types /home/claude/work/check-frontmatter.mjs /home/claude/fixitreal <your two .mdx paths>
```
Both must print `ok`. Also re-read each page once against its fact sheet.

**Hand-back (short).** For each page: path, body word count, the citations used (URL + what each supports), any claim from the fact sheet you could not verify and therefore left out or changed, and up to four suggested cross-links FROM existing articles (file, the existing sentence, the sentence with the link added). Do not apply those cross-links yourself.

---

## Brief 1: `open-ground-outlet`

Title idea: "Open ground outlet: what it means, the risk, the fix".

Fact sheet:
1. Meaning: a three-slot receptacle whose ground contact is not connected to an equipment grounding conductor running back to the panel. The outlet still powers whatever is plugged in, which is why it goes unnoticed until an inspector's plug-in tester shows the "open ground" pattern. Also called an ungrounded three-prong outlet.
2. Why it matters: the ground is the low-resistance path that lets a breaker trip when a hot wire touches a metal case. Without it the case can stay energized and shock whoever touches it. Surge protectors also rely on the ground.
3. Usual causes: (a) an older house wired with two-wire cable, where someone replaced two-slot receptacles with three-slot ones without adding a ground (InterNACHI: grounding of receptacles has been required in new construction since 1962); (b) a ground wire that exists but is loose or was never attached at this receptacle or at a box earlier on the circuit.
4. Sizing it up: one outlet in a newer house usually means a loose or missing connection, a short repair. Most outlets in an older house usually means two-wire circuits, a planning decision rather than a repair.
5. Fixes the NEC recognizes when there is no ground in the box (NEC 406.4(D)(2)): install a GFCI receptacle marked "No Equipment Ground"; or protect the circuit with a GFCI breaker or upstream GFCI receptacle and mark the three-slot receptacles it feeds "GFCI Protected" and "No Equipment Ground"; or go back to a two-slot receptacle. A ground wire must not be connected between the GFCI and the receptacles it feeds. The alternative is a real ground: new grounded cable, or a separate grounding conductor run to a point the NEC allows (NEC 250.130(C)). That last option is electrician work.
6. A GFCI gives shock protection but does not create a ground. The tester will still read open ground. Verify from a source before including: a plug-in tester's GFCI test button will not trip a GFCI on an ungrounded circuit, so use the TEST button on the device itself.
7. What not to do: a "bootleg ground" (a jumper from the neutral terminal to the ground screw). It is not permitted by the NEC, it can put line voltage on metal cases if the neutral ever opens, and it fools a three-light tester into reading "correct". Also: a three-to-two "cheater" adapter is not a permanent fix, and a ground wire clamped to a nearby pipe is not an approved ground.
8. Where a real ground is worth paying for: computers and surge protection, and appliances whose manuals call for a grounded outlet. Say "check the manual"; do not list code-required appliances.
9. Costs: loose ground at one receptacle, a one-visit repair; GFCI retrofit per the GFCI figure; new grounds or rewiring, no figure, explain drivers (wall and attic or crawl-space access, number of circuits).
10. Selling or buying: common in older homes and usually negotiated; link `/advice/home-inspection-what-must-be-fixed`. Make no legal claims.

Starting sources: `https://www.nachi.org/ungrounded-electrical-receptacles.htm`; `https://www.ecmweb.com/content/article/20896746/replacing-2-wire-ungrounded-receptacles`; `https://www.jlconline.com/how-to/electrical/plug-in-electrical-testers_o/`; NFPA 70 page (same URL the open-hot page uses).

## Brief 2: `hot-neutral-reversed-outlet`

Title idea: "Hot/neutral reversed outlet: what it means and the fix".

Fact sheet:
1. Meaning: the hot (usually black) and neutral (usually white) wires are on the wrong terminals, at that receptacle or somewhere earlier on the circuit. Also called reversed polarity. The outlet still works.
2. Why it matters: plugs and devices are polarized so the switch breaks the hot wire and exposed parts such as a lamp's threaded socket shell sit on the neutral. Reversed, the shell can be energized even with the lamp off, and a switched-off appliance still has live parts inside. It is a shock hazard more than a fire hazard. The NEC does not permit reversing polarity at a terminal (NEC 200.11).
3. Causes: a receptacle replaced with the wires swapped (white on the brass screw, black on the silver) is the common one; a swap at a splice or at an earlier receptacle makes every outlet after it read reversed.
4. One or many: several in a row usually trace to one mistake upstream.
5. Fix at the receptacle: breaker off, verified dead, hot to the brass screw, neutral to the silver, ground to green. Careful-homeowner job under the same conditions the open-hot page gives. Electrician if the wire colors do not make sense, the wiring is old cloth-covered or aluminum, the receptacle looks right but still tests reversed (the swap is upstream), or more than one fault shows.
6. "Hot/ground reversed" on the tester: treat it as stop-using-it-now. Turn the breaker off and call an electrician. Verify from JLC or another allowed source before saying more; pro sources report that this pattern often comes from an open neutral with something else on the circuit drawing power, not from a literal hot-ground swap. If you cannot verify, say only that it needs an electrician with a meter.
7. Tester limits: a three-light tester cannot detect a neutral and ground swapped with each other, or a bootleg ground, and can mislead when two faults are present.
8. Do not confuse with a GFCI whose Line and Load are reversed: link `/diy-or-hire/gfci-outlet` in one sentence.
9. Costs: one-visit repair figures only.

Starting sources: JLC plug-in testers article; NFPA 70 page; ESFI home electrical safety (`https://www.esfi.org/home-electrical-safety/`).

## Brief 3: `open-neutral-outlet`

Title idea: "Open neutral outlet: meaning, dangers, how it gets fixed".

Fact sheet:
1. Meaning: the neutral (return) wire is broken or disconnected between the outlet and the panel. Nothing plugged in will run, but the hot wire at the outlet is still live. That is the difference from an open hot, where no power reaches the outlet. Stay consistent with the open-hot page's wording.
2. Dangers: (a) the outlet looks dead but is energized; (b) with something plugged in and switched on, wiring on the neutral side past the break can sit at line voltage; (c) a loose neutral connection can arc and overheat; (d) if the broken neutral is one shared by two circuits, or the main neutral for the house, 120-volt devices can get far too much or too little voltage.
3. Signs it is bigger than one outlet: lights that go noticeably brighter in one area while dimming in another, especially when a large appliance starts, or trouble on several circuits at once. That points to the main or a shared neutral: call the utility and an electrician right away. Read `/advice/why-do-my-lights-flicker` first and do not contradict it.
4. Causes on a single circuit: a loose back-stab or screw connection at this receptacle or the one before it, a failed connector in a splice, a worn receptacle, damaged cable. The break is usually at the last outlet that works or the first that does not.
5. Unlike an open hot, a tripped breaker or GFCI is not the explanation (those cut the hot). Checking them is harmless but will not fix it.
6. What to do: unplug what is on the dead outlets, switch that breaker off, call an electrician. Do not keep trying the outlet.
7. How an electrician finds it: meter readings hot-to-neutral against hot-to-ground, starting at the last working outlet; remake the connections on screw terminals; replace the receptacle if worn.
8. DIY stance: because the box holds a live wire while seeming dead, send this to an electrician unless the homeowner is experienced and verifies dead with the breaker off.
9. Costs: one-visit repair; drywall figure if the break is in a hidden box.
10. Tester note: same caution as the other pages; a three-light tester screens, a meter diagnoses.

Starting sources: JLC plug-in testers article; NFPA 70 page; ESFI; add a utility or ESFI page on lost/loose neutral if you find one that loads.

## Brief 4: `double-tapped-breaker`

Title idea: "Double-tapped breaker: is it a hazard, and what's the fix?".

Fact sheet:
1. Meaning: two wires under a breaker terminal designed and listed for one. Also "double tap" or "double lugging".
2. Why inspectors flag it: a terminal built for one wire cannot clamp two reliably; a loose wire heats and arcs. The NEC requires a terminal used for more than one conductor to be identified for that use (NEC 110.14(A)).
3. Not always a defect: some breakers are listed for two wires. Schneider Electric states that Square D QO and QOB breakers, 10 through 30 amp, accept two copper conductors, #14 to #10, under one terminal, and that this does not apply to QOT tandem breakers or to GFI, AFI, CAFI or DF versions (FAQ FA97891). Mention Homeline or any Eaton/Cutler-Hammer breaker ONLY if you find the manufacturer's own document saying so; otherwise say "some other breakers are also listed for two wires; the breaker's label says so".
4. How it happens: the panel was full when a circuit was added, or an add-on such as a doorbell transformer was tied onto an existing breaker.
5. Fixes, all electrician work: join the two wires to one short wire with a listed connector inside the panel and land that single wire on the breaker (only where it is right for both to share one circuit); move one wire to its own breaker if a space is free; use a tandem breaker only where the panel's label allows it; swap in a breaker listed for two wires where the panel accepts it. A full panel may mean a subpanel or panel replacement.
6. Related finding, double-tapped neutrals: the NEC requires each neutral to end in its own terminal (NEC 408.41; Schneider FAQ FA98514 says the same for QO and Homeline load centers). Ground wires may share a terminal only as the panel's label allows.
7. How urgent: usually a low-cost correction to make soon. Urgent if there is discolored or melted insulation, buzzing, a warm breaker, a burning smell, or flickering on that circuit.
8. DIY: no. Even with the main breaker off, the service conductors and main lugs in the panel stay live.
9. Costs: one-visit repair figures; panel replacement figure only as the full-panel case.
10. Selling or buying: a routine, inexpensive item; ask for a repair by a licensed electrician with a receipt, or a credit.

Starting sources: `https://www.se.com/us/en/faqs/FA97891/`; `https://www.se.com/us/en/faqs/FA98514/`; NFPA 70 page; an InterNACHI page on double taps if one loads.

## Brief 5: `federal-pacific-stab-lok-panel`

Title idea: "Federal Pacific Stab-Lok panel: the risk and what to do".

This page names a manufacturer. Every statement about the product must come from a CPSC document, a court record, a peer-reviewed paper, or be clearly attributed opinion. Tone: neither scare-selling nor dismissive.

Fact sheet (items 1-4 are from the CPSC release, originally issued March 3, 1983, revised February 18, 2011; read it in full):
1. The CPSC investigation began in June 1980, when Reliance Electric, parent of Federal Pacific Electric (FPE), reported that many FPE breakers did not fully comply with Underwriters Laboratories requirements.
2. CPSC testing confirmed that the breakers fail certain UL calibration test requirements.
3. The CPSC closed the two-year investigation on March 3, 1983, citing its limited budget and the uncertainty of a costly investigation, and said the data then available did not establish a serious risk of injury.
4. The 2011 revision adds that the Commission closed the matter without making a determination as to the safety of FPE breakers. So "the CPSC cleared them" is wrong, and "the CPSC recalled them" is also wrong: no recall was issued.
5. The hazard described by critics: a breaker that fails to trip on an overload or short circuit lets the wire overheat. A panel can seem fine for decades because breakers are rarely called on to trip. Attribute independent test findings to their author and paper (J. Aronstein and R. Lowry, IEEE Transactions on Industry Applications, 2012) only if you can open a reliable copy or abstract; quote no failure percentage you have not read in the source.
6. New Jersey class action finding against FPE under the state's Consumer Fraud Act: include only if you verify it from a court record or other allowed source; otherwise leave it out.
7. Identifying one: the panel label or door reads "Federal Pacific Electric", "FPE" or "Stab-Lok". Include any further visual identifier only if an allowed source states it.
8. What to do: do not open the panel or "test" breakers by overloading a circuit; have a licensed electrician inspect it; say plainly that replacement of the panel is what electricians and inspectors commonly recommend, and that this is a recommendation, not a government order. Replacement breakers: mention only what you can source.
9. Insurance: include only a sourced, specific statement; otherwise say to ask the insurance agent before buying, with no claim about what insurers do.
10. Costs: panel replacement figure, with the cost drivers named on that page.
11. Selling or buying: expect it on the inspection report; link `/home-inspection-repairs/which-inspection-repairs-sellers-must-fix`.

Starting sources: `https://www.cpsc.gov/Newsroom/News-Releases/1983/Commission-Closes-Investigation-Of-FPE-Circuit-Breakers-And-Provides-Safety-Information-For-Consumers`; NFPA 70 page; ESFI.

## Brief 6: `aluminum-wiring-in-house`

Title idea: "Aluminum wiring in a house: the risk and the 3 real fixes".

Read CPSC Publication 516 (June 2011) in full first: `https://www.cpsc.gov/s3fs-public/516.pdf`. The page's facts come from it; use its wording for dates, risk and repairs, paraphrased.

Fact sheet (confirm each against the PDF; where the PDF differs, the PDF wins and you note it in the hand-back):
1. Scope: aluminum branch-circuit wiring used in homes built or rewired in roughly 1965-1973. This is the small-gauge wiring feeding outlets, switches and lights.
2. Risk: connections at outlets, switches and splices can overheat. Include the publication's comparative-risk statement only exactly as the PDF gives it.
3. How to tell: markings on the cable jacket (the PDF describes them), visible where cable is exposed, such as an unfinished basement, attic or at the panel. Warning signs the PDF lists; and its point that failing connections often give no warning.
4. The three permanent repairs the CPSC recognizes: complete replacement with copper cable; the COPALUM crimp-connector method; the AlumiConn connector as an acceptable alternative.
5. What the CPSC says is not adequate: ordinary twist-on connectors for joining copper to aluminum, and CO/ALR switches and receptacles as a complete repair. Match the PDF's wording closely. This must agree with the correction note on `/diy-or-hire/gfci-outlet`.
6. Homeowner stance: not a DIY repair; a qualified electrician with aluminum-remediation experience.
7. Costs: the site has no figures; give none. Explain drivers: every outlet, switch, fixture and splice is a connection to remediate; access; house size.
8. Buying or selling: ask what remediation was done, by whom, with which method, and for paperwork. Insurance: same rule as Brief 5.
9. Do not discuss larger stranded aluminum conductors (service entrance, ranges) beyond one sentence saying the CPSC concern is the branch-circuit wiring, and only if the PDF supports it.

Starting sources: the CPSC PDF; `https://www.cpsc.gov/Newsroom/News-Releases/2003/May-Is-National-Electrical-Safety-Month-Good-News-for-Homeowners-Aluminum-Wiring-Fix-Still-Available`; NFPA 70 page.

---

## Allowed internal link targets

New pages in this batch (all will exist together): `/advice/open-ground-outlet`, `/advice/hot-neutral-reversed-outlet`, `/advice/open-neutral-outlet`, `/advice/double-tapped-breaker`, `/advice/federal-pacific-stab-lok-panel`, `/advice/aluminum-wiring-in-house`.

Existing: `/advice/open-hot-outlet`, `/advice/outlet-not-working`, `/advice/exterior-outlet-no-gfci`, `/advice/gfci-outlet-keeps-tripping`, `/advice/breaker-keeps-tripping`, `/advice/why-do-my-lights-flicker`, `/advice/missing-switch-cover-plates`, `/advice/open-knockouts-electrical-panel`, `/advice/no-main-disconnect-electrical-panel`, `/advice/unlabeled-electrical-panel-fix`, `/advice/home-inspection-what-must-be-fixed`, `/advice/pre-inspection-checklist-for-sellers`, `/advice/three-contractor-quotes`, `/advice/vetting-a-contractor`, `/diy-or-hire/gfci-outlet`, `/tools/diy-or-hire/replace-panel`, `/costs/electrician-service-call`, `/costs/electrician-hourly`, `/what-is-this/burning-smell-from-outlet`, `/what-is-this/outlet-with-buttons`, `/emergency-repairs/outlet-smoking`, `/home-inspection-repairs/which-inspection-repairs-sellers-must-fix`, `/home-inspection-repairs/repair-credit-vs-fix-before-closing`, `/resources/sample-home-inspection-report`.

Each page links in its body to at least two sibling pages from this batch and two existing pages, with anchor text that names the other page's topic.
