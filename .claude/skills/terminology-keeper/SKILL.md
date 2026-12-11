---
name: terminology-keeper
description: >-
  Maintains preferred terms, banned synonyms, and product casing for Markdown and DITA
  docs. Use when names drift across pages or when building a glossary after a style guide
  interview. Why: synonym cycling destroys scanability and search.
---

# Terminology keeper

## Why this skill exists

Mixed names for one thing (`token` / `key` / `credential`) make docs feel untrustworthy. This skill locks preferred terms and banned synonyms that writers, humanizer, and lint must respect in both Markdown and DITA text nodes.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Inconsistent naming across pages | Need a word list | Defining full voice/tone | `style-guide-builder` |
| New product name ships | Casing must propagate | One typo on one page | Point edit / `prose-editor` |
| DITA shop wants keydefs for product names | Terms feed `dita-reuse-keys` | Designing full key map alone | `dita-reuse-keys` after list exists |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `style-guide-builder` | Owns voice file; may seed terms |
| After / with | Writers, `docs-lint-check`, `docs-humanizer` | Enforce list |
| After (DITA) | `dita-reuse-keys` | Turn preferred names into keys |
| Instead | Silent find-replace in code samples | Never; identifiers stay exact |

## Authoring formats

Tag `format: markdown | dita | unknown` when known. Full rules: `references/authoring-formats.md`.


## How to think

One concept → one preferred term in running prose. Record banned synonyms with a short why. Separate rows for: product names, UI labels, API/code identifiers (exact), and audience-facing verbs. When UI label ≠ API name, document both — do not collapse them.

## Procedure

1. Confirm whether the deliverables are `markdown`, `dita`, or both.
2. Load style guide and any existing `docs/word-list.md`.
3. Inventory conflicting terms from target pages, ledger, UI, and OpenAPI names.
4. Resolve conflicts with PM/eng when two "official" names exist (ask; do not invent).
5. Write/update `docs/word-list.md` with Preferred | Banned | Notes | Audience.
6. List violating pages/topics. Optionally hand product-name rows to `dita-reuse-keys`.
7. Tell writers and lint to treat the list as source of truth.

## Best-case path

Inventory → resolve with owners → word list → lint/writer enforcement → DITA keys if needed.

## Edge cases

| Case | What to do |
| --- | --- |
| API name ≠ UI label | Document both: UI in bold UI font rules; API in code font |
| Acronym + expansion | Expand on first use per page unless company forbids |
| Deprecated name in migration docs | Allowed in "formerly X" once; banned elsewhere |
| Plural/casing variants | Prefer one casing; note legal exceptions |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | DITA keys ignored or MD-only list | Authoring formats first |
| Silent rename of API strings | Broken copy-paste | Never "fix" code identifiers |
| Two preferred terms for one concept | Writers guess | One preferred row; ban the rest |
| Word list with no owners | Bitrot | Note owner or date reviewed |

## Output contract

```markdown
# Word list
| Preferred | Banned | Notes | Audience |
## Product casing
| Name | Correct | Incorrect |
## Violations (if known)
| Path | Bad term | Use instead |
```

## Done checklist

- [ ] Authoring format set (`markdown` | `dita` | both)
- [ ] Preferred/banned pairs written
- [ ] Product casing rows present
- [ ] Code identifiers protected
- [ ] Violating pages listed when known
