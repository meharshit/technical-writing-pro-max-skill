#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SKILLS_SRC = path.join(ROOT, 'skills');
const SHARED_SRC = path.join(SKILLS_SRC, '_shared');
const DATA_SRC = path.join(ROOT, 'src', 'technical-writing-pro-max');

/** Skill dirs only — skip `_shared` and anything without SKILL.md */
function skillDirs(srcRoot = SKILLS_SRC) {
  return fs
    .readdirSync(srcRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .filter((name) => name !== '_shared' && fs.existsSync(path.join(srcRoot, name, 'SKILL.md')))
    .sort();
}

/**
 * Anthropic/Cursor progressive disclosure: keep shared detail one level deep
 * under each skill's references/, not repeated in every SKILL.md body.
 */
/** Shared refs every skill gets (progressive disclosure). Not craft — writers only. */
const SHARED_FOR_ALL = ['authoring-formats.md', 'write-gates.md'];

/** Craft baseline for Diátaxis / prose writers only */
const WRITER_CRAFT_SKILLS = new Set([
  'how-to-writer',
  'concept-writer',
  'tutorial-writer',
  'reference-writer',
  'api-reference-writer',
  'readme-and-release-writer',
  'troubleshooting-writer',
  'migration-guide-writer',
  'sdk-guide-writer',
  'product-docs-writer',
  'ui-ux-docs-writer',
  'medical-docs-writer',
  'aeo-writer',
  'geo-writer',
  'agents-docs-writer',
  'prose-editor',
]);

function embedSharedReferences(skillsRoot) {
  if (!fs.existsSync(SHARED_SRC)) return;
  const sharedSrc = fs.existsSync(path.join(skillsRoot, '_shared'))
    ? path.join(skillsRoot, '_shared')
    : SHARED_SRC;

  for (const name of skillDirs(skillsRoot)) {
    const skillPath = path.join(skillsRoot, name);
    if (!fs.existsSync(path.join(skillPath, 'SKILL.md'))) continue;
    const refDir = path.join(skillPath, 'references');
    fs.mkdirSync(refDir, { recursive: true });

    for (const file of SHARED_FOR_ALL) {
      const from = path.join(sharedSrc, file);
      if (fs.existsSync(from)) fs.copyFileSync(from, path.join(refDir, file));
    }

    if (WRITER_CRAFT_SKILLS.has(name)) {
      const craft = path.join(sharedSrc, 'tech-writing-craft.md');
      if (fs.existsSync(craft)) {
        fs.copyFileSync(craft, path.join(refDir, 'tech-writing-craft.md'));
      }
    }
  }
}

/**
 * Install targets follow each product's usual Agent Skills folder.
 * Skills themselves are standard SKILL.md (Agent Skills spec) — portable everywhere.
 *
 * globalRoot: absolute path under $HOME for --global
 * projectDir: relative to project cwd for local install
 */
const AI_TARGETS = {
  claude: {
    label: 'Claude Code',
    projectDir: '.claude/skills',
    globalRoot: '.claude',
  },
  cursor: {
    label: 'Cursor',
    projectDir: '.cursor/skills',
    globalRoot: '.cursor',
  },
  codex: {
    label: 'OpenAI Codex',
    projectDir: '.agents/skills',
    globalRoot: '.agents',
  },
  antigravity: {
    label: 'Google Antigravity',
    projectDir: '.agents/skills',
    globalRoot: path.join('.gemini', 'antigravity'),
    globalSkillsSubdir: 'skills',
  },
  vscode: {
    label: 'VS Code (GitHub Copilot / agent skills)',
    projectDir: '.github/skills',
    globalRoot: '.copilot',
    aliases: ['copilot', 'code', 'vs-code'],
  },
  copilot: {
    label: 'GitHub Copilot',
    projectDir: '.github/skills',
    globalRoot: '.copilot',
  },
  windsurf: {
    label: 'Windsurf',
    projectDir: '.windsurf/skills',
    globalRoot: '.windsurf',
  },
  opencode: {
    label: 'OpenCode',
    projectDir: '.opencode/skills',
    globalRoot: '.opencode',
  },
  continue: {
    label: 'Continue',
    projectDir: '.continue/skills',
    globalRoot: '.continue',
  },
  gemini: {
    label: 'Gemini CLI',
    projectDir: '.gemini/skills',
    globalRoot: '.gemini',
  },
  roocode: {
    label: 'Roo Code',
    projectDir: '.roo/skills',
    globalRoot: '.roo',
  },
  kilocode: {
    label: 'Kilo Code',
    projectDir: '.kilocode/skills',
    globalRoot: '.kilocode',
  },
  trae: {
    label: 'Trae',
    projectDir: '.trae/skills',
    globalRoot: '.trae',
  },
  qoder: {
    label: 'Qoder',
    projectDir: '.qoder/skills',
    globalRoot: '.qoder',
  },
  amp: {
    label: 'Amp',
    projectDir: '.agents/skills',
    globalRoot: '.agents',
  },
  droid: {
    label: 'Factory Droid',
    projectDir: '.factory/skills',
    globalRoot: '.factory',
  },
  universal: {
    label: 'Universal Agent Skills (.agents/skills)',
    projectDir: '.agents/skills',
    globalRoot: '.agents',
  },
};

function resolveAiKey(name) {
  if (!name) return null;
  const key = String(name).toLowerCase();
  if (AI_TARGETS[key]) return key;
  for (const [k, v] of Object.entries(AI_TARGETS)) {
    if (v.aliases && v.aliases.includes(key)) return k;
  }
  return null;
}

function aiChoices() {
  return Object.keys(AI_TARGETS).concat(['all']).join('|');
}

function usage() {
  const lines = Object.entries(AI_TARGETS)
    .map(([k, v]) => `  ${k.padEnd(14)} ${v.label} → ${v.projectDir}`)
    .join('\n');
  console.log(`Technical Writing Pro Max (TWPM) installer

Works with any client that loads Agent Skills (SKILL.md): Claude Code, Cursor,
Codex, Antigravity, VS Code / Copilot, Windsurf, OpenCode, and more.

Usage:
  twpm init --ai <${aiChoices()}> [--global] [--force]
  twpm sync
  twpm list
  twpm platforms
  twpm help

Examples:
  npx technical-writing-pro-max-cli init --ai cursor
  npx technical-writing-pro-max-cli init --ai claude
  npx technical-writing-pro-max-cli init --ai codex
  npx technical-writing-pro-max-cli init --ai antigravity
  npx technical-writing-pro-max-cli init --ai vscode
  npx technical-writing-pro-max-cli init --ai all
  twpm init --ai cursor --global

Platforms:
${lines}
`);
}

function copyDir(src, dest, force) {
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source: ${src}`);
  }
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(from, to, force);
    } else {
      if (fs.existsSync(to) && !force) {
        continue;
      }
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
    }
  }
}

function listSkills() {
  const names = skillDirs();
  console.log(`Skills (${names.length}):`);
  for (const name of names) {
    console.log(`  - ${name}`);
  }
}

function listPlatforms() {
  console.log('Supported --ai targets:\n');
  for (const [k, v] of Object.entries(AI_TARGETS)) {
    console.log(`${k.padEnd(14)} ${v.label}`);
    console.log(`${''.padEnd(14)} project: ${v.projectDir}`);
    console.log(`${''.padEnd(14)} global:  ~/${v.globalRoot}/skills`);
    console.log('');
  }
  console.log('all            Install into every project path above (local cwd)');
}

function homeDir() {
  const home = process.env.HOME || process.env.USERPROFILE;
  if (!home) throw new Error('Cannot resolve home directory for --global');
  return home;
}

function resolveSkillsDest(aiKey, isGlobal) {
  const target = AI_TARGETS[aiKey];
  if (isGlobal) {
    const root = path.join(homeDir(), target.globalRoot);
    const sub = target.globalSkillsSubdir || 'skills';
    return path.join(root, sub);
  }
  return path.join(process.cwd(), target.projectDir);
}

function installOne(aiKey, opts) {
  const target = AI_TARGETS[aiKey];
  const skillsDest = resolveSkillsDest(aiKey, opts.global);

  console.log(`Installing Technical Writing Pro Max → ${skillsDest} (${target.label})`);
  copyDir(SKILLS_SRC, skillsDest, opts.force);
  embedSharedReferences(skillsDest);

  const flagshipDest = path.join(skillsDest, 'technical-writing-pro-max');
  copyDir(DATA_SRC, flagshipDest, true);

  if (!opts.global) {
    const agentsPath = path.join(process.cwd(), 'AGENTS.md');
    const hint =
      '\n\n<!-- TWPM -->\nStyle guide: prefer project docs/style-guide.md when present. Skills: Technical Writing Pro Max (technical-writing-pro-max). Install: npx technical-writing-pro-max-cli init --ai <platform>\n';
    if (fs.existsSync(agentsPath)) {
      const cur = fs.readFileSync(agentsPath, 'utf8');
      if (!cur.includes('Technical Writing Pro Max')) {
        fs.appendFileSync(agentsPath, hint);
        console.log(`Appended TWPM pointer to ${agentsPath}`);
      }
    }
  }
}

function init(aiRaw, opts) {
  if (aiRaw === 'all') {
    const keys = Object.keys(AI_TARGETS);
    // Dedupe identical projectDir targets so we do not copy twice into same folder
    const seen = new Set();
    for (const key of keys) {
      const dest = resolveSkillsDest(key, opts.global);
      if (seen.has(dest)) {
        console.log(`Skip ${key} (same path as a prior target: ${dest})`);
        continue;
      }
      seen.add(dest);
      installOne(key, opts);
    }
    console.log('Done (all platforms). Restart each agent so skills are discovered.');
    return;
  }

  const aiKey = resolveAiKey(aiRaw);
  if (!aiKey) {
    console.error(`Unknown --ai ${aiRaw}. Use: ${aiChoices()}`);
    process.exit(1);
  }
  installOne(aiKey, opts);
  console.log('Done. Restart the agent or open a new chat so skills are discovered.');
  console.log('Try: research a PRD, ask clarifying questions, then draft a how-to.');
}

function syncRepoTrees() {
  // Keep common trees in-repo for contributors; source of truth remains skills/
  embedSharedReferences(SKILLS_SRC);
  const trees = [
    ['.claude/skills', 'claude'],
    ['.cursor/skills', 'cursor'],
    ['.agents/skills', 'universal'],
    ['.github/skills', 'vscode'],
  ];
  for (const [rel] of trees) {
    const dest = path.join(ROOT, rel);
    fs.rmSync(dest, { recursive: true, force: true });
    copyDir(SKILLS_SRC, dest, true);
    copyDir(DATA_SRC, path.join(dest, 'technical-writing-pro-max'), true);
    embedSharedReferences(dest);
  }
  console.log('Synced skills/ → .claude/skills, .cursor/skills, .agents/skills, .github/skills');
  console.log('Embedded _shared → each skill references/ (progressive disclosure)');
}

const args = process.argv.slice(2);
const cmd = args[0] || 'help';

if (cmd === 'help' || cmd === '--help' || cmd === '-h') {
  usage();
  process.exit(0);
}

if (cmd === 'list') {
  listSkills();
  process.exit(0);
}

if (cmd === 'platforms') {
  listPlatforms();
  process.exit(0);
}

if (cmd === 'sync') {
  syncRepoTrees();
  process.exit(0);
}

if (cmd === 'init') {
  let ai = null;
  let isGlobal = false;
  let force = false;
  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--ai') ai = args[++i];
    else if (args[i] === '--global' || args[i] === '-g') isGlobal = true;
    else if (args[i] === '--force') force = true;
  }
  if (!ai) {
    console.error(`Missing --ai <${aiChoices()}>`);
    usage();
    process.exit(1);
  }
  try {
    init(ai, { global: isGlobal, force });
  } catch (err) {
    console.error(err.message || err);
    process.exit(1);
  }
  process.exit(0);
}

console.error(`Unknown command: ${cmd}`);
usage();
process.exit(1);
