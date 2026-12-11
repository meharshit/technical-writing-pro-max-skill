---
name: technical-writing-pro-max
description: >-
  Routes technical writing work: light path for small jobs (README, one endpoint, typo)
  or full pipeline for PRDs, new surfaces, and corpus work. Use when the docs job spans
  stages, the page type or format is unclear, or the user asks which TWPM skill to run.
  Prefer before drafting from a raw PRD. For corrections, route to docs-self-learn.
metadata:
  version: 0.3.0
---

# Technical Writing Pro Max

## Why this skill exists

Agents jump to drafting. Technical writers do not. They pick the reader, the job, the source of truth, and the domain rules first. This skill is the router: it picks a **light** or **full** path, then hands work to the sister skill that owns that job. It must not force the full ceremony on a README tweak.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| User pastes a PRD or eng doc and says "write the docs" | Stage and domain are unknown | User already named a single skill ("run clarifying-questions") | Load that skill directly |
| Multi-step pipeline (research → draft → review) | Needs ordered handoffs | Pure non-docs coding task | Wrong pack |
| Audience or domain is mixed (API + clinician + admin) | Wrong domain produces unsafe or useless pages | One-line typo / obvious copy fix | Point edit or `prose-editor` only |

## Light path vs full path (pick first)

**Default to light** when the job is small and facts are already in the prompt, diff, or OpenAPI snippet. **Escalate to full** when inventing would be easy or the blast radius is large.

| Path | Use for | Run | Skip unless asked |
| --- | --- | --- | --- |
| **Light** | README / changelog blurb; one endpoint or flag; typo or voice pass on one page; "update this section" | One writer (`readme-and-release-writer`, `api-reference-writer`, `prose-editor`, …) → short `docs-humanizer` | `docs-planner`, full clarifying loop, `docs-quality-scorer`, corpus `docs-auditor` |
| **Full** | New product/surface from PRD; many pages; medical/clinical claims; migration / breaking IA; messy corpus | Research → ledger → plan → writer → humanizer → accuracy → lint → review → score | Nothing load-bearing |

Hard rule on both paths: **do not invent** product or clinical behavior. If a blocking fact is missing on the light path, ask one question or mark `[TODO]` — do not silently expand into the full pipeline unless the user wants that.

Named skill in the prompt → load that skill (light by default). Medical domain → at least `medical-docs-writer` gates even on a small page.

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before anything | — | You are the entry router |
| Light path | Direct writer + `docs-humanizer` | Small jobs |
| After domain known (full) | `sdk-guide-writer`, `product-docs-writer`, `ui-ux-docs-writer`, `medical-docs-writer`, Diátaxis writers, `troubleshooting-writer`, `migration-guide-writer`, `dita-topic-writer`, `dita-map-builder`, `dita-reuse-keys` | Domain and serialization rules bind the draft |
| After gaps found (full) | `source-analyzer` (PRD and/or PR/code) → `clarifying-questions` | Brief and questions before ledger |
| After facts locked (full) | `docs-planner` then a writer | IA before pages |
| After any draft | `docs-humanizer` | Anti-slop; keep it short on light path |
| After corrections / repeated mistakes | `docs-self-learn` | Encode feedback into skills + ledger |
| Discovery / agents | `aeo-writer`, `geo-writer`, `agents-docs-writer` | AI answers, generative engines, coding agents |
| Instead of this | A named satellite | When the user already knows the stage |

## Authoring formats

Tag `format: markdown | dita | unknown` when known. Full rules: `references/authoring-formats.md`.


## How to think

Order of judgment:

1. **Light or full?** (table above)
2. Who gets hurt if the page is wrong?
3. What single job must succeed?
4. What source wins (code/OpenAPI/UI > GA behavior > PRD > chat)?
5. What must not be invented yet?
6. Which domain rules apply?
7. Which stage skill owns the next artifact?
8. Is the user correcting the system (voice, process, routing)? → `docs-self-learn`

## Procedure

1. Restate the user goal in one sentence (job + reader).
2. If the message is feedback on agent mistakes, skill quality, or "self-learn / update skills" → hand off to `docs-self-learn` immediately.
3. Choose **light** or **full** path; say which in the route card.
4. Pick **authoring format** (`markdown` | `dita`); ask once if unknown.
5. Pick **domain** (table below). If mixed, split pages or name the primary reader.
6. **Light:** name the one writer (or `prose-editor`) and stop routing theater — go draft with that skill’s gates + humanizer.
7. **Full:** If a PRD/eng doc arrived with no ledger, do **not** draft: send to `source-analyzer`. Then clarifying → ledger → planner → writer → ship gates.
8. Name the next skill and why in one line to the user.
9. If searching rules helps, run:

