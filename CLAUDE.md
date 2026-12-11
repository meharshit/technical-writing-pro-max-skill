# Claude Code — Technical Writing Pro Max

Follow [AGENTS.md](AGENTS.md) for skill routing. Same skills install on Cursor, Codex, Antigravity, VS Code/Copilot, and other Agent Skills clients via `twpm init --ai <platform>`.

```bash
npx technical-writing-pro-max-cli init --ai claude
npx technical-writing-pro-max-cli init --ai claude --global
twpm platforms
```

When the user pastes a PRD or eng doc, start with `source-analyzer` and `clarifying-questions`. Do not draft docs until blocking questions are answered or explicitly deferred. Set authoring format (`markdown` | `dita`) before drafting — every skill supports both; see `docs/AUTHORING-FORMATS.md`. After any draft, run `docs-humanizer` (DITA = text nodes only). When the user corrects the agent or asks to self-learn / update skills, run `docs-self-learn` (ledger + approved skill patches) — do not only apologize.
