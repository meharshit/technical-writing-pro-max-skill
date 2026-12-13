# PRD: Risk-held deferred capture (DRAFT — DO NOT SHIP AS DOCS)

**Product:** Clearspan Payments (fictional)  
**Status:** Eng review in progress  
**Author:** Payments platform  
**Last updated:** whenever  

## Problem

Merchants authorize cards at checkout but we sometimes need a risk review before we take money. Today people capture too early or void too late and support gets yelled at. Also chargebacks. Also partial shipments. Also multi-currency somehow.

## Goals

- Support authorize-now, capture-later with an optional **risk hold**.
- Risk team (or automated scorer) can release / reject the hold.
- Merchants can partial-capture when they ship part of an order.
- Webhooks for everything important.
- Make it delightful and seamless and world-class.
- Works with existing PaymentIntent-like objects? or Charges? TBD — eng said `PaymentAuthorization` maybe.

## Non-goals (maybe)

- Instant payouts? out of scope for this PRD? or phase 2?
- Crypto
- ACH (unless we need it)
- Full dispute management UI

## User stories

- As a merchant, I want to authorize $120, hold for risk, then capture $120 or less after approval.
- As risk ops, I want to see held auths in a queue and approve/reject.
- As a developer, I want APIs and webhooks so I don’t poll forever.
- As finance, I want currency conversion? TBD.

## Proposed flow (sketch)

1. Create authorization with `capture_mode=deferred` and `risk_hold=true`.
2. Customer is charged? NO — funds are reserved / authorized only.
3. Risk score runs (async). States: `authorized`, `risk_hold`, `ready_to_capture`, `captured`, `voided`, `expired` — confirm names with eng.
4. If hold clears → merchant captures full or partial.
5. If hold rejects → auto-void? or merchant voids? **Open question.**
6. Auth expires in 7 days (card network dependent — might be 5–7; say 7 for docs?).

## API crumbs (from Slack)

- `POST /v1/payment_authorizations`
- `POST /v1/payment_authorizations/{id}/capture` body: `amount_minor`, `idempotency_key`
- `POST /v1/payment_authorizations/{id}/void`
- Headers: `Authorization: Bearer <secret>` and `Idempotency-Key` on mutating calls
- Webhook: `payment_authorization.risk_hold_cleared`, `payment_authorization.risk_hold_rejected`, `payment_authorization.captured`, `payment_authorization.voided`

Amounts are **minor units** (cents). Currency must match auth currency. Partial capture allowed while remaining authorized amount > 0. Multiple partial captures allowed until remaining is 0. Over-capture rejected.

## Edge cases / unknown

- 3DS interaction with risk hold — unknown
- Wallet payments (Apple Pay) — “should work”
- What if merchant captures during hold? Block with error `capture_blocked_by_risk_hold`
- Refunds after partial capture — separate PRD
- Soft decline vs hard decline messaging — TBD copy

## Success metrics

- Fewer premature captures
- Faster risk review SLA
- NPS???

## Open questions for docs (please don’t invent)

1. Exact state machine names — eng ticket PAY-4412
2. Auto-void on reject — product said “lean yes” but not signed off
3. Max partial capture count — eng said “reasonable,” not a number
