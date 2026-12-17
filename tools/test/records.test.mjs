// Every schema change is claimed by one complete record, and every addition is shown by a gold record or
// a caught seeded defect. A decision is only ever read, never written.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkRecords } from '../lib/records.mjs';

const empty = { classes: {}, links: {}, invariants: {} };
const schema = {
  classes: {
    Fixture: { definition: 'An example.', attributes: {
      kind: { type: 'enum', values: ['good', 'seeded-defect'], required: true, definition: 'Role.' } } },
  },
  links: { MUTATED_FROM: { from: ['Fixture'], to: ['Fixture'], max: '1', definition: 'Lineage.' } },
  invariants: { 'INV-1': { definition: 'A seeded defect has a lineage.',
    rule: { kind: 'requires-link', class: 'Fixture', when: { kind: 'seeded-defect' }, link: 'MUTATED_FROM', min: 1 } } },
};
const graph = { nodes: [{ id: 'F:g', type: 'Fixture', attrs: { kind: 'good' } }, { id: 'F:s', type: 'Fixture', attrs: { kind: 'seeded-defect' } }],
  links: [{ from: 'F:s', type: 'MUTATED_FROM', to: 'F:g' }] };
const defect = { name: 'no-lineage', patch: { remove_links: [{ from: 'F:s', type: 'MUTATED_FROM', to: 'F:g' }] }, expect: ['inv:INV-1'] };
const record = over => ({ id: 'E-0001', title: 'Fixtures', elements: ['class:Fixture', 'link:MUTATED_FROM', 'inv:INV-1'],
  why: 'w', without: 'x', alternatives: ['a'], decision: null, ...over });
const state = (s, records, graphs = { prep: graph }, defects = { prep: [defect] }) => ({ schema: s, records, graphs, defects });
const rules = r => r.map(f => f.rule).sort();

test('a complete, shown record passes', () => {
  assert.deepEqual(checkRecords(state(empty, []), state(schema, [record()])), []);
});

test('an unclaimed change fails', () => {
  assert.deepEqual(rules(checkRecords(state(empty, []), state(schema, []))),
    ['unclaimed:class:Fixture', 'unclaimed:inv:INV-1', 'unclaimed:link:MUTATED_FROM']);
});

test('a change claimed twice fails', () => {
  const r = checkRecords(state(empty, []), state(schema, [record(), record({ id: 'E-0002', elements: ['inv:INV-1'] })]));
  assert.deepEqual(rules(r), ['claimed-twice:inv:INV-1']);
});

test('a record without why, without or alternatives fails', () => {
  const r = checkRecords(state(empty, []), state(schema, [record({ why: '', without: undefined, alternatives: [] })]));
  assert.deepEqual(rules(r), ['incomplete:E-0001:alternatives', 'incomplete:E-0001:why', 'incomplete:E-0001:without']);
});

test('an addition no gold record uses fails', () => {
  const unused = { nodes: [{ id: 'F:g', type: 'Fixture', attrs: { kind: 'good' } }], links: [] };
  const seeded = { name: 'orphan', patch: { add_nodes: [{ id: 'F:s', type: 'Fixture', attrs: { kind: 'seeded-defect' } }] }, expect: ['inv:INV-1'] };
  const r = checkRecords(state(empty, []), state(schema, [record()], { prep: unused }, { prep: [seeded] }));
  assert.deepEqual(rules(r), ['unshown:link:MUTATED_FROM']);
});

test('a widened value set is shown only by a new value', () => {
  const wider = structuredClone(schema);
  wider.classes.Fixture.attributes.kind.values.push('adversarial');
  const r = checkRecords(state(schema, [record({ decision: { outcome: 'accepted' } })]),
    state(wider, [record({ decision: { outcome: 'accepted' } }), record({ id: 'E-0002', elements: ['value:Fixture.kind=adversarial'] })]));
  assert.deepEqual(rules(r), ['unshown:value:Fixture.kind=adversarial']);
});

test('a rule is shown only by a seeded defect it catches', () => {
  const r = checkRecords(state(empty, []), state(schema, [record()], undefined, { prep: [] }));
  assert.deepEqual(rules(r), ['unshown:inv:INV-1']);
});

test('an open record claiming what did not change fails; a decided one is history', () => {
  const r = checkRecords(state(schema, [record({ decision: { outcome: 'accepted' } })]),
    state(schema, [record({ decision: { outcome: 'accepted' } }), record({ id: 'E-0002', elements: ['class:Fixture'] })]));
  assert.deepEqual(rules(r), ['stale:E-0002:class:Fixture']);
});

test('a change to a decided record fails', () => {
  const r = checkRecords(state(schema, [record({ decision: { outcome: 'accepted' } })]),
    state(schema, [record({ why: 'changed', decision: { outcome: 'accepted' } })]));
  assert.deepEqual(rules(r), ['decided-record-changed:E-0001']);
});

test('removals and changes need a record but no example', () => {
  const smaller = structuredClone(schema);
  delete smaller.invariants['INV-1'];
  smaller.classes.Fixture.definition = 'A test example.';
  const r = checkRecords(state(schema, [record({ decision: { outcome: 'accepted' } })]),
    state(smaller, [record({ decision: { outcome: 'accepted' } }),
      record({ id: 'E-0002', elements: ['inv:INV-1', 'class:Fixture'] })], undefined, { prep: [] }));
  assert.deepEqual(r, []);
});

test('an open record carried unchanged from the base belongs to an earlier change, not to this one', () => {
  // stacked changes: E-0001 is still open on the base; this change adds E-0002 only
  const more = structuredClone(schema);
  more.classes.Sensor = { definition: 'A detector.', attributes: {} };
  const g2 = structuredClone(graph);
  g2.nodes.push({ id: 'S:1', type: 'Sensor', attrs: {} });
  const e2 = record({ id: 'E-0002', title: 'Sensors', elements: ['class:Sensor'] });
  assert.deepEqual(checkRecords(state(schema, [record()]), state(more, [record(), e2], { prep: g2 })), []);
  // but if the earlier record is edited here, it is part of this change again
  const edited = record({ why: 'reworded' });
  assert.deepEqual(rules(checkRecords(state(schema, [record()]), state(more, [edited, e2], { prep: g2 }))),
    ['stale:E-0001:class:Fixture', 'stale:E-0001:inv:INV-1', 'stale:E-0001:link:MUTATED_FROM']);
});
