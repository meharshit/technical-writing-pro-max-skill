#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CATALOG = path.join(ROOT, 'evals', 'benchmarks', 'catalog.json');
const GOLD_DIR = path.join(ROOT, 'evals', 'benchmarks', 'gold');

let failures = 0;
function fail(msg) {
  console.error(`FAIL: ${msg}`);
  failures += 1;
}

function main() {
  const catalog = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));
  if (!Array.isArray(catalog.scenarios) || catalog.scenarios.length < 50) {
    fail(`catalog must have ≥50 scenarios (have ${catalog.scenarios && catalog.scenarios.length})`);
  } else {
    console.log(`OK  catalog scenarios=${catalog.scenarios.length}`);
  }

  const byId = new Map(catalog.scenarios.map((s) => [s.id, s]));
  if (!fs.existsSync(GOLD_DIR)) {
    fail('missing evals/benchmarks/gold/');
    process.exit(1);
  }

  const goldFiles = fs.readdirSync(GOLD_DIR).filter((f) => f.endsWith('.json')).sort();
  if (goldFiles.length < 10) {
    fail(`need ≥10 gold files (have ${goldFiles.length})`);
  }

  for (const file of goldFiles) {
    const g = JSON.parse(fs.readFileSync(path.join(GOLD_DIR, file), 'utf8'));
    if (typeof g.scenario_id !== 'number') fail(`${file}: scenario_id required`);
    if (!byId.has(g.scenario_id)) fail(`${file}: scenario_id ${g.scenario_id} not in catalog`);
    if (!g.expert_summary || !String(g.expert_summary).trim()) fail(`${file}: expert_summary required`);
    if (!Array.isArray(g.must_include) || g.must_include.length === 0) {
      fail(`${file}: must_include required`);
    }
    if (!g.primary_skill) fail(`${file}: primary_skill required`);
    const sc = byId.get(g.scenario_id);
    if (sc && g.primary_skill !== sc.primary_skill) {
      fail(`${file}: primary_skill "${g.primary_skill}" != catalog "${sc.primary_skill}"`);
    }
    console.log(`OK  gold ${file} → scenario ${g.scenario_id}`);
  }

  if (failures) {
    console.error(`\n${failures} failure(s).`);
    process.exit(1);
  }
  console.log(`Gold set OK (${goldFiles.length} expert anchors).`);
}

main();
