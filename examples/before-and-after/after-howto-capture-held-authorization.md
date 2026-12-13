# Capture a held authorization

Capture funds on a Clearspan payment authorization after a risk hold has cleared. You can capture the full remaining amount or part of it.

## Who this is for

Developers integrating the Clearspan Payments API.

## Prerequisites

- API key for `Authorization: Bearer <api_key>`
- A payment authorization whose `status` is `ready_to_capture`
- The capture amount in **minor units** (for example `12000` = $120.00 USD), not greater than the remaining authorized amount
- A unique `Idempotency-Key` for the capture request

If `status` is still `risk_hold`, wait for `payment_authorization.risk_hold_cleared` (or read the authorization until it is `ready_to_capture`). Capture during a hold returns `409` / `capture_blocked_by_risk_hold`.

## Steps

1. Confirm the authorization is `ready_to_capture`.
2. Send a capture request:

```http
POST /v1/payment_authorizations/{authorization_id}/capture
Authorization: Bearer <api_key>
Idempotency-Key: <unique_key>
Content-Type: application/json

{
  "amount_minor": 12000
}
```

3. On success, note the remaining authorized amount in the response.
4. If you still have remaining funds to capture later (partial shipment), repeat with a new `Idempotency-Key` and a new `amount_minor` until remaining is `0`.

When remaining authorized amount reaches `0`, status becomes `captured`. Clearspan also sends `payment_authorization.captured`.

## Verify

- Authorization `status` is `captured`, or still `ready_to_capture` with a lower remaining amount after a partial capture.
- You received `payment_authorization.captured` when the authorization is fully captured.
- Replaying the same `Idempotency-Key` does not create a second capture.

## If risk rejected the hold

Do not capture. Status is `voided` after Clearspan auto-voids. Listen for `payment_authorization.risk_hold_rejected` or read the authorization.

To void yourself before expiry: `POST /v1/payment_authorizations/{id}/void` with `Idempotency-Key`.

## Related

- What risk-held deferred capture is — [Risk-held deferred capture](./after-concept-risk-held-deferred-capture.md)
- Refunds, payouts, and 3DS — out of scope here
