---
name: geo-writer
description: >-
  Writes documentation optimized for Generative Engine Optimization: entities, topic
  clusters, and consistent claims. Use when generative engines need grounded entity
  wording across pages. Why: inconsistent entities confuse models.
metadata:
  version: 0.2.0
---

# GEO writer

## Why this skill exists

Generative engines build answers from entities, relationships, and consistent facts across the web corpus they trust. Docs that never define the product as an entity, mix names, or contradict themselves get skipped or hallucinated around. This skill drafts or restructures pages for **entity clarity, topical coverage, and consistent claims** — still ledger-backed.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Improve generative-engine grounding / brand entity pages | GEO job | Only “get quoted in one FAQ answer” | `aeo-writer` |
| Name drift, weak “what is X” page, missing comparisons | Entity gap | Coding-agent llms.txt packaging alone | `agents-docs-writer` |
| Building topical clusters around a capability | Authority | Inventing backlinks / fake reviews | Out of scope |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `fact-ledger`, `terminology-keeper` | Stable names + facts |
| Sister | `aeo-writer` | Extractable answers inside the entity pages |
| Sister | `concept-writer`, `competitors` patterns via concept/reference | Definitions and contrasts |
| After | `docs-humanizer`, `accuracy-verifier` | Required |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | Entity/definition/cluster pages with consistent naming |
| `dita` | `concept` + `reference` topics; keys for product names via `dita-reuse-keys` |

## How to think

One canonical name. Define the entity early. State relationships (“X is a capability of Y”, “X replaces Z”). Cover the topic with linked pages rather than one mega-essay. Keep facts identical across pages. Patterns: `references/geo-patterns.md`.

## Procedure

1. Open craft refs: `references/tech-writing-craft.md` + `references/geo-examples.md` (+ existing geo-patterns).
2. Confirm authoring format (`markdown` | `dita`).
3. Lock canonical product/capability names with `terminology-keeper` if needed.
4. Draft or fix the **entity page**: what it is, who it is for, what it is not, related entities.
5. Map a small **topic cluster** (definition → how-to → reference → limits/FAQ).
6. Align claims with ledger; remove contradictions across the cluster.
7. Optionally layer AEO answer-first blocks via `aeo-writer`.
8. Apply write gates; humanize; accuracy-check.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.

## Best-case path

Canonical names → entity page → cluster links → consistent claims → humanizer → accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| Two official names | Prefer one; document alias once |
| Competitor comparison | Facts only; no invented rival claims |
| Versioned product | Entity page states current GA version |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Synonym cycling | Engine confusion | terminology-keeper |
| Contradictory pages | Hallucination risk | Cluster claim audit |
| Empty “thought leadership” | No grounding | Ledger facts only |

## Output contract

Entity-clear page(s) and cluster links with consistent, sourced claims (Markdown or DITA).

## Done checklist

- [ ] Authoring format set
- [ ] Canonical name locked
- [ ] Entity definition present
- [ ] Cluster links listed
- [ ] Humanizer + accuracy
