---
name: agents-docs-writer
description: >-
  Writes agent-friendly documentation for coding agents Claude Cursor Codex Copilot including
  unambiguous procedures machine-readable structure llms.txt style pages and tool-ready
  contracts. Use when the user asks for agent-friendly docs AI-readable documentation skills
  packaging MCP context or docs that coding agents will execute against. Why: human-scannable
  prose can still be ambiguous for agents and cause wrong tool calls.
---

# Agents-docs writer

## Why this skill exists

Coding agents treat docs as instructions. Vague prerequisites, implied clicks, “see above,” and mixed modes cause wrong API calls and invented steps. This skill drafts pages (and corpus helpers) that agents can follow: explicit inputs/outputs, stable headings, copy-pasteable commands, and clear failure signals — without inventing product behavior.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Docs will be consumed by coding agents / CI agents | Agent-friendly job | Pure marketing landing page | Wrong pack |
| Building llms.txt, agent indexes, skill-ready pages | Machine corpus | Only human FAQ for AI Overviews | `aeo-writer` |
| Ambiguous how-tos keep breaking agent runs | Clarity debt | Classic Diátaxis how-to for humans only | `how-to-writer` (may still share shape) |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `fact-ledger`, OpenAPI/code | Contracts |
| Sister | `how-to-writer`, `api-reference-writer`, `sdk-guide-writer` | Reuse jobs; raise agent constraints |
| Sister | `aeo-writer` / `geo-writer` | Answer/entity layers if also public web |
| After | `docs-humanizer`, `accuracy-verifier` | Required |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | Agent-ready MD/MDX (+ optional `llms.txt` snippets) |
| `dita` | Typed topics with explicit `cmd` / prereq; no implied UI |

## How to think

Agents need **determinism**: exact commands, exact paths, exact success checks. State environment, auth, and versions up front. Prefer numbered steps with observable results. Separate “human rationale” from “do this.” Never say “simply” or “obviously.” Patterns: `references/agents-patterns.md`.

## Procedure

1. Confirm authoring format (`markdown` | `dita`) and consumer (Cursor, Claude Code, CI, generic).
2. State **inputs** (tokens, IDs, versions) and **outputs** (files, API responses) in a short contract block.
3. Draft steps: one action per step; condition before command; verify after critical steps.
4. Add **Failure** section with real errors from ledger — no invented codes.
5. Optionally add an **Agent index** blurb for `llms.txt` / skill description (what + when).
6. Apply write gates; humanize; accuracy-check against OpenAPI/code.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.

## Best-case path

Contract block → deterministic steps → verify → failures → humanizer → accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| Interactive UI-only flow | Prefer API/CLI equivalent for agents; link UI how-to for humans |
| Secrets required | Name env vars; never paste real secrets |
| Multi-repo monorepo | Absolute paths from repo root |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Implied steps | Agent invents clicks | Explicit every action |
| Ambiguous “the file” | Wrong path | Exact path each time |
| Fake sample output | Broken automation | Captured or TODO |

## Output contract

Agent-ready page or index snippet with inputs/outputs, deterministic steps, and verify (Markdown or DITA).

## Done checklist

- [ ] Authoring format set
- [ ] Inputs/outputs stated
- [ ] Steps deterministic
- [ ] Verify + failures present
- [ ] Humanizer + accuracy
