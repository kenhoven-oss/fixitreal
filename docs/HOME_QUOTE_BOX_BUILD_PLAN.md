# Build plan: homepage quote box (job picker, form opens in place)

Fable, 25 Dec 2026. Ken, 25 Dec 08:34 ET: "do what is best". Opus builds on branch `feat/home-quote-box`, opens a pull request and stops. Fable checks the branch and the preview. **No merge and no production deploy until Ken has sent the written notice to Networx** (compliance program §2.6); Fable gives the go.

**Update, 25 Dec 09:19 ET:** Ken decided not to email Networx ("I don't want to email josh") and instructed the release ("make it live", "deploy"). Released without the notice. The records say so: the §2.3 sentence and the monitoring-log row below were written to state that no notice was sent, not the wording first planned in section 6.

## Why
27 Nov to 24 Dec (Vercel Analytics): homepage 318 of about 6,100 pageviews, 280 visitors. The quote panel on the homepage (`QuoteRequestCTA placement="hub-home"`, fourth block down) has 0 recorded clicks. Site-wide 229 visitors saw a Networx form and 10 touched it. The default form 8224 is one step with six fields and a 364-item service list. Ken wants a quote box near the top of the homepage. A ZIP field of our own is not possible yet: tested 25 Dec with zip 00001 (not submitted), `api.networx.com/form.php` ignores `zipcode`, `zip`, `zip_code`, `postal_code`, `task_id` and `task` in the address. So the first step is a job picker, and the Networx form opens inside the same box, where the visitor types the ZIP once.

## What to build

### 1. Job list (`src/lib/home-quote-jobs.ts`, pure, unit-tested)
Four choices, in this order. `formKey` is a key of `NETWORX_FORM_IDS` in `src/lib/networx-forms.ts`; `undefined` means the default form.

| value | Label shown | formKey |
|---|---|---|
| `water` | Plumbing, a leak, water damage or mold | `water` |
| `electrical` | Electrical work | `electrical` |
| `drywall` | Drywall repair | `drywall` |
| `other` | Something else | (default form) |

Export the list and a function that returns the Networx form ID for a value through the existing `resolveNetworxFormId`. No selection behaves as `other`. Returns null when the form is off.

### 2. Component (`src/components/leadgen/HomeQuoteBox.tsx`)
It lives in `src/components/leadgen/` so `check-networx-copy` treats it as a strict surface. Gate it with the existing `quotePageVisible()` from `src/lib/networx.ts`: in production it renders only while the Networx form is on; on preview and local builds it always renders so it can be reviewed, and with the form off the open state shows `NetworxQuoteForm`'s own placeholder. A server component wraps a small client component; `TcpaConsent` and `NetworxCallLine` are passed in as rendered nodes so their text is server-rendered as it is everywhere else.

Closed state, exact copy:
- Eyebrow: `Hiring it out?`
- `h2`: `Looking for a local contractor?`
- Line: `Tell us the job to request quotes through Networx, a referral service. No charge, no obligation.`
- A real `<select>` with a visible-to-screen-readers `<label>` "What do you need done?", first option "What do you need done?" (empty value), then the four choices. 16px text so phones do not zoom.
- A real `<button type="button">`: `Find contractors`
- Small print directly under the controls: `We earn a referral fee when you submit a request. It never changes which contractors you are matched with, and FixItReal has not vetted them.`

Open state (after the button is pressed; pressing with no job chosen opens the default form):
- The box grows in place. No navigation, no new URL, no query string, no hash.
- In this order: one short paragraph reusing the three links from `InlineQuoteSection` ("How the matching works" to `/get-quotes`, "affiliate disclosure", "check license, insurance and references yourself" to `/contractor-red-flags`); `<NetworxQuoteForm placement="home-quote-box" formId={...} />`; `<TcpaConsent action="clicking the submit button in the form above" />`; `<NetworxCallLine placement="home-quote-box-call" />`.
- The Networx script must not load before the press. Nothing from `api.networx.com` is requested on a plain homepage visit.
- Changing the job while open swaps the form (remount `NetworxQuoteForm` with a `key` of the form ID).
- Accessibility: the button carries `aria-expanded` and `aria-controls`; after opening, focus moves to the opened region (a heading or the region itself with `tabIndex={-1}`); everything works by keyboard; focus rings stay visible. Nothing changes on focus alone.
- Only one Networx form may exist on a page (`#nx_form`). The homepage has no other.

