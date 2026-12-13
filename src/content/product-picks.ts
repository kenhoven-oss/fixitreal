/**
 * Contextual Amazon product recommendations, keyed by block id.
 *
 * WHY A REGISTRY INSTEAD OF PROPS IN THE MDX
 * ------------------------------------------
 * `next-mdx-remote/rsc` does not reliably pass JSX *expression* attributes
 * through to components — the same failure the FairPriceChecker header
 * documents for `low={300}`. An array-of-objects prop written in MDX
 * arrives as `undefined`. String attributes always survive, so MDX writes
 * `<ProductPicks id="clean-dryer-vent-tools" />` and the data lives here.
 *
 * The side benefit is the one that matters more: every contextual affiliate
 * recommendation on the site is now in one file that can be counted,
 * audited and diffed. `npm run check-affiliate-tags` walks this registry.
 *
 * RULES FOR ADDING A BLOCK
 * ------------------------
 * 1. One to three picks. Four only on a genuinely multi-tool DIY job.
 * 2. `why` must answer "why does THIS paragraph need THIS item" — if it
 *    reads like generic product copy, the block does not belong there.
 * 3. Reuse an existing verified amzn.to link when FixItReal already
 *    recommends that product. Never invent an amzn.to code or an ASIN.
 * 4. No prices, no ratings, no Amazon images, no urgency language.
 * 5. Never recommend something the article advises against.
 */

import { amazonSearch } from "@/lib/amazon";

export type ProductPick = {
  /** What to buy, in FixItReal's words — never Amazon's product title. */
  name: string;
  /** One sentence: why this job needs this item. */
  why: string;
  /** Verified amzn.to SiteStripe link, or a tagged Amazon search link. */
  href: string;
  /** CTA label. Plain and descriptive; no superlatives or urgency. */
  label?: string;
};

export type ProductPickBlock = {
  title?: string;
  picks: ProductPick[];
  /** Internal buying guides kept alongside the affiliate links. */
  guides?: Array<{ href: string; label: string }>;
};

/* ------------------------------------------------------------------ *
 * Verified links already live on FixItReal. Reused by id so a link
 * fix lands everywhere at once.
 * ------------------------------------------------------------------ */
const LIVE = {
  shopVacMid: "https://amzn.to/3OBSCx3",
  shopVacLarge: "https://amzn.to/3QjvCU9",
  drainAuger25: "https://amzn.to/4tZgObP",
  cupPlunger: "https://amzn.to/487GZVl",
  moistureMeterPin: "https://amzn.to/48HfL88",
  leakPuck: amazonSearch("water leak detector alarm battery multipack"), // was a SiteStripe link; listing unavailable or wrong product on 2026-11-29
  smokeHardwired: "https://amzn.to/4vOc6hG", // Siterlink GS562A — verified 2026-09-13
  ncvt: "https://amzn.to/4fWFw8o", // Klein NCVT3P — verified 2026-09-13
  // Two slots deliberately use amazonSearch() instead of a SiteStripe link:
  // the 10-year sealed photoelectric alarm (destination is a UL 217 smoke
  // alarm, but photoelectric + sealed could not be confirmed) and the GFCI
  // outlet (amzn.to/4sCNRRP returns HTTP 404). See
  // docs/affiliate-destination-audit.md.
  breakerFinder: "https://amzn.to/4czxXBY",
  gfciTester: "https://amzn.to/4vCRsC6",
  smokeCombo: "https://amzn.to/4wohlG1",
  waxRingKit: "https://amzn.to/4cBSy8L",
  closetBolts: amazonSearch("toilet closet bolts stainless"), // was a SiteStripe link; listing unavailable or wrong product on 2026-11-29
  braidedSupply: amazonSearch("braided stainless steel supply line"), // was a SiteStripe link; listing unavailable or wrong product on 2026-11-29
  plumbersPutty: amazonSearch("plumbers putty"), // was a SiteStripe link; listing unavailable or wrong product on 2026-11-29
  disposalWrench: "https://amzn.to/4tVSLun",
  drywallPatchKit: "https://amzn.to/4dTF0rr",
  settingCompound: amazonSearch("setting type joint compound 20 minute"), // was a SiteStripe link; listing unavailable or wrong product on 2026-11-29
  pleatedFilters: "https://amzn.to/4cqI6AA",
  siliconeCaulk: "https://amzn.to/42hjzcB",
  caulkRemover: "https://amzn.to/3QOjrig",
  caulkGun: "https://amzn.to/3QiVH5Q",
  // Reused from the buying guides where they are already published:
  flangePlunger: "https://amzn.to/3Qvj5Np", // /tools/best-plungers-for-homeowners
  leakWifi: "https://amzn.to/4bM1ngp", // /tools/best-water-leak-detectors
  drainPan28: "https://amzn.to/41JCEE9", // Oatey 28 in pan — inline on /advice/water-heater-leaking, verified 2026-10-12
  abcExtinguisher: "https://amzn.to/3TW9q44", // 5-lb ABC extinguisher — /tools/best-fire-extinguishers-for-home, HTTP 200 in 2026-10-12 audit
} as const;

