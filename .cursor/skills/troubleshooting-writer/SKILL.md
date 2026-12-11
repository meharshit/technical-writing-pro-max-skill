---
name: troubleshooting-writer
description: >-
  Writes symptom-to-fix troubleshooting in Markdown/MDX or DITA troubleshooting topics.
  Use when readers are already failing or support needs a public debug tree. Why:
  happy-path how-tos do not recover them.
metadata:
  version: 0.2.0
---

# Troubleshooting writer

## Why this skill exists

Failed jobs need symptom → likely cause → fix → verify. Success-path how-tos bury this. This skill writes diagnostic pages that match how support and engineers debug — using real errors only — in Markdown or DITA `troubleshooting`.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Error codes, failure FAQ, debug guide | Failure-first | Happy-path setup | `how-to-writer` / `sdk-guide-writer` |
| Support needs a public tree | Deflect tickets | Unknown errors with no sources | Research first; no invented codes |
| Reader is already stuck | Recovery job | Explaining architecture | `concept-writer` |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `fact-ledger` of real errors | Truth |
| Sister | `api-reference-writer` | Link error payloads |
| After | `docs-humanizer`, `accuracy-verifier` | Required |
| DITA deepen | `dita-topic-writer` / `dita-map-builder` | typed troubleshooting + map |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`. Do not restate shared detection rules here.

| Format | Ship |
| --- | --- |
| `markdown` | troubleshooting page |
| `dita` | `troubleshooting` topic |

## How to think

Lead with the symptom the reader sees (message, UI state, HTTP code). Match fix depth to a stuck reader who already tried the happy path — no architecture lecture. Order entries by frequency or severity. Each entry: if you see X → check Y → do Z → expect W. No blame. Do not invent error codes.

## Workflow

Three phases. Shared gates: `references/write-gates.md`.

### Phase 1 — Understand

1. **Reader context**: who is stuck (integrator, admin, clinician-facing eng), what they already tried, recovery objective (one sentence).
2. **Scope test**: failure recovery only. Happy path → link how-to. Mental model → link concept. Full error schema tables → link API/reference.
3. **Format + ledger**: `format: markdown | dita`. Inventory real symptoms/errors from ledger, support, logs, or OpenAPI — no invented codes.

### Phase 2 — Author

1. Open craft refs if present: `references/tech-writing-craft.md` + `references/troubleshooting-examples.md`.
1. Build a symptom index first.
2. Structure:
   - `markdown`: Symptom index → Entries (symptom, causes, fix, verify) → Still stuck (approved support path only)
   - `dita`: `troubleshooting` topic with the same symptom → cause → fix → verify structure; deepen with `dita-topic-writer` if needed
3. Fixes that are mini-procedures stay short; link full how-tos for long recoveries. Label unverified workarounds clearly — never present guesses as GA.

### Phase 3 — Validate

1. Apply write gates → `docs-humanizer` → accuracy on codes and fix steps.
2. DITA: well-formed XML; schema validation when tooling exists.
3. Pass quality acceptance below.

## Best-case path

Real error inventory → symptom index → fixes with verify → humanizer → accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| Overlapping symptoms | Decision questions between causes |
| Intermittent failure | State timing/environment checks |
| No support channel allowed | Omit invented mailto; use company-approved contact only |
| Auth failures dominate | Link auth how-to; keep entries short |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| Invented error codes | Wild goose chase | Ledger only |
| Fix without verify | False success | Verify step required |
| Happy-path lecture | Stuck readers bounce | Scope test; symptom-first |
| Wrong audience depth | Unusable or patronizing | Reader context |

## Output contract

Troubleshooting page/topic with symptom index, real errors, fix + verify (Markdown or DITA).

## Quality acceptance (done)

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Reader + recovery objective recorded
- [ ] Symptom-first index; scope pure (no happy-path tutorial)
- [ ] Real errors only; workarounds labeled if unverified
- [ ] Verify on each entry
- [ ] Claims ledger-backed (or `[TODO]`)
- [ ] `docs-humanizer` run; accuracy done or handed off
- [ ] DITA: valid troubleshooting structure; schema check when available
