// A gold record is valid only if the schema licenses everything in it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateGraph, validateSchema, applyPatch, runDefect } from '../lib/validate.mjs';

const schema = {
  classes: {
    Sensor: { definition: 'Detects one failure mode.', attributes: {
      kind: { type: 'enum', values: ['computational', 'human'], required: true, definition: 'How it detects.' },
      note: { type: 'string', definition: 'Free text.' } } },
    FailureMode: { definition: 'A named way content goes wrong.', attributes: {} },
    Fixture: { definition: 'An example a sensor is tested on.', attributes: {
      kind: { type: 'enum', values: ['good', 'seeded-defect'], required: true, definition: 'Its role.' } } },
  },
  links: {
    DETECTS: { from: ['Sensor'], to: ['FailureMode'], min: 1, max: '*', definition: 'What a sensor detects.' },
    MUTATED_FROM: { from: ['Fixture'], to: ['Fixture'], min: 0, max: '1', definition: 'The good fixture it was made from.' },
  },
  invariants: {
    'INV-1': { definition: 'A seeded defect is mutated from a good fixture.',
      rule: { kind: 'requires-link', class: 'Fixture', when: { kind: 'seeded-defect' }, link: 'MUTATED_FROM', direction: 'out', min: 1 } },
  },
};

const good = () => ({
  nodes: [
    { id: 'S:1', type: 'Sensor', attrs: { kind: 'computational' } },
    { id: 'FM:1', type: 'FailureMode', attrs: {} },
    { id: 'FX:good', type: 'Fixture', attrs: { kind: 'good' } },
    { id: 'FX:seed', type: 'Fixture', attrs: { kind: 'seeded-defect' } },
  ],
  links: [
    { from: 'S:1', type: 'DETECTS', to: 'FM:1' },
    { from: 'FX:seed', type: 'MUTATED_FROM', to: 'FX:good' },
  ],
});
const rules = g => validateGraph(schema, g).map(f => f.rule).sort();

test('a graph the schema licenses has no findings', () => {
  assert.deepEqual(validateGraph(schema, good()), []);
});

test('an empty schema rejects every node: red before green', () => {
  const empty = { classes: {}, links: {}, invariants: {} };
  assert.ok(validateGraph(empty, good()).some(f => f.rule === 'unknown-class:Sensor'));
});

test('each kind of violation is named', () => {
  const g = good();
  g.nodes.push({ id: 'X:1', type: 'Judge', attrs: {} });                       // unknown class
  g.nodes[0].attrs.colour = 'red';                                              // unknown attribute
  g.nodes[1].attrs = {};
  g.nodes[2].attrs = {};                                                        // missing required
  g.nodes.push({ id: 'S:2', type: 'Sensor', attrs: { kind: 'oracle' } });       // value not allowed
  g.links.push({ from: 'S:1', type: 'TESTS', to: 'FM:1' });                     // unknown link
  g.links.push({ from: 'FM:1', type: 'DETECTS', to: 'S:1' });                   // end not licensed
  g.links.push({ from: 'S:1', type: 'DETECTS', to: 'FM:9' });                   // dangling
  g.links.push({ from: 'FX:seed', type: 'MUTATED_FROM', to: 'FX:seed' });       // above max
  g.nodes.push({ id: 'S:1', type: 'Sensor', attrs: { kind: 'human' } });        // duplicate id
  const r = rules(g);
  for (const want of ['unknown-class:Judge', 'unknown-attr:attr:Sensor.colour', 'required:attr:Fixture.kind',
    'bad-value:attr:Sensor.kind', 'unknown-link:TESTS', 'bad-end:end:DETECTS:from=FailureMode',
    'dangling:link:DETECTS', 'card-max:link:MUTATED_FROM', 'duplicate-id', 'card-min:link:DETECTS'])
    assert.ok(r.includes(want), `missing ${want} in ${r.join(', ')}`);
});

test('an invariant is checked', () => {
  const g = good();
  g.links = g.links.filter(l => l.type !== 'MUTATED_FROM');
  assert.deepEqual(rules(g), ['inv:INV-1']);
});

test('a malformed schema is reported', () => {
  const bad = structuredClone(schema);
  bad.links.DETECTS.to = ['Outcome'];
  bad.invariants['INV-1'].rule.link = 'NOPE';
  delete bad.classes.Sensor.definition;
  const r = validateSchema(bad).map(f => f.rule).sort();
  assert.deepEqual(r, ['schema:definition:class:Sensor', 'schema:unknown-class:Outcome', 'schema:unknown-link:NOPE']);
});

test('a seeded defect is a patch on a gold record, caught when every expected finding appears', () => {
  const defect = { name: 'no-lineage', patch: { remove_links: [{ from: 'FX:seed', type: 'MUTATED_FROM', to: 'FX:good' }] },
    expect: ['inv:INV-1'] };
  const r = runDefect(schema, good(), defect);
  assert.equal(r.caught, true);
  assert.deepEqual(r.missing, []);
  const missed = runDefect(schema, good(), { ...defect, expect: ['inv:INV-2'] });
  assert.equal(missed.caught, false);
  assert.deepEqual(missed.missing, ['inv:INV-2']);
});

test('a patch can add, remove and set', () => {
  const g = applyPatch(good(), {
    remove_nodes: ['FM:1'],
    add_nodes: [{ id: 'FM:2', type: 'FailureMode', attrs: {} }],
    add_links: [{ from: 'S:1', type: 'DETECTS', to: 'FM:2' }],
    set: [{ id: 'S:1', attr: 'kind', value: 'human' }],
  });
  assert.deepEqual(g.nodes.map(n => n.id), ['S:1', 'FX:good', 'FX:seed', 'FM:2']);
  assert.ok(!g.links.some(l => l.to === 'FM:1'), 'links of a removed node go with it');
  assert.equal(g.nodes[0].attrs.kind, 'human');
});
