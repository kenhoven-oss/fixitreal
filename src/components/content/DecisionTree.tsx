"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export type Choice = { label: string; next: string };
export type QuestionNode = { kind: "question"; prompt: string; help?: string; choices: Choice[] };
export type ResultNode = {
  kind: "result";
  title: string;
  body: string[];
  links?: Array<{ href: string; label: string }>;
};
export type TreeNode = QuestionNode | ResultNode;

/**
 * Generic step-by-step diagnosis widget. Tree data lives in the wrapper
 * components (CondensationDecisionTree, FurnaceColdAirDecisionTree) because
 * next-mdx-remote drops object props written in MDX.
 *
 * ACCESSIBILITY
 * - Each step is a real heading; focus moves to it when the step changes so
 *   keyboard and screen-reader users land on the new question.
 * - Choices are native <button>s in a list; Back and Start over are always
 *   reachable by keyboard.
 * - Without JavaScript the first question renders but nothing advances; the
 *   article body covers every branch in prose, so no content is lost.
 */
export function DecisionTree({ title, tree }: { title: string; tree: Record<string, TreeNode> }) {
  const id = useId();
  const [path, setPath] = useState<string[]>(["start"]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const current = tree[path[path.length - 1]];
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
        {title}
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
