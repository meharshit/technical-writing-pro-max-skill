# TEMP — paste everything below the line into Gemini

**Local note (delete this file after use):** This file is a one-shot prompt for Hashnode. Do not commit unless you want it in the repo. It is not part of the npm package (`package.json` `files` whitelist excludes it).

---

## PROMPT FOR GEMINI (copy from here)

You are an experienced technical writer and docs-systems architect writing a **Hashnode blog post**.

### Your job
Write a complete, publication-ready Hashnode article titled something close to:

**“Agent skills are the foundation of AI documentation systems (and how we built one)”**

Tone: practical, confident, human — not hype, not AI-slop, not “unlock the power.” Write like a senior docs engineer explaining to other docs/devrel/eng people why **skills** matter more than one-off prompts when you use AI to write documentation.

### Hard rules (do not violate)
1. **Use ONLY the facts in this prompt.** Do not invent product features, metrics, company logos, testimonials, download counts, or “used by X companies.”
2. Do not invent skill names. The pack has exactly **34** skills listed below.
3. Do not invent install commands. Use the install section as given.
4. Do not claim every skill always emits DITA XML. Truth: **every skill supports Markdown/MDX and DITA**; format is detected or asked (`markdown` | `dita`). DITA deepen skills run when format is `dita`.
5. For the **catalog of all 34 skills**, keep blurbs brief (1 short sentence each, grouped by category). Do **not** paste full skill procedures for every writer.
6. For the **Mermaid pipeline**, do the opposite: walk the diagram **in detail** using the long “Walk the Mermaid” section below. Readers must understand what happens *before* planning, how drafting fans out by requirement, the DITA format gate after draft, then humanizer → accuracy → lint → review → quality scorer → self-learn. Spend real paragraphs on `docs-humanizer`, `accuracy-verifier`, `docs-quality-scorer`, and especially `docs-self-learn`.
7. Include the **Mermaid diagram** below in a fenced `mermaid` block so Hashnode can render it (or note that readers can view it on GitHub if Hashnode Mermaid is limited).
8. Include clear **Install** and **Try it** sections with real links.
9. End with a short CTA: star/clone the repo, try `npx`, open an issue/PR.
10. Target length: roughly **2,200–3,000 words** (the pipeline walk needs room). Structure with Hashnode-friendly H2/H3 headings.
11. Author framing: first person plural or first person is fine (“we built…”) as the builder of this open-source pack. Author / publisher: **Harshit Satyaseel** (`meharshit` on GitHub). Package maintainer npm user: `harshit_satyaseel`.

---

### Thesis you must argue (with the evidence below)
- Writing docs with AI fails when you only chat: agents invent behavior, mix how-to with concept, skip research, and ship AI-sounding prose.
- **Agent Skills** (portable `SKILL.md` workflows) are the **foundation** of a reliable AI documentation system — reusable jobs with gates, sister skills, and failure modes.
- We built and published an open pack that turns that idea into a working pipeline: research → plan → write → ship gates → optional learn loop.
- It works across **developer docs, product docs, API/SDK docs, design-system docs, medical/health-tech claim-gated docs, AEO/GEO/agent-facing docs, and DITA/XML shops** — same pack, format switch.

---

### Evidence — real project (do not invent beyond this)

**Name:** Technical Writing Pro Max (TWPM)  
**GitHub:** https://github.com/meharshit/technical-writing-pro-max-skill  
**npm package:** `technical-writing-pro-max-cli` **@0.1.0** (public MIT)  
**npm page:** https://www.npmjs.com/package/technical-writing-pro-max-cli  
**CLI binary:** `twpm`  
**Skill count:** 34  
**Spec:** Compatible with the Agent Skills idea (`SKILL.md` folders); works with Claude Code, Cursor, OpenAI Codex, Antigravity, VS Code / GitHub Copilot, Windsurf, OpenCode, Continue, Gemini CLI, and similar agents that load project skills. Spec reference readers can cite: https://agentskills.io/specification  
**License:** MIT  

**What a skill is (definition for the blog):**  
A skill is a folder with a `SKILL.md` that gives an AI agent a specialized workflow for one job: when to use it, sister skills, authoring format (Markdown or DITA), procedure/phases, failure modes, and a done checklist. Installing the pack copies those folders into the agent’s skills directory for the project.

