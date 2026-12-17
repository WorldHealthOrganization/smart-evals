// The graph as Markdown tables: always written, so every change can be read and compared as text.
//
//   tablesMarkdown(model)    a summary, then per group: classes, attributes, links; a Status column says
//                            new, changed or removed (empty when unchanged)
//   glossaryMarkdown(model, terms)
//                            one row per class and link label, alphabetical, with its definition and group;
//                            the framework's own terms (glossary/terms.json) first

const STATUS = { added: 'new', removed: 'removed', changed: 'changed', touched: 'changed inside', same: '' };
const cell = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim();
const row = cols => `| ${cols.map(cell).join(' | ')} |`;
const table = (head, rows) => rows.length ? [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n') : '_None._';
const st = s => (STATUS[s] ? `**${STATUS[s]}**` : '');
const card = e => `${e.min}..${e.max}`;

export function tablesMarkdown(m, { heading = 2, groupLink } = {}) {
  const h = n => '#'.repeat(heading + n);
  const out = [];
  const lab = new Map(m.nodes.map(n => [n.id, n.label]));
  const groupOf = new Map(m.nodes.map(n => [n.id, n.group]));
  const gl = new Map(m.groups.map(g => [g.id, g.label]));
  const name = id => (lab.get(id) && lab.get(id) !== id ? `${lab.get(id)} (\`${id}\`)` : `\`${id}\``);

  out.push(`${h(0)} Summary`, '');
  if (m.labels.base || m.labels.head) out.push(`Compared: ${m.labels.base || '(nothing)'} → ${m.labels.head || ''}.`, '');
  const sum = list => ['added', 'changed', 'removed'].map(s => list.filter(x => x.status === s || (s === 'changed' && x.status === 'touched')).length);
  out.push(table([m.groupNoun[0].toUpperCase() + m.groupNoun.slice(1), 'Classes', 'new', 'changed', 'removed', 'Links', 'new', 'changed', 'removed'],
    [...m.groups.map(g => ({ id: g.id, label: groupLink ? `[${g.label}](${groupLink(g)})` : g.label })), ...(m.nodes.some(n => !n.group) ? [{ id: '', label: '(none)' }] : [])]
      .map(g => {
        const ns = m.nodes.filter(n => n.group === g.id), es = m.edges.filter(e => e.group === g.id);
        return [g.label, ns.length, ...sum(ns), es.length, ...sum(es)];
      })), '');

  for (const g of [...m.groups, ...(m.nodes.some(n => !n.group) ? [{ id: '', label: 'Ungrouped' }] : [])]) {
    const ns = m.nodes.filter(n => n.group === g.id), es = m.edges.filter(e => e.group === g.id);
    if (!ns.length && !es.length) continue;
    out.push(...groupTables(g, ns, es, { h, name, gl, groupOf }));
  }
  return out.join('\n');
}

export function groupTables(g, ns, es, { h, name, gl, groupOf }) {
  const out = [`${h(0)} ${g.label}`, ''];
  if (g.definition) out.push(cell(g.definition), '');
  out.push(`${h(1)} Classes`, '', table(['Class', 'Status', 'Kind', 'Definition'],
    ns.map(n => [name(n.id), st(n.status), n.kind, n.status === 'changed' && n.baseDefinition !== undefined && n.baseDefinition !== n.definition
      ? `${n.definition} _(was: ${n.baseDefinition})_` : n.definition])), '');
  out.push(`${h(1)} Attributes`, '', table(['Class', 'Attribute', 'Type', 'Status', 'Definition'],
    ns.flatMap(n => n.attrs.map(a => [name(n.id), `\`${a.name}\``,
      `${a.type}${a.required ? ' (required)' : ''}${a.values.length ? `: ${a.values.map(v => (v.status !== 'same' ? `${v.value} (${STATUS[v.status]})` : v.value)).join(', ')}` : ''}`,
      st(a.status), a.definition]))), '');
  out.push(`${h(1)} Links`, '', table(['From', 'Link', 'To', 'Cardinality', 'Status', 'Definition'],
    es.map(e => [name(e.from), `\`${e.label}\``, name(e.to) + (groupOf.get(e.to) !== undefined && groupOf.get(e.to) !== e.group ? ` _(${gl.get(groupOf.get(e.to)) || groupOf.get(e.to)})_` : ''),
      card(e), st(e.status), e.definition])), '');
  return out;
}

export function glossaryMarkdown(m, terms = []) {
  const out = [];
  if (terms.length) {
    out.push('## Terms of the framework', '', table(['Term', 'Also called', 'Definition'],
      [...terms].sort((a, b) => a.term.localeCompare(b.term)).map(t => [`**${t.term}**`, (t.also || []).join(', '), t.definition])), '');
  }
  const gl = new Map(m.groups.map(g => [g.id, g.label]));
  const live = x => x.status !== 'removed';
  const rows = [
    ...m.nodes.filter(live).map(n => ({ term: n.label, kind: 'class', group: gl.get(n.group) || '', def: n.definition, st: n.status })),
    ...Object.values(Object.groupBy(m.edges.filter(live), e => e.label)).map(es => ({
      term: es[0].label, kind: 'link', group: [...new Set(es.map(e => gl.get(e.group) || ''))].join(', '),
      def: [...new Set(es.map(e => e.definition).filter(Boolean))].join(' / '), st: es.every(e => e.status === 'added') ? 'added' : 'same' })),
  ].sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }));
  out.push(`## Concepts of the ${m.title}`, '', rows.length
    ? table(['Concept', 'Kind', m.groupNoun[0].toUpperCase() + m.groupNoun.slice(1), 'Status', 'Definition'], rows.map(r => [`**${r.term}**`, r.kind, r.group, st(r.st), r.def || '_no definition yet_']))
    : '_The schema is empty: no concepts yet. Each reviewed change adds its own._', '');
  return out.join('\n');
}
