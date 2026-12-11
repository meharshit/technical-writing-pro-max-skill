---
name: tutorial-writer
description: >-
  Writes learn-by-doing tutorials in Markdown/MDX or as a DITA topic set. Use for
  first-success paths with checkpoints and a promised build. Loads craft examples before
  drafting. Why: how-tos assume competence; tutorials teach.
metadata:
  version: 0.2.0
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

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`. Do not restate shared detection rules here.

| Format | Ship |
| --- | --- |
| `markdown` | tutorial page or short series |
| `dita` | map of `task` + supporting `concept` topics |

## How to think

Promise a specific build. Name the learner and what success looks like. Keep the happy path short. Show what "good" looks like after each major step. Recap skills gained; link how-tos for production variants. Never skip prerequisites that make step 1 fail. Never invent sample output.

## Workflow

Three phases. Shared gates: `references/write-gates.md`.

### Phase 1 — Understand

1. **Reader context**: learner role, starting knowledge, learning objective (artifact they can build + what they will understand).
2. **Scope test**: one promised build / one path. Production variants → link `how-to-writer`. Deep theory → short concept link, do not dump. If three apps would appear, split via `docs-planner`.
3. **Format + ledger**: `format: markdown | dita`. Commands and expected outputs must be captured or ledger-backed.

### Phase 2 — Author

1. **Open craft before drafting** (required): `references/tech-writing-craft.md` + `references/tutorial-examples.md` (fictional ParcelKit; replace with ledger facts). Optional: `search.py` `--domain prose` / `style`.
2. Example-first teaching: show the artifact early; explain only what the learner needs for the next checkpoint.
3. Structure:
   - `markdown`: What you will build → Prerequisites / sandbox → Steps with visible results → Recap → Next how-tos
   - `dita`: Split into typed topics (`task` for practice steps, `concept` only when a model is required); map order with `dita-map-builder`. No mixed mega-topic.
4. Label sample data: verified capture vs hypothetical teaching data.

### Phase 3 — Validate

1. Apply write gates → `docs-humanizer` → accuracy on every expected output.
2. DITA: well-formed topics + map; schema validation when tooling exists.
3. Pass quality acceptance below.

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
| Mega-page with three apps | Nobody finishes | Planner split + scope test |
| Missing learner context | Wrong pace | Phase 1 reader context |

## Output contract

Tutorial page or DITA topic set with promised build, checkpoints, recap, and labeled sample outputs.

## Quality acceptance (done)

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Learner + learning objective + promised build recorded
- [ ] Scope: one path; variants linked out
- [ ] Craft refs opened (`tech-writing-craft.md` + `tutorial-examples.md`)
- [ ] Prerequisites / sandbox stated
- [ ] Visible results on major steps; outputs verified or `[TODO]`
- [ ] Recap + next how-tos present
- [ ] `docs-humanizer` run; accuracy on outputs done or handed off
- [ ] DITA: typed topics + map; schema check when available
