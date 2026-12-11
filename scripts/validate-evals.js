#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SKILLS = path.join(ROOT, 'skills');

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  process.exitCode = 1;
}

function validateEvalFile(skillName, filePath) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    fail(`${skillName}: cannot read ${filePath}: ${err.message}`);
    return;
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    fail(`${skillName}: invalid JSON: ${err.message}`);
    return;
  }

  if (data.skill_name !== skillName) {
    fail(`${skillName}: skill_name "${data.skill_name}" must match folder name`);
  }
  if (!Array.isArray(data.evals) || data.evals.length === 0) {
    fail(`${skillName}: evals must be a non-empty array`);
    return;
  }

  const ids = new Set();
  data.evals.forEach((ev, i) => {
    const label = `${skillName}#${ev && ev.id != null ? ev.id : i}`;
    if (!ev || typeof ev !== 'object') {
      fail(`${label}: eval entry must be an object`);
      return;
    }
    if (typeof ev.id !== 'number') fail(`${label}: id must be a number`);
    if (ids.has(ev.id)) fail(`${label}: duplicate id`);
    ids.add(ev.id);
    if (typeof ev.prompt !== 'string' || !ev.prompt.trim()) fail(`${label}: prompt required`);
    if (typeof ev.expected_output !== 'string' || !ev.expected_output.trim()) {
      fail(`${label}: expected_output required`);
    }
    if (!Array.isArray(ev.assertions) || ev.assertions.length === 0) {
      fail(`${label}: assertions must be a non-empty array`);
    } else {
      ev.assertions.forEach((a, j) => {
        if (typeof a !== 'string' || !a.trim()) fail(`${label}: assertion[${j}] must be non-empty string`);
      });
    }
    if (ev.files != null) {
      if (!Array.isArray(ev.files)) fail(`${label}: files must be an array`);
      else {
        ev.files.forEach((f) => {
          if (typeof f !== 'string') fail(`${label}: files entries must be strings`);
          else if (!fs.existsSync(path.join(ROOT, f))) fail(`${label}: missing fixture ${f}`);
        });
      }
    }
  });

  console.log(`OK  ${skillName} (${data.evals.length} evals)`);
}

function main() {
  const dirs = fs
    .readdirSync(SKILLS, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== '_shared')
    .map((d) => d.name)
    .sort();

  let found = 0;
  for (const name of dirs) {
    const p = path.join(SKILLS, name, 'evals', 'evals.json');
    if (!fs.existsSync(p)) continue;
    found += 1;
    validateEvalFile(name, p);
  }

  if (found === 0) {
    fail('No skills/*/evals/evals.json found');
  } else {
    console.log(`Validated ${found} skill eval file(s).`);
  }
}

main();
