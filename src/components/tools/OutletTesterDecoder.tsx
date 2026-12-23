"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import {
  MODELS, PATTERNS, LABEL_READINGS, RESULTS, decodePattern, patternDescription,
  type Pattern, type Reading,
} from "@/lib/tools/outlet-decoder";

const control = "min-h-11 rounded-md border border-ink-300 bg-white px-3 py-2 text-left text-ink-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-700";
const selectedStyle = "border-navy-700 bg-navy-50 ring-2 ring-navy-700";

export function IndicatorLights({ pattern }: { pattern: string }) {
  return (
    <span className="inline-flex gap-2 rounded-lg bg-navy-900 px-3 py-2" role="img" aria-label={patternDescription(pattern)}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`h-5 w-5 rounded-full border-2 ${pattern[i] === "1"
            ? i === 0 ? "border-red-200 bg-red-500" : "border-yellow-100 bg-yellow-400"
            : "border-navy-400 bg-navy-700"}`}
        />
      ))}
    </span>
  );
}

export function OutletTesterDecoder() {
  const [model, setModel] = useState("");
  const [mode, setMode] = useState<"lights" | "label">("label");
  const [pattern, setPattern] = useState<Pattern | null>(null);
  const [label, setLabel] = useState<Reading | null>(null);
  const [result, setResult] = useState<Reading | null>(null);
  const started = useRef(false);
  const tracked = useRef(new Set<string>());
  const exactModel = MODELS.find((m) => m.id === model);

  function resetReading() {
    setPattern(null);
    setLabel(null);
    setResult(null);
  }

  function decode() {
    if (!model || (mode === "lights" ? !exactModel || pattern === null : label === null)) return;
    const reading = mode === "lights" ? decodePattern(model, pattern!) : label!;
    setResult(reading);
    if (!started.current) {
      started.current = true;
      track("tool_start", { tool: "outlet-tester-decoder", category: "electrical", placement: "tool" });
    }
    const key = mode + ":" + reading;
    if (!tracked.current.has(key)) {
      tracked.current.add(key);
      // A button-generated result event, not a claim that a repair succeeded or was viewed.
      track("outlet_decoder_result", { tool: "outlet-tester-decoder", method: mode, reading });
    }
  }

  return (
    <div className="mx-auto max-w-4xl rounded-xl border border-ink-200 bg-white shadow-sm print:hidden">
      <div className="rounded-t-xl bg-navy-900 p-5 sm:p-7">
        <h2 className="font-serif text-2xl text-white">Interpret a reading you already have</h2>
        <p className="mt-2 text-navy-100">No wiring work required. Select the exact model or the fault label printed on your tester.</p>
      </div>
      <div className="space-y-6 p-4 sm:p-7">
        <div className="rounded-lg border-l-4 border-red-700 bg-red-50 p-4 text-red-950">
          <strong>Stop if there are warning signs.</strong> Do not plug a tester into an outlet that is hot, damaged, buzzing, sparking or smells burnt. If there is smoke or fire, get out and contact emergency services from safety. Otherwise, stop using the suspect outlet and have a qualified electrician assess it.
        </div>

        <fieldset>
          <legend className="font-semibold text-navy-900">1. Which tester do you have?</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {[...MODELS.map((m) => ({ id: m.id, name: m.name })), { id: "other", name: "Other / unsure" }].map((m) => (
              <button type="button" key={m.id} aria-pressed={model === m.id}
                className={`${control} ${model === m.id ? selectedStyle : ""}`}
                onClick={() => {
                  setModel(m.id);
                  setMode(m.id === "other" ? "label" : "lights");
                  resetReading();
                }}>
                {m.name}
              </button>
            ))}
          </div>
          {exactModel && (
            <p className="mt-2 text-sm text-ink-600">
              Check your model and its printed chart against the{" "}
              <a className="underline" href={exactModel.manual} target="_blank" rel="noopener noreferrer">manufacturer instructions</a>.
              If your chart differs, choose the printed fault label instead.
            </p>
          )}
        </fieldset>

        {model && (
          <fieldset>
            <legend className="font-semibold text-navy-900">2. What did the tester show?</legend>
            {exactModel ? (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button type="button" aria-pressed={mode === "lights"} className={`${control} ${mode === "lights" ? selectedStyle : ""}`}
                  onClick={() => { setMode("lights"); resetReading(); }}>Three-light pattern</button>
                <button type="button" aria-pressed={mode === "label"} className={`${control} ${mode === "label" ? selectedStyle : ""}`}
                  onClick={() => { setMode("label"); resetReading(); }}>Printed result label</button>
              </div>
            ) : (
              <p className="mt-2 text-sm text-ink-600">Light charts vary by tester. Find the matching fault label on your own device or in its exact manual; no light pattern will be guessed.</p>
            )}
            {mode === "lights" && exactModel ? (
              <>
                <p className="mt-4 text-sm text-ink-700">Match the three wiring indicators from left to right with the tester upright as shown in its manual. Ignore the separate GFCI test indicator. Select the pattern observed, even if none were lit. Do not retest a suspect outlet for this tool.</p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PATTERNS.map((value) => (
                    <button type="button" key={value} aria-pressed={pattern === value}
                      className={`${control} flex flex-col items-center gap-2 ${pattern === value ? selectedStyle : ""}`}
                      onClick={() => { setPattern(value); setResult(null); }}>
                      <IndicatorLights pattern={value} />
                      <span className="text-center text-xs leading-5">{patternDescription(value)}</span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {LABEL_READINGS.map((value) => (
                  <button type="button" key={value} aria-pressed={label === value}
                    className={`${control} ${label === value ? selectedStyle : ""}`}
                    onClick={() => { setLabel(value); setResult(null); }}>
                    {RESULTS[value].label}
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              disabled={mode === "lights" ? pattern === null : label === null}
              onClick={decode}
              className="mt-5 min-h-12 w-full rounded-md bg-navy-900 px-5 py-3 font-bold text-white hover:bg-navy-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-700 disabled:cursor-not-allowed disabled:bg-ink-200 disabled:text-ink-500 sm:w-auto"
            >
              Interpret result
            </button>
          </fieldset>
        )}

        <div aria-live="polite" aria-atomic="true">
          {result && (
            <section className={`rounded-lg border p-5 ${RESULTS[result].status === "stop"
              ? "border-red-300 bg-red-50" : "border-amber-300 bg-amber-50"}`}>
              <p className="text-sm font-bold text-ink-800">{RESULTS[result].status === "stop" ? "Stop using the affected outlet" : RESULTS[result].status === "limited" ? "Limited result — not a safety certification" : "Do not guess"}</p>
              <h3 className="mt-2 text-xl font-serif text-navy-900">{RESULTS[result].label}</h3>
              <p className="mt-3 text-ink-900">{RESULTS[result].meaning}</p>
              <p className="mt-4 font-semibold text-ink-900">Next step</p>
              <p className="mt-1 text-ink-900">{RESULTS[result].action}</p>
              {RESULTS[result].guide && (
                <Link href={RESULTS[result].guide.href} className="mt-4 inline-block font-semibold underline">
                  {RESULTS[result].guide.label}
                </Link>
              )}
              <button type="button" onClick={resetReading} className="mt-4 block min-h-11 text-sm font-semibold underline">Interpret another reading</button>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export function PrintOutletReference() {
  return <button type="button" onClick={() => window.print()} className="min-h-11 rounded-md border border-navy-700 px-4 py-2 font-semibold text-navy-900 print:hidden">Print this reference</button>;
}
