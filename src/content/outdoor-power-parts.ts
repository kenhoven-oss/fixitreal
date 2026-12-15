/**
 * Replacement-part search links for outdoor power equipment pages.
 *
 * WHAT THIS IS, AND IS NOT
 * ------------------------
 * Every entry is a part TYPE with a labelled Amazon SEARCH link built by
 * amazonSearch() (the tag is appended in code, never typed). There are no
 * part numbers, no ASINs, no prices, no ratings and no fit claims, because
 * fit depends on the visitor's exact model and engine and FixItReal cannot
 * verify it. The page tells the visitor to add their brand and model to the
 * search and to confirm the part against the manufacturer's parts list.
 *
 * RULES (enforced by tests/outdoor-power-parts.test.ts)
 * -----------------------------------------------------
 * 1. `search` is a generic phrase. No digits, so no part numbers.
 * 2. Every part has a compatibility warning.
 * 3. Safety-critical parts carry a specific rule in `rule`.
 * 4. No "OEM", "approved", "guaranteed", "compatible with" or "fits" claims
 *    in the visitor-facing text. The visitor is told to match the manual.
 * 5. Only use a part block on a page that already explains how to tell the
 *    part is the problem.
 *
 * To upgrade one entry later (a SiteStripe link from Ken, or a manufacturer
 * part number with a source URL), add the verified link to
 * docs/product-links.csv first. The search link stays the floor.
 */

import { amazonSearch } from "../lib/amazon.ts";

export type PartEquipment =
  | "snow-blower"
  | "lawn-mower"
  | "string-trimmer"
  | "chainsaw"
  | "generator"
  | "pressure-washer"
  | "leaf-blower"
  | "small-engine";

export type PartId =
  | "shear-pins"
  | "spark-plug"
  | "carburetor"
  | "fuel-filter"
  | "fuel-cap"
  | "drive-belt"
  | "auger-belt"
  | "starter"
  | "scraper-bar"
  | "skid-shoes";

export type PartSource = { label: string; url: string };

export type Part = {
  id: PartId;
  /** Display name. */
  name: string;
  /** Generic search phrase, without the equipment word. */
  search: string;
  /** Equipment this part type is relevant to. */
  appliesTo: PartEquipment[];
  /** One or two sentences: when this part is the problem. */
  why: string;
  /** Always shown before the link. */
  warning: string;
  /** Extra rule for parts where a wrong choice is dangerous. */
  rule?: string;
  safetyCritical: boolean;
  /** Link text. Plain and descriptive. */
  label: string;
  sources?: PartSource[];
};

