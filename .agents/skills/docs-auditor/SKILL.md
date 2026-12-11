---
name: docs-auditor
description: >-
  Audits a docs corpus for keep/merge/delete backlog. Use when overlapping guides,
  nav/docs.json gaps, ditamap orphans, stale claims, or missing Diátaxis jobs need
  set-level decisions. Why: polishing one page does not fix corpus mess.
metadata:
  version: 0.3.0
---

# Docs auditor

## Why this skill exists

Doc sets rot: overlaps, orphans, stale GA claims, missing jobs, `docs.json` paths that 404, ditamap entries pointing at dead topics. This skill inventories the corpus and recommends keep / merge / rewrite / delete with rationale. It never bulk-deletes without explicit approval.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Many pages / IA cleanup | Corpus job | Single page review | `docs-reviewer` |
| After major product shift | Find stale claims | No inventory access | Need paths, nav, or ditamap |
| Dual MD + DITA migration | Find duplicates across formats | Planning brand-new IA only | `docs-planner` |
| Nav or map looks broken | Membership + resolve checks | Authoring one new map from scratch with clean topics | `dita-map-builder` alone |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Sister | `docs-planner` | Forward plan vs audit backlog |
| After (DITA map orphans) | `dita-map-builder` | Execute map fixes from auditor handoff block |
| After | Writers / `migration-guide-writer` | Execute content recommendations |
| Instead | `docs-quality-scorer` | One-page ship gate, not corpus |

## Authoring formats

Runs on **Markdown and DITA**. DITA edits = text nodes only (auditor usually recommends; it does not rewrite topics). Full rules: `references/authoring-formats.md`.

**Checklists (required):** open `references/audit-checklists.md` and run every applicable section (nav/`docs.json`, ditamap orphans, freshness, Diátaxis jobs, overlap).

## How to think

Inventory first (script or manual). Flag stale signals with evidence. Prefer merge over duplicate how-tos. Map orphans → hand off to `dita-map-builder`; do not rebuild the map inside this skill. Deletes are recommendations only.

## Procedure

1. Confirm corpus format(s): `markdown`, `dita`, or both.
2. Build inventory. Prefer:
   ```bash
   node scripts/inventory-docs-tree.js <docs-root> --out inventory.json
   ```
   Columns: path, title, format, in_nav / in_map when detectable.
3. Open `references/audit-checklists.md`. Run checklists 1–5 that apply.
4. Diff against current product reality (ledger, release notes, OpenAPI): stale, overlap, orphan, missing job.
5. Recommend keep | merge | rewrite | delete | redirect with why and priority (P0–P2).
6. Call out cross-format duplicates (MD page + DITA topic for the same job with drift).
7. If ditamap orphans or broken `topicref` hrefs exist, emit the **Handoff → dita-map-builder** block from the checklist, then stop map work.
8. Stop. Do not delete or rewrite the corpus unless the user explicitly asks to execute a named item.

## Best-case path

Inventory script → checklists → findings → prioritized backlog → DITA handoff (if needed) → human approval for deletes → planner/writers/map builder execute.

## Edge cases

| Case | What to do |
| --- | --- |
| Unknown ownership | Mark unowned; do not delete |
| Seasonal or event pages | Check dates before stale call |
| Generated API ref trees | Audit wrappers and IA, not every generated field row |
| Map references missing files | P0 broken topicref; hand off to `dita-map-builder` |
| No `docs.json` | Use sidebar/`_meta`/ditamap as the nav source of truth |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Miss map orphans or MD nav gaps | Authoring formats first |
| Delete without approval | Data loss | Recommend only |
| Audit without inventory | Opinion piece | Paths/map ids required |
| Rewriting pages mid-audit | Scope creep | Backlog first |
| Rebuilding ditamap in auditor | Wrong skill | Handoff block → `dita-map-builder` |
| Skip checklists | Miss nav/freshness/Diátaxis gaps | Open `audit-checklists.md` |

## Output contract

```markdown
# Docs audit
- Formats in scope: markdown | dita | both
## Inventory summary
- Page/topic count:
- Orphans (nav / map / topic):
- Overlaps:
- Stale:
- Missing Diátaxis jobs:
## Findings
| Severity | Path / map id | Issue | Checklist |
## Backlog (priority)
| Priority | Action | Path | Why |
## Handoff → dita-map-builder
(only if map orphans / broken topicrefs)
```

## Done checklist

- [ ] Authoring format(s) set
- [ ] Inventory done (script or equivalent table)
- [ ] Applicable checklists from `references/audit-checklists.md` completed
- [ ] Actions recommended, not force-applied
- [ ] Priorities set
- [ ] DITA map handoff emitted when needed
