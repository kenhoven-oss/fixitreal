# Content briefs: top-search pages and no-see-ums (2026-12-12)

Plan written by Fable for Opus to build. Ken's workflow applies: Fable writes the plan, Opus builds, Fable checks the built work, Opus deploys.

Approval basis: Ken asked on 2026-12-12 for the top-five keyword gaps to be built, plus a page for no-see-ums, with Amazon links, and published. This is a separately approved exception to the no-new-content phase set on 2026-12-11. Nothing else is in scope.

## 1. What gets built

| # | Page | Type | Main searches (monthly US, estimated) |
|---|---|---|---|
| 1 | `/tools/best-toilet-flappers-and-fill-valves` | Edit of an existing page (no new URL) | toilet flapper replacement 74,000; toilet flapper replace 60,500; how to replace toilet flapper 6,600 |
| 2 | `/advice/how-to-unclog-a-toilet` | New | how to unclog a toilet 74,000; unclog toilet without a plunger 40,500 |
| 3 | `/advice/how-to-get-rid-of-drain-flies` | New | drain flies 90,500; how to get rid of drain flies 33,100; drain fly larvae 14,800 |
| 4 | `/advice/black-mold-in-house` | New, safety-sensitive | black mold 110,000; mold vs mildew 27,100; will bleach kill mold 22,200 |
| 5 | `/advice/french-drain` | New | french drain 90,500; what is a french drain 12,100 |
| 6 | `/advice/no-see-ums` | New | no-see-ums 90,500 (not verified, cluster estimate); how to get rid of no-see-ums 2,400; no-see-ums in the house 390-480; no-see-um screen 390 |

Decisions already made (do not reopen):

- **Flapper (1) is an edit, not a new page.** The site already has the buying guide and the running-toilet article. A third flapper page would split the topic three ways. The guide earns almost no search traffic today, so retitling it carries little risk.
- **French drain (5) stays out of cost.** HomeRepairPlanner already owns `https://homerepairplanner.com/guides/french-drain-installation-cost`. The FixItReal page explains what it is, when it is the right fix and when it is not, and links to that guide for prices. No cost table, no cost keyword in the title.
- **Black mold (4) is safety-sensitive.** `ymyl: true`. Every health statement comes from CDC or EPA wording. No fear language, and no playing it down either.
- **No-see-ums (6) stays in the home-repair lane.** The page is about keeping them out of the house: screens, gaps, fans, moisture. It is not a bite-treatment or pest-control-company page. It uses the spelling variants Ken asked for (see Brief 6).
- **Protected pages are not edited.** New pages may link to them. The register is in the Project doc `claude/protected-pages-and-baselines.md`. `/tools/best-drain-snakes-for-homeowners` is on it: link to it, do not touch it.

## 2. Who does what

Three Opus agents work at the same time in the same checkout, each on its own files:

- **Agent A (toilets):** Brief 1 and Brief 2, plus the cross-links listed for A in section 6.
- **Agent B (drains and drainage):** Brief 3 and Brief 5, plus the cross-links for B.
- **Agent C (mold and no-see-ums):** Brief 4 and Brief 6, the product-pick blocks in section 5 (all five blocks, pasted as written), the audit note in section 5, plus the cross-links for C.

Rules for agents while building:

- Edit only the files assigned to you. Do not run any `git` command. Do not run `npm run build`, `npm run dev`, or anything that writes to `.next/`. Fable runs the build and checks once, after all three agents finish.
- Read `AGENTS.md` first. For the `page.tsx` edit (Agent A), read the relevant guide under `node_modules/next/dist/docs/` before changing anything structural. Do not change routing, metadata shape or imports beyond what the brief asks.
- Model new articles on `src/content/articles/advice/open-ground-outlet.mdx` (frontmatter shape and tone).
- Check each new page before handing back: `node --experimental-strip-types /home/claude/work/check-page.mjs <path-to-file.mdx>`. It must print `OK`. Fix every `ERROR`; explain any `warn` you leave in your hand-back.

## 3. Rules for every new page

**File and frontmatter** (schema: `src/lib/articles.ts`)

- One file: `src/content/articles/advice/<slug>.mdx`.
- `title`: 30-60 characters, sentence case, starts with the search phrase. Use the title in the brief unless it breaks a rule.
- `slug`: as given. `pillar: "advice"`. `author: "ken-hoven"`. `ymyl`: as given in the brief.
- `description`: 100-160 characters. Says what the reader gets. No hype.
- `publishedAt: "2026-12-12"` and `updatedAt: "2026-12-12"`.
- `readingMinutes`: body words divided by 250, rounded.
- `keywords`: 5-8, from the brief.
- `citations`: 3-5. Open every URL. Confirm it loads and that it says what the page says it says. Allowed source types only (below).
- `related`: 5-6 entries, `path` and `label`, only from the allowed list in the brief.
- `faq`: exactly 4, each answer 40-90 words, each answerable from the page's own sources. Use real search questions from the brief.
- `howTo`: optional, only on Brief 2. Follow the shape in `advice/faucet-dripping.mdx`.

**Body**

- 1,000-1,600 words. H2 headings only. No H1.
- First paragraph answers the search in 2-3 sentences. A reader who stops there should still have the right answer.
- Allowed components: one `<SafetyWarning title="...">...</SafetyWarning>` at most, and one `<ProductPicks id="..." />` at most, using the block id named in the brief. Place the picks block right after the section that uses those items. No other components, no images.
- No raw `<`, `>`, `{` or `}` in prose. Write "less than", "more than".
- Plain words. Short sentences. Numbered steps where the reader has to do things in order.

