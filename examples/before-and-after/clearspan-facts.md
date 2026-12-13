# Clearspan — fact ledger for “after” pages (demo only)

Fictional product. Only these claims are allowed in after-concept / after-howto.

| ID | Fact |
| --- | --- |
| F1 | Clearspan is a card payments API for online merchants. |
| F2 | A **payment authorization** reserves card funds without capturing them yet. |
| F3 | **Deferred capture** means the merchant captures later with `POST /v1/payment_authorizations/{id}/capture`. |
| F4 | **Risk hold** (`risk_hold=true` on create) keeps an authorization from being captured until risk review clears it. |
| F5 | While `status` is `risk_hold`, capture returns `409` with `error_code=capture_blocked_by_risk_hold`. |
| F6 | When risk clears, status becomes `ready_to_capture` and Clearspan sends `payment_authorization.risk_hold_cleared`. |
| F7 | When risk rejects, status becomes `voided`, Clearspan voids the authorization, and sends `payment_authorization.risk_hold_rejected`. |
| F8 | Capture body requires `amount_minor` (integer minor units) and must send `Idempotency-Key`. Currency matches the authorization; over-capture is rejected. |
| F9 | Partial capture is allowed; remaining authorized amount decreases; further captures are allowed until remaining is `0`, then status is `captured`. |
| F10 | Auth secret header: `Authorization: Bearer <api_key>`. |
| F11 | Authorizations expire **7 days** after create if not captured or voided; Clearspan voids expired auths. |
| F12 | Manual void: `POST /v1/payment_authorizations/{id}/void` with `Idempotency-Key`. |
| F13 | Refunds, payouts, 3DS deep-dive, and dispute workflows are out of scope for these two pages. |