**Non-negotiable rules baked into the pack (call these out — they are why skills beat naked prompts):**
1. Do not invent product or clinical behavior.
2. If something important is unknown, ask — do not draft over the hole.
3. Behavior that exists only in an open PR is **proposed**, not generally available.
4. Every skill works with **Markdown and DITA**; detect or ask once.
5. Every draft finishes with `docs-humanizer` (for DITA: change text nodes only — do not break XML tags).

**Sister-skill model (explain briefly):**  
Each skill lists **Before** / **After** / **Instead** relationships so the agent does not skip research or ship sloppy prose.

**Do NOT claim:** production usage metrics, enterprise customers, benchmarks, or that npm publish is “used by thousands.”

---

### Mermaid diagram (paste into the blog as-is inside a ```mermaid fence)

```mermaid
flowchart TB
  ask(["You ask for docs help"]) --> router["technical-writing-pro-max"]
  router --> fmt["Set format: markdown or dita"]

  fmt --> sa["source-analyzer"]
  sa --> cq["clarifying-questions"]
  cq --> fui["follow-up-interviewer"]
  fui --> fl["fact-ledger"]

  fl --> sgb["style-guide-builder"]
  fl --> tk["terminology-keeper"]
  sgb --> dp["docs-planner"]
  tk --> dp
  dp -.-> auditor["docs-auditor"]

  dp --> pick["Pick one writer path"]

  pick --> howto["how-to-writer"]
  pick --> concept["concept-writer"]
  pick --> tutorial["tutorial-writer"]
  pick --> refw["reference-writer"]
  pick --> api["api-reference-writer"]
  pick --> readme["readme-and-release-writer"]
  pick --> trouble["troubleshooting-writer"]
  pick --> migrate["migration-guide-writer"]
  pick --> sdk["sdk-guide-writer"]
  pick --> product["product-docs-writer"]
  pick --> uiux["ui-ux-docs-writer"]
  pick --> medical["medical-docs-writer"]
  pick --> aeo["aeo-writer"]
  pick --> geo["geo-writer"]
  pick --> agents["agents-docs-writer"]
  pick --> prose["prose-editor"]

  howto --> draft["Draft ready"]
  concept --> draft
  tutorial --> draft
  refw --> draft
  api --> draft
  readme --> draft
  trouble --> draft
  migrate --> draft
  sdk --> draft
  product --> draft
  uiux --> draft
  medical --> draft
  aeo --> draft
  geo --> draft
  agents --> draft
  prose --> draft

  draft --> ditaGate{"format is dita?"}
  ditaGate -->|yes| dtw["dita-topic-writer"]
  dtw --> dmb["dita-map-builder"]
  dmb --> drk["dita-reuse-keys"]
  drk --> hum["docs-humanizer"]
  ditaGate -->|no| hum

  hum --> acc["accuracy-verifier"]
  acc --> lint["docs-lint-check"]
  lint --> rev["docs-reviewer"]
  rev --> scorer["docs-quality-scorer"]
  scorer -->|pass| ship(["Ship"])
  scorer -->|fail| pick

  ship -.-> learn["docs-self-learn"]
  learn -.-> pick
```

---

### WALK THE MERMAID IN DETAIL (required blog section — use these facts; do not invent)

This is the heart of the article. After you paste the Mermaid, walk the reader through **every major node group** in order. Emphasize that agents usually jump to drafting — this pack forbids that.

#### A. Before planning — a lot happens first

**1. You ask → `technical-writing-pro-max` (router)**  
Agents jump to drafting. Technical writers do not. The router is the entry skill: it restates the user goal (job + reader), checks whether the message is actually feedback that should go to `docs-self-learn`, then picks:
- **Authoring format** early (`markdown` | `dita`) — ask once if unknown  
- **Domain** (developer/platform, SDK/API, product, UI/UX, medical/health-tech, DITA shop, AEO, GEO, agents-docs)  
- **Stage** (research vs plan vs write vs review)  
If a PRD/eng doc arrives with no fact ledger, the router must **not** draft — it sends work to research.

**2. Set format: markdown or dita**  
Format is a first-class decision for the whole run. Same reader job can ship as Markdown/MDX **or** typed DITA. Skills do not all emit `.dita` every time; they must all *know* both.