export const PARTS: Record<PartId, Part> = {
  "shear-pins": {
    id: "shear-pins",
    name: "Shear pins",
    search: "shear pins",
    appliesTo: ["snow-blower"],
    why: "A broken shear pin is a common reason one or both augers stop turning on a two-stage machine while the engine keeps running.",
    warning:
      "Pin size, length and style differ by model. Use the part your manual or the manufacturer's parts list names for your exact model, and add your brand and model number to the search.",
    rule: "Never replace a shear pin with an ordinary hardware-store bolt. A bolt will not break in a jam, so the force goes into the gearbox instead. Power the machine down before you touch the augers.",
    safetyCritical: true,
    label: "Search Amazon for shear pins",
    sources: [
      { label: "Cub Cadet: Shear Pins FAQ", url: "https://www.cubcadet.com/en_US/popular-faqs/shear-pins-faq.html" },
      {
        label: "Ariens: What are shear pins and why do I need them?",
        url: "https://www.ariens.com/en-us/company/blog/277/what-are-shear-pins-and-why-do-i-need-them",
      },
    ],
  },
  "spark-plug": {
    id: "spark-plug",
    name: "Spark plug",
    search: "spark plug",
    appliesTo: ["snow-blower", "lawn-mower", "string-trimmer", "chainsaw", "generator", "pressure-washer", "leaf-blower", "small-engine"],
    why: "A cracked, fouled or burned plug is a standard cause of hard starting and rough running, and plugs are cheap to replace once you know the type.",
    warning:
      "Plug type and gap vary by engine. Read the type and gap from your engine manual or the engine's own label, not from the old plug or a shop chart for a different engine.",
    rule: "Stop the engine, take the key out and pull the plug wire before you remove the plug.",
    safetyCritical: false,
    label: "Search Amazon for spark plugs",
    sources: [
      {
        label: "Husqvarna: Snow blower won't start? Step-by-step troubleshooting guide",
        url: "https://www.husqvarna.com/us/support/articles/snow-blower-won-t-start-step-by-step-troubleshooting-guide-ka-70359/",
      },
    ],
  },
  carburetor: {
    id: "carburetor",
    name: "Carburetor",
    search: "carburetor",
    appliesTo: ["snow-blower", "lawn-mower", "string-trimmer", "chainsaw", "generator", "pressure-washer", "leaf-blower", "small-engine"],
    why: "Only after fresh fuel and a proper cleaning have failed. Many engines are cheaper to rebuild or take to a dealer than to re-carburet.",
    warning:
      "Carburetors are specific to the engine model, type and code, not just the brand of machine. A carburetor that looks the same can have different jets and linkage. Get the engine model number first, and use only a part the engine maker lists for it.",
    rule: "Replacing a carburetor opens the fuel system. Work outdoors with the engine cool and no flame or spark nearby, and use a dealer if you are not comfortable.",
    safetyCritical: true,
    label: "Search Amazon for carburetors",
  },
  "fuel-filter": {
    id: "fuel-filter",
    name: "Fuel filter and fuel line",
    search: "fuel filter fuel line",
    appliesTo: ["snow-blower", "lawn-mower", "string-trimmer", "chainsaw", "generator", "leaf-blower", "small-engine"],
    why: "If your engine has an inline filter or tank filter and the fuel has been dirty or old, a clogged filter or a cracked line can starve the engine.",
    warning:
      "Filters and lines come in different sizes and fittings. Match the fuel line diameter and fitting style to your manual, and check whether your engine has a filter at all.",
    rule: "Fuel is flammable. Work outdoors, engine cool, no flame, spark or smoking nearby, and catch drained fuel in a container made for fuel.",
    safetyCritical: true,
    label: "Search Amazon for fuel filters and fuel line",
  },
  "fuel-cap": {
    id: "fuel-cap",
    name: "Fuel cap",
    search: "fuel cap",
    appliesTo: ["lawn-mower", "small-engine"],
    why: "Toro's 20833 manual lists a plugged fuel cap vent hole as a cause of an engine that starts hard or loses power, and says to clean the vent hole or replace the cap. Our advice: try cleaning first, and replace the cap if cleaning does not help or the cap or seal is damaged.",
    warning:
      "Caps differ in size, thread, venting and sealing between tank designs. Take the old cap with you or match it to your manual. A cap that does not seal can leak fuel, and a cap without the right venting may not solve the problem (our caution).",
    rule: "Let the engine cool and work outdoors before you open the tank. Fuel is flammable: no flame, spark or smoking nearby. Use a cap made for your tank and fuel.",
    safetyCritical: true,
    label: "Search Amazon for fuel caps",
    sources: [
      { label: "Toro 20833 operator's manual (Form 3327-277), Troubleshooting", url: "https://www.toro.com/getpub/21644" },
    ],
  },
  "drive-belt": {
    id: "drive-belt",
    name: "Drive belt (wheel or track drive)",
    search: "drive belt",
    appliesTo: ["snow-blower", "lawn-mower", "small-engine"],
    why: "On self-propelled machines a slipping or broken drive belt is a cause of a machine that runs but will not move.",
    warning:
      "Belts are matched to the model, and drive belts and auger belts are different parts. Use the belt your manual or the manufacturer's parts list names for your exact model.",
    rule: "Power the machine down first. A stopped drive or auger can still be under belt tension, so keep hands and feet clear.",
    safetyCritical: true,
    label: "Search Amazon for drive belts",
  },
  "auger-belt": {
    id: "auger-belt",
    name: "Auger belt",
    search: "auger belt",
    appliesTo: ["snow-blower"],
    why: "On belt-driven machines a worn or broken auger belt is a cause of an auger that will not turn while the engine runs, once a clog and the shear pins are ruled out.",
    warning:
      "Auger belts are matched to the model and engine. Use the belt your manual or the manufacturer's parts list names, and add your brand and model number to the search.",
    rule: "Power the machine down first. A stopped auger and belt can still be under tension, so keep hands and feet clear of the auger and belt area.",
    safetyCritical: true,
    label: "Search Amazon for auger belts",
    sources: [
      { label: "Snow Joe support: Snow Blower Troubleshooting", url: "https://support.shopjoe.com/hc/en-us/articles/50125346748692-Snow-Blower-Troubleshooting" },
      { label: "Sears PartsDirect: How to replace a snowblower shear pin", url: "https://www.searspartsdirect.com/diy/repair-guide/how-to-replace-a-snowblower-shear-pin" },
    ],
  },
  starter: {
    id: "starter",
    name: "Recoil starter parts (rope, handle, assembly)",
    search: "recoil starter rope",
    appliesTo: ["snow-blower", "lawn-mower", "string-trimmer", "chainsaw", "generator", "pressure-washer", "leaf-blower", "small-engine"],
    why: "A pull cord that has frayed, snapped or will not retract is a starter problem, not an engine problem.",
    warning:
      "Starter assemblies and rope sizes are specific to the engine model. Get the engine model number first, and match the rope diameter and starter style to your manual.",
    rule: "A recoil starter holds a coiled spring under tension. If your manual does not show how to service it, replace the whole assembly or use a dealer rather than taking the spring apart.",
    safetyCritical: true,
    label: "Search Amazon for recoil starter parts",
  },
  "scraper-bar": {
    id: "scraper-bar",
    name: "Scraper bar (shave plate) and rubber paddles",
    search: "scraper bar",
    appliesTo: ["snow-blower"],
    why: "A worn scraper bar or worn rubber paddles can leave snow behind or reduce throwing, according to Snow Joe's troubleshooting guide.",
    warning:
      "Scraper bars and paddles are cut for a specific housing width and model, and wear limits depend on the machine. Check your manual's wear guidance, and use the part it names.",
    rule: "Power the machine down, and keep hands off the auger edges. Wear gloves when handling worn parts.",
    safetyCritical: false,
    label: "Search Amazon for scraper bars",
    sources: [{ label: "Snow Joe support: Snow Blower Troubleshooting", url: "https://support.shopjoe.com/hc/en-us/articles/50125346748692-Snow-Blower-Troubleshooting" }],
  },
  "skid-shoes": {
    id: "skid-shoes",
    name: "Skid shoes",
    search: "skid shoes",
    appliesTo: ["snow-blower"],
    why: "Skid shoes hold the scraper bar and housing off the ground. Worn shoes let the scraper wear faster or catch on the surface.",
    warning:
      "Shoe shape and mounting hardware differ by model. Use the parts list for your model, and replace the pair together. Ariens' manual says to replace both skid shoes at the same time.",
    rule: "Set the machine on a level surface, key out, plug wire off, and block it as your manual shows before you remove anything.",
    safetyCritical: false,
    label: "Search Amazon for skid shoes",
    sources: [{ label: "Ariens owner's manual (model 815034), skid shoe replacement", url: "https://www.manualslib.com/manual/831913/Ariens-815034.html?page=17" }],
  },
};

