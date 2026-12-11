---
name: reference-writer
description: >-
  Writes dry lookup reference pages in Markdown/MDX or DITA reference topics. Use for
  enums, config keys, CLI commands, or non-HTTP reference tables. Why: mixing howto into
  reference ruins both.
metadata:
  version: 0.2.0
---

# Reference writer

## Why this skill exists

Lookup pages must mirror the system: fields, flags, limits, enums, commands. Reference fails when it narrates or invents values. This skill ships scannable, contract-faithful reference in Markdown or DITA `reference`.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Reader is hunting a fact | Lookup fit | Reader needs a procedure | `how-to-writer` |
| Shape can mirror the system (tables, lists) | Scannable | Teaching a first project | `tutorial-writer` |
| OpenAPI/code/UI is available | Truth | Blockers open | Research first |
| Non-HTTP reference (CLI, config, events) | This skill | Full HTTP API contract pages | `api-reference-writer` |
| Explaining why something exists | Wrong mode | Mental model page | `concept-writer` |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `fact-ledger`, OpenAPI/code | Truth |
| After | `docs-humanizer` | Light touch — keep dry |
| After | `accuracy-verifier` | Field-level check |
| Sister | `api-reference-writer` | HTTP/OpenAPI-shaped endpoints |
| DITA deepen | `dita-topic-writer` / `dita-map-builder` | `reference` typing + maps |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`. Do not restate shared detection rules here.

| Format | Ship |
| --- | --- |
| `markdown` | reference page with tables/lists |
| `dita` | `reference` topic (`refbody`) |

## How to think

Dry is a feature. Name the object set and the reader’s lookup goal first. Lead with what the object is in one or two sentences, then structured facts. Consistency of columns beats prose. Never invent enums, defaults, or limits — `[TODO]` or omit. One short verified example is enough; procedures live in how-tos.

## Workflow

Three phases. Shared gates: `references/write-gates.md`.

### Phase 1 — Understand

1. **Reader context**: who hunts this fact (integrator, admin, operator), what they already know, lookup objective (one sentence).
2. **Scope test**: one object set (or tightly related family). Narratives → `concept-writer`. Steps → `how-to-writer`. HTTP API surface → `api-reference-writer`.
3. **Format + source of truth**: `format: markdown | dita`. Prefer OpenAPI/code/UI over PRD when they conflict (see write gates).

### Phase 2 — Author

1. **Open craft before drafting** (required): `references/tech-writing-craft.md` + `references/reference-examples.md` (fictional ParcelKit; replace with ledger facts). Optional: `search.py` `--domain style` / `prose`.
2. Fix the table/list schema before filling rows (same columns throughout).
3. Structure:
   - `markdown`: Intro → Tables/lists mirroring the system → Errors/limits → Minimal example (verified or labeled hypothetical)
   - `dita`: `reference` with `refbody`; use `section` / `simpletable` / `properties` patterns per project; deepen with `dita-topic-writer` if needed. No task `steps`.
4. Dry intro is mechanism-first (one or two sentences) — no marketing fluff.
5. Mark deprecated fields; link migration when relevant.

### Phase 3 — Validate

1. Apply write gates → light `docs-humanizer` (strip fluff only) → field-level `accuracy-verifier`.
2. DITA: well-formed XML; schema validation when tooling exists.
3. Pass quality acceptance below.

## Best-case path

Contract source → mirrored tables → dry intro → humanizer light → accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| Huge field set | Group by object; consider generated tables + wrapper prose |
| Deprecated fields | Mark deprecated; link migration |
| Examples need narrative | One short example; link how-to for full path |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| How-to smuggled in | Unusable lookup | Scope test |
| Invented defaults | Integrator bugs | Source or TODO |
| Inconsistent columns | Slow scan | Fix table schema first |
| Concept essay | Wrong mode | Link `concept-writer` |

## Output contract

One reference page/topic mirroring the system, Markdown or DITA `reference`, with stated object set and source of truth.

## Quality acceptance (done)

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Reader + lookup objective recorded
- [ ] Craft refs opened (`tech-writing-craft.md` + `reference-examples.md`)
- [ ] Scope pure: tables/lists dominate; no procedure dump
- [ ] Columns consistent; values match source or `[TODO]`
- [ ] No invented enums/defaults/limits
- [ ] Optional example labeled verified vs hypothetical
- [ ] Humanizer run (dry); accuracy checked
- [ ] DITA: valid `reference` / `refbody`; schema check when available