**3. `source-analyzer`**  
Builds a docs brief from ranked sources. Reliability order (high → low): shipped/merged code, OpenAPI, schemas, live UI → **PR diff under review** (label as `proposed` until merged) → GA release notes → eng design → PRD intent → chat/meeting memory. Never treat PR-only behavior as GA. Never rewrite the PRD as docs prose in this skill. Output is an analysis brief, not a customer-facing page.

**4. `clarifying-questions`**  
Turns the brief into ranked, answer-shaped questions that unblock docs — the questions eng/product can answer without essays. Blocking unknowns must surface before drafting.

**5. `follow-up-interviewer`**  
Narrows mushy answers without re-asking settled facts. Closes the loop so the ledger is usable.

**6. `fact-ledger`**  
Atomic claim → source → status table writers may trust. Statuses include confirmed / assumed / conflict / todo. One row per atom. Writers should not invent; they consume confirmed rows. Hypothetical teaching examples must not be marked confirmed. This is the allow-list of what prose may state.

**Why this block matters for the blog thesis:** most “AI docs” failures happen because nothing like this exists — the model drafts from a vague prompt and invents the rest.

#### B. Planning — standards + page list (still not drafting)

**7. `style-guide-builder` and `terminology-keeper` (in parallel from the ledger)**  
- Style guide builder: interviews the company, then writes a project style guide when none exists (otherwise company guide wins).  
- Terminology keeper: preferred terms, banned synonyms, product casing — so writers and linters share one word list.

**8. `docs-planner`**  
Turns the ledger into a page list: Diátaxis modes and/or DITA topic types, build order, what not to mix on one page. Planning answers “what pages exist?” — not “write all of them now.”

**9. Optional dotted path: `docs-auditor`**  
When the existing corpus is messy: keep / merge / delete backlog. Not every request. Side path from the planner.

#### C. After planning — draft based on different requirements (the fan-out)

**10. `Pick one writer path`**  
Critical teaching point: the planner (and router) choose **one** skill for the job — not every writer at once. The Mermaid fan-out is a **menu of specialized jobs**, not a parallel “run all” pipeline.

Explain that the agent drafts differently depending on the requirement, for example:
- Need a task someone can finish → `how-to-writer`  
- Need a mental model / why → `concept-writer`  
- Need a first success lesson → `tutorial-writer`  
- Need dry lookup → `reference-writer`  
- HTTP/OpenAPI contract pages → `api-reference-writer`  
- README or release notes → `readme-and-release-writer`  
- Reader is already failing → `troubleshooting-writer`  
- Breaking change / upgrade → `migration-guide-writer`  
- SDK integration path → `sdk-guide-writer`  
- End-user / admin product UI jobs → `product-docs-writer`  
- Design system / components → `ui-ux-docs-writer`  
- Health-tech with clinical claim gates → `medical-docs-writer`  
- Citeable answer-engine passages → `aeo-writer`  
- Entity/topic-cluster generative-engine grounding → `geo-writer`  
- Docs coding agents can execute without guessing → `agents-docs-writer`  
- Tighten an **existing** page → `prose-editor`  

All of those converge on **Draft ready**.

#### D. After the draft is ready — format gate for DITA

**11. Decision node: `format is dita?`**  
This is intentional in the diagram: after a draft exists, the pipeline asks whether the shop needs DITA deepen.
- **If yes:** run the DITA trio in order:
  - `dita-topic-writer` — typed XML topics (concept / task / reference / troubleshooting), valid structure, skeletons, schema-aware authoring  
  - `dita-map-builder` — ditamap hierarchy and relationship tables  
  - `dita-reuse-keys` — keys, keyref, conref, conkeyref for reuse  
- **If no:** skip straight to humanizer (Markdown/MDX path).  
Remind readers: Markdown writers can still draft the same *job*; DITA skills deepen XML when format is `dita`. Humanizer on DITA edits **text nodes only** — never break tags.

#### E. Ship gates — humanizer, accuracy, lint, review, scorer

Walk these in order. Fail on `docs-quality-scorer` returns to **Pick one writer path** (re-draft / fix), not “ship anyway.”