Look (Ken's choices, 25 Dec):
- White card, 2px orange outline (`border-amber-500`), rounded like the site's other cards, navy serif heading, eyebrow in the site's usual `text-amber-700` uppercase style.
- Button: pure blue, white bold text, at least 44px tall. Add two theme tokens to `src/app/globals.css` under `@theme`: `--color-action: #0000FF;` and `--color-action-hover: #0000CC;`, and use `bg-action hover:bg-action-hover`. White on `#0000FF` is 8.6:1. Blue is used for nothing else on the site; keep it that way.
- Desktop: select and button on one row. Phone: stacked, button full width.

### 3. Homepage (`src/app/page.tsx`)
- Insert the box in its own `Section` directly after `<TrustBar />` and before "What repair are you dealing with?". Background `bg-ink-50` so it sits on the same surface as the section below; small vertical padding.
- Remove the old block `<Section padding="sm" size="lg"><QuoteRequestCTA placement="hub-home" className="my-0" /></Section>`. One quote block on the homepage, not two. `QuoteRequestCTA` itself stays for article pages.
- Do not touch the hero, the trust bar, the title, the H1, metadata, JSON-LD or any other section.

### 4. Tracking (Vercel Analytics, same style as `QuoteCtaLink`)
- On the button press: `quote_cta_click` with `{ placement: "home-quote-box", page, job }` where `job` is the value (`water`, `electrical`, `drywall`, `other`). Never send anything typed.
- The form events come from `NetworxQuoteForm` with `placement: "home-quote-box"`. Update the event notes in `src/lib/funnel-events.ts` to mention the `job` property.

### 5. Public disclosure sentence (`src/app/affiliate-disclosure/page.tsx`)
The sentence "The form is shown only on pages where the reader has already decided the job needs a contractor, never beside safety instructions, and the fee never changes what we write." would no longer be exact. Replace it with:

`The form is shown only where the reader has already decided the job needs a contractor (on hire-a-pro pages, or on the homepage after you choose a job and ask for it), never beside safety instructions, and the fee never changes what we write.`

Change nothing else on that page, and nothing in `privacy`, `terms` or `TcpaConsent.tsx`. If any other public sentence says the form exists only on `/get-quotes` or only on article pages, do not edit it: list it in the report.

### 6. Compliance records
- `docs/compliance/networx-compliance-program.md`: version line becomes `**Version:** 1.1 — 2026-12-25 (homepage quote box added to §2.3). Review at least annually and whenever the MSA, Exhibit A, or Applicable Law changes.` In §1 the first bullet says the form is rendered on `/get-quotes`; make it "on `/get-quotes`, inline on selected hire-a-pro articles, and inside the homepage quote box after the visitor asks for it". Replace §2.3 with:

  `The form and its CTA appear where a reader has already decided to hire a professional (cost articles, DIY-or-hire verdicts, the /get-quotes page) and, since 2026-12-25, in one quote box on the homepage below the hero and trust bar. That box shows a job picker and a button; the Networx form and the full consent disclosure load inside the box only after the visitor presses the button. Never beside safety instructions, inside calculators or tools, or on policy pages — the same rules as display advertising. Networx was told of the homepage placement in writing before it went live (monitoring-log.md).`

- `docs/compliance/monitoring-log.md`: add a row at the top of the table, same nine columns, dated 2026-12-25, type "Change note (homepage quote box; not a monthly check)", checked by "Claude, on Kenneth Hoven's instruction". Findings cell: the placement change, the removed panel, consent block version 2026-11-09 unchanged, the affiliate-disclosure sentence, the prefill test result above, and the words `Written notice to Networx (Josh Zlotnick): SENT DATE TO BE FILLED BEFORE MERGE`. Fable fills that in.
- `docs/networx-setup.md`: one row in "What was built" for `HomeQuoteBox.tsx`, and one bullet under the operating facts recording the 25 Dec prefill test.
- Update the stale comment in `QuoteRequestCTA.tsx` only if it mentions the homepage.

### 7. Tests
- Unit test for the job list: four values in order; each value resolves to the expected form ID when the form is on (water 8414, electrical 8415, drywall 8416, other and empty to the default ID); everything resolves to null when the form is off.
- A source-level test that `src/app/page.tsx` renders `HomeQuoteBox` once and no longer contains `placement="hub-home"`.

## Rules
- `AGENTS.md`: this is Next.js 16. Read the relevant guide in `node_modules/next/dist/docs/` before writing component code.
- Do not change `TcpaConsent.tsx`, `TCPA_CONSENT_VERSION`, `/get-quotes`, `NetworxQuoteForm`'s loading behaviour, URLs, canonicals or the sitemap. Sitemap URL count stays as on `main` (352 on 25 Dec; the 351 first written here was out of date).
- No Exhibit A phrases, no urgency, no screening or licensing assurances. Copy is exactly as written above.
- Do not submit a lead. Do not type a real ZIP into the Networx form. No test submission is needed.
- Checks before the pull request: `npx tsc --noEmit`, `npm run lint`, `npm run test:unit`, `npm run build`, `npm run check-all`; then `git checkout docs/content-qa-report.md` if the run rewrote it.
- Do not merge. Do not deploy to production.

## Preview checks (on the Vercel preview of the pull request)
1. Homepage at desktop width and at 390px: box sits under the trust bar; hero unchanged; old navy panel gone.
2. Before the press: no request to `api.networx.com`.
3. Press with each job: the form loads inside the box, and the frame's `aff_to_form_id` is 8414, 8415, 8416, and 8224 for "Something else" and for no choice.
4. Consent text is directly under the form and shows version 2026-11-09. Call line present.
5. Keyboard only: Tab to the select, choose, Tab to the button, Enter opens, focus lands in the opened region.
6. One article page with an inline form and `/get-quotes` still work as before.

Report: pull request link, preview link, the check results, the six preview checks with what was seen, and anything that could not be verified.

## After release (Fable)
Screenshot of the live box (closed and open) into `docs/compliance/evidence/`. Read after 28 days: `quote_cta_click` with `placement: "home-quote-box"` against homepage visitors (pass mark 5%, about 14 people), and form interactions from that placement. If it passes, the same box goes onto cost and hire-a-pro pages, after the 19 Jan read of the 22 Dec price-box change. HomeRepairPlanner gets its own version after its 11 Jan check.