const EQUIPMENT_WORD: Record<PartEquipment, string> = {
  "snow-blower": "snow blower",
  "lawn-mower": "lawn mower",
  "string-trimmer": "string trimmer",
  chainsaw: "chainsaw",
  generator: "portable generator",
  "pressure-washer": "pressure washer",
  "leaf-blower": "leaf blower",
  "small-engine": "small engine",
};

/** The tagged search link for a part, optionally scoped to one kind of equipment. */
export function partSearchUrl(part: Part, equipment?: PartEquipment): string {
  // A part that applies to one kind of equipment is always scoped to it, so
  // "scraper bar" never searches the whole store without a context word.
  const eq = equipment ?? (part.appliesTo.length === 1 ? part.appliesTo[0] : undefined);
  const word = eq ? EQUIPMENT_WORD[eq] : "";
  return amazonSearch(`${word} ${part.search}`.trim());
}

/**
 * Named groups for MDX, which can pass only string attributes.
 * `<PartsSearchLinks group="snow-blower-auger" />`.
 */
export const PART_GROUPS: Record<string, { equipment: PartEquipment; title: string; parts: PartId[] }> = {
  "snow-blower-spark-plug": {
    equipment: "snow-blower",
    title: "If the spark plug needs replacing",
    parts: ["spark-plug"],
  },
  "snow-blower-auger": {
    equipment: "snow-blower",
    title: "Parts for an auger that will not turn",
    parts: ["shear-pins", "auger-belt"],
  },
  "snow-blower-wear": {
    equipment: "snow-blower",
    title: "Replacement parts, after you have found the fault",
    parts: ["shear-pins", "auger-belt", "drive-belt", "scraper-bar", "skid-shoes", "spark-plug", "fuel-filter", "starter"],
  },
  "lawn-mower-surge": {
    equipment: "lawn-mower",
    title: "Parts, after the checks point to one",
    parts: ["spark-plug"],
  },
  "lawn-mower-stall": {
    equipment: "lawn-mower",
    title: "Parts, after the checks point to one",
    parts: ["fuel-cap", "spark-plug"],
  },
  "small-engine-fuel": {
    equipment: "small-engine",
    title: "If cleaning does not fix it",
    parts: ["carburetor", "fuel-filter"],
  },
};
