---
name: docs-reviewer
description: >-
  Performs independent editorial and usability review with severity and before/after fixes
  for Markdown/MDX or DITA. Use as peer review before publish. Why: authors miss their own
  structural and audience bugs.
metadata:
  version: 0.2.0
---

# Docs reviewer

## Why this skill exists

Authors cannot see their own assumptions. This skill reviews as a non-author: audience fit, Diátaxis/DITA mode purity, usability, residual AI tells, and concrete before/after fixes — without silently rewriting the whole page.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Pre-publish peer review | Independence | Page not drafted | Write first |
| User asks "review this doc" | Editorial job | Only claim audit | `accuracy-verifier` |
| Need actionable fixes | Before/after | Only Pass/Fail gate | `docs-quality-scorer` after this |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | Writer + `docs-humanizer` | Artifact should already be humanized |
| Sister | `accuracy-verifier`, `docs-lint-check` | Truth and structure evidence |
| After | `prose-editor` | Apply agreed fixes |
| After | `docs-quality-scorer` | Formal ship gate |

## Authoring formats

Runs on **Markdown and DITA**. DITA edits = text nodes only. Full rules: `references/authoring-formats.md`.


## How to think

Assume you did not write it. Ask: Can the named reader finish the named job without guessing? Prefer minimal diffs. Every Critical/Major finding needs a before → after snippet. Use the `review` search domain when you need scorecard prompts.

## Procedure

1. Confirm authoring format (`markdown` | `dita`).
2. Read the full page/topic. State reader, job, mode (Diátaxis) and DITA type if XML.
3. Check: lead clarity, prerequisites, step completeness, verify path, mode purity, audience vocabulary, residual AI tells, dead ends.
4. File findings as Critical / Major / Minor with locations.
5. For each fixable issue, give a short before/after.
6. Do not wholesale rewrite unless asked. Hand apply work to `prose-editor`.

## Best-case path

Full read → mode/audience stated → severity list → before/after → author or editor applies → scorer.

## Edge cases

| Case | What to do |
| --- | --- |
| Author and reviewer same agent context | Say so; recommend a fresh subagent if true independence is required |
| Medical content | Add clinical-claim scrutiny; escalate unsourced claims to Critical |
| DITA wrong information type | Critical: recommend split/retitle to correct type |
| Review of only a section | Scope the report; do not imply whole-page approval |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Miss DITA typing bugs | Authoring formats first |
| Vague "make clearer" | Unactionable | Before/after required |
| Fixing while reviewing silently | Lost audit trail | Report first |
| Re-checking accuracy only | Duplicates verifier | Stay editorial/usability-focused |

## Output contract

```markdown
# Review report
- Format: markdown | dita
- Reader / job / mode:
| Severity | Location | Issue | Before → After |
## Summary
- Critical: …
- Major: …
- Minor: …
## Recommendation
Approve | Approve with fixes | Request changes
```

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Mode/domain stated
- [ ] Severities assigned
- [ ] Concrete before/after for fixable issues
