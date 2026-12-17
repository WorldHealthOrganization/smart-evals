// What each gold record loses without one change: the nodes, links and attribute values that use what the
// change adds, and the seeded defects that go uncaught. For a rule, `checked` lists the nodes it checks.
//
// Returns { <slice>: { nodes: [id], links: [index], attrs: [[id, attr]], uncaught: [defect], checked: [id] } }.

import { normalise, runDefect } from './validate.mjs';

const parse = el => {
  const [kind, rest] = [el.slice(0, el.indexOf(':')), el.slice(el.indexOf(':') + 1)];
  if (kind === 'class' || kind === 'link' || kind === 'inv') return { kind, name: rest };
  if (kind === 'attr') { const [c, a] = rest.split('.'); return { kind, cls: c, attr: a }; }
  if (kind === 'value') { const [ca, v] = rest.split('='); const [c, a] = ca.split('.'); return { kind, cls: c, attr: a, value: v }; }
  if (kind === 'end') { const [l, sv] = rest.split(':'); const [side, c] = sv.split('='); return { kind, link: l, side, cls: c }; }
  return { kind };
};

export function schemaWithout(schema, elements) {
  const s = structuredClone(normalise(schema));
  const parts = elements.map(parse);
  for (const p of parts) {
    if (p.kind === 'class') delete s.classes[p.name];
    if (p.kind === 'attr') delete s.classes[p.cls]?.attributes?.[p.attr];
    if (p.kind === 'value') {
      const a = s.classes[p.cls]?.attributes?.[p.attr];
      if (a?.values) a.values = a.values.filter(v => v !== p.value);
    }
    if (p.kind === 'link') delete s.links[p.name];
    if (p.kind === 'end' && s.links[p.link]) s.links[p.link][p.side] = (s.links[p.link][p.side] || []).filter(c => c !== p.cls);
    if (p.kind === 'inv') delete s.invariants[p.name];
  }
  for (const [i, inv] of Object.entries(s.invariants))
    if ((inv.rule?.class && !s.classes[inv.rule.class]) || (inv.rule?.link && !s.links[inv.rule.link])) delete s.invariants[i];
  return s;
}

export function without(state, record) {
  const parts = (record.elements || []).map(parse);
  const lessSchema = schemaWithout(state.schema, record.elements || []);
  const out = {};
  for (const [slice, g] of Object.entries(state.graphs || {})) {
    const byId = new Map((g.nodes || []).map(n => [n.id, n]));
    const classes = new Set(parts.filter(p => p.kind === 'class').map(p => p.name));
    const nodes = (g.nodes || []).filter(n => classes.has(n.type)).map(n => n.id);
    const lost = new Set(nodes);
    const links = [];
    (g.links || []).forEach((l, i) => {
      const f = byId.get(l.from), t = byId.get(l.to);
      const hit = lost.has(l.from) || lost.has(l.to) || parts.some(p =>
        (p.kind === 'link' && p.name === l.type) ||
        (p.kind === 'end' && p.link === l.type && (p.side === 'from' ? f : t)?.type === p.cls));
      if (hit) links.push(i);
    });
    const attrs = [];
    for (const n of g.nodes || []) {
      if (lost.has(n.id)) continue;
      for (const p of parts) {
        if (n.type !== p.cls || n.attrs?.[p.attr] === undefined) continue;
        if (p.kind === 'attr' || (p.kind === 'value' && n.attrs[p.attr] === p.value)) attrs.push([n.id, p.attr]);
      }
    }
    const checked = [];
    for (const p of parts.filter(x => x.kind === 'inv')) {
      const r = normalise(state.schema).invariants[p.name]?.rule || {};
      for (const n of g.nodes || [])
        if (n.type === r.class && Object.entries(r.when || {}).every(([k, v]) => n.attrs?.[k] === v) && !checked.includes(n.id)) checked.push(n.id);
    }
    const uncaught = (state.defects?.[slice] || [])
      .filter(d => runDefect(state.schema, g, d).caught && !runDefect(lessSchema, g, d).caught)
      .map(d => d.name);
    out[slice] = { nodes, links, attrs, uncaught, checked };
  }
  return out;
}
