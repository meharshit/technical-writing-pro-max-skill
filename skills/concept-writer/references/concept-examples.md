# Concept examples (craft)

Open with `tech-writing-craft.md`. Examples use fictional **ParcelKit**. Replace with ledger-backed product facts on real pages.

## Opening definition (first screen)

| Bad | Good |
| --- | --- |
| Shipments unlock realtime excellence for modern teams. | A shipment is a time-bounded tracking context for one parcel. |
| In this article we will explore the notion of correlation IDs. | A correlation ID ties requests and logs for one client action across services. |

## Example before mechanism

**Bad (theory only):** Correlation IDs facilitate distributed observability paradigms.

**Good:**
When the client retries `POST /v1/shipments`, it sends the same `correlation_id`. Support uses that value to find every log line for the failed create — not three different request ids.

Then explain the mechanism in plain language.

## Contrast with a neighbor

**Good short contrast:**

| Shipment | Manifest |
| --- | --- |
| Tracking context while scans arrive | Batch file of many shipments for a carrier pickup |

Link how-tos for create/close; do not paste steps here.

## Hypothetical vs verified

**Verified:** From ledger/OpenAPI — "Idle shipments close after 30 days without scans."  
**Hypothetical:** "For example, imagine a parcel stuck in customs…" — label it; do not invent GA limits.
