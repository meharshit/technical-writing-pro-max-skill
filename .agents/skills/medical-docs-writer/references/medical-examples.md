# Medical / health-tech docs examples (craft)

Open with `tech-writing-craft.md`. Fictional **CareLabel** charting aid (not a real product). Clinical claims need owner + source.

## Role label first

**Audience:** clinic operations admin (not treating clinicians as engineers).

## Safe vs unsafe claims

| Unsafe (unsourced) | Safer product wording |
| --- | --- |
| CareLabel diagnoses pneumonia with 99% accuracy. | CareLabel suggests ICD candidate codes from the chart text for a coder to review. |
| Improves patient outcomes. | [TODO: clinical owner source] or omit |

## Workflow with warning

> Do not enter PHI into non-approved environments.

1. Open the encounter.
2. Select **Suggest codes**.
3. Review suggestions; accept or dismiss each one.

Verify: accepted codes appear on the encounter problem list.
