#!/usr/bin/env node
// smart-evals tools.
//
//   node bin/evals.mjs check --repo <smart-evals> [--base <git ref> | --base-dir <dir>]
//   node bin/evals.mjs page  --repo <smart-evals> [--base <git ref> | --base-dir <dir>] [--out review.html]
//
// Compares the working tree of --repo (head) with the base (default: the ref "main"), runs every check and
// exits non-zero if any fails.

import { resolve } from 'node:path';
import { loadDir, loadRef } from '../lib/load.mjs';
import { check } from '../lib/check.mjs';
import { reviewModel, renderPage } from '../lib/review.mjs';
import { writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const cmd = args[0];
const opt = (name, dflt) => { const i = args.indexOf(`--${name}`); return i > 0 ? args[i + 1] : dflt; };

export function states() {
  const repo = resolve(opt('repo', '.'));
  const head = loadDir(repo);
  const base = opt('base-dir') ? loadDir(resolve(opt('base-dir'))) : loadRef(repo, opt('base', 'main'));
  return { repo, base, head };
}

if (cmd === 'check') {
  const { base, head } = states();
  const r = check(base, head);
  const n = o => Object.keys(o).length;
  console.log(`schema: ${n(head.schema.classes)} classes, ${n(head.schema.links)} links, ${n(head.schema.invariants)} invariants`);
  console.log(`records: ${head.records.length} (${head.records.filter(x => !x.decision).length} open)`);
  for (const [s, g] of Object.entries(head.graphs))
    console.log(`calibration/${s}: ${g.nodes.length} nodes, ${g.links.length} links, ${r.defects[s].filter(d => d.caught).length}/${r.defects[s].length} seeded defects caught`);
  if (!r.failures.length) { console.log('ok'); process.exit(0); }
  for (const f of r.failures) console.log(`FAIL ${f.where}: ${f.rule}${f.at ? ` (${f.at})` : ''}: ${f.message}`);
  process.exit(1);
} else if (cmd === 'page') {
  const { base, head } = states();
  const out = resolve(opt('out', 'review.html'));
  const labels = { base: opt('base-dir') ? opt('base-dir') : opt('base', 'main'), head: opt('head-label', 'working tree'),
    built: new Date().toISOString().slice(0, 16).replace('T', ' ') };
  writeFileSync(out, renderPage(reviewModel(base, head, labels)));
  console.log(`wrote ${out}`);
} else if (cmd) {
  console.error(`unknown command ${cmd}`);
  process.exit(2);
} else {
  console.log('usage: evals.mjs check|page --repo <smart-evals> [--base <ref> | --base-dir <dir>] [--out review.html]');
}
