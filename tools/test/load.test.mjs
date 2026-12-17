// A state of smart-evals is read from a directory or from a git ref, the same way.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { loadDir, loadRef } from '../lib/load.mjs';
import { check } from '../lib/check.mjs';

function makeRepo() {
  const root = mkdtempSync(join(tmpdir(), 'evals-'));
  const put = (p, v) => { mkdirSync(join(root, p, '..'), { recursive: true }); writeFileSync(join(root, p), JSON.stringify(v, null, 2)); };
  put('schema/schema.json', { name: 'test', version: '0.0.0', classes: {}, links: {}, invariants: {} });
  const git = (...a) => execFileSync('git', ['-C', root, ...a], { stdio: 'pipe' });
  git('init', '-q', '-b', 'main');
  git('-c', 'user.name=t', '-c', 'user.email=t@t', 'add', '-A');
  git('-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', 'empty');
  put('schema/schema.json', { name: 'test', version: '0.0.0', invariants: {}, links: {},
    classes: { FailureMode: { definition: 'A way to fail.', attributes: {} } } });
  put('changes/E-0001.json', { id: 'E-0001', title: 'Failure modes', elements: ['class:FailureMode'],
    why: 'w', without: 'x', alternatives: ['a'], decision: null });
  put('calibration/prep/graph.json', { title: 'PrEP', nodes: [{ id: 'FM:1', type: 'FailureMode', attrs: {} }], links: [] });
  put('calibration/prep/defects/unknown.json', { title: 't', patch: { add_nodes: [{ id: 'X', type: 'Judge', attrs: {} }] },
    expect: ['unknown-class:Judge'] });
  return root;
}

test('a directory and a git ref load into the same shape', () => {
  const root = makeRepo();
  try {
    const head = loadDir(root);
    assert.deepEqual(Object.keys(head.schema.classes), ['FailureMode']);
    assert.equal(head.records[0].id, 'E-0001');
    assert.equal(head.graphs.prep.nodes.length, 1);
    assert.equal(head.defects.prep[0].name, 'unknown');
    const base = loadRef(root, 'main');
    assert.deepEqual(base.schema.classes, {});
    assert.deepEqual(base.records, []);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('check passes a justified change, and fails once its example is gone', () => {
  const root = makeRepo();
  try {
    const ok = check(loadRef(root, 'main'), loadDir(root));
    assert.deepEqual(ok.failures, []);
    writeFileSync(join(root, 'calibration/prep/graph.json'), JSON.stringify({ nodes: [], links: [] }));
    const bad = check(loadRef(root, 'main'), loadDir(root));
    assert.deepEqual(bad.failures.map(f => f.rule), ['unshown:class:FailureMode']);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('check fails a gold record the schema does not license, and a seeded defect that is not caught', () => {
  const root = makeRepo();
  try {
    writeFileSync(join(root, 'calibration/prep/defects/unknown.json'), JSON.stringify({ patch: {}, expect: ['unknown-class:Judge'] }));
    writeFileSync(join(root, 'calibration/prep/graph.json'), JSON.stringify({ nodes: [
      { id: 'FM:1', type: 'FailureMode', attrs: {} }, { id: 'S:1', type: 'Sensor', attrs: {} }], links: [] }));
    const r = check(loadRef(root, 'main'), loadDir(root));
    assert.deepEqual(r.failures.map(f => f.rule).sort(), ['uncaught:prep/unknown', 'unknown-class:Sensor']);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
