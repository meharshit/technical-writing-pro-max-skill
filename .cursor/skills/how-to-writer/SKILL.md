---
name: how-to-writer
description: >-
  Writes task-first how-to guides for competent readers in Markdown/MDX or DITA task
  topics. Use when documenting one job with steps, rotating keys, create-then-verify
  flows, or how-do-I for someone who already knows the product. Loads craft examples
  before drafting. Why: tutorials teach; how-tos finish a task without the lesson.
metadata:
  version: 0.2.0
---

# How-to writer

## Why this skill exists

Competent readers need a straight path to finish one job. How-tos fail when they turn into tutorials, dump concepts mid-step, or invent UI/API details. This skill keeps one job, one mode, and ledger-backed steps in Markdown or DITA `task`.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Reader already knows the product enough to act | How-to fit | Reader needs a first success lesson | `tutorial-writer` |
| One concrete job ("create a session", "rotate a key") | Finishable | Explaining why a system exists | `concept-writer` |
| Ledger supports the steps | Truth available | Blockers open | Research first |
| General developer docs | Fit | Medical / product UI / design-system / SDK-path dominant | Prefer domain skill; reuse this shape |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `docs-planner`, `fact-ledger` | Scope + facts |
| After | `docs-humanizer` (required) | Anti-slop |
| After | `accuracy-verifier` | Claim check |
| Instead | Domain writers | When domain rules dominate |
| DITA deepen | `dita-topic-writer` / `dita-map-builder` / `dita-reuse-keys` | Schema, maps, keys — this skill still drafts `task` DITA |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`. Do not restate shared detection rules here.

| Format | Ship |
| --- | --- |
| `markdown` | how-to page (`.md` / `.mdx`) |
| `dita` | `task` topic (`title`, `shortdesc`, `prereq`/`context`, `steps`/`cmd`, `result`) |

## How to think

Title names the job. Lead states the outcome in one or two sentences — no "In this guide you will learn…". Match step detail to what this competent reader still needs; link concepts instead of lecturing. Prerequisites before commands. Put the condition before the action. Every procedure needs a verify step. Never invent UI labels, flags, or responses.

## Workflow

Three phases. Shared gates: `references/write-gates.md`.

### Phase 1 — Understand

1. **Reader context**: role, prerequisite competence (what they already know), job outcome (one sentence).
2. **Scope test**: one job only. Concepts → link `concept-writer`. Lookup tables → link `reference-writer`. Teaching path → `tutorial-writer` instead.
3. **Format + ledger**: `format: markdown | dita`. Every step and expected result maps to ledger/source.

### Phase 2 — Author

1. **Open craft before drafting** (required):
   - `references/tech-writing-craft.md` — voice, leads, condition-before-action
   - `references/how-to-examples.md` — title/lead/prereq/steps/verify shapes (fictional ParcelKit; replace with ledger facts)
   - Optional search: `python3 …/scripts/search.py "condition before" --domain style` and `"explain first" --domain prose`
2. Draft only the happy path first; forks as substeps.
3. Structure:
   - `markdown`: Lead → Prerequisites → Numbered steps (condition before command) → Verify → optional Troubleshooting → Next steps
   - `dita`: `task` with the same information (`context`/`prereq`, `steps`/`step`/`cmd`, `stepresult`/`result`). Use `dita-topic-writer` skeletons if needed. Prefer real `cmd` over paragraph procedures.
4. Lead is mechanism/outcome first — never "In this guide you will learn…".
5. Examples in steps must be verified (ledger/code) or marked hypothetical — never invent GA behavior.
6. Destructive actions: warning before the step.

### Phase 3 — Validate

1. Apply write gates → `docs-humanizer` → `accuracy-verifier` (and lint/review as needed).
2. DITA: well-formed XML; schema validation when tooling exists.
3. Pass quality acceptance below.

## Best-case path

Ledger → one job → steps with verify → humanizer → accuracy check.

## Edge cases

| Case | What to do |
| --- | --- |
| Branching paths | Common path first; forks as substeps |
| Destructive action | Warning before the step |
| UI labels unstable | Prefer role + location; confirm labels |
| API + UI in one job | Prefer one surface; link the other |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| Mode mix (tutorial/concept dump) | Unfinishable page | Scope test; link out |
| Invented detail | Broken trust | Ledger only |
| No verify step | Reader cannot tell success | Require verify |
| Wrong depth | Lectures or missing critical prereqs | Reader context |

## Output contract

One how-to as Markdown/MDX **or** DITA `task`, TODOs visible if any, with stated job outcome and verify step.

## Quality acceptance (done)

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Reader competence + single job outcome recorded
- [ ] Scope pure: no concept essay, no tutorial sprawl
- [ ] Craft refs opened (`tech-writing-craft.md` + `how-to-examples.md`)
- [ ] Lead is mechanism/outcome first (no "In this guide you will learn")
- [ ] Prerequisites + numbered steps + condition-before-action + verify present
- [ ] Claims/steps ledger-backed (or `[TODO]`)
- [ ] Terminology consistent; no invented UI/API detail
- [ ] `docs-humanizer` run; accuracy handed off or done
- [ ] DITA: valid `task` structure; schema check when available
