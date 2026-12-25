"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { track } from "@vercel/analytics";
import { NetworxQuoteForm } from "@/components/leadgen/NetworxQuoteForm";
import { HOME_QUOTE_JOBS, homeQuoteFormId, homeQuoteJobValue } from "@/lib/home-quote-jobs";

type HomeQuotePickerProps = {
  /** Server-rendered paragraph shown above the form. */
  intro: ReactNode;
  /** Server-rendered TcpaConsent, shown directly under the form. */
  consent: ReactNode;
  /** Server-rendered NetworxCallLine. */
  callLine: ReactNode;
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-700";

/**
 * Interactive part of HomeQuoteBox. The Networx form is mounted only after
 * the button is pressed, so a plain homepage visit requests nothing from
 * Networx. Changing the job while open remounts the form (key = form ID).
 * Pressing the button again never closes the box, so nothing typed is lost.
 */
export function HomeQuotePicker({ intro, consent, callLine }: HomeQuotePickerProps) {
  const [selected, setSelected] = useState("");
  const [open, setOpen] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const formId = homeQuoteFormId(selected);

  useEffect(() => {
    if (open) regionRef.current?.focus();
  }, [open]);

  const handlePress = () => {
    try {
      track("quote_cta_click", {
        placement: "home-quote-box",
        page: window.location.pathname,
        job: homeQuoteJobValue(selected),
      });
    } catch {
      /* analytics must never block the form */
    }
    if (open) regionRef.current?.focus();
    else setOpen(true);
  };

  return (
    <div className="rounded-xl border-2 border-amber-500 bg-white p-5 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Hiring it out?</p>
      <h2 id="home-quote-heading" className="mt-2 font-serif text-2xl md:text-3xl text-navy-900 leading-tight">
        Looking for a local contractor?
      </h2>
      <p className="mt-3 text-ink-700 leading-relaxed">
        Tell us the job to request quotes through Networx, a referral service. No charge, no obligation.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="home-quote-job" className="sr-only">
          What do you need done?
        </label>
        <select
          id="home-quote-job"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className={`min-h-11 w-full min-w-0 rounded-md border border-ink-500 bg-white px-3 py-2 text-base text-navy-900 sm:flex-1 ${focusRing}`}
        >
          <option value="">What do you need done?</option>
          {HOME_QUOTE_JOBS.map((job) => (
            <option key={job.value} value={job.value}>
              {job.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={handlePress}
          aria-expanded={open}
          aria-controls="home-quote-details"
          className={`min-h-11 w-full cursor-pointer rounded-md bg-action px-6 py-3 text-base font-bold text-white transition-colors hover:bg-action-hover sm:w-auto sm:shrink-0 ${focusRing}`}
        >
          Find contractors
        </button>
      </div>

      <p className="mt-3 text-xs text-ink-600 leading-relaxed">
        We earn a referral fee when you submit a request. It never changes which contractors you are matched with, and
        FixItReal has not vetted them.
      </p>

      <div
        id="home-quote-details"
        ref={regionRef}
        role="region"
        aria-labelledby="home-quote-heading"
        tabIndex={-1}
        hidden={!open}
        className={`mt-6 scroll-mt-32 ${focusRing}`}
      >
        {open && (
          <>
            {intro}
            {/* On phones the form takes back most of the card's side padding:
                Networx's frame clips and scrolls when it is narrower than about
                326px (see NetworxQuoteForm). */}
            <div className="mt-6 -mx-4 sm:mx-0">
              <NetworxQuoteForm
                key={formId ?? "off"}
                placement="home-quote-box"
                formId={formId ?? undefined}
              />
            </div>
            {consent}
            {callLine}
          </>
        )}
      </div>
    </div>
  );
}
