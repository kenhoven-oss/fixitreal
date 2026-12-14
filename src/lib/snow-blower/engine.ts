import { getMachine } from "./compat.ts";
import { CAUSES } from "./causes.ts";
import { SYMPTOMS, UNSURE, getSymptom } from "./symptoms.ts";
import type {
  Answers,
  Cause,
  CauseRef,
  MachineType,
  Option,
  Power,
  Question,
  RankedCause,
  Step,
  Symptom,
} from "./types.ts";

/**
 * The deterministic ranking engine. Pure functions only: the same inputs
 * always give the same ordered output, which is what lets the tests walk
 * every path.
 */

export function symptomsFor(machine: MachineType): Symptom[] {
  const { power } = getMachine(machine);
  return SYMPTOMS.filter((s) => s.power.includes(power));
}

/** Questions for a symptom with options not valid for this machine's stage removed. */
export function questionsFor(symptom: Symptom, machine: MachineType): Question[] {
  const { stage } = getMachine(machine);
  return symptom.questions.map((q) => ({
    ...q,
    options: q.options.filter((o: Option) => !o.stages || o.stages.includes(stage)),
  }));
}

/** The redirect an answer triggers, if any. First match wins. */
export function redirectFor(symptom: Symptom, answers: Answers) {
  for (const r of symptom.redirects ?? []) {
    if (answers[r.question] === r.option) return r;
  }
  return null;
}

function causeApplies(cause: Cause, machine: MachineType): boolean {
  const { power, stage } = getMachine(machine);
  if (!cause.power.includes(power)) return false;
  if (cause.stage && !cause.stage.includes(stage)) return false;
  return true;
}

function isUnanswered(value: string | undefined): boolean {
  return value === undefined || value === "" || value === UNSURE;
}

function passesRequires(ref: CauseRef, answers: Answers): boolean {
  if (!ref.requires) return true;
  for (const [qid, allowed] of Object.entries(ref.requires)) {
    const a = answers[qid];
    if (isUnanswered(a)) continue; // "not sure" never removes a cause
    if (!allowed.includes(a)) return false;
  }
  return true;
}

function matchCount(ref: CauseRef, answers: Answers): number {
  if (!ref.prefers) return 0;
  let n = 0;
  for (const [qid, wanted] of Object.entries(ref.prefers)) {
    const a = answers[qid];
    if (!isUnanswered(a) && wanted.includes(a)) n += 1;
  }
  return n;
}

/**
 * Rank the causes for a symptom on a machine.
 *   1. keep causes that apply to the machine's power and stage;
 *   2. drop causes an answer rules out (never because of "not sure");
 *   3. sort by how many answers point at the cause, then by editorial rank.
 */
export function rankCauses(symptomId: string, machine: MachineType, answers: Answers): RankedCause[] {
  const symptom = getSymptom(symptomId);
  if (!symptom) throw new Error(`Unknown symptom: ${symptomId}`);
  const byId = new Map(CAUSES.map((c) => [c.id, c]));

  const rows = symptom.causes
    .map((ref) => ({ ref, cause: byId.get(ref.causeId) }))
    .filter((r): r is { ref: CauseRef; cause: Cause } => Boolean(r.cause))
    .filter((r) => causeApplies(r.cause, machine))
    .filter((r) => passesRequires(r.ref, answers))
    .map((r) => ({ ...r, matches: matchCount(r.ref, answers) }));

  rows.sort((a, b) => b.matches - a.matches || a.ref.baseRank - b.ref.baseRank);

  return rows.map((r, i) => ({
    cause: r.cause,
    position: i + 1,
    matchedObservation: r.matches > 0,
  }));
}

/** Steps of a cause that apply to this power. */
export function stepsFor(cause: Cause, power: Power): Step[] {
  return cause.steps.filter((s) => !s.power || s.power.includes(power));
}

/** Every combination of answers for a symptom, including "unanswered". Used by tests. */
export function enumerateAnswers(questions: Question[]): Answers[] {
  let combos: Answers[] = [{}];
  for (const q of questions) {
    const next: Answers[] = [];
    for (const base of combos) {
      next.push({ ...base }); // unanswered
      for (const o of q.options) next.push({ ...base, [q.id]: o.id });
    }
    combos = next;
  }
  return combos;
}
