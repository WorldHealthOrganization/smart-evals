// One model for drawing and tabulating any schema graph, before and after a change: the eval KG
// (schema/schema.json) or the smart-kg layers (through kg-source.mjs).
//
// Every class, attribute, value and link of base and head is listed once with its status:
//   added | removed | changed | touched (only something inside it changed) | same
// so overlay, before and after can share one layout, and a table can say what is new.

import { schemaDiff } from './diff.mjs';
import { normalise } from './validate.mjs';

const keys = (a, b) => [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])];

export function graphModel(baseSchema, headSchema, info = {}) {
  const base = normalise(baseSchema), head = normalise(headSchema);
  const diff = schemaDiff(base, head);
  const op = new Map(diff.map(c => [c.element, c]));
  const status = el => op.get(el)?.op || 'same';

  const nodes = keys(base.classes, head.classes).sort().map(id => {
    const b = base.classes[id], h = head.classes[id], cur = h || b;
    const attrs = keys(b?.attributes, h?.attributes).map(a => {
      const ba = b?.attributes?.[a], ha = h?.attributes?.[a], ca = ha || ba;
      const st = !b || !h ? (h ? 'added' : 'removed') : status(`attr:${id}.${a}`);
      const values = ca.type === 'enum'
        ? [...new Set([...(ba?.values || []), ...(ha?.values || [])])].map(v => ({
          value: v, status: st === 'added' || st === 'removed' ? 'same' : status(`value:${id}.${a}=${v}`) }))
        : [];
      return { name: a, type: ca.type, required: !!ca.required, definition: ca.definition || '',
        baseDefinition: ba?.definition, status: st, values };
    });
    let st = status(`class:${id}`);
    if (st === 'same' && attrs.some(a => a.status !== 'same' || a.values.some(v => v.status !== 'same'))) st = 'touched';
    return { id, label: cur.label || id, group: cur.group ?? (cur.tier != null ? `tier-${cur.tier}` : ''), kind: cur.kind || '',
      status: st, definition: cur.definition || '', baseDefinition: b?.definition, note: cur.note || '', attrs };
  });

  const edges = [];
  for (const name of keys(base.links, head.links).sort()) {
    const b = base.links[name], h = head.links[name], cur = h || b;
    const lst = status(`link:${name}`);
    const froms = [...new Set([...(b?.from || []), ...(h?.from || [])])], tos = [...new Set([...(b?.to || []), ...(h?.to || [])])];
    // a link whose two ends list the same classes (supersedes, extends) is drawn from each class to itself;
    // the cross product would draw every pair
    const sameType = froms.length > 1 && froms.length === tos.length && froms.every(c => tos.includes(c));
    const fan = sameType ? froms.length : froms.length * tos.length;
    for (const f of froms)
      for (const t of sameType ? [f] : tos) {
        const endSt = [status(`end:${name}:from=${f}`), status(`end:${name}:to=${t}`)];
        const st = lst === 'added' || lst === 'removed' ? lst
          : endSt.includes('added') ? 'added' : endSt.includes('removed') ? 'removed' : lst;
        edges.push({ link: name, from: f, to: t, label: cur.label || name, group: cur.group ?? (cur.tier != null ? `tier-${cur.tier}` : ''),
          status: st, linkStatus: lst, fan, definition: cur.definition || '', min: cur.min ?? 0, max: cur.max ?? '*' });
      }
  }

  const groupIds = [...new Set([...nodes.map(n => n.group), ...edges.map(e => e.group)])].filter(g => g !== '');
  const groupInfo = { ...(base.groups || {}), ...(head.groups || {}) };
  const order = info.groupOrder || groupIds.sort();
  const groups = order.filter(g => groupIds.includes(g)).map(g => ({ id: g, label: groupInfo[g]?.label || info.groupLabel?.(g) || g,
    definition: groupInfo[g]?.definition || '' }));

  const count = (list, s) => list.filter(x => x.status === s).length;
  const linkList = Object.values(Object.groupBy(edges, e => e.link)).map(es => ({
    status: es.every(e => e.status === 'added') ? 'added' : es.every(e => e.status === 'removed') ? 'removed'
      : es.some(e => e.status !== 'same') ? 'changed' : 'same' }));
  return {
    title: info.title || head.name || base.name || '',
    labels: info.labels || {},
    version: { base: base.version || '', head: head.version || '' },
    groupNoun: info.groupNoun || 'group',
    groups, nodes, edges,
    summary: { classes: nodes.length, links: linkList.length,
      added: count(nodes, 'added') + count(linkList, 'added'), changed: count(nodes, 'changed') + count(nodes, 'touched') + count(linkList, 'changed'),
      removed: count(nodes, 'removed') + count(linkList, 'removed') },
  };
}
