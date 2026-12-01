/* iNewProject . listing pop-up media on demand, v1 (1 Dec 2026). Loaded from the admin Header Scripts box as a plain (blocking)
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
    }
  });
  mo.observe(D.documentElement, { childList: true, subtree: true });
  scan(D);
  function done() { scan(D); setTimeout(function () { mo.disconnect(); }, 4000); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', done); else done();
})();
