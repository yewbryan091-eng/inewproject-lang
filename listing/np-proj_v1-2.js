/* iNewProject . project page v1-2 (needs listing/np-proj_v1-2.css). One template for every e-Enquiry project page: it reads the page's
   own data, shows a part only when the page has it, and leaves the page exactly as it was if anything is missing or fails.
   Off for visitors unless the project is in LIVE; ?np_proj=1 turns the preview on in this browser, ?np_proj=0 turns it off. */
(function () {
  'use strict';
  var W = window, D = document, H = D.documentElement;
  if (W.__NPJ__) return; W.__NPJ__ = 1;
  var pm = /^\/project\/([a-z0-9-]+)\/?$/.exec(location.pathname); if (!pm) return;
  var slug = pm[1], LIVE = [], on = false;
  try { var q = /[?&]np_proj=([01])/.exec(location.search); if (q) { if (q[1] === '1') localStorage.setItem('np_proj', '1'); else localStorage.removeItem('np_proj'); } on = localStorage.getItem('np_proj') === '1'; } catch (e) {}
  if (!on && LIVE.indexOf('*') < 0 && LIVE.indexOf(slug) < 0) return;
  H.classList.add('npj-pre');

  var SRC = 'https://cdn.jsdelivr.net/gh/yewbryan091-eng/inewproject-lang@counts/eenquiry-counts.json', KEY = 'npcc_v1', MAXAGE = 48 * 36e5;
  var T = {
    from: ['From', 'Dari', '\u8d77'], aff: ['*LPHS conditions apply', '*Tertakluk syarat LPHS', '*\u987b\u7b26\u5408 LPHS \u6761\u4ef6'],
    cta: ['View available units', 'Lihat unit tersedia', '\u67e5\u770b\u53ef\u9009\u5355\u4f4d'], plans: ['Explore floor plans', 'Lihat pelan lantai', '\u67e5\u770b\u5e73\u9762\u56fe'],
    note: ['Free e-Enquiry \u00b7 no payment, no booking, no obligation', 'e-Enquiry percuma \u00b7 tiada bayaran, tempahan atau komitmen', 'e-Enquiry \u514d\u8d39 \u00b7 \u65e0\u9700\u4ed8\u6b3e\u3001\u9884\u8ba2\u6216\u4efb\u4f55\u4e49\u52a1'],
    dev: ['Developer', 'Pemaju', '\u53d1\u5c55\u5546'], uSq: ['sq ft', 'kaki persegi', '\u5e73\u65b9\u5c3a'], uBed: ['bedrooms', 'bilik tidur', '\u5367\u5ba4'], uTen: ['tenure', 'pegangan', '\u5730\u5951'],
    uReady: ['completion', 'jangkaan siap', '\u9884\u8ba1\u7ae3\u5de5'], uDone: ['completed', 'siap', '\u5df2\u5b8c\u5de5'],
    open: ['Open for e-Enquiry', 'Dibuka untuk e-Enquiry', '\u5f00\u653e e-Enquiry'], none: ['No units open right now', 'Tiada unit dibuka buat masa ini', '\u76ee\u524d\u6ca1\u6709\u5f00\u653e\u5355\u4f4d'],
    openN: ['{n} units open', '{n} unit dibuka', '{n} \u4e2a\u5355\u4f4d\u53ef\u9009'], openT: ['{n} of {t} available', '{n} daripada {t} tersedia', '{t} \u4e2a\u5355\u4f4d\u4e2d {n} \u4e2a\u53ef\u9009'],
    /* reward lines: only wording that is already on the site */
    rwH: ['e-Enquiry reward worth {v} \u00b7 choose one', 'Ganjaran e-Enquiry \u00b7 {v}', 'e-Enquiry \u5956\u52b1 \u00b7 {v}'], rwH1: ['e-Enquiry reward worth {v}', 'Ganjaran e-Enquiry \u00b7 {v}', 'e-Enquiry \u5956\u52b1 \u00b7 {v}'],
    rwH0: ['e-Enquiry reward \u00b7 choose one', 'Ganjaran e-Enquiry', 'e-Enquiry \u5956\u52b1'],
    rwG: ['Guaranteed on every eligible SPA.', 'Dijamin untuk setiap SPA yang layak.', '\u6bcf\u4efd\u5408\u683c\u7684 SPA \u90fd\u6709\u4fdd\u8bc1\u3002'], rwT: ['T&C apply.', 'Tertakluk kepada T&S.', '\u987b\u7b26\u5408\u6761\u6b3e\u3002'],
    navO: ['Overview', 'Gambaran', '\u6982\u89c8'], unitsN: ['{n} units', '{n} unit', '{n} \u4e2a\u5355\u4f4d'], navM: ['Master plan', 'Pelan induk', '\u603b\u4f53\u89c4\u5212'], navF: ['Floor plan', 'Pelan lantai', '\u5e73\u9762\u56fe'], navT: ['T Journey', 'T Journey', 'T Journey'], navA: ['Facilities', 'Kemudahan', '\u8bbe\u65bd'], navL: ['Location', 'Lokasi', '\u4f4d\u7f6e'],
    details: ['Project details', 'Butiran projek', '\u9879\u76ee\u8be6\u60c5'], more: ['Read more', 'Baca lagi', '\u9605\u8bfb\u66f4\u591a'], less: ['Show less', 'Tutup', '\u6536\u8d77'],
    loc: ['Location', 'Lokasi', '\u4f4d\u7f6e'], allP: ['All {n} nearby places', 'Semua {n} tempat berdekatan', '\u5168\u90e8 {n} \u4e2a\u9644\u8fd1\u5730\u70b9'],
    fac: ['Facilities', 'Kemudahan', '\u8bbe\u65bd'], facM: ['+{n} more', '+{n} lagi', '+{n} \u9879'],
    lay: ['Floor plan', 'Pelan lantai', '\u5e73\u9762\u56fe'], studio: ['Studio', 'Studio', '\u5f00\u653e\u5f0f\u5355\u4f4d'], bed1: ['{n} bedroom', '{n} bilik tidur', '{n} \u5367\u5ba4'], bedN: ['{n} bedrooms', '{n} bilik tidur', '{n} \u5367\u5ba4'],
    avail: ['{n} available', '{n} tersedia', '{n} \u4e2a\u53ef\u9009'], big: ['Enlarge', 'Besarkan', '\u653e\u5927'],
    month: ['About <b>{v}</b> a month', 'Anggaran <b>{v}</b> sebulan', '\u6bcf\u6708\u7ea6 <b>{v}</b>'], change: ['Change', 'Tukar', '\u66f4\u6539'],
    mDown: ['Down payment %', 'Deposit %', '\u9996\u4ed8 %'], mRate: ['Interest % a year', 'Faedah % setahun', '\u5e74\u5229\u7387 %'], mYrs: ['Years', 'Tahun', '\u5e74\u671f'],
    fine: ['Monthly estimate: {d}% down, {r}% a year, {y} years. Subject to bank approval.', 'Anggaran bulanan: deposit {d}%, {r}% setahun, {y} tahun. Tertakluk kepada kelulusan bank.', '\u6bcf\u6708\u4f30\u7b97\uff1a\u9996\u4ed8 {d}%\uff0c\u5e74\u5229\u7387 {r}%\uff0c{y} \u5e74\u3002\u987b\u7ecf\u94f6\u884c\u6279\u51c6\u3002'],
    sBuilt: ['Built-up', 'Keluasan binaan', '\u5efa\u7b51\u9762\u79ef'], sBed: ['Bedrooms', 'Bilik tidur', '\u5367\u5ba4'], sBath: ['Bathrooms', 'Bilik air', '\u6d74\u5ba4'], sPsf: ['Price per sq ft', 'Harga setiap kaki persegi', '\u6bcf\u5e73\u65b9\u5c3a\u4ef7\u683c'],
    devH: ['Developer & sales gallery', 'Pemaju & galeri jualan', '\u53d1\u5c55\u5546\u4e0e\u9500\u552e\u4e2d\u5fc3'], galH: ['Sales gallery', 'Galeri jualan', '\u9500\u552e\u4e2d\u5fc3'],
    /* T Journey: the layout's own labels (the claims themselves are read from the section) */
    tjFlex: ['Flexible stays', 'Penginapan fleksibel', '\u7075\u6d3b\u5165\u4f4f'], tjTwo: ['Two ways to own', 'Dua cara untuk memiliki', '\u4e24\u79cd\u62e5\u6709\u65b9\u5f0f'],
    tjTwoP: ['Both are run by T Journey. The difference is whether you keep dates for yourself.', 'Kedua-duanya diuruskan oleh T Journey. Bezanya, sama ada anda menyimpan tarikh untuk diri sendiri.', '\u4e24\u79cd\u65b9\u5f0f\u90fd\u7531 T Journey \u6253\u7406\uff0c\u533a\u522b\u5728\u4e8e\u60a8\u662f\u5426\u4fdd\u7559\u65e5\u671f\u81ea\u5df1\u5165\u4f4f\u3002'],
    tjI: ['Investment', 'Pelaburan', '\u6295\u8d44\u578b'], tjL: ['Lifestyle', 'Gaya Hidup', '\u751f\u6d3b\u578b'],
    tjIh: ['Let T Journey run it', 'Biar T Journey uruskan', '\u4ea4\u7ed9 T Journey \u6253\u7406'], tjLh: ['Stay when you like', 'Menginap bila anda suka', '\u60f3\u4f4f\u5c31\u4f4f'],
    tjIp: ['All year round: guests stay, T Journey runs it, you earn.', 'Sepanjang tahun: tetamu menginap, T Journey uruskan, anda menjana pendapatan.', '\u5168\u5e74\u65e0\u4f11\uff1a\u4f4f\u5ba2\u5165\u4f4f\uff0cT Journey \u6253\u7406\uff0c\u60a8\u6709\u6536\u5165\u3002'],
    tjLp: ['Your own stays over Chinese New Year, the June school holidays and year end. Guests the rest.', 'Anda sendiri menginap semasa Tahun Baharu Cina, cuti sekolah bulan Jun dan hujung tahun. Selebihnya untuk tetamu.', '\u519c\u5386\u65b0\u5e74\u3001\u516d\u6708\u5b66\u6821\u5047\u671f\u548c\u5e74\u5e95\u7531\u60a8\u81ea\u5df1\u5165\u4f4f\uff0c\u5176\u4f59\u65f6\u95f4\u63a5\u5f85\u4f4f\u5ba2\u3002'],
    tjIt: [['Fully managed', 'Passive income', 'Optimised returns'], ['Diurus sepenuhnya', 'Pendapatan pasif', 'Pulangan dioptimumkan'], ['\u5168\u7a0b\u6258\u7ba1', '\u88ab\u52a8\u6536\u5165', '\u4f18\u5316\u56de\u62a5']],
    tjLt: [['Stay any time', 'Earn when away', 'Flexible usage'], ['Menginap bila-bila masa', 'Jana pendapatan semasa tidak menginap', 'Penggunaan fleksibel'], ['\u968f\u65f6\u5165\u4f4f', '\u4e0d\u4f4f\u65f6\u4e5f\u6709\u6536\u5165', '\u7075\u6d3b\u4f7f\u7528']],
    tjG: ['Guests \u00b7 {n} months', 'Tetamu \u00b7 {n} bulan', '\u4f4f\u5ba2 \u00b7 {n} \u4e2a\u6708'], tjY: ['You \u00b7 {n} months', 'Anda \u00b7 {n} bulan', '\u60a8 \u00b7 {n} \u4e2a\u6708'],
    tjMon: [['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'], ['1\u6708', '2\u6708', '3\u6708', '4\u6708', '5\u6708', '6\u6708', '7\u6708', '8\u6708', '9\u6708', '10\u6708', '11\u6708', '12\u6708']],
    tjCal: ['Calendar shown is an illustration; owners choose their own dates, subject to availability.', 'Kalendar yang ditunjukkan ialah ilustrasi sahaja; pemilik memilih tarikh sendiri, tertakluk kepada kekosongan.', '\u65e5\u5386\u4ec5\u4e3a\u793a\u610f\uff1b\u4e1a\u4e3b\u81ea\u884c\u9009\u62e9\u65e5\u671f\uff0c\u89c6\u4f9b\u5e94\u60c5\u51b5\u800c\u5b9a\u3002'],
    see1: ['See 1 {t} unit', 'Lihat 1 unit {t}', '\u67e5\u770b 1 \u4e2a {t} \u5355\u4f4d'],
    seeN: ['See {n} {t} units', 'Lihat {n} unit {t}', '\u67e5\u770b {n} \u4e2a {t} \u5355\u4f4d'], see: ['See {t} units', 'Lihat unit {t}', '\u67e5\u770b {t} \u5355\u4f4d']
  };
  function L() { var l = H.getAttribute('data-np-lang'); return l === 'ms' ? 1 : l === 'zh' ? 2 : 0; }
  function t(k, v) { var s = T[k][L()]; if (v) s = s.replace(/\{(\w)\}/g, function (m, x) { return v[x]; }); return s; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function tidy(s) { return String(s || '').replace(/[\s\u00a0]+/g, ' ').trim(); }
  function num(n) { return Number(n).toLocaleString('en-MY'); }
  function rm(n) { return 'RM' + num(Math.round(n)); }
  function day() { return new Date(Date.now() + 8 * 36e5).toISOString().slice(0, 10); }
  function ga(target, name) { try { if (typeof W.gtag === 'function') W.gtag('event', name || 'proj_click', { target: target }); } catch (e) {} }
  function own(src) { if (!src) return ''; try { var u = new URL(src, location.href); return u.protocol === 'https:' && /^(www\.)?inewproject\.com$/.test(u.hostname) && /^\/images\//.test(u.pathname) ? u.href : ''; } catch (e) { return ''; } }
  /* an element of ours: our own wording, never touched by the site's language switch */
  function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; e.setAttribute('data-np-skip', ''); if (html != null) e.innerHTML = html; return e; }
  /* a holder for copies of the page's own words: the language switch keeps translating them */
  function box(tag, cls) { var e = D.createElement(tag); if (cls) e.className = cls; return e; }
  function copy(node, into) { if (!node) return into; for (var i = 0; i < node.childNodes.length; i++) into.appendChild(node.childNodes[i].cloneNode(true)); var k = node.getAttribute && node.getAttribute('data-np-k'); if (k) { into.setAttribute('data-np-k', k); ['data-np-ws', 'data-np-sp', 'data-np-pm'].forEach(function (a) { var v = node.getAttribute(a); if (v) into.setAttribute(a, v); }); } return into; }
  /* the English wording of a page element, also after the language switch has run */
  function key(e) { if (!e) return ''; var k = e.getAttribute('data-np-k'); if (!k) { var c = e.querySelector('[data-np-k]'); k = c && tidy(c.textContent) === tidy(e.textContent) ? c.getAttribute('data-np-k') : ''; } k = k || e.textContent; return tidy(String(k).replace(/<\/?\d+\/?>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')); }
  var SKIP = /^(?:[-\u2013\u2014]+|n\/?a|tb[ac]|0|nil|none|no|-)?$/i;
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#1E9E5A"/><path d="M7.5 12.3l3 3 6-6.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---- the daily counts file (shared cache with the cards), strictly checked ---- */
  function okStr(v, max) { return typeof v === 'string' && v.length && v.length <= max && !/[<>"]/.test(v); }
  function valid(d) {
    if (!d || typeof d.t !== 'string' || !d.counts || typeof d.counts !== 'object') return null;
    var tm = Date.parse(d.t); if (!(tm > 0) || Date.now() - tm > MAXAGE || tm - Date.now() > 36e5) return null;
    var n = d.counts[slug]; if (!Number.isInteger(n) || n < 0 || n > 5000) return null;
    var out = { n: n, total: 0, lays: {} }, x = d.detail && d.detail[slug];
    if (x && typeof x === 'object') {
      if (Number.isInteger(x.total) && x.total >= n && x.total > 0 && x.total <= 5000) out.total = x.total;
      if (x.layouts && typeof x.layouts === 'object') Object.keys(x.layouts).forEach(function (k) { var c = x.layouts[k]; if (okStr(k, 40) && Number.isInteger(c) && c >= 0 && c <= 5000) out.lays[norm(k)] = c; });
    }
    return out;
  }
  function daily() {
    try { var s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s && s.day === day() && s.d && s.d.detail) { var v = valid(s.d); if (v) return Promise.resolve(v); } } catch (e) {}
    if (!W.fetch) return Promise.resolve(null);
    var ctl = W.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 5000);
    return fetch(SRC + '?d=' + day(), { credentials: 'omit', signal: ctl ? ctl.signal : undefined }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { clearTimeout(to); var v = valid(d); if (v) { try { sessionStorage.setItem(KEY, JSON.stringify({ day: day(), d: d })); } catch (e) {} } return v; })
      .catch(function () { clearTimeout(to); return null; });
  }
  function liveN(path) { try { var c = JSON.parse(localStorage.getItem('npc_units:' + path) || 'null'); return c && Date.now() - c.t < 6e5 && c.n > 0 ? c.n : 0; } catch (e) { return 0; } }
  function norm(s) { return tidy(s).toLowerCase().replace(/\s*[x\u00d7]\s*/g, 'x'); }

  /* ---- reading the page ---- */
  function rows() { return [].slice.call(D.querySelectorAll('#project-details .project-detail-item')).map(function (r) { var lb = r.querySelector('.project-detail-label'), v = r.querySelector('.project-detail-value'); return lb && v ? { lb: lb, v: v, k: key(lb).toLowerCase(), val: key(v) } : null; }).filter(function (r) { return r && r.k && !SKIP.test(r.val); }); }
  function fromPrice() { var vs = D.querySelectorAll('.key-facts .kf-value'), i, m; for (i = 0; i < vs.length; i++) { m = /^RM\s?([\d,]{4,})\s?\*?$/.exec(tidy(vs[i].textContent)); if (m) return m[1]; } m = vs.length && /RM\s?([\d,]{4,})/.exec(vs[0].textContent); return m ? m[1] : ''; }
  function row(R, re) { for (var i = 0; i < R.length; i++) if (re.test(R[i].k)) return R[i]; return null; }
  function plans(src) {
    var fp = src; if (!fp) try { fp = floorPlanData; } catch (e) { fp = null; }   // the page's own floor plan table
    if (!fp || typeof fp !== 'object') return [];
    var out = [], seen = {};
    Object.keys(fp).forEach(function (b) { var blk = fp[b]; if (!blk || typeof blk !== 'object') return;
      Object.keys(blk).forEach(function (ty) { var p = blk[ty]; if (ty === 'units' || !p || !Array.isArray(p.specs)) return;
        var s = {}; p.specs.forEach(function (x) { if (x && x.length > 1) s[tidy(x[0]).toLowerCase()] = tidy(x[1]); });
        var name = s.type || tidy(ty.replace(/-/g, ' ')); if (!name) return;
        var price = /([\d,]{4,})/.exec(s.price || ''), built = /([\d,.]+)/.exec(s['built-up'] || ''), psf = /([\d,]{2,})/.exec(s['price per sq ft'] || ''), beds = s.bedrooms || '', baths = s.bathrooms || '';
        var o = { name: name, img: own(p.image), price: price ? +price[1].replace(/,/g, '') : 0, built: built && +built[1].replace(/,/g, '') > 0 ? built[1] : '', psf: psf ? +psf[1].replace(/,/g, '') : 0,
          studio: /studio/i.test(beds), beds: /^\d+/.test(beds) ? parseInt(beds, 10) : 0, baths: /^\d+/.test(baths) ? parseInt(baths, 10) : 0 };
        var k = norm(name); if (seen[k]) { if (o.price && (!seen[k].price || o.price < seen[k].price)) { seen[k].price = o.price; seen[k].psf = o.psf; } if (!seen[k].img) seen[k].img = o.img; return; }
        seen[k] = o; out.push(o); }); });
    return out;
  }
  /* the page's own blocks (towers, rows of houses): [{ tab, units, lays }]; empty when there is one block or anything is unclear */
  function blocks() {
    var fp; try { fp = floorPlanData; } catch (e) { return []; } if (!fp || typeof fp !== 'object') return [];
    var tabs = [].slice.call(D.querySelectorAll('#floor-plan #blockTabs .floor-tab')), out = [];
    tabs.forEach(function (b) { var m = /switchBlock\(\s*'([^']+)'/.exec(b.getAttribute('onclick') || ''), blk = m && fp[m[1]]; if (!blk || typeof blk !== 'object' || !tidy(b.textContent)) return; var one = {}; one[m[1]] = blk; out.push({ tab: b, units: parseInt(blk.units, 10) || 0, lays: plans(one) }); });
    return out.length === tabs.length && out.length > 1 && out.some(function (x) { return x.lays.length; }) ? out : [];
  }
  function reward() {
    var opts = [].slice.call(D.querySelectorAll('.quick-ebooking-card .qc-opt')).slice(0, 2).map(function (o) { var img = o.querySelector('img'), te = o.querySelector('.qc-opt-title'), ve = o.querySelector('.qc-opt-value'), m = /RM\s?([\d,]+)/.exec(key(ve)); return te && m ? { src: own(img && img.getAttribute('src')), te: te, en: key(te), v: +m[1].replace(/,/g, '') } : null; }).filter(Boolean);
    if (!opts.length) { var r = D.querySelector('#e-enquiry .ebooking-reward'); if (r) { var te = r.querySelector('.ebooking-reward-title'), m = /RM\s?([\d,]+)/.exec(key(r.querySelector('.ebooking-reward-value'))), im = r.querySelector('img'); if (te && m) opts = [{ src: own(im && im.getAttribute('src')), te: te, en: key(te), v: +m[1].replace(/,/g, '') }]; } }
    return opts;
  }
  function shortName(en) {   // English only: "Brand New iPhone Duo (256GB)" -> iPhone Duo / 256GB
    var s = en.replace(/^brand new\s+/i, ''), m = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(s); if (m) return [m[1], m[2]];
    m = /^(touch\s*.n\s*go)\s+(ewallet credit)$/i.exec(s); if (m) return [m[1], 'eWallet credit'];
    return [s, ''];
  }

  var S = { lay: 0, about: false, places: false, fac: false, mp: false, edit: false, accA: false, accD: true, tjm: 'inv', down: 10, rate: 4.25, yrs: 35 }, dd = null, path = '', page = null, started = false;
  function monthly(price) { var P = price * (1 - S.down / 100), r = S.rate / 1200, n = S.yrs * 12; if (!(P > 0) || !(n > 0)) return 0; return r > 0 ? P * r / (1 - Math.pow(1 + r, -n)) : P / n; }
  function jump(id) { var e = D.getElementById(id); if (!e) return; try { e.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { e.scrollIntoView(); } }
  function put(id, node) { var old = D.getElementById(id); if (node) { node.id = id; if (old) old.parentNode.replaceChild(node, old); else page.appendChild(node); } else if (old) old.remove(); }
  function sec(cls) { var s = box('section', 'npj-s ' + (cls || '')), w = box('div', 'npj-w'); s.appendChild(w); s.w = w; return s; }

  /* ---- the price panel ---- */
  function panel(R, FP) {
    var p = box('aside', 'npj-panel'); p.setAttribute('aria-label', 'e-Enquiry');
    var st = row(R, /^status$/), type = row(R, /^property type$/), ten = row(R, /^tenure$/), built = row(R, /^built-?up$/), beds = row(R, /^bedrooms?( *\/ *bathrooms?)?$/), comp = row(R, /^(completion( year)?|expected completion)$/);
    var kind = st ? (/completed/i.test(st.val) ? 'done' : /pre.?launch|coming soon/i.test(st.val) ? 'pre' : '') : '';
    var top = box('div', 'npj-top');
    if (st) top.appendChild(copy(st.v, box('span', 'npj-st ' + kind)));
    if (type || ten) { var ty = box('span', 'npj-ty'); if (type) ty.appendChild(copy(type.v, box('span'))); if (type && ten) ty.appendChild(D.createTextNode(' \u00b7 ')); if (ten) ty.appendChild(copy(ten.v, box('span'))); top.appendChild(ty); }
    if (top.firstChild) p.appendChild(top);
    var kp = fromPrice(), aff = !!D.querySelector('.key-facts .npc-aff-kf');
    if (kp) { var fr = '<span>' + esc(t('from')) + '</span>', pr = '<b>RM' + esc(kp) + (aff ? '<i>*</i>' : '') + '</b>'; p.appendChild(el('div', 'npj-price', L() === 2 ? pr + fr : fr + pr)); if (aff) p.appendChild(el('div', 'npj-aff', esc(t('aff')))); }
    var cells = [];
    var bm = built && /([\d,]+)(?:\s*[-\u2013]\s*([\d,]+))?/.exec(built.val); if (bm) cells.push([esc(bm[1] + (bm[2] ? '\u2013' + bm[2] : '')), t('uSq')]);
    var b1 = beds ? tidy(beds.val.split('/')[0]).replace(/\s*[-\u2013]\s*/g, '\u2013') : ''; if (b1 && !SKIP.test(b1)) cells.push([esc(b1), t('uBed')]);
    if (ten) cells.push([ten.v, t('uTen')]);
    var ym = comp && /\b((?:19|20)\d\d)\b/.exec(comp.val); if (ym) cells.push([esc(ym[1]), kind === 'done' ? t('uDone') : t('uReady')]);
    if (cells.length) { var f = box('div', 'npj-facts n' + cells.length); cells.forEach(function (c) { var d = box('div'), b = box('b'); if (typeof c[0] === 'string') { b.innerHTML = c[0]; b.setAttribute('data-np-skip', ''); } else copy(c[0], b); d.appendChild(b); d.appendChild(el('span', '', esc(c[1]))); f.appendChild(d); }); p.appendChild(f); }
    var O = reward();
    if (O.length) { var same = O.every(function (o) { return o.v === O[0].v; }), rw = box('div', 'npj-rw');
      rw.appendChild(el('div', 'npj-rw-h', esc(O.length === 1 ? t('rwH1', { v: rm(O[0].v) }) : same ? t('rwH', { v: rm(O[0].v) }) : t('rwH0'))));
      var oo = box('div', 'npj-rw-o' + (O.length === 1 ? ' one' : ''));
      O.forEach(function (o) { var c = box('div', 'npj-rw-c'), tx = box('div'), b = box('b'); if (o.src) { var im = D.createElement('img'); im.src = o.src; im.alt = ''; c.appendChild(im); }
        var sn = shortName(o.en), sub = same ? '' : 'RM' + num(o.v);
        if (L() === 0) { b.textContent = sn[0]; b.setAttribute('data-np-skip', ''); sub = [sn[1], sub].filter(Boolean).join(' \u00b7 '); } else copy(o.te, b);
        tx.appendChild(b); if (sub) tx.appendChild(el('span', '', esc(sub))); c.appendChild(tx); oo.appendChild(c); });
      rw.appendChild(oo);
      var ft = el('div', 'npj-rw-f', '<span class="npj-rw-g">' + TICK + '<span>' + esc(t('rwG')) + '</span></span><button type="button" data-g="terms">' + esc(t('rwT')) + '</button>'); rw.appendChild(ft); p.appendChild(rw); }
    var ln = liveN(path), n = ln || (dd ? dd.n : -1), tot = dd ? dd.total : 0, none = !ln && dd && dd.n === 0 && dd.total > 0;
    var line = none ? [t('none')] : n > 0 ? [t('open'), tot >= n ? t('openT', { n: num(n), t: num(tot) }) : t('openN', { n: num(n) })] : [t('open')];
    p.appendChild(el('div', 'npj-open' + (none ? ' none' : ''), '<i></i><span>' + line.map(function (x, i) { return '<span>' + esc(x + (i < line.length - 1 ? ' \u00b7' : '')) + '</span>'; }).join(' ') + '</span>'));
    p.appendChild(el('a', 'npj-cta', esc(t('cta')) + ARROW)).setAttribute('data-g', 'cta');
    var a = p.lastChild; a.href = path + '#units'; a.target = '_blank'; a.rel = 'noopener';
    if (FP.length) p.appendChild(el('button', 'npj-plans', esc(t('plans')))).setAttribute('data-g', 'plans');
    p.appendChild(el('p', 'npj-note', t('note').split(' \u00b7 ').map(function (x, i, A) { return '<span>' + esc(x + (i < A.length - 1 ? ' \u00b7' : '')) + '</span>'; }).join(' ')));
    var dn = D.querySelector('#developer .dev-name'), dl = D.querySelector('#developer .dev-logo'), ds = own(dl && dl.getAttribute('src'));
    if (dn && tidy(dn.textContent)) p.appendChild(el('button', 'npj-dev', '<span>' + esc(t('dev')) + '</span>' + (ds ? '<img src="' + esc(ds) + '" alt="">' : '') + '<b>' + esc(tidy(dn.textContent)) + '</b><i aria-hidden="true">\u203a</i>')).setAttribute('data-g', 'developer');
    [].forEach.call(p.querySelectorAll('button'), function (b) { b.type = 'button'; });
    return p;
  }

  /* ---- About + Project details ---- */
  function about(R) {
    var src = D.querySelector('.page>section[id^="about-"]'), ps = src ? [].slice.call(src.querySelectorAll('.overview-text p,.about-card p')).filter(function (x) { return tidy(x.textContent); }) : [];
    var list = R.filter(function (r) { return !/^(price( range)?|tenure|built-?up|completion( year)?|expected completion|developer)$/.test(r.k); });
    var sA = null, sD = null;
    if (ps.length) { var a = box('div', 'npj-about' + (S.about ? ' open' : '') + (S.accA ? ' acc' : '')), h = src.querySelector('.sec-title'); if (h) a.appendChild(acc(copy(h, box('h2')), 'accA'));
      var name = tidy((D.querySelector('.hero-title') || {}).textContent).toLowerCase(), seen = 0, hid = 0;
      ps.forEach(function (x) { if (tidy(x.textContent).toLowerCase() === name) return; var c = clean(copy(x, box('p'))); if (seen >= 140) { c.className = 'x'; hid++; } var tx = tidy(x.textContent); seen += tx.length + 1.5 * (tx.match(/[\u3400-\u9fff]/g) || []).length; a.appendChild(c); });
      if (hid) { var b = el('button', 'npj-link', esc(t(S.about ? 'less' : 'more'))); b.type = 'button'; b.setAttribute('data-g', 'about'); b.setAttribute('aria-expanded', S.about ? 'true' : 'false'); a.appendChild(b); }
      sA = sec(''); sA.w.appendChild(a); }
    if (list.length) { var d = box('div', 'npj-det' + (S.accD ? ' acc' : '')); d.appendChild(acc(el('h2', '', esc(t('details'))), 'accD')); var dl = box('dl', 'npj-dl' + (list.length % 4 && !(list.length % 3) ? ' c3' : ''));
      list.forEach(function (r) { var w = box('div'); w.appendChild(copy(r.lb, box('dt'))); w.appendChild(copy(r.v, box('dd'))); dl.appendChild(w); }); d.appendChild(dl);
      sD = sec('npj-grey'); sD.w.appendChild(d); }
    return [sA, sD];
  }

  function clean(c) { [].forEach.call(c.querySelectorAll('[style]'), function (e) { e.removeAttribute('style'); }); var l; while ((l = c.lastChild) && (l.nodeName === 'BR' || (l.nodeType === 3 && !tidy(l.nodeValue)))) c.removeChild(l); return c; }
  function acc(h, k) { h.classList.add('npj-acc'); h.setAttribute('data-g', k); h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-expanded', S[k] ? 'true' : 'false'); return h; }

  /* ---- Location ---- */
  function places() {
    var cards = [].slice.call(D.querySelectorAll('#amenities .amenity-card')).map(function (c) { var h = c.querySelector('h4'), rs = [].slice.call(c.querySelectorAll('.amx-row')).filter(function (r) { return r.querySelector('.amx-name'); }); return h && rs.length ? { h: h, rs: rs } : null; }).filter(Boolean);
    if (!cards.length) return null;
    var s = sec(''), total = 0, extra = false; s.w.appendChild(el('h2', '', esc(t('loc'))));
    var wrap = box('div', 'npj-locs' + (S.places ? ' open' : '')), g = box('div', 'npj-cats'); wrap.appendChild(g);
    cards.forEach(function (c) { var cat = box('div', 'npj-cat'); cat.appendChild(copy(c.h, box('h3'))); total += c.rs.length; if (c.rs.length > 2) extra = true;
      c.rs.forEach(function (r) { var nm = r.querySelector('.amx-name'), km = /[\d.,]+\s*km/i.exec(key(nm.querySelector('small')) || ''), ch = r.querySelector('.amx-chip'), left = copy(nm, box('span')), sm = left.querySelector('small'); if (sm) sm.remove(); left.removeAttribute('data-np-k');
        var pl = box('div', 'npj-pl'); pl.appendChild(left); var right = [km && km[0], ch && tidy(ch.textContent)].filter(Boolean).join(' \u00b7 '); if (right) pl.appendChild(el('span', '', esc(right))); cat.appendChild(pl); });
      g.appendChild(cat); });
    s.w.appendChild(wrap);
    var f = box('div', 'npj-loc-f');
    if (!S.places && (extra || cards.length > 2)) { var b = el('button', 'npj-link' + (extra ? '' : ' npj-only-m'), esc(t('allP', { n: total }))); b.type = 'button'; b.setAttribute('data-g', 'places'); f.appendChild(b); }
    if (f.firstChild) s.w.appendChild(f);
    return s;
  }

  /* ---- Facilities ---- */
  function facilities() {
    var cards = [].slice.call(D.querySelectorAll('#facilities .plain-card')).map(function (c) { var im = c.querySelector('img'), nm = c.querySelector(':scope > span:not(.facility-icon)') || c.querySelector('span:last-child'); return nm && tidy(nm.textContent) ? { src: own(im && im.getAttribute('src')), nm: nm } : null; }).filter(Boolean);
    if (!cards.length) return null;
    var s = sec(''), w = box('div', 'npj-fac' + (S.fac ? ' open' : '')); s.w.appendChild(el('h2', '', esc(t('fac')))); s.w.appendChild(w);
    var ul = box('ul', 'npj-fac-l'), MAX = 9, over = cards.length > MAX + 1 ? cards.length - MAX : 0;
    cards.forEach(function (c, i) { if (over && i === MAX) { var mi = el('li', 'npj-fac-mi', '<button type="button" class="npj-fac-m" data-g="fac" aria-label="' + esc(t('facM', { n: over })) + '"><i>+' + over + '</i></button>'); ul.appendChild(mi); }
      var li = box('li'), ic = box('i'); if (c.src) { var im = D.createElement('img'); im.src = c.src; im.alt = ''; im.loading = 'lazy'; ic.appendChild(im); } li.appendChild(ic); li.appendChild(copy(c.nm, box('span'))); ul.appendChild(li); });
    if (!over) w.classList.add('open');
    w.appendChild(ul);
    var p = box('p', 'npj-fac-t'), M2 = 6, o2 = cards.length > M2 + 1 ? cards.length - M2 : 0;   // phones: one sentence
    cards.forEach(function (c, i) { var sp = copy(c.nm, box('span', o2 && i >= M2 ? 'x' : '')); p.appendChild(sp); if (i < cards.length - 1) { var cm = box('span', o2 && i >= M2 - 1 ? 'x' : ''); cm.textContent = ', '; p.appendChild(cm); } });
    if (o2) { p.appendChild(D.createTextNode(' ')); var b = el('button', 'npj-link', esc(t('facM', { n: o2 }))); b.type = 'button'; b.setAttribute('data-g', 'fac'); p.appendChild(b); }
    w.appendChild(p);
    return s;
  }

  /* ---- Master plan: the site's own picture and description ---- */
  function masterplan() {
    var m = D.getElementById('masterplan'), im = m && m.querySelector('.npm-pic img,.visual-frame img'), src = own(im && im.getAttribute('src')); if (!src) return null;
    var s = sec(''), g = box('div', 'npj-mp'); s.w.appendChild(el('h2', '', esc(t('navM')))); s.w.appendChild(g);
    var b = el('button', 'npj-mp-pic', '<span>' + esc(t('big')) + '</span>'), pic = D.createElement('img'); pic.src = src; pic.alt = im.getAttribute('alt') || ''; pic.loading = 'lazy'; b.type = 'button'; b.setAttribute('data-g', 'plan'); b.setAttribute('data-src', src); b.setAttribute('aria-label', t('big') + ': ' + t('navM')); b.insertBefore(pic, b.firstChild); g.appendChild(b);
    var d = m.querySelector('.npm-c'), fl = m.querySelector('.fact-stack .fact-label'), fv = m.querySelector('.fact-stack .fact-value strong'), tx = box('div', 'npj-mp-t');
    if (fl && fv && tidy(fv.textContent) && !SKIP.test(tidy(fv.textContent))) { var f = box('p', 'npj-mp-f'); f.appendChild(copy(fl, box('span'))); f.appendChild(copy(fv, box('b'))); tx.appendChild(f); }
    if (d && tidy(d.textContent)) { var c = clean(copy(d, box('div', 'npj-mp-d' + (S.mp ? ' open' : '')))), n = tidy(d.textContent), len = n.length + 1.5 * (n.match(/[\u3400-\u9fff]/g) || []).length; tx.appendChild(c);
      if (len > 420) { var r = el('button', 'npj-link', esc(t(S.mp ? 'less' : 'more'))); r.type = 'button'; r.setAttribute('data-g', 'mp'); r.setAttribute('aria-expanded', S.mp ? 'true' : 'false'); tx.appendChild(r); } else c.classList.add('open'); }
    if (tx.firstChild) g.appendChild(tx); else g.classList.add('npj-mp-1');
    return s;
  }

  /* ---- Floor plan ---- */
  function bedsTxt(o) { return o.studio ? t('studio') : o.beds ? t(o.beds === 1 ? 'bed1' : 'bedN', { n: o.beds }) : ''; }
  function shown(name) { return name.replace(/\s+x\s+/gi, ' \u00d7 '); }
  /* open units of one layout: a number when the daily file knows it, else undefined */
  function avail(o) { if (!dd) return undefined; var k = norm(o.name); if (k in dd.lays) return dd.lays[k]; var sum = 0, any = false; Object.keys(dd.lays).forEach(function (x) { sum += dd.lays[x]; any = true; }); return any && sum === dd.n ? 0 : undefined; }
  function layouts(FP) {
    if (!FP.length) return null;
    var B = blocks(), cnt = {};
    if (B.length) { B.forEach(function (b) { b.lays.forEach(function (o) { var k = norm(o.name); cnt[k] = (cnt[k] || 0) + 1; }); });
      var first = -1, open = -1; B.forEach(function (b, i) { if (!b.lays.length) return; if (first < 0) first = i; if (open < 0 && b.lays.some(function (o) { return avail(o) > 0; })) open = i; });
      if (!S.picked) S.blk = open < 0 ? first : open;
      if (!(S.blk >= 0) || S.blk >= B.length || !B[S.blk].lays.length) S.blk = first;
      FP = B[S.blk].lays; }
    S.cur = FP;
    if (!S.picked) { S.lay = 0; for (var q = 0; q < FP.length; q++) if (avail(FP[q]) > 0) { S.lay = q; break; } }
    if (S.lay >= FP.length) S.lay = 0;
    var s = sec('npj-grey'); s.w.appendChild(el('h2', '', esc(t('lay'))));
    if (B.length) { var tb = box('div', 'npj-blks'); B.forEach(function (b, i) { var x = box('button', 'npj-blk' + (i === S.blk ? ' on' : '')); x.type = 'button'; x.appendChild(copy(b.tab, box('b'))); if (b.units > 0) x.appendChild(el('span', '', esc(t('unitsN', { n: num(b.units) }))));
        if (b.lays.length) { x.setAttribute('data-g', 'blk'); x.setAttribute('data-i', i); x.setAttribute('aria-pressed', i === S.blk ? 'true' : 'false'); } else x.disabled = true; tb.appendChild(x); }); s.w.appendChild(tb); }
    var g = el('div', 'npj-lays c' + Math.min(FP.length, 4));
    FP.forEach(function (o, i) { var av = cnt[norm(o.name)] > 1 ? undefined : avail(o), l2 = [bedsTxt(o), o.built ? o.built + ' ' + t('uSq') : ''].filter(Boolean).join(' \u00b7 ');
      g.appendChild(el('button', 'npj-lay' + (i === S.lay ? ' on' : ''), (o.img ? '<img src="' + esc(o.img) + '" alt="" loading="lazy">' : '') + '<div><b>' + esc(shown(o.name)) + '</b>' + (l2 ? '<span class="s">' + esc(l2) + '</span>' : '') +
        (o.price ? '<span class="p">' + esc(t('from')) + ' ' + rm(o.price) + '</span>' : '') + (av > 0 ? '<span class="a">' + esc(t('avail', { n: num(av) })) + '</span>' : '') + '</div>'));
      var b = g.lastChild; b.type = 'button'; b.setAttribute('data-g', 'lay'); b.setAttribute('data-i', i); b.setAttribute('aria-pressed', i === S.lay ? 'true' : 'false'); });
    if (FP.length > 1) s.w.appendChild(g);
    var o = FP[S.lay], av = cnt[norm(o.name)] > 1 ? undefined : avail(o), pick = el('div', 'npj-pick'), mo = o.price ? monthly(o.price) : 0;
    var spec = [[t('sBuilt'), o.built ? o.built + ' ' + t('uSq') : ''], [t('sBed'), o.studio ? t('studio') : o.beds || ''], [t('sBath'), o.baths || ''], [t('sPsf'), o.psf ? rm(o.psf) : '']].filter(function (x) { return x[1]; });
    pick.innerHTML = (o.img ? '<button type="button" class="npj-plan" data-g="plan" data-src="' + esc(o.img) + '"><img src="' + esc(o.img) + '" alt="' + esc(shown(o.name)) + '"><span>' + esc(t('big')) + '</span></button>' : '') +
      '<div class="npj-spec"><div class="n">' + esc([shown(o.name), bedsTxt(o)].filter(Boolean).join(' \u00b7 ')) + '</div>' +
      (o.price ? '<div class="f">' + esc(t('from')) + ' ' + rm(o.price) + '</div>' : '') +
      (mo ? '<div class="m"><span class="npj-mo">' + t('month', { v: rm(mo) }) + '</span><button type="button" data-g="edit" aria-expanded="' + (S.edit ? 'true' : 'false') + '">' + esc(t('change')) + '</button></div>' +
        (S.edit ? '<div class="npj-mc"><label>' + esc(t('mDown')) + '<input type="number" inputmode="decimal" min="0" max="90" step="1" data-m="down" value="' + S.down + '"></label><label>' + esc(t('mRate')) + '<input type="number" inputmode="decimal" min="0" max="15" step="0.05" data-m="rate" value="' + S.rate + '"></label><label>' + esc(t('mYrs')) + '<input type="number" inputmode="numeric" min="1" max="35" step="1" data-m="yrs" value="' + S.yrs + '"></label></div>' : '') : '') +
      (spec.length ? '<dl>' + spec.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
      '<a class="npj-red" data-g="lay-cta" target="_blank" rel="noopener" href="' + esc(path + '#units') + '">' + esc(av === 1 ? t('see1', { t: shown(o.name) }) : av > 0 ? t('seeN', { n: num(av), t: shown(o.name) }) : av === 0 ? t('cta') : t('see', { t: shown(o.name) })) + '</a>' +
      (mo ? '<p class="fine">' + esc(t('fine', { d: S.down, r: S.rate, y: S.yrs })) + '</p>' : '') + '</div>';
    if (!o.img) pick.style.gridTemplateColumns = 'minmax(0,1fr)';
    s.w.appendChild(pick);
    return s;
  }

  /* ---- the section menu ---- */
  function nav(has) {
    var host = D.querySelector('.section-nav'); if (!host) return;
    var old = host.querySelector('.npj-nav'), n = el('div', 'npj-nav'), kp = fromPrice();
    var items = [['overview', t('navO'), '']].concat(D.getElementById('t-journey') ? [['t-journey', t('navT'), 'npj-tj']] : [], has.mp ? [['npj-mp', t('navM'), '']] : [], has.lay ? [['npj-lay', t('navF'), '']] : [], has.fac ? [['npj-fac', t('navA'), '']] : [], has.loc ? [['npj-loc', t('navL'), '']] : [], D.getElementById('developer') ? [['developer', t('dev'), '']] : []);   // same order as the page
    n.innerHTML = '<div class="npj-nav-l">' + items.map(function (x) { return '<button type="button" class="' + x[2] + '" data-to="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' +
      '<div class="npj-nav-r">' + (kp ? '<span class="npj-nav-p">' + esc(t('from')) + '<b>RM' + esc(kp) + '</b></span>' : '') + '<a data-g="nav-cta" target="_blank" rel="noopener" href="' + esc(path + '#units') + '">' + esc(t('cta')) + '</a></div>';
    if (old) host.replaceChild(n, old); else host.appendChild(n);
    spy();
  }
  var sq = 0;
  function spy() { sq = 0; var bs = D.querySelectorAll('.npj-nav-l button'), cur = null, lim = 150 * (parseFloat(getComputedStyle(H).getPropertyValue('--k')) || 1);
    [].forEach.call(bs, function (b) { var e = D.getElementById(b.getAttribute('data-to')); if (e && e.offsetParent !== null && e.getBoundingClientRect().top <= lim && (!cur || e.getBoundingClientRect().top >= cur[1])) cur = [b, e.getBoundingClientRect().top]; });
    [].forEach.call(bs, function (b, i) { b.classList.toggle('on', cur ? b === cur[0] : i === 0); });
    var c = D.querySelector('.npj-cta'), r = c && c.getBoundingClientRect(), vis = !!r && r.height > 0 && r.bottom > 0 && r.top < W.innerHeight; if (H.classList.contains('npj-ctav') !== vis) H.classList.toggle('npj-ctav', vis); }

  /* ---- Similar projects: "From RMx" only, nothing empty ---- */
  function similar() {
    [].forEach.call(D.querySelectorAll('#similar-projects .similar-card'), function (c) { var pr = c.querySelector('.similar-price'), sz = c.querySelector('.similar-size'), m = pr && /RM\s?([\d,]{4,})/.exec(key(pr)), have = c.querySelector('.npj-from'), want = m ? t('from') + ' RM' + m[1] : '';
      if (sz) { var bad = !/\d/.test(sz.textContent); if (sz.classList.contains('npj-hide') !== bad) sz.classList.toggle('npj-hide', bad); }
      if (have && have.textContent === want) return; if (have) have.remove(); if (!want || !pr) return;
      var f = el('div', 'npj-from', esc(want)); pr.parentNode.insertBefore(f, pr.nextSibling); });
  }

  function devHead() { var c = D.querySelector('#developer>.container'); if (!c) return; var nog = !c.querySelector('.npd-ask .npd-hq .value'), sc = D.getElementById('developer'); if (sc.classList.contains('npj-nog') !== nog) sc.classList.toggle('npj-nog', nog);
    var h = c.querySelector('.npj-devh'), html = '<span class="d">' + esc(t(nog ? 'dev' : 'devH')) + '</span><span class="m">' + esc(t(nog ? 'dev' : 'galH')) + '</span>';
    if (!h) { h = el('div', 'npj-devh'); c.insertBefore(h, c.firstChild); } if (h.innerHTML !== html) h.innerHTML = html; }

  /* ---- T Journey: the section's own words (its script writes them in the visitor's language) in the new layout ---- */
  var OURS = /^https:\/\/cdn\.jsdelivr\.net\/gh\/yewbryan091-eng\/inewproject-lang@[0-9a-f]{40}\/listing\/[\w.-]+$/, tjWatch = null;
  var TJI = { star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17.75l-6.172 3.245l1.179-6.873l-5-4.867l6.9-1l3.086-6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12l2 2l4-4"/><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1-8.5 15a12 12 0 0 1-8.5-15a12 12 0 0 0 8.5-3"/></svg>',
    up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6l4 4l8-8"/><path d="M14 7h7v7"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12H3l9-9l9 9h-2"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"/></svg>',
    file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z"/></svg>' };
  function tjw(x) { return esc(x).replace(/T Journey/g, 'T\u00a0Journey'); }
  function tjCard(k) { var inv = k === 'inv', you = inv ? [] : [1, 5, 11];
    return '<div class="npj-tjc ' + k + (S.tjm === k ? ' on' : '') + '"><div class="k">' + TJI[inv ? 'up' : 'home'] + '<span>' + esc(t(inv ? 'tjI' : 'tjL')) + '</span></div><h4>' + tjw(t(inv ? 'tjIh' : 'tjLh')) + '</h4><p>' + tjw(t(inv ? 'tjIp' : 'tjLp')) + '</p>' +
      '<ul class="tg">' + T[inv ? 'tjIt' : 'tjLt'][L()].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="cal"><div class="lb"><b>' + esc(t('tjG', { n: 12 - you.length })) + '</b>' + (you.length ? '<b class="y">' + esc(t('tjY', { n: you.length })) + '</b>' : '') + '</div>' +
      '<div class="ms" aria-hidden="true">' + T.tjMon[L()].map(function (m, i) { return '<span' + (you.indexOf(i) >= 0 ? ' class="y"' : '') + '><i></i>' + esc(m) + '</span>'; }).join('') + '</div></div></div>'; }
  function tj() {
    var s = D.getElementById('t-journey'); if (!s) return;
    if (tjWatch !== s) { tjWatch = s; try { new MutationObserver(function () { if (started) try { tj(); } catch (e) {} }).observe(s, { childList: true, subtree: true, characterData: true }); } catch (e) {} }
    var mine = s.querySelector(':scope>.npj-tjn'), src = s.querySelector(':scope>.container:not(.npj-tjn)');
    var h = src && src.querySelector('.nptj-h'), pts = src ? src.querySelectorAll('.nptj-pt') : [], fine = src && src.querySelector('.nptj-fine'), ok = h && pts.length === 4 && fine && tidy(h.textContent) && tidy(fine.textContent);
    var P = ok ? [].map.call(pts, function (p) { var b = p.querySelector('b'), d = p.querySelector('span'); return [tidy(b && b.textContent), tidy(d && d.textContent)]; }) : [];
    if (!ok || P.some(function (x) { return !x[0] || !x[1]; })) { if (mine) mine.remove(); s.classList.remove('npj-tjx'); return; }   // anything missing: the section keeps its own look
    var ht = tidy(h.textContent), cut = ht.indexOf('T Journey'), lead = src.querySelector('.nptj-lead'), lg = src.querySelector('img.nptj-logo'), ls = lg && lg.getAttribute('src'), bro = src.querySelector('a.nptj-bro'), bh = bro && bro.getAttribute('href'), bb = bro && bro.querySelector('b'), bi = bro && bro.querySelector('i');
    var n3 = (/\d+(?:\.\d+)?%/.exec(P[2][1]) || [''])[0], n4 = /(^|\D)365(\D|$)/.test(P[3][0]) ? '365' : '';
    var pk = function (top, a, b) { return '<div>' + top + '<b>' + tjw(a) + '</b><span>' + tjw(b) + '</span></div>'; };
    var html = '<div class="npj-tja"><div><div class="npj-tjh">' + (OURS.test(ls || '') ? '<img src="' + esc(ls) + '" alt="T Journey" width="420" height="413">' : '') + '<h2>' + (cut > 0 ? '<span>' + tjw(ht.slice(0, cut)) + '</span><b>' + tjw(ht.slice(cut)) + '</b>' : tjw(ht)) + '</h2></div>' +
      (lead && tidy(lead.textContent) ? '<p class="npj-tjl">' + tjw(tidy(lead.textContent)) + '</p>' : '') + '</div>' +
      '<div class="npj-tjp">' + pk('<i>' + TJI.star + '</i>', P[0][0], P[0][1]) + pk('<i>' + TJI.shield + '</i>', P[1][0], P[1][1]) + pk(n3 ? '<em>' + esc(n3) + '</em>' : '', P[2][0], P[2][1]) + pk(n4 ? '<em>' + n4 + '</em>' : '', n4 ? t('tjFlex') : P[3][0], P[3][1]) + '</div></div>' +
      '<div class="npj-tjw"><div class="hd"><h3>' + esc(t('tjTwo')) + '</h3><p>' + tjw(t('tjTwoP')) + '</p></div>' +
      '<div class="npj-tjt" role="group" aria-label="' + esc(t('tjTwo')) + '">' + ['inv', 'life'].map(function (k) { return '<button type="button" data-g="tjm" data-k="' + k + '" aria-pressed="' + (S.tjm === k) + '">' + esc(t(k === 'inv' ? 'tjI' : 'tjL')) + '</button>'; }).join('') + '</div>' +
      tjCard('inv') + tjCard('life') + '</div>' +
      '<div class="npj-tjf">' + (OURS.test(bh || '') && bb && tidy(bb.textContent) ? '<a class="npj-tjb" href="' + esc(bh) + '" target="_blank" rel="noopener" data-g="tjbro">' + TJI.file + '<b>' + tjw(tidy(bb.textContent)) + '</b>' + (bi && tidy(bi.textContent) ? '<i>' + esc(tidy(bi.textContent)) + '</i>' : '') + '</a>' : '') +
      '<p>' + esc(t('tjCal')) + ' ' + tjw(tidy(fine.textContent)) + '</p></div>';
    s.classList.add('npj-tjx');
    if (mine && mine.__h === html) return;
    if (!mine) { mine = el('div', 'container npj-tjn'); s.appendChild(mine); }
    mine.__h = html; mine.innerHTML = html;
    var im = mine.querySelector('.npj-tjh img'); if (im) im.addEventListener('error', function () { im.style.display = 'none'; });
  }

  /* the fact tile: four across when every word fits, else two by two (long words in any language) */
  function fit() { var f = D.querySelector('.npj-panel .npj-facts'); if (!f || f.children.length < 3) return; f.classList.remove('two'); var bad = [].some.call(f.querySelectorAll(':scope>div>b,:scope>div>span'), function (e) { var r = D.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width > e.getBoundingClientRect().width - 2; }); if (bad) f.classList.add('two'); }
  var fq = []; function fitSoon() { fq.forEach(clearTimeout); fit(); fq = [300, 1200, 3000].map(function (ms) { return setTimeout(fit, ms); }); }

  var seenLay = -1, seenBlk = -1;
  function paint() {
    var ae = D.activeElement; if (ae && ae.getAttribute && ae.getAttribute('data-m') && started) { later(1500); return; }
    var R = rows(), FP = plans(), grid = D.querySelector('.gallery-grid'), old = grid.querySelector('.npj-panel'), p = panel(R, FP);
    if (old) grid.replaceChild(p, old); else grid.appendChild(p);
    var ab = about(R), a = ab[0], dt = ab[1], l = places(), f = facilities(), mp = masterplan(), y = layouts(FP), row = D.querySelector('.npj-lays'), sx = row && seenBlk === S.blk ? row.scrollLeft : 0, brow = D.querySelector('.npj-blks'), bx = brow ? brow.scrollLeft : 0;
    if (f && l) l.classList.add('npj-near');
    var dvs = D.getElementById('developer'), dn = !!(f || l); if (dvs && dvs.classList.contains('npj-dnear') !== dn) dvs.classList.toggle('npj-dnear', dn);
    if (mp && a) mp.classList.add('npj-near');
    put('npj-det', dt); put('npj-about', a); put('npj-loc', l); put('npj-fac', f); put('npj-mp', mp); put('npj-lay', y);
    row = D.querySelector('.npj-lays');
    if (row && row.scrollWidth > row.clientWidth + 2) { row.scrollLeft = sx; var on = row.querySelector('.npj-lay.on'), f0 = row.firstElementChild;
      if (on && f0 && seenLay !== S.lay) { var x = on.offsetLeft - f0.offsetLeft, pd = parseFloat(getComputedStyle(row).paddingLeft) || 0; if (x < sx - 2 || x + on.offsetWidth > sx + row.clientWidth - pd + 2) row.scrollLeft = x; } }
    seenLay = S.lay;
    brow = D.querySelector('.npj-blks');
    if (brow && brow.scrollWidth > brow.clientWidth + 2) { brow.scrollLeft = bx; var bo = brow.querySelector('.npj-blk.on'), b0 = brow.firstElementChild;
      if (bo && b0 && seenBlk !== S.blk) { var bX = bo.offsetLeft - b0.offsetLeft, bp = parseFloat(getComputedStyle(brow).paddingLeft) || 0; if (bX < bx - 2 || bX + bo.offsetWidth > bx + brow.clientWidth - bp + 2) brow.scrollLeft = bX; } }
    seenBlk = S.blk;
    nav({ lay: !!y, fac: !!f, loc: !!l, mp: !!mp }); similar(); devHead(); tj(); fitSoon();
  }
  var pq = 0, pn = 0, pt = 0;
  function later(ms) { var now = Date.now(); if (now - pt > 10000) { pt = now; pn = 0; } if (++pn > 40) return; clearTimeout(pq); pq = setTimeout(function () { try { paint(); } catch (e) {} }, ms || 150); }
  function off() { started = false; H.classList.remove('npj-on', 'npj-pre', 'npj-ctav'); try { var dv = D.getElementById('developer'); if (dv) dv.classList.remove('npj-nog', 'npj-dnear'); var tjs = D.getElementById('t-journey'); if (tjs) tjs.classList.remove('npj-tjx'); [].forEach.call(D.querySelectorAll('.npj-s,.npj-panel,.npj-nav,.npj-from,.npj-devh,.npj-tjn'), function (e) { e.remove(); }); } catch (e) {} }

  function click(e) {
    var a = e.target.closest ? e.target.closest('[data-g],[data-to]') : null; if (!a || !a.closest('.npj-s,.npj-panel,.npj-nav,.npj-tjn')) return;
    var to = a.getAttribute('data-to'); if (to) { ga('nav-' + to); jump(to); return; }
    var g = a.getAttribute('data-g'); ga(g);
    if (g === 'plans') jump('npj-lay');
    else if (g === 'developer') jump('developer');
    else if (g === 'terms') { var m = D.getElementById('ebooking-tnc-modal'); if (m) { if (m.parentNode !== D.body) D.body.appendChild(m); m.style.display = 'flex'; } else W.open('/rewards-terms/', '_blank', 'noopener'); }
    else if (g === 'about') { S.about = !S.about; later(0); }
    else if (g === 'tjm') { S.tjm = a.getAttribute('data-k') === 'life' ? 'life' : 'inv'; tj(); }
    else if (g === 'accA' || g === 'accD') { if (W.matchMedia && W.matchMedia('(max-width:767.98px)').matches) { S[g] = !S[g]; later(0); } }
    else if (g === 'places') { S.places = true; later(0); }
    else if (g === 'fac') { S.fac = true; later(0); }
    else if (g === 'mp') { S.mp = !S.mp; later(0); }
    else if (g === 'blk') { S.blk = +a.getAttribute('data-i') || 0; S.lay = 0; S.picked = true; later(0); }
    else if (g === 'lay') { S.lay = +a.getAttribute('data-i') || 0; S.picked = true; later(0); }
    else if (g === 'edit') { S.edit = !S.edit; later(0); }
    else if (g === 'plan') { var src = a.getAttribute('data-src'); try { if (typeof W.openImageModal === 'function') W.openImageModal('image', src); else W.open(src, '_blank', 'noopener'); } catch (x) {} }
  }
  function input(e) {
    var i = e.target, k = i && i.getAttribute && i.getAttribute('data-m'); if (!k || !i.closest('.npj-s')) return;
    var v = parseFloat(i.value), lim = { down: [0, 90], rate: [0, 15], yrs: [1, 35] }[k]; if (!(v >= lim[0] && v <= lim[1])) return;
    S[k] = v; var FP = S.cur || plans(), o = FP[S.lay], s = i.closest('.npj-spec'); if (!o || !s) return;
    var mo = s.querySelector('.npj-mo'), fine = s.querySelector('.fine'); if (mo) mo.innerHTML = t('month', { v: rm(monthly(o.price)) }); if (fine) fine.textContent = t('fine', { d: S.down, r: S.rate, y: S.yrs });
  }

  function start() {
    if (started) return;
    var link = D.querySelector('a[href*="/project/' + slug + '/e-enquiry"]'), grid = D.querySelector('.gallery-grid'); page = D.querySelector('.page');
    if (!link || !grid || !page || !D.querySelector('.gallery-main') || !D.querySelector('.key-facts .kf-value') || getComputedStyle(H).getPropertyValue('--npj-css').trim() !== '2') return off();
    var enq = new URL(link.getAttribute('href'), location.href); if (enq.origin !== location.origin || enq.pathname.replace(/\/?$/, '/') !== '/project/' + slug + '/e-enquiry/') return off();
    path = enq.pathname.replace(/\/?$/, '/');
    H.classList.add('npj-on'); started = true;
    paint();
    H.classList.remove('npj-pre');
    setTimeout(function () { ga('new', 'proj_view'); }, 1500);
    hashJump(); W.addEventListener('hashchange', function () { if (started) hashJump(); });
    D.addEventListener('click', click); D.addEventListener('input', input);
    D.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('npj-acc')) { e.preventDefault(); click(e); } });
    W.addEventListener('scroll', function () { if (!sq) sq = requestAnimationFrame(spy); }, { passive: true });
    var rq; W.addEventListener('resize', function () { clearTimeout(rq); rq = setTimeout(function () { if (started) { fit(); spy(); } }, 150); });
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { if (started) fit(); });
    daily().then(function (v) { if (v && started) { dd = v; later(0); } });
    var watch = function (n, o) { if (n) try { new MutationObserver(function () { if (started) later(200); }).observe(n, o); } catch (e) {} }, deep = { childList: true, subtree: true, characterData: true };
    ['#project-details', '#amenities', '#facilities', '#masterplan', '.key-facts', '.page>section[id^="about-"]'].forEach(function (s) { watch(D.querySelector(s), deep); });
    ['#similar-projects', '#developer', '.quick-ebooking-card'].forEach(function (x) { watch(D.querySelector(x), { childList: true, subtree: true }); });
    try { new MutationObserver(function (ms) { if (started && ms.some(function (m) { return [].some.call(m.addedNodes, function (x) { return x.nodeType === 1 && !/\bnpj-s\b/.test(x.className || ''); }); })) later(200); }).observe(page, { childList: true }); } catch (e) {}
    try { new MutationObserver(function () { if (started) later(450); }).observe(H, { attributes: true, attributeFilter: ['data-np-lang'] }); } catch (e) {}
    addEventListener('storage', function (e) { if (started && e.key === 'npc_units:' + path) later(0); });
  }
  function hashJump() { var h = location.hash.slice(1), to = { 'floor-plan': 'npj-lay', facilities: 'npj-fac', amenities: 'npj-loc', map: 'npj-loc', masterplan: 'npj-mp', 'project-details': 'npj-det', 'selling-points': 'npj-about' }[h] || (/^about-/.test(h) ? 'npj-about' : ''), e = to && D.getElementById(to); if (e) e.scrollIntoView(); }
  function safe() { try { start(); } catch (e) { off(); } }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', safe); else safe();
  setTimeout(function () { if (H.classList.contains('npj-pre')) { if (started) H.classList.remove('npj-pre'); else off(); } }, 3500);
})();
