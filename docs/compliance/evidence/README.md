# Evidence

Per `networx-compliance-program.md` §2.5: one full-page capture of `/get-quotes` per consent
version and per site (preview before go-live, production after), plus Networx's approval email as
PDF. Naming: `YYYY-MM-DD-<site>-get-quotes-<preview|production>.png`,
`YYYY-MM-DD-<site>-tcpa-consent-block.png`, `YYYY-MM-DD-networx-approval.pdf`.

| File | What |
|---|---|
| 2026-11-09-fixitreal-get-quotes-preview.png | Full page, Vercel preview of PR #18, consent version 2026-11-09, form placeholder (account not yet active) |
| 2026-11-09-fixitreal-tcpa-consent-block.png | Crop of the consent block, as sent to Networx for approval |
| 2026-11-09-homerepairplanner-get-quotes-preview.png | Full page, HRP PR #10 build, same consent version |
| 2026-12-25-fixitreal-home-quote-box-closed-production.png | Production homepage, quote box closed (job picker and button), after release of PR #193 (commit 0a97ec8); viewport capture, not full page |
| 2026-12-25-fixitreal-home-quote-box-open-production.png | Same page after pressing the button with no job chosen: Networx form 8224 inside the box, consent block version 2026-11-09 directly under it; viewport capture, the consent block continues below the fold |
