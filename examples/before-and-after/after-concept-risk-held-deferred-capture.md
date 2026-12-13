# Risk-held deferred capture

**Risk-held deferred capture** lets Clearspan reserve card funds at checkout, keep them uncapturable while risk review runs, then allow the merchant to capture (fully or partially) only after the hold clears.

## Example

A merchant authorizes **$120.00 USD** (`amount_minor: 12000`) with:

- `capture_mode: deferred`
- `risk_hold: true`

Clearspan creates a payment authorization in `risk_hold`. The card network reserves funds, but capture is blocked. After risk clears, status becomes `ready_to_capture` and Clearspan sends `payment_authorization.risk_hold_cleared`. The merchant then captures `$120.00` or less.

If risk rejects the payment, Clearspan voids the authorization, sets status to `voided`, and sends `payment_authorization.risk_hold_rejected`.

## How it works

1. **Authorize** — `POST /v1/payment_authorizations` reserves funds. No capture yet.
2. **Risk hold** — With `risk_hold=true`, status stays `risk_hold` until review finishes.
3. **Release or reject**
   - Cleared → `ready_to_capture` + `payment_authorization.risk_hold_cleared`
   - Rejected → automatic void → `voided` + `payment_authorization.risk_hold_rejected`
4. **Capture or wait** — After clear, capture with `POST /v1/payment_authorizations/{id}/capture`. Partial captures reduce the remaining authorized amount until it reaches `0` (`captured`).
5. **Expiry** — If the merchant neither captures nor voids within **7 days**, Clearspan voids the authorization.

While status is `risk_hold`, capture returns `409` with `error_code=capture_blocked_by_risk_hold`.

## When to use it

| Use risk-held deferred capture when | Use something else when |
| --- | --- |
| You must authorize at checkout but capture only after risk review | You can capture immediately with no review (`risk_hold=false`, immediate capture) |
| You may ship in parts and need partial capture after clearance | You need refunds, payouts, or dispute workflows (separate docs) |

## What this page does not cover

- Step-by-step capture after clearance — [Capture a held authorization](./after-howto-capture-held-authorization.md)
- Creating authorizations without a risk hold, refunds, 3DS details, and wallet-specific checkout — other guides/reference
