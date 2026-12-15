# 08. Outdoor power tracking plan

Status: plan, 15 Dec 2026. Written by Sonnet 5.5. Not yet reviewed by Fable.
Purpose: measure the outdoor power category on its own, and use real Search Console data to steer investment without holding back seasonal pages.

## The category definition (one filter, used everywhere)
Outdoor power pages = `/outdoor-power`, every article slug listed in `src/content/outdoor-power-hub.ts` (`guides`), `/tools/snow-blower-troubleshooter`, and any future tool or hub URL under this program. Keep one list in the hub registry and generate the filter from it so the report never drifts. Do not include general home-repair pages.

## Metrics and where each comes from
| Metric | Source | Status today |
|---|---|---|
| Organic clicks, impressions | Search Console, page filter on the category URL list | Available. |
| Average position | Search Console, same filter | Available. Report per page and per query group, not one blended number. |
| Indexed pages | Search Console URL Inspection (per URL) and the Pages report | Manual. Log yes or no per URL with the date. About 10 inspection requests a day, shared across Ken's sites. |
| Affiliate click-through rate | Vercel `affiliate_click` (placement `parts-search`) divided by parts-block views | **Gap.** Clicks are tracked. Views are not, so there is no denominator. Add a `parts_block_view` event, fired once per page view when the block is on screen. |
| Diagnostic tool starts and completions | Vercel custom events | **Gap.** The snow blower tool sends `snowblower_symptom` (a start) and `snowblower_feedback` (an outcome, optional). No true completion event. Define: start = first symptom chosen, completion = a result shown (cause list or redirect). Keep feedback as a separate, optional event. |
| Returning visitors | Vercel Web Analytics or Google Analytics, filtered to the category paths | To confirm which tool already counts returning visitors. |
| AdSense revenue | AdSense reports, filtered by URL channel for the category paths | **Not active.** Ads stay off until approval. Ads are never placed on tools, hubs or the homepage. |

## Changes needed in code (small, separate PR, Sonnet builds, no content change)
1. `parts_block_view` event in `PartsSearchLinks` (group id, page path). No personal data.
2. `tool_start` and `tool_complete` events with a `tool` name, replacing the snow-blower-only names in a way that keeps the old events working so the existing data is not broken.
3. One shared `outdoor-power` page-category value on events so Vercel can filter without maintaining a path list.
Rule: events never carry free text, model numbers or anything personal. Same as the current tool.

## Baselines and schedule
- Baseline: first Search Console pull for the category list on the day the code ships (record in the Project change-log).
- Seasonal content is not gated on any of these checks.
- Checks: 12 Jan (4 weeks after the hub and riding mower page), 9 Feb (8 weeks, and the 1 Feb gate for the snow blower engine freeze), then monthly through the May peak.
- Each check records: clicks, impressions, average position, indexed count out of published count, affiliate CTR, tool starts and completions, returning visitors, AdSense revenue if active.

## How the data steers investment (without slowing spring)
- Pages already planned for the seasonal windows ship on schedule regardless.
- Extra pages beyond the plan are added only where Search Console shows at least 100 impressions in 28 days for a query group that no page owns.
- A page with impressions but weak position gets a content upgrade before a sibling page is added.
- Brand or model pages need the 100 impression threshold plus enough manufacturer material (see doc 07).
- Fable reviews the monthly numbers and decides category-level investment. Sonnet does the routine work.

## Open items
- Confirm where returning visitors are already measured.
- Decide who pulls the Search Console numbers each month (the Search Console connector via Windsor, or Ken's Chrome).
