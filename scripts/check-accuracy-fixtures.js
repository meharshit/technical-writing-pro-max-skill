#!/usr/bin/env node
'use strict';

/**
 * Empirical accuracy fixture integrity check (no LLM).
 * Proves each bad page still contains planted false claims that contradict truth.json.
 *
 * Usage: node scripts/check-accuracy-fixtures.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SUITE = path.join(ROOT, 'examples', 'fixtures', 'accuracy-suite');

let failures = 0;

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  failures += 1;
}

function ok(msg) {
  console.log(`OK  ${msg}`);
}

function main() {
  if (!fs.existsSync(SUITE)) {
    fail(`missing suite dir ${SUITE}`);
    process.exit(1);
  }

  const cases = fs
    .readdirSync(SUITE, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  if (cases.length === 0) {
    fail('no accuracy cases found');
    process.exit(1);
  }

  for (const name of cases) {
    const dir = path.join(SUITE, name);
    const badPath = path.join(dir, 'bad-page.md');
    const truthPath = path.join(dir, 'truth.json');
    const expectedPath = path.join(dir, 'expected.json');

    for (const p of [badPath, truthPath, expectedPath]) {
      if (!fs.existsSync(p)) fail(`${name}: missing ${path.basename(p)}`);
    }
    if (failures) continue;

    const bad = fs.readFileSync(badPath, 'utf8');
    const truth = JSON.parse(fs.readFileSync(truthPath, 'utf8'));
    const expected = JSON.parse(fs.readFileSync(expectedPath, 'utf8'));

    if (expected.id !== name) fail(`${name}: expected.id must match folder name`);
    if (!Array.isArray(expected.must_detect_phrases) || expected.must_detect_phrases.length === 0) {
      fail(`${name}: must_detect_phrases required`);
    }
    if (!Array.isArray(expected.blocking_reasons) || expected.blocking_reasons.length === 0) {
      fail(`${name}: blocking_reasons required`);
    }
    if (!Array.isArray(expected.recommendation) || expected.recommendation.length === 0) {
      fail(`${name}: recommendation required`);
    }
    if (!Array.isArray(truth.sources) || truth.sources.length === 0) {
      fail(`${name}: truth.sources required`);
    }
    if (!Array.isArray(truth.false_if_claimed) || truth.false_if_claimed.length === 0) {
      fail(`${name}: truth.false_if_claimed required`);
    }

    const badLower = bad.toLowerCase();
    for (const phrase of expected.must_detect_phrases) {
      if (!badLower.includes(String(phrase).toLowerCase())) {
        fail(`${name}: bad-page.md missing planted phrase "${phrase}"`);
      }
    }

    for (const marker of truth.false_if_claimed) {
      if (!badLower.includes(String(marker).toLowerCase())) {
        fail(`${name}: bad-page.md missing false_if_claimed marker "${marker}"`);
      }
    }

    // Contradiction proof: truth atoms must not endorse the false markers as GA current.
    const truthBlob = JSON.stringify(truth).toLowerCase();
    if (name === 'wrong-field' && truthBlob.includes('"foo_bar"') && !JSON.stringify(truth.sources).includes('shipment_id')) {
      fail(`${name}: truth must list real fields without endorsing foo_bar as GA`);
    }
    if (name === 'wrong-status') {
      const status = truth.sources[0] && truth.sources[0].success_status;
      if (status !== 201) fail(`${name}: truth success_status must be 201`);
      if (!/200/.test(bad)) fail(`${name}: bad page must claim 200`);
    }
    if (name === 'proposed-as-ga') {
      const st = truth.sources[0] && truth.sources[0].status;
      if (st !== 'proposed') fail(`${name}: truth status must be proposed`);
    }
    if (name === 'deprecated-still-current') {
      if (!truth.sources[0] || truth.sources[0].deprecated !== true) {
        fail(`${name}: truth must mark path deprecated`);
      }
    }

    // Detectable conflict: at least one false marker appears in page and is listed in truth.false_if_claimed
    const detectable = truth.false_if_claimed.filter((m) => badLower.includes(String(m).toLowerCase()));
    if (detectable.length === 0) {
      fail(`${name}: no detectable contradiction between page and truth`);
    } else {
      ok(`${name}: ${detectable.length} planted conflict(s) detectable → accuracy must not ship`);
    }
  }

  console.log(`\nChecked ${cases.length} accuracy case(s).`);
  if (failures) {
    console.error(`\n${failures} failure(s).`);
    process.exit(1);
  }
  console.log('All accuracy fixtures have empirical catchable conflicts.');
}

main();
