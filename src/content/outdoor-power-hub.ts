/**
 * Registry for the /outdoor-power hub.
 *
 * The hub lists guides by slug; titles and descriptions are read from the
 * article frontmatter at build time, so they cannot drift. Adding a guide to
 * the hub is a one-line change here, AFTER the guide exists and has a row in
 * docs/outdoor-power/KEYWORD-MAP.md.
 *
 * `planned` entries are shown as plain text with no link and no page behind
 * them. Do not promote one to `guides` until the page is live.
 */

export type HubTool = { href: string; title: string; description: string; eyebrow: string };

export type HubEquipment = {
  id: string;
  name: string;
  /** Short line under the equipment name. */
  blurb: string;
  tool?: HubTool;
  /** Article slugs under /advice. */
  guides: string[];
  /** Honest list of what is coming. No link. */
  planned?: string[];
};

export const HUB_EQUIPMENT: HubEquipment[] = [
  {
    id: "snow-blowers",
    name: "Snow blowers",
    blurb: "Won't start, won't throw snow, auger not turning.",
    tool: {
      href: "/tools/snow-blower-troubleshooter",
      eyebrow: "Interactive troubleshooter",
      title: "Snow Blower Troubleshooter",
      description:
        "Pick your machine type and what it is doing. Get the checks in order, with the safety step and source for each.",
    },
    guides: ["snow-blower-wont-start", "snow-blower-not-throwing-snow", "snow-blower-auger-not-turning"],
    planned: ["Starts then dies"],
  },
  {
    id: "lawn-mowers",
    name: "Lawn mowers",
    blurb: "Starting, starts then dies, surging, smoke, oil changes.",
    guides: ["lawn-mower-wont-start", "lawn-mower-starts-then-dies", "lawn-mower-surging", "lawn-mower-smoking", "change-lawn-mower-oil"],
  },
  {
    id: "riding-mowers",
    name: "Riding mowers",
    blurb: "Only the problems that differ from push mowers: safety switches, battery, no-crank.",
    guides: ["riding-mower-wont-start"],
    planned: ["Blades will not engage"],
  },
  {
    id: "string-trimmers",
    name: "String trimmers",
    blurb: "Won't start.",
    guides: ["string-trimmer-wont-start"],
  },
  {
    id: "leaf-blowers",
    name: "Leaf blowers",
    blurb: "Planned for the autumn season.",
    guides: [],
    planned: ["Handheld two-stroke won't start"],
  },
  {
    id: "chainsaws",
    name: "Chainsaws",
    blurb: "Starting and sharpening.",
    guides: ["how-to-start-a-stihl-chainsaw", "how-to-sharpen-a-chainsaw"],
  },
  {
    id: "generators",
    name: "Portable generators",
    blurb: "Starting, and runs but no power. Always run outdoors, away from windows and doors.",
    guides: ["generator-wont-start", "generator-running-no-power"],
  },
  {
    id: "pressure-washers",
    name: "Pressure washers",
    blurb: "Pressure that surges or will not hold.",
    guides: ["pressure-washer-unloader-valve"],
  },
];

/** Shared small-engine guides that apply to every engine type above. */
export const HUB_SHARED_GUIDES = ["small-engine-model-number", "clean-small-engine-carburetor"];

/** Every slug the hub links to, in display order. Used for cross-link checks. */
export function hubSlugs(): string[] {
  const set = new Set<string>();
  for (const e of HUB_EQUIPMENT) e.guides.forEach((s) => set.add(s));
  HUB_SHARED_GUIDES.forEach((s) => set.add(s));
  return [...set];
}

export const HUB_PATH = "/outdoor-power";

/**
 * True for articles that belong to the outdoor power set: an /advice slug the
 * hub lists, or any article whose body uses <PartsSearchLinks>. Used to leave
 * contractor-quote prompts off pages where a home contractor is not the answer.
 */
export function isOutdoorPowerArticle(pillar: string, slug: string, content: string): boolean {
  if (/<PartsSearchLinks\b/.test(content)) return true;
  return pillar === "advice" && hubSlugs().includes(slug);
}
