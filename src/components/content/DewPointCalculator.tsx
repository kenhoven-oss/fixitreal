"use client";

import { useId, useState } from "react";
import {
  cToF,
  dewPointC,
  fToC,
  glassVerdict,
  maxRecommendedIndoorRh,
} from "@/lib/calculators/dew-point";

type Unit = "F" | "C";

/** Parse a form value. Empty → null (field not used); junk → NaN (error). */
function parse(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : Number.NaN;
}

const fmt = (n: number) => (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, "");

/**
 * Window condensation (dew point) calculator.
 *
 * Inputs: indoor temperature and RH (required), outdoor temperature and a
 * measured glass temperature (optional). Outputs the room's dew point, the
 * published maximum winter RH for that outdoor temperature, and whether the
 * measured glass is at or below the dew point.
 *
 * Math lives in src/lib/calculators/dew-point.ts (unit-tested). This file is
 * form handling only. No data leaves the browser.
 *
 * ACCESSIBILITY
 * - Every input has a visible <label>; hints and errors are tied with
 *   aria-describedby; invalid fields get aria-invalid.
 * - Results sit in an aria-live="polite" region so screen readers hear the
 *   updated dew point without losing focus.
 * - The unit switch is a native radio group inside a fieldset/legend.
 */
export function DewPointCalculator() {
  const id = useId();
  const [unit, setUnit] = useState<Unit>("F");
  const [indoor, setIndoor] = useState("70");
  const [rh, setRh] = useState("40");
  const [outdoor, setOutdoor] = useState("");
  const [glass, setGlass] = useState("");

  const switchUnit = (next: Unit) => {
    if (next === unit) return;
    const conv = (raw: string) => {
      const n = parse(raw);
      if (n === null || Number.isNaN(n)) return raw;
      return fmt(next === "C" ? fToC(n) : cToF(n));
    };
    setIndoor(conv(indoor));
    setOutdoor(conv(outdoor));
    setGlass(conv(glass));
    setUnit(next);
  };

  const limits = unit === "F" ? { min: -40, max: 120 } : { min: -40, max: 49 };
  const inRange = (n: number | null) => n === null || (!Number.isNaN(n) && n >= limits.min && n <= limits.max);

  const indoorN = parse(indoor);
  const rhN = parse(rh);
  const outdoorN = parse(outdoor);
  const glassN = parse(glass);

  const errors = {
    indoor:
      indoorN === null
        ? "Enter the room temperature."
        : !inRange(indoorN)
          ? `Enter a temperature between ${limits.min} and ${limits.max} °${unit}.`
          : null,
    rh:
      rhN === null
        ? "Enter the humidity reading."
        : Number.isNaN(rhN) || rhN < 1 || rhN > 100
          ? "Enter relative humidity from 1 to 100%."
          : null,
    outdoor: inRange(outdoorN) ? null : `Enter a temperature between ${limits.min} and ${limits.max} °${unit}.`,
    glass: inRange(glassN) ? null : `Enter a temperature between ${limits.min} and ${limits.max} °${unit}.`,
  };

  const ready = !errors.indoor && !errors.rh && indoorN !== null && rhN !== null;
  const dew = ready ? (unit === "F" ? cToF(dewPointC(fToC(indoorN), rhN)) : dewPointC(indoorN, rhN)) : null;

  const outdoorF = !errors.outdoor && outdoorN !== null ? (unit === "F" ? outdoorN : cToF(outdoorN)) : null;
  const maxRh = outdoorF !== null ? maxRecommendedIndoorRh(outdoorF) : null;
  const glassResult = dew !== null && !errors.glass && glassN !== null ? glassVerdict(glassN, dew, unit) : null;

  const inputClass =
    "mt-1 block w-full rounded-md border border-ink-300 bg-white px-3 py-2 text-base text-ink-900 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-amber-500 aria-[invalid=true]:border-red-500";

  const field = (
    key: "indoor" | "rh" | "outdoor" | "glass",
    label: string,
    value: string,
    set: (v: string) => void,
    hint: string,
    suffix: string,
    showError: boolean
  ) => {
    const fid = `${id}-${key}`;
    const err = showError ? errors[key] : null;
    return (
      <div>
        <label htmlFor={fid} className="block text-sm font-semibold text-navy-900">
          {label}
        </label>
        <div className="relative">
          <input
            id={fid}
            type="number"
            inputMode="decimal"
            step="any"
            value={value}
            onChange={(e) => set(e.target.value)}
            aria-invalid={err ? true : undefined}
            aria-describedby={`${fid}-hint${err ? ` ${fid}-err` : ""}`}
            className={`${inputClass} pr-12`}
          />
          <span aria-hidden className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-ink-500">
            {suffix}
          </span>
        </div>
        <p id={`${fid}-hint`} className="mt-1 text-xs text-ink-600">
          {hint}
        </p>
        {err && (
          <p id={`${fid}-err`} className="mt-1 text-xs font-semibold text-red-700">
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="not-prose my-8 rounded-lg border border-navy-200 bg-navy-50 p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">Calculator</p>
      <h3 id={`${id}-title`} className="mt-1 font-serif text-2xl text-navy-900 leading-snug">
        Window condensation (dew point) calculator
      </h3>
      <p className="mt-2 text-sm text-ink-700 leading-relaxed">
        Water forms on any surface at or below the room&apos;s dew point. Enter what your hygrometer reads. Add the
        outdoor temperature for a winter humidity target, and a glass reading from an infrared thermometer to see
        whether that window will sweat.
      </p>

      <form className="mt-5 space-y-5" onSubmit={(e) => e.preventDefault()} noValidate>
        <fieldset>
          <legend className="text-sm font-semibold text-navy-900">Units</legend>
          <div className="mt-2 inline-flex rounded-md border border-ink-300 bg-white p-1">
            {(["F", "C"] as const).map((u) => (
              <label
                key={u}
                className={`cursor-pointer rounded px-4 py-1.5 text-sm font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-amber-500 ${
                  unit === u ? "bg-navy-900 text-white" : "text-navy-900"
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-unit`}
                  value={u}
                  checked={unit === u}
                  onChange={() => switchUnit(u)}
                  className="sr-only"
                />
                °{u}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          {field("indoor", "Indoor temperature", indoor, setIndoor, "Room air, away from the window.", `°${unit}`, true)}
          {field("rh", "Indoor relative humidity", rh, setRh, "From a hygrometer in the same room.", "%", true)}
          {field(
            "outdoor",
            "Outdoor temperature (optional)",
            outdoor,
            setOutdoor,
            "Tonight's low gives the strictest target.",
            `°${unit}`,
            outdoor.trim() !== ""
          )}
          {field(
            "glass",
            "Glass surface temperature (optional)",
            glass,
            setGlass,
            "Infrared thermometer, aimed at the lower corner of the glass.",
            `°${unit}`,
            glass.trim() !== ""
          )}
        </div>
      </form>

      <div aria-live="polite" className="mt-6 rounded-md border border-ink-200 bg-white p-5">
        {dew === null ? (
          <p className="text-sm text-ink-700">Enter indoor temperature and humidity to see the dew point.</p>
        ) : (
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-600">Dew point in this room</dt>
              <dd className="mt-1 font-serif text-3xl text-navy-900">
                {fmt(dew)} °{unit}
              </dd>
              <dd className="mt-1 text-sm text-ink-700">
                Any glass or frame surface at or below this temperature will collect water
                {dew <= (unit === "F" ? 32 : 0) ? " (as frost, since it is below freezing)" : ""}.
              </dd>
            </div>

            {outdoorF !== null && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-600">
                  Winter humidity target for that outdoor temperature
                </dt>
                {maxRh === null ? (
                  <dd className="mt-1 text-sm text-ink-700">
                    Above 40 °F outside, the winter table does not apply. Keep indoor humidity between 30% and 50%
                    (EPA).
                  </dd>
                ) : (
                  <>
                    <dd className="mt-1 font-serif text-2xl text-navy-900">At or below {maxRh}%</dd>
                    <dd className="mt-1 text-sm text-ink-700">
                      {rhN! > maxRh
                        ? `You are at ${fmt(rhN!)}%, which is ${fmt(rhN! - maxRh)} points over. Lowering humidity is the first fix.`
                        : `You are at ${fmt(rhN!)}%, within the target. If windows still sweat, look at air movement and the window itself.`}
                    </dd>
                  </>
                )}
              </div>
            )}

            {glassResult && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-600">That window</dt>
                <dd
                  className={`mt-1 font-semibold ${
                    glassResult.verdict === "condensing"
                      ? "text-red-700"
                      : glassResult.verdict === "borderline"
                        ? "text-amber-800"
                        : "text-navy-900"
                  }`}
                >
                  {glassResult.verdict === "condensing" &&
                    `Will condense: the glass is ${fmt(Math.abs(glassResult.margin))} °${unit} ${glassResult.margin === 0 ? "at" : "below"} the dew point.`}
                  {glassResult.verdict === "borderline" &&
                    `Borderline: the glass is only ${fmt(glassResult.margin)} °${unit} above the dew point. The edges and bottom rail are colder and will likely still get wet.`}
                  {glassResult.verdict === "clear" &&
                    `Should stay clear: the glass is ${fmt(glassResult.margin)} °${unit} above the dew point.`}
                </dd>
              </div>
            )}
          </dl>
        )}
      </div>
      <p className="mt-3 text-xs text-ink-600">
        Magnus formula with Alduchov–Eskridge coefficients. Humidity targets assume about 70 °F indoors, from window
        manufacturer guidance. A guide, not a guarantee: hygrometers commonly read a few points off.
      </p>
    </section>
  );
}
