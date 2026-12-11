# Tutorial examples (craft)

Open with `tech-writing-craft.md`. Examples use fictional **ParcelKit**. Replace with ledger-backed product facts on real pages.

## Promise the build

| Bad | Good |
| --- | --- |
| Learn about the SDK | Build a Node script that creates a shipment, prints `shipment_id`, and closes the shipment |
| Getting started overview | In about 15 minutes you will run one happy-path script against the ParcelKit sandbox |

## Checkpoints (visible results)

**Bad:** Configure the client carefully, then proceed.

**Good:**
1. Export `API_KEY` from the sandbox Console.  
   **Expected:** `echo $API_KEY` prints a non-empty value.
2. Run `node create-shipment.js`.  
   **Expected:** stdout shows `shipment_id` starting with `shp_`.

## Sample output

Prefer captured output from the ledger. If teaching-only:

> Hypothetical sample (not a live capture):

```text
shipment_id=shp_demo_123
```

## Recap + next how-tos

**Good:** You created and closed a sandbox shipment. For production key rotation, refer to the how-to — do not expand this tutorial into every production path.
