# Build plan — free scope-of-work sheet and change-order form

Written by Fable, 22 Dec 2026. Builder: Opus. Reviewer: Fable (before merge).

## Why
Ken, 22 Dec 05:43 ET: "yes" to building free homeowner forms. He is parking PrintReadyForms.com. Its contractor estimate pack is written for contractors; FixItReal's reader is the homeowner receiving the estimate (see `docs/printreadyforms-homeowner-products.md`). Several pages here send readers to that paid pack for a scope sheet and a change-order form. Replace those with two free files written for the homeowner.

No new page, no new URL, no title/H1/canonical/schema change, no new article. HomeRepairPlanner gets an Excel quote comparison sheet in its own PR; this PR touches FixItReal only.

## Files to create
1. `public/downloads/scope-of-work-sheet.pdf`
2. `public/downloads/change-order-form.pdf`
3. `scripts/build-homeowner-forms.py` (Python, reportlab) that writes both. Not part of the npm build; the PDFs are committed.

Both: US Letter, portrait, black on white with one navy accent for headings (match the site's navy), generous writing lines, prints cleanly in greyscale. Fillable (AcroForm text fields and checkboxes) so they can be typed or printed and handwritten. PDF title metadata set; author "FixItReal". Footer on every page: "Free to use and share · fixitreal.com" and page number. No prices, no sample names, no logos of anyone else. Read the result as rendered images before committing: no clipped text, no overlapping fields, no stray punctuation.

### Scope-of-work sheet (1 to 2 pages)
Title: "Scope of work — give the same sheet to every contractor". One line under it: "Quotes only compare when they price the same job. Fill this in once, hand a copy to each bidder, and ask them to price exactly this."
Sections, in order:
- Job: homeowner name, property address, phone/email, date, best times for a site visit.
- What needs doing: 6 to 8 writing lines ("Describe the problem and the result you want, not the method").
- Existing equipment or materials: brand, model, size, age, fuel/voltage where relevant.
- What to include in your price (checkboxes): labor; all materials (list brand and model); permit and inspection fees; removal and disposal of old equipment/debris; patching and cleanup; code-required items found on the site visit (list each with its price).
- Please state in your quote: start date and duration; who does the work (own crew or subcontractor); labor warranty; manufacturer warranty; payment schedule; license number; proof of insurance; anything excluded.
- Access and site notes: 3 lines.
- Changes: "No extra work without a written, priced change order signed by the homeowner."
- Quote due date; contractor name / date received (for the homeowner's records).

### Change-order form (1 page)
Title: "Change order — nothing is added without a signed price".
- Project address; contractor; original contract/quote date; change order number.
- Description of the change (5 lines). Reason: checkboxes (homeowner request; hidden condition found; code requirement; material substitution; other).
- Price: original contract amount; previous change orders total; this change (+/−); new contract total. Plain entry fields, no calculation scripts.
- Schedule: days added or removed; new completion date.
- Payment for this change: when due.
- "Work on this change does not start until both parties sign."
- Signature and date lines: homeowner, contractor.
- Small print at the foot: "General template for homeowners. Not legal advice. Contract and change-order rules vary by state; for large jobs, have an attorney review your contract."

## Page edits
First read `node_modules/next/dist/docs/` guidance as AGENTS.md requires before touching code. Keep every edit inside the existing CTA block; do not rewrite surrounding copy.

Add one small component `src/components/marketing/FreeFormCTA.tsx` (model it on `ChecklistCTA`: plain `<a download>`; eyebrow "Free homeowner form"; props for title, description, one or two download links with labels). Register it wherever `PrintReadyFormsCTA` is registered for MDX (`src/components/content/ArticlePage.tsx`) and in `src/lib/ad-placement.ts` next to `PrintReadyFormsCTA` so ad spacing treats it the same.

Replace `PrintReadyFormsCTA` with `FreeFormCTA` in these places:
| Where | New content |
| --- | --- |
| `src/content/articles/advice/three-contractor-quotes.mdx` | Title "Hand all three contractors the same written scope." Description: quotes only compare when they price the same job; fill this sheet in once and give a copy to every bidder. Link: scope sheet. After the CTA add one sentence in the article body linking the HomeRepairPlanner worksheet for lining the quotes up: `https://www.homerepairplanner.com/compare-quotes` ("free quote comparison worksheet"), only if the article does not already link it. |
| `src/content/articles/advice/signs-of-overpriced-quote.mdx` | Title "If they won't itemize, itemize it for them." Links: scope sheet and change-order form. |
| `src/content/articles/diy-or-hire/garage-door-opener.mdx` | Title "Use a written scope, not a handshake." Keep the existing description's list of what to state; drop the sentence about a form you buy. Link: scope sheet. |
| `src/app/contractor-red-flags/page.tsx` | Title "Put the job in writing before anyone starts." Links: scope sheet and change-order form. |
| `src/app/tools/diy-or-hire/[job]/page.tsx` | Title "Get the quote in writing before approving." Link: scope sheet. Keep the existing `verdict !== "diy-recommended"` condition. |
| `src/app/page.tsx` (homepage, the block near line 763) | Title "Hiring a contractor? Start with a written scope." Links: both forms. Do not touch the hero or anything else on the homepage. |
| `src/app/home-inspection-repairs/page.tsx` | Remove the `PrintReadyFormsCTA` block; the free checklist CTA beside it stays. |

Leave alone: the two tool pages that link PrintReadyForms' free calculators (`diy-project-cost-tracker`, `home-renovation-cost-estimator`), the author page link, and the affiliate-disclosure wording (still accurate). Keep the `PrintReadyFormsCTA` component file.

Descriptions: one or two plain sentences, homeowner voice, no sales language, no claims about legal protection.

Update `docs/printreadyforms-homeowner-products.md`: add a dated line at the top that the scope sheet and change-order form were built as free downloads on 22 Dec 2026 and the paid-pack links were replaced.

## Checks before the PR
`npm run check-all` and `npm run build` (use whatever the repo's pre-merge routine is; read `docs/HANDOFF.md` if unsure). Confirm no route was added or removed (compare the build route list with `main`). Run the built site and curl both PDFs (200, `application/pdf`) and the seven edited pages; confirm no remaining link to `printreadyforms.com/product/` or `/category/` in `src`.

## Do not
No new page, no sitemap change, no change to Networx files or consent wording, affiliate links, hero, or any other article text. No new npm dependency. No merge: push branch `feat/free-homeowner-forms`, open the PR with `gh api repos/kenhoven-oss/fixitreal/pulls -f title=… -f head=feat/free-homeowner-forms -f base=main -f body=…` (GraphQL `gh pr` commands do not work here), and stop for the Fable review.
