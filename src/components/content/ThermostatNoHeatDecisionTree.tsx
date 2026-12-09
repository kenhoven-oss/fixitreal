import { DecisionTree, type TreeNode } from "@/components/content/DecisionTree";

/**
 * Every claim here is also made, with its source, in the article body
 * (src/content/articles/advice/thermostat-not-turning-on-heat.mdx). Keep the
 * two in step: the tree is a shortcut through the article, not a second
 * source of advice.
 */
const TREE: Record<string, TreeNode> = {
  start: {
    kind: "question",
    prompt: "What does the thermostat screen show?",
    choices: [
      { label: "Nothing. The screen is blank.", next: "blank" },
      { label: "It is set to Heat but does not say it is heating.", next: "r-settings" },
      { label: "It says Waiting, Delayed, or shows a countdown.", next: "r-delay" },
      { label: "It says Heat On or Heating, or shows a flame, but no heat comes.", next: "furnace" },
      { label: "Air blows from the vents, but it is cold.", next: "r-cold-air" },
    ],
  },
  blank: {
    kind: "question",
    prompt: "Does your thermostat use batteries?",
    help: "Battery thermostats usually have a compartment on the front or on the back of the faceplate.",
    choices: [
      { label: "Yes", next: "r-batteries" },
      { label: "No, it is wired only, or I am not sure", next: "r-no-power" },
    ],
  },
  furnace: {
    kind: "question",
    prompt: "Go to the furnace. What do you see?",
    help: "Look through the small window on the furnace door for a status light.",
    choices: [
      { label: "Nothing at all. No lights, no sound.", next: "r-furnace-power" },
      { label: "A light is blinking in a pattern", next: "r-code" },
      { label: "It starts, then stops before warm air comes", next: "r-ignition" },
      { label: "The thermostat was just installed or replaced", next: "r-install" },
    ],
  },
  "r-settings": {
    kind: "result",
    title: "Fix the settings first",
    body: [
      "Set the mode to Heat and the temperature at least 2 degrees above what the screen shows the room is. Honeywell suggests 2 degrees so the thermostat clearly calls for heat.",
      "Check that a schedule or hold has not changed the setpoint. Carrier notes that schedules can shift after daylight saving time or a power outage.",
    ],
  },
  "r-delay": {
    kind: "result",
    title: "Usually a normal protective delay",
    body: [
      "Many thermostats wait a few minutes before starting the equipment, especially after a power cut or a recent setting change. Honeywell says its short-cycle delay should last 5 minutes at most.",
      "If it waits longer, look for an alert message on the thermostat. An alert can lock the equipment out until the problem is fixed.",
    ],
  },
  "r-batteries": {
    kind: "result",
    title: "Replace the batteries",
    body: [
      "Put in fresh batteries of the type the thermostat calls for, usually AA or AAA alkaline. Then confirm the mode and setpoint.",
      "If the screen stays blank with new batteries, check the furnace breaker, power switch and door. Some battery thermostats also draw power from the furnace.",
    ],
  },
  "r-no-power": {
    kind: "result",
    title: "The thermostat has lost power",
    body: [
      "A wired thermostat gets its power from the furnace. Check the furnace breaker, the switch near the furnace that looks like a light switch, and that the furnace door is fully closed.",
      "If all three are fine and the screen stays blank, the cause is usually a blown fuse on the furnace control board or a wiring fault. That is a technician's job.",
    ],
    links: [{ href: "/costs/hvac-service-call-cost", label: "What an HVAC service call costs" }],
  },
  "r-furnace-power": {
    kind: "result",
    title: "The furnace has no power",
    body: [
      "Check the furnace breaker at the panel, the furnace power switch and the furnace door. Honeywell lists all three, and a door that is not fully closed keeps many furnaces from starting.",
      "Reset a tripped breaker once. If it trips again, stop and call a technician.",
    ],
    links: [{ href: "/advice/breaker-keeps-tripping", label: "Why a breaker keeps tripping" }],
  },
  "r-code": {
    kind: "result",
    title: "Write down the code",
    body: [
      "The furnace is telling you what is wrong. Count the flashes and match them to the chart inside the furnace door or in the owner's manual.",
      "Some codes point to a dirty filter or a blocked vent pipe you can fix. Others need a technician. Write the code down before you switch the power off, because that can clear it.",
    ],
    links: [{ href: "/advice/furnace-blowing-cold-air", label: "Furnace checks: filter, vents and error codes" }],
  },
  "r-ignition": {
    kind: "result",
    title: "The thermostat is working; the furnace is not lighting",
    body: [
      "If the furnace starts when the thermostat calls, the thermostat has done its job. The problem is ignition, the flame sensor, the gas supply or a safety switch.",
    ],
    links: [
      { href: "/advice/furnace-not-igniting", label: "Furnace not igniting: 7 things to check" },
      { href: "/advice/furnace-short-cycling", label: "Furnace short cycling" },
    ],
  },
  "r-install": {
    kind: "result",
    title: "Check the wiring and system type",
    body: [
      "A new thermostat that never heated is usually wired or set up wrong. Make sure the system type in the settings matches your equipment: gas furnace, heat pump or electric.",
      "Turn the power off at the breaker before touching any wire. Honeywell warns that wrong wiring or setup can damage the system. If you are unsure, have a technician finish the install.",
    ],
  },
  "r-cold-air": {
    kind: "result",
    title: "The thermostat is calling; check the fan setting and furnace",
    body: [
      "Air moving means the thermostat and blower are working. Check that the fan is set to AUTO, not ON. Then work through the furnace checks.",
    ],
    links: [{ href: "/advice/furnace-blowing-cold-air", label: "Furnace blowing cold air: 9 causes" }],
  },
};

export function ThermostatNoHeatDecisionTree() {
  return <DecisionTree title="Thermostat not turning on the heat: find the cause" tree={TREE} />;
}
