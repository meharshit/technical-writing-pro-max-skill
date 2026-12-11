---
name: docs-self-learn
description: >-
  Turns user corrections, rejected drafts, prompt patterns, and failed quality gates into
  durable TWPM skill patches plus a project learning ledger. Use when the user says the
  agent keeps making the same docs mistake, criticizes voice structure accuracy routing or
  process, rewrites the agent output as the better pattern, asks to self-learn self-improve
  update the skills or stop repeating X, or after docs-quality-scorer / docs-reviewer Fail
  with a recurring cause. Why: without this loop, docs-with-AI systems never compound.
---

# Docs self-learn

## Why this skill exists

Feedback that dies in chat is wasted training data. The next session invents the same voice, skips the same research gate, or ships the same wrong format. This skill is the **load-bearing learning loop** for anyone building a docs system with AI: it converts what the user asked, what the agent did, and what the user corrected into (1) a durable entry in `.agents/twpm-learnings.md` and (2) minimal patches to the right `SKILL.md` / `references/` / `_shared` files.

If this skill is skipped, the pack cannot improve from real use. Apologies without patches are a failure mode.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Explicit: self-learn, update skills, stop repeating X | Direct trigger | User only wants the page fixed once | Fix page first; learn only if pattern |
| Implicit: user rewrites your lead/structure as better | Behavior is the lesson | One wrong product fact (field name, status code) | `fact-ledger` + page fix — not a skill rule |
| "Sounds like AI" / staccato / house voice ignored | Voice must encode | Temporary A/B taste for one title | `watch` at most |
| Scorer/reviewer Critical with a repeatable cause | System failure | First-time vague venting with no testable rule | Ask once, then `ledger-only` |
| New standing constraint (DITA shop, clinical, casing) | Must survive new chats | Pure product behavior change | Writers + research |

**Auto-detect (run this skill without waiting for the name):** see signal table in `references/feedback-classifier.md`.

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | The skill that just failed | Episode context |
| Evidence | `docs-reviewer`, `docs-quality-scorer`, `docs-humanizer`, `docs-lint-check` | What broke |
| Maybe home | `style-guide-builder`, `terminology-keeper` | Company voice/terms belong there |
| After apply | Re-run the guilty skill on a tiny sample | Prove the rule fires |
| Instead | Silent mass rewrite of all skills | Never |

## Authoring formats

Learning artifacts are Markdown (ledger + patches). Record the docs shop (`markdown` | `dita`) on every entry so format mistakes encode correctly. Full dual-format rules: `references/authoring-formats.md`.

## How to think

1. **Durable vs one-off** — Would this stop a mistake on a *different* page tomorrow? If no → page-only.
2. **Truth vs process** — Product claims → `fact-ledger`. Voice/routing/format/process → here.
3. **Smallest owner** — Patch `docs-humanizer` before the router; patch one writer before `_shared`, unless the rule is pack-wide.
4. **Progressive disclosure** — Long rules go in `references/` or `skills/_shared/`; `SKILL.md` gets a one-line pointer.
5. **No invented policy** — Ambiguous feedback → one clarifying question (`ask`), not a guessed house rule.
6. **No silent writes** — Action card first. Apply only on approval or session auto-apply (see automation modes).
7. **Compound** — Read existing `.agents/twpm-learnings.md` before encoding; merge/supersede duplicates.

## Procedure

1. **Preflight** — If `.agents/twpm-learnings.md` (or `docs/twpm-learnings.md`) exists, skim `active` + `watch` entries for the same tag.
2. **Capture episode** — Goal, agent output (path or quote), user feedback (**must quote**), outcome. Template: `references/learning-ledger.md`.
3. **Classify** — Open `references/feedback-classifier.md`. Assign tags + primary tag + confidence (`high`/`medium`/`low`).
4. **Disposition**
   - `encode` — patch skill / shared ref / style guide / word list
   - `ledger-only` — record as `watch` or `active` without file patch yet
   - `page-only` — fix the doc; no skill change
   - `ask` — one question blocking a durable rule
5. **Map targets** — Use `references/target-map.md`. List exact paths.
6. **Draft** — Ledger entry + minimal diffs per `references/skill-patch-protocol.md`. Include a **counterexample test** ("When user says X, agent must not Y").
7. **Action card** — Required output (contract below). Respect automation mode in `references/automation-modes.md`.
8. **On apply** — Write ledger + patches. In TWPM repo: `node cli/twpm.js sync`. In consumer repos: patch installed skill paths under `.cursor/skills/` (or init target) + ledger.
9. **Verify** — State the one-line rule. Optionally re-run the failing skill on a 5-line sample. Mark prior `watch` entries superseded if replaced.

## Best-case path

Signal → preflight ledger → classify → encode map → action card → approve → write + sync → counterexample verify.

## Edge cases

| Case | What to do |
| --- | --- |
| Contradicts an existing skill rule | Quote both; ask which wins for **this project**; supersede or fork via ledger |
| Angry / vague | Extract one testable rule; if impossible → `ask` once |
| Same issue ≥3 times (ledger or chat) | Force `encode` even if earlier `watch` |
| "Always apply learnings" | Enable session auto-apply (mode L2); still log every card |
| Patch would bloat `SKILL.md` | Put body in `references/`; link from skill |
| Medical/safety | Harden `medical-docs-writer` + scorer; never soften gates |
| User pastes a better rewrite | Diff their version → derive the rule from the delta (see worked example) |
| Consumer project without TWPM git root | Patch installed copies; do not invent a second skill pack |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Silent skill rewrite | Distrust; bad global patches | Action card + mode rules |
| Encoding one-off taste | Skill thrash | Durable test |
| Wrong owner skill | Bug returns next week | `target-map.md` |
| Apology-only | No compounding | Require ledger or patch |
| Duplicate active rules | Conflicting guidance | Preflight + supersede |
| Skip counterexample | "Fixed" but still fails | Verify step required on `encode` |

## Output contract

**Before any skill file write**, emit:

```markdown
# Self-learn action card
- Episode id: L-YYYYMMDD-XX
- Automation mode: L0 | L1 | L2 | L3
- Feedback (quote):
- Primary tag / all tags:
- Confidence: high | medium | low
- Disposition: encode | ledger-only | page-only | ask
- Durable rule (one sentence):
- Counterexample test: When …, agent must not … / must …
- Target files:
  - `path` — change summary
- Ledger: `.agents/twpm-learnings.md` (create | append)
- Diffs: (unified or before→after)
- Choices:
  1. Apply skill patches + ledger
  2. Ledger only
  3. Discard
  4. (optional) Enable L2 auto-apply for this session
```

**After apply:**

```markdown
# Self-learn applied
- Wrote: [paths]
- Sync: ran | n/a | needed
- Will not happen again: [one line]
```

Worked example: `references/worked-example.md`.

## Done checklist

- [ ] Preflight existing learnings
- [ ] Quoted feedback captured
- [ ] Tags + confidence + disposition set
- [ ] Durable vs one-off decided
- [ ] Targets from target-map
- [ ] Action card shown (or L2/L3 card logged)
- [ ] No unapproved skill writes (unless session L2/L3)
- [ ] On encode apply: ledger + patches + sync if needed
- [ ] Counterexample verify line present
