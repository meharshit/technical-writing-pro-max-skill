# Unlock next-gen risk-held deferred capture on Clearspan

In today's rapidly evolving payments landscape, it's not just authorization — it's a seamless money-movement substrate ensuring merchants can supercharge conversion while safeguarding revenue.

## Why this matters

Additionally, risk-held deferred capture leverages cutting-edge decisioning to unlock delightful checkout experiences. There are no premature captures, no chaotic voids, no waiting on tribal knowledge — highlighting our commitment to world-class payment orchestration.

Whether you're diving into card-not-present flows, exploring the broader ecosystem of capture strategies, or navigating the intricate tapestry of chargeback prevention, this capability boasts unprecedented flexibility.

## How it works (high level + also steps??)

Basically you authorize first. Sometimes risk holds it. Then you capture. Or void. Or partial capture if you shipped part of the box. Also webhooks. Also idempotency keys because payments.

At a high level:

1. Create a payment authorization with deferred capture and risk hold true.
2. Wait for risk (or check a queue / webhook / poll — TBD).
3. Capture the full amount or less.
4. If risk says no, void happens somehow (auto? manual? product leaned yes).
5. Don’t forget 3DS, Apple Pay, refunds, payouts, and disputes (covered later?).

### States we might have

authorized / risk_hold / ready_to_capture / captured / voided / expired — confirm with eng (PAY-4412).

## Developer notes mixed in

POST /v1/payment_authorizations  
POST .../capture with amount_minor  
Bearer token  
Idempotency-Key  

Amounts are cents. Currency must match. Over-capture fails. Multiple partial captures until remaining is 0. Auth expires in ~7 days (network dependent).

## Best practices

- Always communicate with stakeholders.
- Utilize risk holds thoughtfully to drive operational excellence.
- Remember: trust is everything in payments!

In this article we explored the future of capture. Go forth and build!
