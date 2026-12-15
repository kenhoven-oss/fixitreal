# FixItReal technical reference library

An internal register of the official manufacturer documents behind our outdoor power equipment pages, and a claim-to-source register for the technical and safety statements we publish. It exists so that accuracy can be checked against the real wording, and so that research done once is reused.

## What is here, and what is not
- `sources.csv`: one row per document. Manufacturer, equipment, title, the models it applies to, document form number or revision, stated date, URL, format, access (official or third-party), and notes on trust.
- `claims.csv`: one row per important technical or safety statement. The claim in our words, the model or engine scope it is true for, the source, where in the source, a short quote (14 words or fewer), how it was verified, and which pages use it.
- `scripts/fetch-reference.mjs`: downloads the listed documents into `reference-cache/` as plain text. The cache is git-ignored.
- `scripts/check-reference-register.mjs` (`npm run check-reference`): validates both files. When the cache exists it also checks that every verified quote appears in its source.
- **No manufacturer text, photos or diagrams are stored in this repository.** The repo is public and the documents are copyrighted. The cache lives only on the machine that fetched it.

Organization is by equipment and manufacturer through the `equipment` and `manufacturer` columns. Filter the CSV instead of keeping folders of copies.

## Rules
1. Official manufacturer documentation first. A third-party copy (for example ManualsLib) is `access=third-party` and cannot make a claim `verified` on its own. Find the official file.
2. Record the model scope. A statement from a manual is true for the models that manual covers. Never generalize it to other models or brands without evidence. Prototype-stamped or draft manuals are noted as lower trust.
3. Quotes in the register are 14 words or fewer. Public pages follow the same limit and paraphrase everything else.
4. Do not bypass access restrictions. `fetch-reference.mjs` identifies itself honestly. If a site answers 401, 403 or 429, record it and stop; do not retry with another identity, a mirror or a proxy.
5. Scanned PDFs with no text layer are read as page images and the claim is marked method `page image`. A summary from WebFetch is not a source: a claim that rests only on a summary is `status=unverified` and is not published as fact.
6. `verified_on` is the day the text was read. Documents change: refetch with `--refresh` when a page is reviewed again, and compare `text_sha256` in `reference-cache/INDEX.json`.

## Workflow
1. Before researching a topic, search `claims.csv` and `sources.csv`. Reuse what is there. Fetch only what is missing (`node scripts/fetch-reference.mjs ID`).
2. Add the source row, fetch it, read the relevant section, then add claim rows with short quotes.
3. Write the article or tool step from the claims, with the model or brand named in the sentence.
4. Run `npm run check-reference`.
5. Independent review (Opus): the reviewer is given `claims.csv`, `sources.csv` and the cache directory and reads the actual text in `reference-cache/<source id>.txt`. The reviewer reports, per claim, whether the page wording matches, and flags any sentence that generalizes beyond the recorded scope.

## Backlog: published claims not yet in the register
- `riding-mower-wont-start`: sources were Cub Cadet, Troy-Bilt, Husqvarna, Toro Wheel Horse XL 440H, Cub Cadet RZT54, Exmark Lazer Z and Honda GX120 pages checked through summaries. Needs official files fetched and claims registered.
- `lawn-mower-wont-start`, `lawn-mower-smoking`, `clean-small-engine-carburetor`, `change-lawn-mower-oil`: older sources, not yet registered.
- Snow blower tool sources (`src/lib/snow-blower/compat.ts` source list): not yet registered. Frozen until 1 Feb 2027, so register claims only.
- Candidate C (surging): Briggs & Stratton governor FAQ is registered, but it does not mention surging. A source that does is still needed.
