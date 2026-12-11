# Technical Writing Pro Max — agent routing

Portable **Agent Skills** (`SKILL.md`). Install with:

```bash
npx technical-writing-pro-max-cli init --ai <claude|cursor|codex|antigravity|vscode|…|all>
twpm platforms
```

## Which skill when (why)

| Need | Skill | Why |
| --- | --- | --- |
| Unclear stage/domain | `technical-writing-pro-max` | Stops premature drafting |
| Read PRD/eng doc | `source-analyzer` (`product`) | Intent ≠ shipped truth |
| Write docs from a PR / branch | `source-analyzer` (`pr` + `code`) | Diff-first; mark `proposed` |
| Write docs from OpenAPI/SDK/repo | `source-analyzer` (`code`) | Contracts before prose |
| Unblock gaps | `clarifying-questions` → `follow-up-interviewer` | Answer-shaped closure |
| Lock facts | `fact-ledger` | Writers need atoms |
| Page map | `docs-planner` | One job per page |
| House voice | `style-guide-builder` / `terminology-keeper` | Interview then enforce |
| SDK path / API lookup | `sdk-guide-writer` / `api-reference-writer` | Different jobs |
| Product UI tasks | `product-docs-writer` | Roles + labels |
| Design system | `ui-ux-docs-writer` | Components/states/a11y |
| Health-tech | `medical-docs-writer` | Clinical claim gates |
| Diátaxis / domain page (MD **or** DITA) | `how-to` / `concept` / `tutorial` / `reference` / domain writers | Same job; set `format` |
| **DITA deepen** (schema / hard typing) | `dita-topic-writer` | Typed concept/task/reference/troubleshooting |
| **DITA maps** | `dita-map-builder` | Hierarchy + reltables |
| **DITA reuse** | `dita-reuse-keys` | keys / conref / conkeyref |
| Failures / upgrades | `troubleshooting-writer` / `migration-guide-writer` | Symptom-first / breaks |
| After any draft | `docs-humanizer` | Mandatory; XML = text nodes only |
| Ship gate | `accuracy-verifier` → lint → review → `docs-quality-scorer` | Truth then Pass/Fail |
| Corpus rot | `docs-auditor` | Keep/merge/delete backlog |
| **User feedback / self-improve skills** | `docs-self-learn` | Learning loop — ledger + skill patches |
| **AEO / AI-answer citations** | `aeo-writer` | Answer-first, citeable passages |
| **GEO / generative-engine grounding** | `geo-writer` | Entities + topic clusters |
| **Agent-friendly / llms.txt-style docs** | `agents-docs-writer` | Deterministic steps for coding agents |

## Hard gates

1. Do not invent product or clinical behavior.
2. Blocking gaps → questions, not draft.
3. Open PR behavior is `proposed`, not GA.
4. **Authoring format is first-class:** every skill supports Markdown/MDX **and** DITA/XML. Detect or ask (`markdown` | `dita`). Not every skill always emits `.dita` — every skill must know both. See `docs/AUTHORING-FORMATS.md`.
5. Every draft ends with `docs-humanizer` (do not break DITA tags).
6. Prefer project `docs/style-guide.md` when present.
7. Recurring user corrections → `docs-self-learn` (do not only apologize in chat).
