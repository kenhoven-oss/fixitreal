import { DecisionTree, type TreeNode } from "@/components/content/DecisionTree";

/**
 * Every claim here is also made, with its source, in the article body
 * (src/content/articles/advice/heat-pump-blowing-cold-air.mdx). Keep the two
 * in step: the tree is a shortcut through the article, not a second source of
 * advice.
 */
const TREE: Record<string, TreeNode> = {
  start: {
    kind: "question",
    prompt: "What are you noticing?",
    choices: [
      { label: "The air feels cool, but the house stays at the set temperature", next: "r-normal" },
      { label: "Cold for a few minutes, then warm again", next: "r-defrost" },
      { label: "Cold all the time, and the house is getting colder", next: "settings" },
      { label: "The outdoor unit is covered in thick ice", next: "r-ice" },
      { label: "No air comes out at all", next: "r-no-air" },
    ],
  },
  settings: {
    kind: "question",
    prompt: "Is the thermostat set to Heat, with the fan on Auto?",
    choices: [
      { label: "No. It was on Cool, or the fan was on On", next: "r-settings" },
      { label: "Yes, both are right", next: "outdoor" },
    ],
  },
  outdoor: {
    kind: "question",
    prompt: "Go outside. What is the outdoor unit doing?",
    help: "Look and listen from a safe distance. Do not open any panels.",
    choices: [
      { label: "Running: the fan spins and it hums", next: "filter" },
      { label: "Silent. Nothing is running.", next: "r-outdoor-off" },
      { label: "It is buried in snow or blocked by leaves", next: "r-blocked" },
    ],
  },
  filter: {
    kind: "question",
    prompt: "Pull out the indoor air filter and hold it up to a light. Can you see light through it?",
    choices: [
      { label: "No, it is clogged", next: "r-filter" },
      { label: "Yes, it is fairly clean", next: "r-pro" },
    ],
  },
  "r-normal": {
    kind: "result",
    title: "This is how a heat pump heats",
    body: [
      "A heat pump sends out air at roughly 90 to 110 °F, much cooler than a gas furnace. Against your hand, air in that range can feel cool even while it heats the house.",
      "If the house holds the temperature you set, the system is working. In very cold weather it may run almost all the time; Carrier says that is normal.",
    ],
  },
  "r-defrost": {
    kind: "result",
    title: "Normal: the heat pump is defrosting",
    body: [
      "In cold, damp weather the outdoor unit melts its own frost. During defrost you may hear a whoosh, see steam rising from the unit, and feel cooler air for a few minutes. Trane says its cycles usually last 3 to 5 minutes; Lennox gives 5 to 15.",
      "Call a technician if it keeps going into defrost, the cycles get longer, or ice keeps building up.",
    ],
  },
  "r-ice": {
    kind: "result",
    title: "Turn it off and call a technician",
    body: [
      "A thin layer of frost is normal. Solid ice that does not clear, or ice thicker than about 1/4 inch, is not. Carrier says to turn the system off and call a professional.",
      "Do not chip or scrape the ice, and do not remove equipment panels. If water from the roof is dripping onto the unit, fix that if you can do it safely.",
      "If your thermostat has Emergency Heat, you can use it to stay warm until the visit. It costs much more to run.",
    ],
    links: [{ href: "/costs/hvac-service-call-cost", label: "What an HVAC service call costs" }],
  },
  "r-no-air": {
    kind: "result",
    title: "Check power to the indoor unit",
    body: [
      "Check the breaker for the air handler and the switch beside it. Reset a tripped breaker once. If it trips again, stop and call a technician.",
      "Then check the thermostat has power and is set to Heat.",
    ],
    links: [{ href: "/advice/breaker-keeps-tripping", label: "Why a breaker keeps tripping" }],
  },
  "r-settings": {
    kind: "result",
    title: "Fix the settings and wait",
    body: [
      "Set the mode to Heat and the fan to Auto. On On, the fan blows air between heating cycles, and that air feels cold.",
      "Raise the setpoint at least 5 degrees above room temperature, as Lennox suggests, and give the system a few minutes to respond.",
    ],
  },
  "r-outdoor-off": {
    kind: "result",
    title: "The outdoor unit has no power or no call",
    body: [
      "Check the outdoor unit's breaker in the panel and the disconnect box on the wall beside the unit. Reset a tripped breaker once only.",
      "If the thermostat was recently replaced, it may be set up for a furnace instead of a heat pump. If power is on and it still will not start, call a technician.",
    ],
  },
  "r-blocked": {
    kind: "result",
    title: "Clear the outdoor unit",
    body: [
      "Turn the unit off at the thermostat and the outdoor disconnect first. Brush off snow and pull leaves away by hand, then keep about 2 feet clear on all sides, as Lennox advises.",
      "Do not chip ice off the coil. If ice stays after the next defrost, call a technician.",
    ],
  },
  "r-filter": {
    kind: "result",
    title: "Replace the filter",
    body: [
      "A clogged filter cuts airflow, and the heat pump cannot deliver its heat. Put in a new filter of the same size and check the air again after the system has run for a while.",
    ],
    links: [{ href: "/advice/how-often-to-change-air-filter", label: "How often to change an air filter" }],
  },
  "r-pro": {
    kind: "result",
    title: "Likely a repair: call a technician",
    body: [
      "With the settings, power, outdoor unit and filter all fine, the likely causes are low refrigerant from a leak, a stuck reversing valve, or a failed defrost control. All need a licensed technician.",
      "A hint for the technician: if it cooled normally last summer but will not heat now, mention it. Carrier and Trane both point to the reversing valve in that case.",
      "Until the visit, Emergency Heat on the thermostat can keep the house warm if you have backup heat. Expect higher bills while it runs.",
    ],
    links: [{ href: "/costs/hvac-service-call-cost", label: "What an HVAC service call costs" }],
  },
};

export function HeatPumpColdAirDecisionTree() {
  return <DecisionTree title="Heat pump blowing cold air: normal or a problem?" tree={TREE} />;
}
