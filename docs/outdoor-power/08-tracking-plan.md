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
| Affiliate click-through rate | Vercel `affiliate_click` (placement `parts-search`) divided by `parts_block_view` | **Built 15 Dec 2026.** `parts_block_view` fires once per block per page view after the block is half visible for one second. |
| Diagnostic tool starts and completions | Vercel `tool_start` and `tool_complete` | **Built 15 Dec 2026** (snow blower tool). Definitions below. `snowblower_symptom` and `snowblower_feedback` still fire and are unchanged. |
| Returning visitors | Vercel Web Analytics or Google Analytics, filtered to the category paths | To confirm which tool already counts returning visitors. |
| AdSense revenue | AdSense reports, filtered by URL channel for the category paths | **Not active.** Ads stay off until approval. Ads are never placed on tools, hubs or the homepage. |

## Event definitions (built; rules live in `src/lib/analytics/tool-events.ts`, tested)
All carry `category: "outdoor-power"` and no free text, model numbers or personal data.
- `tool_start`: the visitor picked a symptom (or a machine on an embedded tool that presets the symptom). Once per symptom per page view. A redirect to another symptom is a start for the new symptom. Opening the page or choosing only a machine is not a start.
- `tool_complete` (a **genuine completion**): a symptom was chosen, at least one check was shown, and the result section was at least half visible for one continuous second (a section taller than the screen counts when it fills half the viewport). Once per symptom per page view. It does not require answering the optional questions, clicking anything, or fixing the machine.
- A recommendation to get professional service is a genuine completion. The `outcome` property separates it: `self-fix` (first check is DIY), `professional` (first check is a dealer job), `mixed` (a later check is a dealer job). Report completions with and without `professional` so a safe referral is not mistaken for failure.
- `snowblower_feedback` outcome "yes" means a check helped. It is a separate, optional signal, not the completion event.
- `parts_block_view`: a parts-search block at least half visible for one second, once per block per page view. Properties: `group`, `page`.
Verified locally in a real browser at 375px and 1280px (events seen in the analytics queue). 9 unit tests.

## How to read them in Vercel
Filter by `category = outdoor-power`. Completion rate = `tool_complete` / `tool_start` by `symptom`. Affiliate CTR = `affiliate_click` where `placement = parts-search` / `parts_block_view`, by page. Events begin counting when this ships; there is no earlier baseline for these three.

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

## Open items (answered 15 Dec 2026)
- **Where are returning visitors measured?** Nowhere yet. FixItReal runs Vercel Web Analytics only (no GA4). We believe Vercel's visitor IDs rotate daily, but that is not verified. Measuring returning visitors needs either a GA4 install or a privacy-reviewed first-party flag. Both have cookie and consent implications, so this is a decision for Ken and Fable, not something to build silently.
- **Who pulls the monthly Search Console numbers?** The Windsor.ai reads are paused (12 accounts connected on a plan that allows 1), so use the OpenRush `get_search_performance` tool, which works now, or Ken's Chrome. Do not upgrade Windsor without Ken's approval.
- **Baseline (28 days to 15 Dec 2026):** outdoor power pages had 0 clicks and 0 impressions in Search Console; site total was 1,130 clicks and 227,752 impressions. Vercel showed no `tool_start`, `tool_complete` or `parts_block_view` events yet.
