// Draws the review page from the model embedded in it. No dependencies, no network.
(() => {
  'use strict';
  const M = JSON.parse(document.getElementById('model').textContent);

  // ---------- small DOM helpers ----------
  const $ = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    for (const k of kids.flat(Infinity)) if (k != null && k !== false) e.append(k.nodeType ? k : String(k));
    return e;
  };
  const NS = 'http://www.w3.org/2000/svg';
  const S = (tag, attrs = {}, ...kids) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) e.setAttribute(k, v);
    for (const k of kids.flat(Infinity)) if (k != null && k !== false) e.append(k.nodeType ? k : document.createTextNode(String(k)));
    return e;
  };
  const ctx = document.createElement('canvas').getContext('2d');
  const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  const width = (s, size = 12, bold = false) => { ctx.font = `${bold ? '600 ' : ''}${size}px ${FONT}`; return ctx.measureText(s).width; };
  const opBadge = op => $('span', { class: `op ${op}` }, op);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  // ---------- routing ----------
  const graphs = M.graphs.filter(g => g.head || g.base);
  const tabs = [['changes', 'Changes'], ['schema', 'Schema'],
    ...graphs.map(g => [`cal/${g.slice}`, `Gold record: ${g.title}`]), ['checks', 'Checks']];
  const route = () => {
    const h = decodeURIComponent(location.hash.slice(1)) || 'changes';
    const [path, q] = h.split('?');
    return { path, params: new URLSearchParams(q || '') };
  };
  const go = (path, params = {}) => {
    const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v != null && v !== '')).toString();
    location.hash = path + (q ? `?${q}` : '');
  };
  const link = (text, path, params) => {
    const q = new URLSearchParams(Object.entries(params || {})).toString();
    return $('a', { href: `#${path}${q ? `?${q}` : ''}` }, text);
  };

  function header() {
    const top = document.getElementById('top');
    const fails = M.failures.length, open = M.records.filter(r => r.open).length;
    const v = x => (x ? ` (v${x})` : '');
    top.append(
      $('h1', {}, 'Schema change review', M.schemaName ? `: ${M.schemaName}` : ''),
      $('div', { class: 'sub' }, `${M.labels.base}${v(M.version.base)} → ${M.labels.head}${v(M.version.head)}`,
        $('span', { class: `badge ${fails ? 'fail' : 'ok'}` }, fails ? `${plural(fails, 'check')} failing` : 'all checks pass'),
        open ? $('span', { class: 'badge open' }, `${plural(open, 'change')} awaiting a human decision`) : null,
        M.labels.built ? ` · built ${M.labels.built}` : ''));
  }

  function render() {
    const { path, params } = route();
    const nav = document.getElementById('tabs');
    nav.replaceChildren(...tabs.map(([p, t]) => $('a', { href: `#${p}`, class: path === p ? 'on' : null }, t)));
    const main = document.getElementById('view');
    main.replaceChildren();
    if (path === 'schema') viewSchema(main, params);
    else if (path.startsWith('cal/')) viewGraph(main, graphs.find(g => `cal/${g.slice}` === path), params);
    else if (path === 'checks') viewChecks(main);
    else viewChanges(main);
  }

  // ---------- Changes: one review card per open record ----------
  function withoutSummary(r) {
    if (!r.without) return null;
    return $('ul', {}, Object.entries(r.without).map(([slice, w]) => {
      const bits = [];
      if (w.nodes.length) bits.push(plural(w.nodes.length, 'node'));
      if (w.links.length) bits.push(plural(w.links.length, 'link'));
      if (w.attrs.length) bits.push(plural(w.attrs.length, 'value'));
      const lost = bits.length ? `loses ${bits.join(', ')}` : 'loses nothing';
      const unc = w.uncaught.length ? `; the seeded defect ${w.uncaught.join(', ')} goes uncaught` : '';
      const title = graphs.find(g => g.slice === slice)?.title || slice;
      return $('li', {}, link(`${title}: ${lost}${unc}`, `cal/${slice}`, { view: 'without', record: r.id }));
    }));
  }

  const el = e => $('code', { class: 'el' }, e);
  const valuesText = vs => (vs && vs.length ? ` (one of ${vs.join(' | ')})` : '');
  function itemView(i) {
    const def = i.definition ? $('span', { class: 'def' }, i.definition) : $('span', { class: 'def missing' }, 'no definition');
    const redef = i.fields.includes('definition')
      ? $('div', { class: 'redef' }, $('span', { class: 'def-old' }, i.baseDefinition || ''), ' → ', $('span', { class: 'def-new' }, i.definition || ''))
      : null;
    let head;
    if (i.kind === 'class') {
      head = i.op === 'added' ? [$('strong', {}, i.name), ' (new class): ']
        : i.op === 'removed' ? [$('strong', {}, i.name), ' (class removed): ']
          : [$('strong', {}, i.name), ` (class; ${i.fields.join(', ')} changes)`];
    } else if (i.kind === 'attr') {
      const sig = `${i.name}: ${i.type}${i.required ? ', required' : ''}${valuesText(i.values)}`;
      head = i.op === 'added' ? [i.parent ? '' : [$('strong', {}, i.cls), ' gains '], $('strong', {}, sig), ': ']
        : i.op === 'removed' ? [$('strong', {}, i.cls), ' loses ', $('strong', { class: 'def-old' }, i.name), ': ']
          : [$('strong', {}, `${i.cls}.${i.name}`), ` (${i.fields.join(', ')} changes)`];
    } else if (i.kind === 'value') {
      head = [$('strong', {}, `${i.cls}.${i.name}`), i.op === 'added' ? ' gains the value ' : ' loses the value ',
        $('strong', {}, `"${i.value}"`), `. ${i.name}: `];
    } else if (i.kind === 'link') {
      const sig = `${i.name}: from ${i.from.join(' or ')} to ${i.to.join(' or ')} (${i.min}..${i.max} per ${i.from.join('/')})`;
      head = i.op === 'added' ? [$('strong', {}, sig), ' (new link): ']
        : i.op === 'removed' ? [$('strong', {}, i.name), ' (link removed): '] : [$('strong', {}, i.name), ` (${i.fields.join(', ')} changes)`];
    } else if (i.kind === 'end') {
      head = [$('strong', {}, i.name), i.op === 'added' ? ' may now ' : ' may no longer ', i.side === 'from' ? 'start at ' : 'end at ', $('strong', {}, i.cls), '. ', i.name, ': '];
    } else if (i.kind === 'inv') {
      head = [$('strong', {}, `Rule ${i.name}`), i.op === 'added' ? ' (new rule): ' : i.op === 'removed' ? ' (rule removed): ' : ` (${i.fields.join(', ')} changes)`];
    }
    const showDef = !(i.op === 'changed' && i.fields.includes('definition'));
    return $('li', { class: i.parent ? 'child' : null }, opBadge(i.op), head, showDef ? def : null, redef,
      i.kind === 'inv' && i.rule ? $('div', { class: 'rule' }, 'Checks: ', ruleText(i.rule)) : null, ' ', el(i.element));
  }

  function exampleView(r, slice, ex) {
    const wrap = $('div', { class: 'example' });
    wrap.append($('div', { class: 'ex-title' }, `In the gold record “${ex.title}”`));
    if (ex.nodes.length) {
      const attrsLost = new Set(ex.attrs.map(([id, a]) => `${id}\u0000${a}`));
      const lines = n => Object.entries(n.attrs || {}).map(([k, v]) => [{ text: `${k} = ${v}`, cls: attrsLost.has(`${n.id}\u0000${k}`) ? 'added' : null }]);
      const sizes = ex.nodes.map(n => ({ id: n.id, ...boxSize(n.id, `«${n.type}»`, lines(n)) }));
      const pos = layout(sizes, ex.links);
      canvas(wrap, layer => {
        for (const n of ex.nodes)
          layer.append(drawBox(pos.get(n.id), n.id, `«${n.type}»`, lines(n), ex.uses.includes(n.id) ? 'added' : ex.checked.includes(n.id) ? 'checked' : null));
        drawEdges(layer, pos, ex.links.map(l => ({ from: l.from, to: l.to, label: l.type, cls: l.uses ? 'added' : null, marker: l.uses ? 'added' : 'same' })));
      }, pos, true);
      const leg = [['added', 'uses this change']];
      if (ex.checked.length) leg.push(['checked', 'checked by the rule']);
      leg.push(['', 'what it joins']);
      legend(wrap, leg);
    }
    if (ex.catches.length) wrap.append($('div', {}, 'Catches the seeded defect ',
      ex.catches.map((c, k) => [k ? ', ' : '', $('strong', {}, c.title), ` (${c.name})`]), '.'));
    wrap.append($('div', { class: 'more' }, link('See the whole gold record without this change', `cal/${slice}`, { view: 'without', record: r.id })));
    return wrap;
  }

  function cardView(r) {
    const row = (label, ...body) => $('div', { class: 'row' }, $('div', { class: 'label' }, label), $('div', { class: 'body' }, ...body));
    const examples = Object.entries(r.examples || {});
    return $('section', { class: 'card', id: r.id },
      $('div', { class: 'card-head' }, $('span', { class: 'rid' }, r.id), $('span', { class: 'rtitle' }, r.title || ''), $('span', { class: 'badge open' }, 'open')),
      row('What it is', $('ul', { class: 'items' }, r.items.map(itemView))),
      row('Why', r.why || $('em', {}, 'missing')),
      row('The example', examples.length ? examples.map(([s, ex]) => exampleView(r, s, ex))
        : r.without ? $('em', {}, 'No gold record uses it.')
          : $('span', { class: 'muted' }, 'Removals and changes need no example. Compare ', link('before and after', 'schema', { mode: 'before' }), '.')),
      row('Without it', $('div', {}, r.without_text || $('em', {}, 'missing')), withoutSummary(r)),
      row('Alternatives', (r.alternatives || []).length ? $('ul', {}, r.alternatives.map(a => $('li', {}, a))) : $('em', {}, 'missing')),
      row('Checks', r.failures.length
        ? $('ul', { class: 'fails' }, r.failures.map(f => $('li', {}, $('code', {}, f.rule), ': ', f.message)))
        : $('span', { class: 'ok' }, '✓ All checks pass for this change.')),
      row('Your decision', $('div', {}, 'Open. Decide on the pull request: ', $('strong', {}, 'accept'), ', ', $('strong', {}, 'reject'), ' or ',
        $('strong', {}, 'amend'), ', with your reasons. Your words are copied into this record with a link, and you approve that commit.')));
  }

  function viewChanges(main) {
    const open = M.records.filter(r => r.open), done = M.records.filter(r => !r.open && !r.earlier);
    const earlier = M.records.filter(r => r.earlier);
    main.append($('h2', {}, plural(open.length, 'change') + ' awaiting a decision'));
    main.append($('p', { class: 'note' }, 'One card per change. For each, ask: is the definition clear, and is it one thing? Is the need real? Is the example real content, recorded correctly? Does what is lost without it matter? Would an alternative be simpler? The decision is yours; this page only shows it.'));
    if (!M.changes.length) main.append($('p', { class: 'note' }, 'No schema change between base and head.'));
    const claimedParent = c => c.parent && M.changes.find(p => p.element === c.parent)?.record;
    const unclaimed = M.changes.filter(c => !c.record && !claimedParent(c));
    if (unclaimed.length) main.append($('div', { class: 'banner lost' }, 'Changed, but claimed by no open record: ',
      unclaimed.map((c, i) => [i ? ', ' : '', $('code', {}, c.element)])));
    if (open.length) main.append($('nav', { class: 'cards-toc' }, open.map(r => $('a', { href: `#changes`, onclick: ev => { ev.preventDefault(); document.getElementById(r.id).scrollIntoView(); } }, `${r.id} ${r.title || ''}`))));
    for (const r of open) main.append(cardView(r));
    if (earlier.length) main.append($('p', { class: 'note' }, 'Still awaiting a decision in an earlier change, not reviewed here: ',
      earlier.map((r, i) => [i ? ', ' : '', $('strong', {}, r.id), ` ${r.title || ''}`]), '.'));
    if (done.length) {
      main.append($('details', {}, $('summary', {}, `Decided records (${done.length})`),
        $('table', {}, $('thead', {}, $('tr', {}, ['Record', 'Elements', 'Outcome', 'By', 'Date'].map(h => $('th', {}, h)))),
          $('tbody', {}, done.map(r => $('tr', {},
            $('td', {}, $('strong', {}, r.id), $('br'), r.title || ''),
            $('td', {}, (r.elements || []).map((e, i) => [i ? ', ' : '', $('code', {}, e)])),
            $('td', {}, r.decision.outcome || ''),
            $('td', {}, r.decision.by || ''),
            $('td', {}, r.decision.link ? $('a', { href: r.decision.link }, r.decision.date || 'link') : (r.decision.date || ''))))))));
    }
  }

  // ---------- layout: layered, left to right, stable across modes ----------
  function layout(nodes, edges) {
    const ids = nodes.map(n => n.id);
    const out = new Map(ids.map(i => [i, []])), inc = new Map(ids.map(i => [i, []]));
    for (const e of edges) if (e.from !== e.to && out.has(e.from) && out.has(e.to)) { out.get(e.from).push(e.to); inc.get(e.to).push(e.from); }
    // drop back edges (DFS) so ranks are defined
    const state = new Map(), fwd = new Map(ids.map(i => [i, []]));
    const visit = v => {
      state.set(v, 1);
      for (const w of out.get(v)) {
        if (state.get(w) === 1) continue;
        fwd.get(v).push(w);
        if (!state.get(w)) visit(w);
      }
      state.set(v, 2);
    };
    const starts = [...ids].sort((a, b) => inc.get(a).length - inc.get(b).length || a.localeCompare(b));
    for (const v of starts) if (!state.get(v)) visit(v);
    const rank = new Map(ids.map(i => [i, 0]));
    for (let pass = 0; pass < ids.length; pass++) {
      let moved = false;
      for (const v of ids) for (const w of fwd.get(v)) if (rank.get(w) < rank.get(v) + 1) { rank.set(w, rank.get(v) + 1); moved = true; }
      if (!moved) break;
    }
    const cols = [];
    for (const n of nodes) (cols[rank.get(n.id)] ||= []).push(n);
    for (const c of cols) if (c) c.sort((a, b) => a.id.localeCompare(b.id));
    const pos = new Map();
    for (let k = 1; k < cols.length; k++) {
      if (!cols[k]) continue;
      const idx = new Map((cols[k - 1] || []).map((n, i) => [n.id, i]));
      const bary = n => { const ps = inc.get(n.id).filter(p => idx.has(p)).map(p => idx.get(p)); return ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : Infinity; };
      cols[k].sort((a, b) => bary(a) - bary(b) || a.id.localeCompare(b.id));
    }
    let x = 0;
    for (const c of cols) {
      if (!c) continue;
      const w = Math.max(...c.map(n => n.w));
      const total = c.reduce((s, n) => s + n.h, 0) + 40 * (c.length - 1);
      let y = -total / 2;
      for (const n of c) { pos.set(n.id, { x: x + (w - n.w) / 2, y, w: n.w, h: n.h }); y += n.h + 40; }
      x += w + 140;
    }
    return pos;
  }

  // ---------- drawing ----------
  const LINE = 17, PAD = 10, HEAD = 26;
  function boxSize(title, sub, lines) {
    const w = Math.max(width(title, 13, true), sub ? width(sub) : 0, ...lines.map(l => width(l.map(p => p.text).join('')))) + 2 * PAD;
    return { w: Math.max(120, Math.ceil(w)), h: HEAD + (sub ? LINE : 0) + Math.max(1, lines.length) * LINE + 6 };
  }
  function drawBox(p, title, sub, lines, cls, tip) {
    const g = S('g', { class: `box ${cls || ''}`, transform: `translate(${p.x},${p.y})` });
    if (tip) g.append(S('title', {}, tip));
    g.append(S('rect', { class: 'frame', width: p.w, height: p.h, rx: 4 }));
    g.append(S('rect', { class: 'head', x: 1, y: 1, width: p.w - 2, height: HEAD - 2, rx: 3 }));
    g.append(S('text', { class: 'name', x: PAD, y: 18 }, title));
    let y = HEAD + 13;
    if (sub) { g.append(S('text', { class: 'type', x: PAD, y }, sub)); y += LINE; }
    g.append(S('line', { x1: 0, x2: p.w, y1: HEAD, y2: HEAD, stroke: 'var(--line)' }));
    for (const l of lines) {
      g.append(S('text', { x: PAD, y }, l.map(part => S('tspan', { class: part.cls || null }, part.text))));
      y += LINE;
    }
    return g;
  }
  function clip(p, tx, ty) {
    const cx = p.x + p.w / 2, cy = p.y + p.h / 2, dx = tx - cx, dy = ty - cy;
    if (!dx && !dy) return [cx, cy];
    const s = Math.min(Math.abs((p.w / 2) / (dx || 1e-9)), Math.abs((p.h / 2) / (dy || 1e-9)));
    return [cx + dx * s, cy + dy * s];
  }
  function drawEdges(svg, pos, edges) {
    const pairCount = new Map();
    for (const e of edges) {
      const a = pos.get(e.from), b = pos.get(e.to);
      if (!a || !b) continue;
      const key = [e.from, e.to].sort().join('\u0000');
      const k = pairCount.get(key) || 0; pairCount.set(key, k + 1);
      const g = S('g', { class: `edge ${e.cls || ''}` });
      let lx, ly, d;
      if (e.from === e.to) {
        const x = a.x + a.w, y = a.y, r = 26 + 14 * k;
        d = `M ${x - 24} ${y} C ${x - 24} ${y - r * 1.4}, ${x + r * 1.4} ${y + 22}, ${x} ${y + 22}`;
        lx = x + r * 0.5; ly = y - r * 0.6;
      } else {
        const [ax, ay] = [a.x + a.w / 2, a.y + a.h / 2], [bx, by] = [b.x + b.w / 2, b.y + b.h / 2];
        const base = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 34 * (e.from < e.to ? 1 : -1);
        const len = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / len, ny = (bx - ax) / len;
        // bend the link until it clears every other box
        const others = [...pos.entries()].filter(([id]) => id !== e.from && id !== e.to).map(([, p]) => p);
        const hits = (mx, my) => {
          const [sx, sy] = clip(a, mx, my), [tx, ty] = clip(b, mx, my);
          for (let i = 1; i < 20; i++) {
            const t = i / 20, x = (1 - t) ** 2 * sx + 2 * (1 - t) * t * mx + t * t * tx, y = (1 - t) ** 2 * sy + 2 * (1 - t) * t * my + t * t * ty;
            if (others.some(p => x > p.x - 6 && x < p.x + p.w + 6 && y > p.y - 6 && y < p.y + p.h + 6)) return true;
          }
          return false;
        };
        let off = base;
        for (const step of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6]) {
          off = base + step * 50;
          if (!hits((ax + bx) / 2 + nx * off, (ay + by) / 2 + ny * off)) break;
        }
        const mx = (ax + bx) / 2 + nx * off, my = (ay + by) / 2 + ny * off;
        const [sx, sy] = clip(a, mx, my), [tx, ty] = clip(b, mx, my);
        d = `M ${sx} ${sy} Q ${mx} ${my} ${tx} ${ty}`;
        lx = 0.25 * sx + 0.5 * mx + 0.25 * tx; ly = 0.25 * sy + 0.5 * my + 0.25 * ty;
      }
      g.append(S('path', { d, 'marker-end': `url(#arr-${e.marker || 'same'})` }));
      const tw = width(e.label, 11) + 8;
      g.append(S('rect', { class: 'lbl', x: lx - tw / 2, y: ly - 9, width: tw, height: 15, rx: 3 }));
      g.append(S('text', { x: lx, y: ly + 3, 'text-anchor': 'middle' }, e.label));
      if (e.tip) g.append(S('title', {}, e.tip));
      svg.append(g);
    }
  }
  function canvas(main, build, pos, small) {
    const svg = S('svg', { xmlns: NS });
    const defs = S('defs');
    for (const [k, c] of [['same', 'var(--muted)'], ['added', 'var(--added)'], ['removed', 'var(--removed)'], ['changed', 'var(--changed)']])
      defs.append(S('marker', { id: `arr-${k}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 9, markerHeight: 9, markerUnits: 'userSpaceOnUse', orient: 'auto-start-reverse' },
        S('path', { d: 'M 0 0 L 10 5 L 0 10 z', fill: c })));
    svg.append(defs);
    const layer = S('g');
    svg.append(layer);
    const box = $('div', { class: 'canvas' }, svg);
    main.append(box);
    build(layer);
    // fit to every box of the layout, drawn or not, so switching modes moves nothing
    for (const p of (pos ? pos.values() : [])) layer.append(S('rect', { x: p.x, y: p.y, width: p.w, height: p.h, fill: 'none', stroke: 'none' }));
    let vb;
    const fit = () => {
      const bb = layer.getBBox();
      // fit, but never enlarge past 1:1; a small diagram gets a smaller canvas
      svg.style.height = `${Math.round(Math.min(window.innerHeight * (small ? 0.45 : 0.7), Math.max(small ? 140 : 220, bb.height + 60)))}px`;
      const r = svg.getBoundingClientRect();
      const w = Math.max(bb.width + 60, r.width || 0), h = Math.max(bb.height + 60, r.height || 0);
      const sc = Math.max(w / (r.width || w), h / (r.height || h));
      const vw = (r.width || w) * sc, vh = (r.height || h) * sc;
      vb = { x: bb.x + bb.width / 2 - vw / 2, y: bb.y + bb.height / 2 - vh / 2, w: vw, h: vh };
      svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    };
    const set = () => svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
    const zoom = (f, cx, cy) => {
      cx ??= vb.x + vb.w / 2; cy ??= vb.y + vb.h / 2;
      vb = { x: cx - (cx - vb.x) * f, y: cy - (cy - vb.y) * f, w: vb.w * f, h: vb.h * f }; set();
    };
    const toSvg = ev => { const r = svg.getBoundingClientRect(); return [vb.x + (ev.clientX - r.left) / r.width * vb.w, vb.y + (ev.clientY - r.top) / r.height * vb.h]; };
    svg.addEventListener('wheel', ev => { ev.preventDefault(); const [x, y] = toSvg(ev); zoom(ev.deltaY > 0 ? 1.12 : 1 / 1.12, x, y); }, { passive: false });
    let drag = null;
    svg.addEventListener('pointerdown', ev => { drag = { x: ev.clientX, y: ev.clientY, vb: { ...vb } }; svg.classList.add('drag'); svg.setPointerCapture(ev.pointerId); });
    svg.addEventListener('pointermove', ev => {
      if (!drag) return;
      const r = svg.getBoundingClientRect();
      vb.x = drag.vb.x - (ev.clientX - drag.x) / r.width * vb.w; vb.y = drag.vb.y - (ev.clientY - drag.y) / r.height * vb.h; set();
    });
    svg.addEventListener('pointerup', () => { drag = null; svg.classList.remove('drag'); });
    box.append($('div', { class: 'zoom' },
      $('button', { onclick: () => zoom(1 / 1.25), title: 'Zoom in' }, '+'),
      $('button', { onclick: () => zoom(1.25), title: 'Zoom out' }, '−'),
      $('button', { onclick: fit, title: 'Fit' }, 'Fit')));
    requestAnimationFrame(fit);
    fit();
  }
  function legend(main, items) {
    main.append($('div', { class: 'legend' }, items.map(([cls, text]) => $('span', {}, $('i', { class: cls }), text))));
  }
  function radios(main, name, options, current, onpick) {
    main.append($('div', { class: 'controls' }, options.map(([v, t]) => $('label', {},
      $('input', { type: 'radio', name, value: v, checked: v === current ? 'checked' : null, onchange: () => onpick(v) }), t))));
  }

  // ---------- Schema ----------
  function viewSchema(main, params) {
    const mode = ['overlay', 'before', 'after'].includes(params.get('mode')) ? params.get('mode') : 'overlay';
    main.append($('h2', {}, 'The schema'));
    main.append($('p', { class: 'note' }, 'Overlay marks what the change adds, changes and removes. Before and after use the same layout, so nothing moves between them. Hover a box or a link for its definition; drag to pan, scroll to zoom.'));
    radios(main, 'mode', [['overlay', 'Overlay'], ['before', `Before (${M.labels.base})`], ['after', `After (${M.labels.head})`]], mode, v => go('schema', { mode: v }));
    if (mode === 'overlay') legend(main, [['', 'unchanged'], ['added', 'added'], ['changed', 'changed'], ['removed', 'removed']]);
    const C = M.schema.classes;
    if (!C.length) { main.append($('div', { class: 'empty' }, 'The schema is empty. The first change adds its first class.')); return; }
    const visible = x => mode === 'overlay' || (mode === 'before' ? x.inBase !== false && x.status !== 'added' : x.inHead !== false && x.status !== 'removed');
    const mark = st => (mode === 'overlay' && st !== 'same' ? st : null);
    const linesOf = (c, all) => {
      const out = [];
      for (const a of c.attrs) {
        if (!all && !visible(a)) continue;
        out.push([{ text: `${a.name}: ${a.type}${a.required ? ' [1]' : ''}`, cls: mark(a.status) }]);
        if (a.values.length) {
          const vals = a.values.filter(v => all || visible(v));
          let row = [{ text: '   ' }];
          let len = 3;
          vals.forEach((v, i) => {
            const t = (i ? ' | ' : '') + v.value;
            if (len + t.length > 44 && len > 3) { out.push(row); row = [{ text: '   ' }]; len = 3; }
            row.push({ text: t, cls: mark(v.status) || mark(a.status) });
            len += t.length;
          });
          out.push(row);
        }
      }
      return out;
    };
    const sizes = new Map(C.map(c => [c.name, { id: c.name, ...boxSize(c.name, null, linesOf(c, true)) }]));
    const pairs = [];
    for (const l of M.schema.links) for (const f of l.from) for (const t of l.to) pairs.push({ l, f, t });
    const pos = layout([...sizes.values()], pairs.map(p => ({ from: p.f.cls, to: p.t.cls })));
    canvas(main, layer => {
      const shown = new Set();
      const edges = [];
      for (const { l, f, t } of pairs) {
        const st = l.status === 'added' || l.status === 'removed' ? l.status
          : [f.status, t.status].includes('added') ? 'added' : [f.status, t.status].includes('removed') ? 'removed'
            : l.status === 'changed' ? 'changed' : 'same';
        if (!visible({ status: st, inBase: l.inBase, inHead: l.inHead })) continue;
        edges.push({ from: f.cls, to: t.cls, label: `${l.name} ${l.min}..${l.max}`, cls: mark(st), marker: mark(st) || 'same',
          tip: `${l.name}: ${l.definition || ''}` });
      }
      for (const c of C) {
        if (!visible(c)) continue;
        shown.add(c.name);
        layer.append(drawBox(pos.get(c.name), c.name, null, linesOf(c, false), mark(c.status),
          `${c.name}: ${c.definition || ''}${c.attrs.map(a => `\n${a.name}: ${a.definition || ''}`).join('')}`));
      }
      drawEdges(layer, pos, edges.filter(e => shown.has(e.from) && shown.has(e.to)));
    }, pos);

    const inv = M.schema.invariants.filter(visible);
    if (inv.length) {
      main.append($('h2', {}, 'Rules'));
      main.append($('table', {}, $('thead', {}, $('tr', {}, ['Rule', 'Definition', 'Checks'].map(h => $('th', {}, h)))),
        $('tbody', {}, inv.map(i => $('tr', {},
          $('td', {}, mark(i.status) ? opBadge(i.status) : null, $('code', {}, i.id)),
          $('td', {}, i.definition || ''),
          $('td', {}, $('code', {}, ruleText(i.rule))))))));
    }
    const redefined = [...C.filter(c => c.fields.includes('definition')).map(c => [`class:${c.name}`, c]),
      ...C.flatMap(c => c.attrs.filter(a => a.fields.includes('definition')).map(a => [`attr:${c.name}.${a.name}`, a])),
      ...M.schema.links.filter(l => l.fields.includes('definition')).map(l => [`link:${l.name}`, l]),
      ...M.schema.invariants.filter(i => i.fields.includes('definition')).map(i => [`inv:${i.id}`, i])];
    if (redefined.length) {
      main.append($('h2', {}, 'Changed definitions'));
      main.append($('table', {}, $('thead', {}, $('tr', {}, ['Element', 'Before', 'After'].map(h => $('th', {}, h)))),
        $('tbody', {}, redefined.map(([el, x]) => $('tr', {}, $('td', {}, $('code', {}, el)),
          $('td', { class: 'def-old' }, x.baseDefinition || ''), $('td', { class: 'def-new' }, x.definition || ''))))));
    }
    main.append($('details', {}, $('summary', {}, 'All definitions'),
      $('table', {}, $('thead', {}, $('tr', {}, ['Element', 'Definition'].map(h => $('th', {}, h)))),
        $('tbody', {}, [
          ...C.filter(c => c.status !== 'removed').flatMap(c => [
            $('tr', {}, $('td', {}, $('code', {}, `class:${c.name}`)), $('td', {}, c.definition || '')),
            ...c.attrs.filter(a => a.status !== 'removed').map(a => $('tr', {}, $('td', {}, $('code', {}, `attr:${c.name}.${a.name}`)), $('td', {}, a.definition || '')))]),
          ...M.schema.links.filter(l => l.status !== 'removed').map(l => $('tr', {}, $('td', {}, $('code', {}, `link:${l.name}`)), $('td', {}, l.definition || '')))]))));
  }
  function ruleText(r) {
    if (!r) return '';
    if (r.kind === 'requires-link') {
      const when = Object.entries(r.when || {}).map(([k, v]) => `${k} = ${v}`).join(', ');
      return `every ${r.class}${when ? ` with ${when}` : ''} has at least ${r.min ?? 1} ${r.direction === 'in' ? 'incoming' : 'outgoing'} ${r.link}`;
    }
    return JSON.stringify(r);
  }

  // ---------- Gold records ----------
  function viewGraph(main, g, params) {
    if (!g) { main.append($('div', { class: 'empty' }, 'No such gold record.')); return; }
    const recs = M.records.filter(r => r.open && r.without && r.without[g.slice]);
    let view = params.get('view') || 'head';
    const rec = recs.find(r => r.id === params.get('record'));
    if (view === 'without' && !rec) view = 'head';
    main.append($('h2', {}, `Gold record: ${g.title}`));
    main.append($('p', { class: 'note' }, 'Calibration content: a hand-checked graph typed by the schema. It is public and never used as hold-out.'));
    const opts = [['head', 'As recorded'], ['diff', 'Changes to this gold record'], ...recs.map(r => [`without:${r.id}`, `Without ${r.id}`])];
    const cur = view === 'without' ? `without:${rec.id}` : view;
    main.append($('div', { class: 'controls' }, $('label', {}, 'Show ', $('select', {
      onchange: ev => { const v = ev.target.value; if (v.startsWith('without:')) go(`cal/${g.slice}`, { view: 'without', record: v.slice(8) }); else go(`cal/${g.slice}`, { view: v }); },
    }, opts.map(([v, t]) => $('option', { value: v, selected: v === cur ? 'selected' : null }, t))))));

    const headNodes = g.head?.nodes || [], baseNodes = g.base?.nodes || [];
    const headIds = new Set(headNodes.map(n => n.id));
    const all = [...headNodes, ...baseNodes.filter(n => !headIds.has(n.id))];
    const baseById = new Map(baseNodes.map(n => [n.id, n]));
    const keyOf = l => `${l.from} ${l.type} ${l.to}`;
    const headKeys = new Set((g.head?.links || []).map(keyOf));
    const allLinks = [...(g.head?.links || []), ...(g.base?.links || []).filter(l => !headKeys.has(keyOf(l)))];
    const nd = new Map(g.diff.nodes.map(n => [n.id, n])), ld = new Map(g.diff.links.map(l => [l.key, l.op]));
    const w = view === 'without' ? rec.without[g.slice] : null;

    if (view === 'diff') {
      legend(main, [['', 'unchanged'], ['added', 'added'], ['changed', 'changed'], ['removed', 'removed']]);
      if (!g.diff.nodes.length && !g.diff.links.length) main.append($('div', { class: 'banner info' }, 'This gold record did not change.'));
    } else if (view === 'without') {
      legend(main, [['lost', 'lost without the change'], ['checked', 'checked by the rule']]);
      main.append($('div', { class: 'banner lost' }, `Without ${rec.id} (${rec.title || ''}): `, rec.without_text || rec.without_note || '',
        w.uncaught.length ? ` Seeded defects no longer caught: ${w.uncaught.join(', ')}.` : '',
        !w.nodes.length && !w.links.length && !w.attrs.length && !w.uncaught.length ? ' This gold record loses nothing.' : ''));
    }

    const lostLinks = new Set((w?.links || []).map(i => keyOf(g.head.links[i])));
    const lostAttrs = new Set((w?.attrs || []).map(([id, a]) => `${id}\u0000${a}`));
    const nodeLines = (n, forSize) => {
      const b = baseById.get(n.id);
      const keys = [...new Set([...Object.keys(n.attrs || {}), ...(forSize && b ? Object.keys(b.attrs || {}) : [])])];
      if (view === 'diff' && b && headIds.has(n.id)) for (const k of Object.keys(b.attrs || {})) if (!keys.includes(k)) keys.push(k);
      return keys.map(k => {
        const v = n.attrs?.[k];
        if (view === 'diff' && nd.get(n.id)?.op === 'changed' && nd.get(n.id).attrs.includes(k)) {
          const old = b?.attrs?.[k];
          return [{ text: `${k} = ` }, ...(old !== undefined ? [{ text: String(old), cls: 'removed' }] : []),
            ...(old !== undefined && v !== undefined ? [{ text: ' → ' }] : []),
            ...(v !== undefined ? [{ text: String(v), cls: 'added' }] : [])];
        }
        const val = v !== undefined ? v : b?.attrs?.[k];
        return [{ text: `${k} = ${val}`, cls: lostAttrs.has(`${n.id}\u0000${k}`) ? 'lost' : null }];
      });
    };
    const sizes = all.map(n => ({ id: n.id, ...boxSize(n.id, `«${n.type}»`, nodeLines(n, true)) }));
    const pos = layout(sizes, allLinks);
    canvas(main, layer => {
      const shown = new Set();
      for (const n of all) {
        const inHead = headIds.has(n.id);
        let cls = null;
        if (view === 'diff') cls = nd.get(n.id)?.op || null;
        else if (!inHead) continue;
        if (w) cls = w.nodes.includes(n.id) ? 'lost' : w.checked.includes(n.id) ? 'checked' : null;
        shown.add(n.id);
        layer.append(drawBox(pos.get(n.id), n.id, `«${n.type}»`, nodeLines(n, false), cls));
      }
      const edges = [];
      for (const l of allLinks) {
        const k = keyOf(l);
        let cls = null;
        if (view === 'diff') cls = ld.get(k) || null;
        else if (!headKeys.has(k)) continue;
        if (w && lostLinks.has(k)) cls = 'lost';
        edges.push({ from: l.from, to: l.to, label: cls === 'lost' ? `✕ ${l.type}` : l.type, cls,
          marker: cls === 'lost' ? 'removed' : cls === 'changed' ? 'changed' : cls || 'same' });
      }
      drawEdges(layer, pos, edges.filter(e => shown.has(e.from) && shown.has(e.to)));
    }, pos);

    main.append($('h2', {}, 'Findings on this gold record'));
    if (!g.findings.length) main.append($('p', { class: 'note' }, 'None: the schema licenses everything in it.'));
    else main.append(findingTable(g.findings));
    main.append($('h2', {}, 'Seeded defects'));
    if (!g.defects.length) main.append($('p', { class: 'note' }, 'None yet.'));
    else main.append($('table', {}, $('thead', {}, $('tr', {}, ['Defect', 'Expects', 'Result'].map(h => $('th', {}, h)))),
      $('tbody', {}, g.defects.map(d => $('tr', {},
        $('td', {}, $('strong', {}, d.name), $('br'), d.title),
        $('td', {}, d.expect.map((e, i) => [i ? ', ' : '', $('code', {}, e)])),
        $('td', {}, d.caught ? $('span', { class: 'op added' }, 'caught')
          : [$('span', { class: 'op removed' }, 'not caught'), ' missing ', d.missing.map((e, i) => [i ? ', ' : '', $('code', {}, e)])]))))));
  }

  // ---------- Checks ----------
  function findingTable(fs) {
    return $('table', {}, $('thead', {}, $('tr', {}, ['Where', 'Rule', 'At', 'Message'].map(h => $('th', {}, h)))),
      $('tbody', {}, fs.map(f => $('tr', {}, $('td', {}, f.where || ''), $('td', {}, $('code', {}, f.rule)), $('td', {}, f.at || ''), $('td', {}, f.message || '')))));
  }
  function viewChecks(main) {
    main.append($('h2', {}, 'Checks'));
    main.append($('p', { class: 'note' }, 'The schema is well formed; every gold record is licensed by it; every seeded defect is caught; every change is claimed by a complete record and shown by a gold record or a caught seeded defect.'));
    if (!M.failures.length) main.append($('div', { class: 'banner info' }, 'All checks pass.'));
    else main.append(findingTable(M.failures));
  }

  header();
  window.addEventListener('hashchange', render);
  render();
})();
