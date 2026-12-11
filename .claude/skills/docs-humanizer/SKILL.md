---
name: docs-humanizer
description: >-
  Removes AI writing tells from documentation while preserving facts and code.
  Use after every draft or when text sounds like AI unlock the power not-X-but-Y delve.
  Why: AI tells make accurate docs feel untrustworthy. Mandatory after write skills.
---

# Docs humanizer

## Why this skill exists

Readers discount docs that sound generated. This skill strips known AI tells and rewrites from mechanisms and facts. It is mandatory after TWPM writers — not optional polish.

## When to use / when not to use

| Use when | Why | Do not use when | Why |
| --- | --- | --- | --- |
| Any new or revised customer-facing prose | Trust | Only code comments unchanged | Skip |
| User says "this sounds like AI" | Direct hit | Changing facts to sound nicer | Facts stay; only wording |

## Sister skills

| Relation | Skill | Why |
| --- | --- | --- |
| Before | Any writer | Produces draft |
| After | `accuracy-verifier` | Ensure rewrite did not alter claims |
| Sister | `prose-editor` | Broader structure; still ends in humanizer |
| Data | `anti_slop` search domain | Pattern catalog |

## Authoring formats

Runs on **Markdown and DITA**. DITA edits = text nodes only. Full rules: `references/authoring-formats.md`.


## How to think

Scan prose only (skip code fences, frontmatter, API identifiers). Strongest tells first. Rewrite from fact/mechanism — do not synonym-swap into new tells. Company style guide can allow a phrase this catalog bans.

## Procedure

1. Identify prose regions.
2. Flag tells (catalog below or `search.py "…" --domain anti_slop`).
3. Rewrite flagged spans from facts.
4. Re-scan once.
5. Report tells found → fixes → residuals.

### Catalog (fix on sight)

| Tell | Fix |
| --- | --- |
| Not X but Y / not just X | State Y with reason |
| No X, no Y, no Z pile | Say what happens |
| Trailing ensuring/highlighting | Cut or add real fact |
| Unlock / delve / crucial / landscape / leverage / utilize | Plain word + mechanism |
| Serves as / boasts | is / has |
| Forced threes for rhythm | Real count |
| Em dash drama | Period or comma |
| Chatbot residue | Delete |
| Metaphor nouns (flywheel, substrate…) | Concrete word |
| Generic conclusion | Specific fact or stop |

## Best-case path

Draft → tell list → rewrite → clean rescan → hand to accuracy.

## Edge cases

| Case | What to do |
| --- | --- |
| Formal legal sentence | Keep if specific; do not "fun" it |
| UI string must match product | Do not humanize away required label |
| Empty marketing paragraph | Delete or replace with mechanism |
| DITA/XML topic | Rewrite **text nodes only**; never rename elements/attributes or break well-formedness |
| `codeph` / `codeblock` content | Treat like code fences — do not "simplify" API names |

## Failure modes

| Failure | Symptom | Prevention |
| --- | --- | --- |
| Skip format detection | Wrong serialization or refuse DITA/MD | Authoring formats hard rule first |
| Synonym soup | Still AI-ish | Rewrite from facts |
| Altered meaning | Silent regression | Accuracy pass after |
| Skipping because "looks fine" | Slop ships | Mandatory for writers |

## Output contract

Revised prose + short tell report. See `references/anti-slop-examples.md`.

## Done checklist

- [ ] Authoring format set (`markdown` | `dita`)  
- [ ] Rescan clean or residuals listed  
- [ ] Code/frontmatter untouched  
- [ ] Meaning preserved
