# Tech writing craft (shared)

Load this before drafting docs prose. Prefer the project style guide when present. Otherwise write like strong developer docs: Google developer style, Microsoft Writing Style Guide patterns, and Stripe/Twilio mechanism-first voice.

Examples below use a **fictional** product (**ParcelKit** — a parcel tracking API). Do not copy product names, fields, or behavior into real customer docs unless they appear in that project’s fact ledger.

For more rules, search local CSV (from the skill pack):

```bash
python3 scripts/search.py "condition before" --domain style
python3 scripts/search.py "explain first" --domain prose
python3 scripts/search.py "unlock the power" --domain anti_slop
```

(Paths may be under `skills/technical-writing-pro-max/scripts/` or `src/technical-writing-pro-max/scripts/` depending on install.)

## Voice

| Do | Don't |
| --- | --- |
| You + present tense + active voice | "Users should…" / "will be returned" |
| Mechanism first (what it is / does) | Marketing benefit first ("unlock", "seamless") |
| Specific symbols, fields, statuses | "Things may fail" / "issues can occur" |
| Match UI labels exactly | Approximate button names |
| One term, one meaning | Token / key / credential swapped randomly |

## Before / after — leads

**Bad (pre-announce):** In this guide, you will learn how to create a shipment.  
**Good:** Create a shipment before you attach tracking events. The API returns a `shipment_id` and a tracking URL.

**Bad (marketing):** Unlock the power of our seamless logistics platform.  
**Good:** A shipment is a tracked parcel handoff. It is not a carrier invoice.

**Bad (vague):** Configure the integration appropriately.  
**Good:** Set `webhook_url` to an HTTPS endpoint that returns 2xx within 10 seconds.

## Before / after — procedures

**Bad (condition last):** Refresh the token if the session expires when possible.  
**Good:** If the access token expires, refresh the token.

**Bad (stacked you):** You create your shipment. You pass your token. You wait for the response.  
**Good:** Create a shipment. Pass the access token. Wait for `201` and the `shipment_id`.

**Bad (compound step):** Open Settings and then select API keys while noting the org.  
**Good:**  
1. Open **Settings**.  
2. Select **API keys**.

**Bad (no verify):** …then rotate the key.  
**Good:** …then rotate the key. Verify: a request with the old key returns `401`.

## Before / after — concepts

**Bad (abstract only):** Shipments provide a robust abstraction for realtime logistics paradigms.  
**Good:** A shipment groups scan events for one parcel. For example, creating a label opens a shipment; the delivered scan closes it and freezes the event list.

**Bad (steps inside concept):** To use shipments: 1) call create 2) post scans 3) close.  
**Good:** Explain what/why here. Link the how-to for create → scan → close.

## Claims

- Support every consequential claim from the fact ledger or a named source.
- Label teaching-only samples as **hypothetical**.
- Open PR behavior is **proposed**, not GA.

## After draft

Run `docs-humanizer`, then `accuracy-verifier`. Craft without truth still fails the ship gate.
