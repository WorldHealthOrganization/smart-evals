// Every check on a change from base to head. The build fails on any entry in `failures`.

import { validateSchema, validateGraph, runDefect } from './validate.mjs';
import { checkRecords } from './records.mjs';

export function check(base, head) {
  const schema = validateSchema(head.schema);
  const graphs = {}, defects = {};
  for (const [slice, g] of Object.entries(head.graphs)) {
    graphs[slice] = validateGraph(head.schema, g);
    defects[slice] = (head.defects[slice] || []).map(d => runDefect(head.schema, g, d));
  }
  const records = checkRecords(base, head);
  const failures = [
    ...schema.map(f => ({ ...f, where: 'schema' })),
    ...Object.entries(graphs).flatMap(([s, fs]) => fs.map(f => ({ ...f, where: `calibration/${s}` }))),
    ...Object.entries(defects).flatMap(([s, rs]) => rs.filter(r => !r.caught).map(r => ({
      rule: `uncaught:${s}/${r.name}`, at: r.name, where: `calibration/${s}/defects`,
      message: `not caught; missing ${r.missing.join(', ') || 'an expected finding'}` }))),
    ...records.map(f => ({ ...f, where: 'changes' })),
  ];
  return { failures, schema, graphs, defects, records };
}
