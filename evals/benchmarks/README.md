# Real-world benchmark suite

Test TWPM skills against **documentation scenarios** (API changes, SDK onboarding, CLI, migrations, troubleshooting, product docs, corpus architecture). Prompts use fictional **ParcelKit** / **CareLabel** only.

## Why this exists

Per-skill `evals/evals.json` files check gates for one skill. This suite checks **routing + end-to-end judgment** across messy, realistic asks — closer to how writers actually use the pack.

## What’s in the box

| Asset | Role |
| --- | --- |
| [`catalog.json`](./catalog.json) | 90 scenarios with category, prompt, primary skill, assertions |
| [`gold/`](./gold/) | Expert-summary anchors for a subset of scenarios (compare agent output) |
| [`SCORING.md`](./SCORING.md) | Pass/fail rubric |
| [`../../examples/fixtures/messy-docs-set/`](../../examples/fixtures/messy-docs-set/) | Planted overlap / orphan / stale / ditamap defects |
| [`../../examples/fixtures/accuracy-suite/`](../../examples/fixtures/accuracy-suite/) | Wrong docs vs truth (empirical accuracy) |

```bash
npm run benchmarks:check
```

Target size: **50–100** scenarios. Current catalog: **90**. Add scenarios by appending to `catalog.json` (keep ParcelKit/CareLabel; no real customer brands).

## How to run (manual agent harness)

1. Install TWPM into the agent (`npx technical-writing-pro-max-cli init --ai <platform>`).
2. Pick a scenario from `catalog.json` (or filter by `category`).
3. Attach `fixture` files when listed.
4. Paste `prompt` into the agent.
5. Score with [`SCORING.md`](./SCORING.md): each assertion pass / fail / n/a.
6. Record results in a spreadsheet or `results/<date>.json` (gitignored locally if you want).

```bash
# List categories / counts
node -e "const c=require('./catalog.json'); console.log(c.total, c.counts_by_category)"

# Inventory the messy fixture before architecture scenarios
node ../../scripts/inventory-docs-tree.js ../../examples/fixtures/messy-docs-set --md
```

## How to grow to 100+

| Source | How |
| --- | --- |
| Real writer tickets | Anonymize → ParcelKit; tag category; add assertions from the failure |
| OpenAPI / SDK changelogs | One scenario per breaking change type |
| Support themes | Map top N symptoms → `troubleshooting` prompts |
| Dual-format shops | Duplicate a scenario with `format: dita` and DITA primary skill |
| Corpus rot | Point at messy fixture variants (extra orphans, bad redirects) |

Do **not** add scenarios that require proprietary customer content. Keep fixtures tiny and fictional.

## Automation (optional later)

A runner can: load catalog → invoke agent API → score assertions with a judge model → write a report. Ship gate for the pack remains `npm run evals:validate` (schema). Benchmarks are **behavioral** and may stay manual until a CI harness exists.

## Related

- Per-skill evals: [`../README.md`](../README.md)
- Auditor checklists: `skills/docs-auditor/references/audit-checklists.md`
- Inventory script: `scripts/inventory-docs-tree.js`