**12. `docs-humanizer` (mandatory after drafts — explain what we built)**  
Readers discount docs that sound generated. This skill is **not optional polish**; writers must end here.
- Scans **prose only** (skips code fences, frontmatter, API identifiers).  
- Flags known AI tells and rewrites from **mechanisms and facts** — not synonym-swapping into new tells.  
- Catalog of tells to kill on sight includes: “not X but Y,” “no X, no Y, no Z” piles, trailing “ensuring/highlighting,” unlock/delve/crucial/landscape/leverage/utilize, “serves as / boasts,” forced threes for rhythm, em dash drama, chatbot residue, metaphor nouns (flywheel, substrate…), generic conclusions.  
- Company style guide can allow a phrase the catalog bans.  
- DITA: rewrite text nodes only; do not rename elements/attributes; leave `codeph` / `codeblock` alone like code fences.  
- Output: revised prose + short tell report; then hand to accuracy so meaning was not altered.  
- Supporting pattern search exists via `anti_slop` domain in the pack’s search script.

**13. `accuracy-verifier` (explain what we built)**  
Editorial polish does not prove truth. Fluent prose can still be false.
- Inventories **consequential claims**: behavior, limits, field names, requiredness, defaults, UI labels, step outcomes, error codes, permissions, clinical statements.  
- Maps each claim to ledger row, OpenAPI path, code symbol, UI label, or SME answer.  
- Statuses: `verified` | `unverified` | `conflict` | `proposed` (open PR only — not GA).  
- Source priority unless eng overrides in writing: shipped code / OpenAPI / live UI → GA behavior → fact ledger → PRD → chat.  
- Severity: Blocking (ship-stop) vs remainder.  
- Default is **report**; patch only if asked, with visible TODOs for unverified bits.  
- Medical claims without clinical owner → fail. Humanizer changing a number/name → re-verify as a new claim.  
- Output shape: accuracy report table + Ship | Fix then ship | Do not ship.

**14. `docs-lint-check` (brief but real)**  
Mechanical structure checks: heading hierarchy, list parallelism, link text (“click here”), terminology vs word list, leftover TODO/TBD/FIXME, Diátaxis mode mix, and DITA-specific hints (e.g. missing `shortdesc`, empty `cmd`, hardcoded product names when keys exist). Does not rewrite unless asked. Findings need location + severity + fix hint.

**15. `docs-reviewer` (brief but real)**  
Independent editorial/usability peer review as if you did not write the page: audience fit, mode purity, residual AI tells, concrete before/after fixes. Prefer minimal diffs; not a wholesale silent rewrite. Feeds the scorer.

**16. `docs-quality-scorer` (explain what we built — the hard ship gate)**  
Teams need a falsifiable gate — vibes are not a gate.
- Scores fixed layers: **Accuracy**, **Editorial**, **Audience**, **Completeness**, **Human voice**.  
- Each layer: Pass / Fail / N/A with notes (quote Critical lines).  
- **Critical** = must fix before ship (examples: false API claim, unsourced clinical claim, AI-slop still present after humanizer was claimed, GA tone on `proposed` PR facts).  
- **Major** = should fix soon (mode mix, missing verify step). **Minor** = polish.  
- **Overall Pass** only when every layer is Pass or justified N/A — and **zero Criticals**. Soft averaging layers into a false Pass is a failure mode.  
- Missing sister evidence (no accuracy report, never ran humanizer) → Fail that layer or run the sister skill.  
- On Fail: name top three fixes in priority order; loop back to the writer path.  
- Output: Overall Pass|Fail + layer table + ordered fixes.

**17. Ship**  
Only after Pass. That is the solid arrow end state.

#### F. Self-learn — the compounding loop (stress this hard)

**18. Dotted path: Ship (or user correction) → `docs-self-learn` → back to writers**  
People cannot rewrite skill files by hand after every bad session. Without a learning loop, a docs-with-AI system never compounds — the next chat invents the same voice, skips the same research gate, or ships the same wrong format.

What `docs-self-learn` does (use these facts):
- Converts user corrections, rejected drafts, prompt patterns, and failed quality gates into (1) a durable entry in **`.agents/twpm-learnings.md`** and (2) **minimal patches** to the right `SKILL.md` / `references/` / `_shared` files.  
- Triggers: explicit “self-learn / update skills / stop repeating X,” or implicit signals (user rewrites your lead as the better pattern, “sounds like AI,” scorer Critical with a recurring cause, new standing constraint like “we’re a DITA shop”).  
- Classifies feedback: encode vs ledger-only vs page-only vs ask once. One wrong product fact → fix the page/`fact-ledger`, not a skill rule. Durable process/voice/routing mistakes → encode.  
- **Action card first** — no silent mass rewrite of all skills. Apply only on approval (or session auto-apply mode if the user enabled it).  
- Progressive disclosure: long rules go in `references/` or `_shared`; `SKILL.md` gets a one-line pointer.  
- Requires a **counterexample test** (“When user says X, agent must not Y”) and optional re-run of the failing skill on a tiny sample.  
- In the TWPM repo after patches: `node cli/twpm.js sync`. In consumer projects: patch installed skill paths under the agent folder (e.g. `.cursor/skills/`) plus the ledger.  
- Apology-without-patch is an explicit failure mode of this skill.

