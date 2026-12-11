---
name: fact-ledger
description: >-
  Builds a claim-to-source fact ledger writers may trust before drafting. Use after research
  answers close or when a writer needs verified atoms. Why: prose without pointers becomes
  tribal myth.
---

# Fact ledger

## Why this skill exists

Documentation quality tracks fact quality. This skill stores atomic claims with sources and statuses so writers do not launder guesses into GA pages.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Clarifying/follow-ups closed enough to draft | Writers need atoms | Major blockers still open | Finish questions first |
| Writer asks "what can I state?" | Ledger is the allow-list | You need IA only | `docs-planner` uses ledger but does not replace it |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `follow-up-interviewer` / `clarifying-questions` | Close gaps |
| After | `docs-planner` or domain/Diátaxis writer | Consume confirmed rows |
| Sister check | `accuracy-verifier` | After draft, re-check page vs ledger |

## Authoring formats

Tag `format: markdown | dita | unknown` when known. Full rules: `references/authoring-formats.md`.


## How to think

One row per atom. Status: confirmed | assumed | conflict | todo. Source ranking: code/OpenAPI/UI → GA notes → eng design → PRD → chat.

## Procedure

1. Ingest closed answers + analysis claims.
2. Split into atomic rows with pointers another person can verify.
3. Mark conflicts; do not merge incompatible claims.
4. Publish ledger path to the writer.

## Best-case path

Closed Q&A → atomic confirmed rows → planner/writer.

## Edge cases

| Case | What to do |
| --- | --- |
| PRD required vs OpenAPI optional | Conflict until eng writes; API docs usually follow OpenAPI |
| Clinical claim, no clinical owner | `todo` or omit |
| Example payload guessed | Not confirmed |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Fat rows | Unusable | One claim per row |
| Confirmed without pointer | Unverifiable | Pointer required |

## Output contract

```markdown
# Fact ledger
| ID | Claim | Source | Status | Notes |
```

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Atomic rows  
- [ ] Pointers present  
- [ ] Conflicts visible
