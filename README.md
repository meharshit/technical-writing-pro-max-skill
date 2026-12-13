# Technical Writing Pro Max

[![Release](https://img.shields.io/badge/release-v0.1.5-blue)](./package.json)
[![Skills](https://img.shields.io/badge/skills-34-brightgreen)](./skills)
[![DITA](https://img.shields.io/badge/DITA%20%2F%20XML-ready-orange)](#skill-categories)
[![License](https://img.shields.io/badge/license-MIT-brightgreen)](./LICENSE)
[![npm](https://img.shields.io/badge/npm-technical--writing--pro--max--cli-cb3837?logo=npm&logoColor=white)](https://www.npmjs.com/package/technical-writing-pro-max-cli)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-SKILL.md-informational)](https://agentskills.io/specification)
[![skills.sh](https://skills.sh/b/meharshit/technical-writing-pro-max-skill)](https://skills.sh/meharshit/technical-writing-pro-max-skill)
[![GitHub stars](https://img.shields.io/github/stars/meharshit/technical-writing-pro-max-skill?style=social)](https://github.com/meharshit/technical-writing-pro-max-skill)

A collection of AI agent skills for technical writing and documentation (Diátaxis, DITA, API reference, how-to, README). Built for docs engineers, developer writers, and anyone who ships product, SDK, or API docs with coding agents. Works with Claude Code, Cursor, OpenAI Codex, Antigravity, VS Code / GitHub Copilot, Windsurf, OpenCode, and any agent that supports the [Agent Skills](https://agentskills.io/specification) spec.

**Quick install (skills.sh / open agent skills CLI):**

```bash
npx skills add meharshit/technical-writing-pro-max-skill
```

**Contributions welcome.** Found a way to improve a skill or have a new one to add? [Open a PR](./CONTRIBUTING.md).

Run into a problem or have a question? [Open an issue](https://github.com/meharshit/technical-writing-pro-max-skill/issues).

### Casual vs serious work

The pack is strong for **structured** docs work. It is **not** meant to run the full pipeline for every typo.

| Job | Use |
| --- | --- |
| Update a README, one changelog line, one endpoint, fix a section | **Light path** — name one skill (or let the router pick light) → writer → short humanizer |
| PRD → new surface, migrations, medical claims, corpus cleanup | **Full path** — research → ledger → plan → writer → ship gates |

Invoke a skill directly when you already know it (`Use readme-and-release-writer…`). See [AGENTS.md](./AGENTS.md) for the light/full table.

---

## What are Skills?

Skills are folders with a `SKILL.md` file that give AI agents specialized workflows for a job. When you install them into a project, the agent can match your request to the right skill and follow that skill’s gates, sister skills, and failure modes.

## How Skills Work Together

All **34 skills** can join one **full** pipeline for serious jobs. **Do not** run every box for a README tweak — the router should choose **light** first.

**Light (default for small jobs):** route → one writer → short `docs-humanizer`.

**Full (when the diagram below matters):**

1. **Route** — `technical-writing-pro-max` picks light vs full, reader job, domain, stage, and format (`markdown` or `dita`).
2. **Research** — sources → questions → follow-ups → fact ledger.
3. **Plan** — style guide + terminology → page list (`docs-planner`). Optional: `docs-auditor` when the corpus is messy.
4. **Write** — pick **one** writer path (Diátaxis, domain, discoverability, or `prose-editor` for an existing page). If format is `dita`, deepen with the DITA trio.
5. **Ship gates** — humanize → accuracy → lint → review → score. Fail returns to the writer. Pass ships.
6. **Learn** — after ship (or on your correction), `docs-self-learn` can patch skills so the same mistake does not repeat.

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

How to read the write fan-out: this diagram is the **full** path. For casual README / one-page edits, skip straight to one writer. When you do use the full path, the planner chooses **one** writer skill (for example `concept-writer` or `sdk-guide-writer`), not every writer at once. DITA deepen runs only when format is `dita`. `prose-editor` is for tightening an existing page. `docs-auditor` and `docs-self-learn` are optional loops.

Full routing table: [AGENTS.md](./AGENTS.md). Format rules: [docs/AUTHORING-FORMATS.md](./docs/AUTHORING-FORMATS.md).

### Sister skills (plain English)

Every skill lists other skills it works with:

| Label | Meaning |
| --- | --- |
| **Before** | Run these first. Example: lock the fact ledger before drafting a how-to. |
| **After** | Run these next. Example: always run `docs-humanizer` after a draft. |
| **Instead** | Use that other skill when it fits better. Example: use `medical-docs-writer` instead of a generic how-to when clinical claims are involved. |

That table is the handoff map so the agent does not skip research or ship AI-sounding prose.

### Rules that never bend

1. Do not invent product or clinical behavior.
2. If something important is unknown, ask (or `[TODO]`). Do not draft over the hole — and do not expand a light job into a ten-skill tour unless you need to.
3. Behavior that exists only in an open PR is **proposed**, not generally available.
4. Every skill works with **Markdown and DITA**. Ask or detect which one (`markdown` | `dita`). Skills do not all emit `.dita` every time — they must all know both.
5. Drafts get a `docs-humanizer` pass (keep it short on the light path). For DITA, change text only — do not break XML tags. Full scorer/reviewer gates are for the full path.

---

## Available Skills

| Skill | Description |
| --- | --- |
| [technical-writing-pro-max](./skills/technical-writing-pro-max/) | Routes docs work by reader, domain, and stage before drafting |
| [source-analyzer](./skills/source-analyzer/) | Briefs from PRDs, eng docs, **PR diffs**, and code/OpenAPI |
| [clarifying-questions](./skills/clarifying-questions/) | Ranked, answer-shaped questions that unblock docs |
| [follow-up-interviewer](./skills/follow-up-interviewer/) | Narrows mushy answers without re-asking settled facts |
| [fact-ledger](./skills/fact-ledger/) | Atomic claim → source → status table writers may trust |
| [docs-planner](./skills/docs-planner/) | Page list, Diátaxis/DITA types, build order |
| [style-guide-builder](./skills/style-guide-builder/) | Interviews the company, then writes a project style guide |
| [terminology-keeper](./skills/terminology-keeper/) | Preferred terms, banned synonyms, product casing |
| [how-to-writer](./skills/how-to-writer/) | Task-first how-to (Markdown **or** DITA `task`) |
| [concept-writer](./skills/concept-writer/) | Explanation / why (Markdown **or** DITA `concept`) |
| [tutorial-writer](./skills/tutorial-writer/) | Learn-by-doing tutorial (Markdown **or** DITA topic set) |
| [reference-writer](./skills/reference-writer/) | Dry lookup reference (Markdown **or** DITA `reference`) |
| [api-reference-writer](./skills/api-reference-writer/) | Contract-faithful API reference |
| [readme-and-release-writer](./skills/readme-and-release-writer/) | Evidence-based README or release notes |
| [sdk-guide-writer](./skills/sdk-guide-writer/) | SDK / integration path guides |
| [product-docs-writer](./skills/product-docs-writer/) | End-user and admin product docs |
| [ui-ux-docs-writer](./skills/ui-ux-docs-writer/) | Design-system and component docs |
| [medical-docs-writer](./skills/medical-docs-writer/) | Health-tech docs with clinical-claim gates |
| [troubleshooting-writer](./skills/troubleshooting-writer/) | Symptom → cause → fix → verify |
| [migration-guide-writer](./skills/migration-guide-writer/) | Breaking-change and version migration guides |
| [dita-topic-writer](./skills/dita-topic-writer/) | DITA XML concept / task / reference / troubleshooting topics |
| [dita-map-builder](./skills/dita-map-builder/) | Ditamap hierarchy and relationship tables |
| [dita-reuse-keys](./skills/dita-reuse-keys/) | Keys, keyref, conref, conkeyref |
| [docs-humanizer](./skills/docs-humanizer/) | Removes AI writing tells; required after drafts |
| [prose-editor](./skills/prose-editor/) | Tightens existing pages, then humanizes |
| [accuracy-verifier](./skills/accuracy-verifier/) | Claims vs ledger / OpenAPI / code |
| [docs-lint-check](./skills/docs-lint-check/) | Headings, links, terms, TODOs |
| [docs-reviewer](./skills/docs-reviewer/) | Independent editorial review |
| [docs-quality-scorer](./skills/docs-quality-scorer/) | Pass/fail ship gate |
| [docs-auditor](./skills/docs-auditor/) | Corpus keep / merge / delete backlog |
| [docs-self-learn](./skills/docs-self-learn/) | **Learning loop** — feedback → ledger + skill patches |
| [aeo-writer](./skills/aeo-writer/) | Answer Engine Optimization — citeable AI-answer passages |
| [geo-writer](./skills/geo-writer/) | Generative Engine Optimization — entities and topic clusters |
| [agents-docs-writer](./skills/agents-docs-writer/) | Agent-friendly docs for coding agents / llms.txt-style clarity |

---

## Installation

Pick **one** path. Then **restart the agent** or open a new chat.

### Recommended — skills.sh / `npx skills`

Installs the pack into your coding agents (Cursor, Claude Code, Codex, and others) and feeds [skills.sh](https://skills.sh) discovery telemetry:

```bash
# All 34 skills
npx skills add meharshit/technical-writing-pro-max-skill

# Preview without installing
npx skills add meharshit/technical-writing-pro-max-skill --list

# One skill only
npx skills add meharshit/technical-writing-pro-max-skill --skill concept-writer

# Global (all your projects)
npx skills add meharshit/technical-writing-pro-max-skill -g
```

Add `-a cursor`, `-a claude-code`, `-a codex`, or `-a '*'` to target specific agents.

### Alternative — TWPM CLI (`twpm`)

Package: `technical-writing-pro-max-cli` · binary: `twpm`. Use when you want explicit per-agent folders or contributor sync. If `npx` cannot reach npm, use **Clone** below — skills do not need npm to work.

#### Cursor

```bash
npx technical-writing-pro-max-cli init --ai cursor
```

Installs into: `.cursor/skills/`

#### Claude Code

```bash
npx technical-writing-pro-max-cli init --ai claude
```

Installs into: `.claude/skills/`

User-wide (all projects):

```bash
npx technical-writing-pro-max-cli init --ai claude --global
```

#### OpenAI Codex

```bash
npx technical-writing-pro-max-cli init --ai codex
```

Installs into: `.agents/skills/`

#### Antigravity

```bash
npx technical-writing-pro-max-cli init --ai antigravity
```

Installs into: `.agents/skills/` (global Antigravity path when you pass `--global`)

#### VS Code / GitHub Copilot

```bash
npx technical-writing-pro-max-cli init --ai vscode
# same target:
npx technical-writing-pro-max-cli init --ai copilot
```

Installs into: `.github/skills/`

#### Windsurf, OpenCode, Continue, Gemini CLI

```bash
npx technical-writing-pro-max-cli init --ai windsurf
npx technical-writing-pro-max-cli init --ai opencode
npx technical-writing-pro-max-cli init --ai continue
npx technical-writing-pro-max-cli init --ai gemini
```

| Flag | Folder |
| --- | --- |
| `windsurf` | `.windsurf/skills/` |
| `opencode` | `.opencode/skills/` |
| `continue` | `.continue/skills/` |
| `gemini` | `.gemini/skills/` |

#### Every supported agent in this project

```bash
npx technical-writing-pro-max-cli init --ai all
```

Copies into each project skills path (deduped). Also supports: `universal`, `roocode`, `kilocode`, `trae`, `qoder`, `amp`, `droid`. See full list:

```bash
npx technical-writing-pro-max-cli platforms
```

#### Clone from GitHub (no npm required)

```bash
git clone https://github.com/meharshit/technical-writing-pro-max-skill.git
cd technical-writing-pro-max-skill

# Example: install into Cursor for another project
node cli/twpm.js init --ai cursor

# Or copy manually
# cp -R skills/* /path/to/your/project/.cursor/skills/
```

#### You already cloned this repo (contributors)

Refresh local agent trees from `skills/`:

```bash
node cli/twpm.js sync
node cli/twpm.js list
```

#### Optional: install the CLI globally

```bash
npm install -g technical-writing-pro-max-cli
cd /path/to/your/project
twpm init --ai cursor
twpm list
```

---

## Usage

Once installed, ask in plain language:

```text
Read this PRD and tell me what I must ask eng before drafting.
→ source-analyzer + clarifying-questions

Write docs from this pull request diff.
→ source-analyzer (pr + code) → ledger → planner → writer

Draft a how-to for creating a session.
→ how-to-writer → docs-humanizer

Author a DITA task topic for installing the CLI.
→ dita-topic-writer → docs-humanizer (text nodes only)

This page sounds like AI. Clean it up.
→ docs-humanizer

You keep writing staccato AI slop / update the skills from this feedback.
→ docs-self-learn (action card → ledger + approved skill patches)
```

You can also name the skill:

```text
Use clarifying-questions on this brief.
Use dita-map-builder for this topic set.
Use docs-quality-scorer before we merge.
Use docs-self-learn on this correction.
```

---

## Skill Categories

### Router

- `technical-writing-pro-max` — pick reader, domain, stage

### Research and clarify

- `source-analyzer` — PRD, eng doc, **PR**, code
- `clarifying-questions` — blocking questions
- `follow-up-interviewer` — close answers
- `fact-ledger` — confirmed atoms

### Plan and standards

- `docs-planner` — IA and build order
- `style-guide-builder` — company interview → guide
- `terminology-keeper` — word list

### Diátaxis writing (Markdown **and** DITA)

- `how-to-writer`, `concept-writer`, `tutorial-writer`, `reference-writer`
- `api-reference-writer`, `readme-and-release-writer`
- Same reader job in either format; set `format` first

### Domain writing (Markdown **and** DITA)

- `sdk-guide-writer` — integration paths
- `product-docs-writer` — end user / admin
- `ui-ux-docs-writer` — components / design system
- `medical-docs-writer` — health-tech claim gates
- `troubleshooting-writer`, `migration-guide-writer`

### DITA / XML deepen

- `dita-topic-writer` — schema, hard typing, topic skeletons
- `dita-map-builder` — maps and reltables
- `dita-reuse-keys` — keys and conrefs
- These deepen XML; they do not exclusive-own every DITA draft

### Humanize, check, review

- `docs-humanizer` — required after drafts
- `prose-editor` — edit existing pages
- `accuracy-verifier`, `docs-lint-check`, `docs-reviewer`
- `docs-quality-scorer`, `docs-auditor`

### Learning loop (load-bearing)

- `docs-self-learn` — reads user feedback and prompt patterns, writes `.agents/twpm-learnings.md`, proposes skill patches so the same mistake does not repeat. Requires approval before editing skills.

### Discovery and agents

- `aeo-writer` — Answer Engine Optimization (ChatGPT, Perplexity, AI Overviews)
- `geo-writer` — Generative Engine Optimization (entities, clusters, consistent claims)
- `agents-docs-writer` — docs coding agents can execute without guessing

---

## Searchable rules

Local CSV search (Python 3, no pip deps):

```bash
python3 src/technical-writing-pro-max/scripts/search.py "how-to steps" --domain diataxis
python3 src/technical-writing-pro-max/scripts/search.py "unlock the power" --domain anti_slop
python3 src/technical-writing-pro-max/scripts/search.py "task steps" --domain dita
python3 src/technical-writing-pro-max/scripts/search.py "blocking auth" --domain research_questions
```

Domains: `diataxis` · `style` · `prose` · `page_shapes` · `anti_slop` · `review` · `research_questions` · `doc_types` · `dita`

---

## Style baseline

When no project style guide exists, writers follow Google developer style, Microsoft Writing Style Guide patterns, and Stripe/Twilio-like mechanism-first docs voice, plus Diátaxis, STE procedures, and Global English. `style-guide-builder` can replace that with a company guide after an interview. Credits: [ATTRIBUTION.md](./ATTRIBUTION.md).

---

## Before and after demo

Messy payments PRD → fluff concept (left) vs Technical Writing Pro Max concept (right). Full files in [`examples/before-and-after/`](./examples/before-and-after/).

![Before and after concept pages for Clearspan risk-held deferred capture](./examples/before-and-after/concept-before-after-split.jpg)

## Smoke fixtures

| File | Practice |
| --- | --- |
| [`examples/before-and-after/`](./examples/before-and-after/) | Messy PRD → concept + how-to (without vs with TWPM) |
| [`examples/smoke/sample-prd.md`](./examples/smoke/sample-prd.md) | `source-analyzer` → `clarifying-questions` |
| [`examples/smoke/sloppy-draft.md`](./examples/smoke/sloppy-draft.md) | `docs-humanizer` |
| [`examples/smoke/sloppy-draft.humanized.md`](./examples/smoke/sloppy-draft.humanized.md) | Expected rewrite |
| [`examples/fixtures/messy-docs-set/`](./examples/fixtures/messy-docs-set/) | `docs-auditor` → `dita-map-builder` handoff |

Corpus inventory (paths/titles, nav + ditamap membership):

```bash
npm run inventory -- examples/fixtures/messy-docs-set --md
```

Empirical accuracy fixtures (planted wrong docs that must fail verification):

```bash
npm run accuracy:fixtures
npm run ci:local
```

Real-world benchmark suite (90 scenarios + gold anchors): [`evals/benchmarks/README.md`](./evals/benchmarks/README.md).

---

## Progressive disclosure (Anthropic / Cursor)

Shared rules live in `skills/_shared/`. `twpm sync` and `twpm init` copy them into each skill as `references/authoring-formats.md` and `references/write-gates.md` so agents load detail only when needed. Skill bodies stay short and job-specific.

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Edit under `skills/`, then run `node cli/twpm.js sync`. Skill quality bar: [docs/SKILL-QUALITY-CONTRACT.md](./docs/SKILL-QUALITY-CONTRACT.md).

## License

MIT. Pattern sources listed in [ATTRIBUTION.md](./ATTRIBUTION.md).
