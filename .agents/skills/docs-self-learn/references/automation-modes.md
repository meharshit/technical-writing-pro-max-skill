# Automation modes

The skill is "automated" by detecting signals and drafting patches — not by rewriting skills in secret.

| Mode | Name | Behavior |
| --- | --- | --- |
| **L0** | Manual | Show action card. Wait for choice 1/2/3. Default. |
| **L1** | Propose-always | On every detectable signal, emit action card even if user did not say "learn". Still wait for approval. |
| **L2** | Session auto-apply | User said "always apply learnings this session" (or choice 4). Still emit a short card for the log, then apply encode patches without waiting. Stop auto-apply on "stop auto-learn". |
| **L3** | Strict project | Optional: project file `.agents/twpm-learn-config.md` contains `auto_apply: true`. Same as L2 until `auto_apply: false`. |

## Default

Start at **L1** when signals are clear (high confidence). Stay at **L0** when confidence is low (`ask`).

Never jump to L2/L3 without an explicit user phrase or config file.

## Config file (optional)

Path: `.agents/twpm-learn-config.md`

```markdown
# TWPM learn config
auto_apply: false
ledger_path: .agents/twpm-learnings.md
prefer_references: true
```

## Safety ceilings (all modes)

- No deletes of skill folders.
- No weakening of `safety` / medical / "do not invent" gates.
- No patching files outside skills, `_shared`, AGENTS/CLAUDE, style-guide, word-list, learnings, learn-config unless user names them.
- Consumer projects: do not publish to npm or push git unless user asks.
