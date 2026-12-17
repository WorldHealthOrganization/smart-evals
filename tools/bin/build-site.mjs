#!/usr/bin/env node
// Builds the smart-evals site (Jekyll, just-the-docs) into site/:
//
//   index.md                    what this is
//   eval-kg/index.md            the eval KG as a graph, before and after, with its tables
//   eval-kg/glossary.md         the framework's terms and the eval KG's concepts
//   eval-kg/review/index.html   the review page for the change (cards, gold records, checks)
//   content-kg/index.md         the smart-kg layers as one filterable graph, before and after
//   content-kg/<layer>.md       each layer's tables
//   proposals/                  the proposals
//   assets/md/*.md              the same tables as plain Markdown, for download and diff
//
// The eval KG comes from this repository (head: the working tree; base: a git ref). The smart-kg layers are
// read from smart-kg itself, on GitHub at a ref or from a local checkout; nothing of smart-kg is copied here.
//
//   node tools/bin/build-site.mjs [--out site] [--base main] [--base-label main] [--head-label "this branch"]
//        [--kg-repo WorldHealthOrganization/smart-kg] [--kg-base main] [--kg-head main]
//        [--kg-base-dir <checkout>] [--kg-head-dir <checkout>] [--chrome-dir <site-chrome checkout>]
//
// The template is folio-assistant's site chrome, at the ref tools/site-chrome.json pins.
// Then: cd site && bundle exec jekyll build --config _config.chrome.yml,_config.yml   (or jekyll serve)

import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync, renameSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadDir, loadRef } from '../lib/load.mjs';
import { reviewModel, renderPage } from '../lib/review.mjs';
import { graphModel } from '../lib/graph-model.mjs';
import { tablesMarkdown, glossaryMarkdown, groupTables } from '../lib/tables.mjs';
import { readKg, kgToSchema, LAYERS, LAYER_LABEL } from '../lib/kg-source.mjs';

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : dflt; };
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = resolve(opt('out', join(ROOT, 'site')));
const built = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';

rmSync(OUT, { recursive: true, force: true });
const write = (rel, text) => { const p = join(OUT, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, text); };
const fm = (o) => ['---', ...Object.entries(o).map(([k, v]) => `${k}: ${typeof v === 'string' && /[:#'"]/.test(v) ? JSON.stringify(v) : v}`), '---', ''].join('\n');
const view = (src, extra = '') => `<div class="kg-view" data-src="{{ '${src}' | relative_url }}"${extra} markdown="0"></div>`;

// ---------- the template: folio-assistant's site chrome, then this site's own sources over it ----------
// The chrome's _config.yml becomes _config.chrome.yml and site-src/_config.yml overlays it:
//   jekyll build --config _config.chrome.yml,_config.yml
// Its head_custom.html moves to _includes/chrome/ so site-src's head_custom.html can include it and add the viewer.
const chromeDir = opt('chrome-dir') ? resolve(opt('chrome-dir')) : fetchChrome();
cpSync(chromeDir, OUT, { recursive: true, filter: s => !/[\\/]\.git$/.test(s) });
for (const f of ['Gemfile', 'Gemfile.lock', 'README.md']) rmSync(join(OUT, f), { force: true });
renameSync(join(OUT, '_config.yml'), join(OUT, '_config.chrome.yml'));
mkdirSync(join(OUT, '_includes/chrome'), { recursive: true });
renameSync(join(OUT, '_includes/head_custom.html'), join(OUT, '_includes/chrome/head_custom.html'));
cpSync(join(ROOT, 'site-src'), OUT, { recursive: true });
// the graph viewer is shared with the review page, so it lives with the tools
cpSync(join(ROOT, 'tools/lib/kg-view.js'), join(OUT, 'assets/js/kg-view.js'));
cpSync(join(ROOT, 'tools/lib/kg-view.css'), join(OUT, 'assets/css/kg-view.css'));

// ---------- the eval KG ----------
const baseRef = opt('base', 'main');
const head = loadDir(ROOT);
let base;
try { base = loadRef(ROOT, baseRef); } catch { base = { schema: {}, records: [], graphs: {}, defects: {} }; }
const evalLabels = { base: opt('base-label', baseRef), head: opt('head-label', 'this branch') };
const tierLabel = g => `Tier ${String(g).replace(/^tier-/, '')}`;
const evalModel = graphModel(base.schema, head.schema, { title: 'eval KG', labels: evalLabels, groupNoun: 'tier', groupLabel: tierLabel });
write('assets/kg/eval-kg.json', JSON.stringify(evalModel));
const evalTables = tablesMarkdown(evalModel, { heading: 2 });
write('assets/md/eval-kg.md', `# The eval KG: tables\n\nGenerated ${built} by tools/bin/build-site.mjs from schema/schema.json.\n\n${evalTables}\n`);

