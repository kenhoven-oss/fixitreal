# Build plan: category Networx forms, quote CTA, forms on water and electrical pages

Fable, 22 Dec 2026. Tasks 1, 2 and 5 of `docs/FABLE_STRATEGIC_REVIEW_2026-12-22.md`. Opus builds on one branch, `feat/networx-forms-cta`; Fable checks the branch; Opus merges and deploys.

## Why
December: 9 Networx leads, 5 unmatched (no buyer in that ZIP for the task the visitor picked), 1 matched ($14). Both live forms show all 43 categories. Value per submitted lead: water restoration $53, mold $36, electrical panel $12, drywall $10, plumbing $3–6. Only 193 of ~2,500 monthly visitors scroll to a form; 11 touch it.

## Part A — Networx account (browser, Ken's Chrome, affiliates.networx.com → Integration Tools → Forms)
Create three forms with "Add Form" on the middle template under "Choose New Form" (the one titled "Get Free Quotes from Approved Local Contractors", the same style as forms 8224 and 8225). For each: Customize Title, Custom ID `fixitreal`, Source ID `fixitreal.com`, "Uncheck all", then check only the categories listed, Save Form, and read the new `aff_to_form_id` from the embed code shown after saving.

| Key | Title | Categories to check |
|---|---|---|
| water | Get quotes for water damage, leaks and mold | Restoration/Remediation; Mold Remediation; Plumbing |
| electrical | Get quotes from local electricians | Electrical |
| drywall | Get quotes for drywall repair | Drywall |

Do not open, edit or save forms 8224 or 8225. Do not submit a lead. Do not change anything else in the account. Report the three new form IDs.

## Part B — Code (`kenhoven-oss/fixitreal`)
1. **Per-page form selection.** Add `networxForm: z.enum(["water","electrical","drywall"]).optional()` to the article front-matter schema (`src/lib/articles.ts`). Add `src/lib/networx-forms.ts` exporting `NETWORX_FORM_IDS: Record<"water"|"electrical"|"drywall", string | null>` (all `null` until Part A reports; a `null` falls back to `NEXT_PUBLIC_NETWORX_FORM_ID`). `NetworxQuoteForm` and `InlineQuoteSection` accept an optional `formId` and pass it as `aff_to_form_id`. Validate against `NETWORX_FORM_ID_PATTERN`. Add `data-form` on the container so events can tell forms apart; include `form` in `quote_form_view` / `quote_form_interact` event properties.
2. **Quote CTA near the price box.** On every `/costs/*` article that has `inlineQuoteForm: true`, render one button "Get 3 free quotes" directly under the quick-answer price box (the first `QuickAnswer` or price callout; find the existing component), scrolling to the inline form's anchor. Use the existing `QuoteCtaLink` so `quote_cta_click` fires with `placement: "price-box"`. On `/costs/*` articles without an inline form, the same button links to `/get-quotes`. Not on `/emergency-repairs/*`, not inside safety steps, not on `ymyl: true` advice pages. Respect `NETWORX_FORM_ENABLED`: nothing renders when the form is off.
3. **Form type per page** (front matter only; no body text changes):
   - `networxForm: water`: `costs/ceiling-water-damage-repair-cost`, `costs/professional-leak-detection-cost`, `advice/black-mold-in-house`, `advice/water-in-basement-after-rain`, `advice/water-leak-detection`, `emergency-repairs/water-leaking-from-ceiling`, `emergency-repairs/roof-leak-what-to-do-first`, `advice/frozen-pipes-what-to-do`, `advice/ice-dam-leaking-into-house`, `what-is-this/valve-near-water-heater`, `advice/seized-water-shutoff-valve`.
   - `networxForm: electrical`: `costs/smoke-detector-replacement`, `costs/electrician-service-call`, `costs/electrician-hourly`, `advice/exterior-outlet-no-gfci`, `diy-or-hire/gfci-outlet`, `advice/federal-pacific-stab-lok-panel`, `advice/no-main-disconnect-electrical-panel`, `advice/open-knockouts-electrical-panel`, `advice/unlabeled-electrical-panel-fix`, `emergency-repairs/outlet-smoking`.
   - `networxForm: drywall`: `costs/drywall-patch-cost`.
4. **Add the inline form** (`inlineQuoteForm: true`) to pages that have none: `advice/water-leak-detection`, `what-is-this/valve-near-water-heater`, `advice/seized-water-shutoff-valve`, `advice/exterior-outlet-no-gfci`, `diy-or-hire/gfci-outlet`, `costs/electrician-hourly`. The placement engine (`src/lib/ad-placement.ts`) decides where; keep its rules. If a page's `check-all` placement test fails (form would land inside a safety step), leave that page without the form and list it in the report.
5. **Tests.** Unit test: form ID resolution (page key → ID → env fallback → off). Placement tests already in `check-all` must pass. Add the new pages to whatever list `check-all` uses for the inline form.

## Rules
- Content measurement windows: no body-text edits on the eight pages changed 21–22 Dec. Front matter and template-level layout changes are allowed because they apply to every page equally.
- Do not change `TcpaConsent.tsx`, URLs, canonicals, the sitemap or `/get-quotes`.
- Checks before merge: `npx tsc --noEmit`, `npm run lint`, unit tests, `npm run build`, `npm run check-all`; `git checkout docs/content-qa-report.md` afterwards. Sitemap URL count stays 351.
- Preview: open five pages on the Vercel preview (one per form type, one emergency page, one page without a form) and confirm the button, the anchor scroll, the form load and the `aff_to_form_id` in the iframe script URL.

## Success measures (28 days after release, from Vercel events and the Networx earnings page)
Form interactions per 1,000 visits 4 → 10+; form views on the six newly covered pages 0 → 150+; unmatched share of Networx leads under 30%; matched leads per month 1 → 4+.
