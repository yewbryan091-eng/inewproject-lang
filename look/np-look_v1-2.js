/* iNewProject . site look v1-2 (17 Dec 2026) = v1-1 + part 2b: the line "Pick your unit" wherever the site asks for it. v1-1 (15 Dec 2026). Loaded from the admin Header Scripts box as a plain (blocking) line, like core, so it
   runs before the page's own HTML is drawn. Works with look/np-look_v1-1.css (same box). Every page.
   One look on every page.
   1. Headings in DM Serif Display. The site's heading font is "Fraunces" (defined in its style2026.css, 12 files). Here the
      name "Fraunces" is pointed at our DM Serif Display file instead (every weight, upright only), in a <style> kept AFTER the
      last stylesheet of the page, so every heading the site or an add-on sets in Fraunces draws in DM Serif Display, with the site's own
      cascade untouched. The Fraunces files are then never fetched. One weight: no fake bold, no fake italic.
      Sub-headings (h3, h4) go to DM Sans in the same <style>: in the approved screens only h1 / h2 headings are serif.
   2. Homepage wording (the page's own HTML is rewritten while it loads, so the old words never show):
      - the headline keeps the site's own words; only its line breaks are set here (the red words on their own line);
      - "Move fast with online unit enquiry, good units don't wait." (new wording);
      - journey step 3 "Booking" -> "Unit confirmation".
      BM / 中文: rows in core/np-dictx (v1-7).
   3. html gets class npk-on: the stylesheet does nothing without it.
   Off switch: window.NP_LOOK_OFF = true before this line (the old look and words come back). If this file fails to load, same. */
