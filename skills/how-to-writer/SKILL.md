---
name: how-to-writer
description: >-
  Writes task-first how-to guides for competent readers in Markdown/MDX or DITA task
  topics. Use when documenting one job with steps. Why: tutorials teach; how-tos finish a
  task without the lesson.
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

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | how-to page (`.md` / `.mdx`) |
| `dita` | `task` topic (`title`, `shortdesc`, `prereq`/`context`, `steps`/`cmd`, `result`) |


## How to think

Title names the job. Lead states the outcome in one or two sentences — no "In this guide you will learn…". Prerequisites before commands. Put the condition before the action ("If the key is expired, rotate it"). Every procedure needs a verify step. Link out for concepts; do not lecture mid-step.

## Procedure

1. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
2. Confirm mode `how-to` and the single reader job.
3. Draft:
   - `markdown`: Lead → Prerequisites → Numbered steps (condition before command) → Verify → optional Troubleshooting → Next steps
   - `dita`: `task` with the same information in task elements; use skeletons from `dita-topic-writer` if needed
4. Apply shared write gates.
5. Run `docs-humanizer`.
6. Hand to accuracy / lint / review as needed.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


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
| Mode mix (tutorial/concept dump) | Unfinishable page | One mode; link out |
| Invented detail | Broken trust | Ledger only |
| No verify step | Reader cannot tell success | Require verify |

## Output contract

One how-to as Markdown/MDX **or** DITA `task`, TODOs visible if any.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Single job; mode pure
- [ ] Prerequisites + verify present
- [ ] Ledger-backed
- [ ] Humanizer run
