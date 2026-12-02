/* iNewProject . listing pop-up media on demand, v1-1 (2 Dec 2026) = v1 + the listing's own small gallery photos are held back too.
   The site's thumbnails (.gallery-side .gallery-thumb img) are the full photos, and the browser fetched all of them on arrival
   (Breeze Hill: 26 photos, about 3.7 MB) although our photo section (listing/np-gallery) hides them and draws its own strip. Here
   each one's address moves to data-npl-src as the page's HTML adds it, so it is never fetched; np-gallery v2-8 then fetches only
   the strip photos that are on screen. Fail-safe: if our photo section is not in place 1.5 s after the page has loaded (or it
   reports an error, window.__NPL_THUMBS__()), the addresses go back and the site's own thumbnails work as before.
   v1 (1 Dec 2026). Loaded from the admin Header Scripts box as a plain (blocking)
   line right after core, like core: it must be running BEFORE the page's HTML reaches the pop-ups at its very end. Every page.
   The listing page puts its Video, Virtual Tour and Drone players in pop-ups (.modal-overlay, opened by adding .open), but the
   browser loaded them all on arrival, hidden: on Breeze Hill ~21.7 MB (3D tour incl. a 7 MB mp3) + ~3.9 MB (YouTube) on every visit,
   for players most visitors never open. Now each pop-up's player is held back (src -> about:blank, the real address kept in
   data-npl-src) and loads when its pop-up opens; when it closes the player is unloaded, so a video no longer keeps playing unseen.
   The page's own HTML is untouched (the real addresses stay in the source for search engines). Off switch: window.NP_MODALMEDIA_OFF. */
(function () {
  var D = document;
  if (window.NP_MODALMEDIA_OFF || !window.MutationObserver || !Element.prototype.closest) return;
  var SEL = '.modal-overlay iframe', BLANK = 'about:blank';
  // v1-1: the site's own gallery thumbnails (listing pages only)
  var TH = '.gallery-side .gallery-thumb', held = [], thOff = !/^\/project\/[^\/]+\/?$/.test(location.pathname);
  function holdT(im) {
    if (thOff || im.hasAttribute('data-npl-src')) return;
    var s = im.getAttribute('src'); if (!s) return;
    im.setAttribute('data-npl-src', s); im.removeAttribute('src'); held.push(im);
  }
  function backT() { thOff = true; held.forEach(function (im) { var s = im.getAttribute('data-npl-src'); if (s) { im.removeAttribute('data-npl-src'); im.setAttribute('src', s); } }); held = []; }
  window.__NPL_THUMBS__ = backT;
  function scanT(root) { if (!thOff) [].forEach.call(root.querySelectorAll(TH + ' img'), holdT); }
  function sync(m) {   // pop-up open: the real player; closed: nothing
    var open = m.classList.contains('open');
    [].forEach.call(m.querySelectorAll('iframe[data-npl-src]'), function (f) {
      var want = open ? f.getAttribute('data-npl-src') : BLANK;
      if (f.getAttribute('src') !== want) f.setAttribute('src', want);
    });
  }
  function hold(f) {
    if (f.hasAttribute('data-npl-src')) return;
    var s = f.getAttribute('src'), m = f.closest('.modal-overlay');
    if (!s || !/^https?:/i.test(s) || !m || m.id === 'imageModal') return;   // imageModal writes its own content on open
    f.setAttribute('data-npl-src', s);
    if (!m.classList.contains('open')) f.setAttribute('src', BLANK);
    if (!m.__npl) { m.__npl = 1; new MutationObserver(function () { sync(m); }).observe(m, { attributes: true, attributeFilter: ['class'] }); }
  }
  function scan(root) { [].forEach.call(root.querySelectorAll(SEL), hold); }
  // the pop-ups sit at the very end of the page: catch each player the moment the page's HTML adds it. Its address request may
  // already be on its way; pointing it at about:blank cancels that load, so the player itself (scripts, panoramas, audio) never starts
  var mo = new MutationObserver(function (rs) {
    for (var i = 0; i < rs.length; i++) for (var j = 0; j < rs[i].addedNodes.length; j++) {
      var n = rs[i].addedNodes[j]; if (n.nodeType !== 1) continue;
      if (n.tagName === 'IFRAME') { if (n.closest('.modal-overlay')) hold(n); } else if (n.querySelector && n.querySelector('iframe')) scan(n);
      if (!thOff) { if (n.tagName === 'IMG') { if (n.closest(TH)) holdT(n); } else if (n.querySelector) scanT(n); }
    }
  });
  mo.observe(D.documentElement, { childList: true, subtree: true });
  scan(D); scanT(D);
  function done() { scan(D); scanT(D); setTimeout(function () { mo.disconnect(); }, 4000); }
  function check() { setTimeout(function () { if (!thOff && !D.querySelector('.npg-stripw')) backT(); }, 1500); }   // our photo section never came: the site's thumbnails get their photos back
  if (!thOff) { if (D.readyState === 'complete') check(); else window.addEventListener('load', check); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', done); else done();
})();
