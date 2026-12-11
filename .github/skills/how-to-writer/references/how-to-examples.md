# How-to examples (craft)

Open with `tech-writing-craft.md`. Examples use fictional **ParcelKit**. Replace with ledger-backed product facts on real pages.

## Title + lead

| Bad | Good |
| --- | --- |
| Overview of API keys | Rotate an API key |
| In this guide you will learn about key rotation | Rotate an API key when it is expired or exposed. Rotation invalidates the old key immediately. |

## Prerequisites

**Good:**
- A ParcelKit Console account with **Developer** access
- The compromised or expired key id

Do not hide account requirements inside step 1.

## Steps (condition before action)

**Bad:**
1. Rotate the key if it is expired.

**Good:**
1. If the key status is **Expired** or **Compromised**, continue. Otherwise stop.
2. In **Console → Developers → API keys**, select the key.
3. Select **Rotate**.
4. Copy the new secret once. Store it in your secret manager.

## Verify (required)

**Good:**
Send a test request with the **old** key. Expect `401`. Send a request with the **new** key. Expect `200`.

## Branching

Happy path first. Forks as substeps:

1. Create a shipment.  
   - If the API returns `409`, close the existing open shipment, then create again.

## Destructive actions

Warn **before** the step:

> This deletes the workspace and cannot be undone.

Then the step. Then verify.
