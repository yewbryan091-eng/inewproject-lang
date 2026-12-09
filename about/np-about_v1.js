/* iNewProject . About Us page v1 (9 Dec 2026). Loaded from the admin Header Scripts box.
   Rebuilds only the content of /about/ to the approved design (laptop 1024 px and up, iPad 768-1023 px, phone below 768 px,
   the phone with its own shorter wording). The site's header, footer, breadcrumb and language switcher are left as they are.
   English only for now: the content carries data-np-skip so the language layer leaves it alone (translations to come).
   v1 = ON for every visitor (Bryan, 9 Dec 2026).
   Off switch: window.NP_ABOUT_LIVE = false. If anything fails, the old page shows as before. */
(function () {
  'use strict';
  var GO = true;    // on for everyone. false = preview only (?npabout=1 or localStorage np_internal = 1).
  try {
    if (window.NP_ABOUT_LIVE === false) return;
    if (!/^\/about\/?$/.test(location.pathname)) return;
    var preview = /[?&]npabout=1(&|$)/.test(location.search), internal = false;
    try { internal = localStorage.getItem('np_internal') === '1'; } catch (e) {}
    if (!GO && !preview && !internal) return;
  } catch (e) { return; }

  var me = document.currentScript && document.currentScript.src;
  var BASE = me ? me.replace(/[^\/]+$/, '') : '';
  var SITE = 'https://www.inewproject.com';
  var PHOTO = BASE + 'roadshow-starling-2026.webp';
  var RSQ = '\u203a', ND = '\u2013', MID = '\u00b7';

  /* hide the old content at once (no flash), show it again if the new one has not appeared in 4 s */
  var hide = document.createElement('style');
  hide.id = 'np-about-hide';
  hide.textContent = 'main.about-page{visibility:hidden}';
  (document.head || document.documentElement).appendChild(hide);
  var safety = setTimeout(function () { unhide(); }, 4000);
  function unhide() { var h = document.getElementById('np-about-hide'); if (h && h.parentNode) h.parentNode.removeChild(h); }

  var CSS = [
    'main.about-page.npab-on{background:#fff;padding-bottom:0}',
    '.npab{--r:#D0021B;--rd:#A80016;--ink:#111;--tx:#2b2b2b;--mu:#6e6e73;--ln:#e5e5ea;--band:#f5f5f7;',
    'font-family:"DM Sans",Arial,sans-serif;color:var(--tx);font-size:16px;line-height:1.6;letter-spacing:0;background:#fff;-webkit-text-size-adjust:100%}',
    '.npab *{box-sizing:border-box}',
    '.npab h1,.npab h2,.npab h3,.npab p,.npab ul,.npab figure{margin:0;padding:0}',
    '.npab h1,.npab h2,.npab h3{font-family:"DM Sans",Arial,sans-serif;color:var(--ink);text-transform:none;letter-spacing:-.02em;font-weight:700}',
    '.npab a{color:var(--r);text-decoration:none}',
    '.npab a:hover{color:var(--rd)}',
    '.npab a:focus-visible{outline:3px solid rgba(208,2,27,.35);outline-offset:3px;border-radius:4px}',
    '.npab-in{width:min(1080px,calc(100% - 48px));margin:0 auto}',
    '.npab-band{background:var(--band)}',
    '.npab-sec{padding:88px 0}',
    '.npab .breadcrumb{margin:0;padding:0;font-size:13px;color:var(--mu)}',
    '.npab .breadcrumb a{color:var(--mu)}',
    '.npab-eye{font-size:14px;font-weight:600;color:var(--r);margin-bottom:12px!important}',
    /* hero */
    '.npab-hero{padding:36px 0 96px}',
    '.npab-hero .npab-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:center}',
    '.npab-hero h1{font-size:48px!important;line-height:1.1!important;margin-bottom:22px!important}',
    '.npab-lead{font-size:18px;line-height:1.6;color:#3a3a3c;max-width:520px}',
    '.npab-cta{display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px;margin-top:32px}',
    '.npab .npab-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 26px;border-radius:999px;background:var(--r);color:#fff;font-weight:600;font-size:16px;line-height:1.2}',
    '.npab .npab-btn:hover{background:var(--rd);color:#fff}',
    '.npab-more{font-weight:600}',
    /* the two phones (the site\'s own mock-up, made larger) */
    '.npab-stage{position:relative;height:420px;border-radius:24px;overflow:hidden;background:var(--band)}',
    '.npab-stage .phone{position:absolute;width:190px;height:380px;border:9px solid #151515;border-radius:36px;background:#fff;overflow:hidden;box-shadow:none}',
    '.npab-stage .phone::before{content:"";position:absolute;top:10px;left:50%;z-index:4;width:60px;height:17px;border-radius:99px;background:#111;transform:translateX(-50%)}',
    '.npab-stage .phone-ui{left:12%;bottom:-40px;top:auto;right:auto;transform:rotate(-8deg)}',
    '.npab-stage .phone-splash{right:12%;top:26px;left:auto;bottom:auto;transform:rotate(7deg)}',
    '.npab-stage .phone-screen-image{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}',
    '.npab-stage .logo-phone-inner{height:100%;display:grid;place-items:center;padding:30px 18px}',
    '.npab-stage .phone-logo-img{width:120px;height:auto;margin:0}',
    /* built around the unit */
    '.npab-unit .npab-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:72px;align-items:start}',
    '.npab-h2{font-size:34px!important;line-height:1.18!important;margin-bottom:18px!important}',
    '.npab-p{font-size:16px;line-height:1.65;color:#3a3a3c}',
    '.npab-rows{list-style:none}',
    '.npab-rows li{padding:20px 0;border-top:1px solid var(--ln)}',
    '.npab-rows li:first-child{border-top:0;padding-top:0}',
    '.npab-rows h3{font-size:18px!important;line-height:1.35!important;margin-bottom:6px!important;letter-spacing:-.01em}',
    '.npab-rows p{font-size:15px;line-height:1.6;color:var(--mu)}',
    /* online and in person */
    '.npab-ev .npab-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:center}',
    '.npab-photo img{display:block;width:100%;height:auto;aspect-ratio:1.4;object-fit:cover;border-radius:20px;background:var(--band)}',
    '.npab-photo figcaption{font-size:13px;color:var(--mu);margin-top:10px}',
    '.npab-list{list-style:none;margin:24px 0 20px!important;border-top:1px solid var(--ln)}',
    '.npab-list li{display:flex;justify-content:space-between;gap:16px;padding:13px 0;border-bottom:1px solid var(--ln);font-size:15px}',
    '.npab-list li span:first-child{color:var(--ink);font-weight:500}',
    '.npab-list li span:last-child{color:var(--mu);white-space:nowrap}',
    /* what you can expect */
    '.npab-ex h2{margin-bottom:36px!important}',
    '.npab-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px}',
    '.npab-cols>div{border-top:1px solid #d8d8dd;padding-top:18px}',
    '.npab-cols h3{font-size:18px!important;line-height:1.35!important;margin-bottom:8px!important;letter-spacing:-.01em}',
    '.npab-cols p{font-size:15px;line-height:1.6;color:var(--mu)}',
    /* company */
    '.npab-co{padding:88px 0 40px}',
    '.npab-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}',
    '.npab-card{border:1px solid var(--ln);border-radius:20px;padding:32px 34px;background:#fff}',
    '.npab-card h2{font-size:24px!important;line-height:1.25!important;margin-bottom:12px!important}',
    '.npab-card p{font-size:15px;line-height:1.6;color:#3a3a3c}',
    '.npab-card p+p{margin-top:12px!important}',
    '.npab-card .npab-sm{color:var(--mu);font-size:14px}',
    '.npab-card .npab-more{display:inline-block;margin-top:16px}',
    '.npab-note{font-size:13px;line-height:1.55;color:var(--mu);margin-top:24px!important;padding-bottom:56px}',
    /* phone-only parts */
    '.npab-m{display:none}',
    '.npab-chips{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:16px 0 18px!important}',
    '.npab-chips li{background:var(--band);border-radius:999px;padding:7px 14px;font-size:14px;color:var(--ink)}',
    '.npab-checks{list-style:none}',
    '.npab-checks li{position:relative;padding-left:30px;font-size:16px;line-height:1.55;color:var(--mu)}',
    '.npab-checks li+li{margin-top:16px}',
    '.npab-checks li b{color:var(--ink);font-weight:600}',
    '.npab-checks svg{position:absolute;left:0;top:4px;width:17px;height:17px}',
    /* iPad 768-1023 px */
    '@media (max-width:1023px){',
    '.npab-sec{padding:72px 0}',
    '.npab-hero{padding:36px 0 72px}',
    '.npab-hero .npab-in{grid-template-columns:1fr;gap:40px}',
    '.npab-hero h1{font-size:42px!important}',
    '.npab-lead{max-width:none}',
    '.npab-stage{height:380px}',
    '.npab-unit .npab-in{grid-template-columns:1fr;gap:36px}',
    '.npab-ev .npab-in{grid-template-columns:1fr;gap:36px}',
    '.npab-cols{gap:28px}',
    '.npab-co{padding:72px 0 32px}',
    '.npab-card{padding:28px}',
    '}',
    /* phone below 768 px: its own shorter page */
    '@media (max-width:767px){',
    '.npab-d{display:none!important}',
    '.npab-m{display:block}',
    '.npab-in{width:calc(100% - 40px)}',
    '.npab .breadcrumb{padding-top:12px}',
    '.npab-hero{padding-top:20px}',
    '.npab-sec{padding:44px 0}',
    '.npab-hero{padding:16px 0 44px!important}',
    '.npab-hero .npab-in{gap:22px}',
    '.npab-stage{order:-1;height:200px;border-radius:18px}',
    '.npab-stage .phone{width:120px;height:240px;border-width:6px;border-radius:24px}',
    '.npab-stage .phone::before{top:6px;width:38px;height:11px}',
    '.npab-stage .phone-ui{left:8%;bottom:-70px}',
    '.npab-stage .phone-splash{right:8%;top:20px}',
    '.npab-stage .phone-logo-img{width:80px}',
    '.npab-hero h1{font-size:29px!important;line-height:1.15!important;margin-bottom:12px!important}',
    '.npab-eye{margin-bottom:8px!important}',
    '.npab-lead{font-size:16px}',
    '.npab-cta{flex-direction:column;align-items:stretch;gap:14px;margin-top:22px}',
    '.npab .npab-btn{width:100%;min-height:50px}',
    '.npab-cta .npab-more{text-align:center}',
    '.npab-h2{font-size:23px!important;margin-bottom:12px!important}',
    '.npab-mrows{list-style:none;border-top:1px solid var(--ln);margin-top:4px!important}',
    '.npab-mrows li{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:14px 0;border-bottom:1px solid var(--ln);font-size:14px}',
    '.npab-mrows li span:first-child{color:var(--ink);font-weight:500;white-space:nowrap}',
    '.npab-mrows li span:last-child{color:var(--mu);text-align:right}',
    '.npab-p{font-size:16px}',
    '.npab-co{padding:36px 0 0}',
    '.npab-cards{grid-template-columns:1fr}',
    '.npab-card{padding:22px;border-radius:18px}',
    '.npab-card h2{font-size:18px!important;margin-bottom:4px!important}',
    '.npab-dev{font-size:16px;margin-top:22px!important;color:var(--tx)}',
    '.npab-note{margin-top:14px!important;padding-bottom:40px}',
    '}'
  ].join('\n');

  function chk() { return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="#D0021B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }

  function html(crumb, stage) {
    var L = function (p) { return SITE + p; };
    return '' +
    '<div class="npab-in">' + crumb + '</div>' +

    /* 1. hero */
    '<section class="npab-hero"><div class="npab-in">' +
      '<div>' +
        '<p class="npab-eye">About iNewProject</p>' +
        '<h1>A clearer way to buy new launch property.</h1>' +
        '<p class="npab-lead npab-d">iNewProject is a Malaysian new launch property platform. We bring developer projects, available units and pricing guidance together, so buyers can enquire on the specific unit they want and be contacted by the developer\'s sales representative.</p>' +
        '<p class="npab-lead npab-m">Browse new launches, choose a specific unit and enquire for free. The developer\'s sales team follows up.</p>' +
        '<div class="npab-cta"><a class="npab-btn" href="' + L('/project/') + '">Explore New Launches</a><a class="npab-more" href="' + L('/how-it-works/') + '">How e-Enquiry works ' + RSQ + '</a></div>' +
      '</div>' +
      '<div class="npab-stage" data-npab-stage></div>' +
    '</div></section>' +

    /* 2. built around the unit */
    '<section class="npab-sec npab-band npab-unit"><div class="npab-in">' +
      '<div class="npab-d"><h2 class="npab-h2">Built around the unit, not only the project.</h2>' +
        '<p class="npab-p">A property decision is rarely made at the project level. It is made at the unit: the layout, the floor, the facing and the price. iNewProject is designed around that decision.</p></div>' +
      '<ul class="npab-rows npab-d">' +
        '<li><h3>Enquire on a specific unit</h3><p>Select an available unit and submit a free e-Enquiry with your contact details.</p></li>' +
        '<li><h3>Information from the developer</h3><p>Layouts, pricing guidance and unit availability are provided by the developer and shown where available.</p></li>' +
        '<li><h3>Follow-up by the developer\'s team</h3><p>The developer\'s sales representative contacts you to confirm the latest details and guide the next steps. Not ready to choose a unit? <a href="' + L('/contact/') + '">Speak with sales first.</a></p></li>' +
      '</ul>' +
      '<div class="npab-m"><h2 class="npab-h2">Built around the unit.</h2>' +
        '<ul class="npab-mrows">' +
          '<li><span>Choose a unit</span><span>Enquire on the exact unit</span></li>' +
          '<li><span>Developer information</span><span>Layouts, prices, availability</span></li>' +
          '<li><span>Direct follow-up</span><span>From the developer\'s team</span></li>' +
        '</ul></div>' +
    '</div></section>' +

    /* 3. online and in person */
    '<section class="npab-sec npab-ev"><div class="npab-in">' +
      '<figure class="npab-photo npab-d"><img src="' + PHOTO + '" width="960" height="685" loading="lazy" decoding="async" alt="An iNewProject roadshow booth at The Starling Mall, Petaling Jaya, 2026">' +
        '<figcaption>Photograph: the iNewProject team at a 2026 roadshow</figcaption></figure>' +
      '<div class="npab-d"><h2 class="npab-h2">Online, and in person.</h2>' +
        '<p class="npab-p">Our team also meets buyers at property fairs and roadshows we organise across the Klang Valley, where buyers can review projects and speak with developers face to face.</p>' +
        '<ul class="npab-list">' +
          '<li><span>The Starling Mall, Petaling Jaya</span><span>Apr ' + ND + ' May 2026</span></li>' +
          '<li><span>Nu Empire, Subang Jaya</span><span>Jun 2026</span></li>' +
          '<li><span>BMC Mall, Cheras</span><span>Jul 2026</span></li>' +
          '<li><span>AEON Bukit Tinggi, Klang</span><span>Jul ' + ND + ' Aug 2026</span></li>' +
        '</ul>' +
        '<a class="npab-more" href="' + L('/property-fair/') + '">See upcoming events ' + RSQ + '</a></div>' +
      '<div class="npab-m"><h2 class="npab-h2">Online, and in person.</h2>' +
        '<p class="npab-p">We run property fairs across the Klang Valley. In 2026:</p>' +
        '<ul class="npab-chips"><li>The Starling Mall</li><li>Nu Empire</li><li>BMC Mall</li><li>AEON Bukit Tinggi</li></ul>' +
        '<a class="npab-more" href="' + L('/property-fair/') + '">See upcoming events ' + RSQ + '</a></div>' +
    '</div></section>' +

    /* 4. what you can expect */
    '<section class="npab-sec npab-band npab-ex"><div class="npab-in">' +
      '<div class="npab-d"><h2 class="npab-h2">What you can expect from us.</h2>' +
        '<div class="npab-cols">' +
          '<div><h3>Free for buyers</h3><p>Browsing and submitting an e-Enquiry cost nothing. iNewProject does not collect payment for any unit.</p></div>' +
          '<div><h3>Published reward terms</h3><p>Every reward is governed by our <a href="' + L('/rewards-terms/') + '">e-Enquiry Reward Terms</a> and a Reward Schedule shown on the project page, so the conditions are clear before you enquire.</p></div>' +
          '<div><h3>Your data, protected</h3><p>Personal data is handled under the Personal Data Protection Act 2010 and our <a href="' + L('/privacy-policy/') + '">Privacy Policy</a>, available in English and Bahasa Malaysia.</p></div>' +
        '</div></div>' +
      '<div class="npab-m"><h2 class="npab-h2">Our commitments.</h2>' +
        '<ul class="npab-checks">' +
          '<li>' + chk() + '<b>Free for buyers.</b> We do not collect payment for units.</li>' +
          '<li>' + chk() + '<b>Clear reward terms.</b> Published for every project.</li>' +
          '<li>' + chk() + '<b>Your data, protected.</b> Under the PDPA and our <a href="' + L('/privacy-policy/') + '">Privacy Policy</a>.</li>' +
        '</ul></div>' +
    '</div></section>' +

    /* 5. company */
    '<section class="npab-co"><div class="npab-in">' +
      '<div class="npab-cards">' +
        '<div class="npab-card npab-d"><h2>The company</h2>' +
          '<p>iNewProject is operated by iNewProject Sdn. Bhd. (Registration No. 202601032926 (1695021-V)), from our office in USJ 10, Subang Jaya.</p>' +
          '<p class="npab-sm">No. 23A (First Floor), Jalan USJ 10/1C, 47620 Subang Jaya, Selangor<br>+603 8021 6468 ' + MID + ' <a href="mailto:info@inewproject.com">info@inewproject.com</a></p></div>' +
        '<div class="npab-card npab-d"><h2>For developers</h2>' +
          '<p>We work with developers to present new launch projects and available units to buyers, online and at our events.</p>' +
          '<a class="npab-more" href="' + L('/contact/') + '">Get in touch ' + RSQ + '</a></div>' +
        '<div class="npab-card npab-m"><h2>iNewProject Sdn. Bhd.</h2>' +
          '<p class="npab-sm">202601032926 (1695021-V)</p>' +
          '<p>No. 23A (First Floor), Jalan USJ 10/1C, 47620 Subang Jaya, Selangor<br><a href="tel:+60380216468">+603 8021 6468</a> ' + MID + ' <a href="mailto:info@inewproject.com">info@inewproject.com</a></p></div>' +
      '</div>' +
      '<p class="npab-dev npab-m">Are you a developer? <a href="' + L('/contact/') + '">Get in touch ' + RSQ + '</a></p>' +
      '<p class="npab-note npab-d">Selected projects offer an e-Enquiry reward for eligible buyers after the SPA is signed, subject to the <a href="' + L('/rewards-terms/') + '">e-Enquiry Reward Terms</a>.</p>' +
      '<p class="npab-note npab-m">Rewards on selected projects, subject to the <a href="' + L('/rewards-terms/') + '">e-Enquiry Reward Terms</a>.</p>' +
    '</div></section>';
  }

  function build() {
    try {
      var main = document.querySelector('main.about-page');
      if (!main || main.getAttribute('data-npab')) { unhide(); return; }
      var crumbEl = main.querySelector('.breadcrumb'), stageEl = main.querySelector('.phone-stage');
      var crumb = crumbEl ? crumbEl.outerHTML : '';
      var st = document.createElement('style'); st.id = 'np-about-css'; st.textContent = CSS;
      var root = document.createElement('div');
      root.className = 'npab'; root.setAttribute('data-np-skip', ''); root.setAttribute('translate', 'no');
      root.innerHTML = html(crumb);
      var slot = root.querySelector('[data-npab-stage]');
      if (stageEl) { slot.setAttribute('role', 'img'); slot.setAttribute('aria-label', 'iNewProject on a phone');
        while (stageEl.firstChild) slot.appendChild(stageEl.firstChild); }
      else slot.parentNode.removeChild(slot);
      document.head.appendChild(st);
      main.setAttribute('data-npab', '1');
      main.className += ' npab-on';
      main.innerHTML = '';
      main.appendChild(root);
    } catch (e) { /* leave the old page */ }
    clearTimeout(safety); unhide();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
