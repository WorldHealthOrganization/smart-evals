// The thin menu on the left, as on folio-assistant's site: a 56px rail showing one glyph per top-level page,
// which opens over the page while pointed at or focused, and stays open when pinned with the button at its foot.
// Only the look: no other folio-assistant function. The styles are in _sass/custom/custom.scss.
(() => {
  'use strict';
  const bar = document.querySelector('.side-bar');
  if (!bar) return;
  const glyph = text => {
    const s = document.createElement('span');
    s.className = 'rail-glyph';
    s.setAttribute('aria-hidden', 'true');
    s.textContent = (text.trim()[0] || '.').toUpperCase();
    return s;
  };
  const title = bar.querySelector('.site-title');
  if (title) title.prepend(glyph(title.textContent));
  bar.querySelectorAll('.site-nav > .nav-list > .nav-list-item > .nav-list-link').forEach(a => a.prepend(glyph(a.textContent)));

  const KEY = 'smart-evals:menu-open';
  const root = document.documentElement;
  const pin = document.createElement('button');
  pin.type = 'button';
  pin.className = 'rail-pin btn-reset';
  const set = open => {
    root.classList.toggle('rail-open', open);
    pin.setAttribute('aria-expanded', String(open));
    pin.setAttribute('aria-label', open ? 'Fold the menu' : 'Keep the menu open');
    pin.title = pin.getAttribute('aria-label');
    pin.textContent = open ? '‹' : '›';
    try { localStorage.setItem(KEY, open ? '1' : '0'); } catch { /* private mode */ }
  };
  pin.addEventListener('click', () => set(!root.classList.contains('rail-open')));
  bar.append(pin);
  let open = false;
  try { open = localStorage.getItem(KEY) === '1'; } catch { /* private mode */ }
  set(open);
})();
