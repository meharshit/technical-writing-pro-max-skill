# Contributing

## Skill contract (required)

Every skill must follow the [Agent Skills specification](https://agentskills.io/specification) and Anthropic/Cursor progressive-disclosure guidance:

1. YAML frontmatter with `name` (matches folder) and third-person `description` (WHAT + WHEN + triggers, ≤1024 chars).
2. `SKILL.md` body ideally under ~500 lines — steps, gates, checklists.
3. Put long examples in `references/` one level deep.
4. One job per skill. Flagship routes; satellites execute.
5. Never invent product facts. Prefer `[TODO:…]` or clarifying questions.
6. Write skills must require a `docs-humanizer` pass.

## Add a skill

1. Create `skills/<name>/SKILL.md`.
2. Run `node cli/twpm.js sync`.
3. Add a row to the README skill matrix.
4. If you add searchable rules, extend `src/technical-writing-pro-max/data/*.csv`.

## Do not

- Ship vague “write better docs” mega-prompts without gates.
- Vendor third-party `SKILL.md` files wholesale — distill with attribution in ATTRIBUTION.md.
- Edit only `.claude/skills` or `.cursor/skills` — edit `skills/` then sync.
