// Reads the smart-kg type graph (ontology/<layer>/<layer>.json) and turns it into the schema shape the
// rest of the tools use, so the same diff, tables and drawing work for the eval KG and the content KG.
//
// smart-kg is read where it lives: from GitHub at a ref (a branch, tag or commit), or from a local checkout.
// Nothing is copied into smart-evals.
//
//   class     the smart-kg class id; label = its name, group = its layer, definition = its note
//   attribute one per property; an enum when the class binds it to a value set of the layer
//   link      one per licensed edge, named "<source> <predicate> <target>" because a predicate is
//             licensed between several pairs; label = the predicate, definition = the predicate's note

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const LAYERS = ['l1', 'l2', 'l2-bpmn', 'l2-dmn', 'l3'];
export const LAYER_LABEL = { l1: 'L1', l2: 'L2', 'l2-bpmn': 'L2 BPMN', 'l2-dmn': 'L2 DMN', l3: 'L3' };

const rawUrl = (repo, ref, layer) => `https://raw.githubusercontent.com/${repo}/${ref}/ontology/${layer}/${layer}.json`;

// where: { repo, ref } for GitHub, or { dir } for a local checkout. Returns { label, layers: { l1: json, ... } }.
export async function readKg(where, layers = LAYERS) {
  const out = {};
  for (const l of layers) {
    if (where.dir) {
      const p = join(where.dir, 'ontology', l, `${l}.json`);
      if (existsSync(p)) out[l] = JSON.parse(readFileSync(p, 'utf8'));
    } else {
      const res = await fetch(rawUrl(where.repo, where.ref, l));
      if (res.status === 404) continue;
      if (!res.ok) throw new Error(`${rawUrl(where.repo, where.ref, l)}: ${res.status}`);
      out[l] = await res.json();
    }
  }
  if (!Object.keys(out).length) throw new Error(`no smart-kg layer found at ${where.dir || `${where.repo}@${where.ref}`}`);
  return { label: where.label || (where.dir ? `${where.dir} (working copy)` : `${where.repo}@${where.ref}`), layers: out };
}

export function kgToSchema(kg) {
  const schema = { name: 'SMART Guidelines KG', version: '', classes: {}, links: {}, invariants: {}, groups: {} };
  for (const [layer, j] of Object.entries(kg.layers)) {
    schema.version ||= j.schemaVersion || '';
    schema.groups[layer] = { label: LAYER_LABEL[layer] || layer, definition: j.note || '' };
    const vs = new Map((j.valueSets || []).map(v => [v.id, v]));
    const pred = new Map((j.predicates || []).map(p => [p.predicate, p]));
    for (const c of j.classes || []) {
      const attributes = {};
      for (const p of c.properties || []) {
        const set = c.valueSets?.[p] && vs.get(c.valueSets[p]);
        attributes[p] = set
          ? { type: 'enum', values: (set.codes || []).map(x => x.code), definition: `From the value set ${set.id}. ${set.note || ''}`.trim() }
          : { type: 'string', definition: '' };
      }
      schema.classes[c.id] = { label: c.name || c.id, group: layer, kind: c.kind || '', definition: c.note || '',
        note: c.propertyNote || '', attributes };
    }
    for (const e of j.edges || []) {
      const name = `${e.source} ${e.predicate}${e.qualifier ? `(${e.qualifier})` : ''} ${e.target}`;
      const p = pred.get(e.predicate);
      schema.links[name] = { from: [e.source], to: [e.target], label: e.predicate + (e.qualifier ? ` (${e.qualifier})` : ''),
        group: layer, min: 0, max: '*', definition: e.note || p?.note || '' };
    }
  }
  return schema;
}
