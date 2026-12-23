"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { EMPTY_INPUT, LIFE_PROOF, MANUAL_URL, evaluateFloor, type FloorInputs, type Answer } from "@/lib/floor-readiness";

const labels = {
  stop: "Stop before installing",
  prep: "Preparation required",
  unknown: "More checks needed",
  pass: "Reported checks within requirements",
};
const tones = {
  stop: "border-red-300 bg-red-50 text-red-950",
  prep: "border-amber-300 bg-amber-50 text-amber-950",
  unknown: "border-ink-300 bg-ink-50 text-navy-900",
  pass: "border-emerald-300 bg-emerald-50 text-emerald-950",
};
const inputClass = "mt-1 block w-full rounded-lg border border-ink-300 bg-white px-3 py-2.5 text-base min-h-11 text-navy-900 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-700/30";
const fieldClass = "block text-sm font-semibold text-navy-900";

const TOOL = "floor-readiness-checker";
const INCH_PICKS = ["1/16", "1/8", "3/16", "1/4", "3/8", "1/2", "3/4", "1"];

function YesNo({ label, value, onChange, help, yes = "Yes", no = "No" }: { label: string; value: Answer; onChange: (v: Answer) => void; help?: string; yes?: string; no?: string }) {
  return (
    <label className={fieldClass}>
      {label}
      {help && <span className="mt-1 block font-normal text-ink-600">{help}</span>}
      <select className={inputClass} value={value} onChange={(e) => onChange(e.target.value as Answer)}>
        <option value="">Not checked / unsure</option>
        <option value="yes">{yes}</option>
        <option value="no">{no}</option>
      </select>
    </label>
  );
}
function Measure({ label, value, onChange, placeholder, picks }: { label: string; value: string; onChange: (v: string) => void; placeholder: string; picks?: string[] }) {
  return (
    <div>
      <label className={fieldClass}>
        {label}
        <input className={inputClass} inputMode="decimal" type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} maxLength={12} />
      </label>
      {picks && (
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={`Quick values for ${label}`}>
          {picks.map((pick) => (
            <button key={pick} type="button" onClick={() => onChange(pick)} aria-pressed={value === pick}
              className={`min-h-11 min-w-11 rounded-lg border px-3 text-sm font-semibold ${value === pick ? "border-navy-900 bg-navy-900 text-white" : "border-ink-300 bg-white text-navy-900 hover:bg-ink-50"}`}>
              {pick}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function FloorReadinessChecker() {
  const [input, setInput] = useState<FloorInputs>({ ...EMPTY_INPUT });
  const [showResult, setShowResult] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<FloorInputs | null>(null);
  const result = evaluateFloor(input);
  const changed = lastSubmitted !== null && JSON.stringify(lastSubmitted) !== JSON.stringify(input);
  const started = useRef(false);
  const completed = useRef(false);
  /** Standard tool events (see lib/analytics/tool-events.ts): once per page view, no measurements sent. */
  function markStart() {
    if (started.current) return;
    started.current = true;
    try { track("tool_start", { category: "flooring", tool: TOOL, placement: "tool-page" }); } catch { /* optional telemetry */ }
  }
  function change<K extends keyof FloorInputs>(key: K, value: FloorInputs[K]) {
    markStart();
    setInput((previous) => ({ ...previous, [key]: value }));
    setShowResult(false);
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setShowResult(true);
    setLastSubmitted({ ...input });
    // An untouched form is not a use of the tool: record nothing.
    if (JSON.stringify(input) === JSON.stringify(EMPTY_INPUT)) return;
    try {
      track("floor_readiness_check", { verdict: result.verdict, profile: input.profile || "unknown" });
      if (!completed.current) {
        completed.current = true;
        track("tool_complete", { category: "flooring", tool: TOOL, placement: "tool-page", outcome: result.verdict, profile: input.profile || "unknown", checks_shown: result.checks.length });
      }
    } catch { /* optional telemetry */ }
  }
  function reset() {
    setInput({ ...EMPTY_INPUT });
    setShowResult(false);
    setLastSubmitted(null);
  }
  return (
    <div id="checker" className="max-w-4xl rounded-2xl border border-ink-200 bg-white shadow-sm overflow-hidden">
      <div className="border-b border-ink-200 bg-navy-900 p-5 text-white sm:p-7">
        <h2 className="font-serif text-2xl text-white">Check your floor before installing LVP</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/90">Use the requirements from your exact floating click-lock vinyl plank manual. This is a screening checklist, not a structural inspection or installation approval.</p>
      </div>
      <form className="space-y-7 p-5 sm:p-7" onSubmit={submit}>
        <fieldset className="space-y-4">
          <legend className="mb-3 font-serif text-xl text-navy-900">1. Identify the flooring and substrate</legend>
          <label className={fieldClass}>Flooring installation instructions
            <select className={inputClass} value={input.profile} onChange={(e) => {
              markStart();
              setInput((previous) => ({ ...previous, profile: e.target.value as FloorInputs["profile"], approved: "", moisture: "", installation: "", flatSpan: "", flatLimit: "", measuredSpan: "", gap: "", slope: "", otherSlope: "" }));
              setShowResult(false);
            }}>
              <option value="">Select a verified manual</option>
              <option value="lifeproof">Lifeproof rigid core plank and tile (May 2023 guide)</option>
              <option value="custom">Other click-lock product — enter limits from its manual</option>
            </select>
          </label>
          {input.profile === "lifeproof" && (
            <p className="rounded-lg border border-ink-200 bg-ink-50 p-3 text-sm text-ink-700">
              <a className="font-semibold underline" href={MANUAL_URL} target="_blank" rel="noopener noreferrer">Lifeproof installation guide (May 1, 2023)</a>: maximum {LIFE_PROOF.flatness} in. deviation over {LIFE_PROOF.span} ft; separate slope limit of {LIFE_PROOF.slope} in. over {LIFE_PROOF.slopeSpan} ft. Confirm this document matches your boxes; other products may differ.
            </p>
          )}
          <label className={fieldClass}>What is underneath the new floor?
            <select className={inputClass} value={input.substrate} onChange={(e) => {
              markStart();
              setInput((previous) => ({ ...previous, substrate: e.target.value as FloorInputs["substrate"], approved: "", moisture: "" }));
              setShowResult(false);
            }}>
              <option value="">Select substrate</option>
              <option value="wood">Plywood, OSB or firmly attached wood floor</option>
              <option value="concrete">Concrete</option>
              <option value="existing">Tile or firmly attached non-cushioned resilient floor</option>
              <option value="carpet-floating">Carpet, padded/cushioned vinyl or existing floating floor</option>
              <option value="other">Other / uncertain material</option>
            </select>
          </label>
          <YesNo value={input.approved} onChange={(v) => change("approved", v)} label="Does the exact flooring manual approve this substrate and assembly?" help="The material alone is not enough; grade, construction and condition can matter." />
        </fieldset>
        <fieldset className="space-y-4 border-t border-ink-200 pt-5">
          <legend className="mb-3 font-serif text-xl text-navy-900">2. Check for reasons to stop</legend>
          <YesNo value={input.suspect} onChange={(v) => change("suspect", v)} label="Could any existing flooring, backing or adhesive contain asbestos?" help="If unsure, do not disturb it. A photo or its age alone cannot rule out asbestos." yes="Yes, or it might" no="No, it has been ruled out" />
          <YesNo value={input.structure} onChange={(v) => change("structure", v)} label="Is the substrate structurally sound, stable and free of soft spots, rot or movement?" help="An addition that is settling, a bouncing floor or damaged joists need assessment, not just leveling compound." />
          <YesNo value={input.moisture} onChange={(v) => change("moisture", v)} label="Are moisture problems resolved and required tests within the exact manual limits?" help={input.profile === "lifeproof" && input.substrate === "wood" ? "This Lifeproof guide specifies a maximum 14% wood moisture reading at multiple locations. Use a reliable appropriate meter." : "Use the method specified for your substrate; concrete testing may require professional help."} />
        </fieldset>
        <fieldset className="space-y-4 border-t border-ink-200 pt-5">
          <legend className="mb-3 font-serif text-xl text-navy-900">3. Measure flatness and slope</legend>
          <p className="text-sm leading-relaxed text-ink-700">Place the specified-length straightedge on the surface in multiple directions. Record the worst gap/rocking deviation in inches for that span. A laser reference can measure elevation changes separately. A shorter straightedge can show a failure, but it cannot confirm a pass over the longer required span.</p>
          {input.profile === "custom" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <Measure label="Required span in manual (ft)" value={input.flatSpan} onChange={(v) => change("flatSpan", v)} placeholder="e.g. 10" />
              <Measure label="Permitted deviation (inches)" value={input.flatLimit} onChange={(v) => change("flatLimit", v)} placeholder="e.g. 3/16" picks={["1/8", "3/16", "1/4"]} />
            </div>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <Measure label="Actual straightedge span (ft)" value={input.measuredSpan} onChange={(v) => change("measuredSpan", v)} placeholder={input.profile === "lifeproof" ? "10" : "Enter span"} />
            <Measure label="Worst measured deviation (inches)" value={input.gap} onChange={(v) => change("gap", v)} placeholder="e.g. 3/16" picks={INCH_PICKS} />
          </div>
          <p className="text-sm text-ink-600">Enter inches as a fraction (3/16) or a decimal (0.19), or tap a value.</p>
          {input.profile === "lifeproof" && <Measure label="Largest measured rise or fall over a 6-ft run (inches)" value={input.slope} onChange={(v) => change("slope", v)} placeholder="e.g. 1/2" picks={["0", "1/4", "1/2", "3/4", "1"]} />}
          {input.profile === "custom" && <YesNo label="Have you confirmed and met any separate slope requirements in your manual?" value={input.otherSlope} onChange={(v) => change("otherSlope", v)} help="Answer yes only if the requirement is satisfied, or the exact manual has no separate slope limit." />}
          <YesNo label="Are there abrupt height changes, humps or steps within the intended continuous floor?" value={input.abrupt} onChange={(v) => change("abrupt", v)} yes="Yes, there are" no="No, none" />
        </fieldset>
        <fieldset className="space-y-4 border-t border-ink-200 pt-5">
          <legend className="mb-3 font-serif text-xl text-navy-900">4. Final preparation checks</legend>
          <YesNo label="Is the surface clean, firmly attached and free of protrusions?" value={input.clean} onChange={(v) => change("clean", v)} />
          <YesNo label="Have all other installation requirements been verified?" value={input.installation} onChange={(v) => change("installation", v)} help="Including any other required spans, underlayment, transition and expansion details, moisture and site conditions." />
        </fieldset>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="rounded-lg bg-navy-900 px-5 py-3 font-semibold text-white hover:bg-navy-700 focus-visible:ring-2 focus-visible:ring-amber-500">Check floor readiness</button>
          <button type="button" onClick={reset} className="rounded-lg border border-ink-300 px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-ink-50">Reset</button>
          {changed && !showResult && <span className="text-sm text-ink-600">Answers changed. Recheck to update the result.</span>}
        </div>
        <div aria-live="polite">
          {showResult && (
            <div className={`rounded-xl border p-4 sm:p-5 ${tones[result.verdict]}`}>
              <h3 className="font-serif text-2xl font-semibold">{labels[result.verdict]}</h3>
              <p className="mt-2 text-sm leading-relaxed">{result.verdict === "pass" ? "No blocking issue was reported in this limited screen. This is not permission to install: verify the entire area and the current manufacturer instructions on site." : "Do not start installing until every outstanding item is resolved, including any incomplete checks below."}</p>
              <ul className="mt-4 space-y-3">
                {result.checks.map((check) => (
                  <li key={check.name} className="rounded-lg border border-black/10 bg-white/70 p-3 text-sm">
                    <p className="font-semibold">{check.name} — {check.severity === "pass" ? "Reported OK" : check.severity === "stop" ? "Stop" : check.severity === "prep" ? "Correct first" : "Check required"}</p>
                    <p className="mt-1 leading-relaxed">{check.detail}</p>
                    {check.link && (check.link.href.startsWith("#")
                      ? <a href={check.link.href} className="mt-2 inline-block font-semibold underline">{check.link.label} ↓</a>
                      : <Link href={check.link.href} className="mt-2 inline-block font-semibold underline">{check.link.label} →</Link>)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
