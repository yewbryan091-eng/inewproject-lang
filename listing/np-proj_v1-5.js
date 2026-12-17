/* iNewProject . project page v1-5 (needs listing/np-proj_v1-4.css). v1-5 = v1-4 + a layout exactly RM1,000 under the start price also counts as lower. One template for every e-Enquiry project page: it reads the page's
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
    navO: ['Overview', 'Gambaran', '\u6982\u89c8'], navM: ['Master plan', 'Pelan induk', '\u603b\u4f53\u89c4\u5212'], navF: ['Floor plan', 'Pelan lantai', '\u5e73\u9762\u56fe'], navT: ['T Journey', 'T Journey', 'T Journey'], navA: ['Facilities', 'Kemudahan', '\u8bbe\u65bd'], navL: ['Location', 'Lokasi', '\u4f4d\u7f6e'],
    details: ['Project details', 'Butiran projek', '\u9879\u76ee\u8be6\u60c5'], more: ['Read more', 'Baca lagi', '\u9605\u8bfb\u66f4\u591a'], less: ['Show less', 'Tutup', '\u6536\u8d77'],
    loc: ['Amenities', 'Kemudahan sekitar', '\u5468\u8fb9\u8bbe\u65bd'], mapH: ['Location map', 'Peta lokasi', '\u5730\u70b9\u5730\u56fe'], mort: ['Mortgage calculator', 'Kalkulator pinjaman rumah', '\u623f\u8d37\u8ba1\u7b97\u5668'], sp: ['Selling points', 'Kelebihan utama', '\u9879\u76ee\u4eae\u70b9'], simH: ['Similar projects', 'Projek serupa', '\u7c7b\u4f3c\u9879\u76ee'], allP: ['All {n} nearby places', 'Semua {n} tempat berdekatan', '\u5168\u90e8 {n} \u4e2a\u9644\u8fd1\u5730\u70b9'],
    fac: ['Facilities', 'Kemudahan', '\u8bbe\u65bd'], facM: ['+{n} more', '+{n} lagi', '+{n} \u9879'],
    lay: ['Floor plan', 'Pelan lantai', '\u5e73\u9762\u56fe'], studio: ['Studio', 'Studio', '\u5f00\u653e\u5f0f\u5355\u4f4d'], bed1: ['{n} bedroom', '{n} bilik tidur', '{n} \u5367\u5ba4'], bedN: ['{n} bedrooms', '{n} bilik tidur', '{n} \u5367\u5ba4'],
    avail: ['{n} available', '{n} tersedia', '{n} \u4e2a\u53ef\u9009'], big: ['Enlarge', 'Besarkan', '\u653e\u5927'],
    month: ['About <b>{v}</b> a month', 'Anggaran <b>{v}</b> sebulan', '\u6bcf\u6708\u7ea6 <b>{v}</b>'], change: ['Change', 'Tukar', '\u66f4\u6539'],
    mDown: ['Down payment %', 'Deposit %', '\u9996\u4ed8 %'], mRate: ['Interest % a year', 'Faedah % setahun', '\u5e74\u5229\u7387 %'], mYrs: ['Years', 'Tahun', '\u5e74\u671f'],
    fine: ['Monthly estimate: {d}% down, {r}% a year, {y} years. Subject to bank approval.', 'Anggaran bulanan: deposit {d}%, {r}% setahun, {y} tahun. Tertakluk kepada kelulusan bank.', '\u6bcf\u6708\u4f30\u7b97\uff1a\u9996\u4ed8 {d}%\uff0c\u5e74\u5229\u7387 {r}%\uff0c{y} \u5e74\u3002\u987b\u7ecf\u94f6\u884c\u6279\u51c6\u3002'],
    sBuilt: ['Built-up', 'Keluasan binaan', '\u5efa\u7b51\u9762\u79ef'], sBed: ['Bedrooms', 'Bilik tidur', '\u5367\u5ba4'], sBath: ['Bathrooms', 'Bilik air', '\u6d74\u5ba4'], sBal: ['Balcony', 'Balkoni', '\u9633\u53f0'], sYard: ['Yard', 'Ruang jemuran', '\u6652\u8863\u533a'], sUtil: ['Utility room', 'Bilik utiliti', '\u6742\u7269\u623f'], yes: ['Yes', 'Ada', '\u6709'], no: ['No', 'Tiada', '\u65e0'], fName: ['Name', 'Nama', '\u540d\u79f0'], fUt: ['Unit type', 'Jenis unit', '\u5355\u4f4d\u7c7b\u578b'], fLay: ['Layout', 'Susun atur', '\u6237\u578b'], fTot: ['Total units', 'Jumlah unit', '\u603b\u5355\u4f4d'], sPsf: ['Price per sq ft', 'Harga setiap kaki persegi', '\u6bcf\u5e73\u65b9\u5c3a\u4ef7\u683c'],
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
    av1: ['See 1 available unit', 'Lihat 1 unit tersedia', '\u67e5\u770b 1 \u4e2a\u53ef\u9009\u5355\u4f4d'], avN: ['See {n} available units', 'Lihat {n} unit tersedia', '\u67e5\u770b {n} \u4e2a\u53ef\u9009\u5355\u4f4d'],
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
  function money(v) { return typeof v === 'number' && v >= 10000 && v <= 1e9 ? Math.round(v) : 0; }
  function valid(d) {
    if (!d || typeof d.t !== 'string' || !d.counts || typeof d.counts !== 'object') return null;
    var tm = Date.parse(d.t); if (!(tm > 0) || Date.now() - tm > MAXAGE || tm - Date.now() > 36e5) return null;
    var n = d.counts[slug]; if (!Number.isInteger(n) || n < 0 || n > 5000) return null;
    var out = { n: n, total: 0, lays: {}, low: 0, pr: {}, all: {} }, x = d.detail && d.detail[slug];
    if (d.detail && typeof d.detail === 'object') Object.keys(d.detail).slice(0, 500).forEach(function (k) { var o = d.detail[k], c = /^[a-z0-9-]{1,120}$/.test(k) && d.counts[k] > 0 && o && o.low ? money(o.low.price) : 0; if (c) out.all[k] = c; });
    if (x && typeof x === 'object') {
      if (Number.isInteger(x.total) && x.total >= n && x.total > 0 && x.total <= 5000) out.total = x.total;
      if (x.layouts && typeof x.layouts === 'object') Object.keys(x.layouts).forEach(function (k) { var c = x.layouts[k]; if (okStr(k, 40) && Number.isInteger(c) && c >= 0 && c <= 5000) out.lays[norm(k)] = c; });
      if (n > 0 && x.low && typeof x.low === 'object') { out.low = money(x.low.price); if (okStr(x.low.b, 60) && okStr(x.low.type, 60)) out.at = [norm(x.low.b), norm(x.low.type)]; }
      if (x.prices && typeof x.prices === 'object') Object.keys(x.prices).forEach(function (k) { var c = money(x.prices[k]); if (okStr(k, 40) && c) out.pr[norm(k)] = c; });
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
  /* one start price for the whole page: the cheapest unit that is open now (this browser's last look at the unit list, else the
     daily file), else the project's own "From" price */
  function lowOpen() { try { var c = JSON.parse(localStorage.getItem('npc_units:' + path) || 'null'); if (c && Date.now() - c.t < 6e5 && c.n > 0 && money(c.from)) return money(c.from); } catch (e) {} return dd && dd.low || 0; }
  function startPrice() { var v = lowOpen(); return v ? num(v) : fromPrice(); }
  function plain(s) { return +String(s).replace(/,/g, '') || 0; }
  function affOn() { var v = lowOpen(), p = plain(fromPrice()); return !!D.querySelector('.key-facts .npc-aff-kf') && !(v && p && v > p * 1.02); }
  /* a layout's price: never under its cheapest open unit, and the exact figure when the table only rounds it */
  function under(p) { var st = Math.min(lowOpen() || 1e12, plain(fromPrice()) || 1e12); return p > 0 && st < 1e12 && p <= st - 1000; }
  function layPrice(o, alone) { var q = dd && dd.pr[norm(o.name)] || 0, p = o.raw; if (!q) return p && dd && dd.at && dd.low && norm(o.name).indexOf(dd.at[1] + ' ') === 0 && Math.abs(p - dd.low) < 1000 ? dd.low : under(p) ? 0 : p; if (!p) return alone ? q : 0; return alone || q > p || p - q < 1000 ? q : p; }
  function norm(s) { return tidy(s).toLowerCase().replace(/\s*[x\u00d7]\s*/g, 'x'); }

  /* ---- reading the page ---- */
  function rows(all) { return [].slice.call(D.querySelectorAll('#project-details .project-detail-item')).map(function (r) { var lb = r.querySelector('.project-detail-label'), v = r.querySelector('.project-detail-value'); return lb && v ? { lb: lb, v: v, k: key(lb).toLowerCase(), val: key(v) } : null; }).filter(function (r) { return r && r.k && (all ? /[^\s\u2013\u2014-]/.test(r.val) : !SKIP.test(r.val)); }); }
  function fromPrice() { var vs = D.querySelectorAll('.key-facts .kf-value'), i, m; for (i = 0; i < vs.length; i++) { m = /^RM\s?([\d,]{4,})\s?\*?$/.exec(tidy(vs[i].textContent)); if (m) return m[1]; } m = vs.length && /RM\s?([\d,]{4,})/.exec(vs[0].textContent); return m ? m[1] : ''; }
  function row(R, re) { for (var i = 0; i < R.length; i++) if (re.test(R[i].k)) return R[i]; return null; }
  function layout(ty, p) {   // one entry of the page's own floor plan table
    if (!p || typeof p !== 'object' || !Array.isArray(p.specs)) return null;
    var s = {}; p.specs.forEach(function (x) { if (x && x.length > 1) s[tidy(x[0]).toLowerCase()] = tidy(x[1]); });
    var name = s.type || tidy(String(ty).replace(/-/g, ' ')); if (!name) return null;
    var price = /([\d,]{4,})/.exec(s.price || ''), built = /([\d,.]+)/.exec(s['built-up'] || ''), psf = /([\d,]{2,})/.exec(s['price per sq ft'] || ''), beds = s.bedrooms || '', rooms = /^[1-9]\d?(?:\s*\+\s*\d)?(?!\d)/, b = rooms.exec(beds), w = rooms.exec(s.bathrooms || '');
    var yn = function (v) { return /^yes$/i.test(v || '') ? 1 : /^no$/i.test(v || '') ? 0 : -1; };
    return { name: name, img: own(p.image), price: price ? +price[1].replace(/,/g, '') : 0, built: built && +built[1].replace(/,/g, '') > 0 ? built[1] : '', psf: psf ? +psf[1].replace(/,/g, '') : 0,
      studio: /studio/i.test(beds), beds: b ? b[0].replace(/\s/g, '') : '', baths: w ? w[0].replace(/\s/g, '') : '', bal: yn(s.balcony), yard: yn(s.yard), util: yn(s['utility rooms'] || s['utility room']) };
  }
  /* the page's own floor plan steps: block (tower, row of houses) -> unit type -> layout. Names are read from its own tabs, so they are in the visitor's language */
  function tree() {
    var fp; try { fp = floorPlanData; } catch (e) { return []; } if (!fp || typeof fp !== 'object') return [];
    return [].slice.call(D.querySelectorAll('#floor-plan #blockTabs .floor-tab')).map(function (b) {
      var m = /switchBlock\(\s*'([^']+)'/.exec(b.getAttribute('onclick') || ''), blk = m && fp[m[1]], card = m && D.getElementById('fact-card-block-' + m[1]); if (!blk || typeof blk !== 'object' || !card || !tidy(b.textContent)) return null;
      var lays = [].slice.call(card.querySelectorAll('[id^="typeTabs-"] .floor-tab')).map(function (x) { var ty = x.getAttribute('data-type'), o = layout(ty, blk[ty]); if (o) { o.tab = x; o.ut = x.getAttribute('data-unittype') || ''; } return o; }).filter(Boolean);
      var uts = [].slice.call(card.querySelectorAll('.unit-type-tab')).map(function (x) { var k = /switchUnitType\(\s*'([^']+)'/.exec(x.getAttribute('onclick') || ''); return k && lays.some(function (o) { return o.ut === k[1]; }) ? { id: k[1], tab: x } : null; }).filter(Boolean);
      return { tab: b, units: parseInt(blk.units, 10) || 0, uts: uts, lays: lays }; }).filter(Boolean);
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

  var S = { blk: 0, ut: '', lay: 0, about: false, places: false, fac: false, mp: false, tjm: 'inv', down: 10, rate: 4.25, yrs: 35 }, dd = null, path = '', page = null, started = false;
  function monthly(price) { var P = price * (1 - S.down / 100), r = S.rate / 1200, n = S.yrs * 12; if (!(P > 0) || !(n > 0)) return 0; return r > 0 ? P * r / (1 - Math.pow(1 + r, -n)) : P / n; }
  function jump(id) { var e = D.getElementById(id); if (!e) return; try { e.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { e.scrollIntoView(); } }
  function put(id, node) { var old = D.getElementById(id); if (node) { node.id = id; if (old) old.parentNode.replaceChild(node, old); else page.appendChild(node); } else if (old) old.remove(); }
  /* a price range breaks between its two prices, never between RM and the number */
  function glue(e) { [].forEach.call(e.childNodes, function (n) { if (n.nodeType === 3) { var v = n.nodeValue.replace(/\bRM (?=\d)/g, 'RM\u00a0'); if (v !== n.nodeValue) n.nodeValue = v; } }); return e; }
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
    var kp = startPrice(), aff = affOn();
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
    var src = D.querySelector('.page>section[id^="about-"]'), tb = src && (src.querySelector('.overview-text') || src.querySelector('.about-card')), ps = tb ? [].slice.call(tb.children).filter(function (x) { return !/^(BUTTON|SCRIPT|STYLE)$/.test(x.nodeName) && (tidy(x.textContent) || x.querySelector('img')); }) : [];   // paragraphs, headings, lists and pictures
    var list = rows(1);   // every row the project page always had, in the same order
    var sA = null, sD = null;
    if (ps.length) { var a = box('div', 'npj-about' + (S.about ? ' open' : '')), h = src.querySelector('.sec-title'); if (h) a.appendChild(copy(h, box('h2')));
      var name = tidy((D.querySelector('.hero-title') || {}).textContent).toLowerCase(), seen = 0, hid = 0;
      var lead = false; ps.forEach(function (x) { var tx = tidy(x.textContent), ls = /^[UO]L$/.test(x.nodeName), im = x.nodeName === 'IMG' ? x : x.querySelector('img'), pic = own(im && im.getAttribute('src')), c; if (tx.toLowerCase() === name) return;
        if (tx) { c = clean(copy(x, box(ls ? x.nodeName.toLowerCase() : 'p', /^H\d$/.test(x.nodeName) ? 'h' : ''))); [].forEach.call(c.querySelectorAll('img'), function (i) { i.remove(); }); if (seen >= 140 && !(lead && ls)) { c.classList.add('x'); hid++; } seen += tx.length + 1.5 * (tx.match(/[\u3400-\u9fff]/g) || []).length; lead = /[:\uff1a]$/.test(tx); a.appendChild(c); }
        if (pic) { c = el('button', 'npj-mp-pic npj-ab-pic', '<span>' + esc(t('big')) + '</span>'); var g = D.createElement('img'); g.src = pic; g.alt = im.getAttribute('alt') || tidy((a.querySelector('p.h:last-of-type') || {}).textContent) || ''; g.loading = 'lazy'; c.type = 'button'; c.setAttribute('data-g', 'plan'); c.setAttribute('data-src', pic); c.setAttribute('aria-label', t('big') + (g.alt ? ': ' + g.alt : '')); c.insertBefore(g, c.firstChild); if (seen >= 140) { c.classList.add('x'); hid++; } a.appendChild(c); } });
      if (hid) { var b = el('button', 'npj-link', esc(t(S.about ? 'less' : 'more'))); b.type = 'button'; b.setAttribute('data-g', 'about'); b.setAttribute('aria-expanded', S.about ? 'true' : 'false'); a.appendChild(b); }
      sA = sec(''); sA.w.appendChild(a); }
    if (list.length) { var d = box('div', 'npj-det'); d.appendChild(el('h2', '', esc(t('details')))); var dl = box('dl', 'npj-dl' + (list.length % 4 && !(list.length % 3) ? ' c3' : ''));
      list.forEach(function (r) { var w = box('div'); w.appendChild(copy(r.lb, box('dt'))); w.appendChild(r.k === 'price range' && priceRow(r.val) || glue(copy(r.v, box('dd')))); dl.appendChild(w); }); d.appendChild(dl);
      sD = sec('npj-grey'); sD.w.appendChild(d); }
    return [sA, sD];
  }

  function priceRow(v) {
    var m = /^RM\s?([\d,]{4,})\s*[-\u2013\u2014]\s*RM\s?([\d,]{4,})$/.exec(v); if (!m) return null;
    var lo = plain(m[1]), hi = plain(m[2]), q = lowOpen(); if (q && lo === plain(fromPrice())) lo = q; if (lo === plain(m[1]) && lo !== hi) return null;
    return el('dd', '', 'RM ' + num(lo) + (hi > lo ? ' \u2013 RM ' + num(hi) : ''));
  }
  function clean(c) { [].forEach.call(c.querySelectorAll('[style]'), function (e) { e.removeAttribute('style'); }); var l; while ((l = c.lastChild) && (l.nodeName === 'BR' || (l.nodeType === 3 && !tidy(l.nodeValue)))) c.removeChild(l); return c; }


  /* ---- Location ---- */
  function places() {
    var cards = [].slice.call(D.querySelectorAll('#amenities .amenity-card')).map(function (c) { var h = c.querySelector('h4'), rs = [].slice.call(c.querySelectorAll('.amx-row')).filter(function (r) { return r.querySelector('.amx-name'); }); return h && rs.length ? { h: h, rs: rs } : null; }).filter(Boolean);
    if (!cards.length) return null;
    var s = sec(''), total = 0, extra = false; s.w.appendChild(el('h2', '', esc(t('loc'))));
    var wrap = box('div', 'npj-locs' + (S.places ? ' open' : '')), g = box('div', 'npj-cats'); wrap.appendChild(g);
    cards.forEach(function (c) { var cat = box('div', 'npj-cat'); cat.appendChild(copy(c.h, box('h3'))); total += c.rs.length; if (c.rs.length > 2) extra = true;
      c.rs.forEach(function (r) { var nm = r.querySelector('.amx-name'), km = /[\d.,]+\s*km/i.exec(key(nm.querySelector('small')) || ''), ch = r.querySelector('.amx-chip'), left = copy(nm, box('span')), sm = left.querySelector('small'); var nt = ''; if (sm) { nt = tidy(sm.textContent).replace(/^[\d.,]+\s*(?:km|m)\b\s*(?:\u00b7\s*)?/i, ''); sm.remove(); } left.removeAttribute('data-np-k');   // the note under the name (what it is, when it opens)
        var pl = box('div', 'npj-pl'); pl.appendChild(left); var right = [km && km[0], ch && tidy(ch.textContent)].filter(Boolean).join(' \u00b7 '); if (right) pl.appendChild(el('span', '', esc(right))); if (nt) pl.appendChild(el('small', '', esc(nt))); cat.appendChild(pl); });
      g.appendChild(cat); });
    s.w.appendChild(wrap);
    var f = box('div', 'npj-loc-f');
    if (!S.places && extra) { var b = el('button', 'npj-link npj-only-m', esc(t('allP', { n: total }))); b.type = 'button'; b.setAttribute('data-g', 'places'); f.appendChild(b); }
    if (f.firstChild) s.w.appendChild(f);
    return s;
  }

  /* ---- Facilities ---- */
  function facilities() {
    var cards = [].slice.call(D.querySelectorAll('#facilities .plain-card')).map(function (c) { var im = c.querySelector('img'), nm = c.querySelector(':scope > span:not(.facility-icon)') || c.querySelector('span:last-child'); return nm && tidy(nm.textContent) ? { src: own(im && im.getAttribute('src')), nm: nm } : null; }).filter(Boolean);
    if (!cards.length) return null;
    var s = sec(''), w = box('div', 'npj-fac' + (S.fac ? ' open' : '')); s.w.appendChild(el('h2', '', esc(t('fac')))); s.w.appendChild(w);
    var ul = box('ul', 'npj-fac-l'), n = cards.length, o9 = n > 10 ? n - 9 : 0, o8 = n > 6 ? n - 5 : 0;   // wide screens: 9 then "+N"; phones: two rows, 5 then "+N"
    function more(k, c) { ul.appendChild(el('li', 'npj-fac-mi ' + c, '<button type="button" class="npj-fac-m" data-g="fac" aria-label="' + esc(t('facM', { n: k })) + '"><i>+' + k + '</i></button>')); }
    cards.forEach(function (c, i) { if (o8 && i === 5) more(o8, 'm'); if (o9 && i === 9) more(o9, 'l');
      var li = box('li', (o8 && i >= 5 ? 'xm' : '') + (o9 && i >= 9 ? ' xl' : '')), ic = box('i'); if (c.src) { var im = D.createElement('img'); im.src = c.src; im.alt = ''; im.loading = 'lazy'; ic.appendChild(im); } li.appendChild(ic); li.appendChild(copy(c.nm, box('span'))); ul.appendChild(li); });
    w.appendChild(ul);
    return s;
  }

  /* ---- Master plan: the site's own picture and description ---- */
  function masterplan(R) {
    var m = D.getElementById('masterplan'), im = m && m.querySelector('.npm-pic img,.visual-frame img'), src = own(im && im.getAttribute('src')); if (!src) return null;
    var s = sec(''), g = box('div', 'npj-mp'); s.w.appendChild(el('h2', '', esc(t('navM')))); s.w.appendChild(g);
    var b = el('button', 'npj-mp-pic', '<span>' + esc(t('big')) + '</span>'), pic = D.createElement('img'); pic.src = src; pic.alt = im.getAttribute('alt') || ''; pic.loading = 'lazy'; b.type = 'button'; b.setAttribute('data-g', 'plan'); b.setAttribute('data-src', src); b.setAttribute('aria-label', t('big') + ': ' + t('navM')); b.insertBefore(pic, b.firstChild); g.appendChild(b);
    var d = m.querySelector('.npm-c'), fl = m.querySelector('.fact-stack .fact-label'), fv = m.querySelector('.fact-stack .fact-value strong'), tx = box('div', 'npj-mp-t');
    if (fl && fv && tidy(fv.textContent) && !SKIP.test(tidy(fv.textContent))) { var f = box('p', 'npj-mp-f'); f.appendChild(copy(fl, box('span'))); f.appendChild(copy(fv, box('b'))); tx.appendChild(f); }
    [row(R, /^total units?$/), row(R, /^tenure$/)].forEach(function (r) { if (!r) return; var f = box('p', 'npj-mp-f'); f.appendChild(copy(r.lb, box('span'))); f.appendChild(copy(r.v, box('b'))); tx.appendChild(f); });   // land area, units, tenure: the same three facts as before
    if (d && tidy(d.textContent)) { var c = clean(copy(d, box('div', 'npj-mp-d' + (S.mp ? ' open' : '')))), n = tidy(d.textContent), len = n.length + 1.5 * (n.match(/[\u3400-\u9fff]/g) || []).length; tx.appendChild(c);
      if (len > 420) { var r = el('button', 'npj-link', esc(t(S.mp ? 'less' : 'more'))); r.type = 'button'; r.setAttribute('data-g', 'mp'); r.setAttribute('aria-expanded', S.mp ? 'true' : 'false'); tx.appendChild(r); } else c.classList.add('open'); }
    if (tx.firstChild) g.appendChild(tx); else g.classList.add('npj-mp-1');
    return s;
  }

  /* ---- Floor plan ---- */
  function bedsTxt(o) { return o.studio ? t('studio') : o.beds ? t(o.beds === '1' ? 'bed1' : 'bedN', { n: o.beds }) : ''; }
  function shown(name) { return name.replace(/(\d)\s+x\s+(?=\d)/gi, '$1 \u00d7 ').replace(/^[a-z]/, function (c) { return c.toUpperCase(); }); }
  function lname(o) { var x = tidy(o.tab.textContent), i = x.lastIndexOf(' \u00b7 '); return shown(i > 0 && /\d/.test(x.slice(i)) ? x.slice(0, i) : o.name); }
  /* open units of one layout: a number when the daily file knows it, else undefined */
  function avail(o) { if (!dd) return undefined; var k = norm(o.name); if (k in dd.lays) return dd.lays[k]; var sum = 0, any = false; Object.keys(dd.lays).forEach(function (x) { sum += dd.lays[x]; any = true; }); return any && sum === dd.n && S.names && Object.keys(dd.lays).every(function (x) { return S.names[x]; }) ? 0 : undefined; }
  /* the red button: the layout's name only when it is short ("Type A"), else just the number */
  function seeTxt(o, av) { var nm = /^Type [^\s]{1,4}$/.test(o.name) ? lname(o) : ''; if (av === 0) return t('cta'); if (av === undefined) return nm ? t('see', { t: nm }) : t('cta'); return nm ? t(av === 1 ? 'see1' : 'seeN', { n: num(av), t: nm }) : t(av === 1 ? 'av1' : 'avN', { n: num(av) }); }
  function pill(g, i, on, html, src) { var b = box('button', 'npj-pill npj-' + g + (on ? ' on' : '')); b.type = 'button'; b.setAttribute('data-g', g); b.setAttribute('data-i', i); b.setAttribute('aria-pressed', on ? 'true' : 'false'); if (src) copy(src, b); else { b.innerHTML = html; b.setAttribute('data-np-skip', ''); } return b; }
  function group(label, cls, btns) { var g = box('div', 'npj-fg'); g.appendChild(el('div', 'lb', esc(label))); if (btns.length) { var r = box('div', 'npj-pills ' + cls); r.setAttribute('role', 'group'); r.setAttribute('aria-label', label); btns.forEach(function (b) { r.appendChild(b); }); g.appendChild(r); } return g; }
  function layouts() {
    var B = tree(), cnt = {}, first = -1; B.forEach(function (b, i) { if (b.lays.length && first < 0) first = i; b.lays.forEach(function (o) { var k = norm(o.name); cnt[k] = (cnt[k] || 0) + 1; }); });
    if (first < 0) return null;
    if (!B[S.blk] || !B[S.blk].lays.length) { S.blk = first; S.ut = ''; S.lay = 0; }
    B.forEach(function (x) { x.lays.forEach(function (o) { o.raw = o.price; o.price = layPrice(o, cnt[norm(o.name)] === 1); if (o.psf && Math.abs(o.price - o.raw) > o.raw * .01) o.psf = 0; }); });
    S.names = cnt;
    var pick = null;
    if (!S.mode) B.forEach(function (x, i) { x.lays.forEach(function (o) { if (!o.price || avail(o) === 0 || x.uts.length && !x.uts.some(function (u) { return u.id === o.ut; })) return; var h = dd && dd.at && norm(o.name) === dd.at[1] ? norm(x.tab.textContent) === dd.at[0] ? 2 : 1 : 0; if (!pick || h > pick.h || h === pick.h && o.price < pick.p) pick = { i: i, o: o, h: h, p: o.price }; }); });
    if (pick) S.blk = pick.i;
    var b = B[S.blk], uts = b.uts, best = pick && pick.o;
    if (best) { if (uts.length) S.ut = best.ut; } else if (dd && S.mode !== 'lay') { best = b.lays.filter(function (o) { return (S.mode !== 'ut' || o.ut === S.ut) && avail(o) !== 0 && (!uts.length || uts.some(function (u) { return u.id === o.ut; })); })[0] || null; if (best && uts.length) S.ut = best.ut; } if (uts.length && !uts.some(function (u) { return u.id === S.ut; })) { S.ut = uts[0].id; S.lay = 0; }
    var FP = uts.length ? b.lays.filter(function (o) { return o.ut === S.ut; }) : b.lays; if (best && FP.indexOf(best) >= 0) S.lay = FP.indexOf(best); if (!FP[S.lay]) S.lay = 0;
    S.cur = FP;
    var s = sec('npj-grey'); s.w.appendChild(el('h2', '', esc(t('lay'))));
    if (B.length > 1) { var tb = box('div', 'npj-blks'); B.forEach(function (x, i) { var y = box('button', 'npj-blk' + (i === S.blk ? ' on' : '')); y.type = 'button'; y.appendChild(copy(x.tab, box('b')));
        if (x.lays.length) { y.setAttribute('data-g', 'blk'); y.setAttribute('data-i', i); y.setAttribute('aria-pressed', i === S.blk ? 'true' : 'false'); } else y.disabled = true; tb.appendChild(y); }); s.w.appendChild(tb); }
    var f = box('div', 'npj-fp'), hd = box('div', 'npj-fph'), g;
    if (B.length < 2 || !uts.length) { g = group(t('fName'), '', []); g.appendChild(copy(b.tab, box('b', 'v'))); hd.appendChild(g); }
    var one = uts.length && uts.map(function (u) { var m = b.lays.filter(function (o) { return o.ut === u.id; }); return m.length === 1 && norm(lname(m[0])) === norm(tidy(u.tab.textContent)) ? m[0] : null; }); if (one && one.indexOf(null) >= 0) one = 0;   // "Type A" under "Type A": say it once, with its size
    if (uts.length) hd.appendChild(group(t('fUt'), 'npj-uts', uts.map(function (u, i) { var p = pill('ut', i, u.id === S.ut, '', u.tab); if (one && one[i].built) { var z = el('span', '', esc(one[i].built + ' ' + t('uSq'))); z.setAttribute('data-np-skip', ''); p.appendChild(z); } return p; })));
    if (b.units > 0) { g = group(t('fTot'), '', []); g.className += ' tot'; g.appendChild(el('b', 'v', num(b.units))); hd.appendChild(g); }
    f.appendChild(hd);
    if (!one && (uts.length || b.lays.length > 1)) f.appendChild(group(t('fLay'), 'npj-lays', FP.map(function (o, i) { var n = lname(o); return pill('lay', i, i === S.lay, '<b>' + esc(n) + '</b>' + (o.built && o.name.indexOf(o.built) < 0 ? '<span>' + esc(o.built + ' ' + t('uSq')) + '</span>' : '')); })));
    var o = FP[S.lay], av0 = avail(o), av = cnt[norm(o.name)] > 1 && av0 ? undefined : av0, pick = el('div', 'npj-pick'), mo = o.price ? monthly(o.price) : 0, home = !!(o.studio || o.beds), yn = function (v) { return v === 1 ? t('yes') : v === 0 && home ? t('no') : ''; };
    var spec = [[t('sBuilt'), o.built ? o.built + ' ' + t('uSq') : ''], [t('sBed'), o.studio ? t('studio') : o.beds], [t('sBath'), o.baths], [t('sBal'), yn(o.bal)], [t('sYard'), yn(o.yard)], [t('sUtil'), yn(o.util)], [t('sPsf'), o.psf ? rm(o.psf) : '']].filter(function (x) { return x[1]; });
    var nos = spec.filter(function (x) { return x[1] === t('no'); }); if (nos.length > 1) { spec = spec.filter(function (x) { return x[1] !== t('no'); }); spec.splice(spec.length - (o.psf ? 1 : 0), 0, [nos.map(function (x) { return x[0]; }).join(' \u00b7 '), t('no')]); }
    var bt = bedsTxt(o), nm = lname(o); if (o.beds && o.name.indexOf(o.beds + ' Bed') >= 0) bt = '';   // "Type A - 2+1 Bedrooms" says it already
    pick.innerHTML = (o.img ? '<button type="button" class="npj-plan" data-g="plan" data-src="' + esc(o.img) + '" aria-label="' + esc(t('big') + ': ' + nm) + '"><img src="' + esc(o.img) + '" alt="' + esc(nm) + '"><span>' + esc(t('big')) + '</span></button>' : '') +
      '<div class="npj-spec"><div class="n">' + esc([nm, bt].filter(Boolean).join(' \u00b7 ')) + '</div>' +
      (o.price ? '<div class="f">' + fromTxt(rm(o.price)) + '</div>' : '') +
      (av === 0 ? '<div class="npj-open none npj-l0"><i></i><span>' + esc(t('none')) + '</span></div>' : '') +
      (mo ? '<div class="m"><span class="npj-mo">' + t('month', { v: rm(mo) }) + '</span><button type="button" data-g="edit">' + esc(t('change')) + '</button></div>' : '') +
      (spec.length ? '<dl>' + spec.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
      '<a class="npj-red" data-g="lay-cta" target="_blank" rel="noopener" href="' + esc(path + '#units') + '">' + esc(seeTxt(o, av)) + '</a>' +
      (mo ? '<p class="fine">' + esc(t('fine', { d: S.down, r: S.rate, y: S.yrs })) + '</p>' : '') + '</div>';
    if (!o.img) pick.style.gridTemplateColumns = 'minmax(0,1fr)';
    f.appendChild(pick); s.w.appendChild(f);
    return s;
  }
  function fromTxt(v) { return L() === 2 ? esc(v) + ' ' + esc(t('from')) : esc(t('from')) + ' ' + esc(v); }

  /* ---- the site's mortgage calculator: one set of numbers with the floor plan's monthly estimate ---- */
  function calc(id) { return D.querySelector('#mortgage #' + id); }
  function readCalc() {   // calculator -> estimate
    var d = calc('calcDown'), r = calc('calcRate'), y = calc('calcTenure'), a = parseFloat(d && d.value), b = parseFloat(r && r.value), c = parseFloat(y && y.value), o = [S.down, S.rate, S.yrs].join();
    if (a >= 0 && a <= 90) S.down = a; if (b >= 0 && b <= 15) S.rate = b; if (c >= 1 && c <= 40) S.yrs = c;
    return o !== [S.down, S.rate, S.yrs].join();
  }
  function priceCalc(v) { var p = calc('calcPrice'); if (!p || !v) return; p.value = v; try { if (typeof W.calcMortgage === 'function') W.calcMortgage(); } catch (e) {} }
  function priceGap() { var p = calc('calcPrice'); var o = S.cur && S.cur[S.lay]; if (p && !p.value && !S.typed) priceCalc(o && o.price || plain(startPrice())); }   // no price on the first layout: start from the project's own lowest price

  /* ---- the sections kept from the page: our heading over the site's own content ---- */
  function kept() {
    [['mortgage', 'mort'], ['map', 'mapH'], ['similar-projects', 'simH']].forEach(function (x) { var c = D.querySelector('#' + x[0] + '>.container'), h = c && c.querySelector(':scope>.npj-kh'); if (!c) return; if (!h) { h = el('h2', 'npj-kh'); c.insertBefore(h, c.firstChild); } if (h.textContent !== t(x[1])) h.textContent = t(x[1]); });
    var q = D.querySelector('#selling-points>.container'); if (q) { var own2 = q.querySelector('.npsp-h'), k = q.querySelector(':scope>.npj-kh'), has = !!own2 && !!tidy(own2.textContent); if (has && k) k.remove(); if (!has) { if (!k) { k = el('h2', 'npj-kh'); q.insertBefore(k, q.firstChild); } if (k.textContent !== t('sp')) k.textContent = t('sp'); } }
    /* e-Enquiry never breaks after its hyphen in the Reward Schedule */
    [].forEach.call(D.querySelectorAll('#reward-schedule[data-np-skip] dd,#reward-schedule[data-np-skip] a'), function (e) { [].forEach.call(e.childNodes, function (n) { if (n.nodeType === 3 && /e-E/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/e-E/g, 'e-\u2060E'); }); });
    var sl = D.querySelector('#e-enquiry .ebooking-steps'), sb = sl && sl.parentNode.querySelector(':scope>.npj-stm');
    if (sl && sl.querySelectorAll('.ebooking-step-copy strong').length > 1 && sl.querySelector('.ebooking-step-copy span')) {
      if (!sb) { sb = el('button', 'npj-link npj-stm'); sb.type = 'button'; sb.setAttribute('data-g', 'steps'); sl.parentNode.insertBefore(sb, sl.nextSibling); }
      var sw = t(S.steps ? 'less' : 'more'); if (sb.textContent !== sw) sb.textContent = sw; sb.setAttribute('aria-expanded', S.steps ? 'true' : 'false'); sl.classList.toggle('npj-stc', !S.steps); }
    /* e-Enquiry: the live count, the same words as the price panel */
    var go = D.querySelector('#e-enquiry .book-now-btn'), ln = go && D.querySelector('.npj-panel .npj-open'); if (!ln) return;
    var mine = D.querySelector('#e-enquiry .npj-eo'); if (!mine) { mine = el('div', 'npj-open npj-eo'); go.parentNode.insertBefore(mine, go); } if (mine.__h !== ln.innerHTML) { mine.innerHTML = mine.__h = ln.innerHTML; } mine.classList.toggle('none', ln.classList.contains('none'));
  }

  /* until the visitor types a price, the calculator works on the layout shown in the floor plan */
  function syncCalc() { var p = calc('calcPrice'); if (!p || S.typed || D.activeElement === p) return; var v = plain(p.value), o = S.cur && S.cur[S.lay], w = o && o.price || (!v || v === plain(fromPrice()) || v === S.auto || under(v) ? plain(startPrice()) : 0); if (w) S.auto = w; if (w && w !== v) priceCalc(w); }
  /* the phone bar says the same start price as the panel */
  var barOn = null, shownP = '';
  function bar() {
    var b = D.querySelector('.npc-bar'), x = b && b.querySelector('.npc-bar-txt b'); if (!x) return;
    var kp = startPrice(), now = x.textContent, want = kp ? now.replace(/RM\s?[\d,]{4,}/, 'RM' + kp) : now; if (want !== now) x.textContent = want;
    var no = !!D.querySelector('.key-facts .npc-aff-kf') && !affOn(); if (b.classList.contains('npj-noaff') !== no) b.classList.toggle('npj-noaff', no);
    if (barOn !== x) { barOn = x; try { new MutationObserver(function () { if (!started) return; if (startPrice() !== shownP) later(0); else bar(); }).observe(x, { childList: true, characterData: true, subtree: true }); } catch (e) {} }
  }

  /* ---- the section menu ---- */
  function nav(has) {
    var host = D.querySelector('.section-nav'); if (!host) return;
    var old = host.querySelector('.npj-nav'), n = el('div', 'npj-nav'), kp = startPrice();
    var items = [['overview', t('navO'), '']].concat(D.getElementById('npj-det') ? [['npj-det', t('details'), '']] : [], D.getElementById('t-journey') ? [['t-journey', t('navT'), 'npj-tj']] : [], has.lay ? [['npj-lay', t('navF'), '']] : [], has.fac ? [['npj-fac', t('navA'), '']] : [], D.getElementById('map') ? [['map', t('navL'), '']] : has.loc ? [['npj-loc', t('navL'), '']] : [], D.getElementById('e-enquiry') ? [['e-enquiry', 'e-\u2060Enquiry', 'npj-en']] : []);   // the same tabs as the page before
    n.innerHTML = '<div class="npj-nav-l">' + items.map(function (x) { return '<button type="button" class="' + x[2] + '" data-to="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' +
      '<div class="npj-nav-r">' + (kp ? '<span class="npj-nav-p">' + esc(t('from')) + '<b>RM' + esc(kp) + '</b></span>' : '') + '<a data-g="nav-cta" target="_blank" rel="noopener" href="' + esc(path + '#units') + '">' + esc(t('cta')) + '</a></div>';
    if (old) host.replaceChild(n, old); else host.appendChild(n);
    spy();
  }
  var sq = 0;
  function spy() { sq = 0; var bs = D.querySelectorAll('.npj-nav-l button'), cur = null, sn = D.querySelector('.section-nav'), lim = (sn ? sn.getBoundingClientRect().bottom : 130) + 36;
    [].forEach.call(bs, function (b) { var e = D.getElementById(b.getAttribute('data-to')); if (e && e.offsetParent !== null && e.getBoundingClientRect().top <= lim && (!cur || e.getBoundingClientRect().top >= cur[1])) cur = [b, e.getBoundingClientRect().top]; });
    [].forEach.call(bs, function (b, i) { b.classList.toggle('on', cur ? b === cur[0] : i === 0); });
    var c = D.querySelector('.npj-cta'), r = c && c.getBoundingClientRect(), vis = !!r && r.height > 0 && r.bottom > 0 && r.top < W.innerHeight; if (H.classList.contains('npj-ctav') !== vis) H.classList.toggle('npj-ctav', vis);
    var q = D.querySelector('#e-enquiry .ebooking-spotlight') || D.getElementById('e-enquiry'), z = q && q.getBoundingClientRect(), at = !!z && z.height > 0 && z.top < W.innerHeight * .7 && z.bottom > 150; if (H.classList.contains('npj-eqv') !== at) H.classList.toggle('npj-eqv', at); }

  /* ---- Similar projects: "From RMx" only, nothing empty ---- */
  function similar() {
    [].forEach.call(D.querySelectorAll('#similar-projects .similar-card'), function (c) { var pr = c.querySelector('.similar-price'), sz = c.querySelector('.similar-size'), m = pr && /RM\s?([\d,]{4,})/.exec(key(pr)), have = c.querySelector('.npj-from'), lk = c.matches('a') ? c : c.querySelector('a[href*="/project/"]'), sg = lk && (/\/project\/([a-z0-9-]+)/.exec(lk.getAttribute('href') || '') || [])[1], ql = sg && dd && dd.all[sg] || 0, want = m ? (ql > plain(m[1]) ? 'RM' + num(ql) : 'RM' + m[1]) : '';
      if (want) want = L() === 2 ? want + ' ' + t('from') : t('from') + ' ' + want;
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
  /* a folded text never ends on an empty line (a paragraph break right at the fold): one line less */
  function foldEnd() { var c = D.querySelector('.npj-mp-d:not(.open)'); if (!c) return; c.style.webkitLineClamp = ''; for (var i = 0; i < 2; i++) { var cs = getComputedStyle(c), n = parseInt(cs.webkitLineClamp, 10), lh = c.getBoundingClientRect().height / n, b = c.getBoundingClientRect().bottom, r = D.createRange(); if (!(n > 2) || c.scrollHeight <= c.clientHeight + 2) return; r.selectNodeContents(c); if ([].some.call(r.getClientRects(), function (x) { var m = (x.top + x.bottom) / 2; return x.width > 2 && x.height < lh * 1.5 && m > b - lh && m < b; })) return; c.style.webkitLineClamp = n - 1; } }
  /* a tab (or an old address like #map) lands with the section's heading just below the sticky menu bar, whatever the bar's height */
  function land() { var n = D.querySelector('.section-nav'), b = n && (parseFloat(getComputedStyle(n).top) || 0) + n.offsetHeight; if (!(b > 40 && b < 260)) return; [].forEach.call(D.querySelectorAll('.page>.npj-s,#selling-points,#map,#e-enquiry,#mortgage,#developer,#similar-projects,#t-journey,#overview'), function (e) { var v = Math.round(/^(t-journey|overview)$/.test(e.id) ? b : Math.max(40, b + 24 - (parseFloat(getComputedStyle(e).paddingTop) || 0))) + 'px'; if (e.style.scrollMarginTop !== v) e.style.scrollMarginTop = v; }); }
  /* "sq ft" beside a selling point's number never splits over two lines */
  function whole() { [].forEach.call(D.querySelectorAll('#selling-points .npsp-u,#selling-points .npsa-u'), function (e) { e.classList.toggle('npj-sq', /^(sq|kaki)\b/i.test(tidy(e.textContent))); }); }
  function fitAll() { fit(); try { foldEnd(); land(); whole(); } catch (e) {} }
  var fq = []; function fitSoon() { fq.forEach(clearTimeout); fitAll(); fq = [300, 1200, 3000].map(function (ms) { return setTimeout(fitAll, ms); }); }

  var seen = [], ROWS = [['.npj-blks', '.npj-blk'], ['.npj-uts', '.npj-ut'], ['.npj-lays', '.npj-lay']];
  function paint() {
    var ae = D.activeElement; if (ae && ae.getAttribute && ae.getAttribute('data-m') && started) { later(1500); return; }
    readCalc(); priceGap(); var R = rows(), FP = [].concat.apply([], tree().map(function (b) { return b.lays; })), grid = D.querySelector('.gallery-grid'), old = grid.querySelector('.npj-panel'), p = panel(R, FP);
    if (old) grid.replaceChild(p, old); else grid.appendChild(p);
    var ab = about(R), a = ab[0], dt = ab[1], l = places(), f = facilities(), mp = masterplan(R), y = layouts(), was = ROWS.map(function (r) { var e = D.querySelector(r[0]); return e ? e.scrollLeft : 0; });
    if (f && l) l.classList.add('npj-near');
    var dvs = D.getElementById('developer'), dn = !!(f || l); if (dvs && dvs.classList.contains('npj-dnear') !== dn) dvs.classList.toggle('npj-dnear', dn);
    if (mp && a) mp.classList.add('npj-near'); if (a && D.getElementById('selling-points') && !D.getElementById('t-journey')) a.classList.add('npj-near');
    put('npj-det', dt); put('npj-about', a); put('npj-loc', l); put('npj-fac', f); put('npj-mp', mp); put('npj-lay', y);
    /* phones: each row of tabs swipes; keep its place, and bring a newly picked tab into view */
    var up = [0, S.blk, S.blk + '/' + S.ut], me = [S.blk, S.blk + '/' + S.ut, S.blk + '/' + S.ut + '/' + S.lay];
    ROWS.forEach(function (r, i) { var e = D.querySelector(r[0]), a = seen[i]; seen[i] = [up[i], me[i]]; if (!e || e.scrollWidth <= e.clientWidth + 2) return;
      var x0 = a && a[0] === up[i] ? was[i] : 0, on = e.querySelector(r[1] + '.on'), f0 = e.firstElementChild; e.scrollLeft = x0;
      if (on && f0 && (!a || a[1] !== me[i])) { var x = on.offsetLeft - f0.offsetLeft, pd = parseFloat(getComputedStyle(e).paddingLeft) || 0; if (x < x0 - 2 || x + on.offsetWidth > x0 + e.clientWidth - pd + 2) e.scrollLeft = x; } });
    if (S.focus) { var fb = D.querySelector('#npj-lay [data-g="' + S.focus[0] + '"][data-i="' + S.focus[1] + '"]'); S.focus = null; if (fb) try { fb.focus({ preventScroll: true }); } catch (e) {} }
    kept(); shownP = startPrice(); bar(); syncCalc();
    nav({ lay: !!y, fac: !!f, loc: !!l, mp: !!mp }); similar(); devHead(); tj(); fitSoon();
  }
  var pq = 0, pn = 0, pt = 0;
  function later(ms) { var now = Date.now(); if (now - pt > 10000) { pt = now; pn = 0; } if (++pn > 40) return; clearTimeout(pq); pq = setTimeout(function () { try { paint(); } catch (e) {} }, ms || 150); }
  function off() { started = false; H.classList.remove('npj-on', 'npj-pre', 'npj-ctav', 'npj-eqv'); try { var dv = D.getElementById('developer'); if (dv) dv.classList.remove('npj-nog', 'npj-dnear'); var tjs = D.getElementById('t-journey'); if (tjs) tjs.classList.remove('npj-tjx'); [].forEach.call(D.querySelectorAll('.npj-s,.npj-panel,.npj-nav,.npj-from,.npj-devh,.npj-tjn,.npj-kh,.npj-eo,.npj-stm'), function (e) { e.remove(); }); [].forEach.call(D.querySelectorAll('.npj-stc'), function (e) { e.classList.remove('npj-stc'); }); } catch (e) {} }

  function click(e) {
    var a = e.target.closest ? e.target.closest('[data-g],[data-to]') : null; if (!a || !a.closest('.npj-s,.npj-panel,.npj-nav,.npj-tjn,.npj-stm')) return;
    var to = a.getAttribute('data-to'); if (to) { ga('nav-' + to); jump(to); return; }
    var g = a.getAttribute('data-g'); ga(g);
    if (g === 'plans') jump('npj-lay');
    else if (g === 'developer') jump('developer');
    else if (g === 'terms') { var m = D.getElementById('ebooking-tnc-modal'); if (m) { if (m.parentNode !== D.body) D.body.appendChild(m); m.style.display = 'flex'; } else W.open('/rewards-terms/', '_blank', 'noopener'); }
    else if (g === 'about') { S.about = !S.about; later(0); }
    else if (g === 'tjm') { S.tjm = a.getAttribute('data-k') === 'life' ? 'life' : 'inv'; tj(); }
    else if (g === 'steps') { S.steps = !S.steps; kept(); }
    else if (g === 'places') { S.places = true; later(0); }
    else if (g === 'fac') { S.fac = true; later(0); }
    else if (g === 'mp') { S.mp = !S.mp; later(0); }
    else if (g === 'blk' || g === 'ut' || g === 'lay') { var i = +a.getAttribute('data-i') || 0, b = tree()[g === 'blk' ? i : S.blk]; if (!b) return;
      if (g === 'blk') { if (i === S.blk) return; S.blk = i; S.ut = ''; S.lay = 0; } else if (g === 'ut') { var u = b.uts[i]; if (!u || u.id === S.ut) return; S.ut = u.id; S.lay = 0; } else S.lay = i;
      S.mode = g;
      var cp = calc('calcPrice'), mineP = cp && (!S.typed || !cp.value); S.focus = [g, i]; paint(); var no = S.cur && S.cur[S.lay]; if (mineP && no && no.price) priceCalc(no.price); }
    else if (g === 'edit') { var co = S.cur && S.cur[S.lay]; if (co && co.price) { S.typed = false; priceCalc(co.price); } jump('mortgage'); }
    else if (g === 'plan') { var src = a.getAttribute('data-src'); try { if (typeof W.openImageModal === 'function') W.openImageModal('image', src); else W.open(src, '_blank', 'noopener'); } catch (x) {} }
  }
  function input(e) { var i = e.target; if (i && i.id === 'calcPrice') S.typed = true; if (i && i.closest && i.closest('#mortgage') && /^calc(Down|Rate|Tenure)$/.test(i.id || '') && readCalc()) later(250); }

  function start() {
    if (started) return;
    var link = D.querySelector('a[href*="/project/' + slug + '/e-enquiry"]'), grid = D.querySelector('.gallery-grid'); page = D.querySelector('.page');
    if (!link || !grid || !page || !D.querySelector('.gallery-main') || !D.querySelector('.key-facts .kf-value') || getComputedStyle(H).getPropertyValue('--npj-css').trim() !== '3') return off();
    var enq = new URL(link.getAttribute('href'), location.href); if (enq.origin !== location.origin || enq.pathname.replace(/\/?$/, '/') !== '/project/' + slug + '/e-enquiry/') return off();
    path = enq.pathname.replace(/\/?$/, '/');
    H.classList.add('npj-on'); started = true; readCalc(); priceGap();
    paint();
    H.classList.remove('npj-pre');
    [60, 200, 800, 2500, 6000].forEach(function (ms) { setTimeout(function () { if (!started) return; priceGap(); syncCalc(); bar(); if (readCalc()) later(0); }, ms); });   // the site sets its own price and rate a moment later
    setTimeout(function () { ga('new', 'proj_view'); }, 1500);
    hashJump(); W.addEventListener('hashchange', function () { if (started) hashJump(); });
    D.addEventListener('click', click); D.addEventListener('input', input); D.addEventListener('change', input);
    W.addEventListener('scroll', function () { if (!sq) sq = requestAnimationFrame(spy); }, { passive: true });
    var rq; W.addEventListener('resize', function () { clearTimeout(rq); rq = setTimeout(function () { if (started) { fitAll(); spy(); } }, 150); });
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { if (started) fitAll(); });
    daily().then(function (v) { if (v && started) { dd = v; later(0); } });
    var watch = function (n, o) { if (n) try { new MutationObserver(function () { if (started) later(200); }).observe(n, o); } catch (e) {} }, deep = { childList: true, subtree: true, characterData: true };
    ['#floor-plan', '#project-details', '#amenities', '#facilities', '#masterplan', '.key-facts', '.page>section[id^="about-"]'].forEach(function (s) { watch(D.querySelector(s), deep); });
    ['#similar-projects', '#developer', '.quick-ebooking-card'].forEach(function (x) { watch(D.querySelector(x), { childList: true, subtree: true }); });
    try { new MutationObserver(function (ms) { if (started && ms.some(function (m) { return [].some.call(m.addedNodes, function (x) { return x.nodeType === 1 && !/\bnpj-s\b/.test(x.className || ''); }); })) later(200); }).observe(page, { childList: true }); } catch (e) {}
    try { new MutationObserver(function () { if (started) later(450); }).observe(H, { attributes: true, attributeFilter: ['data-np-lang'] }); } catch (e) {}
    addEventListener('storage', function (e) { if (started && e.key === 'npc_units:' + path) later(0); });
  }
  function hashJump() { var h = location.hash.slice(1), to = { 'floor-plan': 'npj-lay', facilities: 'npj-fac', amenities: 'npj-loc', masterplan: 'npj-mp', 'project-details': 'npj-det' }[h] || (/^about-/.test(h) ? 'npj-about' : ''), e = to && D.getElementById(to); if (e) e.scrollIntoView(); }
  function safe() { try { start(); } catch (e) { off(); } }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', safe); else safe();
  setTimeout(function () { if (H.classList.contains('npj-pre')) { if (started) H.classList.remove('npj-pre'); else off(); } }, 3500);
})();
