// The review page: what it must show a human deciding a change. Run on the demo change set.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadDir } from '../lib/load.mjs';
import { reviewModel, renderPage } from '../lib/review.mjs';

const demo = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'demo');
const base = loadDir(join(demo, 'base')), head = loadDir(join(demo, 'head'));
const m = reviewModel(base, head, { base: 'demo base', head: 'demo head' });
const cls = name => m.schema.classes.find(c => c.name === name);

test('the schema overlay marks every class, attribute, value, link and rule', () => {
  assert.equal(cls('Fixture').status, 'added');
  assert.equal(cls('FailureMode').status, 'changed');
  assert.deepEqual(cls('FailureMode').fields, ['definition']);
  assert.equal(cls('Sensor').status, 'touched');
  assert.equal(cls('Sensor').attrs.find(a => a.name === 'owner').status, 'removed');
  const kind = cls('Sensor').attrs.find(a => a.name === 'kind');
  assert.deepEqual(kind.values.map(v => `${v.value}:${v.status}`), ['computational:same', 'human:same', 'inferential:added']);
  assert.equal(m.schema.links.find(l => l.name === 'TESTS').status, 'added');
  assert.equal(m.schema.links.find(l => l.name === 'DETECTS').status, 'same');
  assert.equal(m.schema.invariants.find(i => i.id === 'INV-1').status, 'added');
});

test('before and after come from one layout, so nothing moves', () => {
  assert.deepEqual(m.schema.classes.map(c => c.name).sort(), ['FailureMode', 'Fixture', 'Sensor']);
  assert.ok(m.schema.classes.every(c => typeof c.inBase === 'boolean' && typeof c.inHead === 'boolean'));
  assert.equal(cls('Fixture').inBase, false);
});

test('each change names its record, and each record its without, per gold record', () => {
  assert.equal(m.changes.find(c => c.element === 'class:Fixture').record, 'E-0002');
  assert.equal(m.changes.find(c => c.element === 'attr:Fixture.kind').record, 'E-0002');
  const e2 = m.records.find(r => r.id === 'E-0002');
  assert.equal(e2.open, true);
  assert.deepEqual(e2.without.prep.nodes, ['FIXTURE:quote-good', 'FIXTURE:quote-paraphrased']);
  assert.deepEqual(m.records.find(r => r.id === 'E-0004').without.prep.uncaught, ['no-lineage']);
  assert.equal(m.records.find(r => r.id === 'E-0001').open, false);
});

test('a gold record shows its own diff, its findings and its seeded defects', () => {
  const g = m.graphs.find(x => x.slice === 'prep');
  assert.deepEqual(g.diff.nodes.map(n => `${n.op} ${n.id}`), ['changed SENSOR:verbatim', 'changed FM:paraphrase',
    'added SENSOR:faithfulness', 'added FIXTURE:quote-good', 'added FIXTURE:quote-paraphrased']);
  assert.deepEqual(g.findings, []);
  assert.deepEqual(g.defects.map(d => `${d.name}:${d.caught}`), ['no-lineage:true', 'unknown-kind:true']);
  assert.ok(g.base, 'the base version is kept, to draw what was removed');
});

test('against an empty base, everything is added', () => {
  const empty = { schema: { classes: {}, links: {}, invariants: {} }, records: [], graphs: {}, defects: {} };
  const e = reviewModel(empty, head, {});
  assert.ok(e.schema.classes.every(c => c.status === 'added'));
  assert.equal(e.graphs[0].base, null);
});

