// The review page: a model of one change from base to head, and a self-contained HTML page drawn from it.
//
// The model holds everything a human needs to decide the change:
//   schema   every class, attribute, value, link and rule of base and head, each with a status
//            (added | removed | changed | touched | same), so overlay, before and after share one layout;
//   changes  each schema change, with the open record that claims it;
//   records  each record, with what each gold record loses without it;
//   graphs   each gold record, base and head, its diff, its findings and its seeded defects;
//   failures every failing check.

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { schemaDiff, graphDiff } from './diff.mjs';
import { normalise, validateGraph, runDefect } from './validate.mjs';
import { without } from './without.mjs';
import { check } from './check.mjs';
import { openInChange } from './records.mjs';
import { graphModel } from './graph-model.mjs';

const keys = (a, b) => [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])];

export function reviewModel(baseState, headState, labels = {}) {
  const base = { ...baseState, schema: normalise(baseState.schema) };
  const head = { ...headState, schema: normalise(headState.schema) };
  const diff = schemaDiff(base.schema, head.schema);
  const op = new Map(diff.map(c => [c.element, c]));
  const status = el => op.get(el)?.op || 'same';
  const open = openInChange(base, head);
  const claimOf = c => open.find(r => (r.elements || []).includes(c.element) || (c.parent && (r.elements || []).includes(c.parent)))?.id || null;

  const classes = keys(base.schema.classes, head.schema.classes).sort().map(name => {
    const b = base.schema.classes[name], h = head.schema.classes[name];
    const el = `class:${name}`;
    const attrs = keys(b?.attributes, h?.attributes).map(a => {
      const ba = b?.attributes?.[a], ha = h?.attributes?.[a];
      const aStatus = !b || !h ? (h ? 'added' : 'removed') : status(`attr:${name}.${a}`);
      const cur = ha || ba;
      const values = cur.type === 'enum'
        ? [...new Set([...(ba?.values || []), ...(ha?.values || [])])].map(v => ({
          value: v, status: aStatus === 'added' || aStatus === 'removed' ? 'same' : status(`value:${name}.${a}=${v}`) }))
        : [];
      return { name: a, type: cur.type, required: !!cur.required, definition: cur.definition, baseDefinition: ba?.definition,
        status: aStatus, fields: op.get(`attr:${name}.${a}`)?.fields || [], values };
    });
    let st = status(el);
    if (st === 'same' && diff.some(c => c.element.startsWith(`attr:${name}.`) || c.element.startsWith(`value:${name}.`))) st = 'touched';
    return { name, inBase: !!b, inHead: !!h, status: st, fields: op.get(el)?.fields || [],
      definition: (h || b).definition, baseDefinition: b?.definition, attrs };
  });

  const links = keys(base.schema.links, head.schema.links).sort().map(name => {
    const b = base.schema.links[name], h = head.schema.links[name];
    const cur = h || b;
    const side = s => [...new Set([...(b?.[s] || []), ...(h?.[s] || [])])].map(c => ({
      cls: c, status: !b || !h ? 'same' : status(`end:${name}:${s}=${c}`) }));
    let st = status(`link:${name}`);
    if (st === 'same' && diff.some(c => c.element.startsWith(`end:${name}:`))) st = 'touched';
    return { name, inBase: !!b, inHead: !!h, status: st, fields: op.get(`link:${name}`)?.fields || [],
      definition: cur.definition, baseDefinition: b?.definition, min: cur.min ?? 0, max: cur.max ?? '*', from: side('from'), to: side('to') };
  });

  const invariants = keys(base.schema.invariants, head.schema.invariants).sort().map(id => {
    const b = base.schema.invariants[id], h = head.schema.invariants[id];
    return { id, inBase: !!b, inHead: !!h, status: status(`inv:${id}`), fields: op.get(`inv:${id}`)?.fields || [],
      definition: (h || b).definition, baseDefinition: b?.definition, rule: (h || b).rule };
  });

  const added = new Set(diff.filter(c => c.op === 'added').map(c => c.element));
  const failures = check(base, head).failures;
  const records = (head.records || []).map(r => {
    const isOpen = open.some(o => o.id === r.id);
    const adds = (r.elements || []).filter(e => added.has(e));
    const w = isOpen && adds.length ? without(head, { elements: adds }) : null;
    const claimed = diff.filter(c => (r.elements || []).includes(c.element) || (c.parent && (r.elements || []).includes(c.parent)));
    const items = isOpen ? claimed.map(c => describe(c, base.schema, head.schema)) : [];
    const mine = new Set(claimed.map(c => c.element));
    return { ...r, without_text: r.without, open: isOpen, earlier: !r.decision && !isOpen, without: w, items,
      examples: w ? examplesOf(head, w, adds) : null,
      failures: isOpen ? failures.filter(f => f.rule.includes(`:${r.id}:`) || f.rule.endsWith(`:${r.id}`)
        || [...mine].some(el => f.rule.endsWith(`:${el}`))) : [] };
  });

  const slices = keys(base.graphs, head.graphs).sort();
  const graphs = slices.map(slice => {
    const b = base.graphs?.[slice] || null, h = head.graphs?.[slice] || null;
    return { slice, title: (h || b).title || slice, base: b, head: h,
      diff: graphDiff(b || undefined, h || undefined),
      findings: h ? validateGraph(head.schema, h) : [],
      defects: h ? (head.defects?.[slice] || []).map(d => {
        const r = runDefect(head.schema, h, d);
        return { name: d.name, title: d.title || d.name, expect: d.expect || [], caught: r.caught, missing: r.missing };
      }) : [] };
  });

  return {
    labels: { base: labels.base || 'base', head: labels.head || 'head', built: labels.built || '' },
    schemaName: head.schema.name || '', version: { base: base.schema.version || '', head: head.schema.version || '' },
    schema: { classes, links, invariants },
    // the same model the site's graphs are drawn from, so the review page uses the same viewer
    graph: graphModel(base.schema, head.schema, { title: head.schema.name || '', groupNoun: 'tier',
      labels: { base: labels.base || 'base', head: labels.head || 'head' }, groupLabel: g => `Tier ${String(g).replace(/^tier-/, '')}` }),
    changes: diff.map(c => ({ ...c, record: claimOf(c) })),
    records, graphs, failures,
  };
}

