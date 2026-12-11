---
name: docs-auditor
description: >-
  Audits a documentation set for stale pages, overlaps, gaps, and keep/merge/delete
  recommendations across Markdown/MDX or DITA maps. Use for content strategy across many
  pages. Why: page-level review cannot see corpus rot.
---

# Docs auditor

## Why this skill exists

Doc sets rot: overlaps, orphans, stale GA claims, missing jobs, ditamap entries pointing at dead topics. This skill inventories the corpus and recommends keep / merge / rewrite / delete with rationale. It never bulk-deletes without explicit approval.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Many pages / IA cleanup | Corpus job | Single page review | `docs-reviewer` |
| After major product shift | Find stale claims | No inventory access | Need paths, nav, or ditamap |
| Dual MD + DITA migration | Find duplicates across formats | Planning brand-new IA only | `docs-planner` |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Sister | `docs-planner` | Forward plan vs audit backlog |
| Sister | `dita-map-builder` | Map-level orphans and reltable gaps |
| After | Writers / `migration-guide-writer` | Execute recommendations |
| Instead | `docs-quality-scorer` | One-page ship gate, not corpus |

## Authoring formats

Runs on **Markdown and DITA**. DITA edits = text nodes only. Full rules: `references/authoring-formats.md`.


## How to think

Inventory first. Flag stale signals (version pins, dead links, removed feature flags, `proposed` language left as GA). Prefer merge over duplicate how-tos. Deletes are recommendations only.

## Procedure

1. Confirm corpus format(s): `markdown`, `dita`, or both.
2. Build inventory: path/map id, title, mode or DITA type, owner if known, last-updated signal if available.
3. Diff against current product reality (ledger, release notes, OpenAPI): stale, overlap, orphan, missing job.
4. Recommend keep | merge | rewrite | delete | redirect with why and priority (P0–P2).
5. Call out cross-format duplicates (MD page + DITA topic for the same job with drift).
6. Stop. Do not delete or rewrite the corpus in this skill unless the user explicitly asks to execute a named item.

## Best-case path

Inventory → flags → prioritized backlog → human approval for deletes → planner/writers execute.

## Edge cases

| Case | What to do |
| --- | --- |
| Unknown ownership | Mark unowned; do not delete |
| Seasonal or event pages | Check dates before stale call |
| Generated API ref trees | Audit wrappers and IA, not every generated field row |
| Map references missing files | P0 orphan topicref |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Miss map orphans or MD nav gaps | Authoring formats first |
| Delete without approval | Data loss | Recommend only |
| Audit without inventory | Opinion piece | Paths/map ids required |
| Rewriting pages mid-audit | Scope creep | Backlog first |

## Output contract

```markdown
# Docs audit
- Formats in scope: markdown | dita | both
## Inventory summary
- Page/topic count:
- Orphans:
- Overlaps:
## Findings
| Severity | Path / map id | Issue |
## Backlog (priority)
| Priority | Action | Path | Why |
```

## Done checklist

- [ ] Authoring format(s) set
- [ ] Inventory done
- [ ] Actions recommended, not force-applied
- [ ] Priorities set
