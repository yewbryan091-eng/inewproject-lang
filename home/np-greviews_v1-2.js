/* iNewProject . homepage "Real buyers. Real rewards." = our REAL Google reviews, v1-2 (1 Dec 2026). Homepage only.
   v1-2 (owner: "fix the google review bug for mobile"): the link arrow is now a drawn icon (iPhones showed the ↗ character as a
   blue emoji box), and on phones the Google line keeps a gap under the site's ← → buttons (it touched them). Else = v1-1.
   v1-1 (owner: "move the google review to upper section ... after featured new launches"): the whole section now sits right
   after Featured New Launches (#s6) instead of last. Else = v1.
   The site's own cards (#buyerStoriesGrid) are hidden and replaced by the reviews on our Google Business Profile, word for word:
   name, Google profile photo (loaded from Google; a coloured initial if it fails), Local Guide / review count, stars, month.
   A Google line under the title (5.0, stars, "7 reviews on Google") opens the listing so anyone can check them.
   Review text stays as written; only our labels follow the language (BM / 中文). The site's arrows scroll our row.
   New review on Google -> add one line to R (and TOTAL). Off switch: window.NP_GREVIEWS_OFF = true before this script. */
(function () {
  var D = document, H = D.documentElement;
  if (location.pathname !== '/' || window.NP_GREVIEWS_OFF) return;
  var MAPS = 'https://maps.google.com/?cid=12409242591520907669', TOTAL = 7, AVG = '5.0';
  var G = 'https://lh3.googleusercontent.com/';
  var R = [
    { n: 'Jack Guan', p: G + 'a/ACg8ocLaaABQo3tHNSu0ONQO1dZobYVYNgspzhrDzfWsro939rvlWQ=s96-c-rp-mo-ba12-br100', lg: 1, c: 14, t: 'Really thought the incentives is too good to be true, but the follow up person Mr Bryan is very profesional and patience with me, guiding the process all the way to get the reward…..👍🏻' },
    { n: 'Alex Lim', p: G + 'a-/ALV-UjWbZlNqAlSB-vS7ACWoLHfENqpQJT-FlV0vwTtkP8TUti4vysoCLA=s96-c-rp-mo-br100', c: 9, t: 'i got try to find some new condo unit, is very seamless and transparent tbh, better than those ipropxxx. and they got give great incentive as well' },
    { n: 'Siti Nurwardah Habibah Fazil', p: G + 'a-/ALV-UjX-7QqCTFscdAgnk2KFsVdrNG7Z4SD58y-qYFGHJA3RW67b_tTq=s96-c-rp-mo-br100', c: 1, t: 'iNewProject makes it easier to explore new property launches around KL and Selangor. The website is easy to navigate, with useful project details, floor plans and unit availability for selected developments. I also like that you can submit a unit e-Enquiry directly through the platform instead of having to search for the right person to contact. Overall, a convenient platform for exploring new launch property.' },
    { n: 'Tze Hean Gan', p: G + 'a/ACg8ocIbopiiNnV1oF-nfwo_8HKQtu2bD4YXfbPx62bfwRDAEW7TuA=s96-c-rp-mo-ba12-br100', lg: 1, c: 12, t: 'Provide a Very good service with clear explanation and details' },
    { n: 'Tengku Nor Hasyimah', p: G + 'a-/ALV-UjVUjwf9lgA_x5ObSoFkLwLyIMAuUXWhzhVbsi5JIvkCO8t_71o=s96-c-rp-mo-br100', c: 3, t: 'Good experience overall. Easy to use, informative and reliable, with legit information..' },
    { n: 'akil ram', p: G + 'a/ACg8ocKJLQfTb7Ketltqjluo8p2wxOrvFXAGJIbztVnQLEsGfJD2Nl0=s96-c-rp-mo-br100', c: 3, t: 'Was looking at new properties around KL and came across this website. Can check the floor levels and see which units are available for certain projects. Quite convenient and also can compare the units before making the unit enquiry.' }
  ];
  var L = {
    en: { on: TOTAL + ' reviews on Google', see: 'See them on Google', lg: 'Local Guide', rv: function (c) { return c + (c === 1 ? ' review' : ' reviews'); }, when: 'Nov 2026', more: 'Read more', less: 'Show less', stars: '5 out of 5 stars' },
    ms: { on: TOTAL + ' ulasan di Google', see: 'Lihat di Google', lg: 'Pemandu Tempatan', rv: function (c) { return c + ' ulasan'; }, when: 'Nov 2026', more: 'Baca lagi', less: 'Tutup', stars: '5 daripada 5 bintang' },
    zh: { on: 'Google 上的 ' + TOTAL + ' 条评价', see: '在 Google 上查看', lg: '本地向导', rv: function (c) { return c + ' 条评价'; }, when: '2026年11月', more: '展开', less: '收起', stars: '5 星（满分 5 星）' }
  };
  var GSVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.6h7.1c4.2-3.9 6.6-9.6 6.6-16.3z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.6c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.6-3.9-12.3-9.1H4.4v5.7C8 41.1 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.7 28.1c-.4-1.3-.7-2.7-.7-4.1s.3-2.8.7-4.1v-5.7H4.4C2.9 17.2 2 20.5 2 24s.9 6.8 2.4 9.8l7.3-5.7z"/><path fill="#EA4335" d="M24 10.8c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.2 29.9 2 24 2 15.4 2 8 6.9 4.4 14.2l7.3 5.7c1.7-5.2 6.6-9.1 12.3-9.1z"/></svg>';
  // the 'opens elsewhere' arrow as a drawn icon: the \u2197 character turns into a blue emoji box on iPhones
  var EXT = '<svg class="npg-ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2.5h5.5V8M9.3 2.7L2.8 9.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6.2 6.8.7-5.1 4.6 1.4 6.7L12 17.4l-5.9 3.4 1.4-6.7-5.1-4.6 6.8-.7z"/></svg>';
  var COL = ['#1A73E8', '#188038', '#E37400', '#A142F4', '#D93025', '#00796B'];
  var CSS = [
    '#np-grev{--gy:#70757A;--ink:#202124;--txt:#3C4043;--st:#FBBC04;font-family:"DM Sans",sans-serif}',
    '#np-grev .npg-sum{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 10px;margin:-6px auto 26px;color:var(--ink);text-decoration:none;width:max-content;max-width:100%;padding:8px 16px 8px 12px;border-radius:999px;background:#fff;border:1px solid #ECE6DA;box-shadow:0 1px 2px rgba(60,40,10,.05)}',
    '#np-grev .npg-sum:hover{border-color:#D9D0C0}',
    '#np-grev .npg-sum .npg-g{width:22px;height:22px;flex:0 0 22px}',
    '#np-grev .npg-avg{font:800 20px/1 "DM Sans",sans-serif;letter-spacing:-.01em}',
    '#np-grev .npg-stars{display:inline-flex;gap:1px;color:var(--st);vertical-align:middle}',
    '#np-grev .npg-stars svg{width:17px;height:17px;fill:currentColor}',
    '#np-grev .npg-on{font:500 15px/1.2 "DM Sans",sans-serif;color:var(--gy)}',
    '#np-grev .npg-see{font:600 15px/1.2 "DM Sans",sans-serif;color:#1A73E8;white-space:nowrap}',
    '#np-grev .npg-ext{display:inline-block;width:.72em;height:.72em;margin-left:5px;vertical-align:0}#np-grev .npg-on .npg-ext{display:none}',
    '#np-grev .npg-track{display:flex;gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:4px 2px 18px;-webkit-overflow-scrolling:touch}',
    '#np-grev .npg-track::-webkit-scrollbar{display:none}',
    '#np-grev .npg-card{flex:0 0 calc((100% - 44px) / 3);scroll-snap-align:start;box-sizing:border-box;background:#fff;border:1px solid #EEE7DC;border-radius:16px;padding:22px 22px 20px;box-shadow:0 1px 2px rgba(60,40,10,.04),0 10px 28px rgba(60,40,10,.06);display:flex;flex-direction:column;min-width:0}',
    '#np-grev .npg-hd{display:flex;align-items:center;gap:12px}',
    '#np-grev .npg-av{position:relative;width:44px;height:44px;flex:0 0 44px;border-radius:50%;overflow:hidden;background:var(--c,#1A73E8);color:#fff;font:700 19px/44px "DM Sans",sans-serif;text-align:center}',
    '#np-grev .npg-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}',
    '#np-grev .npg-who{flex:1;min-width:0}',
    '#np-grev .npg-nm{font:700 16.5px/1.25 "DM Sans",sans-serif;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '#np-grev .npg-sub{font:400 13.5px/1.3 "DM Sans",sans-serif;color:var(--gy);margin-top:2px}',
    '#np-grev .npg-card .npg-g{width:20px;height:20px;flex:0 0 20px;align-self:flex-start;margin-top:2px}',
    '#np-grev .npg-rt{display:flex;align-items:center;gap:8px;margin:14px 0 10px}',
    '#np-grev .npg-rt .npg-stars svg{width:16px;height:16px}',
    '#np-grev .npg-dt{font:400 13.5px/1 "DM Sans",sans-serif;color:var(--gy)}',
    '#np-grev .npg-tx{margin:0;font:400 16px/1.6 "DM Sans",sans-serif;color:var(--txt);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:6;overflow:hidden;overflow-wrap:anywhere}',
    '#np-grev .npg-card.npg-x .npg-tx{-webkit-line-clamp:unset;display:block}',
    '#np-grev .npg-mr{align-self:flex-start;margin-top:6px;padding:4px 0;border:0;background:none;font:600 14.5px/1.2 "DM Sans",sans-serif;color:#1A73E8;cursor:pointer}',
    '#np-grev .npg-mr[hidden]{display:none}',
    '@media (max-width:1023px){#np-grev .npg-card{flex-basis:calc((100% - 22px) / 2)}}',
    '@media (max-width:700px){#np-grev .npg-sum{margin:14px 0 18px;padding:7px 14px 7px 10px;gap:8px;flex-wrap:nowrap}#np-grev .npg-sum .npg-g{width:20px;height:20px;flex-basis:20px}#np-grev .npg-avg{font-size:18px}#np-grev .npg-sum .npg-stars svg{width:15px;height:15px}#np-grev .npg-see{display:none}#np-grev .npg-on{font-size:14px;font-weight:600;color:#1A73E8;white-space:nowrap}#np-grev .npg-on .npg-ext{display:inline-block}#np-grev .npg-track{gap:14px;margin:0 -16px;padding:4px 16px 16px;scroll-padding-left:16px}#np-grev .npg-card{flex-basis:84%;padding:20px 18px 18px}#np-grev .npg-tx{font-size:15.5px}}',
    '@media (max-width:360px){#np-grev .npg-sum .npg-stars{display:none}}'
  ].join('');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function stars(lbl) { var s = '<span class="npg-stars" role="img" aria-label="' + esc(lbl) + '">'; for (var i = 0; i < 5; i++) s += STAR; return s + '</span>'; }
  function lang() { var l = H.getAttribute('data-np-lang'); return L[l] ? l : 'en'; }
  function render(box) {
    var t = L[lang()], h = '<a class="npg-sum" href="' + MAPS + '" target="_blank" rel="noopener">' + GSVG.replace('<svg', '<svg class="npg-g"') +
      '<span class="npg-avg">' + AVG + '</span>' + stars(t.stars) + '<span class="npg-on">' + esc(t.on) + EXT + '</span><span class="npg-see">' + esc(t.see) + EXT + '</span></a><div class="npg-track">';
    R.forEach(function (r, i) {
      h += '<article class="npg-card"><div class="npg-hd"><span class="npg-av" style="--c:' + COL[i % COL.length] + '">' + esc(r.n.charAt(0).toUpperCase()) +
        '<img src="' + r.p + '" alt="" width="44" height="44" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"></span>' +
        '<div class="npg-who"><div class="npg-nm">' + esc(r.n) + '</div><div class="npg-sub">' + (r.lg ? esc(t.lg) + ' · ' : '') + esc(t.rv(r.c)) + '</div></div>' +
        GSVG.replace('<svg', '<svg class="npg-g"') + '</div><div class="npg-rt">' + stars(t.stars) + '<span class="npg-dt">' + esc(t.when) + '</span></div>' +
        '<p class="npg-tx" lang="en">' + esc(r.t) + '</p><button type="button" class="npg-mr" hidden>' + esc(t.more) + '</button></article>';
    });
    box.innerHTML = h + '</div>';
    [].forEach.call(box.querySelectorAll('.npg-card'), function (c) {
      var b = c.querySelector('.npg-mr');
      b.addEventListener('click', function () { var x = c.classList.toggle('npg-x'); b.textContent = x ? L[lang()].less : L[lang()].more; });
    });
    more(box);
  }
  // "Read more" only where the text is really cut; checked again once the fonts load and whenever the card width changes
  function more(box) {
    [].forEach.call(box.querySelectorAll('.npg-card:not(.npg-x)'), function (c) {
      var p = c.querySelector('.npg-tx'); c.querySelector('.npg-mr').hidden = !p.clientHeight || p.scrollHeight <= p.clientHeight + 2;
    });
  }
  function start() {
    var sec = D.getElementById('s7a'), grid = D.getElementById('buyerStoriesGrid');
    if (!sec || !grid || D.getElementById('np-grev')) return;
    var st = D.createElement('style'); st.id = 'np-grev-css'; st.textContent = CSS; D.head.appendChild(st);
    var box = D.createElement('div'); box.id = 'np-grev'; box.setAttribute('data-np-skip', ''); box.setAttribute('translate', 'no');
    grid.parentNode.insertBefore(box, grid); grid.style.display = 'none';
    render(box);
    var s6 = D.getElementById('s6'); if (s6 && s6.parentNode === sec.parentNode && s6.nextElementSibling !== sec) s6.parentNode.insertBefore(sec, s6.nextSibling);   // v1-1: right after Featured New Launches
    var nx = D.getElementById('nextBtn'), pv = D.getElementById('prevBtn');
    // next / previous card: measured on screen, converted to scroll units (the site runs zoomed on laptops, and engines differ)
    function step(d) {
      var tr = box.querySelector('.npg-track'), cs = tr.querySelectorAll('.npg-card'), R = tr.getBoundingClientRect(), r = tr.clientWidth / R.width || 1;
      var edge = R.left + (parseFloat(getComputedStyle(tr).scrollPaddingLeft) || 0) / r, tg = null, i, x;
      for (i = 0; i < cs.length; i++) { x = cs[i].getBoundingClientRect().left; if (d > 0 && x > edge + 4) { tg = cs[i]; break; } if (d < 0 && x < edge - 4) tg = cs[i]; }
      if (tg) tr.scrollTo({ left: tr.scrollLeft + (tg.getBoundingClientRect().left - edge) * r, behavior: 'smooth' });
    }
    if (nx) nx.addEventListener('click', function () { step(1); });
    if (pv) pv.addEventListener('click', function () { step(-1); });
    try { new MutationObserver(function () { render(box); }).observe(H, { attributes: true, attributeFilter: ['data-np-lang'] }); } catch (e) {}
    var lw = 0; addEventListener('resize', function () { if (box.clientWidth !== lw) { lw = box.clientWidth; requestAnimationFrame(function () { more(box); }); } });
    try { D.fonts.ready.then(function () { more(box); }); } catch (e) {}
    addEventListener('load', function () { more(box); }); setTimeout(function () { more(box); }, 1500);
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
