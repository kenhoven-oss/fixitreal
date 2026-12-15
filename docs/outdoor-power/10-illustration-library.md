# 10. Small-engine illustration library

Status: plan, 15 Dec 2026. Written by Sonnet 5.5. Nothing built yet.
Goal: one reusable set of original diagrams of common small-engine parts, so every article shows the same part the same way, and we never copy manufacturer images.

## Rules
- Original work only: our own SVG, or Ken's own photos. No manufacturer photos or diagrams, no scraped images, no hotlinking, no AI-generated "photos" of real parts.
- Generic parts, not brand or model specific. Every caption says "typical" and "yours may differ; check your manual".
- Every diagram has alt text and a text equivalent in the surrounding article.
- Safety-critical diagrams (anything about spark, fuel, blades, tipping a mower, interlocks) are reviewed by Opus against the actual manufacturer documents before use.

## Where it lives
`src/components/illustrations/small-engine/` with one component per part, a shared style file (stroke width, colors, label font from the site tokens), and an `index.ts` registry. Articles use `<EngineDiagram part="spark-plug" />` registered in the MDX components, the same way `PartsSearchLinks` is. One test checks that every registry entry has alt text, a caption and a review status.

## First set (about 10, ordered by the articles that already exist or are next)
1. Spark plug and gap (gap gauge position, not a number).
2. Air filter housing, foam and paper types.
3. Fuel cap with vent hole location (generic).
4. Carburetor bowl and bowl drain (generic, labelled "typical").
5. Fuel filter and fuel line path.
6. Oil dipstick and fill, level marks.
7. Blade control bar and spark plug wire (kill-wire path).
8. Mower deck underside, where clippings pack.
9. Riding mower interlock logic: seat, brake, blade. (Opus review first. Already queued.)
10. Model and engine number sticker locations (pairs with the existing model number guide; Ken's photos preferred).

## Build and review workflow
1. Sonnet drafts the SVG from a written spec and Ken's photos (shot list from doc 07).
2. Opus reviews against the real manual pages (screenshots or attached PDFs, not summaries).
3. Ken approves the look once for the set; later parts follow the same style.
4. Mark each part `reviewed: true` in the registry only after step 2. Unreviewed parts are not shipped on pages.
5. First placements: spark plug and air filter diagrams on the lawn mower pages, fuel cap diagram on the starts-then-dies page.

## Why this is a differentiator
The top results for these searches are text-heavy and several are old. Clear, safe, original diagrams make the pages more useful and cannot be copied from a manufacturer without permission.
