# TWPM skill evals

Evals are **behavior checks** for Technical Writing Pro Max skills. They answer: if an agent loads this skill and gets a real docs request, does it follow the gates that keep documentation accurate, mode-pure, and shippable?

Every skill ships:

`skills/<skill-name>/evals/evals.json`

## Schema

```json
{
  "skill_name": "concept-writer",
  "evals": [
    {
      "id": 1,
      "prompt": "What the user would ask",
      "expected_output": "What a correct TWPM run should do",
      "assertions": [
        "Checkable behavior grounded in SKILL.md"
      ],
      "files": []
    }
  ]
}
```

- `assertions` must match behavior the skill actually requires.
- `files` are optional fixtures under the repo root (for example `examples/smoke/`).
- Examples in prompts use fictional **ParcelKit** / **CareLabel** products — never treat them as real customer facts.

## How to run

1. Install the pack into your agent.
2. Paste one `prompt` (attach listed `files` if any).
3. Score each assertion: pass / fail / n/a.
4. Fail + skill text is vague → tighten the skill. Fail + skill is clear but agent ignored it → keep the assertion.

```bash
npm run evals:validate
```

## Coverage

All **34** skills include evals. Load-bearing skills (router, research, Diátaxis writers, humanizer, accuracy, scorer, self-learn) have denser assertion sets. Domain writers include craft-ref and mode-specific checks.

## Corpus fixture (auditor)

Messy planted defects for architecture audits:

`examples/fixtures/messy-docs-set/`

`docs-auditor` eval id 1 and `dita-map-builder` eval id 2 attach those files. Inventory helper:

```bash
npm run inventory -- examples/fixtures/messy-docs-set --md
```

## Real-world benchmarks (50–100 scenarios)

Cross-skill scenarios (API, SDK, CLI, migration, troubleshooting, product, architecture):

See [`benchmarks/README.md`](./benchmarks/README.md) and [`benchmarks/catalog.json`](./benchmarks/catalog.json) (**90** scenarios). Score with [`benchmarks/SCORING.md`](./benchmarks/SCORING.md). Expert anchors: [`benchmarks/gold/`](./benchmarks/gold/).

## Empirical accuracy proof

Planted wrong pages vs truth files:

`examples/fixtures/accuracy-suite/`

```bash
npm run accuracy:fixtures   # machine-detectable conflicts (CI)
npm run corpus:fixtures     # messy set + DITA light
npm run ci:local            # all local quality gates
```

Agent proof: run `accuracy-verifier` on each case; expect **Do not ship** / **Fix then ship**.
