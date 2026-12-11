---
name: concept-writer
description: >-
  Writes concept and explanation pages for why or how something works, in Markdown/MDX or
  DITA concept topics. Use for bounded understanding, not procedures. Why: stuffing steps
  into concepts hides both jobs.
---

# Concept writer

## Why this skill exists

Readers sometimes need a mental model before they act. Concepts fail when they become step dumps or unbounded essays. This skill explains one idea with concrete examples and clear boundaries, in Markdown or DITA `concept`.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Reader needs "what / why / how it fits" | Explanation fit | Reader needs to finish a task now | `how-to-writer` |
| Bounded topic (one mechanism, one object) | Finishable | End-to-end first project | `tutorial-writer` |
| Ledger supports the claims | Truth available | Blockers open | Research first |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `docs-planner`, `fact-ledger` | Scope + facts |
| After | `docs-humanizer` (required) | Anti-slop |
| After | `accuracy-verifier` | Claim check |
| Link out | `how-to-writer` / `reference-writer` | Action and lookup live elsewhere |
| DITA deepen | `dita-topic-writer` / `dita-map-builder` / `dita-reuse-keys` | Schema, maps, keys |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | concept page |
| `dita` | `concept` topic (`conbody`) — no procedure steps |


## How to think

Start from a concrete example, then the mechanism, then when to use it vs a neighbor concept. Do not hide a how-to inside. Prefer diagrams only when they carry load. Keep the page scannable: short sections, one idea each.

## Procedure

1. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
2. Name the single idea and the reader who needs it.
3. Draft:
   - `markdown`: Lead (what this is) → Concrete example → How it works → When to use / contrast → Details → Links to how-to/reference
   - `dita`: same content in `conbody`; no `steps`
4. Apply shared write gates.
5. Run `docs-humanizer`.
6. Hand to accuracy / lint / review as needed.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


## Best-case path

Ledger → one idea → example-first explanation → humanizer → link to tasks.

## Edge cases

| Case | What to do |
| --- | --- |
| Temptation to add steps | Move to how-to; link |
| Two competing mental models | Contrast table; pick product truth |
| Deep theory | Cut or split; keep only what changes reader decisions |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| Procedure inside concept | Unreusable / unfinishable | Mode purity |
| Invented architecture | False confidence | Ledger only |
| No example | Abstract fog | Example before mechanism |

## Output contract

One concept as Markdown/MDX **or** DITA `concept`, with links out to tasks/reference.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] One idea; no step list
- [ ] Concrete example present
- [ ] Ledger-backed
- [ ] Humanizer run
