# Shared write gates

Apply before marking any draft done.

1. Fact ledger or explicit sources required.  
2. Company style guide wins; else Google developer style + Microsoft Writing Style Guide patterns + Stripe/Twilio-like mechanism-first voice.  
3. No invented behavior. Use visible `[TODO:…]` for gaps.  
4. Authoring format set (`markdown` | `dita`) before draft.  
5. Run `docs-humanizer` before done (DITA = text nodes only).  
6. Shipped code / OpenAPI / live UI beats PRD on conflicts unless eng overrides in writing.  
7. Open PR behavior is `proposed`, not GA.