const terms = existsSync(join(ROOT, 'glossary/terms.json')) ? JSON.parse(readFileSync(join(ROOT, 'glossary/terms.json'), 'utf8')).terms : [];
const glossary = glossaryMarkdown(evalModel, terms);
write('assets/md/glossary.md', `# Glossary\n\nGenerated ${built}.\n\n${glossary}\n`);

const s = evalModel.summary;
write('eval-kg/index.md', fm({ title: 'Eval KG', nav_order: 2, has_children: true }) + [
  '# The eval KG', '',
  `The schema of the evaluation knowledge graph, as on ${evalLabels.head}, compared with ${evalLabels.base}: ` +
  `${s.classes} classes, ${s.links} links; ${s.added} new, ${s.changed} changed, ${s.removed} removed. ` +
  'It is built up from empty, one reviewed change at a time ([proposal 0001](../proposals/0001-evaluation-framework.html)).', '',
  '[Review the changes](review/){: .btn .btn-primary } [Glossary](glossary.html){: .btn } [Tables as Markdown]({{ \'/assets/md/eval-kg.md\' | relative_url }}){: .btn }', '',
  '## Graph', '',
  view('/assets/kg/eval-kg.json'), '',
  evalTables.replace(/^## /gm, '## ').replace(/^### /gm, '### '), '',
].join('\n'));

write('eval-kg/glossary.md', fm({ title: 'Glossary', parent: 'Eval KG', nav_order: 1 }) + [
  '# Glossary', '',
  'The words of the framework, then the concepts of the eval KG. Each concept\'s definition lives once, in the ' +
  'schema; this page is generated from it. Later the terms are to be kept as a SKOS vocabulary that each schema ' +
  'element links to, with the definitions still taken from the schema.', '',
  glossary, '',
].join('\n'));

// the review page: standalone, its own layout
const labels = { base: evalLabels.base, head: evalLabels.head, built };
write('eval-kg/review/index.html', renderPage(reviewModel(base, head, labels)));
write('eval-kg/review.md', fm({ title: 'Review the changes', parent: 'Eval KG', nav_order: 2 }) + [
  '# Review the changes', '',
  'One card per change awaiting a decision: what it adds, why, the example that shows it, what is lost without ' +
  'it, the alternatives, and the checks. It also shows the gold records and every check.', '',
  '[Open the review page](review/){: .btn .btn-primary }', '',
].join('\n'));

// ---------- the content KG, read from smart-kg ----------
const kgRepo = opt('kg-repo', 'WorldHealthOrganization/smart-kg');
const kgWhere = side => opt(`kg-${side}-dir`) ? { dir: resolve(opt(`kg-${side}-dir`)), label: opt(`kg-${side}-label`) }
  : { repo: kgRepo, ref: opt(`kg-${side}`, 'main'), label: opt(`kg-${side}-label`) };
let kgNote = '';
try {
  const [kb, kh] = [await readKg(kgWhere('base')), await readKg(kgWhere('head'))];
  const kgModel = graphModel(kgToSchema(kb), kgToSchema(kh), { title: 'SMART Guidelines KG', labels: { base: kb.label, head: kh.label },
    groupNoun: 'layer', groupOrder: LAYERS });
  write('assets/kg/content-kg.json', JSON.stringify(kgModel));
  const kgTables = tablesMarkdown(kgModel, { heading: 2, groupLink: g => `${g.id}.html` });
  write('assets/md/content-kg.md', `# The SMART Guidelines KG: tables\n\nGenerated ${built} from smart-kg: ${kb.label} → ${kh.label}.\n\n${kgTables}\n`);
  const ks = kgModel.summary;
  write('content-kg/index.md', fm({ title: 'Content KG (smart-kg)', nav_order: 3, has_children: true }) + [
    '# The content KG: smart-kg layers', '',
    `The type graph of [smart-kg](https://github.com/${kgRepo}), read from it directly: **${kh.label}**, compared with **${kb.label}**. ` +
    `${ks.classes} classes, ${ks.links} licensed links; ${ks.added} new, ${ks.changed} changed, ${ks.removed} removed.`, '',
    'Pick the layers to show (L1 alone to start). New classes and links are dashed and green. A class of another ' +
    'layer that a shown class links to is drawn faint. Click a class for its definition and properties.', '',
    `[Tables as Markdown]({{ '/assets/md/content-kg.md' | relative_url }}){: .btn } [smart-kg's own site](https://worldhealthorganization.github.io/smart-kg/){: .btn }`, '',
    view('/assets/kg/content-kg.json', ' data-groups="l1"'), '',
    kgTables.split('\n## ').shift(), '',
  ].join('\n'));
  const lab = new Map(kgModel.nodes.map(n => [n.id, n.label]));
  const groupOf = new Map(kgModel.nodes.map(n => [n.id, n.group]));
  const gl = new Map(kgModel.groups.map(g => [g.id, g.label]));
  const name = id => (lab.get(id) && lab.get(id) !== id ? `${lab.get(id)} (\`${id}\`)` : `\`${id}\``);
  kgModel.groups.forEach((g, i) => {
    const ns = kgModel.nodes.filter(n => n.group === g.id), es = kgModel.edges.filter(e => e.group === g.id);
    write(`content-kg/${g.id}.md`, fm({ title: g.label, parent: 'Content KG (smart-kg)', nav_order: i + 1 }) + [
      `# ${g.label}`, '',
      view('/assets/kg/content-kg.json', ` data-groups="${g.id}" data-attrs="on"`), '',
      ...groupTables({ ...g, label: 'Tables' }, ns, es, { h: n => '#'.repeat(2 + n), name, gl, groupOf }), '',
    ].join('\n'));
  });
} catch (e) {
  kgNote = `smart-kg could not be read: ${e.message}`;
  console.error(kgNote);
  write('content-kg/index.md', fm({ title: 'Content KG (smart-kg)', nav_order: 3 }) + `# The content KG\n\n{: .warning }\n${kgNote}\n`);
}

// ---------- proposals and home ----------
for (const f of existsSync(join(ROOT, 'proposals')) ? readdirSync(join(ROOT, 'proposals')).filter(f => f.endsWith('.md')) : []) {
  const text = readFileSync(join(ROOT, 'proposals', f), 'utf8');
  const title = (text.match(/^# (.+)$/m) || [, f])[1];
  write(`proposals/${f}`, fm({ title, parent: 'Proposals' }) + text);
}
write('proposals/index.md', fm({ title: 'Proposals', nav_order: 4, has_children: true }) + '# Proposals\n\nProposals for the framework. Nothing in them is agreed until a human decides.\n');

write('index.md', fm({ title: 'Home', nav_order: 1 }) + [
  '# SMART evals', '',
  'The evaluation framework for WHO SMART Guidelines work: how agents, content and the machinery that checks ' +
  'them are evaluated. This site shows the framework\'s graph and the content graphs it evaluates, and what a ' +
  'change adds to them, so a human can decide each change.', '',
  '| Page | Shows |', '|---|---|',
  '| [Eval KG](eval-kg/) | The eval KG schema as a graph and as tables: overlay, before and after, by tier |',
  '| [Glossary](eval-kg/glossary.html) | The framework\'s terms and the eval KG\'s concepts |',
  '| [Review the changes](eval-kg/review/) | One card per change awaiting a decision, the gold records, the checks |',
  '| [Content KG](content-kg/) | The smart-kg layers L1 to L3, read from smart-kg, filterable by layer, with what is new |',
  '| [Proposals](proposals/) | Proposals for the framework |', '',
  `Built ${built}. Eval KG: ${evalLabels.base} → ${evalLabels.head}.` + (kgNote ? ` ${kgNote}` : ''), '',
].join('\n'));

console.log(`wrote ${OUT}\nthen: cd ${OUT} && bundle exec jekyll build --config _config.chrome.yml,_config.yml`);

// The chrome at the ref tools/site-chrome.json pins, fetched once into .cache/ (sparse, that directory only).
function fetchChrome() {
  const pin = JSON.parse(readFileSync(join(ROOT, 'tools/site-chrome.json'), 'utf8'));
  const dir = join(ROOT, '.cache/site-chrome', pin.ref);
  const at = join(dir, pin.path);
  if (existsSync(join(at, '_config.yml'))) return at;
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const git = (...a) => execFileSync('git', a, { cwd: dir, stdio: ['ignore', 'ignore', 'inherit'] });
  git('init', '-q');
  git('remote', 'add', 'origin', `https://github.com/${pin.repo}.git`);
  git('sparse-checkout', 'set', pin.path);
  git('fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', pin.ref);
  git('-c', 'core.autocrlf=false', 'checkout', '-q', 'FETCH_HEAD');
  if (!existsSync(join(at, '_config.yml'))) throw new Error(`no ${pin.path}/_config.yml in ${pin.repo}@${pin.ref}`);
  return at;
}
