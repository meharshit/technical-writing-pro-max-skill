# Skill quality contract (non-negotiable)

Every `skills/*/SKILL.md` (except `_shared`) must meet this bar.

Aligned with:

- [Agent Skills specification](https://agentskills.io/specification)
- [Anthropic skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [Cursor Agent Skills](https://cursor.com/docs/context/skills)

## Spec (must pass)

- Folder contains `SKILL.md` with YAML frontmatter.
- `name`: lowercase, hyphens, ≤64 chars, **matches folder name**.
- `description`: third person, what + when, ≤1024 chars, concrete triggers.
- Body is Markdown instructions the agent can execute.

## Anthropic / Cursor best practice

- **Concise:** Keep `SKILL.md` focused (well under ~500 lines). Prefer ~80–130 lines.
- **Progressive disclosure:** Put shared long rules in `skills/_shared/`. `twpm sync` embeds them as `references/*.md` one level deep. Skills say when to open those files.
- **Do not** paste full authoring-format or write-gate lists into every skill body.
- Challenge each paragraph: does the model need this, or is it token waste?

## Required sections (skill-specific)

1. YAML `name` + `description`
2. Why this skill exists
3. When to use / when not to use
4. Sister skills
5. Authoring formats (short pointer + skill-specific ship table; detail in `references/authoring-formats.md`)
6. How to think
7. Procedure (writers: confirm format early)
8. Best-case path
9. Edge cases
10. Failure modes
11. Output contract
12. Done checklist (include authoring format when relevant)

Writers: Shared write gates → `references/write-gates.md` (not inlined).

## Dual format (hard rule)

Every skill supports Markdown/MDX and DITA/XML work. Not every skill always emits `.dita`. See shared authoring-formats.

## Routing clarity

Description + When/Not + Sisters must be enough to choose this skill vs a sister.

## Evals (load-bearing skills)

Load-bearing skills should ship `evals/evals.json` with prompts and assertions grounded in the skill text. Validate with `npm run evals:validate`. See `evals/README.md`. Not every skill needs evals on day one — add when a failure mode repeats.
