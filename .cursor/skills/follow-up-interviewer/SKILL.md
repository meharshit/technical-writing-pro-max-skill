---
name: follow-up-interviewer
description: >-
  Asks precise follow-ups after SME or PM answers and closes loops into a fact ledger for
  Markdown or DITA docs work. Use when answers are vague, conflicting, or create new gaps.
  Why: first answers are often incomplete and re-asking settled facts burns trust.
---

# Follow-up interviewer

## Why this skill exists

The first SME answer rarely closes the docs gap. This skill finishes the interview: status every prior question, ask only what still blocks a correct page, then hand closed rows to the fact ledger — without re-asking what is already settled.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Clarifying answers arrived | Need closure | No prior Q&A | Start with `clarifying-questions` |
| Answers conflict | Need shipped-truth owner | User wants draft only | Refuse silent invention |
| New gaps appeared in answers | Prevent partial ledger | All blockers confirmed | Go to `fact-ledger` |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `clarifying-questions` | Initial ranked set |
| After | `fact-ledger` | Persist closed claims |
| Instead | Another full clarifying round | Only for a **new theme**, not the same gaps |
| Downstream | `docs-planner` / writers | After ledger is trustworthy |

## Authoring formats

Tag `format: markdown | dita | unknown` when known. Full rules: `references/authoring-formats.md`.


## How to think

Diff answers against questions. Status each: `closed` | `still vague` | `new gap` | `conflict`.  
Closed means a writer could put the claim in a ledger row without guessing.  
Vague metaphors ("like Dropbox") are not closed. Conflicts need an explicit shipped-truth owner (code/OpenAPI/UI/SME-on-record).

## Procedure

1. Confirm intended docs format if it affects the questions (`markdown` | `dita`).
2. Build a status table for every prior question id.
3. Never re-ask `closed`.
4. Narrow `still vague` to enum / example / counterexample / exact string.
5. For `conflict`, quote both sides; ask which wins for **shipped** behavior.
6. File `new gap` as new clarifying items only if they block the page.
7. Hand confirmed rows to `fact-ledger` with sources and status.

## Best-case path

Answers in → status table → only open items followed up → ledger ready.

## Edge cases

| Case | What to do |
| --- | --- |
| Metaphor answer | Force concrete operations and limits |
| Unreleased flag cited | Ledger `todo`/`assumed`, not GA steps |
| SME corrects earlier answer | Supersede old ledger row; note the change |
| "Whatever you think is fine" | Refuse; ask for owner of shipped truth |
| Partial answer on medical claim | Keep open; do not draft efficacy |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong IA questions | Authoring formats first |
| Brainstorm follow-ups | Scope creep | Only blockers |
| Close on confidence | Still wrong | Require specificity |
| Re-ask closed items | SME trust loss | Status table first |

## Output contract

```markdown
# Follow-ups
- Format: markdown | dita | unknown
## Status of prior questions
| Q id | Status | Note |
## Still open (narrow questions)
## Conflicts (quote both sides)
## Closed → ledger candidates
## Next: fact-ledger | new clarifying theme
```

## Done checklist

- [ ] Authoring format noted when known
- [ ] No re-asks of closed items
- [ ] Open items narrower than round one
- [ ] Hand-off named (`fact-ledger` or new theme)
