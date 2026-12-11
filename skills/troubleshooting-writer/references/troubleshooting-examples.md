# Troubleshooting examples (craft)

Open with `tech-writing-craft.md`.

## Symptom index entry

### `401` on `POST /v1/shipments`

**Likely causes**
- API key rotated or revoked
- Key from wrong workspace

**Fix**
1. In Console → **API keys**, confirm the key is **Active**.
2. Export the current secret.
3. Retry the request.

**Verify:** Same request returns `201` or a non-auth error.
