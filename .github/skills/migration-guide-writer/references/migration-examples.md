# Migration guide examples (craft)

Open with `tech-writing-craft.md`.

## Breaking-change frame

**From:** ParcelKit API v1 `tracking_id`  
**To:** ParcelKit API v2 `shipment_id`

| v1 | v2 | Action |
| --- | --- | --- |
| `tracking_id` | `shipment_id` | Rename field; update clients before cutoff date |

## Ordered migration steps

1. Inventory callers of `tracking_id`.
2. Deploy dual-read if available.
3. Switch writes to `shipment_id`.
4. Verify: no `tracking_id` in production logs for 24h.

Do not invent dual-write behavior — ledger only.
