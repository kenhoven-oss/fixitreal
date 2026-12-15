/**
 * Outdoor power analytics: what counts as a tool start and a genuine completion.
 *
 * EVENTS (Vercel Web Analytics custom events)
 *   tool_start         The visitor picked a symptom (or an embedded tool opened with a symptom
 *                      already chosen and the visitor picked a machine). Once per symptom per
 *                      page view. Picking only a machine, or only opening the page, is not a start.
 *   tool_complete      A genuine completion. See isGenuineCompletion() below. Once per symptom per page view.
 *   parts_block_view   A parts-search block was at least half visible for one second. Once per
 *                      block per page view. This is the denominator for affiliate click-through
 *                      rate: affiliate_click (placement "parts-search") / parts_block_view.
 *
 * Existing events stay as they are: snowblower_symptom, snowblower_feedback, affiliate_click.
 * snowblower_feedback with outcome "yes" means a check helped. It is NOT the completion event.
 *
 * GENUINE COMPLETION
 * A completion means the visitor was shown a result they could act on and the result was
 * actually on screen. It requires all of:
 *   1. A symptom was chosen (a start happened).
 *   2. At least one check was shown (the result list was not empty).
 *   3. The result section was at least half visible for one continuous second (a section taller
 *      than the screen counts when it fills half the viewport height; see isHalfVisible()).
 * It does not require that the visitor answered the optional questions, clicked anything, or
 * fixed the machine. It does not count: opening the page, choosing a machine only, a result
 * that rendered below the fold and was never scrolled to, or a redirect notice that moved the
 * visitor to another symptom before a result was shown (the redirect is a start for the new symptom).
 *
 * A recommendation to seek professional service IS a genuine completion. For a dealer job, or a
 * safety problem, the right answer is "stop and get it serviced", and the tool did its job.
 * The `outcome` property keeps these apart from self-repair results:
 *   self-fix      the first check is one the visitor can reasonably do (easy or with care)
 *   professional  the first check is a dealer job
 *   mixed         the first check is DIY but a later check is a dealer job
 *
 * No personal data: events carry tool name, category, machine type, symptom id, outcome and counts only.
 * Never free text or model numbers.
 */

export const OUTDOOR_POWER_CATEGORY = "outdoor-power";

export type Who = "diy" | "diy-with-care" | "pro";
export type Outcome = "self-fix" | "professional" | "mixed";

export type ShownCheck = { who: Who };

/** Classify what the visitor was told to do. Empty input returns null: nothing was shown. */
export function classifyOutcome(checks: ShownCheck[]): Outcome | null {
  if (checks.length === 0) return null;
  if (checks[0].who === "pro") return "professional";
  return checks.some((c) => c.who === "pro") ? "mixed" : "self-fix";
}

export type CompletionInput = {
  symptomChosen: boolean;
  checks: ShownCheck[];
  /** Milliseconds the result section was continuously at least half visible. */
  visibleMs: number;
};

export const MIN_VISIBLE_MS = 1000;

/**
 * "At least half visible". A block taller than the screen can never be half inside it, so it also
 * counts when it fills at least half the viewport height.
 */
export function isHalfVisible(a: { isIntersecting: boolean; ratio: number; visibleHeight: number; viewportHeight: number }): boolean {
  if (!a.isIntersecting) return false;
  return a.ratio >= 0.5 || (a.viewportHeight > 0 && a.visibleHeight >= a.viewportHeight / 2);
}

export function isGenuineCompletion(i: CompletionInput): boolean {
  return i.symptomChosen && i.checks.length > 0 && i.visibleMs >= MIN_VISIBLE_MS;
}

/** Once-per-key gate, so re-renders and repeated answers never double count. */
export function createOnceGate() {
  const seen = new Set<string>();
  return (key: string): boolean => {
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  };
}

type Props = Record<string, string | number | boolean>;

export function startProps(a: { tool: string; machine: string; symptom: string; placement: string }): Props {
  return { category: OUTDOOR_POWER_CATEGORY, tool: a.tool, machine: a.machine, symptom: a.symptom, placement: a.placement };
}

export function completeProps(a: {
  tool: string;
  machine: string;
  symptom: string;
  placement: string;
  outcome: Outcome;
  checksShown: number;
  questionsAnswered: number;
}): Props {
  return {
    category: OUTDOOR_POWER_CATEGORY,
    tool: a.tool,
    machine: a.machine,
    symptom: a.symptom,
    placement: a.placement,
    outcome: a.outcome,
    checks_shown: a.checksShown,
    questions_answered: a.questionsAnswered,
  };
}

export function partsViewProps(a: { group: string; page: string }): Props {
  return { category: OUTDOOR_POWER_CATEGORY, group: a.group, page: a.page };
}