const GUIDES = {
  shopVac: { href: "/tools/best-shop-vacs-for-water-cleanup", label: "Shop vac buying guide" },
  drainSnake: { href: "/tools/best-drain-snakes-for-homeowners", label: "Drain snake buying guide" },
  plunger: { href: "/tools/best-plungers-for-homeowners", label: "Plunger buying guide" },
  studFinder: { href: "/tools/best-stud-finders-for-homeowners", label: "Stud finder buying guide" },
  voltageTester: { href: "/tools/best-voltage-testers-for-homeowners", label: "Voltage tester buying guide" },
  moistureMeter: { href: "/tools/best-moisture-meters-for-homeowners", label: "Moisture meter buying guide" },
  leakDetector: { href: "/tools/best-water-leak-detectors", label: "Leak detector buying guide" },
  smoke: { href: "/tools/best-smoke-detectors-for-homeowners", label: "Smoke alarm buying guide" },
  co: { href: "/tools/best-carbon-monoxide-detectors", label: "CO detector buying guide" },
  caulk: { href: "/tools/best-caulk-and-caulk-guns-for-bath-and-kitchen", label: "Caulk buying guide" },
  // Guides added on main; wired in here so the article layer feeds them.
  furnaceFilter: { href: "/tools/best-furnace-filters", label: "Furnace filter buying guide" },
  pipeInsulation: { href: "/tools/best-pipe-insulation-and-heat-cable", label: "Pipe insulation & heat cable guide" },
  toiletParts: { href: "/tools/best-toilet-flappers-and-fill-valves", label: "Flapper & fill valve guide" },
  pressureGauge: { href: "/tools/best-home-water-pressure-gauges", label: "Water pressure gauge guide" },
  gfciOutlets: { href: "/tools/best-gfci-outlets-for-homeowners", label: "GFCI outlet buying guide" },
  pipeClamps: { href: "/tools/best-pipe-repair-clamps", label: "Pipe repair clamp guide" },
  drywallKits: { href: "/tools/best-drywall-repair-kits", label: "Drywall repair kit guide" },
  breakerFinders: { href: "/tools/best-circuit-breaker-finders", label: "Circuit breaker finder guide" },
  shutoffValves: { href: "/tools/best-automatic-water-shutoff-valves", label: "Automatic shutoff valve guide" },
  fireExtinguisher: { href: "/tools/best-fire-extinguishers-for-home", label: "Fire extinguisher buying guide" },
} as const;

/**
 * Verified product ASINs, confirmed by fetching each listing and reading
 * its title (see docs/affiliate-destination-audit.md). Preferred over a
 * search link wherever one covers the same product: a reader who lands on
 * the exact item converts; one who lands on a search page often does not.
 */
const DP = (asin: string) => `https://www.amazon.com/dp/${asin}?tag=fixitreal-20`;

