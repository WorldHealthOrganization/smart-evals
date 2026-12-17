// Reads one state of a smart-evals repository, from a directory or from a git ref:
//
//   schema/schema.json                       the schema (an empty one if absent)
//   changes/<id>.json                        change records
//   calibration/<slice>/graph.json           a gold record
//   calibration/<slice>/defects/<name>.json  its seeded defects
//
// Returns { schema, records, graphs: { slice: graph }, defects: { slice: [defect] } }.

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { normalise } from './validate.mjs';

function dirSource(root) {
  return {
    read: p => (existsSync(join(root, p)) ? readFileSync(join(root, p), 'utf8') : null),
    list: (p, kind) => {
      if (!existsSync(join(root, p))) return [];
      return readdirSync(join(root, p), { withFileTypes: true })
        .filter(e => (kind === 'dir' ? e.isDirectory() : e.isFile())).map(e => e.name).sort();
    },
  };
}

function refSource(root, ref) {
  const git = args => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  return {
    read: p => { try { return git(['show', `${ref}:${p}`]); } catch { return null; } },
    list: (p, kind) => {
      let txt;
      try { txt = git(['ls-tree', ref, '--', `${p}/`]); } catch { return []; }
      return txt.split('\n').filter(Boolean).map(line => {
        const [meta, path] = line.split('\t');
        return { type: meta.split(' ')[1], name: path.split('/').pop() };
      }).filter(e => (kind === 'dir' ? e.type === 'tree' : e.type === 'blob')).map(e => e.name).sort();
    },
  };
}

function load(src) {
  const json = p => { const t = src.read(p); return t === null ? null : JSON.parse(t); };
  const schema = normalise(json('schema/schema.json'));
  const records = src.list('changes', 'file').filter(f => f.endsWith('.json')).map(f => json(`changes/${f}`));
  const graphs = {}, defects = {};
  for (const slice of src.list('calibration', 'dir')) {
    const g = json(`calibration/${slice}/graph.json`);
    if (!g) continue;
    graphs[slice] = { ...g, nodes: g.nodes || [], links: g.links || [] };
    defects[slice] = src.list(`calibration/${slice}/defects`, 'file').filter(f => f.endsWith('.json'))
      .map(f => ({ name: f.replace(/\.json$/, ''), ...json(`calibration/${slice}/defects/${f}`) }));
  }
  return { schema, records, graphs, defects };
}

export const loadDir = root => load(dirSource(root));
export const loadRef = (root, ref) => load(refSource(root, ref));
