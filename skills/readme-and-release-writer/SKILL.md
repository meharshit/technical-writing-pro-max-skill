---
name: readme-and-release-writer
description: >-
  Writes evidence-based README or release notes in Markdown. Use for project READMEs,
  changelog entries, or release highlights tied to real changes. Why: marketing fluff
  without evidence erodes trust.
metadata:
  version: 0.2.0
---

# README and release writer

## Why this skill exists

READMEs and release notes are trusted only when they match what actually shipped. This skill writes install/use entry points and change notes from commits, PRs, tickets, and artifacts — not from aspiration — in Markdown or DITA as the shop requires.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| README for a repo/SDK/sample | Entry-point job | Full product how-to set | Domain / Diátaxis writers |
| Release notes / changelog entry | What changed | Deep migration path | `migration-guide-writer` |
| Evidence exists (tags, PRs, builds) | Truth | "Write notes from the vision deck" | Research first |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `source-analyzer` (`pr`/`code`), changelog inputs | Evidence |
| Sister | `migration-guide-writer` | Breaking changes need a path |
| After | `docs-humanizer`, `accuracy-verifier` | Required |
| Instead | Marketing launch narrative without evidence | Refuse silent invention |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | README or release notes MD/MDX |
| `dita` | concept/reference topics as the CCMS expects |


## How to think

Lead with what the thing is and how to get a first success. Release notes: group by audience impact; put breaks first; link migrations. Every claim needs a commit/PR/ticket/artifact. Distinguish Added / Changed / Fixed / Breaking.

## Procedure

1. Open craft refs: `references/tech-writing-craft.md` + `references/readme-release-examples.md`.
2. Confirm authoring format (`markdown` | `dita`) and artifact type (README vs release notes).
3. Collect evidence: version/tag, PRs, commits, tickets, OpenAPI diff.
4. Draft:
   - **README**: What it is → Requirements → Install → Quick start → Config → Links to deeper docs
   - **Release notes**: Version/date → Breaking (link migration) → Added → Changed → Fixed → Deprecations
5. Mark anything not in evidence as `[TODO]` or drop it.
6. Apply shared write gates; humanize; accuracy-check version pins and commands.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


## Best-case path

Evidence bundle → structured README or notes → humanizer → accuracy on commands/versions.

## Edge cases

| Case | What to do |
| --- | --- |
| Breaking change | Blunt callout + link `migration-guide-writer` |
| Security fix | Say enough to act; follow disclosure policy |
| Multi-package monorepo | Per-package notes or clear section headers |
| README vs docs site overlap | README stays short; link deeper pages |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| Vision-deck claims | Engineer distrust | Evidence only |
| Softening breaks | Production pages | Breaks first |
| Stale install commands | Support load | Accuracy on quick start |

## Output contract

README or release notes (Markdown or DITA) with evidence-backed statements only.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Evidence listed or cited
- [ ] Breaks blunt (if any)
- [ ] Humanizer run
- [ ] Commands/versions checked
