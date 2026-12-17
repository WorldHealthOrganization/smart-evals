// Validation of a schema, of a gold record against a schema, and of seeded defects.
//
// A finding is { rule, at, message }. `rule` names the check and the schema element, e.g.
// "unknown-class:Judge", "required:attr:Fixture.kind", "bad-end:end:DETECTS:from=FailureMode", "inv:INV-1".
// Seeded defects list the rules they expect, so the names are part of the format.

const TYPES = {
  string: v => typeof v === 'string',
  text: v => typeof v === 'string',
  uri: v => typeof v === 'string',
  boolean: v => typeof v === 'boolean',
  integer: v => Number.isInteger(v),
  date: v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v),
};

const finding = (rule, at, message) => ({ rule, at, message });
const maxOf = m => (m === undefined || m === '*' ? Infinity : Number(m));
const isEmpty = v => v === undefined || v === null || v === '';

export function emptySchema() {
  return { classes: {}, links: {}, invariants: {} };
}

export function normalise(schema) {
  const s = schema || {};
  return { ...s, classes: s.classes || {}, links: s.links || {}, invariants: s.invariants || {} };
}

export function validateSchema(schema) {
  const s = normalise(schema);
  const out = [];
  const seen = new Set();
  const add = (rule, at, message) => { if (!seen.has(rule)) { seen.add(rule); out.push(finding(rule, at, message)); } };
  const needDef = (el, def) => { if (isEmpty(def)) add(`schema:definition:${el}`, el, `${el} has no definition`); };
  const needClass = (c, at) => { if (!s.classes[c]) add(`schema:unknown-class:${c}`, at, `${at} names class ${c}, which the schema does not have`); };

  for (const [c, cls] of Object.entries(s.classes)) {
    needDef(`class:${c}`, cls.definition);
    for (const [a, attr] of Object.entries(cls.attributes || {})) {
      needDef(`attr:${c}.${a}`, attr.definition);
      if (attr.type === 'enum' && !(attr.values || []).length) add(`schema:no-values:attr:${c}.${a}`, `attr:${c}.${a}`, 'an enum with no values');
      else if (attr.type !== 'enum' && !TYPES[attr.type]) add(`schema:unknown-type:attr:${c}.${a}`, `attr:${c}.${a}`, `unknown type ${attr.type}`);
    }
  }
  for (const [l, link] of Object.entries(s.links)) {
    needDef(`link:${l}`, link.definition);
    for (const c of [...(link.from || []), ...(link.to || [])]) needClass(c, `link:${l}`);
  }
  for (const [i, inv] of Object.entries(s.invariants)) {
    needDef(`inv:${i}`, inv.definition);
    const r = inv.rule || {};
    if (r.kind !== 'requires-link') add(`schema:unknown-rule:inv:${i}`, `inv:${i}`, `unknown rule kind ${r.kind}`);
    if (r.class) needClass(r.class, `inv:${i}`);
    if (r.link && !s.links[r.link]) add(`schema:unknown-link:${r.link}`, `inv:${i}`, `inv:${i} names link ${r.link}, which the schema does not have`);
  }
  return out;
}

const matches = (node, when) => Object.entries(when || {}).every(([k, v]) => node.attrs?.[k] === v);

