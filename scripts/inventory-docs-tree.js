#!/usr/bin/env node
'use strict';

/**
 * Inventory a docs tree for docs-auditor.
 * Collects paths/titles for Markdown/MDX and DITA/ditamap, optional docs.json nav membership.
 *
 * Usage:
 *   node scripts/inventory-docs-tree.js <docs-root> [--out inventory.json] [--md]
 *
 * Exit 0 always when root exists; prints JSON to stdout unless --out is set (then summary on stdout).
 */

const fs = require('fs');
const path = require('path');

const DOC_EXT = new Set(['.md', '.mdx', '.dita', '.xml', '.ditamap']);
const SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  '.next',
  'dist',
  'build',
  '_reports',
  '.agents',
  '.cursor',
  '.claude',
]);

function usage() {
  console.error(`Usage: node scripts/inventory-docs-tree.js <docs-root> [--out file.json] [--md]

Walks Markdown/MDX + DITA/ditamap under docs-root.
Detects docs.json / mint.json nav membership when present.
`);
}

function walk(dir, files = []) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return files;
  }
  for (const ent of entries) {
    if (ent.name.startsWith('.') && ent.name !== '.') continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (SKIP_DIRS.has(ent.name)) continue;
      walk(full, files);
    } else if (ent.isFile()) {
      const ext = path.extname(ent.name).toLowerCase();
      if (DOC_EXT.has(ext)) files.push(full);
      if (ent.name === 'docs.json' || ent.name === 'mint.json') files.push(full);
    }
  }
  return files;
}

function rel(root, abs) {
  return path.relative(root, abs).split(path.sep).join('/');
}

