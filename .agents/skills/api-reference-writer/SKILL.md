---
name: api-reference-writer
description: >-
  Writes contract-faithful HTTP API reference from OpenAPI/code in Markdown/MDX or DITA.
  Use for endpoints, request/response fields, status codes. Why: narrative how-tos are not
  lookup contracts.
metadata:
  version: 0.2.0
---

# API reference writer

## Why this skill exists

API reference is a contract, not a blog post. This skill documents auth, endpoints, requests, responses, and errors exactly as shipped — in Markdown/MDX or DITA reference — without inventing fields or soft-pedaling breaking changes.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| HTTP/API contract docs from OpenAPI or code | Contract fit | SDK integration narrative | `sdk-guide-writer` |
| Endpoint, schema, or error catalog | Lookup | First-success tutorial | `tutorial-writer` |
| OpenAPI/code available | Truth | Only a PRD pitch | Research / mark proposed |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | `source-analyzer` (`code`), `fact-ledger` | Contract truth |
| Sister | `sdk-guide-writer` | Path vs lookup |
| Sister | `reference-writer` | Non-HTTP reference |
| After | `docs-humanizer`, `accuracy-verifier` | Required |
| DITA deepen | `dita-topic-writer` / specialization | Typed reference topics |

## Authoring formats

Supports **Markdown and DITA**. Detect or ask (`markdown` | `dita`). Full rules: `references/authoring-formats.md`.

| Format | Ship |
| --- | --- |
| `markdown` | API reference page(s) |
| `dita` | `reference` or API specialization topics |


## How to think

OpenAPI/code wins over PRD. Document auth once and link it. Keep examples copy-pasteable and minimal. Error tables need real codes. Mark `proposed` when the source is an open PR. Do not narrate product vision here.

## Procedure

1. Open craft refs: `references/tech-writing-craft.md` + `references/api-reference-examples.md`.
2. Confirm authoring format (`markdown` | `dita`); ask once if unknown.
3. Load OpenAPI/code + ledger; note GA vs proposed.
4. Draft shape per endpoint/resource: Auth (link) → Method/path → Request (headers, params, body) → Response → Errors → Example.
5. Align names, types, requiredness, and defaults to the contract source.
6. Apply shared write gates; run `docs-humanizer` lightly.
7. Run `accuracy-verifier` on fields and status codes.

## Shared write gates

Apply `references/write-gates.md` before done. Always end with `docs-humanizer`.


## Best-case path

OpenAPI → endpoint pages → examples from real schema → humanizer → accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| PRD vs OpenAPI conflict | OpenAPI/code wins; escalate |
| Error codes unknown | `[TODO]` or omit; never invent |
| Multiple languages | One complete example; link SDKs |
| Generated ref site | Write only non-generated wrappers/overviews |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization | Authoring formats first |
| Invented fields/codes | Broken clients | Contract source only |
| SDK tutorial inside API ref | Unusable lookup | Link `sdk-guide-writer` |
| GA tone on proposed PR | False ship signal | Mark `proposed` |

## Output contract

API reference page(s) or DITA reference topics faithful to OpenAPI/code.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)
- [ ] Contract source cited
- [ ] Request/response/errors complete or TODO
- [ ] Humanizer run
- [ ] Accuracy checked