// One claimed element, in words a reviewer can read: its definition (before and after), and what it is.
function describe(c, baseSchema, headSchema) {
  const [kind, rest] = [c.element.slice(0, c.element.indexOf(':')), c.element.slice(c.element.indexOf(':') + 1)];
  const pick = s => {
    if (kind === 'class') return s.classes[rest];
    if (kind === 'attr' || kind === 'value') { const [cls, a] = rest.split('=')[0].split('.'); return s.classes[cls]?.attributes?.[a]; }
    if (kind === 'link') return s.links[rest];
    if (kind === 'end') return s.links[rest.split(':')[0]];
    if (kind === 'inv') return s.invariants[rest];
    return undefined;
  };
  const h = pick(headSchema), b = pick(baseSchema), cur = h || b || {};
  const item = { element: c.element, op: c.op, kind, fields: c.fields || [], parent: c.parent,
    definition: cur.definition, baseDefinition: b?.definition };
  if (kind === 'class') item.name = rest;
  if (kind === 'attr' || kind === 'value') {
    const [ca, v] = rest.split('=');
    const [cls, a] = ca.split('.');
    Object.assign(item, { cls, name: a, type: cur.type, required: !!cur.required, values: cur.values || [] });
    if (kind === 'value') item.value = v;
  }
  if (kind === 'link' || kind === 'end') {
    Object.assign(item, { name: rest.split(':')[0], from: cur.from || [], to: cur.to || [], min: cur.min ?? 0, max: cur.max ?? '*' });
    if (kind === 'end') { const [side, cls] = rest.split(':')[1].split('='); Object.assign(item, { side, cls }); }
  }
  if (kind === 'inv') Object.assign(item, { name: rest, rule: cur.rule });
  return item;
}

