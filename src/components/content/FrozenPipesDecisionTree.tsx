import { DecisionTree, type TreeNode } from "@/components/content/DecisionTree";

/**
 * Every claim here is also made, with its source, in the article body
 * (src/content/articles/advice/frozen-pipes-what-to-do.mdx). Keep the two in
 * step: the tree is a shortcut through the article, not a second source of
 * advice. Active leaks come first on purpose.
 */
const TREE: Record<string, TreeNode> = {
  start: {
    kind: "question",
    prompt: "What are you seeing right now?",
    help: "Check every faucet in the house, hot and cold, before you answer.",
    choices: [
      { label: "Water is spraying, dripping or soaking through a wall or ceiling.", next: "r-burst" },
      { label: "One faucet gives nothing, or only a trickle.", next: "where" },
      { label: "No faucet in the house gives any water.", next: "r-whole-house" },
      { label: "Water still runs, but a pipe has frost on it or feels ice-cold.", next: "r-visible" },
    ],
  },
  where: {
    kind: "question",
    prompt: "Where does the pipe to that faucet run?",
    help: "Follow it back from the faucet: under the sink, into the basement or crawl space.",
    choices: [
      { label: "I can see and reach it, under a sink or in a basement or crawl space", next: "crack" },
      { label: "Inside a wall, floor or ceiling I cannot open", next: "r-wall" },
      { label: "It is an outdoor spigot", next: "r-spigot" },
    ],
  },
  crack: {
    kind: "question",
    prompt: "Look along the pipe and its fittings. Any split, bulge or wet spot?",
    choices: [
      { label: "No, it looks intact", next: "r-visible" },
      { label: "Yes, or I cannot tell", next: "r-cracked" },
    ],
  },
  "r-burst": {
    kind: "result",
    title: "Shut off the main water valve now",
    body: [
      "Close the main shut-off, usually where the water line enters the house or at the meter. Then open the lowest faucet in the house to drain the lines.",
      "If water is near outlets, a panel or anything plugged in, stay out of the water and switch that circuit off at the panel if you can reach it dry. Then call a plumber.",
    ],
    links: [{ href: "/emergency-repairs/pipe-burst-first-10-minutes", label: "Pipe burst: the first 10 minutes" }],
  },
  "r-whole-house": {
    kind: "result",
    title: "The line into the house may be frozen",
    body: [
      "When no fixture works, the freeze is usually where the water enters the house or in the service line outside, not in one branch pipe.",
      "Ask a neighbor or check your water utility for an outage first. If they have water and you do not, call a plumber. Warming the room where the main enters can help while you wait.",
    ],
    links: [{ href: "/costs/plumber-service-call", label: "What a plumber service call costs" }],
  },
  "r-visible": {
    kind: "result",
    title: "Thaw it yourself, slowly",
    body: [
      "Open the faucet it feeds, hot and cold. Then warm the pipe starting at the faucet end and working toward the cold section, with a hair dryer kept moving, an electric heating pad, or towels soaked in hot water.",
      "Never use a torch or any open flame. Keep heating until full water pressure is back, then check every other faucet in the house.",
    ],
  },
  "r-cracked": {
    kind: "result",
    title: "Close the main before you thaw",
    body: [
      "Ice can hold a split pipe shut. When it melts, the water comes out. Close the main shut-off first, then open the faucet and thaw slowly.",
      "Once it thaws, turn the main back on a little at a time and watch the pipe. If it leaks, shut the main again and call a plumber.",
    ],
    links: [{ href: "/emergency-repairs/pipe-burst-first-10-minutes", label: "If it bursts: the first 10 minutes" }],
  },
  "r-wall": {
    kind: "result",
    title: "Warm the room, not the wall",
    body: [
      "Turn the heat up, open the cabinet doors under the sink, and keep the faucet open. A space heater can warm the room, kept well away from anything that can burn.",
      "Do not cut into the wall yourself. If water does not return within a few hours, call a plumber.",
    ],
    links: [{ href: "/costs/plumber-service-call", label: "What a plumber service call costs" }],
  },
  "r-spigot": {
    kind: "result",
    title: "Close the inside valve, then deal with the spigot",
    body: [
      "Remove any hose still attached. Close the shut-off valve inside the house that feeds the spigot, if it has one, and open the spigot outside so it can drain as it thaws.",
      "A spigot that froze with a hose on it often splits inside the wall. Watch the wall and ceiling below it when you turn the water back on.",
    ],
    links: [{ href: "/advice/how-to-keep-pipes-from-freezing", label: "Stop it happening again" }],
  },
};

export function FrozenPipesDecisionTree() {
  return <DecisionTree title="Frozen pipe: what to do first" tree={TREE} />;
}
