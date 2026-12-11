---
name: migration-guide-writer
description: >-
  Writes breaking-change and version migration guides in Markdown/MDX or DITA. Use for
  v1→v2 renames, upgrade cutovers, or deprecated field moves. Why: changelogs alone do not
  migrate clients.
metadata:
  version: 0.2.0
---

# Migration guide writer

## Why this skill exists

Breaking changes need a guided path: who is affected, what breaks, before/after, order of operations, verify, and rollback. This skill writes that path from verified diffs — not cheerleading — in Markdown or DITA.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Version upgrade with breaks | Migration job | Additive non-breaking feature | How-to or release notes |
| Deprecation timeline | Need dates and replacements | Unknown replacement API | Research; do not invent |
| Multi-step cutover | Ordered operations | One-line changelog blurb | `readme-and-release-writer` links here |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | Changelog + OpenAPI/SDK diff in ledger | Truth |
| Sister | `readme-and-release-writer` | Short notice links here |
| After | `docs-humanizer`, `accuracy-verifier` | Required |
| DITA deepen | `dita-topic-writer` / `dita-map-builder` | task + reference set |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | migration guide |
| `dita` | `task` + `reference` as needed |


## How to think

State breaks bluntly first. Pair every remove with a replace. Order steps so intermediate states work when possible. Include verify and rollback — or say rollback is impossible and give mitigation. Version pins must be exact.

## Procedure

1. Open craft refs: `references/tech-writing-craft.md` + `references/migration-examples.md`.
2. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
3. Name from→to versions and affected audiences (app eng, admin, API consumer).
4. Draft: Who must migrate → Breaking changes (before/after) → Stepwise migration → Verify → Rollback/mitigation → Timeline/deprecation dates.
5. Apply shared write gates; humanize; accuracy-check against diff/OpenAPI.
6. Link from release notes; do not hide breaks only in a blog tone.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


## Best-case path

Diff ledger → blunt break list → ordered steps → verify/rollback → humanizer → accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| Multi-service break | Ordered dependencies across services |
| Silent behavior change | Call out as breaking even if signature same |
| No rollback | Say so; give mitigation |
| Long deprecation window | Dates + dual-run guidance |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| Soften breaking changes | Production pages | Blunt list first |
| Missing replace path | Dead end | Every remove has replace |
| Wrong version pins | Failed upgrades | Accuracy on versions |

## Output contract

Migration guide with versions, breaks, ordered steps, verify (Markdown or DITA).

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Breaks listed bluntly
- [ ] Ordered steps + verify
- [ ] Replace paths present
- [ ] Humanizer run
