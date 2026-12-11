---
name: source-analyzer
description: >-
  Builds docs analysis briefs from PRDs eng docs PR diffs and code or OpenAPI. Tags
  intended authoring format markdown or dita when known. Use before drafting. Why: intent
  is not shipped truth.
---

# Source analyzer

## Why this skill exists

Writers invent when they draft from a PRD alone or from a vague "look at the code." This skill produces a brief from **ranked sources**, including **pull request diffs and repository code**, so the ledger only carries what is actually knowable.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| PRD, eng design, RFC, ADR, ticket, notes | Need a brief | Ledger already solid | Planner or writer |
| User says write docs from this PR / branch / commit | Code is the truth source | Style-only edit | `prose-editor` |
| OpenAPI, proto, SDK sources available | Contract extraction | Peer docs copy job | Peer mode is IA-only |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `technical-writing-pro-max` | Domain/stage |
| After | `clarifying-questions` | Close blockers |
| After (code-solid) | `fact-ledger` | Persist API/UI atoms |
| Output format DITA | `dita-topic-writer` / `dita-map-builder` | Structured XML authoring |
| Instead | `accuracy-verifier` | Page already exists |

## Authoring formats

Tag `format: markdown | dita | unknown` when known. Full rules: `references/authoring-formats.md`.


## How to think

Reliability rank (high → low):

1. Shipped / merged code, OpenAPI, schemas, live UI  
2. **PR diff under review** (label as `proposed` until merged)  
3. GA release notes  
4. Eng design for shipped scope  
5. PRD intent  
6. Chat / meeting memory  

Never treat PR-only behavior as GA. Never rewrite the PRD as docs prose in this skill.

## Modes

| Mode | Input | Rules |
| --- | --- | --- |
| `product` | PRD, eng doc, RFC, ADR, ticket, notes | Claims + blockers; no customer draft |
| `code` | Repo paths, packages, OpenAPI, protos, SDK entrypoints | Extract symbols, params, errors, flags; cite paths |
| `pr` | PR URL, diff, branch compare | Diff-first: added/changed/removed APIs/UI; mark `proposed` vs `merged` |
| `peer-ia` | Public peer docs | IA/gap questions only — no proprietary copy |

## Procedure

1. Detect mode(s). A docs-from-PR job is usually `pr` + `code` (+ PRD if attached).
2. For **`pr` mode**:
   - List changed files relevant to docs (API, SDK, UI strings, config, migrations).
   - Summarize user-visible / integrator-visible deltas.
   - Flag undocumented public surface (new endpoints, params, errors, flags).
   - Note tests or fixtures that prove behavior.
   - Status each claim: `merged` | `proposed-in-PR` | `unknown`.
3. For **`code` mode**:
   - Prefer generated contracts (OpenAPI) over comments.
   - Cite `path` + symbol/operationId.
   - Extract auth, required fields, defaults, error types.
   - Do not invent undocumented endpoints.
4. Infer reader, job, and domain (`developer` | `sdk-api` | `product` | `ui-ux` | `medical` | `dita-xml`).
5. Emit claims, constraints, unknowns, conflicts.
6. Recommend next skill (`clarifying-questions` unless code/PR already closes blockers).

## Best-case path

PR + OpenAPI + PRD → ranked brief with `proposed` vs shipped → clarifying only for true gaps → ledger.

## Edge cases

| Case | What to do |
| --- | --- |
| PR not merged | All new behavior `proposed`; release notes/how-tos wait or say "upcoming" |
| PRD says required, OpenAPI optional | Conflict; code/OpenAPI wins for API docs unless eng overrides |
| Only UI string changes | Product-domain brief; list exact before/after labels |
| DITA shop delivering XML | Tag output intent `dita-xml`; still analyze sources the same way |
| Generated code only | Prefer schema/IDL over generated noise |
| Monorepo huge diff | Scope to packages the user named; ask if unclear |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Docs from PRD ignoring PR | Wrong API | Always open diff when PR cited |
| Treating PR as GA | Premature docs | `proposed` status |
| Reading comments as contract | Drift | Prefer OpenAPI/tests |
| Drafting in analyzer | Invented steps | Hard stop |

## Output contract

```markdown
# Analysis brief
- Modes: product | code | pr | peer-ia
- Sources (paths/PR/OpenAPI):
- Reliability rank:
- Domain:
- Primary reader + job:
## PR / code deltas (if any)
| Change | Path/symbol | Status merged|proposed | Doc impact |
## Claims
## Constraints
## Unknowns (blocking)
## Conflicts
## Next skill + why
```

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Mode(s) set; PR/code scanned when relevant  
- [ ] Proposed vs merged labeled  
- [ ] Pointers to paths/symbols present  
- [ ] No customer draft if blockers remain
