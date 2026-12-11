---
name: medical-docs-writer
description: >-
  Writes health-tech docs with clinical-claim gates in Markdown/MDX or DITA. Use when
  role-labeled clinical workflows need sourced claims and PHI warnings. Why: unsourced
  efficacy language is a hard fail.
metadata:
  version: 0.2.0
---

# Medical docs writer

## Why this skill exists

Health-tech docs can harm people if they invent clinical meaning, overstate efficacy, or ignore workflow safety. This skill adds hard gates on claims, audience, and review ownership before any prose ships.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Clinician, clinical ops, or PHI-adjacent workflows | Safety domain | Pure non-clinical API with no clinical claims | Use SDK/API writers |
| PRD uses medical marketing language | Must strip/prove claims | User wants hype copy | Refuse unsourced clinical claims |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `source-analyzer` + clarifying with clinical owner | Validate wording |
| After | `accuracy-verifier`, `docs-quality-scorer` | Extra claim scrutiny |
| Instead | `product-docs-writer` alone | Insufficient for clinical claims |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | health-tech docs page |
| `dita` | typed topics + clinical claim gates in text |


## How to think

No clinical, diagnostic, or efficacy claim without a named source and owner. Prefer workflow steps ("document X in the chart") over medical advice. Call out intended user role. When unsure, `[TODO]` or omit — never smooth over.

## Procedure

1. Open craft refs: `references/tech-writing-craft.md` + `references/medical-examples.md`. Clinical claims still need owner + source.
2. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
3. Confirm audience role (clinician, coder, admin, engineer).
4. Inventory claims: clinical vs product vs technical. Clinical needs owner.
5. Draft workflow/task pages with safety warnings before risky steps.
6. Ban unsourced "improves outcomes / diagnoses / treats" language.
7. Humanizer + accuracy with clinical claim checklist.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


## Best-case path

Clinical owner confirms claims → workflow docs → dual review (TW + clinical) → humanizer.

## Edge cases

| Case | What to do |
| --- | --- |
| Marketing PRD efficacy language | Rewrite to product capability with source or remove |
| Locale-specific regulations | Do not generalize; ask compliance |
| Engineer-only integration of health API | Use `sdk-guide-writer` but keep PHI handling warnings |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Invented clinical guidance | Safety/compliance incident | Owner + source required |
| Mixing clinician and eng audiences | Misuse | Split pages |

## Output contract

Role-labeled docs; clinical claims table (claim → source → owner); no unsourced efficacy.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Role labeled  
- [ ] Clinical claims sourced or removed  
- [ ] Humanizer run  
- [ ] Clinical review requested if claims present