function stripQuotes(s) {
  return String(s || '')
    .trim()
    .replace(/^['"]|['"]$/g, '');
}

function titleFromMd(content) {
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (fm) {
    const titleLine = fm[1].match(/^(?:title|sidebarTitle)\s*:\s*(.+)$/m);
    if (titleLine) return stripQuotes(titleLine[1]);
  }
  const h1 = content.match(/^#\s+(.+)$/m);
  return h1 ? h1[1].trim() : '';
}

function titleFromDita(content) {
  const title = content.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!title) return '';
  return title[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

function formatOf(filePath, content) {
  const ext = path.extname(filePath).toLowerCase();
  const base = path.basename(filePath).toLowerCase();
  if (base === 'docs.json' || base === 'mint.json') return 'nav-config';
  if (ext === '.ditamap' || /<map[\s>]/i.test(content)) return 'ditamap';
  if (ext === '.dita' || /<(concept|task|reference|topic|troubleshooting)[\s>]/i.test(content)) {
    return 'dita';
  }
  if (ext === '.mdx') return 'mdx';
  if (ext === '.md') return 'md';
  if (ext === '.xml') return /<map[\s>]/i.test(content) ? 'ditamap' : 'xml';
  return 'other';
}

function collectNavPaths(navConfigPath) {
  const set = new Set();
  let raw;
  try {
    raw = fs.readFileSync(navConfigPath, 'utf8');
  } catch {
    return set;
  }
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return set;
  }

  function visit(node) {
    if (node == null) return;
    if (typeof node === 'string') {
      const p = node.replace(/^\//, '').replace(/\.mdx?$/i, '');
      set.add(node);
      set.add(p);
      set.add(`${p}.md`);
      set.add(`${p}.mdx`);
      return;
    }
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (typeof node === 'object') {
      if (typeof node.pages === 'object') visit(node.pages);
      if (typeof node.groups === 'object') visit(node.groups);
      if (typeof node.tabs === 'object') visit(node.tabs);
      if (typeof node.anchors === 'object') visit(node.anchors);
      if (typeof node.navigation === 'object') visit(node.navigation);
      for (const [k, v] of Object.entries(node)) {
        if (k === 'pages' || k === 'groups' || k === 'tabs' || k === 'anchors' || k === 'navigation') {
          continue;
        }
        if (typeof v === 'string' && (v.includes('/') || /\.mdx?$/i.test(v))) visit(v);
        else if (v && typeof v === 'object') visit(v);
      }
    }
  }

  visit(data.navigation || data);
  return set;
}

function extractTopicrefs(content, mapRel) {
  const refs = [];
  const re = /<topicref\b([^>]*)>/gi;
  let m;
  while ((m = re.exec(content))) {
    const attrs = m[1];
    const hrefM = attrs.match(/\bhref\s*=\s*["']([^"']+)["']/i);
    const href = hrefM ? hrefM[1] : '';
    refs.push({ map: mapRel, href });
  }
  return refs;
}

function pathExists(root, fromRel, href) {
  if (!href || href.startsWith('http') || href.startsWith('#')) return true;
  const clean = href.split('#')[0];
  if (!clean) return true;
  const fromDir = path.dirname(path.join(root, fromRel));
  const abs = path.resolve(fromDir, clean);
  return fs.existsSync(abs);
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
    usage();
    process.exit(args.length === 0 ? 1 : 0);
  }

  let root = null;
  let outFile = null;
  let asMd = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--out') {
      outFile = args[++i];
    } else if (args[i] === '--md') {
      asMd = true;
    } else if (!args[i].startsWith('-')) {
      root = path.resolve(args[i]);
    }
  }

  if (!root || !fs.existsSync(root)) {
    console.error(`FAIL: docs root not found: ${root || '(missing)'}`);
    process.exit(1);
  }

  const allFiles = walk(root);
  const navConfig = allFiles.find((f) => {
    const b = path.basename(f);
    return b === 'docs.json' || b === 'mint.json';
  });
  const navPaths = navConfig ? collectNavPaths(navConfig) : new Set();

  const pages = [];
  const maps = [];
  const topicrefs = [];

  for (const abs of allFiles) {
    const r = rel(root, abs);
    const base = path.basename(abs);
    if (base === 'docs.json' || base === 'mint.json') continue;

    let content = '';
    try {
      content = fs.readFileSync(abs, 'utf8');
    } catch {
      continue;
    }
    const fmt = formatOf(abs, content);
    if (fmt === 'ditamap') {
      const title = titleFromDita(content) || base;
      maps.push({ path: r, title, format: fmt });
      topicrefs.push(...extractTopicrefs(content, r));
      continue;
    }
    if (fmt === 'dita' || fmt === 'md' || fmt === 'mdx') {
      const title =
        fmt === 'dita' ? titleFromDita(content) || base : titleFromMd(content) || base;
      let in_nav = null;
      if (navPaths.size > 0 && (fmt === 'md' || fmt === 'mdx')) {
        const noExt = r.replace(/\.mdx?$/i, '');
        in_nav =
          navPaths.has(r) ||
          navPaths.has(noExt) ||
          navPaths.has(`/${noExt}`) ||
          navPaths.has(noExt.replace(/^guides\//, 'guides/'));
        // also match bare page keys used by Mintlify
        for (const p of navPaths) {
          if (typeof p !== 'string') continue;
          if (p === noExt || p === r || r.endsWith(`${p}.md`) || r.endsWith(`${p}.mdx`) || r.endsWith(p)) {
            in_nav = true;
            break;
          }
        }
      }
      pages.push({
        path: r,
        title,
        format: fmt,
        in_nav: navPaths.size ? Boolean(in_nav) : null,
      });
    }
  }

  const map_hrefs = topicrefs.map((t) => ({
    ...t,
    resolves: pathExists(root, t.map, t.href),
  }));

  const pageByRel = new Map(pages.map((p) => [p.path, p]));
  for (const t of map_hrefs) {
    if (!t.href || !t.resolves) continue;
    const fromDir = path.dirname(path.join(root, t.map));
    const abs = path.resolve(fromDir, t.href.split('#')[0]);
    const pref = rel(root, abs);
    const page = pageByRel.get(pref);
    if (page) page.in_map = true;
  }
  for (const p of pages) {
    if (p.format === 'dita' && p.in_map == null) p.in_map = false;
  }

  const summary = {
    root,
    generated_at: new Date().toISOString(),
    nav_config: navConfig ? rel(root, navConfig) : null,
    counts: {
      pages: pages.length,
      maps: maps.length,
      topicrefs: map_hrefs.length,
      broken_topicrefs: map_hrefs.filter((t) => t.href && !t.resolves).length,
      nav_orphans: pages.filter((p) => p.in_nav === false).length,
      map_topic_orphans: pages.filter((p) => p.format === 'dita' && p.in_map === false).length,
    },
    pages,
    maps,
    topicrefs: map_hrefs,
  };

  const json = JSON.stringify(summary, null, 2);
  if (outFile) {
    fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
    fs.writeFileSync(outFile, json, 'utf8');
    console.log(
      `Wrote ${outFile} — pages=${summary.counts.pages} maps=${summary.counts.maps} broken_topicrefs=${summary.counts.broken_topicrefs} nav_orphans=${summary.counts.nav_orphans}`,
    );
  } else if (asMd) {
    console.log(`# Docs inventory\n`);
    console.log(`- Root: \`${root}\``);
    console.log(`- Pages: ${summary.counts.pages}`);
    console.log(`- Maps: ${summary.counts.maps}`);
    console.log(`- Broken topicrefs: ${summary.counts.broken_topicrefs}`);
    console.log(`- Nav orphans: ${summary.counts.nav_orphans}`);
    console.log(`- Map topic orphans: ${summary.counts.map_topic_orphans}\n`);
    console.log(`| Path | Title | Format | in_nav | in_map |`);
    console.log(`| --- | --- | --- | --- | --- |`);
    for (const p of pages) {
      console.log(
        `| ${p.path} | ${p.title.replace(/\|/g, '\\|')} | ${p.format} | ${p.in_nav} | ${p.in_map ?? ''} |`,
      );
    }
  } else {
    console.log(json);
  }
}

main();
