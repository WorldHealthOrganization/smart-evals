// What changed between two states of a schema, or of a gold record.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { schemaDiff, graphDiff, usage } from '../lib/diff.mjs';

const base = {
  classes: {
    Sensor: { definition: 'Detects.', attributes: {
      kind: { type: 'enum', values: ['computational'], required: true, definition: 'How.' },
      owner: { type: 'string', definition: 'Who.' } } },
    FailureMode: { definition: 'A way to fail.', attributes: {} },
  },
  links: { DETECTS: { from: ['Sensor'], to: ['FailureMode'], definition: 'Detects.' } },
  invariants: {},
};
const head = {
  classes: {
    Sensor: { definition: 'Detects.', attributes: {
      kind: { type: 'enum', values: ['computational', 'human'], required: true, definition: 'How.' } } },
    FailureMode: { definition: 'A named way to fail.', attributes: {} },
    Fixture: { definition: 'An example.', attributes: { kind: { type: 'string', definition: 'Role.' } } },
  },
  links: { DETECTS: { from: ['Sensor', 'Fixture'], to: ['FailureMode'], definition: 'Detects.' } },
  invariants: { 'INV-1': { definition: 'x', rule: { kind: 'requires-link', class: 'Fixture', link: 'DETECTS', min: 1 } } },
};

test('the empty schema diffs to everything added', () => {
  const d = schemaDiff({ classes: {}, links: {}, invariants: {} }, base);
  assert.deepEqual(d.map(c => `${c.op} ${c.element}`), [
    'added class:FailureMode', 'added class:Sensor', 'added attr:Sensor.kind', 'added attr:Sensor.owner',
    'added link:DETECTS']);
});

test('every kind of schema change is an element with an operation', () => {
  const d = schemaDiff(base, head).map(c => `${c.op} ${c.element}`);
  assert.deepEqual(d, [
    'changed class:FailureMode',
    'added class:Fixture', 'added attr:Fixture.kind',
    'removed attr:Sensor.owner',
    'added value:Sensor.kind=human',
    'added end:DETECTS:from=Fixture',
    'added inv:INV-1',
  ]);
});

test('a change says what changed', () => {
  const c = schemaDiff(base, head).find(x => x.element === 'class:FailureMode');
  assert.deepEqual(c.fields, ['definition']);
  assert.equal(c.parent, undefined);
  assert.equal(schemaDiff(base, head).find(x => x.element === 'attr:Fixture.kind').parent, 'class:Fixture');
});

test('a gold record diff lists nodes and links added, removed and changed', () => {
  const a = { nodes: [{ id: 'S:1', type: 'Sensor', attrs: { kind: 'x' } }, { id: 'F:1', type: 'FailureMode', attrs: {} }],
    links: [{ from: 'S:1', type: 'DETECTS', to: 'F:1' }] };
  const b = { nodes: [{ id: 'S:1', type: 'Sensor', attrs: { kind: 'y' } }, { id: 'F:2', type: 'FailureMode', attrs: {} }],
    links: [{ from: 'S:1', type: 'DETECTS', to: 'F:2' }] };
  const d = graphDiff(a, b);
  assert.deepEqual(d.nodes.map(n => `${n.op} ${n.id}`), ['changed S:1', 'removed F:1', 'added F:2']);
  assert.deepEqual(d.nodes[0].attrs, ['kind']);
  assert.deepEqual(d.links.map(l => `${l.op} ${l.key}`), ['removed S:1 DETECTS F:1', 'added S:1 DETECTS F:2']);
});

test('usage says which schema elements a gold record uses', () => {
  const g = { nodes: [{ id: 'S:1', type: 'Sensor', attrs: { kind: 'human' } }, { id: 'F:1', type: 'FailureMode', attrs: {} }],
    links: [{ from: 'S:1', type: 'DETECTS', to: 'F:1' }] };
  assert.deepEqual([...usage(head, g)].sort(), ['attr:Sensor.kind', 'class:FailureMode', 'class:Sensor',
    'end:DETECTS:from=Sensor', 'end:DETECTS:to=FailureMode', 'link:DETECTS', 'value:Sensor.kind=human']);
});
