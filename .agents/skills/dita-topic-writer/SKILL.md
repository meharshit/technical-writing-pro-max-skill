---
name: dita-topic-writer
description: >-
  Authors DITA XML topics concept task reference troubleshooting with valid structure and
  information typing. Use when deepening DITA/XML output, validating topic types, or when
  the user asks for .dita topics. Peer of Markdown Diátaxis writers for the same jobs. Why:
  typed topics stay reusable; Markdown serialization is handled by sister writers.
---

# DITA topic writer

## Why this skill exists

DITA writers ship **typed topics** (concept, task, reference, troubleshooting), not freeform Markdown. This skill authors well-formed DITA XML with correct information type, shortdesc, and body patterns so topics stay reusable in maps.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Deliverable is `.dita` / DITA XML or deepen typing | Structured authoring | User wants Markdown only and no XML | Diátaxis/domain writers (same job) |
| Migrating MD how-to into DITA task | Typing required | Only need a ditamap | `dita-map-builder` |
| Need conref-ready fragments | Reuse later | Key map only | `dita-reuse-keys` |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `fact-ledger`, `source-analyzer` | Truth |
| Parallel MD | `how-to-writer` / `concept-writer` / `reference-writer` / `troubleshooting-writer` | Same job, different serialization |
| After | `dita-map-builder` | Place topic in map |
| After | `dita-reuse-keys` | Keys/conkeyref |
| After | `docs-humanizer` | Clean prose inside XML text nodes only |

## Authoring formats

Primary: **DITA/XML**. Markdown shops: hand the same reader job to the Diátaxis/domain writer. Full rules: `references/authoring-formats.md`.

| Format | Behavior |
| --- | --- |
| `dita` | typed `.dita` topics (primary) |
| `markdown` | Do not force `.dita`; map job to peer writer |


## How to think

**One topic = one question:** How do I…? (task) What is…? (concept) What are the values/fields…? (reference) How do I fix…? (troubleshooting). Keep topics standalone enough to reuse. Prefer DITA task elements (`steps`/`step`/`cmd`) over fake paragraphs of procedures.

### Information type map (Diátaxis ↔ DITA)

| Reader job | DITA topic type | Do not mix in |
| --- | --- | --- |
| How do I…? | `task` | Long conceptual essays |
| What is / why…? | `concept` | Step-by-step procedures |
| Lookup facts | `reference` | Narrative tutorials |
| Symptom → fix | `troubleshooting` | Happy-path only how-to |

## Procedure

1. Confirm topic type and `id` / filename convention for the repo.
2. Require ledger facts; no invented `@cmd` or field names.
3. Author XML skeleton (see `references/topic-skeletons.md`):
   - `title`, `shortdesc` (one or two sentences, no procedure dump)
   - Body per type (`conbody` / `taskbody` / `refbody` / troubleshooting body)
4. For **task**: `context` → `prereq` → `steps` (`cmd`, optional `info`, `stepresult`) → `result`. Conditions before commands in `cmd`/`info`.
5. For **reference**: structured sections/tables mirroring the system (properties, params).
6. Keep links out of body when possible; prefer map relationship tables later.
7. Validate well-formed XML; match project DTD/XSD/RNG if provided.
8. Run humanizer on **text nodes only** — do not "fix" element names or attributes.

## Best-case path

Ledger → typed topic XML → validate → map inclusion → humanize text nodes.

## Edge cases

| Case | What to do |
| --- | --- |
| Company specialization (e.g. api-ref domain) | Follow their specialization; do not invent elements |
| Markdown source migration | Split mixed MD pages into multiple typed topics first |
| Step with dangerous action | `note type="warning"` / `caution` before the `step` |
| Code samples | `codeblock` with real language; no fake output |
| Medical content | Apply `medical-docs-writer` claim gates inside XML text |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Concept stuffed with steps | Unreusable topic | Split task vs concept |
| Invalid nesting | OT build fail | Follow skeletons + schema |
| Humanizer breaks tags | Corrupt XML | Edit text nodes only |
| Hardcoded product name everywhere | Costly reuse | Prefer keys (`dita-reuse-keys`) |

## Output contract

One `.dita` topic file (or inline XML) + note of topic type + suggested map parent.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Single information type  
- [ ] Shortdesc present  
- [ ] Well-formed XML  
- [ ] Ledger-backed  
- [ ] Text humanized without breaking markup