// The example for a change, cut from each gold record: the nodes and links that use what it adds, the nodes
// they join, and for a rule the nodes it checks and the seeded defects it catches.
function examplesOf(head, w, adds) {
  const out = {};
  const rules = adds.filter(e => e.startsWith('inv:')).map(e => head.schema.invariants[e.slice(4)]?.rule).filter(Boolean);
  for (const [slice, x] of Object.entries(w)) {
    const g = head.graphs[slice];
    const links = x.links.map(i => ({ ...g.links[i], uses: true }));
    for (const l of g.links)
      if (rules.some(r => r.link === l.type && (x.checked.includes(l.from) || x.checked.includes(l.to))) && !links.some(k => k.from === l.from && k.type === l.type && k.to === l.to))
        links.push({ ...l, uses: false });
    const ids = new Set([...x.nodes, ...x.attrs.map(([id]) => id), ...x.checked, ...links.flatMap(l => [l.from, l.to])]);
    const nodes = g.nodes.filter(n => ids.has(n.id));
    const defects = head.defects?.[slice] || [];
    const catches = x.uncaught.map(name => ({ name, title: defects.find(d => d.name === name)?.title || name }));
    if (!nodes.length && !catches.length) continue;
    out[slice] = { title: g.title || slice, nodes, links, uses: x.nodes, attrs: x.attrs, checked: x.checked, catches };
  }
  return out;
}

const here = dirname(fileURLToPath(import.meta.url));

// The page written on its own (evals.mjs page) gets what the site's theme gives it there: folio-assistant's page bar
// and the theme's typography and tables.
const STANDALONE_CSS = `body.review-standalone { margin: 0; color: #5c5962; background: #fff; font: 16px/1.5 system-ui, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial, sans-serif; }
.review-standalone .page-bar { display: flex; align-items: center; height: 60px; padding: 0 24px; background: #2d4271; color: #fff; font-weight: 600; }
.review-standalone .review-page { padding: 24px 32px; max-width: 66.5rem; }
.review-standalone h1 { color: #27262b; font-size: 2rem; font-weight: 300; line-height: 1.25; }
.review-standalone h2 { color: #27262b; font-size: 1.5rem; font-weight: 500; }
.review-standalone a { color: #7253ed; }
.review-standalone table { border-collapse: collapse; font-size: 14px; box-shadow: 0 1px 2px rgba(0,0,0,.12), 0 3px 10px rgba(0,0,0,.08); border-radius: 4px; }
.review-standalone th, .review-standalone td { padding: .5rem .75rem; border-bottom: 1px solid #eeebee; }
.review-standalone th { font-weight: 600; }
.review-standalone code { font-family: "SFMono-Regular", menlo, consolas, monospace; font-size: .75em; background: #f5f6fa; border: 1px solid #eeebee; border-radius: 4px; padding: .2em .15em; }`;

// renderPage(model)                     a self-contained HTML file
// renderPage(model, { fragment: true }) the same page as a part of another one (the site's layout): its styles,
//                                       all under .review-page, its markup, the model and the scripts
export function renderPage(model, { fragment = false } = {}) {
  const css = readFileSync(join(here, 'kg-view.css'), 'utf8') + '\n' + readFileSync(join(here, 'review.css'), 'utf8');
  const js = readFileSync(join(here, 'kg-view.js'), 'utf8') + '\n' + readFileSync(join(here, 'review-client.js'), 'utf8');
  const data = JSON.stringify(model).replace(/</g, '\\u003c');
  const part = `<style>
${css}
</style>
<div class="review-page">
<div id="review-top"></div>
<div id="review-tabs"></div>
<div id="review-view"></div>
</div>
<script type="application/json" id="model">${data}</script>
<script>
${js}
</script>
`;
  if (fragment) return part;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Schema change review</title>
<style>
${STANDALONE_CSS}
</style>
</head>
<body class="review-standalone">
<div class="page-bar">SMART evals</div>
${part}</body>
</html>
`;
}
