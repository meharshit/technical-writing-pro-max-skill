---
name: style-guide-builder
description: >-
  Builds a company-adaptive docs style guide and word list after interviewing stakeholders.
  Use on first install or when creating or updating project docs voice. Why: generic Google
  dumps ignore product casing and house rules writers actually need.
---

# Style guide builder

## Why this skill exists

Agents default to generic "good writing." Teams need enforceable house rules: product casing, heading case, link phrases, forbidden words. This skill interviews first, then writes a guide other TWPM skills can load.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| First docs setup in a repo | Need `docs/style-guide.md` | Guide exists and only one page needs a tweak | Use `prose-editor` / `terminology-keeper` |
| User asks for a style guide | This owns the artifact | User says draft a how-to now | Do not block forever; writers can use baseline temporarily |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| After | `terminology-keeper` | Expand word list |
| Consumed by | All writers / `docs-humanizer` | House rules override baseline |
| Sister | `clarifying-questions` | Same interview discipline |

## Authoring formats

Tag `format: markdown | dita | unknown` when known. Full rules: `references/authoring-formats.md`.


## How to think

Interview is blocking unless user says "defaults only." Company answers override Google/Microsoft/Stripe/Twilio baseline. Never invent product casing.

## Procedure

1. Ask the interview (below). Wait for answers.
2. If an existing guide path is given, load and extend — do not blind replace.
3. Draft `docs/style-guide.md` + `docs/word-list.md`.
4. Add AGENTS.md / CLAUDE.md pointer: `Style guide: <path>`.
5. List what remains TODO if unanswered.

### Interview (blocking)

6. Company/product names (exact casing) and audience  
7. Existing guide path?  
8. Voice: formal / plain / conversational; second person for procedures?  
9. Protected terms/trademarks  
10. Forbidden words / extra AI-slop bans  
11. Body heading case vs nav/UI title case  
12. Cross-link phrase preference  
13. Callout conventions  
14. Locale / Global English strictness  
15. Sample pages that already sound right  

## Best-case path

Interview → guide + word list → pointer → writers load it.

## Edge cases

| Case | What to do |
| --- | --- |
| Answers conflict with samples | One follow-up round |
| "Defaults only" | Emit baseline-labeled guide |
| Multiple products | Separate casing tables per product |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Guide with zero answers | Generic fluff | Interview hard gate |
| Invented trademarks | Legal/product anger | Ask; never guess casing |

## Output contract

Files: style guide, word list, agents pointer. Open with "Based on interview dated …" or "Defaults only."

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Interview done or defaults explicit  
- [ ] Word list has product casing  
- [ ] Pointer written
