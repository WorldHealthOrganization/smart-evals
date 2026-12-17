// What changed between two schemas, or two versions of a gold record, and which schema elements a gold
// record uses.
//
// Schema elements are named:
//   class:C   attr:C.a   value:C.a=v   link:L   end:L:from=C   end:L:to=C   inv:I
// A change is { element, op: added|removed|changed, fields?, parent? }. An attribute added or removed with its
// class has the class as parent; the values of an attribute added with it, and the ends of a link added with
// it, are part of it and not listed.

import { normalise } from './validate.mjs';

const sorted = o => Object.keys(o || {}).sort();
const union = (a, b) => [...new Set([...sorted(a), ...sorted(b)])].sort();
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const changedFields = (a, b, fields) => fields.filter(f => !same(a?.[f], b?.[f]));

export function schemaDiff(baseSchema, headSchema) {
  const base = normalise(baseSchema), head = normalise(headSchema);
  const out = [];

  for (const c of union(base.classes, head.classes)) {
    const b = base.classes[c], h = head.classes[c];
    const el = `class:${c}`;
    if (!b || !h) {
      const op = h ? 'added' : 'removed';
      out.push({ element: el, op });
      for (const a of sorted((h || b).attributes)) out.push({ element: `attr:${c}.${a}`, op, parent: el });
      continue;
    }
    const f = changedFields(b, h, ['definition']);
    if (f.length) out.push({ element: el, op: 'changed', fields: f });
    const values = [];
    for (const a of union(b.attributes, h.attributes)) {
      const ba = b.attributes?.[a], ha = h.attributes?.[a];
      const ael = `attr:${c}.${a}`;
      if (!ba || !ha) { out.push({ element: ael, op: ha ? 'added' : 'removed' }); continue; }
      const af = changedFields(ba, ha, ['type', 'required', 'definition']);
      if (af.length) out.push({ element: ael, op: 'changed', fields: af });
      const bv = ba.values || [], hv = ha.values || [];
      for (const v of [...new Set([...bv, ...hv])].sort())
        if (bv.includes(v) !== hv.includes(v)) values.push({ element: `value:${c}.${a}=${v}`, op: hv.includes(v) ? 'added' : 'removed' });
    }
    out.push(...values);
  }

  for (const l of union(base.links, head.links)) {
    const b = base.links[l], h = head.links[l];
    const el = `link:${l}`;
    if (!b || !h) { out.push({ element: el, op: h ? 'added' : 'removed' }); continue; }
    const f = changedFields(b, h, ['definition', 'min', 'max']);
    if (f.length) out.push({ element: el, op: 'changed', fields: f });
    for (const side of ['from', 'to']) {
      const bs = b[side] || [], hs = h[side] || [];
      for (const c of [...new Set([...bs, ...hs])].sort())
        if (bs.includes(c) !== hs.includes(c)) out.push({ element: `end:${l}:${side}=${c}`, op: hs.includes(c) ? 'added' : 'removed' });
    }
  }

  for (const i of union(base.invariants, head.invariants)) {
    const b = base.invariants[i], h = head.invariants[i];
    const el = `inv:${i}`;
    if (!b || !h) { out.push({ element: el, op: h ? 'added' : 'removed' }); continue; }
    const f = changedFields(b, h, ['definition', 'rule']);
    if (f.length) out.push({ element: el, op: 'changed', fields: f });
  }
  return out;
}

export const linkKey = l => `${l.from} ${l.type} ${l.to}`;

export function graphDiff(a = { nodes: [], links: [] }, b = { nodes: [], links: [] }) {
  const an = new Map((a.nodes || []).map(n => [n.id, n])), bn = new Map((b.nodes || []).map(n => [n.id, n]));
  const nodes = [];
  for (const n of a.nodes || []) {
    const m = bn.get(n.id);
    if (!m) { nodes.push({ op: 'removed', id: n.id }); continue; }
    const attrs = [...new Set([...Object.keys(n.attrs || {}), ...Object.keys(m.attrs || {})])]
      .filter(k => !same(n.attrs?.[k], m.attrs?.[k]));
    if (attrs.length || n.type !== m.type) nodes.push({ op: 'changed', id: n.id, attrs, ...(n.type !== m.type ? { type: [n.type, m.type] } : {}) });
  }
  for (const n of b.nodes || []) if (!an.has(n.id)) nodes.push({ op: 'added', id: n.id });
  const ak = new Set((a.links || []).map(linkKey)), bk = new Set((b.links || []).map(linkKey));
  const links = [
    ...(a.links || []).filter(l => !bk.has(linkKey(l))).map(l => ({ op: 'removed', key: linkKey(l) })),
    ...(b.links || []).filter(l => !ak.has(linkKey(l))).map(l => ({ op: 'added', key: linkKey(l) })),
  ];
  return { nodes, links };
}

export function usage(schema, graph) {
  const s = normalise(schema);
  const used = new Set();
  const byId = new Map((graph.nodes || []).map(n => [n.id, n]));
  for (const n of graph.nodes || []) {
    const cls = s.classes[n.type];
    if (!cls) continue;
    used.add(`class:${n.type}`);
    for (const [a, v] of Object.entries(n.attrs || {})) {
      const def = cls.attributes?.[a];
      if (!def || v === undefined || v === null || v === '') continue;
      used.add(`attr:${n.type}.${a}`);
      if (def.type === 'enum') used.add(`value:${n.type}.${a}=${v}`);
    }
  }
  for (const l of graph.links || []) {
    if (!s.links[l.type]) continue;
    used.add(`link:${l.type}`);
    const f = byId.get(l.from), t = byId.get(l.to);
    if (f) used.add(`end:${l.type}:from=${f.type}`);
    if (t) used.add(`end:${l.type}:to=${t.type}`);
  }
  return used;
}
