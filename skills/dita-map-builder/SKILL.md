---
name: dita-map-builder
description: >-
  Builds DITA maps, hierarchies, and relationship tables. Use when placing topics into a
  ditamap, fixing map orphans from docs-auditor, or defining reltables. Why: topic prose
  alone does not create navigation.
metadata:
  version: 0.3.0
---

# DITA map builder

## Why this skill exists

In DITA, **maps own information architecture**: sequence, hierarchy, linking, and key scope. This skill authors `.ditamap` structure so topics form a coherent deliverable without stuffing navigation into topic bodies. It also **executes map fixes** when `docs-auditor` finds broken topicrefs or topic orphans.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| New guide/book/helpset in DITA | Need IA | Single topic only | `dita-topic-writer` |
| Reordering deliverables | Map owns hierarchy | Markdown sidebar/`docs.json` only | Site chrome / MD planner |
| Auditor handoff lists map orphans | Fix map, not re-audit | Corpus-wide keep/merge/delete without a map focus | `docs-auditor` first |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `docs-planner` | Job list → topic list |
| Before (messy corpus) | `docs-auditor` | Inventory + orphan list → this skill |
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

Nest `topicref` for hierarchy. Keep linking in maps (reltables) when possible. Separate **navigation maps** from **resource-only key maps** (`processing-role="resource-only"`). When input is an auditor handoff, **fix only what the handoff lists** unless the user expands scope.

## Procedure

### A. New or reordered map

1. Load docs plan / topic inventory.
2. Create root map with title/metadata (`audience`, `product`, `platform` as used by the project).
3. Add `topicref` hierarchy (one job region per branch).
4. Add `reltable` rows for non-hierarchical related links.
5. Point to key map(s) via `mapref` if reuse exists.
6. Ensure every nav topicref href resolves; flag missing topics as TODO topics to author.

### B. From `docs-auditor` handoff (preferred when orphans exist)

1. Read the auditor block: map file, broken topicrefs, topic orphans, reltable gaps.
2. For each **broken topicref**: correct href, remove dead ref, or add a stub topic path listed as TODO for `dita-topic-writer`.
3. For each **topic orphan**: insert `topicref` under the suggested parent branch (or ask if parent is unclear).
4. For each **reltable gap**: add row; do not bury links in topic bodies.
5. Diff map hrefs vs disk once more; list any still-missing topics.
6. Do **not** rewrite topic bodies. Do **not** expand into full corpus keep/merge/delete (that stays with the auditor).

## Best-case path

Auditor (optional) → plan → map skeleton → topicrefs → reltable → key mapref → build with DITA-OT.

## Edge cases

| Case | What to do |
| --- | --- |
| Same topic in two deliverables | Reuse topicref; do not duplicate files |
| Local vs peer maps | Prefer peer/scope rules the repo already uses |
| Conditional publishing | Use `@props` / `@audience` per project convention — do not invent prop values |
| Auditor listed stub only | Add topicref + TODO for `dita-topic-writer`; do not invent long prose |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Links only inside topics | Brittle reuse | Reltable / map links |
| Keys defined in nav map ad hoc | Collisions | Resource-only key map |
| Orphan topics | Missing from output | Inventory vs map diff |
| Re-running full corpus audit here | Scope creep | Trust handoff; return leftovers to auditor |

## Output contract

`.ditamap` XML (+ optional key map), list of missing topic hrefs, and a short "applied auditor handoff items" list when procedure B ran.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Hierarchy reflects jobs (or handoff items applied)  
- [ ] Reltable for non-hierarchy links  
- [ ] Missing topics listed  
- [ ] No topic-body rewrites in this skill  
