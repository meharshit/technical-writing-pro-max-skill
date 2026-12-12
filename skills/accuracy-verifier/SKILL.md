---
name: accuracy-verifier
description: >-
  Verifies documentation claims against a fact ledger, OpenAPI, code, UI, or named sources
  for Markdown/MDX or DITA. Use before publish or when suspecting invented behavior. Why:
  fluent prose can still be false.
metadata:
  version: 0.3.0
---

# Accuracy verifier

## Why this skill exists

Editorial polish does not prove truth. This skill inventories consequential claims and maps each one to a source with verified | unverified | conflict | proposed statuses so false confidence does not ship.

**Empirical fixtures:** `examples/fixtures/accuracy-suite/` plants wrong docs against truth files. A correct run must **fail** those pages (Do not ship / Fix then ship). Machine check: `npm run accuracy:fixtures`.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Pre-publish or PR docs review | Truth gate | No page yet | Research/write first |
| User worries about invented fields | Direct | Style-only complaint | `docs-humanizer` / `prose-editor` |
| After humanizer rewrote sentences | Ensure meaning unchanged | Map/key design questions | DITA sisters |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | Writer + `docs-humanizer` | Artifact exists |
| Sister | `fact-ledger` | Preferred source table |
| After fail | `clarifying-questions` / `follow-up-interviewer` | Close gaps |
| After | `docs-quality-scorer` | Accuracy layer input |

## Authoring formats

Runs on **Markdown and DITA**. DITA edits = text nodes only. Full rules: `references/authoring-formats.md`.


## How to think

Consequential claims include: behavior, limits, field names, requiredness, defaults, UI labels, step outcomes, error codes, permissions, and clinical statements.  
Sources win in this order unless eng overrides in writing: shipped code / OpenAPI / live UI → GA behavior → fact ledger → PRD → chat.  
Open PR behavior is `proposed`, not verified GA. Do not "fix" docs by inventing the missing source.

## Procedure

1. Confirm authoring format (`markdown` | `dita`).
2. Inventory consequential claims (quote or paraphrase tightly).
3. Map each claim to ledger row, OpenAPI path, code symbol, UI label, or SME answer.
4. Status: `verified` | `unverified` | `conflict` | `proposed` (open PR only).
5. Severity: Blocking (ship-stop) vs remainder.
6. Report only unless asked to patch — then patch with TODOs for unverified bits and re-check.

## Best-case path

Page → claim inventory → all verified against primary sources → pass.

## Edge cases

| Case | What to do |
| --- | --- |
| Example output not runnable here | Mark unverified unless captured from system |
| Medical claims | Require clinical owner source or Fail |
| Docs written from open PR | Fail GA accuracy if claims are still `proposed` |
| Humanizer changed a number/name | Treat as new claim; re-verify |
| DITA conref'd text | Verify the source topic, not only the reuse site |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Miss topic-level claims | Authoring formats first |
| Spot-check only | Missed landmine | Inventory all consequential claims |
| Silent rewrite | New inventions | Report only unless asked to fix |
| Trusting PRD over OpenAPI | Wrong integrator contract | Source priority order |

## Output contract

```markdown
# Accuracy report
- Format: markdown | dita
- Path:
| Claim | Source | Status | Severity |
## Blocking
## Unverified remainder
## Recommendation
Ship | Fix then ship | Do not ship
```

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Consequential claims inventoried
- [ ] Statuses assigned
- [ ] Blocking conflicts highlighted
