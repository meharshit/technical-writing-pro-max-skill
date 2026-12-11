---
name: aeo-writer
description: >-
  Writes documentation optimized for Answer Engine Optimization so pages get cited in AI
  answers (ChatGPT, Perplexity, AI Overviews). Use for citeable passages, extractable Q&A,
  FAQ blocks for AI answers, or when AI search ignores docs. Why: human-readable prose can
  still be invisible to answer engines.
metadata:
  version: 0.2.0
---

# AEO writer

## Why this skill exists

Answer engines quote short, self-contained passages with clear entities and direct answers. Docs that bury the answer in narrative, or never state the question the reader (or model) is asking, do not get cited. This skill rewrites or drafts pages so claim-ready answers are extractable without inventing product facts.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Want citations in ChatGPT / Perplexity / AI Overviews | AEO job | Only classic keyword SEO IA | Prefer site/SEO process; use `geo-writer` for generative-engine entity work |
| Page has the truth but models cannot extract it | Structure problem | Facts are unknown | Research + ledger first |
| Building FAQ / definition / comparison blocks for AI answers | Citeable units | Agent-only machine corpus | `agents-docs-writer` |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `fact-ledger` | No invented answers |
| Sister | `geo-writer` | Entity/topical authority for generative engines |
| Sister | `agents-docs-writer` | Coding-agent consumption |
| After | `docs-humanizer`, `accuracy-verifier` | Required |
| Instead | `concept-writer` alone | Concept explains; AEO makes answers extractable |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | Page with question-shaped headings + answer-first blocks |
| `dita` | `concept` / `reference` / FAQ-style topics with shortdesc as the answer lead |

## How to think

Lead with the answer, then proof. One question → one answer block. Name the product, version, and constraint in the same paragraph as the claim so the passage stands alone when quoted. Prefer definition lists, short FAQs, and comparison tables over long essays. Never invent citations or statistics.

Detail patterns: `references/aeo-patterns.md`.

## Procedure

1. Open craft refs: `references/tech-writing-craft.md` + `references/aeo-examples.md` (+ existing aeo-patterns).
2. Confirm authoring format (`markdown` | `dita`).
3. List the questions an answer engine would ask for this page (from user, search console, or support).
4. For each question, draft an **answer-first** block: direct answer → conditions → link to how-to/reference.
5. Add entity clarity: product name, aliases once, version/scope.
6. Add extractable structure: FAQ, definitions, tables — not only narrative.
7. Apply `references/write-gates.md`; run `docs-humanizer`; verify claims.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.

## Best-case path

Questions → answer-first blocks → entity pass → humanizer → accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| No real FAQ data | Derive questions from the job the page supports; mark assumptions |
| Conflicting answers in corpus | Encode conflict; do not pick a fake winner |
| Marketing wants hype in the answer lead | Refuse; mechanism-first answer only |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Invented “statistics” for AI | False citations | Ledger only |
| Answer buried in paragraph 8 | No quotes | Answer-first block |
| Keyword stuffing | Trust loss | Natural Q→A |

## Output contract

Page or section set with question-shaped structure, answer-first passages, and ledger-backed claims (Markdown or DITA).

## Done checklist

- [ ] Authoring format set
- [ ] Questions listed
- [ ] Answer-first blocks present
- [ ] Entities named in-passage
- [ ] Humanizer + accuracy
