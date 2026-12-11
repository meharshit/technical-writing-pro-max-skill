---
name: readme-and-release-writer
description: >-
  Writes evidence-based README or release notes in Markdown. Use for project READMEs,
  changelog entries, or release highlights tied to real changes. Prefer the light path
  for small README/changelog updates — do not force the full TWPM research pipeline.
  Why: marketing fluff without evidence erodes trust.
metadata:
  version: 0.3.0
---

# README and release writer

## Why this skill exists

READMEs and release notes are trusted only when they match what actually shipped. This skill writes install/use entry points and change notes from commits, PRs, tickets, and artifacts — not from aspiration — in Markdown or DITA as the shop requires. Small updates should feel fast, not ceremonial.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| README for a repo/SDK/sample | Entry-point job | Full product how-to set | Domain / Diátaxis writers |
| Release notes / changelog entry | What changed | Deep migration path | `migration-guide-writer` |
| Evidence exists (tags, PRs, builds) | Truth | "Write notes from the vision deck" | Research first |

## Light path (default for small jobs)

Use when: refresh install blurb, add one Quick start snippet, one changelog entry, or tighten an existing README section — and evidence is in the prompt, tag, or diff.

1. Confirm format (`markdown` default for README/changelog).  
2. Draft from the evidence in front of you.  
3. Short `docs-humanizer` pass.  
4. Spot-check commands/versions.  

**Skip** unless the user asks or facts are missing: `docs-planner`, clarifying interview, full fact-ledger ceremony, `docs-quality-scorer`.

Escalate to a fuller pass when: greenfield README for a new product, breaking release with migrations, or evidence is thin/conflicting → then `source-analyzer` / questions before draft.

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before (only if evidence thin) | `source-analyzer` (`pr`/`code`), changelog inputs | Evidence |
| Sister | `migration-guide-writer` | Breaking changes need a path |
| After | `docs-humanizer` (always, keep short); `accuracy-verifier` on commands/versions for non-trivial notes | Ship without ceremony tax |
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

1. Decide light vs escalate (see Light path above).
2. Open craft refs when useful: `references/tech-writing-craft.md` + `references/readme-release-examples.md` (skip on tiny one-section edits if you already know the shape).
3. Confirm authoring format (`markdown` | `dita`) and artifact type (README vs release notes).
4. Collect evidence already available: version/tag, PRs, commits, tickets, OpenAPI diff. Ask only if blocked.
5. Draft:
   - **README**: What it is → Requirements → Install → Quick start → Config → Links to deeper docs
   - **Release notes**: Version/date → Breaking (link migration) → Added → Changed → Fixed → Deprecations
6. Mark anything not in evidence as `[TODO]` or drop it.
7. Apply shared write gates lightly; humanize; spot-check version pins and commands.

## Shared write gates

Apply `references/write-gates.md` before done (skim on light path). Always end with a short `docs-humanizer`.


## Best-case path

**Light:** Evidence in prompt → README/notes section → short humanizer → done.  
**Fuller:** Evidence bundle → structured README or notes → humanizer → accuracy on commands/versions.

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