export const PRODUCT_PICKS: Record<string, ProductPickBlock> = {
  /* ---------------- Dryer vent ---------------- */
  "dryer-vent-tools": {
    picks: [
      {
        name: "Dryer vent cleaning brush kit with extendable rods",
        why: "The one tool here you cannot improvise. Rods that couple together reach the full run from the wall opening to the exterior cap, and a drill-driven kit turns the lint out instead of packing it tighter.",
        href: amazonSearch("dryer vent cleaning brush kit extendable rods"),
        label: "Shop dryer vent brush kits on Amazon",
      },
      {
        name: "Mid-size wet/dry shop vac (6–9 gal)",
        why: "A household vacuum chokes on lint and blows it back into the room. The shop vac with a narrow hose attachment is what actually clears the wall opening in step 7.",
        href: LIVE.shopVacMid,
        label: "See the mid-size shop vac we recommend",
      },
      {
        name: "Semi-rigid aluminum dryer duct",
        why: "Only if step 5 shows the duct crushed, torn, or the white plastic slinky type. Semi-rigid aluminum is the safe replacement — never vinyl.",
        href: amazonSearch("semi rigid aluminum dryer duct"),
        label: "Shop semi-rigid aluminum duct on Amazon",
      },
    ],
    guides: [GUIDES.shopVac],
  },

  /* ---------------- Drains ---------------- */
  "drain-clog-kit": {
    title: "The drain-clog kit, in three items",
    picks: [
      {
        name: "25-ft hand-crank drum auger",
        why: "The tool this whole guide is built around. A quarter-inch steel cable on a hand drum reaches past the trap on every fixture in the house, for less than a tenth of one plumber visit.",
        href: LIVE.drainAuger25,
        label: "See the 25-ft auger we recommend",
      },
      {
        name: "Flat-cup sink plunger — plus a separate flanged one for the toilet",
        why: "A flat rim seals a sink or tub opening properly, which a toilet plunger cannot. Keeping the two separate is a hygiene rule, not a preference.",
        href: LIVE.cupPlunger,
        label: "See the cup plunger we recommend",
      },
      {
        name: "Channel-lock (tongue-and-groove) pliers",
        why: "For the P-trap slip nuts. Hand-tight often will not break a twenty-year-old joint, and the wrong tool rounds off a plastic nut.",
        href: amazonSearch("tongue and groove channel lock pliers"),
        label: "Shop channel-lock pliers on Amazon",
      },
    ],
    guides: [GUIDES.drainSnake, GUIDES.plunger],
  },

  /* ---------------- Garbage disposal ---------------- */
  "disposal-jam-wrench": {
    title: "If the hex key is long gone",
    picks: [
      {
        name: "Garbage disposal jam wrench (¼-in hex)",
        why: "The offset wrench that fits the hex recess under almost every disposal. If the one taped to the unit disappeared years ago, this is the entire five-minute fix in one tool.",
        href: LIVE.disposalWrench,
      },
    ],
  },
  "disposal-replacement-units": {
    title: "The two models this guide actually recommends",
    picks: [
      {
        name: "InSinkErator Badger 5 (½ HP)",
        why: "The baseline unit above: right for one or two people with light use, and the model most kitchens already have, so the mount usually matches.",
        href: amazonSearch("InSinkErator Badger 5 garbage disposal"),
        label: "See current Badger 5 options on Amazon",
      },
      {
        name: "InSinkErator Evolution Compact (¾ HP)",
        why: "Our best-value pick for family cooking — quieter, grinds finer, and fits the same under-sink space as a ½ HP unit.",
        href: amazonSearch("InSinkErator Evolution Compact garbage disposal"),
        label: "See current Evolution Compact options on Amazon",
      },
      {
        name: "Plumber's putty",
        why: "For the sink flange when you set the new mounting assembly. A few dollars, and the usual reason a fresh install drips on day one.",
        href: LIVE.plumbersPutty,
      },
    ],
  },

  "disposal-cost-best-value": {
    title: "The three ¾ HP units the cost guide points to",
    picks: [
      {
        name: "InSinkErator Evolution Compact (¾ HP)",
        why: "The most-recommended family-kitchen unit: quieter than a Badger, grinds finer, and mounts on the same three-bolt ring most sinks already have, so a like-for-like swap stays a 45-minute job.",
        href: amazonSearch("InSinkErator Evolution Compact garbage disposal"),
        label: "See current Evolution Compact options on Amazon",
      },
      {
        name: "Moen GX75C (¾ HP)",
        why: "Comparable build to the Evolution Compact and a touch quieter in most kitchens. Ships with its own mounting assembly if you are switching brands.",
        href: amazonSearch("Moen GX75C garbage disposal 3/4 HP"),
        label: "See current Moen GX75C options on Amazon",
      },
      {
        name: "Waste King L-8000 (1 HP)",
        why: "The value pick per horsepower — a little louder, but the stainless grind chamber and plug-in cord (no hardwiring) make it the easiest DIY install of the three.",
        href: amazonSearch("Waste King L-8000 garbage disposal"),
        label: "See current Waste King L-8000 options on Amazon",
      },
    ],
  },

  /* ---------------- Winterizing ---------------- */
  "winterize-house-basics": {
    title: "The three things on this list most houses are missing",
    picks: [
      {
        name: "Foam outdoor faucet covers (multipack)",
        why: "Item one on the checklist. One per spigot, slips on in ten seconds, and it is the difference between a hose bib that lasts and a pipe split inside the wall. Buy the pack — you have more spigots than you think.",
        href: amazonSearch("outdoor faucet cover insulated foam winter"),
        label: "Shop faucet covers on Amazon",
      },
      {
        name: "Self-regulating pipe heat cable",
        why: "For the one line that has frozen before — garage, crawl space, well pit. Insulation slows heat loss; this adds heat, only when it is cold, and it goes under the foam sleeve. Pick a length that reaches a GFCI outlet.",
        href: amazonSearch("self regulating pipe heat cable GFCI"),
        label: "Shop heat cable on Amazon",
      },
      {
        name: "Door weatherstripping and sweep kit",
        why: "If you can see daylight around an exterior door, this is a screwdriver job and the cheapest heating-bill fix in the house. Foam or silicone bulb strips for the jamb, a sweep for the threshold.",
        href: amazonSearch("door weatherstripping kit with door sweep"),
        label: "Shop weatherstripping on Amazon",
      },
    ],
    guides: [GUIDES.pipeInsulation, GUIDES.furnaceFilter],
  },

  "drafty-window-fixes": {
    title: "Find the leak, then seal it — the three things that do the job",
    picks: [
      {
        name: "Infrared thermometer",
        why: "The find-the-leak step. Point it at the trim, then the sash channel, then the meeting rail; a 10–20°F drop is the gap. Faster and more certain than incense, and it finds the frame-to-wall leak that smoke misses.",
        href: amazonSearch("infrared thermometer gun for home drafts"),
        label: "Shop infrared thermometers on Amazon",
      },
      {
        name: "V-seal weatherstripping (tension seal)",
        why: "For the side channels and meeting rail of a double-hung — the two most common leaks. Springs open to fill the gap, doesn't drag when the sash slides, and one roll does two or three windows.",
        href: amazonSearch("V seal weatherstripping windows tension seal"),
        label: "Shop V-seal weatherstripping on Amazon",
      },
      {
        name: "Window shrink-film insulation kit",
        why: "Seals every gap at once because it tapes to the trim, not the glass, and it is the only fix on the list that also helps with cold glass. Buy the multi-window kit; the patio-door size covers two normal windows.",
        href: amazonSearch("window insulation shrink film kit indoor"),
        label: "Shop window film kits on Amazon",
      },
    ],
    guides: [GUIDES.caulk],
  },

  "ice-dam-leak-response": {
    title: "What to have on hand for an ice dam",
    picks: [
      {
        name: "Telescoping roof snow rake",
        why: "Pulls snow off the lower few feet of the roof while you stand on the ground, which takes away the meltwater that feeds the dam. A rake with wheels or rollers is gentler on shingles. Aluminum conducts electricity: keep it well clear of power lines.",
        href: amazonSearch("telescoping roof snow rake with wheels"),
        label: "Shop roof rakes on Amazon",
      },
      {
        name: "Calcium chloride ice melt (not rock salt)",
        why: "Packed into a nylon stocking and laid across the dam, it melts a drainage channel. Check the bag says calcium chloride: rock salt (sodium chloride) can damage the roof and the plants below.",
        href: amazonSearch("calcium chloride ice melt pellets"),
        label: "Shop calcium chloride on Amazon",
      },
    ],
    guides: [GUIDES.shopVac],
  },
  "window-condensation-check": {
    title: "Two readings and one fix",
    picks: [
      {
        name: "Digital indoor hygrometer (thermometer and humidity)",
        why: "Every fix in this guide starts from a humidity number, and you cannot tell 35% from 50% by feel. Put it in the room with the wet windows, away from the shower and the stove.",
        href: amazonSearch("digital indoor hygrometer thermometer humidity monitor"),
        label: "Shop hygrometers on Amazon",
      },
      {
        name: "Infrared thermometer",
        why: "The other half of the calculator: aim it at the lower corner of the glass to see how far below the dew point it actually gets on a cold night.",
        href: amazonSearch("infrared thermometer gun for home drafts"),
        label: "Shop infrared thermometers on Amazon",
      },
      {
        name: "Window shrink-film insulation kit",
        why: "Adds an insulating air layer, so the room-side glass stays warmer and above the dew point. It is the cheapest way to warm the glass on old single-pane or drafty windows.",
        href: amazonSearch("window insulation shrink film kit indoor"),
        label: "Shop window film kits on Amazon",
      },
    ],
    guides: [GUIDES.moistureMeter],
  },

  /* ---------------- Bathroom exhaust fans ---------------- */
  "bath-fan-replacement-parts": {
    title: "For a like-for-like fan swap",
    picks: [
      {
        name: "Panasonic WhisperCeiling (80–110 CFM)",
        why: "The quiet, long-life unit the repair-vs-replace table assumes at the top of the range. Rated well under 1 sone, and the DC models adjust CFM at install so one fan fits most bathrooms.",
        href: amazonSearch("Panasonic WhisperCeiling bathroom exhaust fan 110 CFM"),
        label: "See current WhisperCeiling options on Amazon",
      },
      {
        name: "Broan-NuTone basic fan (50–80 CFM)",
        why: "The builder-grade replacement for a small bathroom when you want the $25–$60 parts number from the table. Match the duct size (usually 3 or 4 in) and the housing footprint so the ceiling cut stays the same.",
        href: amazonSearch("Broan NuTone bathroom exhaust fan 80 CFM"),
        label: "See current Broan fan options on Amazon",
      },
      {
        name: "4-inch wall vent cap with backdraft damper",
        why: "The through-wall termination for the re-route. A damper keeps cold air and insects out; a louvered cap with a bird screen is the one to buy.",
        href: amazonSearch("4 inch wall vent cap with damper bathroom exhaust"),
        label: "Shop wall vent caps on Amazon",
      },
    ],
    guides: [GUIDES.moistureMeter],
  },

  /* ---------------- Smoke alarms ---------------- */
  "smoke-alarm-swap": {
    title: "What to buy for the swap",
    picks: [
      {
        name: "10-year sealed lithium photoelectric alarm",
        why: "For battery locations. Photoelectric sensing responds faster to the smouldering fires that are the common residential case, and a sealed battery ends the 3 a.m. chirp for a decade.",
        href: amazonSearch("10 year sealed battery photoelectric smoke alarm UL 217"),
        label: "See the sealed photoelectric alarm we recommend",
      },
      {
        name: "Hardwired interconnected photoelectric alarm with battery backup",
        why: "For the hardwired job above. Match the existing harness connector — the same brand as the installed units is the safe bet — and keep battery backup, which is code in most jurisdictions.",
        href: LIVE.smokeHardwired,
        label: "See the hardwired alarm we recommend",
      },
      {
        name: "Combination smoke + carbon-monoxide alarm",
        why: "Worth it on the level with gas appliances or an attached garage. Check it is listed to both UL 217 and UL 2034 — plenty of combo units certify to only one.",
        href: LIVE.smokeCombo,
        label: "See the combination alarm we recommend",
      },
    ],
    guides: [GUIDES.smoke, GUIDES.co],
  },

  /* ---------------- Toilets ---------------- */
  "toilet-swap-parts": {
    title: "The three parts that decide whether this leaks",
    picks: [
      {
        name: "Toilet wax ring kit with reinforced flange horn",
        why: "Step 7. Get one with a horn — a plain wax ring squishes too thin on a flange that sits slightly low, which is the usual cause of a slow base leak six months later. A wax-free seal is the alternative if you expect to re-seat the bowl.",
        href: LIVE.waxRingKit,
      },
      {
        name: "Stainless closet bolt kit",
        why: "Step 9. Old bolts come out corroded and rounded; new ones cost a few dollars and tighten evenly, which is what keeps you from cracking the porcelain.",
        href: LIVE.closetBolts,
      },
      {
        name: "Braided stainless supply line",
        why: "Step 11 says never reuse the old one, and that is the single most common source of a post-install leak. Buy the new line with the toilet, not after the flood.",
        href: LIVE.braidedSupply,
      },
    ],
  },
  "toilet-cost-diy-parts": {
    title: "What the DIY route actually costs in parts",
    picks: [
      {
        name: "Wax-free toilet seal",
        why: "A rubber or foam seal instead of wax. Costs a little more, but it can be re-seated if the bowl shifts, which matters if you are doing this yourself for the first time.",
        href: amazonSearch("wax free toilet seal flange"),
        label: "See current options on Amazon",
      },
      {
        name: "Braided stainless supply line",
        why: "Always new on a replacement. Reused supply lines are the most common cause of a leak in the first week after a DIY swap.",
        href: LIVE.braidedSupply,
      },
    ],
  },

  /* ---------------- Drywall ---------------- */
  "drywall-small-patch-kit": {
    title: "What a small patch actually takes",
    picks: [
      {
        name: "Drywall repair patch kit (mesh patch + compound + knife)",
        why: "Covers steps 2 and 3 in one box. For a hole under four inches this is the whole job — the mesh backing is what stops the compound from sinking into the cavity.",
        href: LIVE.drywallPatchKit,
      },
      {
        name: "Setting-type joint compound (20-minute)",
        why: "For the medium patch below. It cures chemically instead of drying, so it is stronger over a backed hole and lets you recoat the same afternoon rather than waiting overnight.",
        href: LIVE.settingCompound,
      },
      {
        name: "Taping knife set and sanding sponges",
        why: "Steps 3–4. A 6-inch and a 10-inch knife let you feather each coat wider than the last, and a sanding sponge knocks down high spots without scuffing through the paper the way sandpaper on a block does.",
        href: amazonSearch("drywall taping knife set sanding sponge"),
        label: "Shop taping knives and sanding sponges on Amazon",
      },
    ],
    guides: [GUIDES.drywallKits],
  },
  "drywall-patch-cost-diy": {
    title: "If you are doing the small ones yourself",
    picks: [
      {
        name: "Drywall repair patch kit (mesh patch + compound + knife)",
        why: "This is the $10–$15 kit referenced above. One kit covers several small patches, which is exactly the bundling that makes the DIY route worth it.",
        href: LIVE.drywallPatchKit,
      },
    ],
    guides: [],
  },

  /* ---------------- Dishwasher ---------------- */
  "dishwasher-install-kit": {
    title: "The three parts that are not in the dishwasher box",
    picks: [
      {
        name: "Dishwasher installation kit (supply line, fittings, tape)",
        why: "Step 3. Most dishwashers ship without the supply line or the 90-degree brass elbow that fits the inlet valve, and discovering that mid-install means a second trip to the store.",
        href: amazonSearch("dishwasher installation kit water supply line"),
        label: "Shop dishwasher install kits on Amazon",
      },
      {
        name: "Braided stainless dishwasher supply line",
        why: "If you are buying the line on its own. Braided stainless survives being flexed into position behind the unit; the old copper tube usually does not.",
        href: amazonSearch("braided stainless dishwasher supply line"),
        label: "See current options on Amazon",
      },
      {
        name: "Dishwasher power cord kit (90-degree plug)",
        why: "Step 3 again, for a plug-in install. A right-angle plug is what lets the unit sit flush against the back of the cabinet instead of standing proud by an inch.",
        href: amazonSearch("dishwasher power cord kit 90 degree plug"),
        label: "Shop dishwasher power cord kits on Amazon",
      },
    ],
  },

  /* ---------------- Electrical ---------------- */
  "gfci-swap-parts": {
    title: "What the swap needs",
    picks: [
      {
        name: "Self-testing GFCI outlet (match 15A or 20A to the circuit)",
        why: "Self-test models check their own sensing circuit and are now the standard. Match the amperage to the existing device — a 20A receptacle on a 15A circuit is the wrong direction to guess.",
        href: DP("B019YJPKWU"),
        label: "Check on Amazon",
      },
      {
        name: "Non-contact voltage tester",
        why: "Step 2 does not work without one. This is the tool that confirms the box is actually dead before your hands go in, and it is the cheapest item on this page.",
        href: LIVE.ncvt,
        label: "See the voltage tester we recommend",
      },
      {
        name: "Wire strippers",
        why: "Only if the existing conductor ends are nicked or too short to re-land cleanly. A proper stripper sizes to the gauge instead of scoring the copper the way a knife does.",
        href: amazonSearch("wire strippers 10-22 awg electrician"),
        label: "Shop wire strippers on Amazon",
      },
    ],
    guides: [GUIDES.voltageTester, GUIDES.gfciOutlets],
  },
  "ceiling-fan-install-parts": {
    title: "The two parts people discover they need halfway up the ladder",
    picks: [
      {
        name: "Non-contact voltage tester",
        why: "Step 2. A fan is on a lighting circuit shared with outlets in adjacent rooms, which is why killing the wrong breaker is such a common way to get shocked on this job.",
        href: LIVE.ncvt,
        label: "See the voltage tester we recommend",
      },
      {
        name: "Fan-rated ceiling box or brace",
        why: "Step 5 assumes the existing box is fan-rated. A standard lighting box is not — it is rated for a few pounds, not a 35 lb fixture that vibrates. If yours is not marked for fan support, this is not optional.",
        href: amazonSearch("fan rated ceiling box brace"),
        label: "Shop fan-rated boxes and braces on Amazon",
      },
      {
        name: "Fan blade balancing kit",
        why: "For the wobble check below, if the kit in the fan box is missing or you have run out of clips. A few dollars, and it is the difference between a quiet fan and one you notice every evening.",
        href: amazonSearch("ceiling fan blade balancing kit"),
        label: "Shop balancing kits on Amazon",
      },
    ],
    guides: [GUIDES.voltageTester],
  },
  "ceiling-fan-cost-diy": {
    title: "The one tool the DIY budget above assumes",
    picks: [
      {
        name: "Non-contact voltage tester",
        why: "The $25 of basic tools in the paragraph above is mostly this. Verifying the box is dead is what separates a DIY-friendly fan swap from a genuinely dangerous one.",
        href: LIVE.ncvt,
        label: "See the voltage tester we recommend",
      },
    ],
    guides: [GUIDES.voltageTester],
  },

  /* ---------------- HVAC filters ---------------- */
  "furnace-filter-merv": {
    title: "The two MERV grades this guide recommends",
    picks: [
      {
        name: "MERV 11 pleated filters (multipack)",
        why: "The default above: real filtration without straining a typical residential blower. Buy the multipack — the reason filters go unchanged is that the right one is not in the house.",
        href: DP("B00CJZA02W"),
        label: "Shop MERV 11 filters on Amazon",
      },
      {
        name: "MERV 8 pleated filters (multipack)",
        why: "The right choice if the system is over fifteen years old or the blower sounds strained. Less restriction, and a clean MERV 8 outperforms a loaded MERV 11 every time.",
        href: DP("B00CK01P2A"),
        label: "Shop MERV 8 filters on Amazon",
      },
    ],
    guides: [GUIDES.furnaceFilter],
  },
  "furnace-ignition-filter": {
    title: "If the filter is the problem",
    picks: [
      {
        name: "Pleated furnace filters (multipack)",
        why: "Check 2 above. Match the size printed on the old filter's frame, and keep a spare in the house — a clogged-filter lockout is the cheapest furnace failure there is, and the most common.",
        href: LIVE.pleatedFilters,
      },
    ],
    guides: [GUIDES.furnaceFilter],
  },

  /* ---------------- Caulk ---------------- */
  "shower-caulk-supplies": {
    title: "The three things that make this job look professional",
    picks: [
      {
        name: "100% silicone kitchen and bath caulk, mildew-resistant",
        why: "The decade-lasting option from the section above. Not paintable and harder to tool, which is exactly why the tape and smoothing steps matter.",
        href: LIVE.siliconeCaulk,
      },
      {
        name: "Caulk removal tool",
        why: "Step 1 is the step people short-cut. A plastic blade pulls the old bead out of the joint without scoring the tub finish the way a utility knife does.",
        href: LIVE.caulkRemover,
      },
      {
        name: "Dripless caulk gun with a smooth pressure rod",
        why: "Step 5 asks for one continuous bead. A cheap ratcheting gun skips, and every skip is a visible flat spot you cannot tool out.",
        href: LIVE.caulkGun,
      },
    ],
    guides: [GUIDES.caulk],
  },

  /* ---------------- Running toilet ---------------- */
  "running-toilet-parts": {
    title: "The two parts that fix almost every running toilet",
    picks: [
      {
        name: "Universal toilet flapper",
        why: "Fix #1. Take the old one to match if you can — universal flappers fit most toilets but not all, and a flapper that nearly seals wastes more water than a visible drip.",
        href: DP("B00E5ICW0E"),
        label: "Check on Amazon",
      },
      {
        name: "Fluidmaster-style universal fill valve",
        why: "Fix #3, for a valve that will not shut off or hisses. The universal anti-siphon design is the standard replacement and adjusts to tank height out of the box.",
        href: DP("B00002ND6R"),
        label: "Check on Amazon",
      },
    ],
    guides: [GUIDES.toiletParts],
  },

  /* ---------------- Water pressure ---------------- */
  "water-pressure-gauge": {
    title: "Measure before you spend anything",
    picks: [
      {
        name: "Hose-bib water pressure gauge",
        why: "Screws onto an outside spigot or the laundry tap and tells you in ten seconds whether the problem is the house supply or one fixture. Every fix further down this page depends on knowing that number.",
        href: DP("B000YMU8JC"),
        label: "Shop water pressure gauges on Amazon",
      },
    ],
    guides: [GUIDES.pressureGauge],
  },

  /* ---------------- Leak detection ---------------- */
  "leak-sensor-stack": {
    title: "The first two layers, without the install cost",
    picks: [
      {
        name: "Battery puck water sensors (multipack)",
        why: "Layer 1 above. One under each water-using fixture is the cheapest useful protection in the house, and a multipack is what makes covering five to eight spots realistic.",
        href: LIVE.leakPuck,
        label: "Shop leak sensor multipacks on Amazon",
      },
      {
        name: "Wi-Fi leak sensor with phone alerts",
        why: "Layer 2, for the two or three highest-risk spots. Check whether it needs a proprietary hub before buying — a sensor that only sirens in an empty basement is barely useful.",
        href: DP("B0BDF94TMV"),
        label: "Shop Wi-Fi leak sensors on Amazon",
      },
    ],
    guides: [GUIDES.leakDetector, GUIDES.shutoffValves],
  },
  "ceiling-stain-diagnosis": {
    title: "Two tools that answer \"is it still wet?\"",
    picks: [
      {
        name: "Pin-type moisture meter",
        why: "The only reliable way to tell an active leak from an old stain without opening the ceiling. Read the stain, then read known-dry drywall two feet away and compare.",
        href: LIVE.moistureMeterPin,
        label: "See the moisture meter we recommend",
      },
      {
        name: "Battery puck water sensors (multipack)",
        why: "Once you suspect the fixture above, put one under it. If the ceiling stain grows again you will know which fixture did it, instead of guessing a second time.",
        href: LIVE.leakPuck,
        label: "Shop leak sensor multipacks on Amazon",
      },
    ],
    guides: [GUIDES.moistureMeter],
  },

  /* ---------------- Emergencies (after the shutoff steps, never before) -- */
  "storm-tarp-stabilize": {
    title: "For the tarp-and-stabilize step — the one thing worth buying tonight",
    picks: [
      {
        name: "Heavy-duty poly tarp (12 mil or thicker, sized 4 ft past the damage on every side)",
        why: "The blue 5-mil tarps at the register shred in the first night of wind. A 12-mil or heavier tarp lasts the week or two until the roofer gets there, and a claim adjuster will reimburse it as mitigation. Buy it bigger than you think — it has to run over the ridge and be fastened on the far side, not at the damage.",
        href: amazonSearch("heavy duty tarp 12 mil waterproof 20x30"),
        label: "Shop heavy-duty tarps on Amazon",
      },
      {
        name: "Cap nails or 1x3 furring strips + roofing screws",
        why: "A tarp held down with bricks is a sail. Screw 1x3 strips through the tarp into the roof deck along every edge, or use cap nails every 12 inches — the holes are small and the roofer patches them with the rest. This is what keeps the tarp on through the second storm.",
        href: amazonSearch("plastic cap roofing nails 1 inch"),
        label: "Shop cap nails on Amazon",
      },
    ],
  },
  "pipe-burst-aftermath": {
    title: "After the water is off — what helps next",
    picks: [
      {
        name: "Stainless pipe repair clamp",
        why: "A temporary hold on a split or pinholed copper or PEX run so you can turn the main back on while you wait for the plumber. It is a stopgap, not a repair — the section still gets replaced.",
        href: amazonSearch("stainless steel pipe repair clamp"),
        label: "Shop pipe repair clamps on Amazon",
      },
      {
        name: "Large wet/dry shop vac (12+ gal)",
        why: "Standing water is what turns a plumbing bill into a restoration bill. Getting it up in the first hour is the difference between drying a floor and replacing it.",
        href: LIVE.shopVacLarge,
        label: "See the large shop vac we recommend",
      },
      {
        name: "Battery puck water sensors (multipack)",
        why: "For afterwards. A burst pipe usually means the rest of the plumbing is the same age — a sensor at each fixture buys you the ten minutes this page is built around.",
        href: LIVE.leakPuck,
        label: "Shop leak sensor multipacks on Amazon",
      },
    ],
    guides: [GUIDES.shopVac, GUIDES.leakDetector, GUIDES.pipeClamps],
  },
  "ceiling-leak-aftermath": {
    title: "After the calls — drying out",
    picks: [
      {
        name: "Large wet/dry shop vac (12+ gal)",
        why: "For the water on the floor below. Mitigation companies charge by the day; the water you remove in the first hour is the drying time you do not pay for.",
        href: LIVE.shopVacLarge,
        label: "See the large shop vac we recommend",
      },
      {
        name: "Pin-type moisture meter",
        why: "Tells you when the ceiling and the floor above are actually dry, which is when it is safe to close up and paint. Guessing at this is how people paint over a stain that comes back.",
        href: LIVE.moistureMeterPin,
        label: "See the moisture meter we recommend",
      },
    ],
    guides: [GUIDES.shopVac, GUIDES.moistureMeter],
  },

  /* ---------------- Electrical diagnosis ---------------- */
  "breaker-diagnosis-tools": {
    title: "Two tools for the safe checks above",
    picks: [
      {
        name: "Circuit breaker finder",
        why: "A transmitter in the outlet and a receiver at the panel tells you which breaker feeds what, which is the first step in counting the load on a circuit. It replaces the flip-and-shout method entirely.",
        href: LIVE.breakerFinder,
        label: "See the breaker finder we recommend",
      },
      {
        name: "Plug-in GFCI outlet tester",
        why: "Plugs into each outlet on the circuit and shows open grounds, reversed wiring and a failing GFCI in a three-light code. It stays outside the panel, which is where this page tells you to stay.",
        href: LIVE.gfciTester,
        label: "See the outlet tester we recommend",
      },
    ],
    guides: [GUIDES.voltageTester, GUIDES.breakerFinders],
  },

  "dead-outlet-testers": {
    title: "Two testers for the checks on this page",
    picks: [
      {
        name: "Plug-in outlet tester with a GFCI test button",
        why: "It answers this page's first question in seconds, whether power is reaching the outlet and whether the wiring pattern is correct, without opening anything.",
        href: LIVE.gfciTester,
        label: "See the outlet tester we recommend",
      },
      {
        name: "Non-contact voltage tester",
        why: "The tool for the point where resets stop. It confirms the wires in a box are dead before you touch them, including any that pass through from another circuit.",
        href: LIVE.ncvt,
        label: "See the voltage tester we recommend",
      },
    ],
    guides: [GUIDES.voltageTester],
  },

  /* ---------------- Disposal jam ---------------- */
  "disposal-hum-wrench": {
    title: "If the hex wrench is missing",
    picks: [
      {
        name: "Garbage disposal jam wrench (¼-in hex)",
        why: "Step 2. Any ¼-inch hex wrench works, but the offset disposal version has the leverage to rock a stubborn flywheel without barking your knuckles on the cabinet floor.",
        href: LIVE.disposalWrench,
      },
    ],
  },

  /* ---------------- Grab bars ---------------- */
  "grab-bar-categories": {
    title: "Shopping the three categories above",
    picks: [
      {
        name: "Concealed-screw stainless steel grab bar",
        why: "The cleaner-looking option above. Whatever you pick, the listing must publish a load rating — that spec is the whole difference between a grab bar and a towel bar.",
        href: amazonSearch("concealed screw stainless steel grab bar ADA"),
        label: "Shop concealed-screw grab bars on Amazon",
      },
      {
        name: "ADA exposed-screw safety grab bar",
        why: "The utility version: cheapest, most widely stocked, and the easiest to confirm a published load rating on.",
        href: amazonSearch("ADA grab bar 250 lb rated stainless"),
        label: "Shop ADA grab bars on Amazon",
      },
      {
        name: "Grab-bar-rated toggle anchors",
        why: "Only for a tiled wall with no stud where you need the bar. Ordinary plastic drywall anchors are not rated for fall loads — this is the anchor class the section below names.",
        href: amazonSearch("grab bar toggle anchor WingIts drywall rated"),
        label: "Shop grab-bar anchors on Amazon",
      },
    ],
  },

  /* ---------------- Grab bar install (cost page) ---------------- */
  "grab-bar-diy-install-kit": {
    title: "If you install it yourself",
    picks: [
      {
        name: "ADA grab bar with a published load rating",
        why: "The DIY section above hinges on one spec: a rated bar. Any listing without a stated load rating (typically 250 lb or higher) is a towel bar, however solid it looks.",
        href: amazonSearch("ADA grab bar 250 lb rated stainless"),
        label: "Shop rated grab bars on Amazon",
      },
      {
        name: "Grab-bar-rated toggle anchors",
        why: "For the case named above — tile or drywall with no stud where the bar needs to go. Ordinary plastic anchors are not rated for a falling adult.",
        href: amazonSearch("grab bar toggle anchor WingIts drywall rated"),
        label: "Shop grab-bar anchors on Amazon",
      },
      {
        name: "Stud finder with AC-wire detection",
        why: "Finding the stud reliably is the whole DIY/hire line in this article. A unit that also flags live wires keeps the drill out of the wiring behind a bathroom wall.",
        href: amazonSearch("stud finder with AC wire detection"),
        label: "Shop stud finders on Amazon",
      },
      {
        name: "Carbide or diamond tile drill bit set",
        why: "For the tile rows in the surface table. The difference between a clean hole and a cracked tile is the bit: spear-point carbide for ceramic, a diamond core bit kept wet for porcelain and stone.",
        href: amazonSearch("diamond tile drill bit set porcelain ceramic"),
        label: "Shop tile drill bits on Amazon",
      },
    ],
    guides: [
      { href: "/senior-home-safety/best-grab-bars-for-showers", label: "Best grab bars for showers" },
      GUIDES.studFinder,
    ],
  },

  /* ---------------- Water heater: protect the install ---------------- */
  "water-heater-leak-protection": {
    title: "Worth owning whoever installs it",
    picks: [
      {
        name: "Battery leak sensor puck for the drip pan",
        why: "A tank usually weeps for weeks before it fails. A $15 puck sitting in the pan turns that into a loud alarm instead of a wet floor.",
        href: LIVE.leakPuck,
        label: "Check on Amazon",
      },
      {
        name: "Wi-Fi leak detector (phone alerts)",
        why: "Same job as the puck, but it reaches you when nobody is home — which is when most tank failures are discovered.",
        href: LIVE.leakWifi,
        label: "Check on Amazon",
      },
      {
        name: "Water heater drain pan with a drain fitting (28 in)",
        why: "Code-required in many areas and cheap. Confirm the diameter clears your tank by a couple of inches and that the fitting can be piped to a drain.",
        href: LIVE.drainPan28,
        label: "Check on Amazon",
      },
    ],
    guides: [GUIDES.leakDetector],
  },

  /* ---------------- Water heater leaking (advice) ---------------- */
  "water-heater-leak-diy-parts": {
    title: "For the repairs this article calls reasonable DIY",
    picks: [
      {
        name: "Braided stainless water heater supply line",
        why: "The supply-line swap named above. Match the connection size on your existing lines and replace both while the water is off.",
        href: LIVE.braidedSupply,
        label: "Check on Amazon",
      },
      {
        name: "Battery leak sensor puck",
        why: "After the repair, this is how you find out quickly if the leak comes back — or if the tank itself is next.",
        href: LIVE.leakPuck,
        label: "Check on Amazon",
      },
      {
        name: "Water heater drain pan (28 in)",
        why: "If the tank is on a finished floor with no pan under it, add one now. It is the difference between a damp pan and a ruined floor on the day the tank finally goes.",
        href: LIVE.drainPan28,
        label: "Check on Amazon",
      },
    ],
    guides: [GUIDES.leakDetector],
  },

  /* ---------------- Shower seating ---------------- */
  "shower-seating-first-upgrade": {
    title: "Shopping the first-upgrade combination above",
    picks: [
      {
        name: "Tub transfer bench (adjustable legs, 300 lb or higher rating)",
        why: "The bench in the combination above. Look for a published weight rating, adjustable leg height, and a seat that can be reversed so the long side faces the transfer side.",
        href: amazonSearch("tub transfer bench adjustable 300 lb"),
        label: "Shop transfer benches on Amazon",
      },
      {
        name: "Shower chair with back and arms",
        why: "For a walk-in or curbless shower where a bench is not needed. Arms matter — they are what the user pushes on to stand up.",
        href: amazonSearch("shower chair with arms and back 300 lb"),
        label: "Shop shower chairs on Amazon",
      },
      {
        name: "Non-slip bath mat with suction cups",
        why: "The cheapest of the three and the one that addresses the slippery floor. Check the mat fits the tub floor without covering the drain.",
        href: amazonSearch("non slip bath mat suction cups extra long"),
        label: "Shop bath mats on Amazon",
      },
    ],
    guides: [
      { href: "/senior-home-safety/best-grab-bars-for-showers", label: "Best grab bars for showers" },
    ],
  },

  /* ---------------- Toilet overflow ---------------- */
  "toilet-overflow-tools": {
    title: "The two tools in the sequence above",
    picks: [
      {
        name: "Flange plunger (toilet)",
        why: "The flanged bell is what seals against the toilet outlet. A flat cup sink plunger will not seal and mostly splashes.",
        href: LIVE.flangePlunger,
        label: "Check on Amazon",
      },
      {
        name: "Toilet (closet) auger with a porcelain guard",
        why: "Step 3 above. The rubber sleeve protects the bowl; a general drain snake run into a toilet will scratch the porcelain.",
        href: amazonSearch("toilet auger 3 ft closet auger porcelain guard"),
        label: "Shop toilet augers on Amazon",
      },
    ],
    guides: [GUIDES.plunger, GUIDES.drainSnake],
  },

  /* ---------------- Outlet smoking (emergency) ---------------- */
  "outlet-smoke-aftermath": {
    title: "For the three things this page asks you to do",
    picks: [
      {
        name: "5-lb ABC dry-chemical fire extinguisher",
        why: "The only safe way to put out a small electrical fire — never water. Rated for Class C (energized electrical) as well as A and B; one per floor, mounted where you can reach it on the way out.",
        href: LIVE.abcExtinguisher,
        label: "See the ABC extinguisher we recommend",
      },
      {
        name: "Circuit breaker finder",
        why: "Step 1 is 'find the right breaker fast'. On an unlabelled panel this plug-in transmitter and handheld receiver identify the breaker in under a minute, so you are not flipping the main and resetting every clock in the house.",
        href: LIVE.breakerFinder,
        label: "See the breaker finder we recommend",
      },
      {
        name: "Non-contact voltage tester",
        why: "Confirms the outlet is actually dead after the breaker is off before anyone unplugs a melted cord. Hold it to the outlet face; no beep, no light, then proceed.",
        href: LIVE.ncvt,
        label: "See the voltage tester we recommend",
      },
    ],
    guides: [GUIDES.fireExtinguisher, GUIDES.breakerFinders, GUIDES.voltageTester],
  },

  /* ---------------- Bath fan venting under porch (inspection) ---------------- */
  "bath-fan-vent-reroute-parts": {
    title: "Parts for the through-wall re-route",
    picks: [
      {
        name: "4-inch wall vent cap with backdraft damper",
        why: "The termination that makes the fix a fix: a louvered cap outside the building envelope with a damper to stop cold air and insects coming back in. Match the duct diameter (3 or 4 in).",
        href: amazonSearch("4 inch wall vent cap with damper bathroom exhaust"),
        label: "Shop wall vent caps on Amazon",
      },
      {
        name: "Insulated 4-inch flexible duct",
        why: "Insulated duct keeps the warm exhaust from condensing inside the run and dripping back into the fan — the sagging uninsulated flex duct this page warns against is the usual cause of ceiling stains.",
        href: amazonSearch("4 inch insulated flexible duct bathroom exhaust fan 25 ft"),
        label: "Shop insulated duct on Amazon",
      },
      {
        name: "Pin-type moisture meter",
        why: "Before patching the porch ceiling, confirm the framing has dried. Readings above about 19% mean the cavity still holds moisture and the mold problem is not over.",
        href: LIVE.moistureMeterPin,
        label: "See the moisture meter we recommend",
      },
    ],
    guides: [GUIDES.moistureMeter],
  },

  /* ---------------- Water heater valves (what-is-this) ---------------- */
  "water-heater-valve-maintenance": {
    title: "For the two valves you will actually operate",
    picks: [
      {
        name: "Brass replacement drain valve (3/4 in)",
        why: "The plastic drain valve on most tanks weeps after its first use. Swapping it for a brass hose-bib style valve while the tank is drained for the annual flush ends that problem permanently.",
        href: amazonSearch("brass water heater drain valve 3/4 inch replacement"),
        label: "Shop brass drain valves on Amazon",
      },
      {
        name: "Battery leak sensor puck for the drip pan",
        why: "A dripping T&P valve or a weeping drain valve shows up as water in the pan long before it shows up on the floor. A $15 puck turns that into an alarm.",
        href: LIVE.leakPuck,
        label: "Shop leak sensors on Amazon",
      },
      {
        name: "Water heater drain pan with a drain fitting (28 in)",
        why: "If the tank sits on a finished floor without one, add it the next time the heater is moved. It catches the T&P discharge and a slow tank leak alike.",
        href: LIVE.drainPan28,
        label: "See the drain pan we recommend",
      },
    ],
    guides: [GUIDES.leakDetector],
  },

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
        why: "Ordinary insect screen is a more open weave that these insects pass through. This tighter 20 x 20 weave is the mesh its maker sells for them, and the maker says it keeps out most small flying insects. Measure your frames before choosing a roll width.",
        href: DP("B00KW3WB7A"), // Phifer 3032230 — ASIN matched to listing title 2026-12-12
        label: "Check on Amazon",
      },
      {
        name: "Screen rolling tool (spline roller)",
        why: "Presses the new mesh and the spline into the groove of the frame. Buy new spline to match the old spline or the width of the groove; it is sold in several diameters.",
        href: DP("B002KDR83C"), // Prime-Line P 7505 — ASIN matched to listing title 2026-12-12
        label: "Check on Amazon",
      },
      {
        name: "Box fan or window fan",
        why: "University of Arizona extension guidance lists fans among the ways to keep no-see-ums away from a small area such as a porch or doorway.",
        href: amazonSearch("20 inch box fan"),
        label: "Shop box fans on Amazon",
      },
    ],
  },
};
