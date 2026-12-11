# Authoring formats (shared)

Load this file when the skill’s short Authoring formats section is not enough.

**Every TWPM skill supports Markdown/MDX and DITA/XML.** Skipping format detection is a failure.

## True vs false

| True | False |
| --- | --- |
| Every skill knows both formats | Every skill always emits `.dita` |
| Writers draft the same reader job as Markdown **or** typed DITA | Markdown writers may refuse DITA |
| Research / plan / review / humanize run on both | Review is Markdown-only |
| Maps and keys stay with DITA specialist skills | Diátaxis writers invent ditamaps alone |

## Detect format

1. User says Markdown/MDX or DITA/XML / `.dita` / CCMS / DITA-OT  
2. Repo evidence: `.dita` / `.ditamap` / DITA-OT, or Mintlify/MDX/`docs.json`  
3. If unclear → ask once  

Record on every handoff: `format: markdown | dita`.

## Diátaxis ↔ DITA

| Reader job | Markdown / Diátaxis | DITA type |
| --- | --- | --- |
| How do I…? | how-to | `task` |
| What / why…? | concept | `concept` |
| Learn by doing | tutorial | Split `task` + `concept` |
| Lookup | reference / API reference | `reference` |
| Symptom → fix | troubleshooting | `troubleshooting` |
| Upgrade / break | migration | `task` + `reference` |
| Domain (product/SDK/medical/UI) | Domain writer + mode | Same typing + domain gates |

## By skill kind

**Writers:** `markdown` → page shape in the skill. `dita` → typed topic; use `dita-topic-writer` skeletons for hard typing; maps/keys via `dita-map-builder` / `dita-reuse-keys`.

**DITA specialists:** Primary XML. If the shop is Markdown-only, hand the same job to the Diátaxis/domain writer.

**Research / ledger:** Format-agnostic atoms; still tag `format` when known.

**Plan / terminology:** For DITA or dual shops, list Diátaxis mode **and** DITA type.

**Humanize / review / lint / score / audit:** Both formats. DITA = change text nodes only; never break XML.
