# Learning ledger

**Primary path:** `.agents/twpm-learnings.md`  
**Fallback:** `docs/twpm-learnings.md`

This is cross-chat memory. `docs-self-learn` writes it; other TWPM skills should skim **active** rules at session start when the file exists.

## File header (create once)

```markdown
# TWPM learnings

Durable rules from user feedback while building docs with AI.
Managed by `docs-self-learn`. Do not delete `active` entries without review.

| Status | Meaning |
| --- | --- |
| active | Enforce |
| watch | Not encoded yet; escalate to encode on repeat |
| superseded | Replaced by a later entry (link id) |
```

## Entry template

```markdown
## L-YYYYMMDD-XX — <short title>

- **Date:** YYYY-MM-DD
- **Status:** active | watch | superseded
- **Supersedes:** L-… | none
- **Tags:** (primary first)
- **Confidence:** high | medium | low
- **Format context:** markdown | dita | both | unknown
- **User feedback (quote):**
- **Agent mistake:**
- **Durable rule:**
- **Counterexample test:** When …, agent must not … / must …
- **Encoded in:** `path` | none yet
- **Related skills:**
- **Episode source:** chat | scorer | reviewer
```

## IDs

`L-YYYYMMDD-01`, `L-YYYYMMDD-02`, … per day. If unknown day count, use `-01` and increment.

## Session start (other skills)

If the ledger exists:

1. Skim titles + durable rules for `active` entries matching the current job tag.  
2. Do not re-ask settled preferences.  
3. If a `watch` matches the current failure, hand off to `docs-self-learn` to encode.
