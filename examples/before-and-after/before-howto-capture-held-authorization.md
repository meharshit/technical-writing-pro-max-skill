# Capturing held authorizations — complete guide

This comprehensive walkthrough ensures you can confidently capture funds after risk review while unlocking resilient payment operations across the entire customer journey.

Before you start, understand authorization theory, risk philosophy, webhook architectures, idempotency, minor units, FX, 3DS, wallets, refunds, and our roadmap for instant payouts.

## Conceptual interlude

Capturing is not just taking money — it's the culmination of a holistic authorization lifecycle. When a risk hold clears, you're empowered to finalize value exchange.

## Steps (flexible)

Open your dashboard or use the API (whichever). Find the authorization. If it's still in risk hold, you can't capture yet — you'll get an error like capture_blocked_by_risk_hold. Wait for risk_hold_cleared or ready_to_capture (names TBD).

Then call capture with an amount. You can do less than authorized for partial shipments. Use Idempotency-Key. Bearer auth. If you send too much, it fails.

You might also void, create new auths, configure webhooks, handle rejects (auto void??), and set up your reconciliation pipeline in the same change if you want a seamless end-to-end experience.

### Example-ish

```
POST /v1/payment_authorizations/{id}/capture
{ "amount_minor": 12000 }
```

(plus headers etc.)

## Troubleshooting / tips

- If something fails, try again.
- Communication is key!
- Leverage dashboards AND APIs.
- Consider edge cases like Apple Pay and 3DS (should work).

For more, see the PRD. Good luck shipping!
