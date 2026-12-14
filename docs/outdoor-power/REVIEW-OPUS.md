# Opus architecture review request

Status: reviewed 14 Dec 2026 by Opus 5.5 in the same session that wrote the plan (not independent). Result: `REVIEW-OPUS-RESULT.md`. When the review happens, record the reviewer, date and outcome in `DECISIONS.md`.

## Read first

`03-architecture.md`, then the current code in `src/lib/snow-blower/` and `tests/snow-blower-engine.test.ts`.

## Questions to answer

1. Is a trait-based `MachineProfile` (key/value traits) the right generalisation of the current `power` / `stage` fields, or should equipment modules declare typed trait schemas?
2. Shared causes (carburetor, fuel, spark plug, air filter) referenced from several equipment modules: is one shared cause with per-equipment notes better than per-equipment copies, given that the steps differ by machine?
3. Is the golden-output test (all `enumerateAnswers` combinations, byte-identical ranked cause ids) sufficient to prove the migration safe? What else should it cover (URL hash state, analytics event names)?
4. Should the migration ship before the January snow blower peak or wait until February?
5. Is enforcing the safety gate at build time (`validate.ts`: missing safety ids fail the build) sound, and which checks can only be done by review?
6. URL plan (`/tools/<type>-troubleshooter`, `/advice/<type>-<symptom>`, hub `/outdoor-power`): any SEO or cannibalisation risk with existing FixItReal pages?
7. Anything in the plan that conflicts with FixItReal's existing ad, affiliate or Networx policies?

## Expected output

Approve / approve with changes / reject, per question, with reasons. Changes go into `03-architecture.md`; the decision goes into `DECISIONS.md`.