```bash
python3 scripts/search.py "<query>" --domain <diataxis|style|prose|page_shapes|anti_slop|review|research_questions|doc_types|dita>
```


### Domain table

| Domain | Primary reader | Next skill to prefer | Why |
| --- | --- | --- | --- |
| Developer / platform | Partner or app engineer | Diátaxis writers + `sdk-guide-writer` when integrating | Needs concepts + tasks + accurate contracts |
| SDK / API | Integrator | `api-reference-writer`, `sdk-guide-writer` | Lookup and integration paths differ |
| Product | End user or admin | `product-docs-writer` | UI jobs, not API shapes |
| UI / UX / design system | Designer or front-end | `ui-ux-docs-writer` | Components, tokens, states |
| Medical / health tech | Clinician, clinical eng, compliance-aware reader | `medical-docs-writer` before any draft | Unsourced clinical claims are a hard fail |
| DITA / XML shop (format=dita) | DITA writers / CCMS teams | Same domain writers **plus** DITA typing; deepen with `dita-topic-writer`, `dita-map-builder`, `dita-reuse-keys` | Format is DITA; domain rules still apply |
| AEO / AI answers | Web + answer-engine readers | `aeo-writer` | Citeable answer-first passages |
| GEO / generative engines | Brand/entity grounding | `geo-writer` | Entities + clusters |
| Coding agents | Claude/Cursor/Codex/CI agents | `agents-docs-writer` | Deterministic, machine-clear docs |

### Source shape

| Source | First skill | Why |
| --- | --- | --- |
| PRD / eng doc | `source-analyzer` (`product`) | Intent ≠ shipped truth |
| Pull request / branch / diff | `source-analyzer` (`pr` + `code`) | Diff-first; mark `proposed` vs merged |
| OpenAPI / SDK / repo paths | `source-analyzer` (`code`) | Contracts before prose |
| Corrections / "update the skills" / repeated failures | `docs-self-learn` | Learning loop — encode durable rules |

## Best-case path

**Light:** Router → one writer → short humanizer → done.

**Full:**

1. Router picks **format** + domain + stage.  
2. `source-analyzer` (include PR/code when writing from code) → `clarifying-questions` → answers → `follow-up-interviewer` → `fact-ledger`.  
3. `docs-planner` → Diátaxis/domain writers (Markdown **or** DITA for the same job) + `dita-map-builder` / `dita-reuse-keys` when format is DITA.  
4. `docs-humanizer` (text nodes only for XML) → `accuracy-verifier` → `docs-reviewer` → `docs-quality-scorer`.

## Edge cases

| Case | What to do |
| --- | --- |
| README or one endpoint, facts in prompt | **Light path** — do not open planner/ledger/scorer |
| User demands draft despite blockers | Allow only with visible `[TODO]` per gap; refuse silent invention |
| PRD conflicts with OpenAPI | Route conflict into ledger; OpenAPI/code wins for shipped API behavior unless eng overrides in writing |
| "Make it sound like Stripe" but company guide exists | Company guide wins; Stripe/Google baseline fills gaps only |
| Medical + marketing PRD language | Medical gates win; strip efficacy claims without clinical source |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Full ceremony on a tiny job | Slow, bureaucratic, token-heavy | Light path table first |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Skip research on a full-path job | Confident wrong how-to | Block draft until analyzer or explicit TODO policy |
| Wrong domain | API ref for clinicians or clinical tone in API ref | Domain table before writer |
| No humanizer | AI tells in shipped prose | Still run a short humanizer on light path |
| Mega-page | Three jobs, no finish line | Escalate to full + `docs-planner` |

## Output contract

```markdown
# TWPM route
- Path: light | full
- Reader:
- Job:
- Domain: developer | sdk-api | product | ui-ux | medical | aeo | geo | agents | dita-shop
- Format: markdown | dita
- Stage:
- Next skill:
- Why this skill next:
- Blockers before draft: none | list…
```

## Done checklist

- [ ] Light vs full chosen with reason  
- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Reader and job stated  
- [ ] Domain chosen with reason  
- [ ] Next skill named with reason  
- [ ] Full path only: draft not started if blocking unknowns remain (unless user accepts TODOs)  
