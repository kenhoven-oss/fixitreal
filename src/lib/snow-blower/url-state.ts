import { isMachineType, getBrand } from "./compat.ts";
import { getSymptom } from "./symptoms.ts";
import type { Answers, MachineType } from "./types.ts";

/**
 * Bookmarkable state. The state lives in the URL hash, which browsers never
 * send to the server, so what a visitor chose stays on their device. The
 * model number is deliberately NOT part of it.
 *
 *   #m=gas-two&b=toro&s=wont-start-gas&q-sound=cranks&q-fuel=old
 */
export type ToolState = {
  machine?: MachineType;
  brand?: string;
  symptom?: string;
  answers: Answers;
};

export function encodeState(state: ToolState): string {
  const p = new URLSearchParams();
  if (state.machine) p.set("m", state.machine);
  if (state.brand) p.set("b", state.brand);
  if (state.symptom) p.set("s", state.symptom);
  for (const [k, v] of Object.entries(state.answers)) if (v) p.set(k, v);
  return p.toString();
}

export function decodeState(hash: string): ToolState {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const p = new URLSearchParams(raw);
  const out: ToolState = { answers: {} };
  const m = p.get("m");
  if (m && isMachineType(m)) out.machine = m;
  const b = p.get("b");
  if (b && getBrand(b)) out.brand = b;
  const s = p.get("s");
  const symptom = s ? getSymptom(s) : undefined;
  if (symptom) {
    out.symptom = symptom.id;
    const valid = new Map(symptom.questions.map((q) => [q.id, new Set(q.options.map((o) => o.id))]));
    for (const [k, v] of p.entries()) {
      if (valid.get(k)?.has(v)) out.answers[k] = v;
    }
  }
  return out;
}
