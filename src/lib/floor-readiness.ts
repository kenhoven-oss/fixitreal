/** Screening logic, not a structural inspection or manufacturer approval.
 * Source: Lifeproof rigid core plank and tile installation guide, May 1 2023,
 * linked from Home Depot model I4445101LP (Internet #323128823).
 * Limits are checked at the specified span, never extrapolated.
 */
export const LIFE_PROOF = { span: 10, flatness: 0.25, slopeSpan: 6, slope: 1 } as const;
export const MANUAL_URL = "https://images.thdstatic.com/catalog/pdfImages/03/03bef77a-ee6a-4ee0-ba59-6d81f15b1dde.pdf";
export type Answer = "" | "yes" | "no";
export type FloorInputs = {
  profile: "" | "lifeproof" | "custom";
  substrate: "" | "wood" | "concrete" | "existing" | "carpet-floating" | "other";
  approved: Answer;
  structure: Answer;
  moisture: Answer;
  suspect: Answer;
  abrupt: Answer;
  clean: Answer;
  installation: Answer;
  flatSpan: string;
  flatLimit: string;
  measuredSpan: string;
  gap: string;
  slope: string;
  otherSlope: Answer;
};
export const EMPTY_INPUT: FloorInputs = {
  profile: "", substrate: "", approved: "", structure: "", moisture: "", suspect: "",
  abrupt: "", clean: "", installation: "", flatSpan: "", flatLimit: "", measuredSpan: "",
  gap: "", slope: "", otherSlope: "",
};
type Severity = "stop" | "prep" | "unknown" | "pass";
export type Check = { name: string; severity: Severity; detail: string };
export type FloorResult = {
  verdict: "stop" | "prep" | "unknown" | "pass";
  checks: Check[];
};

function number(value: string, allowZero = true): number | null {
  // Do not silently coerce empty, negative, nonsensical or scientific-notation input.
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value.trim())) return null;
  const n = Number(value);
  return Number.isFinite(n) && (allowZero ? n >= 0 : n > 0) ? n : null;
}

