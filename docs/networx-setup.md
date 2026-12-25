# Networx contractor-referral setup

Status: **live in production since 2026-11-11** (form ID 8224, set in Vercel).
Nothing Networx-related renders anywhere the two environment variables below
are unset: `/get-quotes` returns 404 in production without them and renders
with a placeholder on Vercel preview deployments. The "Go-live checklist"
further down is kept as the record of how the form was switched on.

## Operating facts confirmed by Networx (Josh Zlotnick, emails of 2026-11-30 and 2026-12-02)

- **Testing:** use zip code **00001** and nothing else. A real zip sends the
  request to real contractors. Three tests were submitted on 2026-11-25 with
  00001 on form 8224. Networx confirmed on 2026-12-02 that all three arrived,
  so the embedded form delivers; they were rejected for invalid phone numbers,
  which is expected for test leads. The form box going blank after a test
  submit is also expected for test leads, per Networx; what a real visitor
  sees after submitting has not been stated.
- **Sub-ID:** set on the form itself in the Networx dashboard. The hosted form
  carries two hidden tracking fields filled from the dashboard: `custom_id`
  (form 8224: `fixitreal`) and `source_id` (form 8224: `fixitreal.com`). They
  are what the Earnings report groups by. Networx confirmed on 2026-12-02
  that these identifiers are set only in the dashboard, one pair per form; a
  URL parameter is not the supported route, so none is sent. Reporting below
  site level therefore needs one dashboard form per source, wired here with
  `<NetworxQuoteForm formId="…" />`. Until then, submitted requests by page
  come from the `quote_form_submit` event below, and earnings are site-level. The loader's
  `f_id` parameter is the form design number, not a sub-ID; never set it.
- **No postback:** the embedded form sends nothing back to the page after a
  submit. `quote_form_submit` in Vercel Analytics is inferred from the form
  frame loading a second time (`src/lib/funnel-events.ts`); it counts
  submitted requests by page, not accepted or paid ones.
- **Reporting:** dashboard → Earnings. The "download to Excel" button at the
  top right of that page gives the per-lead detail. There is no reporting API
  for the embedded form.
- **Coverage and payouts:** dashboard → Integration Tools → Demand Request has
  the instructions for downloading the zip code coverage list.
- **Password:** changed by the account holder under Profile in the dashboard.
- **No prefill by URL (our own test, 2026-12-25, not confirmed by Networx):**
  tested with zip 00001 and not submitted, `api.networx.com/form.php` ignores
  `zipcode`, `zip`, `zip_code`, `postal_code`, `task_id` and `task` in the
  address, so a zip field of our own would make the visitor type it twice.

## What was built

| Piece | Where | Notes |
|---|---|---|
| Config + guard-rails | `src/lib/networx.ts` | Validates env vars; everything off by default. Unit tests in `tests/networx-config.test.ts`. |
| Embedded form | `src/components/leadgen/NetworxQuoteForm.tsx` | Reproduces Networx's standard embed (`#nx_form` + `api.networx.com/iframe.php?aff_id=…&aff_to_form_id=…`). Injected on mount so it survives client-side navigation. |
| TCPA consent language | `src/components/leadgen/TcpaConsent.tsx` | Names **Networx Systems, Inc. and its Partners** (linked to `https://www.networx.com/third-party-contractors`) and covers calls + texts via automated technology. Server-rendered. |
| Quote page | `src/app/get-quotes/page.tsx` | Disclosure box → form → consent → "what happens next" → DIY alternative. `noindex,follow`; not in the sitemap. |
| Privacy policy | `src/app/privacy/page.tsx` | New "Contractor quote requests" section (`#quote-requests`); wording switches from "not yet active" to live automatically. |
| Affiliate disclosure | `src/app/affiliate-disclosure/page.tsx` | Contractor-referrals bullet switches wording the same way. |
| In-article CTA | `src/components/marketing/QuoteRequestCTA.tsx` | Renders nothing until the form is live. Place only after the "hire a pro" verdict in cost / DIY-or-hire articles, never near safety steps. |
| Homepage quote box | `src/components/leadgen/HomeQuoteBox.tsx` | Job picker under the trust bar (added 2026-12-25). `HomeQuotePicker.tsx` loads the form, consent text and call line in place only after the button is pressed; `src/lib/home-quote-jobs.ts` maps each job to its form ID. |

## What the signed agreement requires of us

Signed 2026-11-09 (Marketing Services Agreement V202609, Insertion Order,
Exhibit A Compliant Traffic Guidelines; PandaDoc ref WBQ9S-AQRCK-9YMTF-9WUB7).
The parts that touch the site or day-to-day operation:

- **Consent disclosure** (MSA §6, Exhibit A §3) must name Networx and its
  Buyers (inline or via a prominent hyperlinked list), cover phone, text and
  email including automated technology, authorize ATDS / prerecorded
  telemarketing texts to the number provided, say consent is not a condition
  of purchase, and disclose purposes and the consumer's opt-out, revocation
  and deletion rights. No pre-checked boxes or buried disclosures.
  → `TcpaConsent.tsx` + the privacy policy's "Contractor quote requests" section.
- **Records** (MSA §7): keep the exact consent language presented, with
  timestamps/IP/user agent, for 5 years, and produce it within 5 business
  days on request. Git history holds every version of the page and wording;
  `TCPA_CONSENT_VERSION` is stamped on the page. Timestamps, IP and
  TrustedForm for each lead are captured inside Networx's own iframe — get
  Josh to confirm in writing that the embedded form satisfies the TrustedForm
  and record-keeping requirement, since contractually it is our obligation.
