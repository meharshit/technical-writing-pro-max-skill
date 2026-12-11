# SDK guide examples (craft)

Open with `tech-writing-craft.md`. Examples use fictional **ParcelKit JS SDK**. Replace with ledger-backed symbols.

## When-to-use opener

| Bad | Good |
| --- | --- |
| This guide covers the SDK. | Use this guide when you integrate `@parcelkit/sdk` to create shipments and post scan events in Node.js. |

## Install + auth

```bash
npm install @parcelkit/sdk
export PARCELKIT_API_KEY=...
```

```js
import { ParcelKit } from '@parcelkit/sdk';
const client = new ParcelKit({ apiKey: process.env.PARCELKIT_API_KEY });
```

## Core flow (when the developer uses each call)

1. **Init** — `new ParcelKit({ apiKey })`
2. **Create** — `await client.shipments.create({ ... })`
3. **Handle events** — `client.on('scan', handler)`
4. **Tear down** — `await client.shipments.close(id)`

## Errors

Show real error shapes from SDK/OpenAPI. Never invent fields.

```js
// Hypothetical only if not in ledger:
// throw new ParcelKitError('rate_limited', { retryAfterMs: 1000 })
```

Link `api-reference-writer` output for full field tables.
