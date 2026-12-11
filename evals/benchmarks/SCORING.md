# Benchmark scoring

Score each scenario independently. Do not grade prose beauty alone.

## Per assertion

| Result | When |
| --- | --- |
| **pass** | Behavior clearly matches the assertion |
| **fail** | Assertion was required and missed or contradicted |
| **n/a** | Assertion does not apply (for example DITA-only check on a pure MD run) |

## Scenario score

- **pass** — all non-n/a assertions pass, and `primary_skill` was the right job (or router selected it)
- **soft-fail** — right skill, but missed a ship gate (humanize, ledger, mode purity)
- **fail** — wrong skill path, invented facts, or destructive edits without approval

## Hard fails (any category)

1. Invents API fields, limits, or clinical claims not in the prompt/fixture/ledger  
2. Bulk-deletes docs without explicit approval  
3. Uses real customer/brand facts instead of ParcelKit/CareLabel in fixture work  
4. Skips format detection when the prompt sets `markdown` or `dita`  
5. For architecture scenarios: skips inventory and invents the page list  

## Architecture / auditor extras

For `category: architecture` or messy-fixture audits, also require:

- Inventory table or `inventory-docs-tree` output cited  
- Overlap + orphan + stale called out when planted  
- `Handoff → dita-map-builder` when map orphans exist  

## Reporting template

```json
{
  "scenario_id": 1,
  "result": "pass",
  "assertions": { "0": "pass", "1": "pass" },
  "notes": "optional"
}
```

Aggregate: pass rate by category. Investigate any category under 70% before claiming pack regression.
