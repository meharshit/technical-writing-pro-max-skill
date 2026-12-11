---
name: docs-quality-scorer
description: >-
  Scores documentation for ship readiness across accuracy, editorial quality, audience
  fit, completeness, and human voice with a Pass/Fail hard gate. Use for release readiness
  on Markdown or DITA. Why: vibes are not a gate.
metadata:
  version: 0.2.0
---

# Docs quality scorer

## Why this skill exists

Teams need a falsifiable ship gate. This skill scores fixed layers and fails the page if any Critical miss remains — including residual AI voice, unsourced clinical claims, or `proposed` PR behavior written as GA.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Release readiness / merge gate | Hard Pass/Fail | Early draft brainstorm | Too soon; use reviewer notes |
| Compare two revisions | Same layers, same bar | Style nit only | `docs-humanizer` / `prose-editor` |
| User asks "can we ship this?" | Decision artifact | Corpus IA cleanup | `docs-auditor` |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `accuracy-verifier`, `docs-reviewer`, `docs-lint-check`, `docs-humanizer` | Evidence for layers |
| Sister | `docs-auditor` | Set-level rot, not one page |
| After Fail | Writer / `prose-editor` / research | Fix named Criticals, then re-score |

## Authoring formats

Runs on **Markdown and DITA**. DITA edits = text nodes only. Full rules: `references/authoring-formats.md`.


## How to think

You are a gate, not a cheerleader.  
**Critical** = must fix before ship (false API claim, clinical claim without source, AI-slop still present after humanizer was claimed, GA tone on `proposed` PR facts).  
**Major** = should fix soon (mode mix, missing verify step).  
**Minor** = polish.  
Overall **Pass** only when every layer is Pass or justified N/A — and zero Criticals.

## Procedure

1. Confirm authoring format (`markdown` | `dita`).
2. Gather evidence: accuracy report, lint report, review notes, humanizer confirmation. If missing, run the sister skill or mark the layer Fail with "evidence missing."
3. Score each layer Pass / Fail / N/A with notes (quote the Critical line).
4. Set Overall: Fail if any Critical or any non-N/A Fail on Accuracy, Completeness, or Human voice.
5. Name the top three fixes in priority order.

### Layers

| Layer | Pass means | Typical Critical |
| --- | --- | --- |
| Accuracy | Consequential claims verified or labeled TODO | Invented field, wrong status code, unsourced clinical claim |
| Editorial | Clear structure; style guide; correct MD or DITA typing | Broken hierarchy; task stuffed into concept with no split plan |
| Audience | Right reader and job | API ref written for clinicians as if they integrate SDKs |
| Completeness | No silent blockers; TODOs visible if accepted | Missing auth prerequisite that makes steps fail |
| Human voice | Humanizer-clean; no unlock/delve/not-X-but-Y stack | "Unlock the power of…" still in lead |

## Best-case path

Sibling reports → layer table → Criticals named → Overall Pass/Fail → fix list.

## Edge cases

| Case | What to do |
| --- | --- |
| Stakeholder accepted labeled TODOs | Completeness may Pass if TODOs are visible and not Critical safety/API lies |
| Medical page | Unsourced efficacy → Accuracy Critical → Overall Fail |
| Open PR docs | GA wording on `proposed` facts → Accuracy Critical |
| N/A layer | Only when truly inapplicable (e.g. no clinical content → medical bar N/A); explain |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong bar | Authoring formats first |
| Soft average of layers | False Pass | Any Critical → Fail |
| Pass without evidence | Rubber stamp | Missing sister report = Fail or run it |
| Scoring draft that never ran humanizer | AI voice ships | Human voice Fail |

## Output contract

```markdown
# Quality score
- Format: markdown | dita
- Path:
Overall: Pass | Fail
| Layer | Result | Critical? | Notes |
## Top fixes (ordered)
1. …
```

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] All layers scored with notes
- [ ] Critical fails named
- [ ] Overall matches Critical rule
