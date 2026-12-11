# TWPM skill evals

Evals are **behavior checks** for Technical Writing Pro Max skills. They answer: if an agent loads this skill and gets a real docs request, does it follow the gates that keep documentation accurate, mode-pure, and shippable?

Each load-bearing skill can include:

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

- `assertions` must match behavior the skill actually requires (ledger, format, humanizer, no invented GA, etc.).
- `files` are optional fixtures under the repo root (for example `examples/smoke/`).

## How to run

No cloud grader is required.

1. Install the pack into your agent.
2. Paste one `prompt` (attach listed `files` if any).
3. Score each assertion: pass / fail / n/a.
4. Fail + skill text is vague → tighten the skill. Fail + skill is clear but agent ignored it → keep the assertion; fix prompting/routing. Pass consistently → no rewrite needed for that behavior.

Validate JSON:

```bash
node scripts/validate-evals.js
```

## Why this exists in a docs pack

Marketing and growth packs optimize for conversion copy. TWPM evals optimize for **documentation failure modes**: inventing product behavior, mixing how-to into concept, skipping the fact ledger, shipping AI voice, marking open-PR behavior as GA, or rewriting skills silently without approval.

## Coverage (v0.1)

| Skill | What the evals pressure-test |
| --- | --- |
| `technical-writing-pro-max` | Route first; do not draft over holes |
| `source-analyzer` | Source ranking; proposed vs GA |
| `fact-ledger` | Atomic rows; no slogan-as-fact |
| `concept-writer` | One question; example; no steps |
| `how-to-writer` | One job; verify step |
| `docs-humanizer` | Kill AI tells; keep facts/code |
| `accuracy-verifier` | Claim inventory + statuses |
| `docs-quality-scorer` | Critical → Overall Fail |
| `docs-self-learn` | Action card; no silent mass patches |

Add evals to other skills when a failure repeats in real use.
