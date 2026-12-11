---
name: ui-ux-docs-writer
description: >-
  Writes design-system and component docs in Markdown/MDX or DITA. Use for components,
  tokens, states, accessibility, or design-system usage. Why: app how-tos are not
  component contracts.
metadata:
  version: 0.2.0
---

# UI/UX docs writer

## Why this skill exists

Design systems need do/don't, variants, states, content rules, and accessibility notes that match the real component API. This skill documents components and patterns so design and implementation stay aligned — in Markdown or DITA.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Component, token, or pattern docs | DS job | End-user task in the product UI | `product-docs-writer` |
| Usage guidelines for designers/devs | Shared contract | Marketing landing copy | Wrong pack |
| Storybook/Figma/code available | Truth | Spec is only a vibe sketch | Research; TODO gaps |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | Design spec / Storybook / Figma facts in ledger | Truth |
| Sister | `reference-writer` | Token tables |
| After | `docs-humanizer`, `accuracy-verifier` | Required |
| DITA deepen | `dita-topic-writer` / `dita-map-builder` | reference + task split |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | component/pattern page |
| `dita` | `reference` + optional `task` |


## How to think

Document purpose, when to use / not, anatomy, variants, interactive states, content guidelines, accessibility, and code that matches the implemented API. Figma can inspire; **code wins** for shipped props. Never invent WCAG conformance.

## Procedure

1. Open craft refs: `references/tech-writing-craft.md` + `references/ui-ux-examples.md`.
2. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
3. Name component/pattern and audience (designer, FE, both).
4. Draft shape: Purpose → When to use / not → Anatomy → Variants/states → Content → A11y → Code example → Related.
5. Confirm props/states against Storybook or source; mark drift vs Figma explicitly.
6. Apply shared write gates; humanize; accuracy-check prop names.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


## Best-case path

Spec + Storybook → structured component page → humanizer → prop accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| Experimental component | Status banner |
| Conflicting Figma vs code | Code wins for implemented props; note design drift |
| A11y unknown | `[TODO]` — do not invent WCAG claims |
| Token-only page | Prefer reference tables; keep narrative short |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| Pretty screenshots only | Unimplementable | Props/states required |
| Fake a11y claims | Legal/product risk | Source or TODO |
| Product how-to voice | Wrong reader | Keep DS contract focus |

## Output contract

Component/pattern docs with usage rules and real API samples (Markdown or DITA).

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] When/not when present
- [ ] States/variants documented
- [ ] Props match code or TODO
- [ ] Humanizer run