export function evaluateFloor(input: FloorInputs): FloorResult {
  const checks: Check[] = [];
  function put(name: string, severity: Severity, detail: string) {
    checks.push({ name, severity, detail });
  }
  function positive(name: string, answer: Answer, fail: Severity, no: string, yes: string, unknown: string) {
    if (answer === "yes") put(name, "pass", yes);
    else if (answer === "no") put(name, fail, no);
    else put(name, "unknown", unknown);
  }

  // All hazards must be resolved before any preparation or purchase decision.
  if (input.suspect === "yes") {
    put("Existing materials", "stop", "Do not disturb suspected asbestos-containing flooring, backing or adhesive. Consult a trained, accredited asbestos professional before cutting, sanding, scraping or removal.");
  } else if (input.suspect === "no") {
    put("Existing materials", "pass", "No suspected hazardous flooring material reported.");
  } else {
    put("Existing materials", "unknown", "Confirm whether existing flooring or adhesive could contain asbestos before disturbing it. Appearance alone is not a test.");
  }
  positive("Structural condition", input.structure, "stop",
    "Stop: soft spots, movement, rot, deflection, or ongoing settlement need evaluation by an appropriate qualified professional. Patch or new flooring will not correct a structural problem.",
    "You report the substrate is sound and stable.",
    "Check for soft spots, movement, rot, deflection and ongoing settlement before deciding on surface preparation.");
  positive("Moisture", input.moisture, "stop",
    "Resolve leaks or moisture, and retest using the method and limits in your exact flooring manual before installation.",
    "You report documented moisture results that meet the product's requirements and no active moisture issue.",
    "Test the substrate using the specified method. A surface that looks dry and waterproof planks are not substitutes for moisture testing.");

  if (input.substrate === "carpet-floating") {
    put("Substrate compatibility", "stop", "Do not install over carpet, carpet pad, cushioned vinyl or an existing floating floor. Confirm safe removal requirements and evaluate the exposed substrate.");
  } else if (!input.substrate || !input.profile) {
    put("Substrate compatibility", "unknown", "Identify the material and exact product installation instructions.");
  } else {
    positive("Substrate compatibility", input.approved, "stop",
      "The selected substrate or assembly is not approved by your flooring manual. Obtain a compatible system before proceeding.",
      "You report that the substrate and assembly are allowed by the exact flooring manual.",
      "Check the material, installation assembly, and substrate-specific requirements in the exact manual.");
  }

  const flatSpan = input.profile === "lifeproof" ? LIFE_PROOF.span : input.profile === "custom" ? number(input.flatSpan, false) : null;
  const flatLimit = input.profile === "lifeproof" ? LIFE_PROOF.flatness : input.profile === "custom" ? number(input.flatLimit) : null;
  const span = number(input.measuredSpan, false);
  const gap = number(input.gap);
  if (flatSpan === null || flatLimit === null) {
    put("Surface flatness", "unknown", "Enter the manufacturer's actual permitted deviation and measurement span. Do not assume a universal tolerance.");
  } else if (span === null || gap === null) {
    put("Surface flatness", "unknown", `Measure the worst gap or rocking deviation with a straightedge over the required ${flatSpan}-ft span; enter both numbers in decimal units.`);
  } else if (span !== flatSpan) {
    put("Surface flatness", "unknown", `Your measured span is ${span} ft; this requirement is for ${flatSpan} ft. Recheck at the required span. A shorter measurement cannot be scaled to certify a longer span.`);
  } else if (gap > flatLimit) {
    put("Surface flatness", "prep", `${gap} in. exceeds the ${flatLimit} in. limit over ${flatSpan} ft. Mark the high and low areas, investigate the cause, and choose a substrate- and flooring-approved preparation method. Remeasure after correction.`);
  } else {
    put("Surface flatness", "pass", `${gap} in. is within the entered ${flatLimit} in. limit over ${flatSpan} ft for the measured area. Check the entire installation area and all required spans.`);
  }

  if (input.profile === "lifeproof") {
    const rise = number(input.slope);
    if (rise === null) put("Overall slope", "unknown", "Measure the largest elevation difference over a 6-ft horizontal run using a level reference; enter the difference in inches.");
    else if (rise > LIFE_PROOF.slope) put("Overall slope", "stop", `${rise} in. over 6 ft exceeds this guide's 1-in. slope limit. Determine the cause with an appropriate qualified professional before preparing the floor.`);
    else put("Overall slope", "pass", `${rise} in. over 6 ft is within this guide's 1-in. slope limit for the measured area. Slope is not the same as flatness.`);
  } else if (input.profile === "custom") {
    positive("Overall slope", input.otherSlope, "stop",
      "The slope or other required measurement does not meet the exact product manual. Investigate the cause before installation.",
      "You report meeting any separate slope requirements from your manual.",
      "Check the exact manual for any separate slope limits; do not assume flatness is the only requirement.");
  } else put("Overall slope", "unknown", "Identify your flooring manual first.");

  if (input.abrupt === "yes") put("Abrupt height changes", "prep", "Do not bridge a hump, edge or sudden step with click-lock planks. Check both sides of the transition and use a manufacturer-approved preparation or transition detail.");
  else if (input.abrupt === "no") put("Abrupt height changes", "pass", "No abrupt height differences reported in the installation area.");
  else put("Abrupt height changes", "unknown", "Check seams, old flooring edges and doorways for steps and rocking.");
  positive("Clean and secure surface", input.clean, "prep",
    "Resolve loose or unsuitable material, debris and protrusions using a safe, approved method before flooring goes down.",
    "You report a clean, firmly attached surface free of protrusions.",
    "Check for debris, protruding fasteners, loose material and unsupported areas.");
  positive("Other installation requirements", input.installation, "prep",
    "Resolve the remaining product-specific requirements (underlayment, transitions, expansion, substrate tests and any other required flatness spans).",
    "You report the remaining requirements in the exact manual have been checked.",
    "Confirm all remaining manual requirements, including any additional test spans, underlayment, transitions, expansion, substrate tests and site conditions.");

  const verdict = (["stop", "prep", "unknown", "pass"] as const).find((level) =>
    checks.some((check) => check.severity === level)) ?? "unknown";
  return { verdict, checks };
}