export function validateGraph(schema, graph) {
  const s = normalise(schema);
  const out = [];
  const byId = new Map();
  for (const n of graph.nodes || []) {
    if (byId.has(n.id)) { out.push(finding('duplicate-id', n.id, `${n.id} is used twice`)); continue; }
    byId.set(n.id, n);
  }

  for (const n of graph.nodes || []) {
    const cls = s.classes[n.type];
    if (!cls) { out.push(finding(`unknown-class:${n.type}`, n.id, `${n.id}: the schema has no class ${n.type}`)); continue; }
    const attrs = cls.attributes || {};
    for (const [a, v] of Object.entries(n.attrs || {})) {
      const def = attrs[a];
      const el = `attr:${n.type}.${a}`;
      if (!def) { out.push(finding(`unknown-attr:${el}`, n.id, `${n.id}: ${n.type} has no attribute ${a}`)); continue; }
      if (isEmpty(v)) continue;
      if (def.type === 'enum') {
        if (!(def.values || []).includes(v)) out.push(finding(`bad-value:${el}`, n.id, `${n.id}: ${a} = ${v} is not one of ${def.values.join(', ')}`));
      } else if (TYPES[def.type] && !TYPES[def.type](v)) out.push(finding(`bad-type:${el}`, n.id, `${n.id}: ${a} is not a ${def.type}`));
    }
    for (const [a, def] of Object.entries(attrs))
      if (def.required && isEmpty(n.attrs?.[a])) out.push(finding(`required:attr:${n.type}.${a}`, n.id, `${n.id}: ${a} is required`));
  }

  const outCount = new Map();
  for (const l of graph.links || []) {
    const def = s.links[l.type];
    const at = `${l.from} ${l.type} ${l.to}`;
    if (!def) { out.push(finding(`unknown-link:${l.type}`, at, `the schema has no link ${l.type}`)); continue; }
    const from = byId.get(l.from), to = byId.get(l.to);
    if (!from || !to) { out.push(finding(`dangling:link:${l.type}`, at, `${!from ? l.from : l.to} is not in the graph`)); continue; }
    if (!(def.from || []).includes(from.type)) out.push(finding(`bad-end:end:${l.type}:from=${from.type}`, at, `${l.type} may not start at a ${from.type}`));
    if (!(def.to || []).includes(to.type)) out.push(finding(`bad-end:end:${l.type}:to=${to.type}`, at, `${l.type} may not end at a ${to.type}`));
    const k = `${l.from}\u0000${l.type}`;
    outCount.set(k, (outCount.get(k) || 0) + 1);
  }
  for (const [lt, def] of Object.entries(s.links)) {
    for (const n of byId.values()) {
      if (!(def.from || []).includes(n.type)) continue;
      const c = outCount.get(`${n.id}\u0000${lt}`) || 0;
      if (c > maxOf(def.max)) out.push(finding(`card-max:link:${lt}`, n.id, `${n.id} has ${c} ${lt}, at most ${def.max}`));
      if (c < (def.min || 0)) out.push(finding(`card-min:link:${lt}`, n.id, `${n.id} has ${c} ${lt}, at least ${def.min}`));
    }
  }

  for (const [id, inv] of Object.entries(s.invariants)) {
    const r = inv.rule || {};
    if (r.kind !== 'requires-link') continue;
    for (const n of byId.values()) {
      if (n.type !== r.class || !matches(n, r.when)) continue;
      const c = (graph.links || []).filter(l => l.type === r.link && (r.direction === 'in' ? l.to === n.id : l.from === n.id)).length;
      if (c < (r.min ?? 1)) out.push(finding(`inv:${id}`, n.id, `${n.id}: ${inv.definition}`));
    }
  }
  return out;
}

const sameLink = (a, b) => a.from === b.from && a.type === b.type && a.to === b.to;

export function applyPatch(graph, patch = {}) {
  const g = structuredClone({ nodes: graph.nodes || [], links: graph.links || [] });
  const gone = new Set(patch.remove_nodes || []);
  g.nodes = g.nodes.filter(n => !gone.has(n.id));
  g.links = g.links.filter(l => !gone.has(l.from) && !gone.has(l.to) && !(patch.remove_links || []).some(r => sameLink(r, l)));
  g.nodes.push(...structuredClone(patch.add_nodes || []));
  g.links.push(...structuredClone(patch.add_links || []));
  for (const { id, attr, value } of patch.set || []) {
    const n = g.nodes.find(x => x.id === id);
    if (!n) continue;
    n.attrs = n.attrs || {};
    if (value === null) delete n.attrs[attr]; else n.attrs[attr] = value;
  }
  return g;
}

export function runDefect(schema, graph, defect) {
  const findings = validateGraph(schema, applyPatch(graph, defect.patch));
  const got = new Set(findings.map(f => f.rule));
  const expect = defect.expect || [];
  const missing = expect.filter(e => !got.has(e));
  return { name: defect.name, caught: expect.length > 0 && missing.length === 0, missing, findings };
}
