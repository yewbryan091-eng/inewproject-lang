/* iNewProject . Reward Schedule v1 (13 Dec 2026). Loaded from the admin Header Scripts box.
   Celine's launch rule (WhatsApp 2 Dec 2026 4:11 pm): the new e-Enquiry Reward Terms go live together with a small
   "Reward Schedule" box under the reward on every participating project page, linking to the Reward Terms; the old
   per-project terms pop-ups go and each project links to /rewards-terms/ instead.
   What this does, only on the 26 listed projects (project page and its e-Enquiry page):
   1) adds the Reward Schedule box under the reward (project page: under .ebooking-reward; e-Enquiry page: under .rw-stack);
   2) the old terms pop-up (#ebooking-tnc-modal, opened by every "Terms & conditions" / "Terms apply" button) now shows
      the same Reward Schedule and a link to the full e-Enquiry Reward Terms instead of the old per-project terms.
   The Reward line is read from the page itself ("as currently shown"). English only on purpose: data-np-skip keeps the
   language layer away from reward wording (Celine: reward lines are not machine-translated).
   Off switch: window.NP_RSCHED_LIVE = false. If anything fails, the page stays as it was. */
(function () {
  'use strict';
  var GO = true;   // false = preview only (?nprs=1 or localStorage np_internal = 1)
  var VERSION = 'v1', FROM = '13 December 2026';
  var SLUGS = ['breeze-hill', 'breeze-hill-shop-lots', 'araca-taman-bunga-raya-klang', 'taman-amanah-jenjarom',
    'taman-amanah-semi-detached-house', 'the-aura-1', 'taman-sungai-bertek-klang', 'rosedale-by-ancubic', 'rosedale-by-ancubic-1',
    'tuju-residences-1', 'tuju-residences-retail-lots', 'k-residence', '9-madge', 'oakland-92', 'kenny-heights-villa',
    'harmoni-one-by-ancubic', 'cg-new-town-by-ancubic', 'oakland-square-1', 'taman-dato-harun-1', 'taman-tok-muda-mulia',
    'taman-perigi-nenas-semi-detached-house', 'taman-perigi-nenas-terraced-house', 'candela', 'irama-wangsa-wangsa-maju',
    'residensi-sinaran', 'taman-persiaran-masjid-8'];
  var m, slug, formPage;
  try {
    if (window.NP_RSCHED_LIVE === false) return;
    m = /^\/project\/([^\/]+)\/(e-enquiry\/)?$/.exec(location.pathname);
    if (!m || SLUGS.indexOf(m[1]) < 0) return;
    slug = m[1]; formPage = !!m[2];
    var preview = /[?&]nprs=1(&|$)/.test(location.search), internal = false;
    try { internal = localStorage.getItem('np_internal') === '1'; } catch (e) {}
    if (!GO && !preview && !internal) return;
  } catch (e) { return; }

  var D = document, SITE = 'https://www.inewproject.com', TN = 'Touch \u2019n Go';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function txt(el) { return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }

  var CSS = [
    '.nprs{margin-top:16px;border:1px solid #E5E5EA;border-radius:12px;background:#fff;padding:14px 16px;text-align:left;font-size:15px;line-height:1.5;color:#1d1d1f}',
    '.nprs-h{font-size:16px;font-weight:700;margin:0 0 8px;color:#1d1d1f}',
    '.nprs dl{margin:0;padding:0}',
    '.nprs dl>div{display:grid;grid-template-columns:128px minmax(0,1fr);gap:2px 12px;padding:7px 0;border-top:1px solid #F0F0F3}',
    '.nprs dl>div:first-child{border-top:0;padding-top:0}',
    '.nprs dt{margin:0;font-weight:600;color:#6e6e73}',
    '.nprs dd{margin:0;color:#1d1d1f}',
    '.nprs-f{margin:10px 0 0;font-size:15px;color:#6e6e73}',
    '.nprs .nprs-f a,.nprs-more a,#ebooking-tnc-modal .nprs-more a{color:#D0021B!important;text-decoration:underline!important;text-underline-offset:2px;font-weight:600}',
    '.nprs-more{margin:14px 0 0;font-size:15px}',
    '#ebooking-tnc-modal .nprs{margin-top:0;border:0;padding:0}',
    '@media (max-width:479px){.nprs dl>div{grid-template-columns:1fr}.nprs dt{font-size:15px}}'
  ].join('');

  function reward() {
    // the page's own reward: project page .ebooking-reward-title/-value; e-Enquiry page the first .rw-title/.rw-value
    var t = D.querySelector('.ebooking-reward-title') || D.querySelector('.rw-stack .rw-title');
    var v = D.querySelector('.ebooking-reward-value') || D.querySelector('.rw-stack .rw-value');
    var title = txt(t), val = txt(v).replace(/^worth\s+/i, '');
    if (!title || !/^RM\s?[\d,]+(\.\d+)?$/.test(val)) return '';
    return title + ', worth ' + val.replace(/\s+/, '\u00a0') + ', or a ' + TN + ' eWallet credit of equal value';
  }

  function rows(rw) {
    var R = [['Reward', rw], ['Eligible units', 'All units of this project listed on iNewProject'],
      ['Offer period', FROM + ' until further notice'], ['SPA signing', 'The SPA must be signed within 6 months of the e-Enquiry date'],
      ['Claim deadline', 'Within 60 days after the SPA date'], ['Limit', 'Up to two qualifying units per buyer per project']];
    return '<dl>' + R.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>';
  }
  function foot() {
    return '<p class="nprs-f">Schedule ' + VERSION + ', in force from ' + esc(FROM) + '. Subject to the <a href="' + SITE +
      '/rewards-terms/">e-Enquiry Reward Terms</a>.</p>';
  }

  function run() {
    try {
      if (D.getElementById('np-rsched-css')) return;
      var rw = reward();
      if (!rw) return;   // reward not readable: leave the page as it is
      var st = D.createElement('style'); st.id = 'np-rsched-css'; st.textContent = CSS; (D.head || D.documentElement).appendChild(st);
      // 1) the box under the reward
      var anchor = formPage ? D.querySelector('.rw-stack') : D.querySelector('.ebooking-reward');
      if (anchor && !D.getElementById('reward-schedule')) {
        var box = D.createElement('div');
        box.className = 'nprs'; box.id = 'reward-schedule'; box.setAttribute('data-np-skip', ''); box.setAttribute('translate', 'no');
        box.innerHTML = '<div class="nprs-h">Reward Schedule</div>' + rows(rw) + foot();
        anchor.parentNode.insertBefore(box, anchor.nextSibling);
      }
      // 2) the old terms pop-up -> the Reward Schedule + a link to the full Reward Terms
      var mo = D.getElementById('ebooking-tnc-modal');
      if (mo) {
        var ti = mo.querySelector('.ryi-title'), de = mo.querySelector('.ryi-desc');
        if (ti) { ti.textContent = 'Reward Schedule'; ti.setAttribute('data-np-skip', ''); }
        if (de) {
          de.setAttribute('data-np-skip', ''); de.setAttribute('translate', 'no');
          de.innerHTML = '<div class="nprs">' + rows(rw) + foot() + '</div>' +
            '<p class="nprs-more"><a href="' + SITE + '/rewards-terms/">Read the full e-Enquiry Reward Terms \u203a</a></p>';
          mo.setAttribute('data-nprs', VERSION);
        }
      }
    } catch (e) {}
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', run); else run();
})();
