#!/usr/bin/env node
'use strict';

/**
 * Corpus / DITA light checks against examples/fixtures/messy-docs-set.
 * Uses inventory-docs-tree.js output and asserts planted defects remain detectable.
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const FIXTURE = path.join(ROOT, 'examples', 'fixtures', 'messy-docs-set');
const OUT = path.join(ROOT, '_reports', 'messy-inventory.json');

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  process.exitCode = 1;
}

function main() {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const invScript = path.join(ROOT, 'scripts', 'inventory-docs-tree.js');
  const r = spawnSync(process.execPath, [invScript, FIXTURE, '--out', OUT], {
    encoding: 'utf8',
  });
  if (r.status !== 0) {
    fail(`inventory failed: ${r.stderr || r.stdout}`);
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(OUT, 'utf8'));
  const counts = data.counts || {};

  if ((counts.broken_topicrefs || 0) < 1) {
    fail('expected ≥1 broken ditamap topicref (close-shipment.dita)');
  } else {
    console.log(`OK  broken_topicrefs=${counts.broken_topicrefs}`);
  }

  if ((counts.map_topic_orphans || 0) < 1) {
    fail('expected ≥1 DITA topic orphan (label-reprint.dita)');
  } else {
    console.log(`OK  map_topic_orphans=${counts.map_topic_orphans}`);
  }

  const pages = data.pages || [];
  const orphan = pages.find((p) => p.path === 'guides/orphan-unused.md' && p.in_nav === false);
  if (!orphan) fail('expected guides/orphan-unused.md as nav orphan');
  else console.log('OK  nav orphan guides/orphan-unused.md');

  const tracking = fs.readFileSync(path.join(FIXTURE, 'guides', 'tracking-overview.md'), 'utf8');
  if (!/fax webhook/i.test(tracking)) fail('stale fax webhook claim missing from tracking-overview.md');
  else console.log('OK  stale-ga fax claim still planted');

  const createA = fs.readFileSync(path.join(FIXTURE, 'guides', 'create-shipment.md'), 'utf8');
  const createB = fs.readFileSync(path.join(FIXTURE, 'guides', 'creating-a-shipment.md'), 'utf8');
  if (!/shipment/i.test(createA) || !/shipment/i.test(createB)) {
    fail('overlap create guides missing');
  } else {
    console.log('OK  overlapping create-shipment guides present');
  }

  if (process.exitCode) {
    console.error('Corpus fixture checks failed.');
    process.exit(1);
  }
  console.log('Corpus / DITA light fixture checks passed.');
}

main();