**Honesty rules (owner's, not negotiable)**

- No first person. No invented experience, customers, tests or statistics.
- Every factual claim is supported by a cited source or by the fact sheet in the brief. If you cannot verify a fact-sheet item from an allowed source, leave it out and list it in your hand-back. Items marked "verify" in a fact sheet must be confirmed before use.
- Never weaken a safety warning. Never add urgency that the source does not support.
- No Amazon links, product names, prices, phone numbers or quote calls-to-action in the body. The template adds the quote box and ads. Product links live only in `src/content/product-picks.ts`.
- Cost figures: only numbers already published on FixItReal, with a link to that page. The brief lists the ones you may use. No new cost claims.
- Where sources disagree, say so plainly and say what both agree on.

**Allowed sources**

- Government: EPA, CDC and NIOSH, CPSC, FEMA, HUD, state and local health departments, city water and sewer utilities, Call 811.
- University extension and land-grant universities.
- Code bodies: ICC, IAPMO.
- Manufacturer documentation for the product type discussed (Fluidmaster, Korky, Kohler, American Standard, TOTO, Oatey, RIDGID, Phifer, NDS, ADS).
- Trade publications: JLC, Fine Homebuilding, This Old House. At most one per page.
- Not allowed: plumber, pest-control, remediation or contractor company sites; retailer how-to pages; Wikipedia; forums; InspectAPedia; affiliate sites; AI summaries.

## 4. Briefs

### Brief 1 (Agent A): add flapper replacement steps to the flapper guide

File: `src/app/tools/best-toilet-flappers-and-fill-valves/page.tsx`. This is a React page, not MDX. Keep its structure, picks data, affiliate fields, breadcrumbs, schema blocks and the URL exactly as they are.

Changes, and only these:

1. `pageTitle`: `"Toilet flapper replacement: best flappers and fill valves"` (57 characters). It feeds both the H1 and the title tag; keep that.
2. `pageDescription`: rewrite to 140-160 characters so it covers both halves: which flapper to buy (2-inch or 3-inch) and how to swap it. No prices that are not already on the page.
3. Add one new section, heading `How to replace a toilet flapper`, placed directly after the picks block and before the FAQ. Use the same heading and text classes as the existing "Diagnose first" section. Numbered steps, in an ordered list styled like the rest of the page.
4. Add one FAQ entry to the `faqs` array: "How long does it take to replace a toilet flapper?" Answer 40-70 words, from the sources. Leave the four existing entries as they are.
5. Add `/advice/how-to-unclog-a-toilet` to the page's "Related reading" list (Brief 2 creates it).

Fact sheet for the new section:

1. Find the size first. Flush valves are 2-inch or 3-inch. Verify from Fluidmaster or Korky documentation how they tell a homeowner to check (they compare the drain opening at the bottom of the tank to a common object, or give the measurement). Use the manufacturer's own description.
2. Shut the supply valve under the tank (clockwise). Flush and hold the handle to empty the tank.
3. Unhook the chain from the flush lever. Lift the old flapper off the two pegs on the overflow tube, or slide its ring up and off the tube, depending on the type.
4. Wipe the flush valve seat clean. Feel for mineral crust, nicks or cracks. A flapper cannot seal on a rough seat. Verify from a manufacturer source before stating how to deal with a damaged seat; if none supports it, say only that a damaged seat means the flush valve needs repair or replacement and link `/diy-or-hire/toilet`.
5. Fit the new flapper the same way the old one came off. Hook the chain with a little slack. Verify the slack figure from the manufacturer; the site's running-toilet article says about 1/2 inch. Too tight and the flapper cannot seat; too long and the chain can get trapped under it.
6. Adjustable flappers have a dial or float setting matched to the toilet's gallons per flush. Verify from the manufacturer and state it as they do.
7. Turn the water on, let the tank fill, flush twice, then repeat the dye test already described higher up the page.
8. Flappers wear out. EPA WaterSense advises replacing them at least once every five years. In-tank drop-in cleaners can damage a flapper (NYC DEP brochure). Verify both before use.
9. If the toilet still runs after a new flapper: point to `/advice/why-does-my-toilet-keep-running` for the fill valve, chain and water-level checks.

Starting sources: `https://www.epa.gov/watersense/home-maintenance`; `https://www.epa.gov/watersense/fix-leak-week`; `https://www.nyc.gov/assets/dep/downloads/pdf/water/drinking-water/toilet-detect-leak-brochure.pdf`; `https://www.portland.gov/water/water-efficiency-programs/fixatoiletleak`; Fluidmaster and Korky flapper installation pages (locate and open). This page has no `citations` frontmatter; name the source in the sentence where a fact needs it ("EPA's WaterSense program advises...") and link it the way the page already links external sources, if it does. If the page has no external links today, name the source in text without a link.

Do not change the dye-test wait time already on the page.

### Brief 2 (Agent A): how to unclog a toilet

- File: `src/content/articles/advice/how-to-unclog-a-toilet.mdx`
- Title: `How to unclog a toilet, with or without a plunger` (49)
- `ymyl: false`
- Keywords: how to unclog a toilet; unclog toilet without a plunger; how to use a toilet plunger; toilet auger; clogged toilet; toilet won't flush
- Product picks: `<ProductPicks id="unclog-toilet-tools" />` after the auger section.
- FAQ questions to answer: How do you unclog a toilet without a plunger? Will a clogged toilet unclog itself? Can you use drain cleaner in a toilet? When should you call a plumber for a clogged toilet?

Angle: the order to try things in, what each step can and cannot clear, and the signs that the clog is not in the toilet at all.

Fact sheet:

1. If the bowl is full or rising, do not flush again. Stop the water first: lift the tank lid and push the flapper closed, or shut the supply valve. Link `/emergency-repairs/toilet-overflowing` for that; do not repeat its steps.
2. Plunger: use a flange plunger, not a flat cup sink plunger. The flange fits the outlet and makes the seal. The cup must be under water. First push is gentle, to push the air out; then firm strokes, keeping the seal. This matches what the site already says in `/diy-or-hire/unclog-drain` and `/emergency-repairs/toilet-overflowing`; stay consistent with them. Verify technique details from an allowed source.
3. No plunger: the honest answer. Dish soap and hot tap water, left to sit, is the common suggestion. Verify from an allowed source whether it is recommended and whether boiling water is warned against for porcelain. If you cannot source the boiling-water warning, say "hot tap water, not boiling" without giving a damage claim. Say plainly that this works on soft clogs only and that a toilet auger is the real substitute for a plunger.
4. Toilet (closet) auger: about 3 feet of cable in a tube with a guard that rests in the bowl so the porcelain is not scratched. Feed, crank, pull back, flush. Do not put a general drain snake down a toilet (already stated on `/diy-or-hire/unclog-drain`). Verify auger description from RIDGID documentation.
5. Chemical drain cleaners: do not use them in a toilet. Oatey's technical team advises against it. Verify, and verify from a label, CPSC or poison-control source the hazard of plunging after a caustic cleaner has been poured in (splash). If a cleaner is already in the bowl, the page says not to plunge and to tell the plumber. Use the page's one `<SafetyWarning>` here.
6. What causes most clogs and what not to flush: verify from EPA or a city sewer utility (wipes, paper towels, hygiene products). One short paragraph.
7. When it is not the toilet: water coming up in the tub or shower when the toilet is flushed, several fixtures slow at once, gurgling. That points to the main drain. Stop plunging. Link `/advice/why-does-my-toilet-bubble-when-i-shower`, `/what-is-this/gurgling-drains`, `/emergency-repairs/sewage-backup`.
8. When to call a plumber, and cost: use only these published figures, with links. Service call fee $75-$200 (`/costs/plumber-service-call`). Snake-out visit $130-$280 typical (`/emergency-repairs/toilet-overflowing`).
9. Repeat clogs in one toilet: verify from a manufacturer or EPA WaterSense source before saying anything about older low-flow toilets. Otherwise say only that repeat clogs in one toilet with no other slow drains point at that toilet or its drain line, and link `/diy-or-hire/toilet` and `/costs/toilet-replacement`.

Starting sources: `https://www.oatey.com/faqs-blog-videos-case-studies/blog/how-unclog-toilet`; `https://www.thisoldhouse.com/plumbing/how-to-unclog-a-toilet`; RIDGID K-3 toilet auger product page (locate); an EPA or city utility page on what not to flush (locate); a toilet manufacturer support page on clogs if one loads.

Allowed `related`: `/emergency-repairs/toilet-overflowing`, `/diy-or-hire/unclog-drain`, `/tools/best-plungers-for-homeowners`, `/tools/best-drain-snakes-for-homeowners`, `/advice/why-does-my-toilet-bubble-when-i-shower`, `/what-is-this/gurgling-drains`, `/emergency-repairs/sewage-backup`, `/costs/plumber-service-call`, `/advice/why-does-my-toilet-keep-running`.

### Brief 3 (Agent B): how to get rid of drain flies

- File: `src/content/articles/advice/how-to-get-rid-of-drain-flies.mdx`
- Title: `How to get rid of drain flies: find the drain, scrub it` (55)
- `ymyl: false`
- Keywords: drain flies; how to get rid of drain flies; drain fly larvae; moth flies; boiling water for drain flies; drain flies in bathroom; sewer flies
- Product picks: `<ProductPicks id="drain-fly-cleaning-tools" />` after the scrubbing section.
- FAQ questions: Does boiling water kill drain flies? Does bleach kill drain flies? Where do drain flies come from? How long does it take to get rid of drain flies?

Angle: the flies are a symptom of slime inside a drain. Find which drain, remove the slime by hand, and they stop. Sprays and pour-down fixes are short-term.

Fact sheet (extension sources; open each):

1. What they are: small, fuzzy, moth-like flies, about 2-3 mm, also called moth flies, filter flies or sewer flies. Weak fliers; usually seen resting on walls near the drain. They do not bite and do not damage plumbing (Virginia Tech).
2. Where they breed: in the gelatinous film on the inside of drains and overflow pipes. Also seldom-used drains and toilets, floor drains, air-conditioner condensate lines and drip pans, and under loose tile where water sits (NC State, Virginia Tech, Iowa State).
3. Life cycle: eggs hatch in under two days; larvae mature in 9-15 days; adults emerge a day or two later (NC State). Virginia Tech gives one to two weeks. Use this to answer "how long": adults keep appearing for a while after the drain is cleaned.
4. Find the drain: tape, sticky side down, over the drain opening overnight, or a clear cup coated inside with petroleum jelly or vegetable oil turned upside down over the drain. Flies stuck to it mean that drain is a source (Virginia Tech, NC State, UC IPM).
5. The fix: scrub the drain and trap with a stiff, long-handled brush to remove the film. Take the trap off and clean it if the brush cannot reach. Clear any clog (Virginia Tech, NC State, University of Kentucky).
6. Hot water: short-term only; it kills larvae on the surface of the film (Virginia Tech, University of Kentucky). NC State says to flush with boiling water and bleach after mechanical cleaning. Say "hot water" in the steps. Do not make any claim about boiling water and pipe or porcelain damage unless an allowed source states it.
7. Bleach and vinegar: sources differ. Virginia Tech does not recommend them, because they do not get through the film to the larvae. NC State lists a bleach flush after scrubbing. Report both, and say what they agree on: scrubbing is the fix.
8. Never mix bleach with ammonia or follow a caustic drain cleaner with bleach; toxic gas (Virginia Tech, NC State). Never pour insecticide down a drain (Virginia Tech). This is the page's `<SafetyWarning>`.
9. Enzyme or bacterial drain cleaners: neither Virginia Tech nor NC State evaluates them. NC State says commercial drain cleaners can work. Check UC IPM, Penn State, Ohio State and Kentucky. If none supports them, say honestly that the extension guides cited here do not rate them and that they do not replace scrubbing.
10. Sprays kill adults only for a while and do not fix the source (NC State).
11. If no indoor drain tests positive: look for other wet spots, and outdoors at a failing septic line or standing water. UC IPM mentions checking for broken or leaking drain lines; verify before using. Link `/advice/why-does-my-drain-smell` and `/advice/sewer-smell-in-bathroom` for a dry trap or sewer-gas smell alongside the flies.
12. Not the same as fruit flies or fungus gnats: verify one sentence of distinction from an extension source.

Starting sources: `https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-414/ENTO-414.html`; `https://content.ces.ncsu.edu/drain-flies`; `https://entomology.mgcafe.uky.edu/ef615`; `https://extension.psu.edu/moth-flies-in-the-home`; `https://ohioline.osu.edu/factsheet/ENT-41`; `https://yardandgarden.extension.iastate.edu/encyclopedia/moth-fly`; `https://ipm.ucanr.edu/legacy_assets/PDF/PESTNOTES/pnmothflies.pdf`.

Allowed `related`: `/diy-or-hire/unclog-drain`, `/advice/why-does-my-drain-smell`, `/advice/sewer-smell-in-bathroom`, `/tools/best-drain-snakes-for-homeowners`, `/what-is-this/gurgling-drains`, `/advice/sump-pump-not-working`, `/advice/bathroom-exhaust-fan-dripping-water`, `/advice/why-is-my-house-humid`.

### Brief 4 (Agent C): black mold in the house

- File: `src/content/articles/advice/black-mold-in-house.mdx`
- Title: `Black mold in your house: what it is and what to do` (51)
- `ymyl: true`
- Keywords: black mold; black mold in house; how to get rid of black mold; mold vs mildew; does bleach kill mold; mold test kit; mold remediation
- Product picks: `<ProductPicks id="mold-cleanup-ppe" />` after the "what to wear" paragraph.
- FAQ questions: Is black mold dangerous? Does bleach kill black mold? Do I need a mold test? Can I clean black mold myself?

Angle: color does not tell you which mold it is or how risky it is. The job is the same for any indoor mold: stop the water, then remove the mold, and bring in help above a size limit. Calm, exact, sourced.

Fact sheet (CDC and EPA; open each and use their wording for anything about health):

1. "Black mold" usually means Stachybotrys chartarum, a greenish-black mold that grows on wet high-cellulose material such as drywall paper and fiberboard (CDC). Many molds are dark. Color does not show whether a mold is more or less dangerous (NIOSH).
2. CDC: it is not necessary to find out which type of mold is growing; all molds are treated the same for health risk and removal.
3. Health: use CDC's own list of who is more affected and which symptoms are reported. State CDC's position that a link between Stachybotrys and conditions such as acute pulmonary hemorrhage in infants has not been proven. Add CDC's or EPA's advice to talk to a health professional about symptoms. No other health claims. No "toxic mold" claims. Do not tell readers it is harmless.
4. Cause: mold needs moisture. EPA: clean up the mold and fix the water problem, or it will come back. Dry water-damaged materials within 24-48 hours to prevent growth (EPA).
5. Who does the cleanup: EPA says that if the moldy area is less than about 10 square feet (about a 3 ft by 3 ft patch), most people can do it themselves. For more than that, or a lot of water damage, EPA points to its commercial-building guide and to hiring a contractor with mold experience. Also call a professional if the HVAC system may be contaminated, or if the water was sewage or other contaminated water (EPA; verify each).
6. Cleanup steps for a small area, per EPA: fix the leak; scrub mold off hard surfaces with detergent and water and dry completely; porous materials such as ceiling tile and carpet may have to be thrown out; do not paint or caulk over mold. Verify each line and keep EPA's wording close.
7. What to wear, per EPA: an N-95 respirator, gloves that reach mid-forearm, goggles without vent holes.
8. Bleach: EPA does not recommend biocides such as chlorine bleach as a routine practice in mold cleanup. Never mix bleach with ammonia or other cleaners. Verify the exact position and report it as EPA states it. Vinegar: include only if an allowed source addresses it; otherwise say the cited agencies give soap or detergent and water as the method.
9. Testing: EPA says sampling is unnecessary in most cases when mold is visible, and there are no federal limits for mold to compare a result against. NIOSH does not recommend routine air sampling. So a store test kit rarely changes what you do. Verify.
10. Hidden mold: a musty smell or a known past leak with no visible growth. EPA advises care when opening up a wall or pulling wallpaper because that can release spores. Verify.
11. Mold or mildew: verify from EPA or an extension source and give one short paragraph. If not sourceable, leave it out and say so in the hand-back.
12. Renters: one sentence that the landlord is the usual route and local rules vary. No legal claims.
13. Costs: FixItReal has no mold remediation price. Do not give one. For the water-damage side, you may cite figures already on `/costs/ceiling-water-damage-repair-cost` and `/costs/professional-leak-detection-cost` with links, quoting them exactly as those pages state them.

The page's `<SafetyWarning>`: when not to do it yourself (area over about 10 square feet, sewage or flood water, suspected HVAC contamination, anyone in the home with asthma, allergies or a weakened immune system should not do the cleanup; verify the last item against EPA or CDC wording).

Starting sources: `https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home`; `https://www.epa.gov/mold/mold-cleanup-your-home`; `https://www.cdc.gov/mold-health/data-research/facts-stats/`; `https://www.cdc.gov/niosh/mold/testing-remediation/index.html`; EPA's mold testing or sampling page (locate).

Allowed `related`: `/advice/drywall-damage-after-a-leak`, `/advice/why-is-my-house-humid`, `/advice/ceiling-water-stain`, `/advice/shower-caulk-failing`, `/advice/bathroom-exhaust-fan-dripping-water`, `/tools/best-moisture-meters-for-homeowners`, `/costs/ceiling-water-damage-repair-cost`, `/advice/stop-window-condensation-winter`, `/costs/professional-leak-detection-cost`.

### Brief 5 (Agent B): French drain

- File: `src/content/articles/advice/french-drain.mdx`
- Title: `French drain: what it is, how it works, when you need one` (57)
- `ymyl: false`
- Keywords: french drain; what is a french drain; how does a french drain work; french drain vs sump pump; installing a french drain; yard drainage
- Product picks: `<ProductPicks id="french-drain-parts" />` after the "how it is built" section.
- FAQ questions: What is a French drain? Do French drains really work? Can I install a French drain myself? Where should a French drain end?

Angle: what it is, the cheaper fixes to rule out first, the three kinds, what a correct one looks like, and where DIY stops. Prices live on HomeRepairPlanner.

Fact sheet:

1. Definition: a sloped trench with a perforated pipe in gravel, wrapped or lined with filter fabric, that collects water from soil and carries it to an outlet. Verify from an extension source.
2. Rule out the cheaper causes first: clogged gutters, downspouts that dump at the foundation, and soil that slopes toward the house. The IRC calls for the ground to fall away from the foundation, 6 inches within the first 10 feet (R401.3). Verify the code text at ICC before stating it. Link `/costs/gutter-cleaning-cost`.
3. Three kinds, one paragraph each: a yard or curtain drain for soggy ground; a footing drain at the foundation; an interior perimeter drain under the basement floor that runs to a sump pump. Verify terms from extension or trade sources. Link `/advice/sump-pump-not-working` and `/advice/sump-pump-battery-backup` for the sump side.
4. How a correct one is built: continuous slope to the outlet (sources give about 1 percent; some say 1 inch per 8 feet, some 1 inch per 10 feet; report the figure your source gives and name it); perforations facing down; clean washed gravel; non-woven fabric to keep silt out. Verify each from LSU AgCenter, Mississippi State Extension or a manufacturer guide.
5. The outlet: to daylight on a slope, a pop-up emitter, or a dry well. Not onto a neighbor's property and not into the sanitary sewer. Local rules on where stormwater may go vary; say to check with the local building or stormwater office. Do not state a permit rule as universal.
6. Call 811 before any digging so buried utility lines are marked. The service is free. Verify wording at Call 811. This is the page's `<SafetyWarning>`.
7. DIY or hire: a shallow yard drain is heavy digging but simple. Footing drains and interior drains mean deep excavation next to a foundation or cutting a slab; those are for a contractor. Link `/tools/diy-or-hire`.
8. Why they fail: no slope, no fabric so silt fills the gravel, crushed or root-filled pipe, an outlet that is buried or blocked. Verify at least two from a source.
9. Cost: no figures on this page. One sentence that points to `https://homerepairplanner.com/guides/french-drain-installation-cost` for prices by length and type. That is the only external body link allowed on this page.

Starting sources: `https://www.lsuagcenter.com/articles/page1684941508413`; `https://extension.msstate.edu/blog/how-install-french-drain-0`; Call 811 (locate the official site); ICC code text for IRC R401.3 (locate); an NDS or ADS installation guide (locate); one of JLC, Fine Homebuilding or This Old House if needed.

Allowed `related`: `/advice/sump-pump-not-working`, `/advice/sump-pump-battery-backup`, `/costs/gutter-cleaning-cost`, `/advice/why-is-my-house-humid`, `/advice/slab-leak-warning-signs`, `/tools/diy-or-hire`, `/tools/best-moisture-meters-for-homeowners`, `/advice/ice-dam-leaking-into-house`.

### Brief 6 (Agent C): no-see-ums

- File: `src/content/articles/advice/no-see-ums.mdx`
- Title: `No-see-ums in the house: how to keep them out` (45)
- `ymyl: false`
- Keywords (this list carries the spelling variants): no-see-ums; noseeums; no see ums; no-see-um screen; how to get rid of no-see-ums; no-see-ums in house; biting midges; noseeum mesh
- Product picks: `<ProductPicks id="no-see-um-screen-kit" />` after the rescreening section.
- FAQ questions (keep these spellings): Can noseeums get through window screens? What size screen keeps no-see-ums out? How do you get rid of no see ums in the house? Do no-see-ums live indoors?

**Spelling variants (Ken's instruction).** People search this insect many ways. Use `no-see-ums` as the main spelling in the title, H2s and most of the body. Work in each of these once, where it reads naturally, and no more than twice each: `noseeums`, `no see ums`, `no-see-um` (singular, as in "no-see-um screen"), `noseeum`. In the first paragraph, one sentence gives the other names: also spelled noseeums or no see ums, and called biting midges, sand gnats or punkies. Do not stack variants in a list anywhere else and do not repeat them for their own sake.

Angle: they are small enough to come through ordinary window screen. The house fixes are finer mesh, closed gaps, moving air, and less standing moisture. Bites and repellents get one short sourced section, not more.

Fact sheet:

1. What they are: tiny biting flies, family Ceratopogonidae, adults about 1-2 mm (UF/IFAS); less than 1/16 inch (University of Arizona). Only the females bite (UF/IFAS).
2. When and where: most active around dawn and dusk; common near coasts, marshes and other wet ground, and also reported in Arizona in summer (UF/IFAS, University of Arizona). Larvae develop in wet soil and mud at the edges of ponds, marshes and puddles, not in the house (UF/IFAS).
3. Do they live indoors: they come in from outside; verify from a source that they do not breed indoors before saying so. If not sourceable, say only where the larvae develop.
4. Why screens fail: they pass through ordinary window and door screen (UF/IFAS, University of Arizona). University of Arizona names standard 16-mesh screening.
5. The screen fix: tighter mesh. The product sold for this is 20 x 20 mesh, often labeled "no-see-um screen" (Phifer documentation). State the trade-off honestly: a tighter weave passes less air and light. Read the UF/IFAS publication's own sentence about fine-mesh screen on windows and doors and report it accurately; it is more cautious than the manufacturer. Verify the manufacturer's claim on airflow from Phifer's own page, and attribute it to the manufacturer.
6. Rescreening a frame is a small DIY job: pull the old spline, lay the new mesh, roll new spline in with a spline roller, trim. Keep it to a short numbered list. Verify steps from a manufacturer (Phifer or Prime-Line) how-to page. Spline diameter must match the old one.
7. Close the other ways in: torn screen, gaps between the screen frame and the window, worn door sweeps and weatherstripping. Link `/advice/drafty-windows`.
8. Fans: no-see-ums are weak fliers; ceiling, window or box fans on high keep them out of a small area such as a porch or doorway (UF/IFAS Okeechobee County extension guidance; University of Arizona). Verify from the Arizona page.
9. Air conditioning with windows shut at dawn and dusk: include only if a source says it; otherwise present it as the plain consequence of fact 2 and 4, in one sentence, without a claim of effectiveness.
10. Yard: larvae need wet ground; improving drainage may reduce them (UF/IFAS), but breeding sites are often off the property, so yard work alone rarely solves it. Yard sprays give short-lived relief; verify UF/IFAS wording before stating.
11. Treating screens with insecticide: University of Arizona mentions treating screens with an approved insecticide such as permethrin. If you include it, one sentence, attributed, with "only a product whose label lists that use, and follow the label." Otherwise leave it out.
12. Repellents and bites, one short section: UF/IFAS says DEET is the main repellent used. Point to EPA's tool for choosing a registered repellent (locate the EPA page). Bites cause a burning feeling and red welts that can itch for days in sensitive people (UF/IFAS). In the United States they are mainly a nuisance; UF/IFAS ties the human diseases they carry to other regions. Verify, and keep that sentence exactly as cautious as the source. Tell readers to see a doctor for a severe reaction. No home remedies. No treatment advice.
13. What does not have a source: outdoor lighting changes, traps, plants, essential oils as a home fix. Leave these out unless an allowed source supports one. List what you left out in the hand-back.

Use the page's `<SafetyWarning>` for pesticide and repellent label use (fact 11 and 12), or omit the warning if fact 11 is left out.

Starting sources: `https://edis.ifas.ufl.edu/publication/IN626` (also at `https://ask.ifas.ufl.edu/publication/IN626`); `https://cales.arizona.edu/yavapai/anr/hort/byg/archive/noseeums2016.html`; `https://cales.arizona.edu/apmc/docs/No-See-Ums-IPMShort.pdf`; Phifer's page for its 20 x 20 no-see-um screen (locate at phifer.com); EPA's repellent chooser (locate).

Allowed `related`: `/advice/drafty-windows`, `/advice/failed-window-seals-foggy-glass`, `/advice/stop-window-condensation-winter`, `/advice/why-is-my-house-humid`, `/advice/french-drain` (Brief 5 creates it), `/advice/how-to-get-rid-of-drain-flies` (Brief 3 creates it), `/costs/gutter-cleaning-cost`.

## 5. Product-pick blocks (Agent C adds these, as written)

Amazon links were chosen by Fable on 2026-12-12. Rules followed: no invented ASINs or short links. Five items use a direct product link built with the existing `DP()` helper; each ASIN was matched to its Amazon listing title in search results on 2026-12-12 (Amazon blocks page fetches from here, so live availability was not confirmed). Three reuse links already verified in this file. The rest are tagged Amazon searches through `amazonSearch()`.

| ASIN | Listing title matched |
|---|---|
| B000H5XSS4 | RIDGID 59787 Model K-3 Toilet Auger with 3-Foot Snake and Bulb Head |
| B008MCUZZS | 3M Particulate Disposable Respirator 8210, N95, Pack of 20, NIOSH approved |
| B00KW3WB7A | Phifer 3032230 fiberglass screen, 20x20 "No-See-Um" mesh, charcoal, 36 in. x 25 ft |
| B002KDR83C | Prime-Line P 7505 Screen Rolling Tool, wood handle, steel wheels |
| B002CSQ0P2 | NDS 422G Pop-Up Drainage Emitter with Elbow, fits 4-inch drain pipe |

Add these five blocks at the end of `PRODUCT_PICKS` in `src/content/product-picks.ts`, before the closing `};`. Do not change anything else in the file.

```ts
  /* ---------------- How to unclog a toilet ---------------- */
  "unclog-toilet-tools": {
    title: "The two tools this page uses",
    picks: [
      {
        name: "Flange plunger (toilet)",
        why: "The fold-out flange fits inside the toilet outlet, which is what lets the plunger push water against the clog. A flat sink plunger cannot make that seal in a toilet bowl.",
        href: LIVE.flangePlunger,
        label: "Check on Amazon",
      },
      {
        name: "3-ft toilet (closet) auger with a bowl guard",
        why: "For the clog a plunger will not move. The guard rests against the porcelain so the cable can be cranked through the trap without scratching the bowl.",
        href: DP("B000H5XSS4"), // RIDGID 59787 K-3 — ASIN matched to listing title 2026-12-12
        label: "Check on Amazon",
      },
    ],
    guides: [GUIDES.plunger, GUIDES.drainSnake],
  },

  /* ---------------- Drain flies ---------------- */
  "drain-fly-cleaning-tools": {
    title: "For scrubbing the drain, which is the fix",
    picks: [
      {
        name: "Long, stiff drain brush",
        why: "Drain fly larvae live in the film on the inside of the pipe. The extension guides this page cites all put scrubbing that film off ahead of anything poured down the drain.",
        href: amazonSearch("long flexible drain cleaning brush stiff bristle"),
        label: "Shop drain brushes on Amazon",
      },
      {
        name: "25-ft hand-crank drum auger",
        why: "For a drain that is also slow. A partial clog holds water and gives the film more to grow on, so clearing it is part of the same job.",
        href: LIVE.drainAuger25,
        label: "See the 25-ft auger we recommend",
      },
      {
        name: "Channel-lock (tongue-and-groove) pliers",
        why: "To take the trap off and scrub it in a bucket when the brush cannot reach around the bend.",
        href: amazonSearch("tongue and groove channel lock pliers"),
        label: "Shop channel-lock pliers on Amazon",
      },
    ],
    guides: [GUIDES.drainSnake],
  },

  /* ---------------- Black mold ---------------- */
  "mold-cleanup-ppe": {
    title: "What EPA says to wear for a small cleanup",
    picks: [
      {
        name: "N95 respirator (NIOSH approved)",
        why: "EPA's home mold guide says to wear an N-95 respirator so you do not breathe in mold or spores while you scrub. A loose dust mask is not the same thing.",
        href: DP("B008MCUZZS"), // 3M 8210 N95, 20-pack — ASIN matched to listing title 2026-12-12
        label: "Check on Amazon",
      },
      {
        name: "Safety goggles without vent holes",
        why: "The same guide recommends goggles that do not have ventilation holes, to keep mold and spores out of your eyes.",
        href: amazonSearch("non vented safety goggles chemical splash"),
        label: "Shop non-vented goggles on Amazon",
      },
      {
        name: "Pin-type moisture meter",
        why: "Mold returns if the material is still wet. A meter shows whether drywall or framing has dried before anything is closed up or repainted.",
        href: LIVE.moistureMeterPin,
        label: "See the moisture meter we recommend",
      },
    ],
    guides: [GUIDES.moistureMeter],
  },

  /* ---------------- French drain ---------------- */
  "french-drain-parts": {
    title: "The parts of a simple yard French drain",
    picks: [
      {
        name: "4-inch perforated drain pipe with a filter sock",
        why: "The pipe that collects the water. The fabric sleeve keeps soil fines out of the perforations.",
        href: amazonSearch("4 inch perforated drain pipe with sock"),
        label: "Shop perforated drain pipe on Amazon",
      },
      {
        name: "Non-woven geotextile drainage fabric",
        why: "Lines the trench so the gravel stays clean. Water passes through the fabric; silt does not.",
        href: amazonSearch("non woven geotextile drainage fabric"),
        label: "Shop drainage fabric on Amazon",
      },
      {
        name: "Pop-up drainage emitter for 4-inch pipe",
        why: "The outlet end of the line. The cap lifts when water flows and closes afterward, which helps keep debris and small animals out of the pipe.",
        href: DP("B002CSQ0P2"), // NDS 422G — ASIN matched to listing title 2026-12-12
        label: "Check on Amazon",
      },
    ],
  },

  /* ---------------- No-see-ums ---------------- */
  "no-see-um-screen-kit": {
    title: "For rescreening with finer mesh",
    picks: [
      {
        name: "20 x 20 \"no-see-um\" fiberglass screen (36 in. x 25 ft roll)",
        why: "Ordinary insect screen is a more open weave that these insects pass through. This tighter 20 x 20 weave is the mesh sold for them. Measure your frames before choosing a roll width.",
        href: DP("B00KW3WB7A"), // Phifer 3032230 — ASIN matched to listing title 2026-12-12
        label: "Check on Amazon",
      },
      {
        name: "Screen rolling tool (spline roller)",
        why: "Presses the new mesh and the spline into the frame channel. Buy new spline in the same diameter as the old one; old spline is often too brittle to reuse.",
        href: DP("B002KDR83C"), // Prime-Line P 7505 — ASIN matched to listing title 2026-12-12
        label: "Check on Amazon",
      },
      {
        name: "Box fan or window fan",
        why: "The extension sources this page cites describe no-see-ums as weak fliers and suggest fans to keep them out of a small area such as a porch or doorway.",
        href: amazonSearch("20 inch box fan"),
        label: "Shop box fans on Amazon",
      },
    ],
  },
```

Audit note: append this to the end of `docs/affiliate-destination-audit.md`:

```md

## 2026-12-12: picks added with the top-search pages and no-see-ums

Five direct product links were added to `src/content/product-picks.ts` using the `DP()` helper. Each ASIN was matched to its Amazon listing title in search results on 2026-12-12. Amazon refuses page fetches from the build environment (robots), so live availability was not confirmed; re-check these in a browser at the next link audit, and replace with SiteStripe short links if preferred.

- B000H5XSS4: RIDGID 59787 Model K-3 Toilet Auger (`unclog-toilet-tools`)
- B008MCUZZS: 3M 8210 N95 respirator, pack of 20 (`mold-cleanup-ppe`)
- B00KW3WB7A: Phifer 3032230 20x20 no-see-um screen, 36 in. x 25 ft (`no-see-um-screen-kit`)
- B002KDR83C: Prime-Line P 7505 screen rolling tool (`no-see-um-screen-kit`)
- B002CSQ0P2: NDS 422G pop-up drainage emitter with elbow (`french-drain-parts`)
```

## 6. Cross-links on existing pages

Add one entry to the existing `related:` list in each file. Change nothing else in the file. Do not touch `updatedAt`.

- **Agent A:** `emergency-repairs/toilet-overflowing.mdx` and `diy-or-hire/unclog-drain.mdx`, each gets `- path: "/advice/how-to-unclog-a-toilet"` with label `"How to unclog a toilet, with or without a plunger"`.
- **Agent B:** `advice/why-does-my-drain-smell.mdx` gets `/advice/how-to-get-rid-of-drain-flies`, label `"How to get rid of drain flies"`. `advice/sump-pump-not-working.mdx` gets `/advice/french-drain`, label `"French drain: what it is and when you need one"`.
- **Agent C:** `advice/drywall-damage-after-a-leak.mdx` and `advice/ceiling-water-stain.mdx` each get `/advice/black-mold-in-house`, label `"Black mold in your house: what to do"`. `advice/drafty-windows.mdx` gets `/advice/no-see-ums`, label `"No-see-ums in the house: how to keep them out"`.

If a file has no `related:` list, skip it and say so in the hand-back.

## 7. Hand-back format (each agent)

For each page: file path; body word count; each citation with one line on what it supports; every fact-sheet item left out and why; every "verify" item and the source that confirmed it; any `warn` left from the checker; any claim you are less than sure of. For Brief 1: the exact old and new `pageTitle` and `pageDescription`, and the lines added.

## 8. Fable's check before anything ships

1. Read every page in full. Open every citation and confirm the health, safety and number claims against it. Black mold gets every sentence checked.
2. Confirm the honesty rules: no first person, no invented figures, no cost not already on the site, no weakened warning.
3. Confirm spelling-variant use on the no-see-ums page reads naturally.
4. Confirm no protected page changed (`git diff --stat` against the register).
5. Run: `npx tsc --noEmit -p .`, `npm run lint`, `npm run test:unit`, `npm run check-entities`, `npm run check-anchors`, `npm run check-affiliate-tags`, `npm run build`, then `npm run check-text`, `node scripts/content-qa.mjs` (restore `docs/content-qa-report.md` afterward), `npm run validate-schema`, `npm run check-networx-copy`.
6. Hold back any page that does not pass. The others ship without it.

## 9. Deploy (Opus, after Fable signs off)

One branch `content/top-searches-and-no-see-ums`, one commit per page (the page, its cross-links and its picks block together where possible; this plan file in the first commit), one pull request, squash-merge after the Vercel preview passes. Then confirm production is READY and each new URL returns 200.

## 10. After publish

- Request indexing in Search Console for the five new URLs and the flapper guide.
- Add an entry to the Project change log with the commit, the pages and the rollback.
- Rollback: `git revert` the merge commit, or delete one page's `.mdx` file and its cross-link lines in a small follow-up PR. The flapper guide rolls back by restoring the old `pageTitle` and `pageDescription` and removing the new section.
- Measure at the existing re-check dates (2027-01-08 and 2027-02-05): indexed or not, impressions, average position per new page. These are high-volume terms held by established sites; expect long-tail impressions first.