test('the page is one self-contained file that carries the model', () => {
  const html = renderPage(m);
  assert.match(html, /^<!DOCTYPE html>/);
  assert.match(html, /<script type="application\/json" id="model">/);
  assert.doesNotMatch(html, /<script[^>]+src=/);
  assert.doesNotMatch(html, /<link[^>]+href="http/);
  const tricky = reviewModel(base, head, { head: '</script><b>x' });
  assert.doesNotMatch(renderPage(tricky), /<\/script><b>/);
});

// ---------- review cards: everything needed to decide one change, in one place ----------
const card = id => m.records.find(r => r.id === id);

test('a card states what each claimed element is, with its definition', () => {
  const items = card('E-0002').items;
  assert.deepEqual(items.map(i => `${i.op} ${i.element}`), ['added class:Fixture', 'added attr:Fixture.kind',
    'added attr:Fixture.note', 'added link:MUTATED_FROM', 'added link:TESTS']);
  const fixture = items.find(i => i.element === 'class:Fixture');
  assert.equal(fixture.definition, 'An example a sensor is run on, with the findings it should produce.');
  const kind = items.find(i => i.element === 'attr:Fixture.kind');
  assert.deepEqual(kind.values, ['good', 'bad', 'seeded-defect']);
  assert.equal(kind.parent, 'class:Fixture');
  const tests = items.find(i => i.element === 'link:TESTS');
  assert.deepEqual([tests.from, tests.to, tests.min, tests.max], [['Fixture'], ['Sensor'], 1, '*']);
});

test('a card for a new value gives the attribute it widens', () => {
  const [v] = card('E-0003').items;
  assert.equal(v.element, 'value:Sensor.kind=inferential');
  assert.equal(v.value, 'inferential');
  assert.equal(v.definition, 'How it detects.');
});

test('a card for a change or removal gives before and after', () => {
  const items = card('E-0005').items;
  const fm = items.find(i => i.element === 'class:FailureMode');
  assert.equal(fm.baseDefinition, 'A named way content can go wrong.');
  assert.equal(fm.definition, 'A named way content can go wrong, stated so that a sensor can look for it.');
  assert.equal(items.find(i => i.element === 'attr:Sensor.owner').op, 'removed');
  assert.equal(card('E-0005').examples, null, 'removals and changes need no example');
});

test('the example is cut from the gold record: what uses the change, and what it joins', () => {
  const ex = card('E-0002').examples.prep;
  assert.deepEqual(ex.nodes.map(n => n.id).sort(), ['FIXTURE:quote-good', 'FIXTURE:quote-paraphrased', 'SENSOR:verbatim']);
  assert.deepEqual(ex.uses.sort(), ['FIXTURE:quote-good', 'FIXTURE:quote-paraphrased']);
  assert.equal(ex.links.length, 3);
  assert.ok(ex.links.every(l => l.uses));
  const v = card('E-0003').examples.prep;
  assert.deepEqual(v.nodes.map(n => n.id), ['SENSOR:faithfulness']);
  assert.deepEqual(v.attrs, [['SENSOR:faithfulness', 'kind']]);
});

test('the example for a rule is the node it checks and the seeded defect it catches', () => {
  const ex = card('E-0004').examples.prep;
  assert.deepEqual(ex.checked, ['FIXTURE:quote-paraphrased']);
  assert.deepEqual(ex.links.map(l => l.type), ['MUTATED_FROM']);
  assert.deepEqual(ex.catches, [{ name: 'no-lineage', title: 'A seeded defect without its lineage' }]);
});

test('a card lists the failing checks that concern its change', () => {
  const broken = loadDir(join(demo, 'head'));
  broken.graphs.prep.nodes = broken.graphs.prep.nodes.filter(n => n.id !== 'SENSOR:faithfulness');
  broken.graphs.prep.links = broken.graphs.prep.links.filter(l => l.from !== 'SENSOR:faithfulness');
  const mb = reviewModel(base, broken, {});
  assert.deepEqual(mb.records.find(r => r.id === 'E-0003').failures.map(f => f.rule), ['unshown:value:Sensor.kind=inferential']);
  assert.deepEqual(mb.records.find(r => r.id === 'E-0002').failures, []);
});

test('the review page draws its schema with the same viewer as the site', () => {
  const base = loadDir(new URL('./fixtures/demo/base', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
  const head = loadDir(new URL('./fixtures/demo/head', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
  const m = reviewModel(base, head, { base: 'base', head: 'head' });
  assert.ok(m.graph.nodes.some(n => n.id === 'Fixture' && n.status === 'added'));
  const html = renderPage(m);
  assert.match(html, /window\.KgView = \{ mount/);
  assert.match(html, /\.kgv-row\.added/);
});

test('the review page can sit inside the site\'s layout, its styles scoped to it', () => {
  const base = loadDir(new URL('./fixtures/demo/base', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
  const head = loadDir(new URL('./fixtures/demo/head', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
  const part = renderPage(reviewModel(base, head, { base: 'base', head: 'head' }), { fragment: true });
  assert.doesNotMatch(part, /<!DOCTYPE|<html|<body/);
  assert.match(part, /<div class="review-page">/);
  assert.match(part, /<script type="application\/json" id="model">/);
  // every rule is under .review-page, so nothing reaches the site around it
  const css = part.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/\/\*[\s\S]*?\*\//g, '');
  const reviewCss = css.slice(css.indexOf('.review-page'));
  for (const rule of reviewCss.match(/[^{}]+(?=\{)/g)) {
    for (const sel of rule.split(',')) assert.match(sel.trim(), /^\.review-page\b/, `unscoped: ${sel.trim()}`);
  }
  assert.match(renderPage(reviewModel(base, head, {})), /^<!DOCTYPE html>[\s\S]*<body class="review-standalone">/);
});
