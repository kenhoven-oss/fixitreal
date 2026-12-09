import { DecisionTree, type TreeNode } from "@/components/content/DecisionTree";

/**
 * Every claim here is also made, with its source, in the article body
 * (src/content/articles/advice/bathroom-exhaust-fan-dripping-water.mdx). Keep
 * the two in step: the tree is a shortcut through the article, not a second
 * source of advice.
 */
const TREE: Record<string, TreeNode> = {
  start: {
    kind: "question",
    prompt: "When does the fan drip?",
    choices: [
      { label: "After showers, mostly in cold weather", next: "attic" },
      { label: "Only when it rains, or when snow on the roof is melting", next: "r-rain" },
      { label: "All the time, even when nobody has showered", next: "r-plumbing" },
    ],
  },
  attic: {
    kind: "question",
    prompt: "Look at the fan duct in the attic. What do you find?",
    help: "Only go into the attic if you can do it safely. Step on joists, not on the ceiling between them.",
    choices: [
      { label: "It ends in the attic, or it has come loose from the fan or roof cap", next: "r-attic" },
      { label: "It goes outside, but the duct has no insulation, or it sags", next: "r-insulate" },
      { label: "It goes outside, is insulated and runs fairly straight", next: "r-runtime" },
      { label: "I can't get to it, or there is no attic above the bathroom", next: "r-no-access" },
    ],
  },
  "r-rain": {
    kind: "result",
    title: "Likely a leak at the roof or wall vent",
    body: [
      "Water that only comes with rain or a thaw is usually getting in at the vent cap outside: failed flashing, a cracked cap, or a damper that no longer closes. NuTone's owner's manual names a bad seal at the wall or roof vent as the other main cause of dripping.",
      "A roof cap is a job for a roofer. Have it checked before the water stains the ceiling and soaks the insulation.",
    ],
    links: [
      { href: "/advice/ceiling-water-stain", label: "Ceiling water stain: what it means" },
      { href: "/costs/bathroom-exhaust-fan-vent-repair", label: "Bath fan vent repair cost" },
    ],
  },
  "r-plumbing": {
    kind: "result",
    title: "Look for a plumbing leak above",
    body: [
      "Dripping with no shower and no rain points away from the fan. If a bathroom, toilet or pipe sits above, water may be running along the ceiling and coming out at the fan opening, the lowest gap it finds.",
      "Turn the fan off at the breaker if water is near the fan's wiring, and find the source.",
    ],
    links: [{ href: "/advice/ceiling-water-stain", label: "Ceiling water stain: find the source" }],
  },
  "r-attic": {
    kind: "result",
    title: "The duct must run outside",
    body: [
      "A fan that blows into the attic, or a duct that has fallen off, puts warm, wet air into a cold space. It condenses and drips back down. The DOE's Building America Solution Center says to vent outdoors, not into an attic, crawlspace or the space between floors.",
      "Reconnect a loose duct with clamps and foil tape. A duct that was never run outside needs a proper roof or wall cap.",
    ],
    links: [
      { href: "/costs/bathroom-exhaust-fan-vent-repair", label: "What re-routing the vent costs" },
      { href: "/home-inspection-repairs/bathroom-exhaust-fan-vent-under-porch", label: "Fan venting into a soffit or porch ceiling" },
    ],
  },
  "r-insulate": {
    kind: "result",
    title: "Insulate the duct and remove the sags",
    body: [
      "Shower air condenses on cold duct walls in the attic and runs back to the fan. Replace bare duct with insulated duct; DOE's weatherization guides call for R-8 where it runs through unconditioned space.",
      "Pull the duct straight and support it so water cannot pool in dips. Where you can, slope it slightly down toward the outside so any condensation drains out, not back into the fan.",
    ],
    links: [{ href: "/costs/bathroom-exhaust-fan-vent-repair", label: "What the duct work costs" }],
  },
  "r-runtime": {
    kind: "result",
    title: "Run the fan longer, then check the outside cap",
    body: [
      "Turn the fan on before the shower and leave it running well after. Broan-NuTone says running it before, during and after showering helps. The DOE's Building America Solution Center suggests a timer switch and an hour after a shower.",
      "Then check the vent cap outside. A blocked cap or a damper stuck open lets cold air back down the duct, which chills it.",
    ],
  },
  "r-no-access": {
    kind: "result",
    title: "Try longer run time first, then have the duct checked",
    body: [
      "Run the fan before, during and well after showers for a week. If the dripping stops, a timer switch is the cheap, permanent fix.",
      "If it keeps dripping, have a handyman or HVAC contractor check where the duct goes and whether it is insulated. That needs access through the ceiling or the roof.",
    ],
    links: [{ href: "/costs/bathroom-exhaust-fan-vent-repair", label: "Bath fan vent repair cost" }],
  },
};

export function BathFanDripDecisionTree() {
  return <DecisionTree title="Bathroom fan dripping: find the cause" tree={TREE} />;
}
