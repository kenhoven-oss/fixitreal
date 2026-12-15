"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { MACHINES, brandsFor, getBrand, getMachine, getSource } from "@/lib/snow-blower/compat";
import { SAFETY } from "@/lib/snow-blower/safety";
import { getSymptom } from "@/lib/snow-blower/symptoms";
import { questionsFor, rankCauses, redirectFor, stepsFor, symptomsFor } from "@/lib/snow-blower/engine";
import { decodeState, encodeState, type ToolState } from "@/lib/snow-blower/url-state";
import {
  MIN_VISIBLE_MS,
  classifyOutcome,
  completeProps,
  createOnceGate,
  isGenuineCompletion,
  isHalfVisible,
  startProps,
} from "@/lib/analytics/tool-events";
import type { Answers, Cause, MachineType, SafetyId } from "@/lib/snow-blower/types";

const WHO_LABEL: Record<Cause["who"], string> = {
  diy: "Reasonable to do yourself",
  "diy-with-care": "Doable if you follow the safety steps",
  pro: "Best left to a service dealer",
};
const DIFFICULTY_LABEL: Record<Cause["difficulty"], string> = {
  easy: "Easy",
  moderate: "Moderate",
  hard: "Hard",
};

const TOOL_NAME = "snow-blower-troubleshooter";

const btn =
  "rounded-md border border-ink-300 bg-white px-4 py-3 text-left text-base text-ink-800 hover:border-navy-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-700";
const btnOn = "border-navy-800 bg-navy-50 ring-1 ring-navy-800";

function Choice({
  selected,
  onClick,
  children,
}: {
  selected?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={selected} className={`${btn} ${selected ? btnOn : ""}`}>
      {children}
    </button>
  );
}

/** The "won't start" symptom for each power type, used when the tool is embedded in the won't-start article. */
const WONT_START: Record<"gas" | "battery" | "corded", string> = {
  gas: "wont-start-gas",
  battery: "wont-turn-on-battery",
  corded: "wont-turn-on-corded",
};

type Props = {
  /**
   * Set when the tool sits inside an article. The tool then leaves the page
   * address alone (so the article's table-of-contents links keep working and
   * never wipe the visitor's answers), uses headings one level lower, and
   * links to the full tool page with the visitor's answers.
   */
  embedded?: boolean;
  /** Pre-select this symptom family once a machine is picked (embedded use). */
  focus?: "wont-start" | "auger";
};

