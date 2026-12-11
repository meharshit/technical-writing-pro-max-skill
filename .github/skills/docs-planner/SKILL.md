---
name: docs-planner
description: >-
  Plans documentation IA from a fact ledger: page list Diátaxis types DITA information
  types gaps and build order for Markdown or DITA shops. Use when deciding which pages to
  create or what is missing after research. Why: writing without a map creates mega-pages
  and duplicate jobs.
---

# Docs planner

## Why this skill exists

Technical writers plan pages around reader jobs, not PRD section order. This skill maps confirmed facts to one-job pages with Diátaxis modes and a build order so drafting does not thrash.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Ledger exists and draft scope is multi-page or unclear | Need IA | Single known page type already chosen | Go straight to that writer |
| Existing docs may overlap | Diff gaps vs inventory | No facts yet | Research first |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `fact-ledger` | Inputs |
| After | Domain or Diátaxis writer | Execute plan in Markdown **or** DITA |
| After (DITA deepen) | `dita-topic-writer` + `dita-map-builder` + `dita-reuse-keys` | Schema, maps, keys |
| Sister | `docs-auditor` | Corpus-level keep/merge/delete later |

## Authoring formats

Tag `format: markdown | dita | unknown` when known. Full rules: `references/authoring-formats.md`.


## How to think

One job → one page. Name the mode. Prefer thin linked pages over encyclopedias. Order by blocker dependency (auth before feature how-to).

## Procedure

1. Load ledger + optional existing doc paths.
2. List reader jobs.
3. Assign each job a page title + Diátaxis mode (+ domain if special).
4. Mark depends-on edges.
5. Diff against existing docs: new | update | merge | skip.
6. Output ordered backlog.
7. If deliverable is DITA: map each page row to a DITA information type (`task`/`concept`/`reference`/`troubleshooting`) and hand IA to `dita-map-builder`.

## Best-case path

Ledger → page table (with format) → ordered backlog → writers in Markdown or DITA → map/keys skills when DITA.

## Edge cases

| Case | What to do |
| --- | --- |
| Same job in concept and how-to | Concept explains; how-to links; do not duplicate steps |
| API + UI for same feature | Split `sdk-api` vs `product` pages |
| Medical + developer | Separate clinical workflow from integration |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| PRD-shaped outline | Unusable IA | Job-first mapping |
| One mega-page | No one finishes | Mode + job split |

## Output contract

```markdown
# Docs plan
## Pages
| Page | Mode | DITA type (if dita) | Domain | Job | Format | Depends on | Action |
## Build order
1. …
```

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] One job per page  
- [ ] Modes assigned  
- [ ] Build order listed
