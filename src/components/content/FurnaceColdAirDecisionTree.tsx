import { DecisionTree, type TreeNode } from "@/components/content/DecisionTree";

/**
 * Every claim here is also made, with its source, in the article body
 * (src/content/articles/advice/furnace-blowing-cold-air.mdx). Keep the two
 * in step: the tree is a shortcut through the article, not a second source
 * of advice. Gas smell and CO alarm come first on purpose.
 */
const TREE: Record<string, TreeNode> = {
  start: {
    kind: "question",
    prompt: "What is happening?",
    help: "Hold a hand at a supply register for a full heating cycle before you answer.",
    choices: [
      { label: "I smell gas, or a carbon monoxide alarm is sounding.", next: "r-emergency" },
      { label: "The fan never stops. The air is cool most of the time.", next: "fan" },
      { label: "Cool for the first minute of each cycle, then warm.", next: "r-normal" },
      { label: "Warm for a few minutes, then cold while the fan keeps running.", next: "airflow" },
      { label: "Never warm, even though the thermostat is calling for heat.", next: "fuel" },
      { label: "Lukewarm, not cold, and I have a heat pump.", next: "r-heatpump" },
    ],
  },
  fan: {
    kind: "question",
    prompt: "Look at the thermostat. What is the FAN switch set to?",
    choices: [
      { label: "ON", next: "r-fan-on" },
      { label: "AUTO, and the fan still runs all the time", next: "r-fan-stuck" },
    ],
  },
  airflow: {
    kind: "question",
    prompt: "Pull the furnace filter and walk the house. What do you find?",
    help: "Hold the filter up to a light. Check that registers are open and return grilles are not covered.",
    choices: [
      { label: "The filter is dirty, or registers and returns are closed or blocked", next: "r-filter" },
      { label: "Clean filter, everything open", next: "r-limit" },
    ],
  },
  fuel: {
    kind: "question",
    prompt: "What heats the air?",
    choices: [
      { label: "Natural gas", next: "gas" },
      { label: "Propane or oil", next: "r-tank" },
      { label: "Electricity (an electric furnace)", next: "r-electric" },
    ],
  },
  gas: {
    kind: "question",
    prompt: "Do your other gas appliances work, such as the stove or water heater?",
    choices: [
      { label: "No", next: "r-gas-supply" },
      { label: "Yes", next: "pvc" },
    ],
  },
  pvc: {
    kind: "question",
    prompt: "Does the furnace vent through white plastic pipes on an outside wall?",
    help: "That is a high-efficiency furnace. Older furnaces vent through a metal flue or chimney.",
    choices: [
      { label: "Yes, plastic pipes", next: "r-vent" },
      { label: "No, a metal flue or chimney", next: "r-ignition" },
    ],
  },
  "r-emergency": {
    kind: "result",
    title: "Leave the house first",
    body: [
      "If you smell gas, do not touch light switches or try to find the leak. Leave, then call your gas utility or 911 from outside.",
      "If a carbon monoxide alarm sounds, get everyone into fresh air and call 911. Do not go back in to troubleshoot the furnace.",
    ],
    links: [
      { href: "/emergency-repairs/gas-smell-in-house", label: "Gas smell in the house: what to do" },
      { href: "/emergency-repairs/carbon-monoxide-alarm-going-off", label: "Carbon monoxide alarm going off" },
    ],
  },
  "r-fan-on": {
    kind: "result",
    title: "The fan is set to ON",
    body: [
      "With the fan on ON, the blower runs all day. Between heating cycles it pushes unheated air through the ducts, which feels cold at the register.",
      "Switch the fan to AUTO. The blower will then run only while the furnace is heating. Carrier calls this the most common reason for the complaint.",
    ],
  },
  "r-fan-stuck": {
    kind: "result",
    title: "A control is holding the blower on",
    body: [
      "Check the thermostat is on HEAT and set above room temperature. If the blower still never stops on AUTO, the cause is electrical: the thermostat, the fan limit switch, the blower motor or the control board.",
      "A blower that runs nonstop can also mean the furnace is overheating and the limit switch is keeping the fan on to cool it. Check the filter, then call an HVAC technician.",
    ],
    links: [{ href: "/costs/hvac-service-call-cost", label: "What an HVAC service call costs" }],
  },
  "r-normal": {
    kind: "result",
    title: "That is normal",
    body: [
      "Many furnaces hold the blower back for about 30 to 60 seconds after the burners light, so the heat exchanger can warm up. The air already sitting in the ducts comes out first, and it is cool.",
      "If the air is still cold a few minutes into the cycle, come back and choose a different answer.",
    ],
  },
  "r-filter": {
    kind: "result",
    title: "The furnace is overheating and shutting its burners off",
    body: [
      "A clogged filter or closed vents choke the airflow. Heat builds up, a safety limit switch turns the burners off, and the fan keeps running to cool the furnace. That is the warm-then-cold pattern.",
      "Fit a new filter, open every register, and uncover the return grilles. Then switch the furnace off at its power switch for 30 seconds and back on. Give it two or three cycles.",
    ],
    links: [
      { href: "/advice/how-often-to-change-air-filter", label: "How often to change the furnace filter" },
      { href: "/advice/furnace-short-cycling", label: "Furnace short cycling: the full checklist" },
    ],
  },
  "r-limit": {
    kind: "result",
    title: "Flame sensing or a failing safety switch",
    body: [
      "With airflow ruled out, warm-then-cold usually means the burners are going out early. A dirty flame sensor makes the furnace shut the gas off within seconds of lighting. A worn limit switch can also trip when the furnace is not actually too hot.",
      "Note any blinking code on the furnace control board before you switch the power off. Then call an HVAC technician and tell them the code.",
    ],
    links: [
      { href: "/advice/furnace-not-igniting", label: "Furnace not igniting: flame sensor and ignition checks" },
      { href: "/costs/hvac-service-call-cost", label: "What an HVAC service call costs" },
    ],
  },
  "r-tank": {
    kind: "result",
    title: "Check the tank",
    body: [
      "Read the gauge on the propane or oil tank. An empty or nearly empty tank leaves the blower running with nothing to burn.",
      "If there is fuel and still no heat, the burner or its controls need a technician.",
    ],
  },
  "r-electric": {
    kind: "result",
    title: "The heating elements are not coming on",
    body: [
      "An electric furnace blows cold when the fan runs but the heating elements stay off. Check the breakers, both at the main panel and on the furnace itself. Reset a tripped breaker once. If it trips again, stop.",
      "Change a dirty filter too: electric furnaces also shut their elements off when they overheat. Beyond that, the elements and the sequencer that switches them carry high voltage. That is a job for a technician.",
    ],
    links: [{ href: "/advice/breaker-keeps-tripping", label: "Why a breaker keeps tripping" }],
  },
  "r-gas-supply": {
    kind: "result",
    title: "The gas supply is the problem",
    body: [
      "If no gas appliance works, call your gas utility. Do not try to diagnose the meter or the line yourself.",
      "If only the furnace is affected, check that the gas shut-off valve beside it is open. The handle should point along the pipe.",
    ],
  },
  "r-vent": {
    kind: "result",
    title: "Check the vent pipes and the condensate drain",
    body: [
      "Go outside and look at the two plastic pipes. Snow, ice, leaves or a nest in either one makes the furnace shut its burners off for safety. Clear the openings by hand and keep snow away from them.",
      "Then look for standing water around the furnace. A clogged or frozen condensate drain also stops the burners from lighting. Clearing it is usually a technician's job.",
      "A blocked exhaust is a carbon monoxide risk. Make sure your CO alarms work.",
    ],
    links: [
      { href: "/advice/furnace-not-igniting", label: "Furnace not igniting: all seven checks" },
      { href: "/tools/best-carbon-monoxide-detectors", label: "Carbon monoxide detectors" },
    ],
  },
  "r-ignition": {
    kind: "result",
    title: "The burners are not lighting, or not staying lit",
    body: [
      "With gas available and the fan running cold, the furnace is failing to light or to hold its flame. On an older furnace the pilot light may be out. On a newer one, the igniter or flame sensor is the usual cause.",
      "Note any blinking code on the control board, then follow the ignition checklist or call a technician.",
    ],
    links: [
      { href: "/advice/furnace-not-igniting", label: "Furnace not igniting: 7 things to check" },
      { href: "/emergency-repairs/no-heat-in-freezing-weather", label: "No heat in freezing weather: protect the house tonight" },
    ],
  },
  "r-heatpump": {
    kind: "result",
    title: "Probably normal for a heat pump",
    body: [
      "Heat pump air comes out at roughly 90 to 110 °F. That is cooler than your skin once it mixes with room air, so it can feel cool even while it heats the house. A gas furnace runs much hotter.",
      "In cold, damp weather the outdoor unit also defrosts itself for a few minutes at a time. You may feel cooler air and see steam outside. Both are expected.",
      "Call a technician if the house cannot hold its set temperature, or if the outdoor unit stays coated in ice.",
    ],
    links: [{ href: "/advice/heat-pump-blowing-cold-air", label: "Heat pump blowing cold air: what is normal" }],
  },
};

export function FurnaceColdAirDecisionTree() {
  return <DecisionTree title="Furnace blowing cold air: find the cause" tree={TREE} />;
}