(function () {
  'use strict';
  var W = window, D = document, H = D.documentElement;
  if (W.NP_LOOK_OFF || W.__NPK__) return; W.__NPK__ = 1;
  var me = (D.currentScript && D.currentScript.src) || '', base = me.replace(/look\/np-look_v1-2\.js(?:[?#].*)?$/, '');
  if (!me || base === me) return;   // not loaded as a file from our repo: do nothing
  H.classList.add('npk-on');
  var FONT = base + 'found/dm-serif-display-400-latin.woff2';

  // ---- 1. "Fraunces" = our DM Serif Display file
  try { var pl = D.createElement('link'); pl.rel = 'preload'; pl.as = 'font'; pl.type = 'font/woff2'; pl.crossOrigin = 'anonymous'; pl.href = FONT; D.head.appendChild(pl); } catch (e) {}
  function faces() {
    var css = '', ws = ['1 1000', '100', '300', '400', '600', '700', '900'], st = ['normal', 'italic'];   // the range first, then each weight the site declares: a later rule with the same weight + style wins
    for (var i = 0; i < ws.length; i++) for (var j = 0; j < st.length; j++)
      css += '@font-face{font-family:"Fraunces";src:url("' + FONT + '") format("woff2");font-weight:' + ws[i] + ';font-style:' + st[j] + ';font-display:swap}';
    // Sub-headings (h3, h4) are not page or section headings: DM Sans. Same selector as the site's own rule (h3, .h3 / h4, .h4 in
    // style2026.css) and placed right after it, so it replaces exactly that rule and nothing more specific.
    css += 'h3,.h3,h4,.h4{font-family:"DM Sans",system-ui,-apple-system,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif}';
    // Homepage headline: three even lines, the red words on the last one (the site's own <br> is not used).
    // Chinese keeps the site's own break: its red words sit at the start of the second line.
    css += 'html.nph-on:not([data-np-lang="zh"]) .hero .hero-title br{display:none}html.nph-on:not([data-np-lang="zh"]) .hero .hero-title .red-word{display:block}@media (min-width:600px) and (max-width:991.98px){.nph-on .hero .hero-title{max-width:480px}}';
    // Homepage search card: the neutral edge and shadow belong to the card, not to the row inside it.
    css += 'html.npk-on.nph-on.npx-on:not(.nps-sheet):not(#np_) #searchWrap{border-color:#E2E2E2;box-shadow:0 14px 36px rgba(0,0,0,.08)}html.npk-on.nph-on.npx-on:not(.nps-sheet):not(#np_) #searchWrap .search-bar{box-shadow:none!important}';
    return css;
  }
  var styleEl = null, moves = 0;
  // Where the <style> goes: right after the last stylesheet that defines "Fraunces". A later @font-face rule with the same name,
  // weight and style wins, so ours must come after the site's style2026.css. (The site's stylesheets are not in <head>: a stray
  // tag closes it early, so they, and this box, sit at the top of <body>.) Known definers: style2026.css and any Google Fonts
  // link for Fraunces (one of our older add-ons adds one). Once the page has loaded, every readable stylesheet is checked too.
  function definer(l) { var h = l.getAttribute('href') || ''; return /\/style2026\.css(\?|#|$)/i.test(h) || /fonts\.googleapis\.com\/.*Fraunces/i.test(h); }
  function after(node) {
    if (styleEl.parentNode && (node.compareDocumentPosition(styleEl) & 4)) return;   // already after it
    if (moves >= 40 || !node.parentNode) return;   // capped: never a tug-of-war with another script
    moves++; node.parentNode.insertBefore(styleEl, node.nextSibling);
  }
  function place() {
    if (!styleEl) { styleEl = D.createElement('style'); styleEl.id = 'np-look-faces'; styleEl.textContent = faces(); }
    var all = D.querySelectorAll('link[rel~="stylesheet"]'), last = null;
    for (var i = all.length - 1; i >= 0; i--) if (definer(all[i])) { last = all[i]; break; }
    if (last) after(last); else if (!styleEl.parentNode && D.head) D.head.appendChild(styleEl);
  }
  function scan() {   // after load: any other stylesheet that defines Fraunces and sits after ours?
    place();
    var ss = D.styleSheets, target = null;
    for (var i = 0; i < ss.length; i++) {
      var o = ss[i].ownerNode, rs = null; if (!o || o === styleEl) continue;
      try { rs = ss[i].cssRules; } catch (e) { continue; }   // another site's stylesheet: not readable
      for (var k = 0; rs && k < rs.length; k++) if (rs[k].type === 5 && /fraunces/i.test(rs[k].style.getPropertyValue('font-family'))) { if (styleEl.compareDocumentPosition(o) & 4) target = o; break; }
    }
    if (target) after(target);
  }
  function sheetAdded(rs) {   // did this batch of page changes add a linked stylesheet?
    for (var i = 0; i < rs.length; i++) for (var j = 0; j < rs[i].addedNodes.length; j++) {
      var n = rs[i].addedNodes[j];
      if (n.nodeType === 1 && n.tagName === 'LINK' && /(^|\s)stylesheet(\s|$)/i.test(n.rel || '')) return true;
    }
    return false;
  }

  // ---- 2. homepage wording
  var HOME = /^\/(?:index\.php)?$/.test(location.pathname), done = { s2a: 0, step: 0 };
  function past(el) { return D.readyState !== 'loading' || !!el.nextElementSibling || (el.parentNode && !!el.parentNode.nextElementSibling); }   // the parser has finished this element
  function words() {
    if (!HOME) return;
    var e, t;
    if (!done.s2a && (e = D.querySelector('#s2a .s2a-title')) && past(e)) {
      done.s2a = 1; t = e.textContent.replace(/\s+/g, ' ').trim();
      if (t === 'Move fast with online unit enquiry and book it, good units don\'t wait.')
        e.innerHTML = 'Move fast with online unit enquiry, <span class="s2a-hot">good units don\'t wait.</span>';
    }
    if (!done.step) {
      var ts = D.querySelectorAll('#s4a .rstep-title');
      if (ts.length >= 3 && past(ts[2])) { done.step = 1; if (ts[2].textContent.trim() === 'Booking') ts[2].textContent = 'Unit confirmation'; }
    }
  }

  // ---- 2b. one line everywhere: "Pick your unit" (BM / Chinese rows in core/np-dictx_v1-9). [page, where, old words, new words]
  var PICK = 'Pick your unit', path = location.pathname, ENQ = /^\/project\/[^\/]+\/e-enquiry\/?$/;
  var LINES = [
    [ENQ, '.section-nav .snav-link', 'Select Your Unit', PICK],
    [ENQ, 'h2.ofb-title', 'Select Your Unit', PICK],
    [/^\/project\/[^\/]+\/?$/, '.ebooking-step strong', 'Select your preferred unit', PICK],
    [/^\/how-it-works\/?$/, 'h3', 'Choose your unit', PICK],
    [/^\/(?:index\.php)?$/, '.ebox-list li', 'Choose your unit and enquire online', PICK + ' and enquire online']
  ].filter(function (x) { return x[0].test(path); });
  function lines() {
    for (var i = LINES.length - 1; i >= 0; i--) {
      var x = LINES[i], els = D.querySelectorAll(x[1]);
      for (var j = 0; j < els.length; j++) {
        var n = els[j].firstChild;
        while (n && !(n.nodeType === 3 && n.data.trim().indexOf(x[2]) === 0)) n = n.nextSibling;
        if (!n || !past(els[j])) continue;
        els[j].replaceChild(D.createTextNode(n.data.replace(x[2], x[3])), n);
        LINES.splice(i, 1); break;
      }
    }
  }

  // homepage cards: a size line that is only "sqft" (no number on file yet) is not shown
  function sizes() {
    if (!HOME) return;
    [].forEach.call(D.querySelectorAll('.project-meta>span'), function (e) { if (!e.children.length && /^(sq\s?ft|kaki persegi|\u5e73\u65b9\u5c3a)$/i.test(e.textContent.trim())) e.style.display = 'none'; });
  }

  function tick(rs) { try { if (!styleEl || !rs || sheetAdded(rs)) place(); words(); if (LINES.length) lines(); } catch (e) {} }
  var mo = null;
  if (W.MutationObserver) { mo = new MutationObserver(tick); mo.observe(H, { childList: true, subtree: true }); }
  function end() {
    tick(); try { sizes(); } catch (e) {}
    if (mo) setTimeout(function () {   // the page is built: stop watching all of it; keep watching <head> and <body> for a stylesheet an add-on adds later
      try {
        mo.disconnect(); place();
        var late = new MutationObserver(function (rs) { try { if (sheetAdded(rs)) place(); } catch (e) {} });
        if (D.head) late.observe(D.head, { childList: true }); if (D.body) late.observe(D.body, { childList: true });
      } catch (e) {}
    }, 4000);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', end); else end();
  W.addEventListener('load', function () { try { scan(); sizes(); } catch (e) {} });
})();