**Blog must say clearly:** self-improvement from feedback is part of the architecture, not a nice-to-have. Skills are the foundation; **self-learn is how the foundation gets better without rebuilding it from scratch every week.**

---

### Design qualities you may honestly claim (from how the pack was built — do not exaggerate)
- Progressive disclosure: shared rules in `skills/_shared/` → per-skill `references/` (`authoring-formats.md`, `write-gates.md`).  
- Fact ledger before drafting.  
- Diátaxis + domain + discovery writers.  
- Dual Markdown + DITA without forcing `.dita` on Markdown shops.  
- Mandatory humanizer; accuracy + lint + review + quality score ship pipeline.  
- Self-learn loop with approval + learning ledger.  
- Multi-agent install via one CLI.

---

### All 34 skills — brief blurbs only (group in the blog by category; after the detailed pipeline walk)

#### Router
- `technical-writing-pro-max` — Routes docs work by reader, domain, and stage before drafting.

#### Research and clarify
- `source-analyzer` — Briefs from PRDs, eng docs, PR diffs, and code/OpenAPI.
- `clarifying-questions` — Ranked, answer-shaped questions that unblock docs.
- `follow-up-interviewer` — Narrows mushy answers without re-asking settled facts.
- `fact-ledger` — Atomic claim → source → status table writers may trust.

#### Plan and standards
- `docs-planner` — Page list, Diátaxis/DITA types, build order.
- `style-guide-builder` — Interviews the company, then writes a project style guide.
- `terminology-keeper` — Preferred terms, banned synonyms, product casing.
- `docs-auditor` — Corpus keep / merge / delete backlog (optional side path).

#### Diátaxis / core writing (Markdown or DITA)
- `how-to-writer` — Task-first how-to (or DITA `task`).
- `concept-writer` — Explanation / why (or DITA `concept`).
- `tutorial-writer` — Learn-by-doing tutorial (or DITA topic set).
- `reference-writer` — Dry lookup reference (or DITA `reference`).
- `api-reference-writer` — Contract-faithful API reference.
- `readme-and-release-writer` — Evidence-based README or release notes.
- `troubleshooting-writer` — Symptom → cause → fix → verify.
- `migration-guide-writer` — Breaking-change and version migration guides.

#### Domain writing (Markdown or DITA)
- `sdk-guide-writer` — SDK / integration path guides.
- `product-docs-writer` — End-user and admin product docs.
- `ui-ux-docs-writer` — Design-system and component docs.
- `medical-docs-writer` — Health-tech docs with clinical-claim gates.

#### DITA / XML deepen
- `dita-topic-writer` — DITA XML concept / task / reference / troubleshooting topics.
- `dita-map-builder` — Ditamap hierarchy and relationship tables.
- `dita-reuse-keys` — Keys, keyref, conref, conkeyref.

#### Humanize, check, review
- `docs-humanizer` — Removes AI writing tells; required after drafts.
- `prose-editor` — Tightens existing pages, then humanizes.
- `accuracy-verifier` — Claims vs ledger / OpenAPI / code.
- `docs-lint-check` — Headings, links, terms, TODOs.
- `docs-reviewer` — Independent editorial review.
- `docs-quality-scorer` — Pass/fail ship gate.

#### Learning loop
- `docs-self-learn` — Feedback → learning ledger + proposed skill patches (approval before skill edits). Ledger path concept: `.agents/twpm-learnings.md`.

#### Discovery and agents
- `aeo-writer` — Answer Engine Optimization — citeable AI-answer passages.
- `geo-writer` — Generative Engine Optimization — entities and topic clusters.
- `agents-docs-writer` — Agent-friendly docs coding agents can execute without guessing.

---

### Install (use these exact commands in the blog)

Package: `technical-writing-pro-max-cli` · binary: `twpm`  
After install: **restart the agent** or open a new chat.

