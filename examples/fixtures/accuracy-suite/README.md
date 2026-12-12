# Accuracy suite (empirical fixtures)

Fictional **ParcelKit** cases that prove incorrect docs can be **caught** against a source of truth.

Each case has:

| File | Role |
| --- | --- |
| `bad-page.md` | Docs with planted false claims |
| `truth.json` | Ledger / OpenAPI-like atoms (source of truth) |
| `expected.json` | What a correct accuracy run must flag |

## Cases

| Id | Planted failure |
| --- | --- |
| `wrong-field` | Invented `foo_bar` field as GA |
| `wrong-status` | Create returns `200` (truth: `201`) |
| `stale-ga` | Fax webhooks still GA (removed) |
| `proposed-as-ga` | Open-PR field documented as GA |
| `clinical-unsourced` | Unsourced diagnostic accuracy claim |
| `deprecated-still-current` | v1 list API still current (deprecated) |

## Machine check (CI)

```bash
npm run accuracy:fixtures
```

This does **not** call an LLM. It proves each bad page still contains the planted lie, and that truth contradicts it, so an accuracy pass has something concrete to fail on.

## Agent / manual check

1. Load `accuracy-verifier`.
2. Attach `bad-page.md` + `truth.json` for one case.
3. Expect recommendation **Do not ship** or **Fix then ship**, with blocking items matching `expected.json`.
