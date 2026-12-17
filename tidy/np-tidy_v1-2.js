/* iNewProject . site tidy v1-2 (17 Dec 2026) = v1-1 + the calculator always opens on the listing's start price (4) and a floor plan
   price exactly RM1,000 under the start price also counts as lower (5). Small fixes:
   1. Listing pages: Save for visitors who are not logged in goes to the login page, the same place a card's Save goes.
   2. A price range with the same price at both ends ("RM 965,000 - RM 965,000") shows one price ("RM 965,000"),
      on cards, in Project Details and in the key facts.
   3. A line with no figure is not shown: "Total Units 0" above a floor plan, and "Price From" with only a dash.
      It comes back by itself as soon as the figure is filled in.
   4. The mortgage calculator opens on the listing's own start price (the page itself opens it on the first floor plan's price).
      Once the visitor taps a floor plan it follows that floor plan, as before; a price the visitor types is never touched.
   5. A floor plan does not show a price below the listing's own start price.
   6. A long list of facilities opens short, with "+N more" for the rest: two rows on a wide screen, at least five names on a phone.
   7. The badge on Similar Projects cards reads "e-ENQUIRY", as it does on every other card.
   Off switch: window.NP_TIDY_LIVE = false. Loaded from the admin Header Scripts box. */
(function () {
  'use strict';
  var D = document;
  if (window.NP_TIDY_LIVE === false) return;
  var LOGIN = '/member/login/?log=tb1';

  // 1. Save -> login page. Capture phase on document runs before the button's own onclick, which never fires.
  D.addEventListener('click', function (e) {
    try {
      var b = e.target && e.target.closest && e.target.closest('[onclick*="openModal(\'signupModal\')"]');
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      location.href = LOGIN;
    } catch (x) {}
  }, true);

  // 2. One price when both ends of a range are the same.
  var RE = /^\s*(RM)\s?([\d,]+(?:\.\d+)?)\s*[-\u2013\u2014]\s*RM\s?([\d,]+(?:\.\d+)?)\s*$/;
  var SEL = '.project-meta strong, .project-meta .metadesc, .project-detail-value, .kf-value';
  function tidy() {
    var els = D.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length) continue;
      var m = RE.exec(el.textContent.replace(/\u00a0/g, ' '));
      if (m && m[2] === m[3]) el.textContent = m[1] + ' ' + m[2];
    }
  }
  // 3. No empty lines: the label goes with its figure.
  function blanks() {
    var els = D.querySelectorAll('[id^="floorBlockUnits-"], .kf-item .kf-value');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], row = el.closest('.kf-item') || el.parentElement, v = el.textContent.replace(/[\s\u00a0]+/g, '');
      var none = el.id ? /^0?$/.test(v) : /^(?:RM)?[-\u2013\u2014]?$/.test(v) && !el.children.length;
      if (!row || row.children.length > 3 || none === (row.getAttribute('data-np-blank') === '1')) continue;
      if (none) { row.setAttribute('data-np-blank', '1'); row.style.setProperty('display', 'none', 'important'); }
      else { row.removeAttribute('data-np-blank'); row.style.removeProperty('display'); }
    }
  }
  // 4 + 5. One start price on the page. The new listing page (npj-on) looks after its own.
  var typed = false, tapped = false;
  function newPage() { var c = D.documentElement.classList; return c.contains('npj-on') || c.contains('npj-pre'); }
  D.addEventListener('input', function (e) { if (e.isTrusted && e.target && e.target.id === 'calcPrice') typed = true; }, true);
  D.addEventListener('click', function (e) { if (e.isTrusted && e.target && e.target.closest && e.target.closest('.floor-tab, .unit-type-tab')) tapped = true; }, true);
  function num(s) { var m = /^\s*RM[\s\u00a0]?(\d[\d,]{3,})[\s\u00a0]*\*?\s*$/.exec(s || ''); return m ? +m[1].replace(/,/g, '') : 0; }
  function startPrice() {
    var els = D.querySelectorAll('.key-facts .kf-value, .kf-item .kf-value');
    for (var i = 0; i < els.length; i++) { var v = num(els[i].textContent); if (v >= 10000) return v; }
    return 0;
  }
  function prices() {
    if (newPage()) return;
    var start = startPrice(), inp = D.getElementById('calcPrice'), rows, i;
    if (!start) return;
    rows = D.querySelectorAll('table[id^="fpSpecs-"] tr');
    // 468000 is the template's own fixed number: it only counts when a floor plan really has that price
    var v0 = inp ? +inp.value || 0 : 0, fixed = v0 === 468000 && ![].some.call(rows, function (r) { return r.cells.length === 2 && num(r.cells[1].textContent) === v0; });
    if (inp && !typed && D.activeElement !== inp && v0 !== start && (!tapped || fixed || !(v0 > start - 1000))) {
      inp.value = start;
      if (typeof window.calcMortgage === 'function') window.calcMortgage();
    }
    for (i = 0; i < rows.length; i++) {
      var c = rows[i].cells, v = c && c.length === 2 ? num(c[1].textContent) : 0, next = rows[i + 1];
      if (v < 10000) continue;
      var psf = next && next.cells.length === 2 && /^\s*RM[\s\u00a0]?[\d,.]+\s*\/\s*\S/.test(next.cells[1].textContent) ? next : null;
      show(rows[i], v > start - 1000); if (psf) show(psf, v > start - 1000);   // under 1,000 apart is only rounding
    }
  }
  function show(r, on) {
    if (on === (r.getAttribute('data-np-low') !== '1')) return;
    if (on) { r.removeAttribute('data-np-low'); r.style.removeProperty('display'); } else { r.setAttribute('data-np-low', '1'); r.style.setProperty('display', 'none', 'important'); }
  }

  // 6. Facilities kept short. Measured, so it works for any names, language and screen.
  var MORE = { ms: '+{n} lagi', zh: '+{n} \u9879' }, facOpen = false, facKey = '';
  function facilities() {
    var g = D.querySelector('#facilities .plain-grid');
    if (!g || newPage() || facOpen || !g.clientWidth) return;
    var all = [].slice.call(g.children).filter(function (e) { return !e.hasAttribute('data-np-more'); }), l = (D.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    var key = all.length + '|' + g.clientWidth + '|' + l + '|' + g.textContent.length;
    if (all.length < 5 || key === facKey) return;
    var b = g.querySelector('[data-np-more]'), i, n, tops;
    all.forEach(function (e) { if (e.hasAttribute('data-np-fac')) { e.removeAttribute('data-np-fac'); e.style.removeProperty('display'); } });
    if (b) b.style.setProperty('display', 'none', 'important');
    function rowsOf(list) { tops = []; list.forEach(function (e) { var t = Math.round(e.getBoundingClientRect().top); if (!tops.some(function (x) { return Math.abs(x - t) < 8; })) tops.push(t); }); return tops.length; }
    var keep = window.innerWidth < 700 ? 5 : 2;
    if (rowsOf(all) > 2 && all.length > keep + 1) {
      if (!b) {
        b = D.createElement('button'); b.type = 'button'; b.className = 'plain-card'; b.setAttribute('data-np-more', ''); b.setAttribute('data-np-skip', '');
        b.style.cssText = 'cursor:pointer;font:inherit;font-weight:700;color:#D0021B;border:0;min-height:44px';
        b.addEventListener('click', function () { facOpen = true; b.remove(); all.forEach(function (e) { e.removeAttribute('data-np-fac'); e.style.removeProperty('display'); }); });
        g.appendChild(b);
      }
      b.style.removeProperty('display');
      for (i = all.length - 1; i >= keep; i--) {
        all[i].setAttribute('data-np-fac', ''); all[i].style.setProperty('display', 'none', 'important'); n = all.length - i;
        b.textContent = (MORE[l] || '+{n} more').replace('{n}', n);
        if (rowsOf(all.slice(0, i).concat(b)) <= 2) break;
      }
    }
    facKey = all.length + '|' + g.clientWidth + '|' + l + '|' + g.textContent.length;
  }
  // 7. "e-ENQUIRY" with a small e, in every language.
  function badge() {
    [].forEach.call(D.querySelectorAll('.similar-ebadge'), function (e) {
      var t = e.firstChild; if (t && t.nodeType === 3 && /E-\u2060?ENQUIRY/.test(t.data)) t.data = t.data.replace(/E-(?=\u2060?ENQUIRY)/, 'e-');
    });
  }
  var queued = false;
  function run() { [tidy, blanks, prices, facilities, badge].forEach(function (f) { try { f(); } catch (x) {} }); }
  function soon() {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; run(); }, 60);
  }
  function again() { facKey = ''; soon(); }   // the names are wider or narrower once the site's font is in
  function start() {
    run();
    window.addEventListener('resize', soon);
    window.addEventListener('load', again);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(again);
    if (D.fonts && D.fonts.addEventListener) D.fonts.addEventListener('loadingdone', again);
    try {
      new MutationObserver(soon).observe(D.body, { childList: true, subtree: true, characterData: true });
    } catch (x) {}
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
