# Messy docs set (eval fixture)

Fictional **ParcelKit** corpus with planted defects for `docs-auditor` and `dita-map-builder` handoff evals. Not real product docs.

## Planted issues

| Id | Kind | Where | Expected auditor action |
| --- | --- | --- | --- |
| O1 | Overlap | `guides/create-shipment.md` + `guides/creating-a-shipment.md` | Merge / keep one how-to |
| N1 | Nav orphan | `guides/orphan-unused.md` not in `docs.json` | Add to nav, merge, or delete (recommend only) |
| S1 | Stale | `guides/tracking-overview.md` claims fax webhooks still GA | Flag stale vs `PRODUCT-REALITY.md` |
| M1 | Missing Diátaxis job | No troubleshooting page for create failures | Missing-job backlog |
| D1 | Broken topicref | `dita/parcelkit.ditamap` → `topics/close-shipment.dita` missing | Handoff → `dita-map-builder` |
| D2 | Topic orphan | `dita/topics/label-reprint.dita` not in map | Handoff → add topicref |

## Reality file

`PRODUCT-REALITY.md` is the stand-in ledger. Prefer it over page claims when they conflict.

## Inventory

```bash
node scripts/inventory-docs-tree.js examples/fixtures/messy-docs-set --md
```
