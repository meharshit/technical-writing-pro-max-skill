# Agent-friendly patterns

## Contract block

```markdown
## Contract
- **Inputs:** `API_KEY`, `sessionId` (UUID), Node 18+
- **Output:** JSON session object on stdout; non-zero exit on auth failure
- **Side effects:** Creates a remote session; billable
```

## Deterministic step

```markdown
1. Export the key (do not commit it):

   export API_KEY=...

2. Create the session:

   curl -sS -X POST "$BASE_URL/v1/sessions" -H "Authorization: Bearer $API_KEY"

3. Verify: response includes `"id"` and `"status":"created"`.
```

## llms.txt / skill blurb

One paragraph: **what** the page enables + **when** an agent should open it. No marketing.

## Do not

- “Click around until…”  
- “Use your favorite editor…”  
- Relative “previous section” as the only prerequisite
