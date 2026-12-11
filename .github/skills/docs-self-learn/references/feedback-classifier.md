# Feedback classifier

Open on every episode. Pick **all** tags that apply; mark one **primary**.

## Auto-detect signals (even if user never says "self-learn")

| User behavior | Likely primary tag | Default disposition |
| --- | --- | --- |
| "You keep…" / "always" / "never" / "from now on" | varies | `encode` (high) |
| "Update the skills" / "self-learn" / "self-improve" | process | `encode` |
| "Sounds like AI" / unlock / staccato / ChatGPT | `voice` | `encode` |
| Pastes a rewritten lead and says theirs is better | `voice` or `structure` | `encode` from delta |
| "Wrong skill" / "you should have asked first" | `routing` / `process` | `encode` |
| "We are a DITA shop" / "this must be task topic" | `format` | `encode` |
| "Never invent" / wrong field/code called out as pattern | `accuracy` | `encode` if pattern; else page-only |
| Scorer/reviewer Critical, same cause twice | matching tag | `encode` |
| Single wrong UI label / one endpoint field | `accuracy` | `page-only` + fact-ledger |
| "For this page only use Title Case" | `structure` | `ledger-only` `watch` unless "always" |

## Tags

| Tag | Signals | Smallest encode target |
| --- | --- | --- |
| `voice` | AI slop, tone, staccato, marketing fluff | `docs-humanizer` → then style guide |
| `accuracy` | Invented behavior, GA vs proposed, fake examples | write-gates / `accuracy-verifier` / fact-ledger process |
| `structure` | Mode mix, missing verify, bad page shape | Specific writer (`how-to-writer`, …) or `docs-planner` |
| `format` | MD vs DITA, broken XML, wrong info type | `_shared/authoring-formats` + writer ship table |
| `routing` | Wrong skill, skipped research | `technical-writing-pro-max`, `AGENTS.md` |
| `process` | Drafted over blockers, skipped humanizer | Router procedure + writer gates |
| `terminology` | Casing, synonym churn | `terminology-keeper` + word list |
| `safety` | Clinical overclaim, missing destructive warning | `medical-docs-writer`, how-to warnings, scorer |

## Durable vs one-off

**Durable** if any:

- always / never / from now on / you keep…
- Same tag+rule already in ledger as `watch` or prior chat
- Would change behavior on a different page tomorrow
- User rewrote agent output and the delta is a general pattern

**One-off** if:

- Single product fact wrong once
- Preference for one title/heading only
- Explicit "just this once"

## Confidence

| Level | Criteria | Action |
| --- | --- | --- |
| high | Quoted rule + clear owner skill | `encode` |
| medium | Pattern clear, wording fuzzy | Propose rule + one confirm in card |
| low | Venting / no testable rule | `ask` or `ledger-only` `watch` |

## Deriving a rule from a user rewrite

1. Diff user text vs agent text (lead, section, list).  
2. Name the change type: connect prose, cut tell, add verify, change mode, fix casing…  
3. Write durable rule as imperative for the agent ("Do X; do not Y").  
4. Counterexample: a short bad snippet that must be rejected next time.
