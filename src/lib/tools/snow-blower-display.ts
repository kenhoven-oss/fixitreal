import type { Cause, Power, RankedCause, SafetyId } from "../snow-blower/types.ts";

/**
 * Display rules for the snow blower troubleshooter. Nothing here changes which
 * checks are shown or their order; that lives in src/lib/snow-blower (frozen
 * until 1 Feb 2027).
 *
 * The results show one open check at a time. Safety text must never depend on
 * opening the right card, so warnings that apply to the whole job stay in one
 * box that is always visible, and warnings about one task (fuel, cords, shear
 * pins) sit above the steps of every check that needs them.
 */

const SERVICE: Record<Power, SafetyId> = {
  gas: "service-gas",
  battery: "service-battery",
  corded: "service-corded",
};

/** Always-visible blocks, in display order. */
const TOP_ORDER: SafetyId[] = ["co", "service-gas", "service-battery", "service-corded", "clog", "lithium"];

/** A check's safety blocks that apply to this machine: never another power type's power-down steps. */
export function safetyForCause(cause: Cause, power: Power): SafetyId[] {
  return cause.safety.filter((id) => !id.startsWith("service-") || id === SERVICE[power]);
}

/** Warnings shown in the one box above the checks. */
export function topSafety(ranked: RankedCause[], power: Power): SafetyId[] {
  const ids = new Set<SafetyId>(ranked.flatMap((r) => safetyForCause(r.cause, power)));
  if (power === "gas") ids.add("co");
  return TOP_ORDER.filter((id) => ids.has(id));
}

/** Warnings shown inside a check, above its steps. */
export function checkSafety(cause: Cause, power: Power): SafetyId[] {
  return safetyForCause(cause, power).filter((id) => !TOP_ORDER.includes(id));
}

/**
 * Which check is open. `picked` is the visitor's choice: an id, null when they
 * closed the open check, or undefined when they have not chosen. A pick that is
 * no longer in the list falls back to the first check.
 */
export function openCheck(ids: string[], picked: string | null | undefined): string | null {
  if (picked === null) return null;
  if (picked !== undefined && ids.includes(picked)) return picked;
  return ids[0] ?? null;
}

/** The next check after `id` that the visitor has not already ruled out, or null at the end. */
export function nextCheck(ids: string[], id: string, feedback: Record<string, "yes" | "no">): string | null {
  return ids.slice(ids.indexOf(id) + 1).find((x) => !feedback[x]) ?? null;
}
