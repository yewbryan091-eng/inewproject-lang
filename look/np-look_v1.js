/* iNewProject . site look v1 (14 Dec 2026). Loaded from the admin Header Scripts box as a plain (blocking) line, like core, so it
   runs before the page's own HTML is drawn. Works with look/np-look_v1.css (same box). Every page.
   The approved redesign (owner + "iNewProject Website Redesign" PDF, 14 Dec 2026), step 1: one look on every page.
   1. Headings in DM Serif Display. The site's heading font is "Fraunces" (defined in its style2026.css, 12 files). Here the
      name "Fraunces" is pointed at our DM Serif Display file instead (every weight, upright only), in a <style> kept AFTER the
      last stylesheet of the page, so every heading the site or an add-on sets in Fraunces draws in DM Serif Display, with the site's own
      cascade untouched. The Fraunces files are then never fetched. One weight: no fake bold, no fake italic.
      Sub-headings (h3, h4) go to DM Sans in the same <style>: in the approved screens only h1 / h2 headings are serif.
   2. Homepage wording (the page's own HTML is rewritten while it loads, so the old words never show):
      - headline: "Malaysia's Online / e-Enquiry Platform for / New Developments." ("No. 1" removed: it cannot be shown to be true);
      - "Move fast with online unit enquiry, good units don't wait." ("and book it" removed: an e-Enquiry is not a booking);
      - journey step 3 "Booking" -> "Unit confirmation".
      BM / 中文: rows in core/np-dictx (v1-6).
   3. html gets class npk-on: the stylesheet does nothing without it.
   Off switch: window.NP_LOOK_OFF = true before this line (the old look and words come back). If this file fails to load, same. */
(function () {
  'use strict';
  var W = window, D = document, H = D.documentElement;
  if (W.NP_LOOK_OFF || W.__NPK__) return; W.__NPK__ = 1;
  var me = (D.currentScript && D.currentScript.src) || '', base = me.replace(/look\/np-look_v1\.js(?:[?#].*)?$/, '');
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
  var HOME = /^\/(?:index\.php)?$/.test(location.pathname), done = { h1: 0, s2a: 0, step: 0, alt: 0 };
  function past(el) { return D.readyState !== 'loading' || !!el.nextElementSibling || (el.parentNode && !!el.parentNode.nextElementSibling); }   // the parser has finished this element
  function words() {
    if (!HOME) return;
    var e, t;
    if (!done.h1 && (e = D.querySelector('.hero .hero-title')) && past(e)) {
      done.h1 = 1; t = e.textContent.replace(/\s+/g, ' ').trim();
      if (/^Malaysia's No\. ?1 Online e-Enquiry Platform for New Developments\.$/.test(t))
        e.innerHTML = 'Malaysia\'s Online<br>e-⁠Enquiry Platform for<br><span class="red-word">New Developments.</span>';
    }
    if (!done.s2a && (e = D.querySelector('#s2a .s2a-title')) && past(e)) {
      done.s2a = 1; t = e.textContent.replace(/\s+/g, ' ').trim();
      if (t === 'Move fast with online unit enquiry and book it, good units don\'t wait.')
        e.innerHTML = 'Move fast with online unit enquiry, <span class="s2a-hot">good units don\'t wait.</span>';
    }
    if (!done.step) {
      var ts = D.querySelectorAll('#s4a .rstep-title');
      if (ts.length >= 3 && past(ts[2])) { done.step = 1; if (ts[2].textContent.trim() === 'Booking') ts[2].textContent = 'Unit confirmation'; }
    }
    if (!done.alt && (e = D.querySelector('.hero img.hero-bg-photo'))) {
      done.alt = 1; if (/No\. ?1/.test(e.getAttribute('alt') || '')) e.setAttribute('alt', 'Malaysia\'s Online e-Enquiry Platform for New Developments.');
    }
  }

  function tick(rs) { try { if (!styleEl || !rs || sheetAdded(rs)) place(); words(); } catch (e) {} }
  var mo = null;
  if (W.MutationObserver) { mo = new MutationObserver(tick); mo.observe(H, { childList: true, subtree: true }); }
  function end() {
    tick();
    if (mo) setTimeout(function () {   // the page is built: stop watching all of it; keep watching <head> and <body> for a stylesheet an add-on adds later
      try {
        mo.disconnect(); place();
        var late = new MutationObserver(function (rs) { try { if (sheetAdded(rs)) place(); } catch (e) {} });
        if (D.head) late.observe(D.head, { childList: true }); if (D.body) late.observe(D.body, { childList: true });
      } catch (e) {}
    }, 4000);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', end); else end();
  W.addEventListener('load', function () { try { scan(); } catch (e) {} });
})();
