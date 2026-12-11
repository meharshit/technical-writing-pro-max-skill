---
name: docs-lint-check
description: >-
  Runs structural documentation checks for headings, links, terminology, TODOs, list
  parallelism, and mode mix in Markdown/MDX or DITA. Use for deterministic lint-style
  review without rewriting. Why: structure bugs survive voice review.
metadata:
  version: 0.2.0
---

# Docs lint check

## Why this skill exists

Broken heading hierarchy, "click here" links, term drift, leftover TODOs, and mixed Diátaxis modes ship even when prose sounds fine. This skill reports structural issues with locations and severities. It does not rewrite unless the user asks for a fix pass.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| PR checklist / pre-publish | Fast structural signal | Need truth of claims | `accuracy-verifier` |
| Term drift suspected | Word list check | Need AI-tell hunt | `docs-humanizer` |
| DITA topic build warnings about titles/links in text | Structure still matters in XML text | Need map/key design | `dita-map-builder` / `dita-reuse-keys` |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `terminology-keeper` | Preferred/banned list to lint against |
| Sister | `accuracy-verifier` | Truth vs structure |
| After | `prose-editor` | Apply fixes when asked |
| Instead | `docs-reviewer` | When you need editorial judgment, not rule checks |

## Authoring formats

Runs on **Markdown and DITA**. DITA edits = text nodes only. Full rules: `references/authoring-formats.md`.


## How to think

Lint is mechanical. Prefer false negatives over speculative style lectures. Every finding needs: location (path + heading/line or element id), rule id, severity (blocker / major / minor), and a one-line fix hint. Do not invent house style — use the project style guide or the Google/Microsoft baseline named in AGENTS.md.

## Procedure

1. Confirm authoring format (`markdown` | `dita`).
2. Load project style guide + `docs/word-list.md` if present.
3. Run these checks (skip any that cannot apply; say why):
   - **H1/title**: one primary title; no skipped heading levels in Markdown.
   - **Sentence case vs Title Case**: body headings per guide; do not flag Card/nav Title Case if the guide requires it.
   - **List parallelism**: same grammatical pattern within a list.
   - **Link text**: no "click here" / "here" / bare URL as the only label when a descriptive label is possible.
   - **Terms**: preferred vs banned from word list; code identifiers never "fixed."
   - **TODO/TBD/FIXME**: leftover author debt visible to readers.
   - **Mode mix**: how-to steps inside a concept, or long essays inside a reference (flag; do not rewrite).
   - **DITA-only**: missing `shortdesc` when project requires it; empty `cmd`; product name hardcoding when keys exist (hint `dita-reuse-keys`).
4. Emit the findings table. Do not edit the page unless the user asks.
5. If asked to fix: make minimal diffs, then hand to `docs-humanizer` for prose touches.

## Best-case path

Format set → guide + word list loaded → findings table → optional fix pass → humanizer if prose changed.

## Edge cases

| Case | What to do |
| --- | --- |
| Title Case required in UI chrome | Do not flag Card/nav/Step titles if the guide says Title Case |
| External brand casing | Allow documented exceptions |
| Generated OpenAPI pages | Lint only wrapper prose; do not "fix" generated field tables against taste |
| Empty repo word list | Term check = N/A; say so |
| Mixed MDX components | Lint visible headings and markdown links; do not invent JSX rules |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong checks or broken XML "fixes" | Authoring formats first |
| Auto-rewriting while linting | Scope creep, lost audit trail | Report-only default |
| Lecturing on voice | Duplicates humanizer | Stick to structural rules |
| Flagging code identifiers as term drift | Broken copy-paste | Never rewrite code spans |

## Output contract

```markdown
# Lint report
- Format: markdown | dita
- Paths checked:
| Severity | Location | Rule | Finding | Fix hint |
## Summary
- Blockers: N
- Majors: N
- Minors: N
```

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Checks run (or N/A explained)
- [ ] Findings listed with locations
- [ ] No silent edits unless requested
