---
name: sdk-guide-writer
description: >-
  Writes SDK and integration path guides in Markdown/MDX or DITA. Use for quickstarts,
  install/auth/init flows, hook guides, or how to integrate a client library. Why: API ref
  alone does not teach the path.
metadata:
  version: 0.2.0
---

# SDK guide writer

## Why this skill exists

Integrators need a path: auth → client setup → critical calls → errors → next steps. API reference is lookup. This skill teaches the integration job with copy-pasteable examples tied to the SDK you actually ship — in Markdown or DITA.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| SDK quickstart, hook guide, client guide | Integration path | Pure endpoint catalog | `api-reference-writer` |
| "How do I integrate X?" | Job-shaped | End-user product UI only | `product-docs-writer` |
| Real SDK symbols available | Truth | Only REST examples with no client | Prefer API how-to + ref |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `fact-ledger`, OpenAPI/SDK source | Truth |
| Sister | `api-reference-writer` | Field-level lookup |
| Sister | `tutorial-writer` | If truly first-lesson pedagogy |
| After | `docs-humanizer`, `accuracy-verifier` | Required |
| DITA deepen | `dita-topic-writer` / `dita-map-builder` | task + concept set |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | SDK / integration guide |
| `dita` | `task` + optional `concept` topics |


## How to think

Organize by **when the developer uses** each surface (init, start session, handle event, tear down). Prerequisites must be honest (keys, env, versions). Examples use real method/class names from source. Never invent response bodies. Link API ref for field dictionaries instead of pasting the whole schema.

## Procedure

1. Open craft refs: `references/tech-writing-craft.md` + `references/sdk-examples.md` (fictional examples; replace with ledger symbols). Optional: `search.py` `--domain style` / `prose`.
2. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
3. Name SDK, language/platform, and success outcome.
4. Draft: When to use this guide → Prerequisites → Install → Auth → Core flow steps → Error handling → Link API ref / next how-tos.
5. Match every example call to real SDK symbols from repo or published package docs.
6. Apply shared write gates; humanize; accuracy-check symbols and env vars.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


## Best-case path

SDK source + ledger → when-to-use structure → real examples → humanizer → accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| Multiple platforms | One page per platform or tabs with a parity note |
| Beta SDK | Banner; do not promise GA |
| Hook vs class APIs | Separate guides if jobs differ |
| Headless vs UI SDK | Separate paths; do not mash |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| Pseudocode APIs | Copy-paste fail | Cite real symbols |
| Ref dump in guide | Unreadable | Link reference out |
| Fake JSON responses | Integrator bugs | Capture or TODO |

## Output contract

Integration guide as Markdown/MDX **or** DITA topic set, with working examples and API ref links.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] When-to-use clear
- [ ] Examples use real symbols
- [ ] Errors covered or linked
- [ ] Humanizer run
