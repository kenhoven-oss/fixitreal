/**
 * Receptacle tester results, not a wiring diagnosis.
 * The pattern tables are independently transcribed from the two manufacturer
 * manuals linked below. Do not extrapolate these to other products/revisions.
 * The three characters represent the face's left, middle and right wiring
 * indicators, NOT the separate GFCI test indicator.
 */
export const MODELS = [
  {
    id: "klein-rt210",
    name: "Klein Tools RT210",
    manual: "https://data.kleintools.com/sites/all/product_assets/documents/instructions/klein/RT210-1330234ART-WEB.pdf",
    chart: { "000": "open-hot", "001": "open-neutral", "010": "open-ground", "011": "normal", "101": "hot-ground-reversed", "110": "hot-neutral-reversed" },
  },
  {
    id: "milwaukee-2223-20",
    name: "Milwaukee 2223-20",
    manual: "https://documents.milwaukeetool.com/58-22-1372.pdf",
    chart: { "000": "open-hot", "001": "open-neutral", "010": "open-ground", "011": "normal", "101": "hot-ground-reversed", "110": "hot-neutral-reversed" },
  },
] as const;

export type ModelId = (typeof MODELS)[number]["id"];
export type Pattern = "000" | "001" | "010" | "011" | "100" | "101" | "110" | "111";
export type Reading =
  | "normal"
  | "open-hot"
  | "open-ground"
  | "open-neutral"
  | "hot-ground-reversed"
  | "hot-neutral-reversed"
  | "gfci-failure"
  | "unknown";

type Result = {
  label: string;
  status: "limited" | "stop" | "uncertain";
  meaning: string;
  action: string;
  guide?: { href: string; label: string };
};

export const RESULTS: Record<Reading, Result> = {
  normal: {
    label: "Correct wiring indicated",
    status: "limited",
    meaning: "The tester did not indicate one of the common faults it is designed to detect. That is not proof of safe or code-compliant wiring.",
    action: "Do not treat the lights as an absence-of-voltage test or permission to open or work on the outlet. If you have symptoms, damage, or a home-inspection concern, have a qualified electrician investigate.",
  },
  "open-hot": {
    label: "Open hot / no lights",
    status: "stop",
    meaning: "The chart associates this reading with an interrupted hot connection. A circuit with no supply or another problem can also result in no lights. The pattern alone cannot establish the cause or prove the circuit is de-energized.",
    action: "Do not use or open the affected outlet. Have a qualified electrician investigate; do not use a dark tester as proof the wiring is safe to touch.",
    guide: { href: "/advice/open-hot-outlet", label: "Open hot outlet: further reading" },
  },
  "open-ground": {
    label: "Open ground",
    status: "stop",
    meaning: "The tester indicates that the equipment-ground connection may be missing or interrupted. It cannot establish the quality of a ground connection.",
    action: "Stop using the affected outlet until a qualified electrician evaluates it. Do not install an adapter, connect neutral to ground, or assume an appliance is protected.",
  },
  "open-neutral": {
    label: "Open neutral",
    status: "stop",
    meaning: "The tester indicates a possible interrupted neutral connection. A neutral fault may be upstream, and other conductors can still be energized.",
    action: "Stop using the affected outlet and arrange an inspection by a qualified electrician. Do not remove the cover or attempt to reconnect wires.",
  },
  "hot-ground-reversed": {
    label: "Hot / ground reversed indication",
    status: "stop",
    meaning: "The chart associates this pattern with a hot-to-ground reversal. Other faults can produce misleading indications, so the result does not establish the actual wiring configuration.",
    action: "Stop using the outlet and have a qualified electrician investigate promptly. Do not touch connected equipment or attempt a wire swap based on these lights.",
  },
  "hot-neutral-reversed": {
    label: "Hot / neutral reversed indication",
    status: "stop",
    meaning: "The chart associates the reading with reversed hot and neutral connections. This may leave parts energized unexpectedly; the exact fault needs professional confirmation.",
    action: "Stop using the outlet and have a qualified electrician diagnose it. Do not open the outlet or swap wires based only on the tester.",
    guide: { href: "/advice/hot-neutral-reversed-outlet", label: "Hot / neutral reversed: further reading" },
  },
  "gfci-failure": {
    label: "GFCI did not trip as expected",
    status: "stop",
    meaning: "A plug-in tester can report an apparent GFCI failure when an equipment ground is absent. It cannot establish by itself whether the GFCI protection works, particularly on older two-wire circuits.",
    action: "Do not rely on this outlet's GFCI protection. Follow the device manufacturer's safety guidance and arrange a qualified electrician's inspection; do not bypass the protection or keep repeating tests on a suspected fault.",
    guide: { href: "/advice/gfci-outlet-keeps-tripping", label: "GFCI problems: further reading" },
  },
  unknown: {
    label: "Result cannot be interpreted",
    status: "uncertain",
    meaning: "There is no verified match for this pattern, model, or reported result. More than one wiring defect can cause confusing lights.",
    action: "Do not guess from a different tester's chart or keep testing a suspect outlet. Check the legend in your exact model's manual; if anything is abnormal or unclear, keep the outlet out of use and consult a qualified electrician.",
  },
};

export const LABEL_READINGS: Reading[] = [
  "normal", "open-hot", "open-ground", "open-neutral", "hot-ground-reversed",
  "hot-neutral-reversed", "gfci-failure", "unknown",
];

export const PATTERNS: Pattern[] = ["000", "001", "010", "011", "100", "101", "110", "111"];

export function decodePattern(modelId: string, pattern: string): Reading {
  const model = MODELS.find((m) => m.id === modelId);
  if (!model || !Object.hasOwn(model.chart, pattern)) return "unknown";
  return model.chart[pattern as keyof typeof model.chart];
}

export function patternDescription(pattern: string): string {
  return ["Left", "Middle", "Right"]
    .map((name, index) => name + " " + (pattern[index] === "1" ? "on" : "off"))
    .join(", ");
}
