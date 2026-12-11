---
name: clarifying-questions
description: >-
  Writes ranked answer-shaped clarifying questions from a docs analysis brief or source gaps.
  Use when a PM eng or SME must unblock documentation before drafting. Why: open essay
  questions waste SME time and still leave writers guessing.
---

# Clarifying questions

## Why this skill exists

Writers fail when they draft over holes. This skill turns holes into questions SMEs can answer in enums, yes/no, exact strings, or examples — so the ledger can close.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Analysis brief has blocking unknowns | Questions are the unblock | Answers already closed into a ledger | Use `fact-ledger` / planner |
| User asks "what should I ask eng?" | This is the artifact | User wants the how-to now and accepts TODOs | Draft with visible `[TODO]` only if they insist |
| Stakeholder conflict on behavior | Force "which source wins when shipped?" | Pure style debate | `style-guide-builder` / `prose-editor` |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `source-analyzer` | Supplies unknowns |
| After | `follow-up-interviewer` | Narrow mushy answers |
| After (clean answers) | `fact-ledger` | Persist confirmed claims |
| Instead | `sme` chat without structure | Avoid; you will re-ask forever |

## Authoring formats

Tag `format: markdown | dita | unknown` when known. Full rules: `references/authoring-formats.md`.


## How to think

Prefer answer shapes over essays. Cap the first round (about ≤10 blockers). Batch by theme if longer. Never fill answers yourself.

## Procedure

1. Load brief or run `source-analyzer`.
2. Split unknowns: Blocking vs Nice-to-have.
3. For each blocker: question, why it blocks docs, answer shape, who to ask.
4. List settled items under "do not re-ask."
5. Stop. Do not draft.

## Best-case path

Brief → ≤10 blocking questions with shapes → SME answers → `follow-up-interviewer` or `fact-ledger`.

## Edge cases

| Case | What to do |
| --- | --- |
| Marketing answer | Follow up for mechanism (API/UI path) |
| "Read the code" | Ask for path/operationId to cite |
| Medical safety | Ask who validates clinical wording |
| "Decide later" | `todo` + owner; no invented decision |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Soft questions | Essay replies, still vague | Answer shapes required |
| Accepting confidence as precision | Wrong how-to | Demand enum/example |
| 30 questions | Ignored | Cap and batch |

## Output contract

```markdown
# Clarifying questions
## Blocking
1. Question?
   - Why it blocks:
   - Answer shape:
   - Ask:
## Nice-to-have
## Do not re-ask
```

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Blocking vs nice-to-have split  
- [ ] Every blocker has an answer shape  
- [ ] No fabricated answers
