/**
 * Helpers for the quote-funnel analytics events (Vercel Web Analytics custom
 * events). Event properties are limited to page paths, placement labels,
 * Networx form IDs (`form`, on the quote_form_* events), the homepage quote box choice (`job`, on
 * quote_cta_click: water, electrical, drywall or other) and calculator slugs — never anything a visitor typed. The Networx form itself
 * is a cross-origin iframe, so nothing entered in it is readable here anyway.
 *
 * Events:
 *   quote_cta_click     a link or button that leads to a quote form was clicked
 *                       (homepage quote box: placement "home-quote-box" plus `job`)
 *   quote_call_click    the Networx referral phone number (tel: link) was tapped
 *   quote_form_view     a quote form was at least half visible on screen
 *   quote_form_loaded   Networx's iframe was inserted into the page
 *   quote_form_interact the visitor clicked or tapped inside the Networx form
 *   quote_form_submit   the visitor submitted the Networx form (see below)
 *   calculator_click    a link to a Home Repair Planner calculator was clicked
 *
 * quote_form_submit is inferred, not reported by Networx. Networx confirmed
 * on 2026-11-30 that the embedded form sends no postback to the host page.
 * What the page can see is the frame element's own `load` event: it fires
 * once when the form is displayed and again only if the frame navigates.
 * Every link inside the form opens in a new tab, so the frame navigates only
 * when the visitor presses the submit button and the fields pass Networx's
 * validation. The event therefore means "a request was submitted from this
 * page". It does not mean Networx accepted or paid for the request; accepted
 * leads and earnings are reported only in the Networx dashboard (Earnings,
 * and its Excel export).
 */

/**
 * Returns a handler for the Networx frame's `load` event that calls
 * `onSubmit` once, on the second load. The first load is the form being
 * displayed; the second is the frame navigating after a submit. Any later
 * load (a redirect after the submit) is ignored. Attach the handler as soon
 * as the frame is inserted so the first load is counted.
 */
export function createFrameSubmitDetector(onSubmit: () => void): () => void {
  let loads = 0;
  return () => {
    loads += 1;
    if (loads === 2) onSubmit();
  };
}

const CALCULATOR_HOSTS = new Set(["homerepairplanner.com", "www.homerepairplanner.com"]);

/** Slug of the Home Repair Planner calculator an href points at, or null. */
export function calculatorSlugFromHref(href: string | null | undefined): string | null {
  if (!href) return null;
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (!CALCULATOR_HOSTS.has(url.hostname.toLowerCase())) return null;
  const match = /^\/calculators\/([a-z0-9-]+)\/?$/.exec(url.pathname);
  return match ? match[1] : null;
}
