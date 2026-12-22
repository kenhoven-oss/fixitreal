# Water damage and mold pages: lead plan

Written 21 December 2026 (Eastern) by Fable, the planner. Repo `main` at `d26c4ae`. Ken approved the goal on 21 December 2026 ("do all the work but have fable check"). Opus builds from this file; Fable checks the built branch before any merge.

## 1. What the evidence says

- **The limit is traffic, not forms.** Google, 23 Sep to 21 Dec 2026: the water and mold pages in the query table (eight URLs with query rows; 1,127 is the tool's total for the set) had 1,127 impressions and **0 clicks**. Vercel Analytics, 23 Nov to 21 Dec 2026, all sources: 52 visitors across the nine pages in this plan (stain 11, frozen pipes 8, ceiling cost 7, ceiling leak 6, mold 5, pipe burst 5, basement 4, roof leak 4, sewage 2). Some of those visits are our own checks.
- **The premise that three pages have no call to action is wrong.** `ArticlePage` injects a quote box into every US article: one at an early section boundary and one after Sources. Mold, basement, sewage and the stain page all have both today (mold, basement and sewage confirmed on the live pages; the stain page by simulation of the placement code). What they lack is the embedded form (`inlineQuoteForm: true`). The ceiling cost page, frozen pipes and the three emergency leak pages already have the form.
- **A site rule is being broken on live emergency pages.** The early box is placed by heading rules only. Live today: on `/emergency-repairs/gas-smell-in-house` the box sits **above "The first 60 seconds"**; on roof leak it sits between "The first 15 minutes" and "The next 15 minutes"; on sewage backup and smoking outlet it sits directly under the first-steps list. The compliance program (§2.3) and `docs/networx-setup.md` both say never beside safety instructions.
- **That box earns nothing where it is.** In the same 29 days there was no `quote_cta_click` or `quote_call_click` from any Emergency Repairs article (the only emergency-page click came from the site header).
- So: no form change here will show up in December's 8 leads. The work worth doing is (1) put the rule breach right, (2) make the one page with real impressions answer its queries and stop quoting unsourced prices, (3) one cheap form addition where a reader has plainly decided to hire.

## 2. Rulings

| Page | Form / call to action | Content |
|---|---|---|
| `/costs/ceiling-water-damage-repair-cost` | Keep the form. After the edits it sits between "What you're actually paying for" and "When mold remediation enters the bill" (ads on and off). | Edit: title, direct answer for "ceiling leak repair cost", sourced mold prices, insurance and mold claims that had no source. |
| `/advice/black-mold-in-house` | **No form.** The automatic slot falls above "Small cleanup or a job for a professional?", which is above the do-it-yourself verdict and the safety warning. Keep the two automatic boxes. | Edit: the "What it costs" section says FixItReal publishes no mold price, which is untrue; replace with a sourced figure. One FAQ added. |
| `/advice/water-in-basement-after-rain` | **Do nothing.** The box already sits between "When it really is a waterproofing job" and "Who to call", the right spot. Waterproofing pays $20 in 13% of ZIPs; the page's advice is to fix the outside first. | Do nothing. Seven days old, 12 impressions at position 10. |
| `/emergency-repairs/sewage-backup` | **Add the form after the article body** (`inlineQuoteForm: true`), same as the three sibling pages. The box under "First moves, in order" goes (rule A below). | Do nothing. |
| `/emergency-repairs/water-leaking-from-ceiling`, `roof-leak-what-to-do-first`, `pipe-burst-first-10-minutes` | Form after the body stays. In-body box removed (rule A). | Do nothing. |
| `/advice/frozen-pipes-what-to-do` | Do nothing. Form sits after the thawing steps, two sections clear of "Thaw it safely". | Do nothing. |
| `/what-is-this/ceiling-water-stain` | Do nothing. Box sits between "What you can check safely" and "When to stop and call a pro". | Do nothing here (see section 8). |

**Rule A (all ten Emergency Repairs pages): no quote box inside the article body.** The body of these pages is safety instruction from top to bottom, which is why the pillar is already ad-free. The box, the form and the call line come after the body: the form on the six pages with `inlineQuoteForm`, the end box on the other four. This replaces the 13 December decision to keep the early box on this pillar. A narrower rule (two finished sections above, never between timed steps) was tested on all ten pages; it still put the box between two urgent sections on the smoking outlet page, so the simple rule wins.

## 3. Sources opened on 21 December 2026

| Source | Page date | How read | Used for |
|---|---|---|---|
| EPA, A Brief Guide to Mold, Moisture and Your Home, `epa.gov/mold/brief-guide-mold-moisture-and-your-home` | Last updated 18 Feb 2026 | Raw page text | 10 sq ft rule, 24–48 hours, hiring a contractor, sewage, hidden mold, no painting over mold |
| CDC, Facts About Stachybotrys chartarum, `cdc.gov/mold-health/data-research/facts-stats/` | Updated 29 May 2024 | Browser (raw fetch refused, 403) | "All molds should be treated the same" for removal |
| HomeGuide, mold removal cost, `homeguide.com/costs/mold-removal-cost` | 5 Feb 2026 | Browser (raw fetch refused, 403) | $15–$30/sq ft; 10–100 sq ft $500–$1,500; 100–300 sq ft $1,500–$6,000; black mold row $2,000–$10,000; leaking pipe $150–$850; roof leak $150–$1,000 small, $3,000–$6,000 large; insurance note |
| Fixr, ceiling repair cost, `fixr.com/costs/ceiling-repair` | Updated 31 Jan 2025 | Raw page text | Ceiling leak $500–$2,000 (leak and ceiling together); water-damaged ceiling $200–$1,500 |
| Insurance Information Institute, `iii.org/article/which-disasters-are-covered-by-homeowners-insurance` | © 2026, no page date | Raw page text | Mold and lack of maintenance not covered; flood excluded |
| Insurance Information Institute, `iii.org/article/settling-insurance-claims-after-a-disaster` | © 2026, no page date | Raw page text | Contact the company immediately, ask how long you have; photograph; temporary repairs and receipts; no extensive permanent repairs before the adjuster |

Read but **not used**, because only a WebFetch summary was available (HomeAdvisor refused a raw fetch, and `docs/reference-library/README.md` rule 5 says a summary is not a source): HomeAdvisor ceiling repair and mold pages. The existing HomeGuide water-damage citation on the ceiling page was also read by summary only; it stays as it was and nothing new rests on it.

## 4. Edits

Two pull requests, in this order, each merged and smoke-tested alone. Set `updatedAt` to the Eastern date of the merge day if that is not 21 December (the sitemap's `lastmod` must be true).

### PR 1: Emergency pages (code, one frontmatter line, one log row)

**A1** `src/lib/ad-policy.ts` — append at the end of the file:

````ts

/**
 * Whether the quote box may be injected inside the article body.
 *
 * Emergency Repairs pages are safety instructions from the top of the body
 * to the bottom, the same reason the pillar carries no ads. The placement
 * planner only reads headings, and on 2026-12-21 it was found to have put
 * the box above "The first 60 seconds" on the gas smell page and between the
 * first two timed steps on the roof leak page. On this pillar the quote box,
 * the embedded form and the call line all wait until after the body. This
 * replaces the 2026-12-13 decision to keep the early box here.
 */
export function allowsInBodyQuoteCta(pillar: Pillar): boolean {
  return pillar !== "emergency-repairs";
}
````

**A2** `src/components/content/ArticlePage.tsx` — three replacements.

Old:

````text
import { adPolicyForPillar } from "@/lib/ad-policy";
````

New:

````text
import { adPolicyForPillar, allowsInBodyQuoteCta } from "@/lib/ad-policy";
````

Old:

````text
  // Emergency Repairs pages are first-ten-minutes safety content (ad-free
  // for the same reason, see ad-policy.ts): they keep the early box and its
  // call line, and take the form straight after the body instead (Fable
  // review, 2026-12-13).
````

New:

````text
  // Emergency Repairs pages are first-ten-minutes safety content (ad-free
  // for the same reason, see ad-policy.ts): nothing is injected into the
  // body there. The form goes straight after the body, and pages without
  // the form keep the end-of-article box (allowsInBodyQuoteCta, 2026-12-21;
  // replaces the 2026-12-13 decision to keep the early box).
````

Old:

````text
    networxConfig.formEnabled && usLeadPath && !inlineForm.inserted
      ? insertQuoteCtaTag(inlineForm.source)
````

New:

````text
    networxConfig.formEnabled && usLeadPath && !inlineForm.inserted && allowsInBodyQuoteCta(pillar)
      ? insertQuoteCtaTag(inlineForm.source)
````

**A3** `tests/ad-placement.test.ts` — change the import and append one test.

Old:

````text
import { adPolicyForPillar } from "../src/lib/ad-policy.ts";
````

New:

````text
import { adPolicyForPillar, allowsInBodyQuoteCta } from "../src/lib/ad-policy.ts";
````

Append at the end of the file:

````ts

test("no quote box inside the body of Emergency Repairs pages", () => {
  assert.equal(allowsInBodyQuoteCta("emergency-repairs"), false);
  for (const pillar of [
    "diy-or-hire",
    "costs",
    "advice",
    "home-inspection-repairs",
    "senior-home-safety",
    "what-is-this",
  ] as const) {
    assert.equal(allowsInBodyQuoteCta(pillar), true, pillar);
  }
});
````

**A4** `docs/compliance/monitoring-log.md` — insert as the first data row (newest first), with the deploy day's Eastern date:

````text
| 2026-12-21 | Change note (quote box placement; not a monthly check) | Claude, on Kenneth Hoven's instruction | Not changed | Not changed | No consumer requests on record | Not reviewed — the dashboard needs Ken's sign-in | n/a | Finding: the automatic quote box sat above the first-steps section on /emergency-repairs/gas-smell-in-house and beside the first steps on roof leak, sewage backup and smoking outlet, against §2.3 (never beside safety instructions). Fix: no quote box inside the body of any Emergency Repairs page; the form or end box, with the call line, follows the body. The embedded form was added after the body of /emergency-repairs/sewage-backup. Consent wording and TCPA_CONSENT_VERSION unchanged. |
````

**B1** `src/content/articles/emergency-repairs/sewage-backup.mdx`

Form after the article body. No wording change, so `updatedAt` stays (same rule as the link-only change in #163).

Old:

````text
updatedAt: "2026-12-11"
readingMinutes: 6
````

New:

````text
updatedAt: "2026-12-11"
inlineQuoteForm: true
readingMinutes: 6
````

### PR 2: Content (two articles)

File: `src/content/articles/costs/ceiling-water-damage-repair-cost.mdx`

**C1** — Title keeps the exact phrase it ranks best for and adds the exact phrase of the two largest queries.

Old:

````text
title: "Ceiling water damage repair cost in 2026"
description: "What ceiling water damage repair actually costs — patch jobs, full replacements, paint, popcorn texture, and the hidden costs (mold, insulation, framing)."
````

New:

````text
title: "Ceiling water damage and ceiling leak repair cost in 2026"
description: "Ceiling leak repair is two bills: fixing the leak and repairing the ceiling. 2026 costs for patches, full replacement, texture, wet insulation and mold."
````

**C2** — Date only. `inlineQuoteForm` stays as it is.

Old:

````text
updatedAt: "2026-06-14"
inlineQuoteForm: true
````

New:

````text
updatedAt: "2026-12-21"
inlineQuoteForm: true
````

**C3** — The old III link was the home page, which supports nothing.

Old:

````text
  - label: "Insurance Information Institute: water damage and your homeowners insurance"
    url: "https://www.iii.org/"
  - label: "HomeGuide: water damage repair cost data"
    url: "https://homeguide.com/costs/water-damage-restoration-cost"
````

New:

````text
  - label: "Insurance Information Institute: Which disasters are covered by homeowners insurance?"
    url: "https://www.iii.org/article/which-disasters-are-covered-by-homeowners-insurance"
  - label: "Insurance Information Institute: Settling insurance claims after a disaster"
    url: "https://www.iii.org/article/settling-insurance-claims-after-a-disaster"
  - label: "HomeGuide: water damage repair cost data"
    url: "https://homeguide.com/costs/water-damage-restoration-cost"
  - label: "HomeGuide: mold removal and remediation cost (February 5, 2026)"
    url: "https://homeguide.com/costs/mold-removal-cost"
  - label: "Fixr: ceiling repair cost (updated January 31, 2025)"
    url: "https://www.fixr.com/costs/ceiling-repair"
````

**C4** — FAQ 1. No source gives a 24 to 48 hour notice rule; III says contact the company immediately and ask how long you have.

Old:

````text
Call your insurer within 24–48 hours and document with photos before any cleanup."
````

New:

````text
Contact your insurer or agent right away, ask how long you have to file, and document with photos before any cleanup."
````

**C5** — FAQ 3. Removes two dollar figures that have no source.

Old:

````text
Painting over an active leak is the most expensive 'savings' in home repair — it traps moisture and turns a $300 stain into a $3,000 mold-and-framing job."
````

New:

````text
Painting over an active leak saves nothing: it traps moisture, and the stain and the damage behind it keep growing."
````

**C6** — FAQ 7 rewritten (the licensing, HVAC-spread and testing claims had no source) and one FAQ added for the top query.

Old:

````text
  - question: "Why is mold remediation so much more expensive than drywall repair?"
    answer: "Mold remediation is licensed work in many states and requires containment (plastic barriers, negative-pressure HEPA filtration), specialized PPE, careful disposal of contaminated materials, and post-remediation testing. The labor and equipment overhead is far higher than typical drywall work. Skipping containment spreads spores through the HVAC system, which becomes a whole-house problem instead of a localized one."
````

New:

````text
  - question: "Why is mold remediation so much more expensive than drywall repair?"
    answer: "A remediation crew contains the area, wears protective gear, removes and bags moldy material and dries what stays, which is more labor and equipment than a drywall patch. HomeGuide's published average is $15–$30 per square foot, or $500–$1,500 for 10–100 square feet (page dated February 5, 2026). Not every moldy ceiling needs a crew: EPA says that when the moldy area is under about 10 square feet, in most cases you can handle the job yourself."
  - question: "How much does it cost to fix a leak in the ceiling?"
    answer: "Two bills. Fixing the leak itself: HomeGuide puts a leaking pipe at $150–$850 and a small roof leak at $150–$1,000. Repairing the ceiling afterward: about $250–$500 for a small patch and $1,500–$3,500 for a full room. Fixr's cost guide (updated January 31, 2025) puts the two together at $500–$2,000. These are published national figures, not quotes."
````

**C7** — Quick answer. Removes the unsourced $500–$4,000+, $200–$2,500 and $3,000–$8,000; fixes 'all-in' next to 'billed separately'.

Old:

````text
- **With mold remediation** (visible growth): add **$500–$4,000+**
- **Source repair** (the actual plumbing or roof leak): **billed separately, $200–$2,500**

A typical claim — small leak from above, contained ceiling damage, no mold — clears at **$600–$1,500 all-in**. Skip the source repair or rush the drying step, and the same job becomes a $3,000–$8,000 project six months later.
````

New:

````text
- **With professional mold remediation** (more than about 10 sq ft of mold): add **$500–$1,500** for 10–100 sq ft, per HomeGuide
- **Fixing the leak itself** (plumbing or roof): **billed separately.** HomeGuide puts a leaking pipe at $150–$850 and a small roof leak at $150–$1,000

A typical job (small leak from above, contained ceiling damage, no mold) runs **$600–$1,500 for the ceiling**, plus the leak repair. Skip the leak repair or close the ceiling before it is dry, and you pay for the ceiling twice.
````

**C8** — Cost box text. `low` and `high` unchanged.

Old:

````text
runs $600–$1,500. Add $500–$4,000+ if mold remediation is required."
````

New:

````text
runs $600–$1,500, not counting the leak repair itself. Professional mold remediation, when the area is too large to clean yourself, adds $500–$1,500 for 10–100 sq ft (HomeGuide, February 2026)."
````

**C9** — New section answering 'ceiling leak repair cost', 'leaking ceiling repair cost', 'cost to fix ceiling leak'.

Old:

````text
## What you're actually paying for

Ceiling water damage is rarely one line item.
````

New:

````text
## Ceiling leak repair cost: two bills

A ceiling leak is two repairs, usually by two different trades, and a quote often covers only one of them.

- **Fixing the leak.** A plumber or a roofer, depending on the source. HomeGuide's published figures (page dated February 5, 2026) are $150–$850 to fix a leaking pipe and $150–$1,000 for a small roof leak, rising to $3,000–$6,000 when a large roof leak needs structural repairs. See [plumber service call cost](/costs/plumber-service-call) and the repair table in [roof leak: the first hour](/emergency-repairs/roof-leak-what-to-do-first).
- **Repairing the ceiling.** A drywall or restoration contractor, once everything is dry: $250–$500 for a small patch, up to $1,500–$3,500 for a full room, broken down below. A small patch on a smooth ceiling is a reasonable job to do yourself; see [DIY vs. hire](#diy-vs-hire).

Fixr's cost guide (updated January 31, 2025) puts the two together at $500–$2,000 for a leaking ceiling, and a water-damaged ceiling on its own at $200–$1,500. These are published national figures, not quotes; your region, ceiling height and finish move them. Ask every contractor whether the price covers finding and fixing the leak or only the ceiling.

Not sure where the water is coming from? Start with [finding the source of a ceiling stain](/advice/ceiling-water-stain), then [professional leak detection](/costs/professional-leak-detection-cost) if it isn't obvious.

## What you're actually paying for

Ceiling water damage is rarely one line item.
````

**C10**

Old:

````text
This is separate from ceiling work. A leaky toilet wax ring, a failed shower pan, a roof flashing, a frozen pipe — each has its own cost.
````

New:

````text
This is separate from ceiling work (see the two bills above). A leaky toilet wax ring, a failed shower pan, a roof flashing, a frozen pipe — each has its own cost.
````

**C11** — Mold section. Sourced prices replace unsourced tiers; restores EPA's do-it-yourself threshold, which the old text contradicted ('not optional once mold is visible'); drops the state-licensing, air-testing and buyer-inspection claims, which had no source.

Old:

````text
A ceiling that stays wet more than 48 hours can grow mold. The EPA's guidance is that materials kept wet beyond that window are at risk; once visible mold appears or musty smell becomes pronounced, mold remediation is part of the project.

Mold remediation is licensed work in many U.S. states. Typical costs by scope:

- **Small (≤ 10 sq ft, surface mold only):** $500–$1,500.
- **Medium (10–100 sq ft, contained area):** $1,500–$3,500.
- **Large (>100 sq ft, multiple rooms, HVAC involvement):** $3,500–$10,000+.

Remediation includes plastic-barrier containment, HEPA-filtered negative-pressure ventilation, removal and bagging of contaminated material, antimicrobial treatment, and post-remediation air testing. It's not optional once mold is visible — homeowners insurance and any future buyer's inspection both look for proper remediation documentation.

The cheapest path is preventing mold by drying properly within 48 hours.
````

New:

````text
EPA says to dry water-damaged areas and items within 24–48 hours to prevent mold growth. A ceiling that stays wet longer than that can grow mold.

If it does, size decides who does the work. EPA says that when the moldy area is less than about 10 square feet (roughly a 3 ft by 3 ft patch), in most cases you can handle the job yourself; our [black mold guide](/advice/black-mold-in-house) covers EPA's cleanup steps and what to wear. Above that size, or after a lot of water damage, EPA points past its home guide to its guide for schools and commercial buildings, which is the standard a mold contractor should follow. When the water was sewage or other contaminated water, EPA says to call in a professional.

HomeGuide's published averages for professional mold remediation (page dated February 5, 2026):

- **10–100 sq ft:** $500–$1,500
- **100–300 sq ft:** $1,500–$6,000
- **Per square foot:** $15–$30

Those are one publisher's national averages, not quotes, and they do not include replacing the drywall afterward. Before you decide a patch is small, look at the other side: EPA lists the back of drywall among the places mold hides. If you hire, EPA says to make sure the contractor has experience cleaning up mold and to ask that the work follow EPA's guide for schools and commercial buildings or other professional guidelines.

Don't count on insurance for the mold part. The Insurance Information Institute lists mold with lack of maintenance among the damage a standard policy does not cover, and HomeGuide notes insurers typically pay for mold only when a covered event such as a plumbing accident caused it. Read your policy and ask your agent.

The cheapest path is preventing mold by drying properly within 48 hours.
````

**C12**

Old:

````text
1. **Stop the source.** Whether it's a plumbing fix ($200–$2,500) or a roof repair, the leak repair comes first.
````

New:

````text
1. **Stop the source.** Whether it's a plumbing fix or a roof repair (costs above), the leak repair comes first.
````

**C13**

Old:

````text
3. **Call insurance** before authorizing any non-emergency work. Most policies require notification within 24–48 hours.
````

New:

````text
3. **Call your insurer or agent right away**, before authorizing any non-emergency work, and ask how long you have to file. The Insurance Information Institute also says not to make extensive permanent repairs until the adjuster has assessed the damage.
````

**C14**

Old:

````text
5. **Remediate if mold present.** Don't paint over visible mold. Don't let a contractor talk you out of remediation when it's clearly needed.
````

New:

````text
5. **Deal with any mold before closing up.** EPA says not to paint or caulk moldy surfaces. Under about 10 sq ft it is usually a cleanup you can do yourself; larger areas are a job for an experienced professional (see the mold section above).
````

**C15** — Replaces a paraphrase III does not make with what its claims page says.

Old:

````text
Documented timely response is what separates a paid claim from a denied one. The Insurance Information Institute notes that timely notification and proper documentation are part of most "covered loss" qualifications.
````

New:

````text
The Insurance Information Institute's claim guidance is to contact your agent or company immediately, photograph or video the damage, and make temporary repairs and keep the receipts.
````

File: `src/content/articles/advice/black-mold-in-house.mdx`

**M1**

Old:

````text
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
````

New:

````text
publishedAt: "2026-12-12"
updatedAt: "2026-12-21"
````

**M2**

Old:

````text
  - label: "EPA: What is the difference between mold and mildew?"
    url: "https://www.epa.gov/mold/what-difference-between-mold-and-mildew"
````

New:

````text
  - label: "EPA: What is the difference between mold and mildew?"
    url: "https://www.epa.gov/mold/what-difference-between-mold-and-mildew"
  - label: "HomeGuide: mold removal and remediation cost (February 5, 2026)"
    url: "https://homeguide.com/costs/mold-removal-cost"
````

**M3**

Old:

````text
Anyone with health concerns should talk to a health professional before starting."
---
````

New:

````text
Anyone with health concerns should talk to a health professional before starting."
  - question: "How much does black mold removal cost?"
    answer: "EPA says a patch under about 10 square feet is, in most cases, a job you can handle yourself, for the price of protective gear and detergent. For hired work, HomeGuide's cost guide (page dated February 5, 2026) puts mold remediation at $15–$30 per square foot: $500–$1,500 for 10–100 square feet and $1,500–$6,000 for 100–300 square feet. Those are published national averages, not quotes, and they exclude fixing the leak and replacing drywall. HomeGuide lists a higher price for black mold than for other types; CDC says all molds should be treated the same for removal, so if a quote charges more because the mold is black, ask what extra work that pays for."
---
````

**M4** — The old sentence was untrue: the ceiling cost page publishes mold remediation prices. Kept under 50 words on purpose: a longer section moves the second ad slot down to sit between the cleanup steps and 'What to wear'. The detail goes in the FAQ, which the ad planner does not count.

Old:

````text
FixItReal does not publish a mold remediation price. For the water side of the job, see [ceiling water damage repair cost](/costs/ceiling-water-damage-repair-cost) and [professional leak detection cost](/costs/professional-leak-detection-cost).
````

New:

````text
For hired work, HomeGuide (page dated February 5, 2026) puts mold remediation at $15–$30 per square foot, or $500–$1,500 for 10–100 square feet: a published average, not a quote. For the water side of the job, see [ceiling water damage repair cost](/costs/ceiling-water-damage-repair-cost) and [professional leak detection cost](/costs/professional-leak-detection-cost).
````

## 5. Checks before each merge

Run in this order (content QA reads the built HTML):

1. `npm ci`
2. `npx tsc --noEmit`
3. `npm run lint`
4. `npm run test:unit` — includes the new test and "every inlineQuoteForm article gets the form once" (sewage passes: a boundary exists).
5. `npm run build`
6. `npm run check-all` — watch `check-networx-copy` (must stay at 0 strict hits, 8/8 consent invariants), `check-anchors` (new `#diy-vs-hire` link), `content-qa` (no duplicate title or description, no broken internal link), `validate-schema` (the two new FAQ entries).
7. Route list and built sitemap before and after: same URLs; `lastmod` changes only on the ceiling cost and mold pages.
8. `git diff --stat`: PR 1 touches four files plus the sewage article; PR 2 touches two articles. `src/components/leadgen/TcpaConsent.tsx` and `src/lib/networx.ts` must not appear.

## 6. Re-read in a browser on build day

Sources (open each page; if a figure differs, use what the page shows or drop the line, and tell Fable):

- HomeGuide mold page: $15–$30 per sq ft; "Small 10–100 $500–$1,500"; "Medium 100–300 $1,500–$6,000"; black mold row higher than the others; "cost to fix leaking pipes is $150 to $850"; roof leak "$150 to $1,000 for small areas or $3,000 to $6,000"; date 5 February 2026.
- Fixr: "Ceiling Leak Repair ... between $500 and $2,000"; "water-damaged ceiling costs $200 to $1,500"; updated 31 January 2025.
- EPA guide: the 10 sq ft sentence, 24–48 hours, "experience cleaning up mold", sewage sentence, "back side of dry wall", "Do not paint or caulk moldy surfaces".
- III: "will not cover damage due to lack of maintenance, mold"; "Contact your agent or company immediately"; "Don't make extensive permanent repairs until the claims adjuster has assessed the damage".
- CDC: "All molds should be treated the same with respect to potential health risks and removal."

Vercel preview, then production:

- All ten `/emergency-repairs/*` pages: no "Hiring this out?" box anywhere between the H1 and the end of the article body. Six pages (ceiling leak, roof leak, pipe burst, no heat, smoking outlet, sewage) show "Ready to get quotes for this job?" once, after the body and above Sources, with the consent block directly under the form and the call line under that. Four pages (gas smell, carbon monoxide, toilet overflow, tree on house) show one box, below Sources.
- Sewage backup: the form loads (Networx frame visible), one form on the page, consent text and version stamp identical to `/get-quotes`. Do not submit it; a test uses ZIP 00001 only.
- Ceiling cost page: H1 reads the new title; form between "What you're actually paying for" and "When mold remediation enters the bill"; any position after "What you're actually paying for" and before "The right order to spend the money" is acceptable; no ad directly above or below the form; the `DIY vs. hire` link jumps to the section; Sources lists six links and all open.
- Mold page: second ad still sits above "How EPA says to clean a small area", **not** between that section and "What to wear" (if it moved, shorten M4 until it moves back); the early box is still above "What CDC and EPA say about health"; new FAQ shows; no form on the page.
- Basement, frozen pipes and stain pages: unchanged.
- Production smoke test: home page, `/get-quotes` (form loads), one cost page, `/sitemap.xml`, `/robots.txt`.

## 7. Risks and rollback

- **Title change on the one page with impressions.** It ranks 20 to 34 with no clicks, so the downside is small; the exact phrase it ranks best for stays first. Check Search Console at 14 and 28 days. If "ceiling water damage repair cost" falls more than 10 positions while the "leak" queries do not improve, restore the old title (C1 only).
- **Rule A removes the box from the first screens of ten pages.** Measured cost: zero clicks in 29 days. If Ken wants the call line near the top of emergency pages, that needs its own ruling on wording and position; it is not in this plan.
- **Networx notice.** Compliance program §2.6 says to tell Networx before changing how the form is placed. The log shows no notice for the 28 November or 11 December page additions. This plan adds one page under the same pattern and otherwise only removes placements. Whether to email Josh is Ken's call; no message is sent by this plan.
- **Ad slots move when word counts change.** Both articles were simulated with ads on and off; positions are listed in section 6. Any later wording change on the mold page must repeat that check.
- **Published averages are not local prices.** Every new figure names its publisher and date on the page.
- **Rollback.** Each PR is one revert on `main` (Vercel redeploys), or promote the previous Vercel deployment. No URL, canonical, robots, sitemap membership or consent wording changes in either PR.

## 8. Not verified, and left for a separate ruling

- Every price on the ceiling cost page that this plan does not touch (patch sizes, tear-out, insulation, texture, plaster, asbestos, pack-out, equipment rental, moisture percentages) is still an unsourced site estimate. The page needs a full source pass.
- `/what-is-this/ceiling-water-stain`: "$500–$2,500+" mold figure and the hydrogen peroxide advice in its FAQ have no source (EPA's method is detergent and water). With ads off, its box would fall directly under "Immediate safety concern"; ads are on in production, so this is not live.
- `/what-is-this/ceiling-water-stain` and `/advice/ceiling-water-stain` compete for "water stain on ceiling" (36 impressions at position 37 against 145 at position 65). No canonical or indexing change is allowed in this plan.
- Sewage backup: cleanup and excavation prices are unsourced, and the IICRC citation is the organization's home page.
- The Networx demand figures ($75 restoration, $55 mold and the rest) come from the brief, not from a file this planner opened.
- What a real visitor sees after submitting the form is still unstated by Networx.
- Revisit a form on the mold page only if it reaches 50 clicks in 28 days, and then only with an "after the body" placement, which does not exist yet for non-emergency pages.
