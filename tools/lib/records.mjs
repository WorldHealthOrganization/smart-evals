// The change-record check.
//
// - Every change between base and head is claimed by exactly one open record (no decision yet). Claiming a
//   class claims the attributes added or removed with it.
// - An open record has a why, a without and at least one alternative, and claims only what changed.
// - An addition is shown: a class, attribute, value, link or link end by a gold record that uses it; a rule
//   by a seeded defect it catches. Removals and changes need a record, not an example.
// - A decided record is history: it may not change or disappear.
// - Only the records added or edited in this change are checked against it; an open record carried unchanged
//   from the base belongs to an earlier change.
//
// The tools never write a decision; this only reads it.

import { schemaDiff, usage } from './diff.mjs';
import { runDefect } from './validate.mjs';

const finding = (rule, at, message) => ({ rule, at, message });
const filled = v => typeof v === 'string' && v.trim() !== '';

// The open records of this change: open, and added or edited here. An open record carried unchanged from the
// base belongs to an earlier change still awaiting its decision (stacked pull requests).
export function openInChange(base, head) {
  const before = new Map((base.records || []).map(r => [r.id, JSON.stringify(r)]));
  return (head.records || []).filter(r => !r.decision && before.get(r.id) !== JSON.stringify(r));
}

export function checkRecords(base, head) {
  const out = [];
  const diff = schemaDiff(base.schema, head.schema);
  const open = openInChange(base, head);
  const claims = el => open.filter(r => (r.elements || []).includes(el));

  for (const br of base.records || []) {
    if (!br.decision) continue;
    const hr = (head.records || []).find(r => r.id === br.id);
    if (!hr) out.push(finding(`decided-record-removed:${br.id}`, br.id, `${br.id} was decided and is gone`));
    else if (JSON.stringify(hr) !== JSON.stringify(br)) out.push(finding(`decided-record-changed:${br.id}`, br.id, `${br.id} was decided and has changed`));
  }

  const claimed = new Map();
  for (const c of diff) {
    const own = claims(c.element);
    const viaParent = c.parent ? claims(c.parent) : [];
    const all = [...new Set([...own, ...viaParent])];
    claimed.set(c.element, all.length > 0);
    if (all.length > 1) out.push(finding(`claimed-twice:${c.element}`, c.element, `${c.element} is claimed by ${all.map(r => r.id).join(', ')}`));
    if (all.length === 0 && !(c.parent && !claimed.get(c.parent)))
      out.push(finding(`unclaimed:${c.element}`, c.element, `${c.element} was ${c.op} and no open record claims it`));
  }

  const changed = new Set(diff.map(c => c.element));
  for (const r of open) {
    for (const f of ['why', 'without']) if (!filled(r[f])) out.push(finding(`incomplete:${r.id}:${f}`, r.id, `${r.id} has no ${f}`));
    if (!Array.isArray(r.alternatives) || !r.alternatives.some(filled))
      out.push(finding(`incomplete:${r.id}:alternatives`, r.id, `${r.id} lists no alternatives`));
    for (const el of r.elements || [])
      if (!changed.has(el)) out.push(finding(`stale:${r.id}:${el}`, r.id, `${r.id} claims ${el}, which did not change`));
  }

  const used = new Set();
  for (const g of Object.values(head.graphs || {})) for (const u of usage(head.schema, g)) used.add(u);
  const caughtBy = new Set();
  for (const [slice, list] of Object.entries(head.defects || {})) {
    const g = head.graphs?.[slice];
    if (!g) continue;
    for (const d of list) {
      const res = runDefect(head.schema, g, d);
      if (!res.caught) continue;
      for (const f of res.findings) if (f.rule.startsWith('inv:') && (d.expect || []).includes(f.rule)) caughtBy.add(f.rule);
    }
  }
  for (const c of diff) {
    if (c.op !== 'added') continue;
    const shown = c.element.startsWith('inv:') ? caughtBy.has(c.element) : used.has(c.element);
    if (!shown) out.push(finding(`unshown:${c.element}`, c.element,
      c.element.startsWith('inv:') ? `no seeded defect is caught by ${c.element}` : `no gold record uses ${c.element}`));
  }
  return out;
}
