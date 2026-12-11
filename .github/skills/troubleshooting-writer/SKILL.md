---
name: troubleshooting-writer
description: >-
  Writes symptom-to-fix troubleshooting in Markdown/MDX or DITA troubleshooting topics.
  Use when readers are already failing. Why: happy-path how-tos do not recover them.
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

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | troubleshooting page |
| `dita` | `troubleshooting` topic |


## How to think

Lead with the symptom the reader sees (message, UI state, HTTP code). Order entries by frequency or severity. Each entry: if you see X → check Y → do Z → expect W. No blame. Do not invent error codes — omit or `[TODO]`.

## Procedure

1. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
2. Collect real symptoms/errors from ledger, support, logs, or OpenAPI error catalog.
3. Draft:
   - `markdown`: Symptom index → Entries (symptom, causes, fix, verify) → Still stuck (approved support path)
   - `dita`: `troubleshooting` topic with the same symptom → cause → fix → verify structure
4. Apply shared write gates; humanize; accuracy-check codes and fix steps.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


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
| Happy-path lecture | Stuck readers bounce | Symptom-first only |

## Output contract

Troubleshooting page/topic with symptom index, real errors, fix + verify (Markdown or DITA).

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Symptom-first index
- [ ] Real errors only
- [ ] Verify on each entry
- [ ] Humanizer run
