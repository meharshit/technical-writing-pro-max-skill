# Reference examples (craft)

Open with `tech-writing-craft.md`. Examples use fictional **ParcelKit**. Replace with ledger-backed product facts on real pages.

## Dry intro (one or two sentences)

| Bad | Good |
| --- | --- |
| This page unlocks everything you need to know about status enums in our delightful API. | `ShipmentStatus` is the lifecycle state on a shipment object. Values below match OpenAPI. |

## Tables over narrative

**Good columns (pick a stable schema and keep it):**

| Value | Meaning | Terminal? |
| --- | --- | --- |
| `in_transit` | Accepting scan events | No |
| `delivered` | Closed; event list frozen | Yes |

**Bad:** A paragraph that buries enums mid-sentence with no table.

## Minimal example

One short verified snippet is enough. Full procedures belong in how-tos.

```bash
curl -s "$BASE/v1/shipments/$SHIPMENT_ID" -H "Authorization: Bearer $TOKEN"
```

## Invented defaults

If OpenAPI does not state a default, write `[TODO: default]` or omit. Never guess.
