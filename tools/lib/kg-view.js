// Draws a schema graph from a model built by tools/lib/graph-model.mjs. One viewer for every graph of the
// site: the eval KG and the smart-kg layers. No dependencies.
//
//   <div class="kg-view" data-src="assets/kg/content-kg.json" data-groups="l1" data-attrs="off"></div>
//
// Controls: overlay / before / after; which groups (layers, tiers) to show; only what changed; focus on one
// class and its neighbours; attributes on or off. Click a class or a link for its definition.
// Added things are dashed and green, changed amber, removed red. Classes of a group that is not shown, but
// linked from one that is, are drawn faint so a cross-layer link still has an end.
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat(Infinity)) if (k != null && k !== false) e.append(k.nodeType ? k : String(k));
    return e;
  };
  const S = (tag, attrs = {}, ...kids) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) e.setAttribute(k, v);
    for (const k of kids.flat(Infinity)) if (k != null && k !== false) e.append(k.nodeType ? k : document.createTextNode(String(k)));
    return e;
  };
  const ctx = document.createElement('canvas').getContext('2d');
  const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  const textW = (s, size = 12, bold = false) => { ctx.font = `${bold ? '600 ' : ''}${size}px ${FONT}`; return ctx.measureText(s).width; };
  const MONO = 'ui-monospace, "Cascadia Mono", Consolas, Menlo, monospace';
  const monoW = s => { ctx.font = `12px ${MONO}`; return ctx.measureText(s).width; };
  const WORD = { added: 'new', removed: 'removed', changed: 'changed', touched: 'changed inside', same: '' };

  // ---------- layout: force-directed, deterministic ----------
  // Linked classes pull together, all classes push apart, then overlapping boxes are separated. The start is
  // a circle in a fixed order, so the same graph always gets the same picture.
  function layout(nodes, edges, prev) {
    const n = nodes.length;
    const P = nodes.map((v, i) => {
      const was = prev?.get(v.id);
      if (was) return { id: v.id, w: v.w, h: v.h, ghost: !!v.ghost, x: was.x + was.w / 2, y: was.y + was.h / 2, dx: 0, dy: 0 };
      const a = (2 * Math.PI * i) / Math.max(1, n);
      const r = 120 * Math.sqrt(n);
      return { id: v.id, w: v.w, h: v.h, ghost: !!v.ghost, x: r * Math.cos(a), y: r * Math.sin(a), dx: 0, dy: 0 };
    });
    const idx = new Map(P.map((p, i) => [p.id, i]));
    const pairs = new Map();
    for (const e of edges) {
      if (e.from === e.to || !idx.has(e.from) || !idx.has(e.to)) continue;
      const k = [idx.get(e.from), idx.get(e.to)].sort((a, b) => a - b).join(',');
      pairs.set(k, (pairs.get(k) || 0) + 1);
    }
    const springs = [...pairs.entries()].map(([k, c]) => { const [a, b] = k.split(',').map(Number); return { a, b, c }; });
    const avg = P.reduce((s, p) => s + p.w + p.h, 0) / Math.max(1, n) / 2;
    const density = springs.length / Math.max(1, n);
    const L = (90 + avg * 1.3) * (1 + Math.min(1, 0.18 * density));
    let temp = L * 1.5;
    // a box that only grew or shrank keeps its place: skip the forces, only separate overlaps
    const iters = prev && nodes.every(v => prev.has(v.id)) ? 0 : n > 60 ? 250 : 400;
    for (let it = 0; it < iters; it++) {
      for (const p of P) { p.dx = 0; p.dy = 0; }
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const a = P[i], b = P[j];
        let dx = a.x - b.x, dy = a.y - b.y;
        let d = Math.hypot(dx, dy);
        if (d < 1) { dx = (i - j) * 0.1 + 0.1; dy = 0.1; d = Math.hypot(dx, dy); }
        if (d > 3 * L) continue;
        const f = (L * L) / d * (a.ghost || b.ghost ? 0.35 : 1);
        a.dx += (dx / d) * f; a.dy += (dy / d) * f; b.dx -= (dx / d) * f; b.dy -= (dy / d) * f;
      }
      for (const s of springs) {
        const a = P[s.a], b = P[s.b];
        const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1;
        const f = (d * d) / L * Math.min(2, 1 + 0.25 * (s.c - 1));
        a.dx -= (dx / d) * f; a.dy -= (dy / d) * f; b.dx += (dx / d) * f; b.dy += (dy / d) * f;
      }
      for (const p of P) { p.dx -= p.x * 0.12; p.dy -= p.y * 0.18; }
      for (const p of P) {
        const d = Math.hypot(p.dx, p.dy) || 1, m = Math.min(d, temp);
        p.x += (p.dx / d) * m; p.y += (p.dy / d) * m;
      }
      temp = Math.max(2, temp * 0.985);
    }
    // separate overlapping boxes, keeping room for link labels
    const GX = 46, GY = 34;
    for (let pass = 0; pass < 200; pass++) {
      let moved = false;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const a = P[i], b = P[j];
        const ox = (a.w + b.w) / 2 + GX - Math.abs(a.x - b.x), oy = (a.h + b.h) / 2 + GY - Math.abs(a.y - b.y);
        if (ox <= 0 || oy <= 0) continue;
        moved = true;
        if (ox < oy) { const s = (a.x < b.x || (a.x === b.x && i < j) ? -1 : 1) * ox / 2; a.x += s; b.x -= s; }
        else { const s = (a.y < b.y || (a.y === b.y && i < j) ? -1 : 1) * oy / 2; a.y += s; b.y -= s; }
      }
      if (!moved) break;
    }
    return new Map(P.map(p => [p.id, { x: p.x - p.w / 2, y: p.y - p.h / 2, w: p.w, h: p.h }]));
  }

  // ---------- drawing ----------
  const LINE = 16, PAD = 9, HEAD = 34;
  function clip(p, tx, ty) {
    const cx = p.x + p.w / 2, cy = p.y + p.h / 2, dx = tx - cx, dy = ty - cy;
    if (!dx && !dy) return [cx, cy];
    const s = Math.min(Math.abs((p.w / 2) / (dx || 1e-9)), Math.abs((p.h / 2) / (dy || 1e-9)));
    return [cx + dx * s, cy + dy * s];
  }

  function mount(el, M) {
    const allGroups = M.groups.map(g => g.id);
    const want = (el.dataset.groups || '').split(',').map(s => s.trim()).filter(Boolean);
    const st = {
      mode: ['before', 'after'].includes(el.dataset.mode) ? el.dataset.mode : 'overlay',
      groups: new Set(want.length ? want.filter(g => allGroups.includes(g)) : allGroups),
      onlyChanges: false,
      attrs: el.dataset.attrs !== 'off',
      neighbours: true,
      hubs: false,
      open: new Map(),
      focus: '',
      selected: null,
    };
    const byId = new Map(M.nodes.map(n => [n.id, n]));
    // links that join many classes (created by, owned by, ...) hide the rest; they are listed, and drawn on request
    const HUB = 8;
    const hubNames = [...new Set(M.edges.filter(e => (e.fan || 1) > HUB).map(e => e.label))].sort();
    const controls = $('div', { class: 'kgv-controls' });
    const legend = $('div', { class: 'kgv-legend' });
    // fa-figure-scope: a page in folio-assistant's site chrome wraps every large SVG in its own zoomable figure,
    // and skips only those already inside one. The viewer pans and zooms itself, so it says it is one.
    const stage = $('div', { class: 'kgv-stage fa-figure-scope' });
    const details = $('div', { class: 'kgv-details' });
    el.replaceChildren(controls, legend, stage, details);
    const uid = Math.random().toString(36).slice(2, 8);
    let layoutCache = {};

    const changed = s => s !== 'same';
    const inModeOf = mode => s => mode === 'overlay' || (mode === 'before' ? s !== 'added' : s !== 'removed');
    const mark = s => (st.mode === 'overlay' && s !== 'same' ? s : null);

    function visible(mode = st.mode) {
      const inMode = inModeOf(mode);
      let nodes = M.nodes.filter(n => (st.groups.has(n.group) || !n.group) && inMode(n.status));
      let ids = new Set(nodes.map(n => n.id));
      let edges = M.edges.filter(e => inMode(e.status) && (ids.has(e.from) || ids.has(e.to)) && (st.groups.has(e.group) || ids.has(e.from))
        && (st.hubs || st.focus || (e.fan || 1) <= HUB));
      if (st.onlyChanges) {
        const keep = new Set(nodes.filter(n => changed(n.status)).map(n => n.id));
        edges = edges.filter(e => changed(e.status));
        for (const e of edges) { keep.add(e.from); keep.add(e.to); }
        nodes = nodes.filter(n => keep.has(n.id));
        ids = new Set(nodes.map(n => n.id));
      }
      if (st.focus && byId.has(st.focus)) {
        const keep = new Set([st.focus]);
        for (const e of M.edges) if (inMode(e.status)) { if (e.from === st.focus) keep.add(e.to); if (e.to === st.focus) keep.add(e.from); }
        nodes = M.nodes.filter(n => keep.has(n.id) && inMode(n.status));
        ids = new Set(nodes.map(n => n.id));
        edges = M.edges.filter(e => inMode(e.status) && (e.from === st.focus || e.to === st.focus));
      }
      // ends of links into groups that are not shown: faint
      const ghosts = new Set();
      if (st.neighbours) for (const e of edges) for (const end of [e.from, e.to]) if (!ids.has(end) && byId.has(end)) ghosts.add(end);
      if (!st.neighbours) edges = edges.filter(e => ids.has(e.from) && ids.has(e.to));
      return { nodes: [...nodes, ...[...ghosts].map(id => byId.get(id))], ghosts, edges };
    }

    // The attributes of a class as a tree: attributes, with attributes sharing a prefix (exposure_*) under
    // it, and the values of an enum under the attribute. A row that changes is highlighted; a collapsed row
    // hiding a change is tinted. A class without changes starts collapsed to one row.
    function treeRows(n, ghost, mode = st.mode) {
      if (ghost || !st.attrs) return [];
      const inMode = inModeOf(mode);
      const attrs = n.attrs.filter(a => inMode(a.status));
      if (!attrs.length) return [];
      const whole = n.status === 'added' || n.status === 'removed'; // the box already says it
      const hl = s => (mode === 'overlay' && !whole && s && s !== 'same' ? s : null);
      const prefix = a => (a.name.includes('_') ? a.name.split('_')[0] : null);
      const shared = {};
      for (const a of attrs) { const x = prefix(a); if (x) shared[x] = (shared[x] || 0) + 1; }
      const attrNode = (a, label) => {
        const vals = a.values.filter(v => inMode(v.status));
        const inner = a.status === 'same' && vals.some(v => v.status !== 'same');
        return { key: `a:${a.name}`, text: `${label}: ${a.type}${a.required ? ' [1]' : ''}`, status: hl(a.status), hides: inner,
          open: !whole && (a.status !== 'same' || inner),
          kids: vals.map(v => ({ key: `v:${a.name}=${v.value}`, text: v.value, status: a.status === 'same' ? hl(v.status) : null, kids: [] })) };
      };
      const top = [], groups = new Map();
      for (const a of attrs) {
        const x = prefix(a);
        if (x && shared[x] > 1) {
          if (!groups.has(x)) { const g = { key: `g:${x}`, text: x, status: null, kids: [], open: true }; groups.set(x, g); top.push(g); }
          groups.get(x).kids.push(attrNode(a, a.name.slice(x.length + 1)));
        } else top.push(attrNode(a, a.name));
      }
      const changedIn = k => !!(k.status || k.hides || k.kids.some(changedIn));
      for (const g of groups.values()) g.hides = g.kids.some(changedIn);
      const anyChange = top.some(changedIn);
      const root = { key: 'root', text: `${attrs.length} attribute${attrs.length === 1 ? '' : 's'}`, status: null, kids: top, root: true,
        open: n.status !== 'same' || anyChange, hides: anyChange && !whole };
      const rows = [];
      const walk = (k, guide, last) => {
        const has = k.kids.length > 0;
        const open = has && (st.open.has(`${n.id}|${k.key}`) ? st.open.get(`${n.id}|${k.key}`) : k.open);
        rows.push({ key: k.key, guide: k.root ? '' : guide + (last ? '└─ ' : '├─ '), toggle: has ? (open ? '▾ ' : '▸ ') : '',
          text: k.text + (has && !open && !k.root ? ` (${k.kids.length})` : ''),
          status: k.status, tint: !k.status && !open && mode === 'overlay' && (k.root ? k.hides : changedIn(k)), has, open });
        if (open) k.kids.forEach((c, i) => walk(c, k.root ? '' : guide + (last ? '   ' : '│  '), i === k.kids.length - 1));
      };
      walk(root, '', true);
      return rows;
    }
    const groupLabel = new Map(M.groups.map(g => [g.id, g.label]));
    function size(n, ghost, mode) {
      const rows = treeRows(n, ghost, mode);
      const sub = [groupLabel.get(n.group), n.kind].filter(Boolean).join(' · ');
      const w = Math.max(textW(n.label, 13, true), textW(sub, 11), ...rows.map(r => monoW(r.guide) + textW(r.toggle + r.text, 12))) + 2 * PAD + 4;
      return { id: n.id, ghost, w: Math.max(110, Math.ceil(w)), h: HEAD + (rows.length ? rows.length * LINE + 8 : 0), rows, sub };
    }

    function draw() {
      const V = visible();
      if (!V.nodes.length) {
        stage.replaceChildren($('div', { class: 'kgv-empty' }, M.nodes.length ? 'Nothing to show with these settings.' : 'The schema is empty: no classes yet.'));
        return;
      }
      // one layout for overlay, before and after, so nothing moves between them
      const key = JSON.stringify([[...st.groups].sort(), st.onlyChanges, st.attrs, st.neighbours, st.hubs, st.focus, [...st.open]]);
      if (layoutCache.key !== key) {
        const U = visible('overlay');
        const prev = layoutCache.keep ? layoutCache.pos : null;
        layoutCache = { key, pos: layout(U.nodes.map(n => size(n, U.ghosts.has(n.id), 'overlay')), U.edges, prev) };
      }
      const pos = layoutCache.pos;
      const sz = new Map(V.nodes.map(n => [n.id, size(n, V.ghosts.has(n.id))]));
      // merge links between the same two classes into one drawn link
      const pairs = new Map();
      for (const e of V.edges) {
        const k = `${e.from}\u0000${e.to}`;
        if (!pairs.has(k)) pairs.set(k, []);
        pairs.get(k).push(e);
      }
      const svg = S('svg', { xmlns: NS, class: 'kgv-svg' });
      const defs = S('defs');
      for (const [k, c] of [['same', '#6b7280'], ['added', '#15803d'], ['removed', '#b91c1c'], ['changed', '#b45309']])
        defs.append(S('marker', { id: `kgv-arr-${uid}-${k}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 9, markerHeight: 9, markerUnits: 'userSpaceOnUse', orient: 'auto-start-reverse' },
          S('path', { d: 'M 0 0 L 10 5 L 0 10 z', fill: c })));
      svg.append(defs);
      const layer = S('g');
      svg.append(layer);
      const shown = new Set(V.nodes.map(n => n.id));

      // links
      const seen = new Map();
      for (const es of pairs.values()) {
        const e0 = es[0], a = pos.get(e0.from), b = pos.get(e0.to);
        if (!a || !b || !shown.has(e0.from) || !shown.has(e0.to)) continue;
        const stAll = es.map(e => e.status);
        const s = stAll.every(x => x === 'added') ? 'added' : stAll.every(x => x === 'removed') ? 'removed'
          : stAll.some(x => x !== 'same') ? 'changed' : 'same';
        const cls = mark(s);
        const k2 = [e0.from, e0.to].sort().join('\u0000');
        const k = seen.get(k2) || 0; seen.set(k2, k + 1);
        const label = es.length <= 2 ? es.map(e => e.label).join(', ') : `${es.length} links`;
        const g = S('g', { class: `kgv-edge ${cls || ''} ${es.some(e => V.ghosts.has(e.from) || V.ghosts.has(e.to)) ? 'ghost' : ''}` });
        let d, lx, ly;
        if (e0.from === e0.to) {
          const x = a.x + a.w, y = a.y, r = 26 + 14 * k;
          d = `M ${x - 24} ${y} C ${x - 24} ${y - r * 1.4}, ${x + r * 1.4} ${y + 22}, ${x} ${y + 22}`;
          lx = x + r * 0.5; ly = y - r * 0.6;
        } else {
          const [ax, ay] = [a.x + a.w / 2, a.y + a.h / 2], [bx, by] = [b.x + b.w / 2, b.y + b.h / 2];
          const base = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 34 * (e0.from < e0.to ? 1 : -1);
          const len = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / len, ny = (bx - ax) / len;
          const others = [...pos.entries()].filter(([id]) => id !== e0.from && id !== e0.to && shown.has(id)).map(([, p]) => p);
          const hits = (mx, my) => {
            const [sx, sy] = clip(a, mx, my), [tx, ty] = clip(b, mx, my);
            for (let i = 1; i < 20; i++) {
              const t = i / 20, x = (1 - t) ** 2 * sx + 2 * (1 - t) * t * mx + t * t * tx, y = (1 - t) ** 2 * sy + 2 * (1 - t) * t * my + t * t * ty;
              if (others.some(p => x > p.x - 6 && x < p.x + p.w + 6 && y > p.y - 6 && y < p.y + p.h + 6)) return true;
            }
            return false;
          };
          let off = base;
          for (const step of [0, 1, -1, 2, -2, 3, -3, 4, -4]) { off = base + step * 45; if (!hits((ax + bx) / 2 + nx * off, (ay + by) / 2 + ny * off)) break; }
          const mx = (ax + bx) / 2 + nx * off, my = (ay + by) / 2 + ny * off;
          const [sx, sy] = clip(a, mx, my), [tx, ty] = clip(b, mx, my);
          d = `M ${sx} ${sy} Q ${mx} ${my} ${tx} ${ty}`;
          lx = 0.25 * sx + 0.5 * mx + 0.25 * tx; ly = 0.25 * sy + 0.5 * my + 0.25 * ty;
        }
        g.append(S('path', { d, 'marker-end': `url(#kgv-arr-${uid}-${cls || 'same'})` }));
        const tw = textW(label, 11) + 8;
        g.append(S('rect', { class: 'lbl', x: lx - tw / 2, y: ly - 9, width: tw, height: 15, rx: 3 }));
        g.append(S('text', { x: lx, y: ly + 3, 'text-anchor': 'middle' }, label));
        g.append(S('title', {}, es.map(e => `${e.label}${WORD[e.status] ? ` (${WORD[e.status]})` : ''}: ${e.definition || ''}`).join('\n')));
        g.addEventListener('click', ev => { ev.stopPropagation(); select({ edges: es }); });
        layer.append(g);
      }
      // classes, drawn over the links; the frame keeps the overlay size so nothing moves
      for (const n of V.nodes) {
        const p = pos.get(n.id), s = sz.get(n.id), ghost = V.ghosts.has(n.id);
        if (!p) continue;
        const g = S('g', { class: `kgv-box ${ghost ? 'ghost' : mark(n.status) || ''} ${st.selected?.node === n.id ? 'sel' : ''}`, transform: `translate(${p.x},${p.y})`, 'data-id': n.id });
        g.append(S('title', {}, `${n.label}${WORD[n.status] ? ` (${WORD[n.status]})` : ''}: ${n.definition || 'no definition yet'}`));
        g.append(S('rect', { class: 'frame', width: p.w, height: p.h, rx: 4 }));
        g.append(S('text', { class: 'name', x: PAD, y: 16 }, n.label));
        if (s.sub) g.append(S('text', { class: 'sub', x: PAD, y: 29 }, s.sub));
        if (s.rows.length) {
          g.append(S('line', { x1: 0, x2: p.w, y1: HEAD, y2: HEAD }));
          let y = HEAD + 4;
          for (const r of s.rows) {
            const cls = r.status || (r.tint ? 'tint' : '');
            const row = S('g', { class: `kgv-row ${cls} ${r.has ? 'toggle' : ''}` });
            if (cls) row.append(S('rect', { class: 'hl', x: 2, y, width: p.w - 4, height: LINE, rx: 2 }));
            else if (r.has) row.append(S('rect', { class: 'hit', x: 2, y, width: p.w - 4, height: LINE }));
            const gw = monoW(r.guide);
            if (r.guide) row.append(S('text', { class: 'guide', x: PAD, y: y + 12 }, r.guide));
            row.append(S('text', { class: 'item', x: PAD + gw, y: y + 12 }, r.toggle ? S('tspan', { class: 'tog' }, r.toggle) : null, r.text));
            if (r.has) row.addEventListener('click', ev => {
              ev.stopPropagation();
              st.open.set(`${n.id}|${r.key}`, !r.open);
              layoutCache.keep = true;
              refresh();
            });
            g.append(row);
            y += LINE;
          }
        }
        g.addEventListener('click', ev => { ev.stopPropagation(); select({ node: n.id }); });
        g.addEventListener('dblclick', ev => { ev.stopPropagation(); st.focus = n.id; refresh(); });
        layer.append(g);
      }
      // fit to every box of the layout, drawn or not
      for (const p of pos.values()) layer.append(S('rect', { x: p.x, y: p.y, width: p.w, height: p.h, fill: 'none', stroke: 'none' }));
      stage.replaceChildren(svg);
      panZoom(svg, layer);
    }

    function panZoom(svg, layer) {
      let vb;
      const fit = () => {
        const bb = layer.getBBox();
        const r0 = svg.getBoundingClientRect();
        const wantH = (r0.width || 900) * (bb.height + 60) / (bb.width + 60);
        svg.style.setProperty('height', `${Math.round(Math.min(window.innerHeight * 0.8, Math.max(280, wantH)))}px`, 'important');
        const r = svg.getBoundingClientRect();
        const w = Math.max(bb.width + 60, r.width || 0), h = Math.max(bb.height + 60, r.height || 0);
        const sc = Math.max(w / (r.width || w), h / (r.height || h));
        const vw = (r.width || w) * sc, vh = (r.height || h) * sc;
        vb = { x: bb.x + bb.width / 2 - vw / 2, y: bb.y + bb.height / 2 - vh / 2, w: vw, h: vh };
        set();
      };
      const set = () => svg.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
      const zoom = (f, cx, cy) => {
        cx ??= vb.x + vb.w / 2; cy ??= vb.y + vb.h / 2;
        vb = { x: cx - (cx - vb.x) * f, y: cy - (cy - vb.y) * f, w: vb.w * f, h: vb.h * f }; set();
      };
      const toSvg = ev => { const r = svg.getBoundingClientRect(); return [vb.x + (ev.clientX - r.left) / r.width * vb.w, vb.y + (ev.clientY - r.top) / r.height * vb.h]; };
      // the page scrolls over the drawing until it is clicked, or Ctrl is held
      svg.addEventListener('wheel', ev => { if (!ev.ctrlKey && !ev.metaKey && !svg.classList.contains('active')) return; ev.preventDefault(); const [x, y] = toSvg(ev); zoom(ev.deltaY > 0 ? 1.12 : 1 / 1.12, x, y); }, { passive: false });
      document.addEventListener('pointerdown', ev => { if (!svg.contains(ev.target)) svg.classList.remove('active'); });
      let drag = null, moved = false;
      svg.addEventListener('pointerdown', ev => { svg.classList.add('active'); drag = { x: ev.clientX, y: ev.clientY, vb: { ...vb } }; moved = false; });
      svg.addEventListener('pointermove', ev => {
        if (!drag) return;
        if (!moved && Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y) > 3) { moved = true; svg.setPointerCapture(ev.pointerId); svg.classList.add('drag'); }
        if (!moved) return;
        const r = svg.getBoundingClientRect();
        vb.x = drag.vb.x - (ev.clientX - drag.x) / r.width * vb.w; vb.y = drag.vb.y - (ev.clientY - drag.y) / r.height * vb.h; set();
      });
      svg.addEventListener('pointerup', () => { drag = null; svg.classList.remove('drag'); });
      svg.addEventListener('click', () => { if (!moved) select(null); });
      stage.append($('div', { class: 'kgv-zoom' },
        $('button', { type: 'button', onclick: () => zoom(1 / 1.25), title: 'Zoom in' }, '+'),
        $('button', { type: 'button', onclick: () => zoom(1.25), title: 'Zoom out' }, '−'),
        $('button', { type: 'button', onclick: fit, title: 'Fit to the window' }, 'Fit')));
      stage.append($('div', { class: 'kgv-hint' }, 'Drag to pan. To zoom, use + and −, Ctrl + scroll, or click the drawing and scroll. Click a class or a link for its definition; double-click a class to focus on it.'));
      requestAnimationFrame(fit);
      fit();
    }

    function select(sel) {
      st.selected = sel;
      details.replaceChildren();
      stage.querySelectorAll('.kgv-box.sel').forEach(b => b.classList.remove('sel'));
      if (!sel) return;
      const badge = s => (WORD[s] ? $('span', { class: `kgv-badge ${s}` }, WORD[s]) : null);
      const nm = id => byId.get(id)?.label || id;
      if (sel.node) {
        const n = byId.get(sel.node);
        const outs = M.edges.filter(e => e.from === n.id), ins = M.edges.filter(e => e.to === n.id && e.from !== n.id);
        details.append(...[
          $('h4', {}, n.label, ' ', badge(n.status)),
          $('div', { class: 'kgv-meta' }, [`id ${n.id}`, groupLabel.get(n.group), n.kind].filter(Boolean).join(' · ')),
          $('p', {}, n.definition || $('em', {}, 'No definition yet.')),
          n.status === 'changed' && n.baseDefinition != null && n.baseDefinition !== n.definition ? $('p', { class: 'kgv-was' }, 'Was: ', n.baseDefinition) : null,
          n.note ? $('p', { class: 'kgv-note' }, n.note) : null,
          n.attrs.length ? $('table', {}, $('thead', {}, $('tr', {}, ['Attribute', 'Type', '', 'Definition'].map(h => $('th', {}, h)))),
            $('tbody', {}, n.attrs.map(a => $('tr', {}, $('td', {}, $('code', {}, a.name)),
              $('td', {}, a.type, a.required ? ' (required)' : '', a.values.length ? [': ', a.values.map((v, i) => [i ? ', ' : '', $('span', { class: v.status !== 'same' ? `kgv-t ${v.status}` : null }, v.value)])] : ''),
              $('td', {}, badge(a.status)), $('td', {}, a.definition || ''))))) : null,
          outs.length || ins.length ? $('table', {}, $('thead', {}, $('tr', {}, ['Link', '', 'Definition'].map(h => $('th', {}, h)))),
            $('tbody', {}, [...outs.map(e => [e, `→ ${e.label} → ${nm(e.to)}`]), ...ins.map(e => [e, `← ${e.label} ← ${nm(e.from)}`])].map(([e, t]) =>
              $('tr', {}, $('td', {}, t), $('td', {}, badge(e.status)), $('td', {}, e.definition || ''))))) : null,
          $('button', { type: 'button', onclick: () => { st.focus = n.id; refresh(); } }, 'Focus on this class')].filter(Boolean));
        const box = stage.querySelector(`.kgv-box[data-id="${CSS.escape(n.id)}"]`);
        if (box) box.classList.add('sel');
      } else if (sel.edges) {
        details.append($('h4', {}, `${nm(sel.edges[0].from)} → ${nm(sel.edges[0].to)}`),
          $('table', {}, $('tbody', {}, sel.edges.map(e => $('tr', {}, $('td', {}, $('code', {}, e.label)), $('td', {}, `${e.min}..${e.max}`), $('td', {}, badge(e.status)), $('td', {}, e.definition || ''))))));
      }
    }

    function controlsView() {
      const radio = (v, t) => $('label', {}, $('input', { type: 'radio', name: `mode-${uid}`, checked: st.mode === v, onchange: () => { st.mode = v; refresh(); } }), t);
      const noun = M.groupNoun[0].toUpperCase() + M.groupNoun.slice(1);
      const groupBoxes = M.groups.length > 1 ? $('span', { class: 'kgv-groups' }, `${noun}s: `,
        M.groups.map(g => $('label', { title: g.definition || null }, $('input', { type: 'checkbox', checked: st.groups.has(g.id),
          onchange: ev => { ev.target.checked ? st.groups.add(g.id) : st.groups.delete(g.id); refresh(); } }), g.label)),
        $('button', { type: 'button', class: 'kgv-link', onclick: () => { st.groups = new Set(allGroups); refresh(); } }, 'all')) : null;
      const list = `kgv-list-${uid}`;
      const focus = $('input', { type: 'search', list, placeholder: 'focus on a class…', value: st.focus ? byId.get(st.focus)?.label || st.focus : '' });
      focus.addEventListener('change', () => {
        const v = focus.value.trim();
        const n = M.nodes.find(x => x.label === v || x.id === v);
        st.focus = n ? n.id : ''; refresh();
      });
      controls.replaceChildren(...[
        $('div', {}, radio('overlay', 'Overlay'), radio('before', `Before${M.labels.base ? ` (${M.labels.base})` : ''}`), radio('after', `After${M.labels.head ? ` (${M.labels.head})` : ''}`)),
        $('div', {}, groupBoxes,
          $('label', {}, $('input', { type: 'checkbox', checked: st.onlyChanges, onchange: ev => { st.onlyChanges = ev.target.checked; refresh(); } }), 'only what changed'),
          $('label', {}, $('input', { type: 'checkbox', checked: st.attrs, onchange: ev => { st.attrs = ev.target.checked; refresh(); } }), 'attributes'),
          hubNames.length ? $('label', { title: `Links that join more than ${HUB} classes: ${hubNames.join(', ')}` }, $('input', { type: 'checkbox', checked: st.hubs, onchange: ev => { st.hubs = ev.target.checked; refresh(); } }), `links shared by many classes (${hubNames.length})`) : null,
          $('label', { title: `Show, faint, the classes of other ${M.groupNoun}s that a shown class links to` }, $('input', { type: 'checkbox', checked: st.neighbours, onchange: ev => { st.neighbours = ev.target.checked; refresh(); } }), `linked classes of other ${M.groupNoun}s`)),
        $('div', {}, focus, $('datalist', { id: list }, M.nodes.map(n => $('option', { value: n.label }))),
          st.focus ? $('button', { type: 'button', class: 'kgv-link', onclick: () => { st.focus = ''; refresh(); } }, 'show all again') : null)].filter(Boolean));
      const s = M.summary;
      legend.replaceChildren(...[
        $('span', {}, $('i', { class: 'same' }), 'unchanged'), $('span', {}, $('i', { class: 'added' }), 'new'),
        $('span', {}, $('i', { class: 'changed' }), 'changed'), $('span', {}, $('i', { class: 'removed' }), 'removed'),
        st.neighbours ? $('span', {}, $('i', { class: 'ghost' }), `in a ${M.groupNoun} not shown`) : null,
        $('span', { class: 'kgv-count' }, `${s.classes} classes, ${s.links} links in all; ${s.added} new, ${s.changed} changed, ${s.removed} removed`),
        hubNames.length && !st.hubs && !st.focus ? $('div', { class: 'kgv-hubs' }, `Not drawn, because they join most classes: ${hubNames.join(', ')}. Click a class to see them, or tick "links shared by many classes".`) : null].filter(Boolean));
    }
    function refresh() { controlsView(); draw(); if (st.selected) select(st.selected); }
    refresh();
  }

  // for pages that draw their views later (the review page): KgView.mount(element, model)
  window.KgView = { mount: (el, M) => mount(el, M) };

  document.querySelectorAll('.kg-view').forEach(el => {
    if (el.dataset.manual != null) return;
    el.textContent = 'Loading the graph…';
    const embedded = el.dataset.model && document.getElementById(el.dataset.model);
    const load = embedded ? Promise.resolve(JSON.parse(embedded.textContent)) : fetch(el.dataset.src).then(r => { if (!r.ok) throw new Error(`${el.dataset.src}: ${r.status}`); return r.json(); });
    load.then(M => mount(el, M)).catch(e => { el.textContent = `Could not load the graph: ${e.message}`; });
  });
})();
