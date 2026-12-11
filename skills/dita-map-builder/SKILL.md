---
name: dita-map-builder
description: >-
  Builds DITA maps ditamap navigation hierarchy relationship tables and resource-only key
  scopes. Use when organizing DITA topics into a deliverable. Why: topics without maps are
  not a publication.
---

# DITA map builder

## Why this skill exists

In DITA, **maps own information architecture**: sequence, hierarchy, linking, and key scope. This skill authors `.ditamap` structure so topics form a coherent deliverable without stuffing navigation into topic bodies.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| New guide/book/helpset in DITA | Need IA | Single topic only | `dita-topic-writer` |
| Reordering deliverables | Map owns hierarchy | Markdown sidebar/`docs.json` only | Site chrome skills elsewhere |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `docs-planner` | Job list → topic list |
| Before | `dita-topic-writer` | Topics to reference |
| With | `dita-reuse-keys` | Resource-only key maps |
| MD parallel | `docs-planner` | Same IA thinking |

## Authoring formats

Primary: **DITA/XML**. Markdown shops: hand the same reader job to the Diátaxis/domain writer. Full rules: `references/authoring-formats.md`.

| Format | Behavior |
| --- | --- |
| `dita` | `.ditamap` hierarchy + reltables |
| `markdown` | Do not force `.dita`; map job to peer writer |


## How to think

Nest `topicref` for hierarchy. Keep linking in maps (reltables) when possible. Separate **navigation maps** from **resource-only key maps** (`processing-role="resource-only"`).

## Procedure

1. Load docs plan / topic inventory.
2. Create root map with title/metadata (`audience`, `product`, `platform` as used by the project).
3. Add `topicref` hierarchy (one job region per branch).
4. Add `reltable` rows for non-hierarchical related links.
5. Point to key map(s) via `mapref` if reuse exists.
6. Ensure every nav topicref href resolves; flag missing topics as TODO topics to author.

## Best-case path

Plan → map skeleton → topicrefs → reltable → key mapref → build with DITA-OT.

## Edge cases

| Case | What to do |
| --- | --- |
| Same topic in two deliverables | Reuse topicref; do not duplicate files |
| Local vs peer maps | Prefer peer/scope rules the repo already uses |
| Conditional publishing | Use `@props` / `@audience` per project convention — do not invent prop values |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Links only inside topics | Brittle reuse | Reltable / map links |
| Keys defined in nav map ad hoc | Collisions | Resource-only key map |
| Orphan topics | Missing from output | Inventory vs map diff |

## Output contract

`.ditamap` XML (+ optional key map) and list of missing topic hrefs.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Hierarchy reflects jobs  
- [ ] Reltable for non-hierarchy links  
- [ ] Missing topics listed
