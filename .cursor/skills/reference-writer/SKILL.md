---
name: reference-writer
description: >-
  Writes dry lookup reference pages in Markdown/MDX or DITA reference topics. Use when
  readers need facts, not narrative. Why: mixing howto into reference ruins both.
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

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `fact-ledger`, OpenAPI/code | Truth |
| After | `docs-humanizer` | Light touch — keep dry |
| After | `accuracy-verifier` | Field-level check |
| Sister | `api-reference-writer` | HTTP/OpenAPI-shaped endpoints |
| DITA deepen | `dita-topic-writer` / `dita-map-builder` | `reference` typing + maps |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | reference page with tables/lists |
| `dita` | `reference` topic (`refbody`) |


## How to think

Dry is a feature. Lead with what the object is in one or two sentences, then structured facts. Consistency of columns beats prose. Never invent enums, defaults, or limits — `[TODO]` or omit.

## Procedure

1. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
2. Name the object set (config keys, CLI commands, events, fields).
3. Draft:
   - `markdown`: Intro → Tables/lists mirroring the system → Errors/limits → Minimal examples
   - `dita`: `reference` with the same structure in `refbody`
4. Apply shared write gates.
5. Run `docs-humanizer` (keep voice dry; strip fluff only).
6. Accuracy-check every field name and default.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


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
| How-to smuggled in | Unusable lookup | Mode purity |
| Invented defaults | Integrator bugs | Source or TODO |
| Inconsistent columns | Slow scan | Fix table schema first |

## Output contract

One reference page/topic mirroring the system, Markdown or DITA `reference`.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Tables/lists mirror source
- [ ] No invented values
- [ ] Humanizer run (dry)
- [ ] Accuracy checked
