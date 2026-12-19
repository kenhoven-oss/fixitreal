# Third-party agent skills in this folder

These skills are copied, unmodified, from public GitHub repositories. They are
plain markdown reference files: no scripts, no install step, no network calls.
They guide Claude when it works on page speed and UI quality in this repo.
They are not part of the website build.

| Skill folder | Source | Pinned commit | License |
|---|---|---|---|
| `core-web-vitals/` | https://github.com/addyosmani/web-quality-skills (`skills/core-web-vitals`) | `afa8da942115f2961fdbfa80807ea0b232ff6c00` | MIT (see `LICENSE-web-quality-skills`) |
| `performance/` | https://github.com/addyosmani/web-quality-skills (`skills/performance`) | `afa8da942115f2961fdbfa80807ea0b232ff6c00` | MIT (see `LICENSE-web-quality-skills`) |
| `web-design-guidelines/` | https://github.com/vercel-labs/agent-skills (`skills/web-design-guidelines`) | `18e8440f8e9eebe072fe1617bf19af957e942a97` | MIT (per the source repository README) |

Reviewed and added 2026-12-18. `performance/` is included because
`core-web-vitals/` links to its measurement guide.

To update a skill, copy the folder again from a newer commit, review the
changes, and update the commit in this table. Do not let a skill fetch its
rules from the network at run time.
