// What a gold record loses without one change, and which seeded defects go uncaught.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { without } from '../lib/without.mjs';

const head = {
  classes: {
    Sensor: { definition: 'Detects.', attributes: {
      kind: { type: 'enum', values: ['computational', 'human'], required: true, definition: 'How.' } } },
    Fixture: { definition: 'An example.', attributes: {
      kind: { type: 'enum', values: ['good', 'seeded-defect'], required: true, definition: 'Role.' } } },
  },
  links: {
    TESTS: { from: ['Fixture'], to: ['Sensor'], definition: 'Tests.' },
    MUTATED_FROM: { from: ['Fixture'], to: ['Fixture'], max: '1', definition: 'Lineage.' },
  },
  invariants: { 'INV-1': { definition: 'Lineage.', rule: { kind: 'requires-link', class: 'Fixture',
    when: { kind: 'seeded-defect' }, link: 'MUTATED_FROM', min: 1 } } },
};
const graph = {
  nodes: [
    { id: 'S:1', type: 'Sensor', attrs: { kind: 'human' } },
    { id: 'S:2', type: 'Sensor', attrs: { kind: 'computational' } },
    { id: 'F:g', type: 'Fixture', attrs: { kind: 'good' } },
    { id: 'F:s', type: 'Fixture', attrs: { kind: 'seeded-defect' } },
  ],
  links: [
    { from: 'F:g', type: 'TESTS', to: 'S:1' },
    { from: 'F:s', type: 'MUTATED_FROM', to: 'F:g' },
  ],
};
const defects = [{ name: 'no-lineage', patch: { remove_links: [{ from: 'F:s', type: 'MUTATED_FROM', to: 'F:g' }] }, expect: ['inv:INV-1'] }];
const state = { schema: head, graphs: { prep: graph }, defects: { prep: defects } };

test('without a class: its nodes, and every link touching them', () => {
  const w = without(state, { elements: ['class:Fixture', 'link:TESTS', 'link:MUTATED_FROM'] }).prep;
  assert.deepEqual(w.nodes, ['F:g', 'F:s']);
  assert.deepEqual(w.links, [0, 1]);
});

test('without a link: its links only', () => {
  const w = without(state, { elements: ['link:MUTATED_FROM'] }).prep;
  assert.deepEqual(w.nodes, []);
  assert.deepEqual(w.links, [1]);
});

test('without a value: the attributes that hold it', () => {
  const w = without(state, { elements: ['value:Sensor.kind=human'] }).prep;
  assert.deepEqual(w.attrs, [['S:1', 'kind']]);
});

test('without a rule: the seeded defects that go uncaught', () => {
  const w = without(state, { elements: ['inv:INV-1'] }).prep;
  assert.deepEqual(w.uncaught, ['no-lineage']);
  assert.deepEqual(w.nodes, []);
});

test('the rule a defect needs is the one it checks', () => {
  const w = without(state, { elements: ['value:Sensor.kind=human'] }).prep;
  assert.deepEqual(w.checked, []);
  assert.deepEqual(without(state, { elements: ['inv:INV-1'] }).prep.checked, ['F:s']);
});
