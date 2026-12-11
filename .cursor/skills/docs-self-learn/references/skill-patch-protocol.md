# Skill patch protocol

For disposition `encode` only.

## Rules

1. **Minimal diff** — one durable rule → smallest change that enforces it.  
2. **Prefer references / `_shared`** — keep `SKILL.md` under Anthropic concise guidance; link out.  
3. **Honor quality contract** — valid frontmatter; no slop inside skill text; dual-format aware.  
4. **No drive-by cleanup** — do not delete unrelated gates.  
5. **Description edits** only when discovery failed (wrong skill kept getting skipped).  
6. **TWPM repo after patch:** `node cli/twpm.js sync` (refreshes mirrors + embeds `_shared`).  
7. **Consumer repo:** patch the installed skill path from `twpm init` (often `.cursor/skills/<name>/`) + ledger.  
8. **Counterexample required** — every encode includes a verify line on the action card.  
9. **Upstream vs local** — company-only rules stay in project ledger/style-guide unless user asks to patch the public pack.

## Diff format

Prefer unified diff or clear before → after per file. Show ≤3 files per episode unless the user asked for a broad encode.

## Apply checklist

- [ ] Mode allows write (L0/L1 approved, or L2/L3)  
- [ ] Ledger entry appended with id + counterexample  
- [ ] Files written  
- [ ] Sync ran when required  
- [ ] User told: paths + "will not happen again"  
- [ ] Prior `watch` superseded if this replaces it  

## Rollback

If the user rejects after apply: restore from diff inverse; set ledger entry `superseded` with note `rolled back`.
