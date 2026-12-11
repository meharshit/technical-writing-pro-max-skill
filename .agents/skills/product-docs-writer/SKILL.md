---
name: product-docs-writer
description: >-
  Writes end-user and admin product docs in Markdown/MDX or DITA. Use for Console UI
  tasks, invites, settings, or non-API product jobs. Why: API guides are the wrong mode
  for admins.
metadata:
  version: 0.2.0
---

# Product docs writer

## Why this skill exists

Product readers need UI jobs: where to click, what they should see, who can do it. This skill writes task docs in product language with exact UI labels and role prerequisites — in Markdown or DITA `task` — without API jargon that operators do not use.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Admin/end-user how-to in the product | UI job | Integrator SDK task | `sdk-guide-writer` |
| Feature overview for operators | Product domain | Design system component API | `ui-ux-docs-writer` |
| Labels/roles confirmed | Truth | Labels unknown | Research / live UI check |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `fact-ledger` (UI labels, roles) | Truth |
| Structure | `how-to-writer` / `concept-writer` | May reuse shapes |
| After | `docs-humanizer`, `accuracy-verifier` | Required |
| DITA deepen | `dita-topic-writer` / `dita-map-builder` | task topics + map |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | product task/concept page |
| `dita` | `task` topic (primary) |


## How to think

Match UI labels exactly. State role/permission gates first. Prefer one happy path. Screenshots only when labels alone fail; keep accurate alt text. Never invent menu names.

## Procedure

1. Open craft refs: `references/tech-writing-craft.md` + `references/product-examples.md`.
2. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
3. Name role + job + success signal in the UI.
4. Draft: Lead → Who can do this → Steps → Verify in UI → Troubleshooting.
5. Confirm every label against live UI or ledger; `[TODO]` if unverified.
6. Apply shared write gates; humanize; accuracy-check labels and roles.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


## Best-case path

UI-confirmed labels → role-gated steps → verify → humanizer → accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| Role-specific UI | Separate pages or clearly branched steps |
| Feature flag | State flag/entitlement; do not imply everyone sees it |
| Mobile vs desktop | Call out platform differences |
| Admin API + UI | Prefer UI path here; link API docs |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| Code jargon for admins | Bounce | Product vocabulary |
| Invented labels | Support tickets | Live UI / ledger |
| Missing role gate | Unauthorized dead ends | Who-can section first |

## Output contract

Product task or concept page with role + UI-accurate steps (Markdown or DITA).

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Role stated
- [ ] Labels verified or TODO
- [ ] Verify step present
- [ ] Humanizer run
