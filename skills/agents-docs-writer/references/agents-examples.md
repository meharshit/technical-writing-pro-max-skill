# Agents-docs examples (craft)

Open with `tech-writing-craft.md`. Docs coding agents can execute without guessing.

## Machine-clear steps

```text
1. Set PARCELKIT_API_KEY
2. Run: npx parcelkit shipments create --to "Warehouse A"
3. Expect JSON with shipment_id matching ^shp_
```

## Anti-ambiguity

| Bad | Good |
| --- | --- |
| Configure auth as usual | Export `PARCELKIT_API_KEY` from Console → Developers → API keys |
| See docs for errors | On `401`, rotate the key; on `429`, wait `retry_after` seconds |

## llms.txt-style clarity

Short facts, stable names, no vibes. Link canonical how-to/ref URLs.
