# 01: Pre-development baseline (14 Dec 2026)

## Production state

- Repo `kenhoven-oss/fixitreal`, Next.js 16.2.4 (Turbopack), deployed on Vercel (team `printreadyforms`, project `fixitreal`, id `prj_6kilYASOfmZOPGVScdk8MHvyRhZy`), production auto-deploys from `main`.
- Production at baseline: commit `61e3046` (PR #99), deployment `dpl_8xcmuA8KtDwwdhBLM79B8bRANnga`. Previous good deployment: `dpl_CrUY8SiE1xt2bazSVNK5T7abgCPz` (commit `70d7166`, snow blower article).
- Sitemap: 331 URLs (OpenRush crawl, 14 Dec 21:52 UTC).
- Runtime errors, last 7 days: none (Vercel). Failed deployments: none.
- On-page audit (OpenRush, 15-page sample): score 99.6; only issue `no_image_alt` on the author headshot, which is decorative by design (`alt=""` beside the "Ken's Take" label).

## Search Console baseline (28 days to 14 Dec 2026, preliminary last 3 days)

- 1,103 clicks (+645 vs previous 28 days), 224,791 impressions, CTR 0.49%, average position 13.18.
- Top pages: best drain snakes (97 clicks), smoke detector replacement cost (75), outlet smoking (74), open hot outlet (52), electrician service call (49).
- Outdoor power equipment: the snow blower troubleshooter (`/tools/snow-blower-troubleshooter`) and `/advice/snow-blower-wont-start` shipped 14 Dec (PRs #96–98); no Search Console data yet.

## Existing systems the repair center must reuse, not replace

| System | Where | Notes |
|---|---|---|
| Snow blower diagnostic engine | `src/lib/snow-blower/` (types, engine, causes, symptoms, compat, safety, url-state), component `src/components/tools/SnowBlowerTroubleshooter.tsx`, diagrams `src/components/tools/snow-blower/Diagrams.tsx`, tests `tests/snow-blower-engine.test.ts` | Deterministic, pure functions, every cause sourced, brand matrix verified 14 Dec, URL-hash state, analytics events `snowblower_symptom`, `snowblower_feedback` |
| Articles | `src/content/articles/<pillar>/<slug>.mdx`, Zod-validated (`src/lib/articles.ts`) | Pillars: advice, costs, diy-or-hire, emergency-repairs, home-inspection-repairs, senior-home-safety, what-is-this |
| Amazon | `src/lib/amazon.ts` (`AMAZON_TAG = "fixitreal-20"`, `amazonSearch()`), `ProductPicks` registry, `docs/product-links.csv` | Policy: verified SiteStripe links only; otherwise tagged search links. Never fabricate ASINs |
| Affiliate click tracking | `src/components/ui/AffiliateAnchor.tsx` → Vercel Analytics `affiliate_click` | Privacy-conscious; extend properties, don't replace |
| AdSense | `src/lib/ads.ts`, `ad-policy.ts`, `ad-placement.ts` | LIVE since 7 Dec 2026 (`NEXT_PUBLIC_ADS_ENABLED=true`, Ken approved). Tools are ad-free by policy; articles max 2 slots, never next to `<SafetyWarning>` |
| Networx lead gen | `src/lib/networx.ts`, env `NEXT_PUBLIC_NETWORX_*` | Live. Consent wording must not change |
| Checks | `npm run build`, `npm run check-all` (lint, unit tests, entity/anchor/affiliate-tag/text checks, content-qa on rendered HTML, structured-data validation) | content-qa has one pre-existing error: "a AFCI" inside a verbatim inspector quote, left as is |

## Running work that must not be disturbed

- Daily Search Console index-request runs (FixItReal, HRP, ClearedExpat) share one Google account quota; it was exhausted on 14 Dec. New repair-center URLs queue behind existing priorities.
- Backlink/outreach campaign for FixItReal and HRP (Ken approves every send).
- HRP keyword-ownership registry (`homerepairplanner/docs/PORTFOLIO_KEYWORD_OWNERSHIP.md`): troubleshooting, DIY and parts belong to FixItReal; nothing in this project goes to HRP.

## Rollback strategy

1. Every change ships as its own PR and its own production deployment.
2. Rollback = promote the previous Vercel deployment (instant), then revert the PR on `main`.
3. The snow blower engine migration (if approved) ships behind a golden-output test: the migrated engine must produce byte-identical rankings for every machine × symptom × answer combination before the old module is removed, and the old module stays in the repo for one release.
4. New routes are additive. No existing URL changes, redirects or deletions without Ken's approval.
