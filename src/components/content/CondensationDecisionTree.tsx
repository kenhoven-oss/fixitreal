"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

type Choice = { label: string; next: string };
type QuestionNode = { kind: "question"; prompt: string; help?: string; choices: Choice[] };
type ResultNode = {
  kind: "result";
  title: string;
  body: string[];
  links?: Array<{ href: string; label: string }>;
};
type TreeNode = QuestionNode | ResultNode;

/**
 * Every claim here is also made, with its source, in the article body
 * (src/content/articles/advice/stop-window-condensation-winter.mdx). Keep
 * the two in step: the tree is a shortcut through the article, not a
 * second source of advice.
 */
const TREE: Record<string, TreeNode> = {
  start: {
    kind: "question",
    prompt: "Where is the water?",
    help: "Run a fingertip across the glass on the room side.",
    choices: [
      { label: "On the room side of the glass. It wipes off.", next: "humidity" },
      { label: "Between the panes. It will not wipe off.", next: "r-seal" },
      { label: "On the outside of the glass.", next: "r-outside" },
      { label: "Mostly on the frame, sash or sill, not the glass.", next: "r-frame" },
      { label: "Water runs or stains below the window, even on dry, mild days.", next: "r-leak" },
    ],
  },
  humidity: {
    kind: "question",
    prompt: "What does a hygrometer read in that room?",
    help: "Compare it with the winter target for tonight's outdoor temperature (table and calculator above).",
    choices: [
      { label: "Above the target for the outdoor temperature", next: "humidifier" },
      { label: "At or below the target", next: "which" },
      { label: "I don't have a reading yet", next: "r-measure" },
    ],
  },
  humidifier: {
    kind: "question",
    prompt: "Is a humidifier running, either on the furnace or a portable unit?",
    choices: [
      { label: "Yes", next: "r-humidifier" },
      { label: "No", next: "r-sources" },
    ],
  },
  which: {
    kind: "question",
    prompt: "Which windows sweat?",
    choices: [
      { label: "Only one room: a bathroom, kitchen or closed bedroom", next: "r-room" },
      { label: "Windows behind closed curtains, blinds or furniture", next: "r-airflow" },
      { label: "Most windows, mainly along the bottom edge, on the coldest nights", next: "r-coldglass" },
    ],
  },
  "r-seal": {
    kind: "result",
    title: "A failed seal in the glass unit",
    body: [
      "Fog or droplets you cannot reach mean the edge seal of the insulated glass has failed and humid air has got in. Lowering room humidity will not clear it.",
      "This is a glass-unit problem, not a humidity problem. Replacing the glass unit in a sound frame usually costs less than a new window. Check the manufacturer's warranty first.",
    ],
    links: [{ href: "/advice/failed-window-seals-foggy-glass", label: "Foggy double-pane windows: repair vs replace" }],
  },
  "r-outside": {
    kind: "result",
    title: "Outside condensation is usually normal",
    body: [
      "Dew on the outer glass on cool, calm, humid mornings means the window is keeping your heat inside, so the outer pane stays cold. Low-e glass makes it more likely. It clears as the sun warms the glass.",
      "Nothing needs fixing unless the water is getting behind trim or siding.",
    ],
  },
  "r-frame": {
    kind: "result",
    title: "Cold frames or air leaking around the sash",
    body: [
      "Water concentrated on the frame or sash points to a cold spot: aluminum frames, a gap where outside air gets in, or a deep sill that stops warm air reaching the window.",
      "Check for drafts with an infrared thermometer or the back of your hand, and seal the gaps. Keep sills and the space in front of the window clear so room air can move across it.",
      "Soft wood, peeling paint or dark staining on the sill means water has been sitting there for a while. Probe it and repair it before it spreads.",
    ],
    links: [{ href: "/advice/drafty-windows", label: "Find and fix drafty windows" }],
  },
  "r-leak": {
    kind: "result",
    title: "That is probably a leak, not condensation",
    body: [
      "Condensation tracks cold nights and humidity. Water that shows up after rain or snowmelt, or runs down the wall below the window, is usually getting in from outside through failed flashing, caulk or trim.",
      "Don't treat it with a dehumidifier. Find the entry point outside, and get it looked at before the framing gets wet.",
    ],
    links: [
      { href: "/advice/ceiling-water-stain", label: "Tracing water stains to the source" },
      { href: "/advice/missing-kick-out-flashing", label: "Missing kick-out flashing" },
    ],
  },
  "r-measure": {
    kind: "result",
    title: "Measure before you fix anything",
    body: [
      "Put a digital hygrometer in the room for a day, away from the window, the shower and the kettle. Note the outdoor low that night.",
      "Then come back to the calculator. Most winter condensation is humidity above the target for the outdoor temperature, and you can only see that with a reading.",
    ],
  },
  "r-humidifier": {
    kind: "result",
    title: "Turn the humidifier down first",
    body: [
      "A humidifier set for comfort in December is often too high for a cold January night. Set it to the target for the outdoor temperature, or turn it off until the windows stay clear.",
      "Window makers recommend lowering or switching off the furnace humidifier when windows sweat. Re-check the setting each time the outdoor temperature drops.",
    ],
  },
  "r-sources": {
    kind: "result",
    title: "Remove moisture at the source, then ventilate",
    body: [
      "Run the bath fan while showering and the range hood while cooking, and make sure both vent outdoors rather than into the attic. Check the dryer vent runs outside and is connected.",
      "Cold outdoor air holds little moisture, so a short burst of fresh air lowers indoor humidity. If you have an HRV or ERV, make sure it is on. A dehumidifier helps in damp basements.",
      "If humidity stays high with all that done, look for a hidden source such as a plumbing leak or a wet crawl space.",
    ],
    links: [
      { href: "/costs/bathroom-exhaust-fan-vent-repair", label: "Bathroom fan venting into the attic: repair cost" },
      { href: "/advice/water-leak-detection", label: "Check for a hidden leak with the water meter" },
    ],
  },
  "r-room": {
    kind: "result",
    title: "A local moisture source",
    body: [
      "Showers, cooking and people sleeping behind a closed door all add moisture to one room. Run the exhaust fan longer, leave the door open, and keep air moving with a ceiling fan.",
      "If one bathroom window always drips, check that the fan actually moves air outside: hold a sheet of tissue to the grille while it runs.",
    ],
    links: [{ href: "/costs/bathroom-exhaust-fan-vent-repair", label: "Bathroom fan venting into the attic: repair cost" }],
  },
  "r-airflow": {
    kind: "result",
    title: "Blocked air movement",
    body: [
      "Closed drapes, tight blinds and furniture trap a pocket of cold air against the glass, and that pocket drops below the dew point.",
      "Open the coverings during the day, leave a gap at the bottom at night, and keep supply registers and the space in front of the window clear.",
    ],
  },
  "r-coldglass": {
    kind: "result",
    title: "The glass is simply too cold",
    body: [
      "At normal humidity, sweating along the bottom edge on the coldest nights means the glass surface is below the dew point. The edge of an insulated unit is its coldest part.",
      "Warm the glass: interior shrink film or storm windows add an insulating layer. Single-pane and older aluminum windows may need replacing to fix this for good. Energy-efficient windows tolerate higher humidity before condensing.",
    ],
    links: [
      { href: "/advice/drafty-windows", label: "Low-cost window fixes before replacement" },
      { href: "https://homerepairplanner.com/calculators/window-replacement-cost", label: "Window replacement cost calculator (Home Repair Planner)" },
    ],
  },
};

