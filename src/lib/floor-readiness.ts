/** Screening logic, not a structural inspection or manufacturer approval.
 * Source: Lifeproof rigid core plank and tile installation guide, May 1 2023,
 * linked from Home Depot model I4445101LP (Internet #323128823).
 * A passing reading is only accepted at the specified span or longer. A shorter straightedge can
 * prove a failure (the gap under a longer one covering the same spot cannot be smaller) but can
 * never prove a pass.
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
export type CheckLink = { href: string; label: string };
export type Check = { name: string; severity: Severity; detail: string; link?: CheckLink };
const LINKS = {
  moisture: { href: "/tools/best-moisture-meters-for-homeowners", label: "Moisture meters we recommend" },
  structure: { href: "/what-is-this/soft-spot-in-floor", label: "What a soft spot in the floor means" },
  measuring: { href: "#measuring-tools", label: "Tools for measuring flatness" },
  fixing: { href: "#high-and-low-areas", label: "What to do with high and low areas" },
} as const;
const ORDER: Record<Severity, number> = { stop: 0, prep: 1, unknown: 2, pass: 3 };
export type FloorResult = {
  verdict: "stop" | "prep" | "unknown" | "pass";
  checks: Check[];
};

/** Accepts decimals ("0.19", ".5") and tape-measure fractions ("3/16", "1 1/4", "1-1/4"). */
export function parseMeasure(value: string, allowZero = true): number | null {
  // Do not silently coerce empty, negative, nonsensical or scientific-notation input.
  const text = value.trim();
  let n: number;
  const fraction = /^(?:(\d+)[ -]+)?(\d+)\s*\/\s*(\d+)$/.exec(text);
  if (fraction) {
    const den = Number(fraction[3]);
    if (den === 0) return null;
    n = Number(fraction[1] ?? 0) + Number(fraction[2]) / den;
  } else if (/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) {
    n = Number(text);
  } else return null;
  return Number.isFinite(n) && (allowZero ? n >= 0 : n > 0) ? n : null;
}
const number = parseMeasure;
/** Trim float noise from parsed fractions for display (0.1875 stays, 0.30000000000000004 does not). */
function show(n: number): string {
  return String(Math.round(n * 10000) / 10000);
}

export function evaluateFloor(input: FloorInputs): FloorResult {
  const checks: Check[] = [];
  function put(name: string, severity: Severity, detail: string, link?: CheckLink) {
    checks.push(link && severity !== "pass" ? { name, severity, detail, link } : { name, severity, detail });
  }
  function positive(name: string, answer: Answer, fail: Severity, no: string, yes: string, unknown: string, link?: CheckLink) {
    if (answer === "yes") put(name, "pass", yes);
    else if (answer === "no") put(name, fail, no, link);
    else put(name, "unknown", unknown, link);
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
    "Check for soft spots, movement, rot, deflection and ongoing settlement before deciding on surface preparation.", LINKS.structure);
  positive("Moisture", input.moisture, "stop",
    "Resolve leaks or moisture, and retest using the method and limits in your exact flooring manual before installation.",
    "You report documented moisture results that meet the product's requirements and no active moisture issue.",
    "Test the substrate using the specified method. A surface that looks dry and waterproof planks are not substitutes for moisture testing.", LINKS.moisture);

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
    put("Surface flatness", "unknown", `Measure the worst gap or rocking deviation with a straightedge over the required ${flatSpan}-ft span. Enter the span in feet and the gap in inches, as a fraction (3/16) or a decimal (0.19).`, LINKS.measuring);
  } else if (gap > flatLimit && span <= flatSpan) {
    const shorter = span < flatSpan ? ` You measured with a ${show(span)}-ft straightedge; a gap that is already over the limit on a shorter straightedge is also over it on the ${flatSpan}-ft span.` : "";
    put("Surface flatness", "prep", `${show(gap)} in. exceeds the ${show(flatLimit)} in. limit over ${flatSpan} ft.${shorter} Mark the high and low areas, investigate the cause, and choose a substrate- and flooring-approved preparation method. Remeasure after correction.`, LINKS.fixing);
  } else if (span < flatSpan) {
    put("Surface flatness", "unknown", `${show(gap)} in. under a ${show(span)}-ft straightedge does not show a failure, but it cannot confirm a pass: this requirement is for ${flatSpan} ft, and a longer straightedge can reveal a larger gap. Recheck with a ${flatSpan}-ft straightedge before relying on it.`, LINKS.measuring);
  } else if (gap > flatLimit) {
    put("Surface flatness", "unknown", `${show(gap)} in. under a ${show(span)}-ft straightedge is over the ${show(flatLimit)} in. figure, but that limit applies to ${flatSpan} ft. Recheck with a ${flatSpan}-ft straightedge to know whether it fails.`, LINKS.measuring);
  } else {
    const longer = span > flatSpan ? ` (measured with a ${show(span)}-ft straightedge, which is at least as strict)` : "";
    put("Surface flatness", "pass", `${show(gap)} in. is within the ${show(flatLimit)} in. limit over ${flatSpan} ft${longer} for the measured area. Check the entire installation area and all required spans.`);
  }

  if (input.profile === "lifeproof") {
    const rise = number(input.slope);
    if (rise === null) put("Overall slope", "unknown", "Measure the largest elevation difference over a 6-ft horizontal run using a level reference; enter the difference in inches, as a fraction or a decimal.", LINKS.measuring);
    else if (rise > LIFE_PROOF.slope) put("Overall slope", "stop", `${show(rise)} in. over 6 ft exceeds this guide's 1-in. slope limit. Determine the cause with an appropriate qualified professional before preparing the floor.`);
    else put("Overall slope", "pass", `${show(rise)} in. over 6 ft is within this guide's 1-in. slope limit for the measured area. Slope is not the same as flatness.`);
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
  // Problems first: the visitor should not have to scroll past passes to find what to fix.
  const sorted = checks.map((check, index) => ({ check, index }))
    .sort((a, b) => ORDER[a.check.severity] - ORDER[b.check.severity] || a.index - b.index)
    .map((entry) => entry.check);
  return { verdict, checks: sorted };
}