export function SnowBlowerTroubleshooter({ embedded = false, focus }: Props = {}) {
  const H2: "h2" | "h3" = embedded ? "h3" : "h2";
  const H3: "h3" | "h4" = embedded ? "h4" : "h3";
  const placement = embedded ? "article" : "tool";
  const [state, setState] = useState<ToolState>({ answers: {} });
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [model, setModel] = useState(""); // stays on this device; never stored or sent
  const encodeStateRef = useRef("");
  const [fb, setFb] = useState<Record<string, "yes" | "no">>({});
  // Outdoor power analytics: once per symptom per page view. See src/lib/analytics/tool-events.ts.
  const startGate = useRef(createOnceGate());
  const completeGate = useRef(createOnceGate());
  const resultsRef = useRef<HTMLElement>(null);

  // Restore from the URL hash once the page is in the browser.
  // Deferred one tick so the first client render matches the server HTML.
  useEffect(() => {
    if (embedded) return; // embedded copies never read or write the page address
    const t = setTimeout(() => {
      // Only restore when there is something to restore, so an early click is never overwritten.
      if (window.location.hash.length > 1) setState(decodeState(window.location.hash));
      setReady(true);
    }, 0);
    // Pasting a different result link into the same tab changes only the hash.
    const onHash = () => {
      if (window.location.hash !== `#${encodeStateRef.current}`) setState(decodeState(window.location.hash));
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", onHash);
    };
  }, [embedded]);

  // Keep the hash in step with the state so the result can be bookmarked.
  useEffect(() => {
    if (!ready || embedded) return;
    const h = encodeState(state);
    encodeStateRef.current = h;
    const next = h ? `#${h}` : window.location.pathname + window.location.search;
    window.history.replaceState(null, "", next);
  }, [state, ready, embedded]);

  const update = useCallback((patch: Partial<ToolState>) => {
    setState((s) => ({ ...s, ...patch }));
  }, []);

  const machine = state.machine;
  const machineInfo = machine ? getMachine(machine) : undefined;
  const symptom = state.symptom ? getSymptom(state.symptom) : undefined;
  const brand = state.brand ? getBrand(state.brand) : undefined;

  const symptoms = useMemo(() => (machine ? symptomsFor(machine) : []), [machine]);
  const questions = useMemo(() => (symptom && machine ? questionsFor(symptom, machine) : []), [symptom, machine]);
  const ranked = useMemo(
    () => (symptom && machine ? rankCauses(symptom.id, machine, state.answers) : []),
    [symptom, machine, state.answers],
  );

  const safetyIds = useMemo(() => {
    const ids = new Set<SafetyId>();
    if (machineInfo?.power === "gas") ids.add("co");
    for (const r of ranked) for (const s of r.cause.safety) ids.add(s);
    // Show the power-down block for this machine's power, whichever service blocks apply.
    return Array.from(ids);
  }, [ranked, machineInfo]);

  function trackStart(m: string, symptomId: string) {
    if (!startGate.current(`${m}:${symptomId}`)) return;
    try {
      track("tool_start", startProps({ tool: TOOL_NAME, machine: m, symptom: symptomId, placement }));
    } catch {
      /* analytics must never break the tool */
    }
  }

  function pickMachine(m: MachineType) {
    setNotice(null);
    setFb({});
    const preset =
      focus === "wont-start" ? WONT_START[getMachine(m).power] : focus === "auger" ? "auger-not-turning" : undefined;
    setState({ machine: m, symptom: preset, answers: {} });
    if (preset) {
      track("snowblower_symptom", { machine: m, symptom: preset, placement });
      trackStart(m, preset);
    }
  }

  function pickSymptom(id: string) {
    setNotice(null);
    setFb({});
    update({ symptom: id, answers: {} });
    if (machine) {
      track("snowblower_symptom", { machine, symptom: id, placement });
      trackStart(machine, id);
    }
  }

  function answer(qid: string, oid: string) {
    if (!symptom) return;
    const answers: Answers = { ...state.answers, [qid]: oid };
    const r = redirectFor(symptom, answers);
    if (r) {
      setNotice(r.message);
      setState((s) => ({ ...s, symptom: r.to, answers: {} }));
      if (machine) trackStart(machine, r.to);
      return;
    }
    setNotice(null);
    setState((s) => ({ ...s, answers }));
  }

  function feedback(cause: Cause, outcome: "yes" | "no") {
    setFb((f) => ({ ...f, [cause.id]: outcome }));
    // Only the machine type, symptom, cause id and outcome are sent. No free text, no model number.
    track("snowblower_feedback", {
      machine: machine ?? "unknown",
      symptom: symptom?.id ?? "unknown",
      cause: cause.id,
      outcome,
      placement,
    });
  }

  // Genuine completion: a result was shown and was at least half visible for one second.
  // A recommendation to see a dealer counts. Definition and rules: src/lib/analytics/tool-events.ts.
  const answeredCount = Object.values(state.answers).filter((v) => v && v !== "unsure").length;
  useEffect(() => {
    const el = resultsRef.current;
    if (!el || !machine || !symptom || ranked.length === 0 || typeof IntersectionObserver === "undefined") return;
    const checks = ranked.map((r) => ({ who: r.cause.who }));
    const outcome = classifyOutcome(checks);
    if (!outcome) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) =>
          isHalfVisible({
            isIntersecting: e.isIntersecting,
            ratio: e.intersectionRatio,
            visibleHeight: e.intersectionRect.height,
            viewportHeight: window.innerHeight,
          }),
        );
        if (visible && timer === undefined) {
          timer = setTimeout(() => {
            if (!isGenuineCompletion({ symptomChosen: true, checks, visibleMs: MIN_VISIBLE_MS })) return;
            if (!completeGate.current(`${machine}:${symptom.id}`)) return;
            try {
              track(
                "tool_complete",
                completeProps({
                  tool: TOOL_NAME,
                  machine,
                  symptom: symptom.id,
                  placement,
                  outcome,
                  checksShown: ranked.length,
                  questionsAnswered: answeredCount,
                }),
              );
            } catch {
              /* analytics must never break the tool */
            }
          }, MIN_VISIBLE_MS);
        } else if (!visible && timer !== undefined) {
          clearTimeout(timer);
          timer = undefined;
        }
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );
    io.observe(el);
    return () => {
      if (timer !== undefined) clearTimeout(timer);
      io.disconnect();
    };
  }, [ranked, machine, symptom, placement, answeredCount]);

  const brandList = machine ? brandsFor(machine) : [];

  return (
    <div className="space-y-8" id="troubleshooter">
      {/* 1. Machine type */}
      <section aria-labelledby="sb-step-1">
        <H2 id="sb-step-1" className="font-serif text-2xl text-navy-900">
          1. What kind of snow blower is it?
        </H2>
        <p className="mt-1 text-ink-600">Pick the closest match. If you are not sure, read the descriptions.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {MACHINES.map((m) => (
            <Choice key={m.id} selected={machine === m.id} onClick={() => pickMachine(m.id)}>
              <span className="block font-semibold">{m.label}</span>
              <span className="mt-1 block text-sm text-ink-600">{m.recognise}</span>
            </Choice>
          ))}
        </div>
      </section>

      {/* 2. Brand and model (optional) */}
      {machine && (
        <section aria-labelledby="sb-step-2">
          <H2 id="sb-step-2" className="font-serif text-2xl text-navy-900">
            2. Brand and model <span className="text-base font-normal text-ink-500">(optional)</span>
          </H2>
          <p className="mt-1 text-ink-600">
            Only brands that sell this type are shown. Skipping this does not change the checks below.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {brandList.map((b) => (
              <button
                key={b.id}
                type="button"
                aria-pressed={state.brand === b.id}
                onClick={() => update({ brand: state.brand === b.id ? undefined : b.id })}
                className={`rounded-full border px-4 py-2 text-sm ${
                  state.brand === b.id ? "border-navy-800 bg-navy-50" : "border-ink-300 bg-white hover:border-navy-700"
                }`}
              >
                {b.label}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={state.brand === undefined}
              onClick={() => update({ brand: undefined })}
              className={`rounded-full border px-4 py-2 text-sm ${
                state.brand === undefined ? "border-navy-800 bg-navy-50" : "border-ink-300 bg-white hover:border-navy-700"
              }`}
            >
              Other / not listed
            </button>
          </div>
          <div className="mt-4 max-w-sm">
            <label htmlFor="sb-model" className="block text-sm font-medium text-ink-700">
              Model number
            </label>
            <input
              id="sb-model"
              type="text"
              inputMode="text"
              autoComplete="off"
              value={model}
              onChange={(e) => setModel(e.target.value.slice(0, 40))}
              placeholder="Printed on the machine's label"
              className="mt-1 w-full rounded-md border border-ink-300 px-3 py-2"
            />
            <p className="mt-1 text-sm text-ink-500">
              Stays on your device. It is not saved, sent or added to the page address.{" "}
              <Link href="/advice/small-engine-model-number" className="underline">
                Where to find it
              </Link>
              .
            </p>
          </div>
          {brand && (
            <div className="mt-4 rounded-md bg-ink-50 p-4 text-sm text-ink-700">
              {brand.supportUrl ? (
                <p>
                  {brand.manualUrlVerified ? "Official manuals: " : "Official support and manuals: "}
                  <a href={brand.supportUrl} rel="noopener noreferrer" target="_blank" className="underline">
                    {brand.label}
                  </a>
                  {model ? ` (look up model ${model.trim()})` : ""}. Your manual is the final word on fuel, plug type and starting steps for your model.
                </p>
              ) : (
                <p>
                  We could not confirm an official support page for {brand.label}, so none is linked. Search for your
                  model number plus &ldquo;owner&apos;s manual&rdquo; and use the manufacturer&apos;s own site.
                </p>
              )}
              {brand.notes?.map((n) => (
                <p key={n.text} className="mt-2">
                  {n.text}{" "}
                  <a href={getSource(n.source).url} rel="noopener noreferrer" target="_blank" className="underline">
                    Source
                  </a>
                </p>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 3. Symptom */}
      {machine && (
        <section aria-labelledby="sb-step-3">
          <H2 id="sb-step-3" className="font-serif text-2xl text-navy-900">
            3. What is it doing?
          </H2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {symptoms.map((s) => (
              <Choice key={s.id} selected={state.symptom === s.id} onClick={() => pickSymptom(s.id)}>
                <span className="block font-semibold">{s.label}</span>
                <span className="mt-1 block text-sm text-ink-600">{s.hint}</span>
              </Choice>
            ))}
          </div>
        </section>
      )}

      {notice && (
        <p role="status" className="rounded-md border border-amber-300 bg-amber-50 p-4 text-ink-800">
          {notice}
        </p>
      )}

      {/* 4. Questions */}
      {symptom && machine && questions.length > 0 && (
        <section aria-labelledby="sb-step-4">
          <H2 id="sb-step-4" className="font-serif text-2xl text-navy-900">
            4. A few quick questions <span className="text-base font-normal text-ink-500">(optional)</span>
          </H2>
          <p className="mt-1 text-ink-600">
            Answers only reorder the list below. &ldquo;Not sure&rdquo; never hides a check.
          </p>
          <div className="mt-4 space-y-6">
            {questions.map((q) => (
              <fieldset key={q.id}>
                <legend className="font-medium text-ink-900">{q.prompt}</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {q.options.map((o) => (
                    <Choice key={o.id} selected={state.answers[q.id] === o.id} onClick={() => answer(q.id, o.id)}>
                      {o.label}
                    </Choice>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        </section>
      )}

      {/* Results */}
      {symptom && machine && ranked.length > 0 && (
        <section ref={resultsRef} aria-labelledby="sb-results" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <H2 id="sb-results" className="font-serif text-2xl text-navy-900">
              Checks to try, in order
            </H2>
            <button
              type="button"
              onClick={() => window.print()}
              className="print:hidden rounded-md border border-ink-300 bg-white px-3 py-2 text-sm hover:border-navy-700"
            >
              Print this checklist
            </button>
          </div>
          <p className="text-ink-600">
            Ordered by what you told us, then by what is cheapest and safest to check first. This is not a
            probability: it does not tell you how likely each one is.
          </p>

          {/* Safety first */}
          <div className="space-y-4" aria-label="Safety">
            {safetyIds.map((id) => {
              const block = SAFETY[id];
              return (
                <aside key={id} role="note" className="rounded-md border border-red-300 bg-red-50 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-red-700">Safety</p>
                  <p className="mt-1 font-semibold text-ink-900">{block.title}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-800">
                    {block.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-ink-600">
                    Sources:{" "}
                    {block.sources.map((s, i) => (
                      <span key={s}>
                        {i > 0 && ", "}
                        <a href={getSource(s).url} rel="noopener noreferrer" target="_blank" className="underline">
                          {getSource(s).label}
                        </a>
                      </span>
                    ))}
                  </p>
                </aside>
              );
            })}
          </div>

          <ol className="space-y-6">
            {ranked.map((r) => {
              const c = r.cause;
              const power = machineInfo!.power;
              return (
                <li key={c.id} className="rounded-md border border-ink-200 bg-white p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <H3 className="font-serif text-xl text-navy-900">
                      <span className="mr-2 text-amber-700">{r.position}.</span>
                      {c.title}
                    </H3>
                    {r.matchedObservation && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
                        Matches what you described
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-ink-700">{c.why}</p>
                  <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm text-ink-700 sm:grid-cols-3">
                    <div>
                      <dt className="font-medium">Difficulty</dt>
                      <dd>{DIFFICULTY_LABEL[c.difficulty]}</dd>
                    </div>
                    <div>
                      <dt className="font-medium">Time allowance</dt>
                      <dd>{c.minutes}</dd>
                    </div>
                    <div>
                      <dt className="font-medium">Who should do it</dt>
                      <dd>{WHO_LABEL[c.who]}</dd>
                    </div>
                  </dl>
                  {c.tools.length > 0 && (
                    <p className="mt-3 text-sm text-ink-700">
                      <span className="font-medium">You will need:</span> {c.tools.join(", ")}
                    </p>
                  )}
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-800">
                    {stepsFor(c, power).map((s) => (
                      <li key={s.text}>{s.text}</li>
                    ))}
                  </ol>
                  <p className="mt-3 text-ink-800">
                    <span className="font-medium">How to tell it worked:</span> {c.verify}
                  </p>
                  <p className="mt-1 text-ink-800">
                    <span className="font-medium">If it did not:</span> {c.ifNotFixed}
                  </p>
                  <p className="mt-3 text-xs text-ink-500">
                    Based on:{" "}
                    {c.sources.map((s, i) => (
                      <span key={s}>
                        {i > 0 && ", "}
                        <a href={getSource(s).url} rel="noopener noreferrer" target="_blank" className="underline">
                          {getSource(s).label}
                        </a>
                      </span>
                    ))}
                  </p>
                  <div className="print:hidden mt-4 border-t border-ink-100 pt-3">
                    {fb[c.id] ? (
                      <p role="status" className="text-sm text-ink-700">
                        {fb[c.id] === "yes"
                          ? "Glad it worked. Thanks. We count only that this check helped, nothing about you."
                          : "Thanks. Move on to the next check below."}
                      </p>
                    ) : (
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="font-medium">Did this solution fix your problem?</span>
                        <button
                          type="button"
                          onClick={() => feedback(c, "yes")}
                          className="rounded-md border border-ink-300 px-3 py-1.5 hover:border-navy-700"
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => feedback(c, "no")}
                          className="rounded-md border border-ink-300 px-3 py-1.5 hover:border-navy-700"
                        >
                          No
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="rounded-md bg-ink-50 p-4 text-sm text-ink-700">
            Nothing here replaces your owner&apos;s manual. If the machine is damaged, smells of fuel when it is not
            running, or you are not comfortable with a step, stop and call an authorized service dealer.
          </p>
        </section>
      )}

      {embedded && machine && (
        <p className="text-sm text-ink-700">
          Different problem, or want a link you can bookmark?{" "}
          <a href={`/tools/snow-blower-troubleshooter#${encodeState(state)}`} className="underline">
            Open the full snow blower troubleshooter
          </a>{" "}
          with your answers.
        </p>
      )}
    </div>
  );
}