/**
 * Step-by-step diagnosis for winter window condensation.
 *
 * ACCESSIBILITY
 * - Each step is a real heading; focus moves to it when the step changes so
 *   keyboard and screen-reader users land on the new question.
 * - Choices are native <button>s in a list; Back and Start over are always
 *   reachable by keyboard.
 * - Without JavaScript the first question renders but nothing advances; the
 *   article body covers every branch in prose, so no content is lost.
 */
export function CondensationDecisionTree() {
  const id = useId();
  const [path, setPath] = useState<string[]>(["start"]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const current = TREE[path[path.length - 1]];
  const step = path.length;

  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [path]);

  const go = (next: string) => {
    moved.current = true;
    setPath((p) => [...p, next]);
  };
  const back = () => {
    moved.current = true;
    setPath((p) => (p.length > 1 ? p.slice(0, -1) : p));
  };
  const reset = () => {
    moved.current = true;
    setPath(["start"]);
  };

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="not-prose my-8 rounded-lg border border-amber-200 bg-amber-50/60 p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">Diagnose it</p>
      <h3 id={`${id}-title`} className="mt-1 font-serif text-2xl text-navy-900 leading-snug">
        Window condensation decision tree
      </h3>

      <div className="mt-5 rounded-md border border-ink-200 bg-white p-5">
        <p className="text-xs font-semibold text-ink-600">
          {current.kind === "question" ? `Step ${step}` : "Most likely cause"}
        </p>
        <h4 ref={headingRef} tabIndex={-1} className="mt-1 font-serif text-xl text-navy-900 leading-snug focus:outline-none">
          {current.kind === "question" ? current.prompt : current.title}
        </h4>

        {current.kind === "question" ? (
          <>
            {current.help && <p className="mt-2 text-sm text-ink-700">{current.help}</p>}
            <ul className="mt-4 space-y-2">
              {current.choices.map((c) => (
                <li key={c.next}>
                  <button
                    type="button"
                    onClick={() => go(c.next)}
                    className="w-full rounded-md border border-navy-200 bg-navy-50 px-4 py-3 text-left text-base text-navy-900 hover:border-navy-400 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="mt-3 space-y-3 text-base text-ink-800 leading-relaxed">
              {current.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {current.links && current.links.length > 0 && (
              <ul className="mt-4 space-y-1 text-sm">
                {current.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} className="text-navy-700 underline decoration-amber-500 hover:text-navy-900">
                        → {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-navy-700 underline decoration-amber-500 hover:text-navy-900">
                        → {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {step > 1 && (
          <div className="mt-5 flex flex-wrap gap-3 border-t border-ink-200 pt-4">
            <button
              type="button"
              onClick={back}
              className="rounded-md border border-ink-300 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-ink-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={reset}
              className="rounded-md px-4 py-2 text-sm font-semibold text-navy-700 underline decoration-amber-500 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              Start over
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