- **Opt-outs / complaints** (MSA §5): notify Networx within 3 business days of
  any do-not-contact, deletion request, complaint or legal demand we receive,
  and act on it. The privacy policy tells readers to email hello@fixitreal.com;
  forward anything that arrives to Josh / Legal@networx.com the same day.
- **Prohibited copy** (Exhibit A §1–2): no "free installation", "pre-screened",
  "licensed and insured", "#1 rated", "guaranteed savings", "apply now",
  "qualify", rebate / grant / government-program language, urgency or scare
  tactics, and nothing that disparages contractors. Networx may demand copy
  changes at any time; keep CTA wording plain.
- **Exclusivity** (MSA §5): a request submitted through Networx cannot be
  sent to any other lead service.
- **Invoicing** (MSA §4): *we* invoice Networx monthly by the 15th for the
  previous month's accepted leads; they pay within 30 days. Chargebacks for
  non-compliant leads up to 60 days (2 years for consent defects). Disputes
  within 30 days or waived.
- **Changes** (MSA §14): tell Networx in advance before adding a new source,
  e.g. putting the form on another site. HomeRepairPlanner.com was approved
  by Josh in writing on 2026-11-11 ("I've added this site as well") and runs
  form 8225.
- **Housekeeping**: the signed IO lists the legal address as Green Cove
  Springs, FL 23043 — 23043 is a Virginia zip code (Green Cove Springs is
  32043). Ask Josh to correct it on the next IO.

## Compliance program

The written program the MSA requires lives in `docs/compliance/`:
`networx-compliance-program.md` (policies, training, monitoring, investigation),
`consumer-request-procedure.md` + `consumer-request-log.csv` (3-business-day opt-out handling),
`invoice-procedure.md` + `invoices/ledger.csv` (invoice by the 15th), `consent-language-log.md`
(every wording version and Networx's approval), `training-log.md`, `monitoring-log.md`, and
`evidence/` for screenshots and approval emails. `npm run check-networx-copy` is the automated control.

## Go-live checklist

1. **Reply to Josh** with the contact info and PayPal email (the agreement is
   signed as Kenneth Hoven, individual, so use that as the "company name"
   unless you want it under a business entity — that would need a new IO).
2. **Send Networx the consent language for approval.** Open the Vercel preview
   deployment for this branch, go to `/get-quotes`, and send Josh a screenshot
   of the "Consent to be contacted" box (or the preview link). Do not go live
   before he confirms it.
3. **Get the IDs from the dashboard.** Once the account is open, create a
   general home-repair form in the Networx dashboard. Copy the `aff_id`
   (32 hex characters) and `aff_to_form_id` (number) from the embed code it
   gives you.
4. **Set the env vars in Vercel** (Production, and Preview if you want the live
   form on previews):
   - `NEXT_PUBLIC_NETWORX_AFF_ID`
   - `NEXT_PUBLIC_NETWORX_FORM_ID`
5. **Redeploy.** `/get-quotes`, the privacy and disclosure wording, and the
   in-article CTA all switch on together.
6. **Verify production:** open `/get-quotes`, confirm the Networx iframe loads,
   and submit one test request with zip code **00001** (Networx's test zip; a
   real zip reaches real contractors). Then check the Earnings export in the
   Networx dashboard, or ask Josh, to confirm it was logged.
7. **Then place the CTA** in the top cost / DIY-or-hire articles (one per
   article, after the verdict). Keep it off tools, calculators, the homepage
   and policy pages, consistent with the AdSense placement rules.
   (Homepage rule superseded 2026-12-25: the homepage now has one quote box,
   see compliance program §2.3. Tools, calculators and policy pages unchanged.)

## Per-trade forms

Networx issues one form ID per form. If they give you trade-specific forms,
pass the ID per placement: `<NetworxQuoteForm formId="3001" />`. The default
form ID from the env var is used otherwise. Only one form can render per page
because Networx's loader keys off the fixed element id `nx_form`.

## Changing the consent wording

Networx checks the exact phrase and link. If the wording in `TcpaConsent.tsx`
is changed, re-send a screenshot to Networx before deploying.

## Referral call line (added 2026-12-03)

Networx forwards calls to (804) 886-1567 and pays for them like leads (simple
forwarding, not the ping/post pay-per-call API). Josh Zlotnick confirmed by
email on 2026-12-03 that the number is assigned to this account, may be shown
directly on our pages, is answered 24/7/365, and that the only requirement is
to tell callers they are reaching a referral service, not a home improvement
pro.

- Number and switch: `src/lib/networx.ts` (`NETWORX_CALL_NUMBER_*`,
  `networxCallsEnabled`). On by default; set `NEXT_PUBLIC_NETWORX_CALLS=off`
  in Vercel and redeploy to hide it everywhere.
- Display: `src/components/leadgen/NetworxCallLine.tsx` — the referral-service
  statement and referral-fee note sit directly under the number. Keep them
  there.
- Where it shows: wherever the quote CTA box (`QuoteRequestCTA`) already
  appears — articles and the hub pages — plus the homepage quote box once it
  is opened (since 2026-12-25; it replaced the homepage hub box), the inline
  quote section and `/get-quotes`. Not in the header or footer, not
  on tools, calculators or policy pages, never beside safety instructions.
- Tracking: taps fire the `quote_call_click` analytics event. Paid calls are
  reported only in the Networx dashboard.
