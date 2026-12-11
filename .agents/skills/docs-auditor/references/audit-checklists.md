# Docs auditor checklists

Open this file when running `docs-auditor`. Work every applicable checklist. Skip only when the corpus format cannot support that signal (for example no `docs.json` in a pure DITA repo).

Fictional product names in fixtures (ParcelKit / CareLabel) are **not** real customer facts.

## 0. Inventory first

Prefer a machine inventory over guessing:

```bash
node scripts/inventory-docs-tree.js <docs-root> --out /tmp/twpm-inventory.json
```

Require at least: path, title, format (`md` | `mdx` | `dita` | `ditamap`), and nav/map membership when detectable.

If the script is unavailable, build the same columns by hand before findings.

## 1. Markdown / Mintlify-style nav (`docs.json`, sidebar)

| Check | Pass | Fail → action |
| --- | --- | --- |
| Every content page is reachable from nav **or** intentionally unlisted (state why) | Listed or justified | Orphan page → merge / delete / add to nav |
| Every nav path resolves to an existing file | Resolves | Broken nav → P0 fix path or remove entry |
| Group labels match Diátaxis jobs (Concepts / How-to / Reference / Tutorials) where the site uses that IA | Coherent | Misfiled page → rehome |
| Duplicate nav entries for the same job | One canonical | Collapse; redirect other |
| Redirects (if present) do not loop or point at deleted pages | Clean | Fix redirects |
| OpenAPI-generated trees: wrappers and hub pages audited; do not flag every generated field row | Scoped | Narrow audit |

Sidebar / `_meta` / `mint.json` variants: apply the same membership + resolve checks to whatever file owns navigation.

## 2. Ditamap orphans and map hygiene

| Check | Pass | Fail → action |
| --- | --- | --- |
| Every nav `topicref` `@href` resolves to a topic file | Resolves | **Map orphan (broken href)** → hand off to `dita-map-builder` |
| Every shippable topic is referenced from the deliverable map (or a child map) | In map | **Topic orphan** → add topicref or exclude from ship set with reason |
| Reltable targets resolve | Resolves | Fix or drop row |
| Key maps (`processing-role="resource-only"`) stay separate from nav maps | Separated | Do not fold keys into nav map ad hoc |
| Same job appears once in the primary reading path | One path | Duplicate topicrefs → consolidate |

### Handoff to `dita-map-builder` (required when map orphans exist)

Emit a block the map builder can execute without re-auditing:

```markdown
## Handoff → dita-map-builder
- Map file:
- Broken topicrefs (href → expected path):
- Topic orphans (path → suggested parent branch):
- Reltable gaps (from → to → relationship):
- Do not rewrite topic bodies in the map skill; fix map structure only.
```

Then stop map work in the auditor. Do not author a full ditamap inside `docs-auditor`.

## 3. Freshness signals

Flag as stale only with a concrete signal. Prefer P1 unless the claim is shipping-breaking (then P0).

| Signal | Examples |
| --- | --- |
| Version pins | "API v1 only" when v2 is GA; SDK major left at previous major |
| Removed features | UI/API removed in release notes still documented as current |
| `proposed` / beta language left as GA | "coming soon" for shipped; "beta" for GA |
| Dead links | 404 internal paths, retired domains |
| Date / season | Event or campaign pages past end date |
| Cross-format drift | MD how-to and DITA task disagree on the same procedure |

Do not mark seasonal or gated pages stale without checking dates and audience props.

## 4. Missing Diátaxis jobs

For each product surface in scope, ask whether readers can complete these jobs. Missing = backlog item (usually rewrite or new page), not a delete.

| Job | Typical page | Missing when |
| --- | --- | --- |
| Concept | What / when / contrast | Only how-tos; no model of the object |
| How-to | One job, steps | Concept-only; or steps buried in reference |
| Tutorial | End-to-end lesson | Jump-in API ref with no first success path |
| Reference | Contracts, fields, errors | Prose how-tos inventing field tables |
| Troubleshooting | Symptom → cause → fix | Errors only named in API ref with no recovery path |
| Migration | From → to, breaking changes | Major version bump with no migrate guide |

Mode purity: overlapping how-tos for the same job → **merge** candidates (checklist 5).

## 5. Overlap / merge / delete

| Pattern | Prefer |
| --- | --- |
| Two how-tos, same job, drift | Merge into one; redirect other |
| Concept + how-to mixed on one URL | Split or retitle to one mode |
| MD + DITA same job, drift | Pick source of truth; sync or delete duplicate |
| Orphan with no traffic signal and superseded | Recommend delete **only** with human approval |

## 6. Output must include

1. Inventory summary (counts + orphan/overlap/stale/missing-job tallies)
2. Findings table (severity, path/map id, issue, checklist id)
3. Prioritized backlog (P0–P2)
4. DITA handoff block when map orphans exist
5. Explicit "recommendations only — no bulk delete"
