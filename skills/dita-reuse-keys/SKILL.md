---
name: dita-reuse-keys
description: >-
  Designs DITA reuse with keys keyref conref and conkeyref for product names phrases and
  shared steps. Use when DITA content must reuse safely across maps. Why: copy-paste XML
  duplicates drift and break translation.
---

# DITA reuse and keys

## Why this skill exists

DITA's power is reuse. Naive copy-paste creates drift. This skill sets **keys**, **keyref**, **conref**, and **conkeyref** patterns so product names, warnings, and shared steps stay single-sourced.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Same phrase/step in many topics | Single source | One-off topic | Overhead not worth it |
| Product name / UI label reuse | Translation + consistency | Markdown site without DITA | Terminology word list only |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| With | `dita-map-builder` | Key definitions live in maps |
| With | `dita-topic-writer` | Authors consume keyref/conkeyref |
| Sister | `terminology-keeper` | Preferred terms → key naming |

## Authoring formats

Primary: **DITA/XML**. Markdown shops: hand the same reader job to the Diátaxis/domain writer. Full rules: `references/authoring-formats.md`.

| Format | Behavior |
| --- | --- |
| `dita` | keys / keyref / conref / conkeyref |
| `markdown` | Do not force `.dita`; map job to peer writer |


## How to think

- **Keys** bind names to resources/text in a map (prefer resource-only key map).
- **keyref** for links/variable text indirection.
- **conref** for identical element reuse (direct).
- **conkeyref** for indirect reuse resolved via keys (preferred across deliverables).
- Reuse only when wording is truly identical in all contexts; otherwise duplicate and clarify.

## Procedure

1. Inventory reuse candidates (product names, UI labels, standard warnings, shared prereqs).
2. Define keys in a resource-only map (`keys` / `keydef` per project practice).
3. Replace hardcoded strings with `keyword keyref="…"` or phrase patterns the repo uses.
4. For shared elements, author a source topic and conkeyref targets.
5. Document key naming convention in the word list / style guide.
6. Warn: after changing a conref source, verify **all** maps that pull it.

## Best-case path

Reuse inventory → key map → topic updates → OT build verify.

## Edge cases

| Case | What to do |
| --- | --- |
| Slight wording differences by audience | Do not conref; use conditional text or separate topics |
| conkeyref unresolved | Provide conref fallback only if project allows; prefer fix keys |
| Translation memory | Smaller reused elements often translate better than huge conrefs |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Over-conref | Unreadable source | Reuse identical content only |
| Key collisions | Wrong product name in output | One effective binding per root map |
| Editing one output in place | Drift | Always edit source + rebuild |

## Output contract

Key map fragment + list of key names + topics updated to consume them.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Resource-only key map  
- [ ] Naming convention recorded  
- [ ] No unjustified conrefs
