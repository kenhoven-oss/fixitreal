# Keyword map: one search intent per URL

Check this before creating or retitling any outdoor power page. Each target search has exactly one FixItReal URL. A new page that would target a search already listed here must either take a different intent or improve the existing page instead.

| Target search (and close variants) | Owning URL | Status |
|---|---|---|
| snow blower won't start; snowblower won't start; why won't my snow blower start | `/advice/snow-blower-wont-start` | Live 14 Dec 2026 (embeds the tool, focused on no-start) |
| snow blower troubleshooting; snow blower troubleshooter; snow blower diagnosis | `/tools/snow-blower-troubleshooter` | Live; retitled 14 Dec 2026 to drop "won't start" |
| snow blower auger won't turn; snowblower auger not turning | Not yet assigned. Covered by the tool's "auger is not turning" symptom | Candidate article (pull fresh data first) |
| snow blower not throwing snow | Not yet assigned. Covered by the tool's "throws little or no snow" symptom | Candidate article (pull data first) |
| clean lawn mower carburetor; how to clean a carburetor on a lawn mower; carburetor cleaning snowblower; generator carburetor cleaning; lawn mower only runs with choke on | `/advice/clean-small-engine-carburetor` | Live 14 Dec 2026 (PR #104); 33,100 re-verified |
| find engine model number; where is the model number on a lawn mower / snow blower; Toro / Craftsman model number location | `/advice/small-engine-model-number` | Live 14 Dec 2026 (PR #103) |
| pressure washer unloader valve (4,400); unloader valve repair (1,600); fix unloader valve (1,300); replacement (1,000); adjust (320); what does it do (210); where is it (170) — variants overlap, not summed | `/advice/pressure-washer-unloader-valve` | Live (PR #117) |

| generator won't start; generator not starting | `/advice/generator-wont-start` | Live 14 Dec 2026 (PR #106) |
| generator running but no power; generator is running but no power; generator running but no power output / in house; brand variants (Generac, Honda, Champion) | `/advice/generator-running-no-power` | **Live 15 Dec 2026.** 320 avg, peak 590 in Jan; variants 50 to 70 each. SERP weak (forums, YouTube, JustAnswer, small sites). Safe checks only; AVR, brush and field-flash steps excluded on purpose. Split out of `/advice/generator-wont-start`, which keeps a short pointer. |
| how to sharpen a chainsaw; sharpening a chainsaw | `/advice/how-to-sharpen-a-chainsaw` | Live 14 Dec 2026 (PR #107) |
| change oil on lawn mower; how to change lawn mower oil | `/advice/change-lawn-mower-oil` | Live 14 Dec 2026 (PR #108) |
| lawn mower smoking; lawn mower smoking white | `/advice/lawn-mower-smoking` | Live 14 Dec 2026 (PR #109) |
| how to start a stihl chainsaw | `/advice/how-to-start-a-stihl-chainsaw` | Live 14 Dec 2026 (PR #110) |
| snow blower auger not turning; snow blower shear pins | `/advice/snow-blower-auger-not-turning` | Live (PR #112) |
| lawn mower won't start; lawn mower won't start after winter | `/advice/lawn-mower-wont-start` | Live (PR #113) |
| string trimmer won't start; weed eater won't start | `/advice/string-trimmer-wont-start` | Live (PR #114) |
| outdoor power equipment repair; outdoor power equipment troubleshooting; small engine troubleshooting (broad hub intent only) | `/outdoor-power` | Live 15 Dec 2026. Navigation hub: links to every symptom page, never restates a checklist. Symptom searches stay with their own URLs above |
| riding mower won't start; riding lawn mower won't start; riding mower no clicking; riding mower cranks but won't start; zero turn mower won't start | `/advice/riding-mower-wont-start` | Live 15 Dec 2026 (brought forward from the January plan). 480 avg, peak 1,000 in April. Brand terms (Cub Cadet, Troy-Bilt, John Deere, Husqvarna, Craftsman) stay sections inside this page. |
| lawn mower starts then dies; lawn mower stalls after starting | `/advice/lawn-mower-starts-then-dies` | **Live 15 Dec 2026** (candidate B, brought forward from 19 to 30 Jan). 2,400 avg, peak 5,400 in May. Phrase removed from `/advice/lawn-mower-wont-start` keywords. Surging stays with candidate C. |
| lawn mower surging; lawn mower engine surging | `/advice/lawn-mower-surging` | **Live 15 Dec 2026** (candidate C, brought forward from February per Ken). 320 avg, peak 720 in May. SERP weak (forums, videos, JustAnswer). Page is deliberately narrow: only manufacturer-supported checks, plus what not to adjust. Starts-then-dies stays with `/advice/lawn-mower-starts-then-dies`. |

Not targeted: shopping terms ("lawn mower carburetor"), "near me" repair terms, brand × model combinations.

Outside FixItReal: HomeRepairPlanner targets none of these. Repair-or-replace for outdoor power equipment needs a FixItReal row in `homerepairplanner/docs/PORTFOLIO_KEYWORD_OWNERSHIP.md` before it ships.