**Option 1 — Cursor**
```bash
npx technical-writing-pro-max-cli init --ai cursor
```
Installs into: `.cursor/skills/`

**Option 2 — Claude Code**
```bash
npx technical-writing-pro-max-cli init --ai claude
```
Project: `.claude/skills/`  
User-wide: add `--global`

**Option 3 — OpenAI Codex**
```bash
npx technical-writing-pro-max-cli init --ai codex
```
→ `.agents/skills/`

**Option 4 — Antigravity**
```bash
npx technical-writing-pro-max-cli init --ai antigravity
```

**Option 5 — VS Code / GitHub Copilot**
```bash
npx technical-writing-pro-max-cli init --ai vscode
# or
npx technical-writing-pro-max-cli init --ai copilot
```
→ `.github/skills/`

**Option 6 — Windsurf / OpenCode / Continue / Gemini CLI**
```bash
npx technical-writing-pro-max-cli init --ai windsurf
npx technical-writing-pro-max-cli init --ai opencode
npx technical-writing-pro-max-cli init --ai continue
npx technical-writing-pro-max-cli init --ai gemini
```

**Option 7 — Every supported agent in the project**
```bash
npx technical-writing-pro-max-cli init --ai all
```

**Option 8 — Clone (no npm required for the skills themselves)**
```bash
git clone https://github.com/meharshit/technical-writing-pro-max-skill.git
cd technical-writing-pro-max-skill
node cli/twpm.js init --ai cursor
```

**Optional global CLI**
```bash
npm install -g technical-writing-pro-max-cli
twpm init --ai cursor
twpm list
```

List platforms:
```bash
npx technical-writing-pro-max-cli platforms
```

---

### Example usage lines (you may include a short “how it feels” section)

```text
Read this PRD and tell me what I must ask eng before drafting.
→ source-analyzer + clarifying-questions

Write docs from this pull request diff.
→ source-analyzer → fact-ledger → docs-planner → writer

Draft a how-to for creating a session.
→ how-to-writer → docs-humanizer

Author a DITA task topic for installing the CLI.
→ dita-topic-writer → docs-humanizer (text nodes only)

This page sounds like AI. Clean it up.
→ docs-humanizer

You keep writing staccato AI slop / update the skills from this feedback.
→ docs-self-learn
```

---

### Suggested article outline (follow closely; improve headings for Hashnode SEO if needed)

1. **Hook** — AI can draft docs in seconds and still ship wrong, generic, or unusable pages. The missing layer is not “a better prompt.” It’s **skills**.
2. **What agent skills are** — `SKILL.md` as a portable job definition; why that beats a chat transcript.
3. **Why skills are the foundation of AI documentation systems** — repeatability, gates, mode purity, format awareness, anti-hallucination discipline, and a self-improvement loop.
4. **What we built** — Technical Writing Pro Max: 34 skills, one pipeline, Markdown + DITA, MIT, GitHub + npm.
5. **How everything fits together (LONG SECTION)**  
   - Paste the Mermaid  
   - Walk **A–F** from “Walk the Mermaid in detail” in order  
   - Especially expand: before-planning research, writer fan-out by requirement, DITA format gate, `docs-humanizer`, `accuracy-verifier`, `docs-quality-scorer`, `docs-self-learn`  
   - Sister Before/After/Instead in one short subsection
6. **Tour of the pack (brief)** — categories with one-liners only (after the deep pipeline walk).
7. **Who it’s for** — developer docs, product docs, API/SDK, design systems, health-tech (claim gates), DITA/CCMS, AEO/GEO/agent docs, teams writing docs *with* coding agents.
8. **Install and try** — Cursor + Claude examples + links; `init --ai all` and clone path.
9. **Closing** — skills are the foundation; self-learn is how they compound; prompts evaporate. Invite stars, issues, PRs.

### SEO / Hashnode extras
- Suggest 5–8 tags, e.g.: `technical-writing`, `documentation`, `ai-agents`, `docs-as-code`, `dita`, `developer-experience`, `claude-code`, `cursor`
- Suggest a meta description ≤160 characters using only true claims.
- Optional subtitle: “A practical look at Agent Skills for docs — with an open 34-skill pack you can install today.”

### Output format
Return:
1. **Title**
2. **Subtitle**
3. **Meta description**
4. **Tags**
5. **Full Markdown body** ready to paste into Hashnode (with Mermaid fence included)

Begin writing the article now.
