import { test } from 'node:test';
import assert from 'node:assert/strict';
import { graphModel } from '../lib/graph-model.mjs';
import { tablesMarkdown, glossaryMarkdown } from '../lib/tables.mjs';
import { kgToSchema } from '../lib/kg-source.mjs';

const base = {
  classes: {
    Sensor: { tier: 1, definition: 'A detector.', attributes: { kind: { type: 'enum', values: ['computational'], definition: 'How it detects.' } } },
    FailureMode: { tier: 1, definition: 'A way to go wrong.', attributes: {} },
  },
  links: { DETECTS: { tier: 1, from: ['Sensor'], to: ['FailureMode'], min: 1, max: '*', definition: 'What it detects.' } },
};
const head = structuredClone(base);
head.classes.Sensor.attributes.kind.values.push('inferential');
head.classes.Outcome = { tier: 2, definition: 'What we care about.', attributes: {} };
head.links.PROXY_FOR = { tier: 2, from: ['Sensor'], to: ['Outcome'], definition: 'What it stands in for.' };

test('graphModel gives every class and link a status, and groups by tier', () => {
  const m = graphModel(base, head, { groupNoun: 'tier' });
  const st = Object.fromEntries(m.nodes.map(n => [n.id, n.status]));
  assert.deepEqual(st, { FailureMode: 'same', Outcome: 'added', Sensor: 'touched' });
  assert.equal(m.nodes.find(n => n.id === 'Sensor').attrs[0].values.find(v => v.value === 'inferential').status, 'added');
  assert.deepEqual(m.edges.map(e => [e.link, e.status]), [['DETECTS', 'same'], ['PROXY_FOR', 'added']]);
  assert.deepEqual(m.groups.map(g => g.id), ['tier-1', 'tier-2']);
  assert.equal(m.summary.added, 2);
});

test('the tables mark what is new', () => {
  const md = tablesMarkdown(graphModel(base, head, { groupNoun: 'tier' }));
  assert.match(md, /\| `Outcome` \| \*\*new\*\* \|/);
  assert.match(md, /inferential \(new\)/);
  assert.match(md, /\| `Sensor` \| `PROXY_FOR` \| `Outcome` \| 0\.\.\* \| \*\*new\*\* \|/);
  assert.match(md, /\| tier-1 \| 2 \| 0 \| 1 \| 0 \| 1 \| 0 \| 0 \| 0 \|/);
});

test('the glossary lists terms and concepts alphabetically, with their definitions', () => {
  const md = glossaryMarkdown(graphModel(base, head, { title: 'eval KG' }), [{ term: 'Gold record', definition: 'Checked content.' }]);
  assert.match(md, /\*\*Gold record\*\*/);
  const order = [...md.matchAll(/\*\*(FailureMode|Outcome|Sensor|DETECTS)\*\*/g)].map(x => x[1]);
  assert.deepEqual(order, ['DETECTS', 'FailureMode', 'Outcome', 'Sensor']);
  assert.match(glossaryMarkdown(graphModel({}, {}, { title: 'eval KG' })), /The schema is empty/);
});

test('kgToSchema maps smart-kg classes, value sets and licensed edges', () => {
  const s = kgToSchema({ layers: { l1: {
    schemaVersion: '3.1', note: 'Narrative.',
    valueSets: [{ id: 'dir', codes: [{ code: 'for' }, { code: 'against' }] }],
    predicates: [{ predicate: 'supportedBy', note: 'The evidence it rests on.' }],
    classes: [{ id: 'recommendation', name: 'Recommendation', kind: 'Concept', note: 'A statement.', properties: ['direction', 'statement'], valueSets: { direction: 'dir' } },
      { id: 'evidence', name: 'Evidence', note: 'Evidence.' }],
    edges: [{ predicate: 'supportedBy', source: 'recommendation', target: 'evidence' }],
  } } });
  assert.equal(s.classes.recommendation.group, 'l1');
  assert.deepEqual(s.classes.recommendation.attributes.direction.values, ['for', 'against']);
  assert.equal(s.classes.recommendation.attributes.statement.type, 'string');
  const l = s.links['recommendation supportedBy evidence'];
  assert.equal(l.label, 'supportedBy');
  assert.equal(l.definition, 'The evidence it rests on.');
});
