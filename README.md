# Technical Writing Pro Max

[![Technical Writing Skills](docs/badges/twpm.svg)](https://github.com/meharshit/technical-writing-pro-max-skill) [![Star on GitHub](docs/badges/star.svg)](https://github.com/meharshit/technical-writing-pro-max-skill)

[![Release](https://img.shields.io/badge/release-v0.1.0-blue)](./package.json)
[![Skills](https://img.shields.io/badge/skills-34-brightgreen)](./skills)
[![DITA](https://img.shields.io/badge/DITA%20%2F%20XML-ready-orange)](#skill-categories)
[![License](https://img.shields.io/badge/license-MIT-brightgreen)](./LICENSE)
[![npm](https://img.shields.io/badge/npm-technical--writing--pro--max--cli-cb3837?logo=npm&logoColor=white)](https://www.npmjs.com/package/technical-writing-pro-max-cli)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-SKILL.md-informational)](https://agentskills.io/specification)

A collection of AI agent skills for technical writers. Built for docs engineers, developer writers, DITA/XML authors, and anyone who ships product, SDK, API, or design-system documentation with coding agents. Works with Claude Code, Cursor, OpenAI Codex, Antigravity, VS Code / GitHub Copilot, Windsurf, OpenCode, and any agent that supports the [Agent Skills](https://agentskills.io/specification) spec.

**Contributions welcome.** Found a way to improve a skill or have a new one to add? [Open a PR](./CONTRIBUTING.md).

Run into a problem or have a question? [Open an issue](https://github.com/meharshit/technical-writing-pro-max-skill/issues).

---

## What are Skills?

Skills are folders with a `SKILL.md` file that give AI agents specialized workflows for a job. When you install them into a project, the agent can match your request to the right skill and follow that skill’s gates, sister skills, and failure modes.

## How Skills Work Together

These skills are meant to run as one workflow, not as disconnected prompts. The router chooses the reader job and whether you are shipping Markdown or DITA. Research skills turn sources into a fact ledger before anyone drafts. The planner turns that ledger into a page list. Writers produce the pages. Humanize, accuracy, lint, review, and scoring decide whether the draft is safe to ship.

```mermaid
flowchart TB
  start(["You ask for docs help"]) --> router["technical-writing-pro-max"]
  router --> format["Pick format: markdown or dita"]
  format --> domain["Pick domain and stage"]

  domain --> analyzer["source-analyzer"]
  analyzer --> questions["clarifying-questions"]
  questions --> followups["follow-up-interviewer"]
  followups --> ledger["fact-ledger"]

  ledger --> standards["style-guide / terminology"]
  standards --> planner["docs-planner"]

  planner --> writers["Diataxis and domain writers"]
  writers --> deepen["DITA deepen when needed"]
  deepen --> humanizer["docs-humanizer"]
  humanizer --> accuracy["accuracy-verifier"]
  accuracy --> lint["docs-lint-check"]
  lint --> review["docs-reviewer"]
  review --> score["docs-quality-scorer"]
  score --> ship{"Pass?"}
  ship -->|yes| done(["Ship"])
  ship -->|no| writers

  planner -.-> auditor["docs-auditor"]
  ship -.-> learn["docs-self-learn"]
  learn -->|approved patches| writers
```

GitHub renders Mermaid in README automatically ([docs](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)). No npm package is required for the repo page.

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
2. If something important is unknown, ask. Do not draft over the hole.
3. Behavior that exists only in an open PR is **proposed**, not generally available.
4. Every skill works with **Markdown and DITA**. Ask or detect which one (`markdown` | `dita`). Skills do not all emit `.dita` every time — they must all know both.
5. Every draft finishes with `docs-humanizer`. For DITA, change text only — do not break XML tags.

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

Pick **one option** for the agent you use. Every option copies the same skill pack into that agent’s skills folder. Then **restart the agent** or open a new chat.

Package name: `technical-writing-pro-max-cli` · binary: `twpm`  
If `npx` fails because the package is not on npm yet, use **Option 8 (clone)** — skills do not need npm to work.

### Option 1 — Cursor

```bash
npx technical-writing-pro-max-cli init --ai cursor
```

Installs into: `.cursor/skills/`

### Option 2 — Claude Code

```bash
npx technical-writing-pro-max-cli init --ai claude
```

Installs into: `.claude/skills/`

User-wide (all projects):

```bash
npx technical-writing-pro-max-cli init --ai claude --global
```

### Option 3 — OpenAI Codex

```bash
npx technical-writing-pro-max-cli init --ai codex
```

Installs into: `.agents/skills/`

### Option 4 — Antigravity

```bash
npx technical-writing-pro-max-cli init --ai antigravity
```

Installs into: `.agents/skills/` (global Antigravity path when you pass `--global`)

### Option 5 — VS Code / GitHub Copilot

```bash
npx technical-writing-pro-max-cli init --ai vscode
# same target:
npx technical-writing-pro-max-cli init --ai copilot
```

Installs into: `.github/skills/`

### Option 6 — Windsurf, OpenCode, Continue, Gemini CLI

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

### Option 7 — Every supported agent in this project

```bash
npx technical-writing-pro-max-cli init --ai all
```

Copies into each project skills path (deduped). Also supports: `universal`, `roocode`, `kilocode`, `trae`, `qoder`, `amp`, `droid`. See full list:

```bash
npx technical-writing-pro-max-cli platforms
```

### Option 8 — Clone from GitHub (no npm required)

```bash
git clone https://github.com/meharshit/technical-writing-pro-max-skill.git
cd technical-writing-pro-max-skill

# Example: install into Cursor for another project
node cli/twpm.js init --ai cursor

# Or copy manually
# cp -R skills/* /path/to/your/project/.cursor/skills/
```

### Option 9 — You already cloned this repo (contributors)

Refresh local agent trees from `skills/`:

```bash
node cli/twpm.js sync
node cli/twpm.js list
```

### Optional: install the CLI globally

```bash
npm install -g technical-writing-pro-max-cli
cd /path/to/your/project
twpm init --ai cursor
twpm list
```

Same flags as above (`--ai claude`, `codex`, `all`, `--global`, …).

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

## Smoke fixtures

| File | Practice |
| --- | --- |
| [`examples/smoke/sample-prd.md`](./examples/smoke/sample-prd.md) | `source-analyzer` → `clarifying-questions` |
| [`examples/smoke/sloppy-draft.md`](./examples/smoke/sloppy-draft.md) | `docs-humanizer` |
| [`examples/smoke/sloppy-draft.humanized.md`](./examples/smoke/sloppy-draft.humanized.md) | Expected rewrite |

---

## Progressive disclosure (Anthropic / Cursor)

Shared rules live in `skills/_shared/`. `twpm sync` and `twpm init` copy them into each skill as `references/authoring-formats.md` and `references/write-gates.md` so agents load detail only when needed. Skill bodies stay short and job-specific.

## Publish to npm

Package is public-scoped MIT: **`technical-writing-pro-max-cli`**.

```bash
cd technical-writing-pro-max-skill
node cli/twpm.js sync
npm run pack:check          # review what will upload
npm login                   # once per machine
npm publish --access public
```

Then anyone can:

```bash
npx technical-writing-pro-max-cli init --ai cursor
```

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Edit under `skills/`, then run `node cli/twpm.js sync`. Skill quality bar: [docs/SKILL-QUALITY-CONTRACT.md](./docs/SKILL-QUALITY-CONTRACT.md).

## License

MIT. Pattern sources listed in [ATTRIBUTION.md](./ATTRIBUTION.md).
