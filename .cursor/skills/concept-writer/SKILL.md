---
name: concept-writer
description: >-
  Writes concept and explanation pages for why or how something works, in Markdown/MDX or
  DITA concept topics. Use for mental models, what-is pages, or bounded understanding —
  not procedures. Loads craft examples before drafting. Why: stuffing steps into concepts
  hides both jobs.
metadata:
  version: 0.2.0
---

# Concept writer

## Why this skill exists

Readers sometimes need a mental model before they act. Concepts fail when they become step dumps or unbounded essays. This skill explains one idea with concrete examples and clear boundaries, in Markdown or DITA `concept`.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Reader needs "what / why / how it fits" | Explanation fit | Reader needs to finish a task now | `how-to-writer` |
| Bounded topic (one mechanism, one object) | Finishable | End-to-end first project | `tutorial-writer` |
| Lookup facts dominate | Wrong mode | Field lists / enums / limits | `reference-writer` |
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

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`. Do not restate shared detection rules here.

| Format | Ship |
| --- | --- |
| `markdown` | concept page (`.md` / `.mdx`) |
| `dita` | `concept` topic — no procedure `steps` |

## How to think

Lock the reader and one question first. Lead with a concrete example that shows the idea in a realistic product scenario, then the mechanism, then contrast with neighbor concepts. Match depth to what this reader still lacks — do not re-teach prerequisites they already have. Never invent architecture, config, or behavior; mark hypotheticals clearly. Procedures and lookup tables belong on other pages.

## Workflow

Three phases. Shared gates live in `references/write-gates.md` — apply them; do not duplicate them here.

### Phase 1 — Understand

1. **Reader context** (write once before drafting):
   - Role (who)
   - Prerequisite knowledge (what they already know — do not re-explain)
   - Learning objective (one sentence: what they should be able to explain or decide after reading)
2. **Scope test** (must pass before draft):
   - One identifiable reader question this page answers
   - Related concepts that belong on **separate** pages (list titles; do not draft them here)
   - Anything procedural → hand to `how-to-writer` (link only)
   - Anything lookup-shaped → hand to `reference-writer` (link only)
   - If the page would need two mental models as primary content → split or contrast briefly and link
3. **Format + ledger**: `format: markdown | dita`. Claims must map to `fact-ledger` rows or explicit sources. Ask once if format or blockers are unknown.

### Phase 2 — Author

1. **Open craft before drafting** (required):
   - `references/tech-writing-craft.md`
   - `references/concept-examples.md` (fictional ParcelKit shapes; replace with ledger facts)
   - Optional: `search.py "explain first" --domain prose` / `"mechanism" --domain style`
2. **Example first**
   - At least one technically accurate, product-relevant example
   - Show what happens and why (mechanism, not a step list)
   - Label clearly: **verified** (ledger / code / OpenAPI / shipped UI) vs **hypothetical** (teaching only — no invented product claims)
3. **Structure**
   - `markdown`: Lead definition → Concrete example → How it works → When to use / contrast → Optional details → Links to how-to and reference
   - `dita`: Same content in a valid `concept` topic:
     - `title`, `shortdesc` (definition + objective; no steps)
     - `conbody` for explanation
     - Use `section` for major facets; `example` for worked illustrations
     - Prefer semantic elements (`p`, `ul`/`ol` for non-procedural lists, `codeblock`, `note`) over fake procedures
     - **Prohibit** task `steps` / `step` / `cmd` inside this concept topic — move those to a `task` via `how-to-writer` / `dita-topic-writer`
     - For hard typing or skeletons, deepen with `dita-topic-writer`; maps/keys via sister DITA skills
4. Opening definition is mechanism-first — no marketing fluff, no "In this article we will explore…".
5. Stay inside the scope test. Prefer a short page that answers one question over a broad essay.

### Phase 3 — Validate

1. Apply `references/write-gates.md`.
2. Run `docs-humanizer` (DITA: text nodes only).
3. Hand to `accuracy-verifier` (and lint/review/score as the pipeline requires).
4. If `dita` and the project has DITA-OT / schematron / IDE validation, run it and fix schema errors before done.
5. Pass the **Quality acceptance** checklist below.

## Best-case path

Reader + one question + ledger → example-first explanation → humanizer → accuracy → link to tasks/reference.

## Edge cases

| Case | What to do |
| --- | --- |
| Temptation to add steps | Move to how-to; link |
| Two competing mental models | Contrast table; pick product truth from ledger |
| Deep theory | Cut or split; keep only what changes reader decisions |
| Example needs fake product detail | Mark hypothetical; or `[TODO]` and ask — never invent GA behavior |
| Reader already expert | Skip basics; go straight to mechanism and boundaries |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| No reader / objective | Wrong depth or lectures | Phase 1 reader context |
| Scope sprawl | Long multi-topic essay | Scope test; one question |
| Procedure inside concept | Unreusable / unfinishable | Mode purity; no `steps` |
| Invented architecture | False confidence | Ledger only; label hypotheticals |
| Abstract-only page | Fog; no transfer | Example before mechanism |
| Duplicate shared rules | Drift from pack | Point to `references/*` |

## Output contract

One concept as Markdown/MDX **or** DITA `concept`, with:

- Stated reader + learning objective (in draft notes or `shortdesc` / lead)
- One primary question answered
- At least one labeled example (verified or hypothetical)
- Links out to how-to / reference where action or lookup belongs

## Quality acceptance (done)

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Reader role, prerequisites, and one learning objective recorded
- [ ] Scope test passed: one question; out-of-scope concepts listed or linked, not drafted
- [ ] Craft refs opened (`tech-writing-craft.md` + `concept-examples.md`)
- [ ] Opening definition is clear and mechanism-first in the first screen
- [ ] Coherent mental model; no unsupported architectural assumptions
- [ ] Example present, useful, and labeled verified vs hypothetical
- [ ] Product terminology matches ledger / terminology-keeper
- [ ] Claims are fact-ledger-backed (or visible `[TODO]`)
- [ ] No step list / no DITA `steps` in the concept
- [ ] Links to procedures and references where needed; no unnecessary repetition
- [ ] `docs-humanizer` run; accuracy review handed off or completed
- [ ] DITA: well-formed XML; schema validation run when tooling exists
