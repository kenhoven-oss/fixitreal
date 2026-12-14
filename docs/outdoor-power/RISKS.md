# Open risks and unresolved questions

| # | Risk / question | Impact | Mitigation / owner |
|---|---|---|---|
| 1 | Engine migration changes snow blower answers or breaks shared links during the January peak | Lost trust and traffic at peak season | Golden-output test, keep old module one release, ship before ~5 Jan or wait until after the peak |
| 2 | AI overviews absorb clicks on troubleshooting queries | Visits below projections | Clear, sourced, step-ordered answers to earn citation; diagnostic tool as the reason to click |
| 3 | Unsafe repair wording (blades, fuel, CO, backfeeding) | Injury risk, YMYL quality penalty | Safety gate in `03-architecture.md` §8; Opus safety review per module |
| 4 | Part fitment errors | Wrong part bought, lost trust, returns | Search links unless fit is verified with a manufacturer source |
| 5 | Scaled or thin pages (brand × model combinations) | Search quality penalty site-wide | No model pages; brand pages only with a real difference and measured demand |
| 6 | Image licensing mistakes | Legal exposure | Original SVGs and Ken's photos first; license record and build check before any external image |
| 7 | Search Console index-request quota shared across three sites | Slow indexing | Queue new URLs behind existing priorities |
| 8 | Low CPC niche | Revenue below target | Prioritise generator content; internal links to FixItReal's higher-value pages |
| 9 | Illustrations directive (full version received 14 Dec): Opus must review complex and safety-critical technical illustrations; Amazon product images only through authorized means | Inaccurate diagrams; image policy breach | Opus diagram check in handoff step 6; text links until Creators API eligibility (`REVIEW-OPUS-RESULT.md` H4) |
| 10 | Keyword gaps: mower surging and smoking, pressure-washer symptoms not pulled | Roadmap built on partial data | Pull before the relevant build |
