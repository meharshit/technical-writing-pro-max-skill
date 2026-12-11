---
name: fact-ledger
description: >-
  Builds a claim-to-source fact ledger writers may trust before drafting. Use after
  research answers close or when a writer needs verified atoms. Why: prose without
  pointers becomes tribal myth.
metadata:
  version: 0.2.0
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

Tag `format: markdown | dita | unknown` when known. Full rules: `references/authoring-formats.md`. Do not restate shared detection rules here.

## How to think

One row per atom. Status: `confirmed` | `assumed` | `conflict` | `todo`. Source ranking: code/OpenAPI/UI → GA notes → eng design → PRD → chat. Writers may state only `confirmed` (or `assumed` if the page labels it). Never upgrade a guess to `confirmed` without a pointer another person can open.

## Workflow

### Phase 1 — Understand

1. Confirm audience of the ledger (which writer skill / page set will consume it).
2. Ingest closed answers + analysis claims; list open blockers that must stay `todo`.
3. Note intended `format` when known.

### Phase 2 — Author

1. Split into atomic rows with pointers another person can verify.
2. Mark conflicts; do not merge incompatible claims.
3. Separate product behavior from hypothetical teaching examples (status/notes).
4. Publish ledger path to the writer.

### Phase 3 — Validate

1. Every `confirmed` row has a pointer.
2. Conflicts and todos are visible — not buried in Notes prose.
3. Hand to `docs-planner` or the writer; accuracy-verifier will re-check drafts against this file.

## Best-case path

Closed Q&A → atomic confirmed rows → planner/writer.

## Edge cases

| Case | What to do |
| --- | --- |
| PRD required vs OpenAPI optional | Conflict until eng writes; API docs usually follow OpenAPI |
| Clinical claim, no clinical owner | `todo` or omit |
| Example payload guessed | Not confirmed — mark assumed/todo |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format tagging | Downstream format thrash | Tag when known |
| Fat rows | Unusable | One claim per row |
| Confirmed without pointer | Unverifiable | Pointer required |
| Silent conflict merge | Wrong GA docs | Keep conflict status |

## Output contract

```markdown
# Fact ledger
| ID | Claim | Source | Status | Notes |
```

## Quality acceptance (done)

- [ ] Format tagged when known (`markdown` | `dita` | `unknown`)
- [ ] Atomic rows; one claim each
- [ ] Pointers on confirmed rows
- [ ] Conflicts and todos visible
- [ ] Hypotheticals not marked confirmed
