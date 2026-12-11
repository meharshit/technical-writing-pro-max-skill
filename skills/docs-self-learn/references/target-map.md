# Target map — smallest owner wins

Use this to pick files. Prefer the **first matching row**.

| If the lesson is about… | Patch first | Then if pack-wide |
| --- | --- | --- |
| AI tells, staccato, marketing voice | `docs-humanizer/SKILL.md` (+ anti_slop data if catalog) | `skills/_shared/write-gates.md` only if all writers must cite it |
| Tightening existing pages | `prose-editor` | — |
| How-to shape / verify / steps | `how-to-writer` | — |
| Concept vs steps mix | `concept-writer` | — |
| Tutorial checkpoints | `tutorial-writer` | — |
| Dry reference / invented enums | `reference-writer` or `api-reference-writer` | write-gates |
| SDK path / fake method names | `sdk-guide-writer` | — |
| UI labels / roles | `product-docs-writer` | — |
| Component states / fake a11y | `ui-ux-docs-writer` | — |
| Clinical claims | `medical-docs-writer` + `docs-quality-scorer` | — |
| Symptom pages | `troubleshooting-writer` | — |
| Breaking changes softened | `migration-guide-writer` | — |
| README / release fluff | `readme-and-release-writer` | — |
| Markdown vs DITA detection | writer Authoring section + `_shared/authoring-formats.md` | re-sync embeds |
| Ditamap / keys | `dita-map-builder` / `dita-reuse-keys` / `dita-topic-writer` | — |
| Skipped research / wrong stage | `technical-writing-pro-max` + `AGENTS.md` | — |
| Clarifying question quality | `clarifying-questions` / `follow-up-interviewer` | — |
| Ship gate softness | `docs-quality-scorer` | — |
| Lint false positives/negatives | `docs-lint-check` | — |
| Company voice interview gaps | `style-guide-builder` + project `docs/style-guide.md` | — |
| Preferred terms | `terminology-keeper` + `docs/word-list.md` | — |
| Learning loop itself broken | `docs-self-learn` (this skill) | — |
| AI-answer citations / FAQ extractability | `aeo-writer` | — |
| Entity / generative-engine grounding | `geo-writer` | — |
| Coding-agent ambiguous docs | `agents-docs-writer` | — |

## Project vs pack

| Location | When |
| --- | --- |
| TWPM git repo `skills/…` | Improving the published pack |
| Consumer `.cursor/skills/…` (or init path) | Project-only lessons; still write `.agents/twpm-learnings.md` |
| `.agents/twpm-learnings.md` | Always on encode or ledger-only |
| `docs/style-guide.md` / `docs/word-list.md` | Company-specific; do not put in public pack unless upstreaming |

## Never

- Patch all 31 skills for one voice nit.  
- Put a company-only rule into the public pack without the user asking to upstream.  
- Delete gates unrelated to the lesson.
