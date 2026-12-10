import { DecisionTree, type TreeNode } from "@/components/content/DecisionTree";

/**
 * Every claim here is also made, with its source, in the article body
 * (src/content/articles/advice/ice-dam-leaking-into-house.mdx). Keep the two
 * in step: the tree is a shortcut through the article, not a second source of
 * advice.
 */
const TREE: Record<string, TreeNode> = {
  start: {
    kind: "question",
    prompt: "What is happening right now?",
    choices: [
      { label: "Water is dripping from a ceiling or running down a wall", next: "danger" },
      { label: "No leak yet, but there is thick ice along the roof edge", next: "reach" },
      { label: "Wet insulation or stains in the attic, no drip inside yet", next: "r-attic-wet" },
    ],
  },
  danger: {
    kind: "question",
    prompt: "Is the water near a light, outlet or fan, or is the ceiling sagging?",
    choices: [
      { label: "Yes", next: "r-danger" },
      { label: "No, it is just dripping", next: "r-inside" },
    ],
  },
  reach: {
    kind: "question",
    prompt: "Can you reach the snow at the roof edge with a roof rake while standing on the ground, well away from power lines?",
    choices: [
      { label: "Yes", next: "r-rake" },
      { label: "No: it is too high, too steep, near power lines, or I would need a ladder", next: "r-pro" },
    ],
  },
  "r-danger": {
    kind: "result",
    title: "Make it safe first",
    body: [
      "Turn off the breaker for that room if you can reach the panel without standing in water. Do not touch a wet fixture or switch.",
      "Keep people out from under a sagging ceiling. Then catch the water, photograph everything and call your insurer.",
    ],
    links: [{ href: "/emergency-repairs/water-leaking-from-ceiling", label: "Water leaking from the ceiling: the first 10 minutes" }],
  },
  "r-inside": {
    kind: "result",
    title: "Catch the water, then slow the leak from the attic",
    body: [
      "Put down buckets and towels and move furniture and valuables away. Photograph the leak and the ice from the ground for your insurer.",
      "If you can get into the attic safely, aim a box fan at the underside of the roof where the water is coming in. This Old House's Tom Silva says the cold air can refreeze the water and stop the drip within minutes.",
      "Then work on the outside: rake the snow from the roof edge if you can do it from the ground, or call an ice dam removal service.",
    ],
    links: [{ href: "/emergency-repairs/water-leaking-from-ceiling", label: "Water leaking from the ceiling: what to do first" }],
  },
  "r-rake": {
    kind: "result",
    title: "Rake the edge and melt a channel",
    body: [
      "From the ground, pull the snow off the lowest 3 to 4 feet of roof, as Travelers advises. Do not hack at the ice itself.",
      "Fill a nylon stocking with calcium chloride ice melt and lay it across the dam, running down the slope, so it melts a drainage channel. Never use rock salt. Cover shrubs below with a light tarp.",
    ],
  },
  "r-pro": {
    kind: "result",
    title: "Call an ice dam removal service",
    body: [
      "Massachusetts' state guidance is plain: do not get on the roof and do not chip at the ice from the ground. A ladder on snow and ice is dangerous.",
      "Ask whether the crew uses low-pressure steam, which melts the ice without hacking at the shingles. Most bill by the hour with a minimum.",
    ],
  },
  "r-attic-wet": {
    kind: "result",
    title: "Clear the edge and dry the attic",
    body: [
      "Water is already getting under the shingles. Rake the roof edge from the ground or have the ice removed before the next thaw.",
      "Dry wet areas right away. University of Minnesota Extension warns that damp materials can grow mold and mildew.",
    ],
    links: [{ href: "/advice/drywall-damage-after-a-leak", label: "Drying out after a leak" }],
  },
};

export function IceDamDecisionTree() {
  return <DecisionTree title="Ice dam: what to do right now" tree={TREE} />;
}
