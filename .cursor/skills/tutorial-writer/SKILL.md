---
name: tutorial-writer
description: >-
  Writes learn-by-doing tutorials in Markdown/MDX or as a DITA topic set. Use when the
  reader must practice a path end to end. Why: how-tos assume competence; tutorials teach.
---

# Tutorial writer

## Why this skill exists

New readers need a supervised first success: what they will build, a safe sandbox, steps with visible results, and a recap. Tutorials fail when they assume competence (how-to voice) or sprawl without checkpoints. This skill teaches one path in Markdown or a small DITA topic set.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| First-time success / learning path | Tutorial fit | Competent reader finishing a job | `how-to-writer` |
| Sample project or sandbox exists or can be specified | Practice possible | Only abstract explanation | `concept-writer` |
| Ledger supports commands and expected output | Truth available | Blockers open | Research first |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `docs-planner`, `fact-ledger` | Scope + facts |
| After | `docs-humanizer` (required) | Anti-slop |
| After | `accuracy-verifier` | Expected outputs must be real |
| Instead | `how-to-writer` | If reader is already competent |
| DITA deepen | `dita-topic-writer` / `dita-map-builder` | Split learning path into typed topics + map |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | tutorial page or short series |
| `dita` | map of `task` + supporting `concept` topics |


## How to think

Promise a specific build. Keep the happy path short. Show what "good" looks like after each major step. Recap skills gained; link how-tos for production variants. Never skip prerequisites that make step 1 fail.

## Procedure

1. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
2. Name the learner, the artifact they will build, and the time box if known.
3. Draft:
   - `markdown`: What you will build → Prerequisites / sandbox → Steps with visible results → Recap → Next how-tos
   - `dita`: Split into typed topics; map learning order with `dita-map-builder`
4. Apply shared write gates.
5. Run `docs-humanizer`.
6. Verify expected outputs against ledger/code samples.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


## Best-case path

Sandbox facts → promised build → checkpoint steps → recap → humanizer → accuracy on outputs.

## Edge cases

| Case | What to do |
| --- | --- |
| Reader already competent | Prefer how-to; link tutorial only if they ask to learn |
| Long setup | Split setup tutorial vs feature tutorial |
| Flaky environments | State expected output and common failure |
| Paid/cloud deps | Call out cost/account needs in prerequisites |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| How-to voice without teaching | Learners stuck | Checkpoints + promised build |
| Fake sample output | Broken trust | Ledger / captured output |
| Mega-page with three apps | Nobody finishes | Planner split |

## Output contract

Tutorial page or DITA topic set with promised build, checkpoints, and recap.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Promised build + prerequisites
- [ ] Visible results on major steps
- [ ] Ledger-backed outputs
- [ ] Humanizer run
