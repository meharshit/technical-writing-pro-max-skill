---
name: prose-editor
description: >-
  Tightens existing documentation pages then humanizes. Use when editing structure or
  wording without changing facts. Why: writers need an edit pass distinct from net-new
  drafting.
metadata:
  version: 0.2.0
---

# Prose editor

## Why this skill exists

Not every task is a new page. This skill improves clarity and structure on existing docs while freezing facts, then forces a humanizer pass so edits do not reintroduce AI tells.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| "Tighten this" / awkward page | Edit job | New feature undocumented | Writer + research |
| Structure fix, same facts | Minimal diff | Facts are wrong | `accuracy-verifier` + research |
| Applying `docs-reviewer` fixes | Execution | User wants a full new tutorial | `tutorial-writer` |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `docs-reviewer` findings (optional) | Know what to fix |
| After | `docs-humanizer` | Always |
| Sister | `docs-lint-check` | Catch structural leftovers |
| Instead | Point edit only | If user names one sentence |

## Authoring formats

Runs on **Markdown and DITA**. DITA edits = text nodes only. Full rules: `references/authoring-formats.md`.


## How to think

Diagnose scope: point edit vs section pass vs full-page pass. Prefer minimal diffs. Explain-first leads. Kill stacked "you can…" openers. If the page mixes modes, propose a split — do not silently turn a concept into a how-to.

## Procedure

1. Open craft refs: `references/tech-writing-craft.md` + `references/prose-edit-examples.md`, then humanizer catalog.
2. Confirm authoring format (`markdown` | `dita`).
3. Diagnose scope with the user if unclear (one sentence / section / whole page).
4. Freeze facts: if something seems wrong, mark `[TODO:…]` or escalate to `accuracy-verifier` — do not invent.
5. Edit for clarity, structure, and style guide (or Google/Microsoft/Stripe-Twilio baseline).
6. Run `docs-humanizer` on changed prose (DITA = text nodes only).
7. Summarize changes with before/after for non-trivial edits.

## Best-case path

Scope → minimal edits → humanizer → diff summary → lint optional.

## Edge cases

| Case | What to do |
| --- | --- |
| One bad sentence | Point edit only; still humanize if it introduced tells |
| Mode-mixed page | Propose split; do not silently rewrite into the wrong mode |
| Reviewed legal/clinical text | Ask before changing wording that may be approved language |
| MDX components / DITA conrefs | Do not break component props or conref targets |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Broken XML or wrong lint | Authoring formats first |
| Drive-by fact changes | Silent wrongness | Facts frozen unless asked |
| Skip humanizer | Slop remains | Hard gate |
| Full rewrite unprompted | Lost review history | Minimal diff default |

## Output contract

```markdown
# Prose edit summary
- Format: markdown | dita
- Scope:
## Changes
| Location | Before | After | Why |
## Humanizer
- Run: yes
```

Plus the edited page/topic.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Scope respected
- [ ] Facts unchanged (or TODOs marked)
- [ ] Humanizer run
- [ ] Diff summarized
