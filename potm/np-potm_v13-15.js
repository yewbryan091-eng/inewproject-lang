/* np-potm_v13-15.js (14 Dec 2026) = np-potm_v13-14.js restyled for the approved redesign ("iNewProject Website Redesign", step 1):
   - the red "e-ENQUIRY EXCLUSIVE" ribbon is a small white tag "Only through e-Enquiry" (1 px #E3D3B3 border, #8A6A2B text,
     6 px corners), no folded piece;
   - the units count is the exact number from the daily counts file (was "500+"), in DM Serif Display 44 px;
   - fine print: "Guaranteed on every eligible SPA. T&C apply." (T&C links to /rewards-terms/); BM / ZH use the wording
     already live on the homepage rewards section and in this popup;
   - every text in DM Sans (was Lato), "or" upright, the corner tag's project name in DM Serif Display. The medal is untouched
     (it keeps its own lettering files);
   - laptops: the reward row fits inside its card in all three languages (in BM it ran 15 px past it); small phones: the card is
     sized to the biggest that fits (the old one-step estimate could leave it smaller than needed); the corner tag no longer hides
     from the hidden points tray on 320 px phones;
   - the fit runs only when the screen or the card changed, with transitions off while it measures (Firefox ran it every frame);
   - "BREEZY OUTSIDE," / "cosy inside": each picture's box now has the picture's own shape (900 x 94, 700 x 163) and the picture
     fills it exactly. The boxes were a hair too flat (1400 / 145, 1000 / 232), and at some screen densities WebKit cut the
     last sliver of the picture: the comma. Else = v13-14:
/* np-potm_v13-14.js (6 Dec 2026) = np-potm_v13-13.js with the T Journey line ("Own it. T Journey runs it.") in the site's own
   font, DM Sans, like the hint and the price (owner: "own it, T-Journey runs it, its bugged"; the narrow display serif looked
   squashed on iPhones). Else = v13-13:
/* np-potm_v13-13.js (3 Dec 2026) = np-potm_v13-12.js without the sealed envelope (owner: "i want to remove the envelope of the
   pop up"): the popup opens straight onto the open card, the way it already looked when reopened from the corner tag. One value
   changes (unsealed starts true). No 'potm_unseal' event any more. Else = v13-12:
/* np-potm_v13-12.js (1 Dec 2026) = np-potm_v13-11.js with the iPhone Duo reward photo as tall as the Touch 'n Go logo (owner:
   "enlarge the iphone duo image"; it was half height in the same square box). Else = v13-11:
/* np-potm_v13-11.js (1 Dec 2026) = np-potm_v13-10.js with two lines in the site's own font, DM Sans (owner: "change the font
   type for the tap to open seal only" + "and also the FROM RM 429,000 too"): the envelope hint and the price line. Else = v13-10:
/* np-potm_v13-10.js (1 Dec 2026) = np-potm_v13-9.js with the show-unit photo (the gold arch and its caption) taken out of
   the open card (owner: "remove the real show unit, too small, hard to see"). Its photos are no longer loaded. Everything else = v13-9:
/* np-potm_v13-9.js (1 Dec 2026) = np-potm_v13-8.js with no blinking on the sealed envelope (owner: "remove the blinking"):
   the gold rings are gone and "Tap the seal to open" no longer pulses. Everything else = v13-8:
/* np-potm_v13-8.js (1 Dec 2026) = np-potm_v13-7.js with the owner's v10 "less AI" sealed envelope: paper grain + soft light from the
   top left, a red wax pour behind the award, a crisp thin gold blink (no glow), "Tap the seal to open" in serif italic (sentence case),
   the swoosh + wordmark pressed into the paper; on phones and short laptop windows the seal + flap tip sit a little higher. All procedural, no images. Else = v13-7:
/* np-potm_v13-7.js (30 Nov 2026) = np-potm_v13-6.js with the owner's v9 layout on laptops + iPads: the show-unit arch stays where it
   was; "BREEZY OUTSIDE, cosy inside" moves up into the sky at the top right; "breeze hill" ~80% bigger. Phones unchanged. Else = v13-6:
/* np-potm_v13-6.js (30 Nov 2026) = np-potm_v13-5.js with, on phones: T Journey at the bottom of the card; "from", the location line,
   the reward's second lines ("256GB" / "eWallet credit") and the T Journey points shown on short phones; and the card no longer
   re-fits itself every frame (it could shake on small phones). Everything else = v13-5:
/* np-potm_v13-5.js (30 Nov 2026) = np-potm_v13-4.js with the sealed envelope's swoosh + wordmark a little lower on short laptop
   windows and phones, so "TAP THE SEAL TO OPEN" never touches the swoosh. Everything else = v13-4:
/* np-potm_v13-4.js (30 Nov 2026) = np-potm_v13-3.js with only the reopen tag (bottom left) in option A "Gold rim": two lines,
   "Project of the Month" over "Breeze Hill" in gold, navy with a gold rim, the popup's seal in small. Everything else = v13-3:
/* np-potm_v13-3.js (30 Nov 2026) = np-potm_v13-2.js without the wait for 1 Dec 00:00 MYT: December runs as soon as the box is
   pasted (30 Nov). Everything else = v13-2:
   np-potm_v13-2.js (30 Nov 2026) = np-potm_v13-1.js with Breeze Hill's price "from RM429,000" (EN / BM / ZH), the cheapest
   open unit on the developer's chart, as on the listing and the homepage cards. Everything else = v13-1:
/* np-potm_v13-1.js (30 Nov 2026) = np-potm_v13.js with one CSS declaration removed from the card
   (transform-style: preserve-3d). The card tilts all the time; with it the browser could hit-test the card itself instead of the button under the
   finger, so a tap on "View available units" sometimes did nothing. Nothing visible depended on it. Everything else = v13:
   np-potm_v13.js (30 Nov 2026) = np-potm_v12.js with December 2026 = Breeze Hill Service Apartments (Tropicana) and the owner's
   approved "Invitation" popup (mock-up popup-mock/v8, 29 Nov): it opens as a slate envelope sealed with the Project of the Month
   seal (a gold ring blinks around it); a tap on the seal, anywhere on the envelope, or Enter / Space opens it in about a second:
   the flap flips, the envelope drops, the seal flies to its place on red satin ties, the gold title wipes in, the units-open
   count rolls up. Inside: the developer's dusk render, Breeze Hill's own lettering, the real show unit in a gold arch, the price,
   the e-Enquiry reward card (house standard), "500+ units still open" from the daily counts file, the button straight to the
   units on the e-Enquiry page, and a T Journey strip. Reduced motion = no animation. The mock-up's CSS is carried over rule for
   rule (classes npp-, scoped to #np-potm, own font names). Kept from v12: when and where it opens, the reopen tag, the card
   badges and listing ribbons (AWARDS), the laptop 90% page and big-screen scaling, the off switch. New: the card scales down
   as a whole when a screen is too short for it (never up past the design), GA4 'potm_unseal' when the envelope is opened.
   AWARDS: + Breeze Hill (DEC); Rosedale's cards keep no badge from now on (ribbonOnly, its listing ribbons stay). The card badge
   and the listing ribbon (every winner) take style A "Champagne" (owner's pick, 30 Nov): light gold, sentence case, was navy.
   Starts itself at 1 Dec 2026 00:00 MYT: its box line sits right BEFORE np-potm v12's line; until then v12 runs November.
   Source of the previous versions: see np-potm_v12.js. Off switch in the Header Scripts box: window.NP_POTM_LIVE = false. */
(function () {
  'use strict';
  // v13-3: December runs from the paste (no date wait). This file claims the page first; np-potm v12 (its line comes right after
  // this one in the box) stands down (its own __npPotm check).
  if (window.NP_POTM_LIVE === false || window.__npPotm) return;
  window.__npPotm = 1;

  // Files are served next to this file (GitHub / jsDelivr copies at the same commit).
  var CS = document.currentScript, BASE = CS && /\/np-potm[^\/]*\.js/.test(CS.src) ? CS.src.replace(/[^\/?#]+([?#].*)?$/, '') : '';
  var M = BASE + '2026-12/';
  var IM = {
    dusk: M + 'bh-dusk.webp', su1: M + 'bh-su-1.webp', su2: M + 'bh-su-2.webp', su3: M + 'bh-su-3.webp', su4: M + 'bh-su-4.webp',
    wordmark: M + 'bh-wordmark.webp', service: M + 'bh-service.webp', breezy: M + 'bh-breezy.webp', cosy: M + 'bh-cosy.webp', swoosh: M + 'bh-swoosh.webp',
    lato4: M + 'fonts/lato-400.woff2', lato7: M + 'fonts/lato-700.woff2', lato9: M + 'fonts/lato-900.woff2', isr: M + 'fonts/is-reg.woff2', isi: M + 'fonts/is-ital.woff2',
    dms: BASE + '../found/dm-serif-display-400-latin.woff2', trop: M + 'tropicana-corp.webp', tj: BASE + '../listing/img-tj-logo-420.png', r1: BASE + 'reward-iphone-duo.webp', r2: BASE + 'reward-tng-ewallet.webp'
  };
  var P = {
    id: '2026-12-breeze-hill',
    mon: 'DEC', // the month in the small seal: a fixed 3-letter mark in every language
    slug: 'breeze-hill', // its open units in the daily counts file
    url: '/project/breeze-hill/e-enquiry/#units',
    t: {
      en: {
        label: 'Project of the Month', month: 'December', year: '2026', when: 'December 2026', name: 'Breeze Hill', tag: 'BREEZE HILL',
        hint: 'Tap the seal to open', openA: 'Open: Project of the Month, December 2026',
        wm: 'Breeze Hill Service Apartments', ttl: 'Breezy outside, cosy inside',
        arch: 'The Breeze Hill show unit: living room, dining and kitchen, bedrooms', acap: 'The show unit',
        from: 'from', price: 'RM429,000', facts: 'Freehold \u00b7 Genting Highlands', ai: 'Artist\u2019s impression',
        rk: 'Only through e-\u2060Enquiry', r1: 'iPhone Duo', r1s: '256GB', r2: 'Touch \u2019n Go', r2s: 'eWallet credit', worth: 'Worth RM 9,499', or: 'or',
        fine: 'Guaranteed on every eligible SPA. <a class="npp-tca" href="/rewards-terms/" target="_blank" rel="noopener">T&amp;C apply.</a>',
        tjA: 'T Journey by Tropicana', tjh: '<em>Own it.</em> T\u00a0Journey runs it.',
        tj1: 'Worry-free 360\u00b0 management', tj2: 'Flexible owner stays', tj3: 'Exclusive VIP owner perks', tc: 'T&amp;C apply.',
        units: 'units <br>still open', cta: 'View available units', note: 'Free e-\u2060Enquiry. No payment.', close: 'Close', trop: 'Tropicana Corporation Berhad'
      },
      ms: {
        label: 'Projek Bulan Ini', month: 'Disember', year: '2026', when: 'Disember 2026', name: 'Breeze Hill', tag: 'BREEZE HILL',
        hint: 'Tekan meterai untuk buka', openA: 'Buka: Projek Bulan Ini, Disember 2026',
        wm: 'Breeze Hill Service Apartments', ttl: 'Berangin di luar, selesa di dalam',
        arch: 'Unit pameran Breeze Hill: ruang tamu, ruang makan dan dapur, bilik tidur', acap: 'Unit pameran',
        from: 'dari', price: 'RM429,000', facts: 'Pegangan bebas \u00b7 Genting Highlands', ai: 'Gambaran artis',
        rk: 'Hanya melalui e-\u2060Enquiry', r1: 'iPhone Duo', r1s: '256GB', r2: 'Touch \u2019n Go', r2s: 'Kredit eWallet', worth: 'Bernilai RM 9,499', or: 'atau',
        fine: 'Dijamin untuk setiap SPA yang layak. <a class="npp-tca" href="/rewards-terms/" target="_blank" rel="noopener">Tertakluk kepada T&amp;S.</a>',
        tjA: 'T Journey oleh Tropicana', tjh: '<em>Anda miliki.</em> T\u00a0Journey uruskan.',
        tj1: 'Pengurusan 360\u00b0 tanpa risau', tj2: 'Penginapan pemilik yang fleksibel', tj3: 'Faedah VIP eksklusif untuk pemilik', tc: 'Tertakluk kepada T&amp;S.',
        units: 'unit <br>masih dibuka', cta: 'Lihat unit tersedia', note: 'e-\u2060Enquiry percuma. Tiada bayaran.', close: 'Tutup', trop: 'Tropicana Corporation Berhad'
      },
      zh: {
        label: '\u672c\u6708\u7cbe\u9009\u9879\u76ee', month: '\u5341\u4e8c\u6708', year: '2026', when: '2026\u5e7412\u6708', name: 'Breeze Hill', tag: 'BREEZE HILL',
        hint: '\u70b9\u51fb\u5370\u7ae0\u6253\u5f00', openA: '\u6253\u5f00\uff1a\u672c\u6708\u7cbe\u9009\u9879\u76ee\uff0c2026\u5e7412\u6708',
        wm: 'Breeze Hill Service Apartments', ttl: '\u5916\u9762\u6e05\u98ce\u5f90\u6765\uff0c\u91cc\u9762\u6e29\u99a8\u8212\u9002',
        arch: 'Breeze Hill \u6837\u677f\u5355\u4f4d\uff1a\u5ba2\u5385\u3001\u9910\u5385\u4e0e\u53a8\u623f\u3001\u5367\u5ba4', acap: '\u6837\u677f\u5355\u4f4d',
        from: '\u8d77\u4ef7', price: 'RM429,000', facts: '\u6c38\u4e45\u5730\u5951 \u00b7 \u4e91\u9876\u9ad8\u539f', ai: '\u827a\u672f\u6784\u60f3\u56fe',
        rk: '\u4ec5\u9650 e-\u2060Enquiry', r1: 'iPhone Duo', r1s: '256GB', r2: 'Touch \u2019n Go', r2s: '\u7535\u5b50\u94b1\u5305\u989d\u5ea6', worth: '\u4ef7\u503c RM 9,499', or: '\u6216',
        fine: '\u6bcf\u4efd\u5408\u683c\u7684 SPA \u90fd\u6709\u4fdd\u8bc1\u3002<a class="npp-tca" href="/rewards-terms/" target="_blank" rel="noopener">\u987b\u7b26\u5408\u6761\u6b3e\u3002</a>',
        tjA: 'T Journey\uff08Tropicana \u65d7\u4e0b\uff09', tjh: '<em>\u60a8\u62e5\u6709\uff0c</em>T\u00a0Journey \u6253\u7406\u3002',
        tj1: '360\u00b0 \u7701\u5fc3\u6258\u7ba1', tj2: '\u4e1a\u4e3b\u7075\u6d3b\u5165\u4f4f', tj3: '\u4e1a\u4e3b\u4e13\u5c5e VIP \u793c\u9047', tc: '\u987b\u7b26\u5408\u6761\u6b3e\u3002',
        units: '\u4e2a\u5355\u4f4d<br>\u4ecd\u5f00\u653e', cta: '\u67e5\u770b\u53ef\u9009\u5355\u4f4d', note: 'e-\u2060Enquiry \u514d\u8d39\uff0c\u65e0\u9700\u4ed8\u6b3e\u3002', close: '\u5173\u95ed', trop: 'Tropicana Corporation Berhad'
      }
    }
  };
  // Every Project of the Month keeps its listing ribbon for good (24 Oct 2026). Add each new winner; never remove one.
  // ribbonOnly: no badge on that winner's cards, the ribbon on its own listings stays (TuJu, 2 Nov 2026; Rosedale, 1 Dec 2026).
  var AWARDS = [
    { cards: ['/project/tuju-residences-1/', '/project/tuju-residences-retail-lots/'], mon: 'OCT', ribbonOnly: true,
      when: { en: 'October 2026', ms: 'Oktober 2026', zh: '2026\u5e7410\u6708' }, short: { en: 'Oct 2026', ms: 'Okt 2026', zh: '2026\u5e7410\u6708' } },
    { cards: ['/project/rosedale-by-ancubic/', '/project/rosedale-by-ancubic-1/'], mon: 'NOV', ribbonOnly: true,
      when: { en: 'November 2026', ms: 'November 2026', zh: '2026\u5e7411\u6708' }, short: { en: 'Nov 2026', ms: 'Nov 2026', zh: '2026\u5e7411\u6708' } },
    { cards: ['/project/breeze-hill/', '/project/breeze-hill-shop-lots/'], mon: 'DEC',
      when: { en: 'December 2026', ms: 'Disember 2026', zh: '2026\u5e7412\u6708' }, short: { en: 'Dec 2026', ms: 'Dis 2026', zh: '2026\u5e7412\u6708' } }
  ];

  var D = document, path = location.pathname; // the popup shows on every load of the homepage and New Launches (24 Oct)
  var NL = /^\/project\/(\d+\/?)?$/, home = path === '/', showPage = home || NL.test(path);
  // ...but on New Launches only on arrival, not at every step inside the list (24 Oct: "disable at the new project by
  // state"): no auto-open (the tag stays) on a By State / area / search / type / e-Enquiry list, or when the visitor came from
  // another New Launches page (All State, Filter, Search). The homepage still opens it on every load.
  var inList = path !== '/' && (path !== '/project/' ||
    /[?&](state|s|type|price|bedroom|size|completion_year|status(%5B%5D|\[\])?|tod|eenquiry(_viewin)?)=/.test(location.search) ||
    (function () { try { var r = new URL(D.referrer); return r.hostname.replace(/^www\./, '') === location.hostname.replace(/^www\./, '') && NL.test(r.pathname); } catch (e) { return false; } })());

  function lang() { var l = D.documentElement.getAttribute('data-np-lang'); return P.t[l] ? l : 'en'; }
  function T() { return P.t[lang()]; }
  function ev(name) { try { if (window.gtag) window.gtag('event', name, { potm_id: P.id, potm_lang: lang() }); } catch (e) {} }
  function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function skip(e) { e.setAttribute('data-np-skip', ''); e.setAttribute('translate', 'no'); return e; }
  function mq(q) { return !!(window.matchMedia && matchMedia(q).matches); }
  var reduce = mq('(prefers-reduced-motion: reduce)');

  var CSS = [
    '#np-potm{position:fixed;inset:0;z-index:99990;display:flex;overflow-x:hidden;overflow-y:auto;padding:16px;transition:opacity .25s;font:400 16px/normal "DM Sans","NPP Lato",sans-serif;color:#151A22;text-align:left;letter-spacing:normal;text-transform:none;-webkit-font-smoothing:antialiased}',
    '#np-potm *{box-sizing:border-box;margin:0;padding:0}',
    '#np-potm .npp-back{position:fixed;inset:0;background:rgba(10,14,24,.66);opacity:0;transition:opacity .25s}',
    '#np-potm.npp-in .npp-back{opacity:1}',
    '#np-potm.npp-bye{opacity:0;pointer-events:none}',
    '#np-potm .npp-card{margin:auto;flex:0 0 auto}',
    '#np-potm hr{opacity:1;margin:0;color:inherit;flex:0 0 auto}#np-potm img{max-width:none}#np-potm ul{list-style:none}',
    '#np-potm a.npp-btn:hover,#np-potm a.npp-btn:focus{color:#fff;text-decoration:none;background:#A90D26}',
    '#np-potm .npp-card:focus,#np-potm .npp-env:focus{outline:none}#np-potm .npp-env:focus-visible{outline:2px solid #F2D79C;outline-offset:-6px}',
    '#np-potm .npp-x:focus-visible,#np-potm a.npp-btn:focus-visible{outline:2px solid #F2D79C;outline-offset:2px}',
    // Chinese: no slanted (fake italic) Chinese letters
    'html[data-np-lang="zh"] #np-potm .npp-pr b .npp-from,html[data-np-lang="zh"] #np-potm .npp-or,html[data-np-lang="zh"] #np-potm .npp-tjh p em{font-style:normal}',
    '@media (max-width:700px){#np-potm{padding:12px}}',
    // iOS 26 Safari tints the strip behind its floating toolbar from whatever sits at the bottom edge (it showed red).
    // So the dim backdrop runs to the true bottom (large viewport) and the card is centred in the part the visitor sees.
    '@media (max-width:767px){#np-potm{bottom:auto;height:100vh;height:100lvh;padding-bottom:calc(12px + 100lvh - 100dvh)}}',
    '@font-face{font-family:"NPP Lato";font-display:swap;src:url(' + IM.lato4 + ') format("woff2");font-weight:400}@font-face{font-family:"NPP Lato";font-display:swap;src:url(' + IM.lato7 + ') format("woff2");font-weight:700}@font-face{font-family:"NPP Lato";font-display:swap;src:url(' + IM.lato9 + ') format("woff2");font-weight:900}@font-face{font-family:"NPP Instrument Serif";font-display:swap;src:url(' + IM.isr + ') format("woff2");font-style:normal}@font-face{font-family:"NPP Instrument Serif";font-display:swap;src:url(' + IM.isi + ') format("woff2");font-style:italic}#np-potm{--slate:#46566C;--slateD:#2F3B4C;--ink:#151A22;--mute:#5E6672;--champ:#C7B39A;--gold:#8A6A1E;--ivory:#F6F2EB;--line:#E4DDD1;--red:#C8102E}#np-potm .npp-card{position:relative;width:min(1000px,100%);overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.5)}#np-potm .npp-x{position:absolute;top:14px;right:14px;z-index:9;width:38px;height:38px;border-radius:50%;border:0;display:grid;place-items:center;cursor:pointer}#np-potm .npp-x svg{width:13px;height:13px}#np-potm .npp-x.npp-dark{background:rgba(10,14,22,.42);color:#fff;backdrop-filter:blur(6px)}#np-potm .npp-btn{display:flex;align-items:center;justify-content:center;gap:12px;height:54px;padding:0 24px;background:var(--red);color:#fff;text-decoration:none;font:900 16px/1 "DM Sans","NPP Lato",sans-serif;letter-spacing:.02em;border-radius:2px}#np-potm .npp-btn span{font-weight:400;font-size:20px}#np-potm .npp-note{margin-top:8px;font:400 13.5px/1.35 "DM Sans","NPP Lato",sans-serif;color:var(--mute);text-align:center}#np-potm .npp-imp{font:400 11px/1 "DM Sans","NPP Lato",sans-serif;letter-spacing:.04em;color:rgba(255,255,255,.8)}#np-potm{--gold1:#8C6A2E;--gold2:#F6E3B4;--gold3:#C9A45C;--sat1:#8E0A1E;--sat2:#D3172F;--sat3:#A60C22}#np-potm .npp-card{border-radius:6px;background:transparent;box-shadow:none;overflow:visible;animation:npp-in .35s cubic-bezier(.2, .8, .2, 1) both}@keyframes npp-in{from{opacity:0;translate:0 20px;scale:.97}to{opacity:1;translate:0 0;scale:1}}#np-potm .npp-ph{position:relative;height:480px;overflow:hidden;color:#fff;border-radius:6px 6px 0 0;background:#2A3545;box-shadow:0 40px 90px rgba(0,0,0,.5)}#np-potm .npp-ph .npp-bg{position:absolute;inset:-22px;background:url(' + IM.dusk + ') 70% 58%/cover no-repeat;transform:translate(calc(var(--tx,0)*-12px),calc(var(--ty,0)*-7px))}#np-potm .npp-ph .npp-bg i{position:absolute;inset:0;background:inherit;animation:npp-kb 18s ease-in-out infinite alternate}@keyframes npp-kb{from{transform:scale(1.02)}to{transform:scale(1.08) translateX(-1%)}}#np-potm .npp-ph .npp-sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,28,42,.82) 0%,rgba(20,28,42,.55) 36%,rgba(20,28,42,.08) 60%,rgba(20,28,42,0) 72%),linear-gradient(0deg,rgba(16,22,32,.5),rgba(16,22,32,0) 28%)}#np-potm .npp-fg{position:absolute;inset:0;transform:translate(calc(var(--tx,0)*6px),calc(var(--ty,0)*4px))}#np-potm .npp-ph .npp-imp{position:absolute;right:16px;bottom:12px}#np-potm .npp-lock{position:absolute;left:48px;top:96px;display:flex;align-items:center;gap:22px}#np-potm .npp-lock .npp-s{position:relative;z-index:2;width:112px;height:112px;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45))}#np-potm .npp-lock hr{width:1px;height:84px;border:0;background:rgba(255,255,255,.38)}#np-potm .npp-lock .npp-av{width:80px;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.7)) drop-shadow(0 3px 12px rgba(0,0,0,.5))}#np-potm .npp-ties{position:absolute;left:0;top:0;width:112px;height:112px;z-index:1}#np-potm .npp-tie{position:absolute;left:50%;bottom:50%;width:40px;height:210px;margin-left:-20px;transform-origin:50% 100%; background: linear-gradient(90deg,transparent 4px,#E9C98A 4px,#F7E3B5 5.5px,transparent 5.5px,transparent calc(100% - 5.5px),#F7E3B5 calc(100% - 5.5px),#C9A45C calc(100% - 4px),transparent calc(100% - 4px)), linear-gradient(90deg,var(--sat1) 0%,var(--sat2) 38%,#E8364A 50%,var(--sat2) 62%,var(--sat3) 100%); box-shadow:0 6px 14px rgba(0,0,0,.3)}#np-potm .npp-tie::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.18) 50%,rgba(255,255,255,0) 100%);background-size:100% 300%;animation:npp-satin 3.2s ease-in-out infinite}@keyframes npp-satin{from{background-position:0 100%}to{background-position:0 -100%}}#np-potm .npp-tie.npp-a{transform:rotate(16deg)}#np-potm .npp-tie.npp-b{transform:rotate(-16deg)}#np-potm .npp-tie.npp-b{background: linear-gradient(90deg,transparent 4px,#E9C98A 4px,#F7E3B5 5.5px,transparent 5.5px,transparent calc(100% - 5.5px),#F7E3B5 calc(100% - 5.5px),#C9A45C calc(100% - 4px),transparent calc(100% - 4px)), linear-gradient(90deg,var(--sat3) 0%,var(--sat2) 40%,#C3122A 60%,var(--sat1) 100%)}#np-potm .npp-copy{position:absolute;left:48px;top:228px;width:540px}#np-potm .npp-wm{width:196px}#np-potm .npp-wm i{display:block;aspect-ratio:1400/238;background:url(' + IM.wordmark + ') left/contain no-repeat}#np-potm .npp-wm b{display:block;width:76%;margin-top:6px;aspect-ratio:1400/68;background:url(' + IM.service + ') left/contain no-repeat;opacity:.9}#np-potm .npp-ttl{margin-top:14px;position:relative}#np-potm .npp-ttl .npp-l1{display:block;width:420px;filter:drop-shadow(0 2px 0 rgba(60,40,10,.35)) drop-shadow(0 6px 22px rgba(0,0,0,.45))}#np-potm .npp-ttl .npp-l1 i{display:block;aspect-ratio:900/94;-webkit-mask:url(' + IM.breezy + ') left/100% 100% no-repeat;mask:url(' + IM.breezy + ') left/100% 100% no-repeat; background:linear-gradient(100deg,#8C6A2E 0%,#F6E3B4 14%,#C9A45C 28%,#FFF4D6 40%,#B8893B 54%,#F3D8A0 70%,#A07A36 86%,#F6E3B4 100%);background-size:260% 100%;animation:npp-foil 5s linear infinite}@keyframes npp-foil{from{background-position:0 0}to{background-position:-260% 0}}#np-potm .npp-ttl .npp-l2{display:flex;align-items:flex-end;gap:16px;margin:10px 0 0 64px}#np-potm .npp-arch{position:relative;flex:0 0 auto;width:64px;height:84px;border-radius:32px 32px 3px 3px;overflow:hidden;background:#2A3545;box-shadow:0 0 0 1.5px #E9C98A,0 0 0 5px rgba(233,201,138,.22),0 10px 22px rgba(0,0,0,.45)}#np-potm .npp-arch i{position:absolute;inset:0;background:center/cover no-repeat;opacity:0;animation:npp-su 12s linear infinite}#np-potm .npp-arch i:nth-child(1){background-image:url(' + IM.su1 + ');animation-delay:-.6s}#np-potm .npp-arch i:nth-child(2){background-image:url(' + IM.su2 + ');animation-delay:2.4s}#np-potm .npp-arch i:nth-child(3){background-image:url(' + IM.su3 + ');animation-delay:5.4s}#np-potm .npp-arch i:nth-child(4){background-image:url(' + IM.su4 + ');animation-delay:8.4s}@keyframes npp-su{0%{opacity:0;transform:scale(1.14)}5%{opacity:1}25%{opacity:1}30%{opacity:0;transform:scale(1.02)}100%{opacity:0}}#np-potm .npp-arch::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,rgba(255,236,200,.18),rgba(255,236,200,0) 40%)}#np-potm .npp-ttl .npp-l2 span{display:block;width:290px;margin-bottom:-6px;filter:drop-shadow(0 0 16px rgba(255,214,150,.55)) drop-shadow(0 4px 16px rgba(0,0,0,.4))}#np-potm .npp-ttl .npp-l2>span i{display:block;aspect-ratio:700/163;-webkit-mask:url(' + IM.cosy + ') left/100% 100% no-repeat;mask:url(' + IM.cosy + ') left/100% 100% no-repeat; background:linear-gradient(100deg,#FFFFFF 0%,#EDE6DA 30%,#FFFFFF 50%,#F2E8D8 70%,#FFFFFF 100%);background-size:220% 100%;animation:npp-foil 6s linear infinite reverse}#np-potm .npp-pr{margin-top:14px;display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}#np-potm .npp-pr b{font:400 26px/1 "NPP Instrument Serif",Georgia,serif}#np-potm .npp-pr b .npp-from{font-size:.62em;font-style:italic;margin-right:.25em}#np-potm .npp-pr span{font:700 11.5px/1 "DM Sans","NPP Lato",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.85)}#np-potm .npp-band{display:grid;grid-template-columns:1.3fr 1fr 1.06fr;gap:0;align-items:stretch;background:#fff;border-radius:0 0 6px 6px;box-shadow:0 40px 90px rgba(0,0,0,.35);padding:22px 40px 20px}#np-potm .npp-band{grid-template-columns:1fr 300px!important;grid-template-areas:"rw go" "tj tj";row-gap:14px}#np-potm .npp-band>.npp-rw2{grid-area:rw;padding-right:28px}#np-potm .npp-band>.npp-go{grid-area:go;padding-left:28px;border-left:1px solid var(--line)}#np-potm .npp-band>.npp-tj{grid-area:tj;padding-top:13px;border-top:1px solid var(--line);display:flex;align-items:center;column-gap:22px;row-gap:6px;flex-wrap:wrap}#np-potm .npp-tj .npp-tjh{margin:0}#np-potm .npp-tj .npp-tjh img{width:34px}#np-potm .npp-tj .npp-tjh p{font-size:19px;white-space:nowrap}#np-potm .npp-tj ul{display:flex;column-gap:20px;row-gap:4px;flex-wrap:wrap}#np-potm .npp-tj li{margin:0;white-space:nowrap}#np-potm .npp-tj li.npp-tc{padding-left:0;color:var(--mute);font-size:13px}#np-potm .npp-tj li.npp-tc::before{display:none}#np-potm .npp-eye{font:900 11px/1.2 "DM Sans","NPP Lato",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--mute);margin-bottom:10px}#np-potm .npp-eye b{color:var(--red)}#np-potm .npp-rwc{position:relative;background:#FBF6EC;border:1px solid #EADFC9;border-radius:4px;padding:30px 16px 12px}#np-potm .npp-rwc .npp-opts{display:flex;align-items:center;justify-content:flex-start;gap:22px}#np-potm .npp-rwc .npp-op{display:flex;align-items:center;gap:9px;min-width:0}#np-potm .npp-rwc .npp-op img{width:52px;height:52px;object-fit:contain;flex:0 0 auto}#np-potm .npp-rwc .npp-op b{display:block;font:700 16px/1.2 "DM Sans","NPP Lato",sans-serif;white-space:nowrap}#np-potm .npp-rwc .npp-op small{display:block;font:400 13px/1.3 "DM Sans","NPP Lato",sans-serif;color:var(--mute)}#np-potm .npp-rwc .npp-op em{display:block;font:900 15px/1.3 "DM Sans","NPP Lato",sans-serif;font-style:normal;color:var(--gold);white-space:nowrap}#np-potm .npp-rwc .npp-or{font:italic 400 17px/1 "NPP Instrument Serif",Georgia,serif;color:var(--mute)}#np-potm .npp-rwc .npp-tcl{margin-top:8px;font:400 13px/1.35 "DM Sans","NPP Lato",sans-serif;color:var(--mute)}#np-potm .npp-ribn{position:absolute;top:-10px;right:-9px;height:28px;padding:0 14px 0 20px;display:flex;align-items:center;color:#fff;font:900 10.5px/1 "DM Sans","NPP Lato",sans-serif;letter-spacing:.12em; background: linear-gradient(180deg,transparent 3px,#F2D79C 3px,#F2D79C 4.2px,transparent 4.2px,transparent calc(100% - 4.2px),#F2D79C calc(100% - 4.2px),#F2D79C calc(100% - 3px),transparent calc(100% - 3px)), linear-gradient(180deg,#E8364A,var(--sat2) 45%,var(--sat1)); clip-path:polygon(10px 0,100% 0,100% 100%,10px 100%,0 50%);box-shadow:0 4px 10px rgba(140,10,30,.3)}#np-potm .npp-ribn+.npp-fold{position:absolute;top:18px;right:-9px;width:9px;height:8px;background:#6E0716;clip-path:polygon(0 0,100% 0,0 100%)}#np-potm .npp-tjh{display:flex;align-items:center;gap:11px;margin-bottom:4px}#np-potm .npp-tjh img{width:44px;height:auto;flex:0 0 auto}#np-potm .npp-tjh p{font:400 20px/1.12 "NPP Instrument Serif",Georgia,serif;color:var(--ink)}#np-potm .npp-tjh p em{color:#9A7434}#np-potm .npp-camp ul{list-style:none}#np-potm .npp-camp li{position:relative;padding-left:22px;font:400 14.5px/1.35 "DM Sans","NPP Lato",sans-serif;color:var(--ink);margin-top:7px}#np-potm .npp-camp li::before{content:"";position:absolute;left:2px;top:4px;width:10px;height:6px;border-left:2.2px solid var(--red);border-bottom:2.2px solid var(--red);transform:rotate(-45deg)}#np-potm .npp-camp .npp-until{display:block;margin-top:10px;font:400 13px/1.3 "DM Sans","NPP Lato",sans-serif;color:var(--mute)}#np-potm .npp-go{display:flex;flex-direction:column}#np-potm .npp-cnt{display:flex;align-items:baseline;gap:8px}#np-potm .npp-cnt b{font:900 40px/1 "DM Sans","NPP Lato",sans-serif;letter-spacing:-.01em;color:var(--ink);font-variant-numeric:tabular-nums}#np-potm .npp-cnt span{font:400 14px/1.25 "DM Sans","NPP Lato",sans-serif;color:var(--ink)}#np-potm .npp-bar{position:relative;height:5px;border-radius:3px;background:#E9E3D8;margin:9px 0 6px;overflow:hidden}#np-potm .npp-bar i{position:absolute;left:0;top:0;bottom:0;width:35.5%;background:linear-gradient(90deg,#3D4A5E,#59697F);border-radius:3px}#np-potm .npp-bar+small{font:400 13px/1.3 "DM Sans","NPP Lato",sans-serif;color:var(--mute)}#np-potm .npp-bar+small b{color:#3D4A5E}#np-potm .npp-go .npp-btn{margin-top:auto;padding:0 14px;font-size:15.5px;gap:10px}#np-potm .npp-rw2{display:flex}#np-potm .npp-rwc{flex:1;display:flex;flex-direction:column;justify-content:center}#np-potm .npp-go .npp-note{margin-top:7px}#np-potm .npp-env{position:absolute;inset:0;z-index:6;perspective:1400px;cursor:pointer;border-radius:6px;outline:none}#np-potm .npp-body{position:absolute;inset:0;border-radius:6px;overflow:hidden;background:radial-gradient(120% 90% at 50% 45%,#5A6B83,#43536A 60%,#394759);box-shadow:0 40px 90px rgba(0,0,0,.55)}#np-potm .npp-body .npp-sw{position:absolute;left:50%;bottom:17%;width:180px;aspect-ratio:681/169;margin-left:-90px;background:url(' + IM.swoosh + ') center/contain no-repeat;opacity:.85}#np-potm .npp-body .npp-ew{position:absolute;left:50%;bottom:7%;width:200px;margin-left:-100px;aspect-ratio:1400/238;background:url(' + IM.wordmark + ') center/contain no-repeat}#np-potm .npp-flapw{position:absolute;left:0;right:0;top:0;height:56%;transform-origin:50% 0;filter:drop-shadow(0 5px 8px rgba(0,0,0,.25))}#np-potm .npp-flap{position:absolute;inset:0;clip-path:polygon(0 0,100% 0,50% 100%);background:linear-gradient(180deg,#62738B,#4E5F77);border-radius:6px 6px 0 0}#np-potm .npp-wax{position:absolute;z-index:8;left:var(--wx,50%);top:var(--wy,56%);width:var(--ws);height:var(--ws);margin:calc(var(--ws)/-2) 0 0 calc(var(--ws)/-2);filter:drop-shadow(0 10px 18px rgba(0,0,0,.45));cursor:pointer;animation:npp-strike .45s .25s cubic-bezier(.3, .6, .35, 1.25) both}@keyframes npp-strike{0%{transform:scale(1.8) rotate(-12deg);opacity:0}70%{transform:scale(.95);opacity:1}100%{transform:none;opacity:1}}#np-potm .npp-rings{position:absolute;z-index:7;left:var(--wx,50%);top:var(--wy,56%);width:var(--ws);height:var(--ws);margin:calc(var(--ws)/-2) 0 0 calc(var(--ws)/-2);pointer-events:none}#np-potm .npp-rings i{position:absolute;inset:0;border-radius:50%;border:2.5px solid #F2D79C;box-shadow:0 0 14px rgba(242,215,156,.7);animation:npp-blink 1s cubic-bezier(.2, .6, .4, 1) infinite}#np-potm .npp-rings i:nth-child(2){animation-delay:.5s}@keyframes npp-blink{0%{transform:scale(1);opacity:1}100%{transform:scale(1.55);opacity:0}}#np-potm .npp-halo{position:absolute;z-index:7;left:var(--wx,50%);top:var(--wy,56%);width:calc(var(--ws)*1.5);height:calc(var(--ws)*1.5);margin:calc(var(--ws)*-.75) 0 0 calc(var(--ws)*-.75);border-radius:50%;background:radial-gradient(closest-side,rgba(242,215,156,.45),rgba(242,215,156,0));animation:npp-glow .5s ease-in-out infinite alternate;pointer-events:none}@keyframes npp-glow{from{opacity:.35}to{opacity:1}}#np-potm .npp-hint{position:absolute;z-index:7;left:0;right:0;top:calc(var(--wy,56%) + var(--ws)/2 + 22px);text-align:center;font:900 11.5px/1 "DM Sans","NPP Lato",sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#F2D79C;animation:npp-hint 1s ease-in-out infinite alternate;pointer-events:none}@keyframes npp-hint{from{opacity:.55}to{opacity:1}}#np-potm .npp-card{--ws:150px}#np-potm .npp-card:not(.npp-open) .npp-tie,#np-potm .npp-card:not(.npp-open) .npp-lock .npp-s,#np-potm .npp-card:not(.npp-open) .npp-lock .npp-av,#np-potm .npp-card:not(.npp-open) .npp-lock hr,#np-potm .npp-card:not(.npp-open) .npp-copy>*,#np-potm .npp-card:not(.npp-open) .npp-band{visibility:hidden}#np-potm .npp-card.npp-open .npp-flapw{animation:npp-flap .28s cubic-bezier(.5, 0, .3, 1) both, npp-fade .2s .26s both}#np-potm .npp-card.npp-open .npp-body{animation:npp-away .32s .1s cubic-bezier(.5, 0, .75, 0) both}#np-potm .npp-card.npp-open .npp-rings,#np-potm .npp-card.npp-open .npp-halo,#np-potm .npp-card.npp-open .npp-hint{display:none}#np-potm .npp-card.npp-open .npp-wax{animation:npp-fly .4s .06s cubic-bezier(.6, 0, .2, 1) both, npp-gone 0s .46s both}@keyframes npp-flap{from{transform:rotateX(0)}to{transform:rotateX(178deg)}}@keyframes npp-fade{to{opacity:0}}@keyframes npp-away{to{transform:translateY(50%);opacity:0}}@keyframes npp-fly{from{left:var(--wx,50%);top:var(--wy,56%);width:var(--ws);height:var(--ws);margin:calc(var(--ws)/-2) 0 0 calc(var(--ws)/-2)}to{left:var(--fx);top:var(--fy);width:var(--fs);height:var(--fs);margin:calc(var(--fs)/-2) 0 0 calc(var(--fs)/-2)}}@keyframes npp-gone{to{opacity:0;visibility:hidden}}#np-potm .npp-card.npp-open .npp-lock .npp-s{animation:npp-show 0s .46s both}@keyframes npp-show{from{opacity:0}to{opacity:1}}#np-potm .npp-card.npp-open .npp-tie{clip-path:inset(0 0 0 0);animation:npp-unfurl .35s .38s cubic-bezier(.2, .8, .2, 1) both}@keyframes npp-unfurl{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}#np-potm .npp-card.npp-open .npp-lock .npp-av,#np-potm .npp-card.npp-open .npp-lock hr{animation:npp-rise .5s .5s both}#np-potm .npp-card.npp-open .npp-wm{animation:npp-rise .5s .45s cubic-bezier(.2, .8, .2, 1) both}#np-potm .npp-card.npp-open .npp-ttl .npp-l1{animation:npp-wipe .45s .42s cubic-bezier(.6, 0, .2, 1) both}#np-potm .npp-card.npp-open .npp-arch{animation:npp-pop2 .45s .52s cubic-bezier(.2, .8, .2, 1.3) both}@keyframes npp-pop2{from{opacity:0;transform:scale(.6) translateY(10px)}to{opacity:1;transform:none}}#np-potm .npp-card.npp-open .npp-ttl .npp-l2>span{animation:npp-wipe .45s .62s cubic-bezier(.6, 0, .2, 1) both}#np-potm .npp-card.npp-open .npp-pr{animation:npp-rise .35s .75s both}#np-potm .npp-card.npp-open .npp-band{animation:npp-rise .4s .3s both}@keyframes npp-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}@keyframes npp-wipe{from{clip-path:inset(-20% 100% -20% 0)}to{clip-path:inset(-20% -6% -20% 0)}}#np-potm .npp-flash{position:absolute;inset:0;pointer-events:none;background:linear-gradient(100deg,rgba(255,255,255,0) 40%,rgba(255,246,220,.35) 50%,rgba(255,255,255,0) 60%);background-size:250% 100%;opacity:0}#np-potm .npp-card.npp-open .npp-flash{animation:npp-sweep .8s .5s ease-out both}@keyframes npp-sweep{0%{opacity:1;background-position:120% 0}100%{opacity:0;background-position:-120% 0}}@media (prefers-reduced-motion:reduce){#np-potm .npp-rings i,#np-potm .npp-halo,#np-potm .npp-hint{animation:none}#np-potm .npp-card.npp-open *{animation-duration:.01s!important;animation-delay:0s!important}}@media (min-width:701px) and (max-height:760px){#np-potm .npp-ph{height:314px}#np-potm .npp-lock{top:54px}#np-potm .npp-lock .npp-s,#np-potm .npp-ties{width:84px;height:84px}#np-potm .npp-lock hr{height:60px}#np-potm .npp-lock .npp-av{width:52px}#np-potm .npp-tie{height:130px;width:32px;margin-left:-16px}#np-potm .npp-copy{top:150px}#np-potm .npp-wm{width:150px}#np-potm .npp-ttl{margin-top:10px}#np-potm .npp-ttl .npp-l1{width:320px}#np-potm .npp-ttl .npp-l2{margin:6px 0 0 44px}#np-potm .npp-arch{width:50px;height:64px}#np-potm .npp-ttl .npp-l2 span{width:220px}#np-potm .npp-pr{margin-top:10px}#np-potm .npp-pr b{font-size:21px}#np-potm .npp-band{padding:14px 40px 12px}#np-potm .npp-rwc{padding-top:24px}#np-potm .npp-eye{margin-bottom:6px}#np-potm .npp-camp li{margin-top:4px}#np-potm .npp-camp .npp-until{margin-top:6px}#np-potm .npp-cnt b{font-size:30px}#np-potm .npp-bar{margin:6px 0 4px}#np-potm .npp-btn{height:46px}#np-potm .npp-go .npp-note{margin-top:5px}}@media (min-width:701px) and (max-height:860px) and (min-height:761px){#np-potm .npp-ph{height:420px}#np-potm .npp-lock{top:70px}#np-potm .npp-lock .npp-s,#np-potm .npp-ties{width:100px;height:100px}#np-potm .npp-lock hr{height:76px}#np-potm .npp-lock .npp-av{width:72px}#np-potm .npp-tie{height:180px;width:36px;margin-left:-18px}#np-potm .npp-copy{top:196px}#np-potm .npp-wm{width:170px}#np-potm .npp-ttl{margin-top:10px}#np-potm .npp-ttl .npp-l1{width:380px}#np-potm .npp-ttl .npp-l2{margin-left:54px}#np-potm .npp-arch{width:56px;height:74px}#np-potm .npp-ttl .npp-l2 span{width:260px}#np-potm .npp-pr{margin-top:10px}#np-potm .npp-pr b{font-size:24px}}@media (min-width:701px) and (max-width:1060px){#np-potm .npp-tj li.npp-tc{display:none}}@media (min-width:701px) and (max-height:760px){#np-potm .npp-band{row-gap:10px}#np-potm .npp-band>.npp-tj{padding-top:9px}#np-potm .npp-tj li:nth-child(3),#np-potm .npp-tj li.npp-tc{display:none}#np-potm .npp-tj .npp-tjh img{width:28px}#np-potm .npp-tj .npp-tjh p{font-size:17px}#np-potm .npp-rwc .npp-op img{width:44px;height:44px}#np-potm .npp-cnt b{font-size:30px}#np-potm .npp-go .npp-btn{height:46px}}@media (max-width:700px){#np-potm .npp-card{--ws:118px}#np-potm .npp-ph{height:392px}#np-potm .npp-ph .npp-bg{background-position:76% 55%}#np-potm .npp-ph .npp-sh{background:linear-gradient(180deg,rgba(20,28,42,.35) 0%,rgba(20,28,42,.12) 34%,rgba(20,28,42,.45) 58%,rgba(16,22,32,.9) 100%)}#np-potm .npp-lock{left:20px;top:62px;gap:14px}#np-potm .npp-lock .npp-s,#np-potm .npp-ties{width:84px;height:84px}#np-potm .npp-lock hr{height:60px}#np-potm .npp-lock .npp-av{width:52px}#np-potm .npp-tie{width:30px;margin-left:-15px;height:140px}#np-potm .npp-copy{left:20px;right:20px;top:auto;bottom:18px;width:auto}#np-potm .npp-wm{width:150px}#np-potm .npp-ttl{margin-top:10px}#np-potm .npp-ttl .npp-l1{width:300px}#np-potm .npp-ttl .npp-l2{margin:7px 0 0 30px;gap:10px}#np-potm .npp-arch{width:52px;height:68px}#np-potm .npp-ttl .npp-l2 span{width:210px}#np-potm .npp-pr{margin-top:10px;gap:8px}#np-potm .npp-pr b{font-size:22px}#np-potm .npp-pr span{font-size:11px;letter-spacing:.12em}#np-potm .npp-ph .npp-imp{display:none}#np-potm .npp-band{grid-template-columns:1fr!important;grid-template-areas:"rw" "tj" "go";padding:16px 16px 14px;row-gap:12px}#np-potm .npp-band>.npp-rw2,#np-potm .npp-band>.npp-go{padding:0;border-left:0}#np-potm .npp-band>.npp-tj{padding-top:10px;display:block}#np-potm .npp-tj .npp-tjh{margin-bottom:3px}#np-potm .npp-tj ul{display:block}#np-potm .npp-tj li{white-space:normal}#np-potm .npp-tj li.npp-tc{font-size:13px}#np-potm .npp-rwc{padding:26px 12px 10px}#np-potm .npp-rwc .npp-opts{gap:8px;justify-content:space-between}#np-potm .npp-rwc .npp-op img{width:34px;height:34px}#np-potm .npp-rwc .npp-op{gap:7px}#np-potm .npp-rwc .npp-op b{font-size:14.5px}#np-potm .npp-rwc .npp-op em{font-size:13.5px}#np-potm .npp-ribn{right:-7px;height:26px}#np-potm .npp-ribn+.npp-fold{right:-7px;top:16px;width:7px;height:7px}#np-potm .npp-tjh img{width:34px}#np-potm .npp-tjh p{font-size:18px}#np-potm .npp-camp ul{display:block;font:400 13.5px/1.45 "DM Sans","NPP Lato",sans-serif}#np-potm .npp-camp li{display:inline;margin:0;padding:0;font-size:13.5px}#np-potm .npp-camp li::before{display:none}#np-potm .npp-camp li:not(:last-child)::after{content:" \u00b7 ";color:var(--mute)}#np-potm .npp-camp .npp-until{margin-top:3px;font-size:13px}#np-potm .npp-go{display:grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:center}#np-potm .npp-go .npp-eye{display:none}#np-potm .npp-cnt{grid-column:1}#np-potm .npp-cnt b{font-size:30px}#np-potm .npp-cnt span{font-size:13.5px}#np-potm .npp-cnt span br{display:none}#np-potm .npp-go .npp-barw{grid-column:2}#np-potm .npp-bar{margin:0 0 4px}#np-potm .npp-go .npp-btn{grid-column:1/-1;margin-top:10px;height:52px}#np-potm .npp-go .npp-note{grid-column:1/-1}}@media (min-width:701px) and (max-width:1031px){#np-potm .npp-band{grid-template-columns:1fr!important;grid-template-areas:"rw" "tj" "go";padding:16px 16px 14px;row-gap:12px}#np-potm .npp-band>.npp-rw2,#np-potm .npp-band>.npp-go{padding:0;border-left:0}#np-potm .npp-band>.npp-tj{padding-top:10px;display:block}#np-potm .npp-tj .npp-tjh{margin-bottom:3px}#np-potm .npp-tj ul{display:block}#np-potm .npp-tj li{white-space:normal}#np-potm .npp-tj li.npp-tc{font-size:13px}#np-potm .npp-rwc{padding:26px 12px 10px}#np-potm .npp-rwc .npp-opts{gap:8px;justify-content:space-between}#np-potm .npp-rwc .npp-op img{width:34px;height:34px}#np-potm .npp-rwc .npp-op{gap:7px}#np-potm .npp-rwc .npp-op b{font-size:14.5px}#np-potm .npp-rwc .npp-op em{font-size:13.5px}#np-potm .npp-ribn{right:-7px;height:26px}#np-potm .npp-ribn+.npp-fold{right:-7px;top:16px;width:7px;height:7px}#np-potm .npp-tjh img{width:34px}#np-potm .npp-tjh p{font-size:18px}#np-potm .npp-camp ul{display:block;font:400 13.5px/1.45 "DM Sans","NPP Lato",sans-serif}#np-potm .npp-camp li{display:inline;margin:0;padding:0;font-size:13.5px}#np-potm .npp-camp li::before{display:none}#np-potm .npp-camp li:not(:last-child)::after{content:" \u00b7 ";color:var(--mute)}#np-potm .npp-camp .npp-until{margin-top:3px;font-size:13px}#np-potm .npp-go{display:grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:center}#np-potm .npp-go .npp-eye{display:none}#np-potm .npp-cnt{grid-column:1}#np-potm .npp-cnt b{font-size:30px}#np-potm .npp-cnt span{font-size:13.5px}#np-potm .npp-cnt span br{display:none}#np-potm .npp-go .npp-barw{grid-column:2}#np-potm .npp-bar{margin:0 0 4px}#np-potm .npp-go .npp-btn{grid-column:1/-1;margin-top:10px;height:52px}#np-potm .npp-go .npp-note{grid-column:1/-1}}@media (max-width:700px) and (max-height:760px){#np-potm .npp-ph{height:290px}#np-potm .npp-camp .npp-eye{display:none}#np-potm .npp-lock{top:44px}#np-potm .npp-lock .npp-s,#np-potm .npp-ties{width:70px;height:70px}#np-potm .npp-lock hr{height:50px}#np-potm .npp-lock .npp-av{width:44px}#np-potm .npp-tie{height:110px;width:26px;margin-left:-13px}#np-potm .npp-wm{width:130px}#np-potm .npp-ttl .npp-l1{width:264px}#np-potm .npp-ttl .npp-l2 span{width:180px}#np-potm .npp-ttl .npp-l2{margin-left:26px}#np-potm .npp-arch{width:44px;height:58px}#np-potm .npp-pr b{font-size:20px}#np-potm .npp-rwc .npp-tcl{margin-top:5px}#np-potm .npp-go .npp-btn{height:48px;margin-top:8px}#np-potm .npp-go .npp-note{margin-top:5px}#np-potm .npp-band{row-gap:10px;padding:14px 14px 12px}}@media (max-width:700px) and (max-height:700px){#np-potm .npp-tj ul{display:none}#np-potm .npp-tj .npp-tjh{margin:0}#np-potm .npp-band{row-gap:10px}#np-potm .npp-pr span{display:none}#np-potm .npp-ph{height:290px}#np-potm .npp-lock{top:36px}#np-potm .npp-lock .npp-s,#np-potm .npp-ties{width:66px;height:66px}#np-potm .npp-lock hr{height:46px}#np-potm .npp-lock .npp-av{width:40px}#np-potm .npp-tie{height:96px;width:24px;margin-left:-12px}#np-potm .npp-copy{bottom:12px}#np-potm .npp-wm{width:122px}#np-potm .npp-ttl{margin-top:6px}#np-potm .npp-pr{margin-top:6px}#np-potm .npp-barw small{display:none}#np-potm .npp-rwc{padding:24px 10px 8px}}@media (max-width:700px) and (max-height:660px){#np-potm .npp-ph{height:246px}#np-potm .npp-lock{top:24px}#np-potm .npp-lock .npp-s,#np-potm .npp-ties{width:54px;height:54px}#np-potm .npp-lock hr{height:38px}#np-potm .npp-lock .npp-av{width:34px}#np-potm .npp-tie{height:76px;width:20px;margin-left:-10px}#np-potm .npp-copy{bottom:12px}#np-potm .npp-wm{width:116px}#np-potm .npp-ttl{margin-top:6px}#np-potm .npp-pr{margin-top:6px}#np-potm .npp-rwc{padding:24px 10px 8px}#np-potm .npp-rwc .npp-tcl{font-size:12.5px}#np-potm .npp-camp .npp-until{display:none}#np-potm .npp-barw small{display:none}#np-potm .npp-go .npp-btn{height:46px}}@media (max-width:384px){#np-potm .npp-band{padding-left:12px;padding-right:12px}#np-potm .npp-rwc{padding-left:9px;padding-right:9px}#np-potm .npp-rwc .npp-opts{gap:6px}#np-potm .npp-rwc .npp-op{gap:6px}#np-potm .npp-rwc .npp-op img{width:30px;height:30px}#np-potm .npp-rwc .npp-op b{font-size:14px}#np-potm .npp-rwc .npp-op em{font-size:13px}#np-potm .npp-rwc .npp-op small{font-size:12.5px}}@media (max-width:360px){#np-potm .npp-card{--ws:100px}#np-potm .npp-ttl .npp-l1{width:240px}#np-potm .npp-ttl .npp-l2 span{width:165px}#np-potm .npp-ttl .npp-l2{margin-left:18px}#np-potm .npp-arch{width:40px;height:52px}#np-potm .npp-rwc .npp-op img{display:none}#np-potm .npp-camp .npp-until{display:none}#np-potm .npp-cnt b{font-size:28px}#np-potm .npp-pr span{display:none}}#np-potm .npp-ttl .npp-l2{gap:0}#np-potm .npp-arch{position:absolute;left:440px;bottom:-2px;width:150px;height:200px;border-radius:75px 75px 4px 4px;box-shadow:0 0 0 2px #E9C98A,0 0 0 8px rgba(233,201,138,.16),0 20px 44px rgba(0,0,0,.55)}#np-potm .npp-arch::before{content:"";position:absolute;inset:7px;z-index:2;border:1px solid rgba(246,227,180,.6);border-radius:68px 68px 2px 2px;pointer-events:none}#np-potm .npp-arch::after{z-index:1}#np-potm .npp-ttl .npp-acap{position:absolute;left:440px;right:auto;width:150px;bottom:-24px;text-align:center;white-space:nowrap}#np-potm .npp-card.npp-open .npp-acap{animation:npp-rise .35s .8s both}#np-potm .npp-card:not(.npp-open) .npp-acap{visibility:hidden}@media (min-width:701px) and (max-height:860px) and (min-height:761px){#np-potm .npp-arch{left:400px;width:124px;height:164px;border-radius:62px 62px 4px 4px}#np-potm .npp-arch::before{border-radius:55px 55px 2px 2px}#np-potm .npp-ttl .npp-acap{left:400px;width:124px}}@media (min-width:701px) and (max-height:760px){#np-potm .npp-arch{left:340px;width:100px;height:132px;border-radius:50px 50px 3px 3px}#np-potm .npp-arch::before{inset:5px;border-radius:45px 45px 2px 2px}#np-potm .npp-ttl .npp-acap{display:none}}@media (max-width:700px){#np-potm .npp-arch{left:auto;right:0;width:76px;height:100px;border-radius:38px 38px 3px 3px}#np-potm .npp-arch::before{inset:4px;border-radius:34px 34px 2px 2px}#np-potm .npp-ttl .npp-l1{width:min(258px,calc(100% - 92px))}#np-potm .npp-ttl .npp-acap{display:none}}@media (max-width:700px) and (max-height:760px){#np-potm .npp-arch{width:62px;height:82px;border-radius:31px 31px 3px 3px}#np-potm .npp-arch::before{border-radius:27px 27px 2px 2px}#np-potm .npp-ttl .npp-l1{width:min(236px,calc(100% - 78px))}}@media (max-width:360px){#np-potm .npp-arch{width:54px;height:72px;border-radius:27px 27px 3px 3px}#np-potm .npp-arch::before{border-radius:23px 23px 2px 2px}#np-potm .npp-ttl .npp-l1{width:min(212px,calc(100% - 68px))}}@media (max-width:700px){#np-potm .npp-card{--ws:96px}#np-potm .npp-card:not(.npp-open) .npp-ph,#np-potm .npp-card:not(.npp-open) .npp-band{visibility:hidden}#np-potm .npp-card:not(.npp-open) .npp-env{top:var(--et);bottom:auto;height:var(--eh)}#np-potm .npp-card:not(.npp-open) .npp-x{top:calc(var(--et) + 10px);right:10px}#np-potm .npp-body .npp-sw{width:112px;margin-left:-56px;bottom:15%}#np-potm .npp-body .npp-ew{width:150px;margin-left:-75px;bottom:5%}#np-potm .npp-hint{top:calc(var(--wy,56%) + var(--ws)/2 + 14px)}#np-potm .npp-card.npp-open .npp-ph{animation:npp-pin .28s .05s both}}@keyframes npp-pin{from{opacity:0}to{opacity:1}}#np-potm .npp-rwc{padding:34px 22px 16px}#np-potm .npp-rwc .npp-opts{gap:34px}#np-potm .npp-rwc .npp-op{gap:14px}#np-potm .npp-rwc .npp-op img{width:72px;height:72px}#np-potm .npp-rwc .npp-op b{font-size:19px}#np-potm .npp-rwc .npp-op small{font-size:14.5px}#np-potm .npp-rwc .npp-op em{font-size:17.5px}#np-potm .npp-rwc .npp-or{font-size:24px}#np-potm .npp-rwc .npp-tcl{font-size:14px;margin-top:12px}#np-potm .npp-ribn{height:32px;font-size:12px;padding:0 16px 0 22px;top:-11px}#np-potm .npp-ribn+.npp-fold{top:21px}#np-potm .npp-tj .npp-tjh img{width:58px}#np-potm .npp-tj .npp-tjh p{font-size:21px}@media (min-width:701px) and (max-height:760px){#np-potm .npp-rwc{padding:28px 18px 10px}#np-potm .npp-rwc .npp-op img{width:56px;height:56px}#np-potm .npp-rwc .npp-op b{font-size:17px}#np-potm .npp-rwc .npp-op em{font-size:16px}#np-potm .npp-rwc .npp-tcl{margin-top:8px;font-size:13px}#np-potm .npp-tj .npp-tjh img{width:42px}#np-potm .npp-tj .npp-tjh p{font-size:18px}}@media (max-width:700px){#np-potm .npp-ph{height:362px}#np-potm .npp-lock{top:52px}#np-potm .npp-rwc{padding:32px 10px 12px}#np-potm .npp-rwc .npp-opts{justify-content:space-around;align-items:flex-start;gap:6px}#np-potm .npp-rwc .npp-op{flex-direction:column;align-items:center;text-align:center;gap:6px;flex:1}#np-potm .npp-rwc .npp-op img{display:block;width:60px;height:60px}#np-potm .npp-rwc .npp-op b{font-size:17px}#np-potm .npp-rwc .npp-op small{font-size:13.5px}#np-potm .npp-rwc .npp-op em{font-size:16px}#np-potm .npp-rwc .npp-or{align-self:center;font-size:20px}#np-potm .npp-rwc .npp-tcl{text-align:center;font-size:13.5px;margin-top:10px}#np-potm .npp-tj .npp-tjh img{width:48px}#np-potm .npp-tj .npp-tjh p{font-size:19px}}@media (min-width:701px) and (max-width:1031px){#np-potm .npp-rwc{padding:32px 10px 12px}#np-potm .npp-rwc .npp-opts{justify-content:space-around;align-items:flex-start;gap:6px}#np-potm .npp-rwc .npp-op{flex-direction:column;align-items:center;text-align:center;gap:6px;flex:1}#np-potm .npp-rwc .npp-op img{display:block;width:60px;height:60px}#np-potm .npp-rwc .npp-op b{font-size:17px}#np-potm .npp-rwc .npp-op small{font-size:13.5px}#np-potm .npp-rwc .npp-op em{font-size:16px}#np-potm .npp-rwc .npp-or{align-self:center;font-size:20px}#np-potm .npp-rwc .npp-tcl{text-align:center;font-size:13.5px;margin-top:10px}#np-potm .npp-tj .npp-tjh img{width:48px}#np-potm .npp-tj .npp-tjh p{font-size:19px}}@media (max-width:700px) and (max-height:760px){#np-potm .npp-ph{height:272px}#np-potm .npp-lock{top:30px}#np-potm .npp-rwc{padding:28px 8px 8px}#np-potm .npp-rwc .npp-op img{width:44px;height:44px}#np-potm .npp-rwc .npp-op b{font-size:15.5px}#np-potm .npp-rwc .npp-op small{font-size:12.5px}#np-potm .npp-rwc .npp-op em{font-size:14.5px}#np-potm .npp-rwc .npp-tcl{font-size:12.5px;margin-top:6px}#np-potm .npp-tj .npp-tjh img{width:38px}#np-potm .npp-tj .npp-tjh p{font-size:17px}}@media (max-width:700px) and (max-height:660px){#np-potm .npp-ph{height:236px}#np-potm .npp-lock{top:22px}#np-potm .npp-rwc .npp-op img{width:38px;height:38px}#np-potm .npp-rwc .npp-op small{display:none}}#np-potm .npp-band>.npp-tj{display:grid;grid-template-columns:auto 1fr;column-gap:16px;row-gap:3px;align-items:center}#np-potm .npp-tj .npp-tjh{display:contents}#np-potm .npp-tj .npp-tjh img{grid-row:1/3;grid-column:1}#np-potm .npp-tj .npp-tjh p{grid-column:2;grid-row:1;align-self:end}#np-potm .npp-tj ul{grid-column:2;grid-row:2;align-self:start}@media (min-width:701px) and (max-height:760px){#np-potm .npp-ph{height:294px}}@media (max-width:700px){#np-potm .npp-ph{height:330px}#np-potm .npp-lock{top:44px}#np-potm .npp-rwc{padding-top:30px}#np-potm .npp-rwc .npp-op img{width:52px;height:52px}#np-potm .npp-rwc .npp-tcl{margin-top:8px}#np-potm .npp-band{row-gap:10px}#np-potm .npp-go .npp-btn{margin-top:8px}#np-potm .npp-tj ul{font-size:13px}#np-potm .npp-tj li{font-size:13px}}@media (min-width:701px) and (max-width:1031px){#np-potm .npp-rwc{padding-top:30px}#np-potm .npp-rwc .npp-op img{width:52px;height:52px}#np-potm .npp-rwc .npp-tcl{margin-top:8px}#np-potm .npp-band{row-gap:10px}#np-potm .npp-go .npp-btn{margin-top:8px}#np-potm .npp-tj ul{font-size:13px}#np-potm .npp-tj li{font-size:13px}}@media (max-width:700px) and (max-height:760px){#np-potm .npp-ph{height:240px}#np-potm .npp-lock{top:24px}#np-potm .npp-rwc .npp-op img{width:40px;height:40px}#np-potm .npp-rwc .npp-op small{display:none}#np-potm .npp-rwc .npp-op{gap:4px}#np-potm .npp-tj ul{display:none}#np-potm .npp-tj .npp-tjh img{grid-row:1/2}}@media (max-width:700px) and (max-height:660px){#np-potm .npp-ph{height:210px}#np-potm .npp-lock{top:14px}#np-potm .npp-band{row-gap:8px}#np-potm .npp-rwc .npp-op img{width:34px;height:34px}}@media (max-width:360px){#np-potm .npp-card{--ws:84px}#np-potm .npp-body .npp-sw{width:96px;margin-left:-48px;bottom:13%}#np-potm .npp-body .npp-ew{width:130px;margin-left:-65px;bottom:4%}}#np-potm .npp-lock .npp-av.npp-tc{width:134px}@media (min-width:701px) and (max-height:860px){#np-potm .npp-lock .npp-av.npp-tc{width:118px}}@media (max-width:700px){#np-potm .npp-lock .npp-av.npp-tc{width:96px}}@media (max-width:700px) and (max-height:760px){#np-potm .npp-lock .npp-av.npp-tc{width:70px}}@media (max-width:700px) and (max-height:660px){#np-potm .npp-lock .npp-av.npp-tc{width:60px}}',
    // v13 on top of the mock-up: short laptops (701 px+ wide, up to 760 px tall) 324 px of photo (294 cut the price line off);
    // "T&C apply" (and the 3rd point) of the T Journey strip stay wherever its points show (the mock-up hid them on short laptops
    // and from 701 to 1060 px wide, where they fit); phones keep the "Artist's impression" label (bottom right, under the price line)
    '@media (min-width:701px) and (max-height:760px){#np-potm .npp-ph{height:324px}}',
    '@media (min-width:1032px){#np-potm .npp-tj li.npp-tc,#np-potm .npp-tj li:nth-child(3){display:block}}',
    '@media (min-width:701px) and (max-width:1031px){#np-potm .npp-tj li.npp-tc,#np-potm .npp-tj li:nth-child(3){display:inline}}',
    '@media (max-width:700px){#np-potm .npp-ph>.npp-imp{display:block;right:12px;bottom:5px}}',
    '#np-potm .npp-pr b .npp-from{font-size:max(.62em,14px)}',   // "from" before the price: 14 px at least (13.6 on phones in the mock-up)
    // reading text at least 14 px (the mock-up had 12.5-13.5 px on phones / short screens); tags (ribbon, labels, T Journey's T&C) stay smaller
    '#np-potm .npp-note,#np-potm .npp-cnt span,#np-potm .npp-rwc .npp-tcl{font-size:14px}',
    '@media (max-width:1031px){#np-potm .npp-rwc .npp-op small,#np-potm .npp-tj li:not(.npp-tc){font-size:14px}}',
    // 360 px and narrower: "Bernilai RM 9,499" twice does not fit side by side (BM at 320 px pushed the band past the card): it may wrap
    '@media (max-width:360px){#np-potm .npp-rwc .npp-op em,#np-potm .npp-rwc .npp-op b{white-space:normal}}',
    // phones: "cosy inside" stops short of the arch (the mock-up's 210 px ran 5 px under it on a 375 x 812 iPhone)
    '@media (max-width:700px){#np-potm .npp-ttl .npp-l2>span{max-width:calc(100% - 82px)}}',
    '@media (max-width:700px) and (max-height:760px){#np-potm .npp-ttl .npp-l2>span{max-width:calc(100% - 68px)}}',
    '@media (max-width:360px){#np-potm .npp-ttl .npp-l2>span{max-width:calc(100% - 60px)}}',
    // reduced motion: everything lands at once and stays still (the mock-up's rule shortened the looping animations to
    // 0.01 s, which would flicker): one short run only, the first show-unit photo in the arch, no entrance
    '@media (prefers-reduced-motion:reduce){#np-potm *,#np-potm .npp-card{animation-iteration-count:1!important}#np-potm .npp-arch i:nth-child(1){opacity:1}#np-potm .npp-card{animation:none}}',
    /* reopen tag */
    '.npp-pill{position:fixed;left:16px;bottom:16px;z-index:9990;display:flex;align-items:center;gap:11px;margin:0;padding:7px 18px 7px 7px;border:1.5px solid transparent;border-radius:999px;cursor:pointer;white-space:nowrap;isolation:isolate;color:#fff;font:400 14px/1 "DM Sans","NPP Lato",Lato,sans-serif;text-align:left;letter-spacing:normal;text-transform:none;background:linear-gradient(180deg,#1A2440,#0B1020) padding-box,linear-gradient(135deg,#F7E3B5,#B98B3E 45%,#F2D79C 70%,#9C7330) border-box;box-shadow:0 10px 26px rgba(11,16,32,.32),0 2px 6px rgba(11,16,32,.2),inset 0 1px 0 rgba(255,255,255,.08);opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s}',
    '.npp-pill.npp-in{opacity:1;transform:none}',
    '.npp-pill.npp-tuck{opacity:0;pointer-events:none}',
    '@media (hover:hover){.npp-pill.npp-in:hover{transform:translateY(-2px)}}.npp-pill svg{flex:0 0 auto;display:block}.npp-ptx{display:flex;flex-direction:column;align-items:flex-start;gap:4px;line-height:1}.npp-pk{font:700 14px/1 "DM Sans","NPP Lato",Lato,sans-serif;letter-spacing:.01em;color:rgba(255,255,255,.86)}.npp-pn{font:italic 400 22px/1 "NPP Instrument Serif",serif;letter-spacing:normal;background:linear-gradient(100deg,#F7E3B5 0%,#D9B26A 30%,#FFF3D6 50%,#D9B26A 70%,#F2D79C 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:npp-pfoil 5s linear infinite}.npp-pgo{font:400 24px/1 "DM Sans","NPP Lato",Lato,sans-serif;margin:-2px 0 0 4px;color:#E9C98A}.npp-pill::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.16) 50%,transparent 65%);background-size:250% 100%;animation:npp-psweep 6s ease-in-out infinite;pointer-events:none;z-index:-1}@keyframes npp-pfoil{to{background-position:-220% 0}}@keyframes npp-psweep{0%,70%{background-position:150% 0}100%{background-position:-100% 0}}@media (prefers-reduced-motion:reduce){.npp-pn,.npp-pill::after{animation:none}}html:not(#np_):not([np-x]):not(np-x) .npp-pill .npp-pk{font-size:14px!important}html:not(#np_):not([np-x]):not(np-x) .npp-pill .npp-pn{font-size:22px!important}html:not(#np_):not([np-x]):not(np-x) .npp-pill .npp-pgo{font-size:24px!important}',
    /* v13-5: the sealed envelope's logo lockup sits lower where the hint touched it (short laptop windows; phones 361-700 px) */
    '@media (min-width:701px) and (max-height:760px){#np-potm .npp-body .npp-sw{bottom:13.5%}#np-potm .npp-body .npp-ew{bottom:5.5%}}@media (min-width:361px) and (max-width:700px){#np-potm .npp-body .npp-sw{bottom:13%}#np-potm .npp-body .npp-ew{bottom:4.2%}}',
    /* v13-6, phones: T Journey at the bottom; "from", the location line, the reward's second lines and the T Journey points show (points: 600 px
       tall and up); the photo is one line taller where the location line used to be hidden; "Artist's impression" sits beside the price */
    '@media (max-width:700px){#np-potm .npp-band{grid-template-areas:"rw" "go" "tj"!important}#np-potm .npp-pr b .npp-from{display:inline!important}#np-potm .npp-pr>span{display:block!important;flex-basis:100%}#np-potm .npp-ph>.npp-imp{bottom:38px!important}#np-potm .npp-rwc .npp-op small{display:block!important}#np-potm .npp-tj ul{display:block!important}}@media (max-width:700px) and (max-height:700px){#np-potm .npp-ph{height:258px!important}#np-potm .npp-ph>.npp-imp{bottom:31px!important}}@media (max-width:700px) and (max-height:660px){#np-potm .npp-ph{height:228px!important}}@media (max-width:700px) and (max-height:599px){#np-potm .npp-tj ul{display:none!important}}#np-potm .npp-card{transition-property:opacity,transform,box-shadow,filter}\n' +
    /* v13-15: while the card is measured (fitCard); the card's own opening transition is left alone */
    '#np-potm .npp-card.npp-fit *,#np-potm .npp-card.npp-fit *::before,#np-potm .npp-card.npp-fit *::after{transition:none!important}',
    /* v13-7 (popup v9, owner 30 Nov), laptops + iPads: the arch stays put; the tagline in the top-right sky; the name bigger; phones unchanged */
    '@media (min-width:701px){#np-potm .npp-copy,#np-potm .npp-ttl{position:static}#np-potm .npp-wm{position:absolute;left:48px;top:268px;width:356px}#np-potm .npp-wm b{margin-top:9px}#np-potm .npp-ttl .npp-l1{position:absolute;left:356px;top:40px;width:360px}#np-potm .npp-ttl .npp-l2{display:block;margin:0}#np-potm .npp-ttl .npp-l2>span{position:absolute;left:536px;top:90px;width:244px;margin:0}#np-potm .npp-ttl .npp-arch{left:488px;top:205px;bottom:auto}#np-potm .npp-ttl .npp-acap{left:488px;top:417px;bottom:auto}#np-potm .npp-pr{position:absolute;left:48px;top:418px;margin:0;width:430px}#np-potm .npp-ttl .npp-l1,#np-potm .npp-ttl .npp-l2>span{filter:drop-shadow(0 2px 0 rgba(60,40,10,.3)) drop-shadow(0 4px 18px rgba(10,16,28,.55))}#np-potm .npp-card.npp-open .npp-ttl .npp-l1,#np-potm .npp-card.npp-open .npp-ttl .npp-l2>span{animation-name:npp-wipe9!important}}@media (min-width:701px) and (max-height:860px) and (min-height:761px){#np-potm .npp-wm{top:232px;width:320px}#np-potm .npp-ttl .npp-l1{left:416px;top:34px;width:320px}#np-potm .npp-ttl .npp-l2>span{left:576px;top:78px;width:212px}#np-potm .npp-ttl .npp-arch{left:448px;top:189px}#np-potm .npp-ttl .npp-acap{left:448px;top:364px}#np-potm .npp-pr{top:361px}}@media (min-width:701px) and (max-height:760px){#np-potm .npp-wm{top:154px;width:250px}#np-potm .npp-ttl .npp-l1{left:470px;top:24px;width:270px}#np-potm .npp-ttl .npp-l2>span{left:605px;top:58px;width:180px}#np-potm .npp-ttl .npp-arch{left:388px;top:151px}#np-potm .npp-pr{top:230px;width:310px;row-gap:6px}}@media (min-width:701px) and (max-width:999px) and (min-height:761px){#np-potm .npp-ttl .npp-l1{left:252px;top:36px;width:232px}#np-potm .npp-ttl .npp-l2>span{left:368px;top:68px;width:158px}}@keyframes npp-wipe9{from{clip-path:inset(-120% 100% -120% -12%)}to{clip-path:inset(-120% -12% -120% -12%)}}',
    /* v13-8 (popup v10, owner 1 Dec): the less-AI envelope */
    '#np-potm .npp-body{background:linear-gradient(158deg,#647590 0%,#53647C 38%,#46566C 70%,#3A475A 100%);box-shadow:0 40px 90px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,255,255,.07),inset 0 -40px 80px rgba(0,0,0,.16)}#np-potm .npp-body::before,#np-potm .npp-flap::after{content:"";position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22240%22%20height%3D%22240%22%3E%3Cfilter%20id%3D%22f%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%22.85%22%20numOctaves%3D%223%22%20stitchTiles%3D%22stitch%22/%3E%3CfeColorMatrix%20values%3D%220%200%200%200%20.5%20%200%200%200%200%20.5%20%200%200%200%200%20.5%20%200%200%200%20.55%200%22/%3E%3C/filter%3E%3Crect%20width%3D%22240%22%20height%3D%22240%22%20filter%3D%22url%28%23f%29%22/%3E%3C/svg%3E");mix-blend-mode:overlay;opacity:.55;pointer-events:none}#np-potm .npp-body::after{content:"";position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22512%22%20height%3D%22512%22%3E%3Cfilter%20id%3D%22f%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%22.012%22%20numOctaves%3D%224%22%20seed%3D%223%22%20stitchTiles%3D%22stitch%22/%3E%3CfeColorMatrix%20values%3D%220%200%200%200%201%20%200%200%200%200%201%20%200%200%200%200%201%20%200%200%200%20.9%20-.35%22/%3E%3C/filter%3E%3Crect%20width%3D%22512%22%20height%3D%22512%22%20filter%3D%22url%28%23f%29%22/%3E%3C/svg%3E");mix-blend-mode:soft-light;opacity:.35;pointer-events:none;background-size:100% 100%}#np-potm .npp-flap{background:linear-gradient(172deg,#6E7F98 0%,#5C6D86 55%,#536479 100%)}#np-potm .npp-flapw{filter:drop-shadow(2px 4px 3px rgba(10,16,28,.32)) drop-shadow(0 10px 16px rgba(10,16,28,.14))}#np-potm .npp-flapw::before{content:"";position:absolute;inset:0;clip-path:polygon(0 0,100% 0,50% 100%);background:rgba(236,226,206,.32);transform:translateY(1.4px)}#np-potm .npp-wax::before{content:"";position:absolute;inset:-26%;z-index:-1;background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20200%20200%22%3E%3Cdefs%3E%0A%3CradialGradient%20id%3D%22w%22%20cx%3D%22.38%22%20cy%3D%22.32%22%20r%3D%22.75%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23E0384C%22/%3E%3Cstop%20offset%3D%22.45%22%20stop-color%3D%22%23B5132A%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236E0716%22/%3E%3C/radialGradient%3E%0A%3CradialGradient%20id%3D%22p%22%20cx%3D%22.5%22%20cy%3D%22.5%22%20r%3D%22.5%22%3E%3Cstop%20offset%3D%22.78%22%20stop-color%3D%22%23000%22%20stop-opacity%3D%220%22/%3E%3Cstop%20offset%3D%22.9%22%20stop-color%3D%22%233a0008%22%20stop-opacity%3D%22.45%22/%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23000%22%20stop-opacity%3D%220%22/%3E%3C/radialGradient%3E%0A%3Cfilter%20id%3D%22n%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%221.6%22%20numOctaves%3D%222%22%20seed%3D%227%22/%3E%3CfeColorMatrix%20values%3D%220%200%200%200%201%20%200%200%200%200%20.85%20%200%200%200%200%20.85%20%200%200%200%20.09%200%22/%3E%3CfeComposite%20in2%3D%22SourceGraphic%22%20operator%3D%22in%22/%3E%3C/filter%3E%3C/defs%3E%0A%3Cpath%20d%3D%22M189.6%2C100.0%20L188.6%2C107.7%20L187.8%2C115.5%20L186.0%2C123.0%20L182.1%2C129.9%20L177.3%2C136.0%20L173.5%2C142.4%20L170.5%2C149.4%20L166.1%2C155.5%20L159.1%2C159.1%20L151.3%2C161.2%20L146.6%2C166.6%20L143.4%2C175.2%20L138.7%2C183.0%20L131.5%2C186.5%20L123.6%2C188.3%20L115.7%2C189.2%20L107.9%2C189.7%20L100.0%2C189.3%20L92.4%2C186.5%20L85.5%2C182.2%20L78.8%2C179.0%20L71.6%2C178.2%20L63.8%2C177.6%20L57.1%2C174.3%20L52.3%2C168.2%20L48.0%2C162.0%20L42.1%2C157.9%20L34.1%2C155.3%20L26.2%2C151.7%20L20.7%2C145.8%20L17.4%2C138.5%20L15.0%2C130.9%20L13.4%2C123.2%20L14.1%2C115.1%20L17.3%2C107.2%20L20.3%2C100.0%20L20.3%2C93.0%20L17.9%2C85.5%20L16.5%2C77.6%20L18.7%2C70.4%20L23.5%2C64.3%20L27.5%2C58.1%20L27.9%2C49.5%20L28.7%2C40.2%20L33.9%2C33.9%20L41.9%2C30.8%20L48.5%2C26.5%20L55.3%2C22.6%20L62.9%2C20.4%20L71.3%2C21.1%20L79.4%2C23.3%20L86.5%2C23.4%20L93.0%2C19.7%20L100.0%2C14.5%20L107.7%2C12.0%20L115.3%2C13.4%20L122.4%2C16.3%20L129.8%2C18.3%20L137.5%2C19.6%20L144.8%2C22.4%20L150.9%2C27.3%20L156.4%2C32.8%20L162.0%2C38.0%20L167.2%2C43.6%20L170.0%2C51.0%20L170.2%2C59.5%20L170.5%2C67.1%20L174.0%2C73.1%20L180.7%2C78.4%20L187.0%2C84.7%20L189.9%2C92.1Z%22%20fill%3D%22url%28%23w%29%22/%3E%3Cpath%20d%3D%22M189.6%2C100.0%20L188.6%2C107.7%20L187.8%2C115.5%20L186.0%2C123.0%20L182.1%2C129.9%20L177.3%2C136.0%20L173.5%2C142.4%20L170.5%2C149.4%20L166.1%2C155.5%20L159.1%2C159.1%20L151.3%2C161.2%20L146.6%2C166.6%20L143.4%2C175.2%20L138.7%2C183.0%20L131.5%2C186.5%20L123.6%2C188.3%20L115.7%2C189.2%20L107.9%2C189.7%20L100.0%2C189.3%20L92.4%2C186.5%20L85.5%2C182.2%20L78.8%2C179.0%20L71.6%2C178.2%20L63.8%2C177.6%20L57.1%2C174.3%20L52.3%2C168.2%20L48.0%2C162.0%20L42.1%2C157.9%20L34.1%2C155.3%20L26.2%2C151.7%20L20.7%2C145.8%20L17.4%2C138.5%20L15.0%2C130.9%20L13.4%2C123.2%20L14.1%2C115.1%20L17.3%2C107.2%20L20.3%2C100.0%20L20.3%2C93.0%20L17.9%2C85.5%20L16.5%2C77.6%20L18.7%2C70.4%20L23.5%2C64.3%20L27.5%2C58.1%20L27.9%2C49.5%20L28.7%2C40.2%20L33.9%2C33.9%20L41.9%2C30.8%20L48.5%2C26.5%20L55.3%2C22.6%20L62.9%2C20.4%20L71.3%2C21.1%20L79.4%2C23.3%20L86.5%2C23.4%20L93.0%2C19.7%20L100.0%2C14.5%20L107.7%2C12.0%20L115.3%2C13.4%20L122.4%2C16.3%20L129.8%2C18.3%20L137.5%2C19.6%20L144.8%2C22.4%20L150.9%2C27.3%20L156.4%2C32.8%20L162.0%2C38.0%20L167.2%2C43.6%20L170.0%2C51.0%20L170.2%2C59.5%20L170.5%2C67.1%20L174.0%2C73.1%20L180.7%2C78.4%20L187.0%2C84.7%20L189.9%2C92.1Z%22%20fill%3D%22%23fff%22%20filter%3D%22url%28%23n%29%22/%3E%0A%3Ccircle%20cx%3D%22100%22%20cy%3D%22100%22%20r%3D%2274%22%20fill%3D%22url%28%23p%29%22/%3E%0A%3Cpath%20d%3D%22M44%2070%20A64%2064%200%200%201%2092%2034%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-opacity%3D%22.28%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22/%3E%0A%3Cpath%20d%3D%22M150%20150%20A64%2064%200%200%201%20120%20166%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-opacity%3D%22.12%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22/%3E%3C/svg%3E") center/contain no-repeat;transform:rotate(-8deg)}#np-potm .npp-wax{filter:drop-shadow(1px 3px 2px rgba(40,0,6,.45)) drop-shadow(0 12px 18px rgba(10,16,28,.35))}#np-potm .npp-halo{display:none}#np-potm .npp-rings{width:calc(var(--ws)*1.5);height:calc(var(--ws)*1.5);margin:calc(var(--ws)*-.75) 0 0 calc(var(--ws)*-.75)}@keyframes npp-blink10{0%{transform:scale(1);opacity:.95}100%{transform:scale(1.22);opacity:0}}#np-potm .npp-rings i{animation-name:npp-blink10}#np-potm .npp-rings i{border:1.5px solid rgba(242,215,156,.95);box-shadow:none}#np-potm .npp-hint{top:calc(var(--wy,56%) + var(--ws)*.84 + 12px);font:italic 400 19px/1 "NPP Instrument Serif",Georgia,serif;letter-spacing:.01em;text-transform:none;color:#F3E6C8}#np-potm .npp-body .npp-sw{opacity:.62;filter:drop-shadow(0 1px 0 rgba(255,255,255,.14)) drop-shadow(0 -1px 0 rgba(0,0,0,.32))}#np-potm .npp-body .npp-ew{filter:drop-shadow(0 1px 0 rgba(255,255,255,.12)) drop-shadow(0 -1px 0 rgba(0,0,0,.38)) sepia(.12)}@media (min-width:701px){#np-potm .npp-body .npp-sw{bottom:12.5%}#np-potm .npp-body .npp-ew{bottom:4.5%}}@media (max-width:700px){#np-potm .npp-wax::before{inset:-18%}#np-potm .npp-rings{width:calc(var(--ws)*1.36);height:calc(var(--ws)*1.36);margin:calc(var(--ws)*-.68) 0 0 calc(var(--ws)*-.68)}#np-potm .npp-hint{top:calc(var(--wy,56%) + var(--ws)*.7 + 8px);font-size:16px}#np-potm .npp-body .npp-sw{bottom:12.5%}#np-potm .npp-body .npp-ew{bottom:3.6%}}@media (max-width:700px){#np-potm .npp-flapw{height:49%}}@media (min-width:701px) and (max-height:760px){#np-potm .npp-flapw{height:50%}#np-potm .npp-wax::before{inset:-18%}#np-potm .npp-rings{width:calc(var(--ws)*1.36);height:calc(var(--ws)*1.36);margin:calc(var(--ws)*-.68) 0 0 calc(var(--ws)*-.68)}#np-potm .npp-hint{top:calc(var(--wy,56%) + var(--ws)*.7 + 8px)}}@media (prefers-reduced-motion:reduce){#np-potm .npp-rings i{animation:none}}#np-potm .npp-hint.npp-hzh{font:400 17px/1 "Noto Serif SC","Songti SC",serif;letter-spacing:.06em}@media (max-width:700px){#np-potm .npp-hint.npp-hzh{font-size:15px}}',
    /* v13-9 (owner 1 Dec): no blinking: rings hidden, the hint steady */
    '#np-potm .npp-rings,#np-potm .npp-halo{display:none}#np-potm .npp-hint{animation:none;opacity:1}',
    /* v13-11 (owner 1 Dec): "Tap the seal to open" + "From RM429,000" in DM Sans; upright, no spaced capitals */
    '#np-potm .npp-hint,#np-potm .npp-hint.npp-hzh{font-family:"DM Sans","PingFang SC","Hiragino Sans GB","Noto Sans SC",system-ui,sans-serif!important;font-style:normal!important;font-weight:600!important;font-size:15px!important;letter-spacing:.01em!important;line-height:1.2!important}@media (max-width:700px){#np-potm .npp-hint,#np-potm .npp-hint.npp-hzh{font-size:14px!important}}#np-potm .npp-pr b{font-family:"DM Sans","PingFang SC","Hiragino Sans GB","Noto Sans SC",system-ui,sans-serif!important;font-style:normal!important;font-weight:800!important;letter-spacing:-.01em!important}#np-potm .npp-pr b .npp-from{font-family:"DM Sans","PingFang SC","Hiragino Sans GB","Noto Sans SC",system-ui,sans-serif!important;font-style:normal!important;text-transform:capitalize!important;letter-spacing:0!important;font-weight:500!important;font-size:max(.6em,14px)!important;margin-right:.3em!important}',
    /* v13-14 (owner 6 Dec: "own it, T-Journey runs it, its bugged"): the T Journey line in the site's own DM Sans, like the hint and
       the price since v13-11. Instrument Serif is a tall, narrow display face: on phones "T Journey runs it." read as squashed.
       DM Sans is ~35% wider, so the line is drawn at 85% of each screen's old size (an inner span; the old sizes stay).
       "Own it." stays gold, upright (no fake slanted letters). */
    '#np-potm .npp-tjh p{font-family:"DM Sans","PingFang SC","Hiragino Sans GB","Noto Sans SC",system-ui,sans-serif!important;font-weight:700!important;letter-spacing:-.01em!important}#np-potm .npp-tjh p .npp-tjt{font-size:.85em}#np-potm .npp-tjh p em{font-style:normal!important;font-weight:700!important;color:#9A7434}',
    /* v13-15 (redesign step 1, 14 Dec): two font families (DM Sans; DM Serif Display for the count and the tag's project name),
       no italics, the red ribbon becomes a quiet tag, the count is exact. The medal keeps its own lettering. */
    '@font-face{font-family:"NPP DM Serif";font-display:swap;src:url(' + IM.dms + ') format("woff2");font-weight:1 1000;font-style:normal}',
    '#np-potm .npp-ribn{top:-13px!important;right:14px!important;height:auto!important;padding:6px 10px!important;background:#FFFFFF!important;border:1px solid #E3D3B3;border-radius:6px;color:#8A6A2B!important;clip-path:none!important;box-shadow:none!important;font:700 12px/1 "DM Sans","PingFang SC","Hiragino Sans GB","Noto Sans SC",system-ui,sans-serif!important;letter-spacing:0!important;text-transform:none!important;white-space:nowrap}',
    '#np-potm .npp-rwc .npp-or{font-family:"DM Sans","PingFang SC","Hiragino Sans GB","Noto Sans SC",system-ui,sans-serif!important;font-style:normal!important}#np-potm .npp-rwc .npp-or>span{font-size:.8em}',
    '#np-potm .npp-cnt b{font-family:"NPP DM Serif","DM Serif Display",Georgia,"Songti SC","Noto Serif CJK SC",serif!important;font-weight:400!important;letter-spacing:0!important;font-size:44px!important}',
    '@media (min-width:701px) and (max-height:760px){#np-potm .npp-cnt b{font-size:34px!important}}@media (max-width:1031px){#np-potm .npp-cnt b{font-size:34px!important}}@media (max-width:360px){#np-potm .npp-cnt b{font-size:32px!important}}',
    '#np-potm .npp-rwc .npp-tcl a.npp-tca{color:inherit;text-decoration:underline;text-underline-offset:2px}',
    /* laptops (options side by side): DM Sans is wider than Lato, and in BM the row already ran 15 px past the card. Smaller gaps that
       spread when there is room, pictures 64 px tall, "Worth" line 14 px */
    '@media (min-width:1032px) and (min-height:761px){#np-potm .npp-rwc .npp-opts{gap:10px!important;justify-content:space-between!important}#np-potm .npp-rwc .npp-op{flex:0 0 auto!important;gap:12px!important}#np-potm .npp-rwc .npp-op img{width:64px!important;height:64px!important}#np-potm .npp-rwc .npp-op img[src*="reward-iphone"]{width:auto!important}#np-potm .npp-rwc .npp-op em{font-size:14px!important}}',
    '.npp-pn{font-family:"NPP DM Serif","DM Serif Display",Georgia,"Songti SC","Noto Serif CJK SC",serif!important;font-style:normal!important;font-size:20px!important}',
    /* v13-12 (owner 1 Dec): the iPhone Duo photo as tall as the Touch 'n Go logo, its own width */
    '#np-potm .npp-rwc .npp-op img[src*="reward-iphone"]{width:auto!important;aspect-ratio:709/374;max-width:100%}',
    '@media (min-width:1080px){.npp-pill{scale:1.25;transform-origin:0 100%}}@media (min-width:1800px){.npp-pill{scale:1.45}}@media (min-width:2200px){.npp-pill{scale:1.65}}',
    /* permanent card badge + listing ribbon: style A "Champagne" (owner's pick, 30 Nov 2026; was navy, all capitals) */
    '.npp-badge{position:absolute;left:10px;bottom:10px;z-index:3;display:flex;align-items:center;gap:7px;max-width:calc(100% - 20px);overflow:hidden;padding:4px 11px 4px 4px;border-radius:999px;background:linear-gradient(180deg,#FCF5E4,#F3E2BB);color:#7A5A16;box-shadow:inset 0 0 0 1px #E2C98A,0 2px 8px rgba(0,0,0,.25);font:600 10px/1.1 "DM Sans",sans-serif;letter-spacing:.01em;text-transform:none;white-space:nowrap}',
    '.npp-badge em{font-style:normal;color:#2A2212}',
    '.npp-ribbon{display:inline-flex;align-items:center;gap:8px;max-width:100%;overflow:hidden;white-space:nowrap;margin:0;vertical-align:middle;padding:5px 12px 5px 5px;border-radius:999px;background:linear-gradient(180deg,#FCF5E4,#F3E2BB);color:#7A5A16;box-shadow:inset 0 0 0 1px #E2C98A;font:600 12px/1 "DM Sans",sans-serif;letter-spacing:.01em;text-transform:none}.hero-title.npp-named{display:inline-block;vertical-align:middle;margin-right:16px}@media (min-width:1080px){.npp-ribbon{font-size:calc(12px*1.111111)}}',
    '.npp-ribbon em{font-style:normal;color:#2A2212}'
  ].join('');

  /* ---- the Project of the Month seal, December's: navy disc, gold rim, gold laurels, the month in the middle ---- */
  function lines2(label) {
    var w = label.split(' ');
    if (w.length < 2) return [label.slice(0, 2), label.slice(2)];
    var n = Math.floor(w.length / 2);
    return [w.slice(0, n).join(' '), w.slice(n).join(' ')];
  }
  var sealN = 0;
  function seal(t) {
    var g = '', R = 41, cy = 63, d = Math.PI / 180, id = 'npp-sg' + (++sealN), sd = 'npp-sd' + sealN;
    function leaf(x, y, r, m) { if (m) { x = 120 - x; r = 180 - r; } var cx = x + Math.cos(r * d) * 5.2, c2 = y + Math.sin(r * d) * 5.2; return '<ellipse cx="' + cx.toFixed(2) + '" cy="' + c2.toFixed(2) + '" rx="5.2" ry="1.9" fill="url(#' + id + ')" transform="rotate(' + r.toFixed(1) + ' ' + cx.toFixed(2) + ' ' + c2.toFixed(2) + ')"/>'; }
    [false, true].forEach(function (m) {
      var a0 = 102, a1 = 222, x0 = 60 + R * Math.cos(a0 * d), y0 = cy + R * Math.sin(a0 * d), x1 = 60 + R * Math.cos(a1 * d), y1 = cy + R * Math.sin(a1 * d);
      if (m) { x0 = 120 - x0; x1 = 120 - x1; }
      g += '<path d="M' + x0.toFixed(2) + ',' + y0.toFixed(2) + ' A' + R + ',' + R + ' 0 0,' + (m ? 0 : 1) + ' ' + x1.toFixed(2) + ',' + y1.toFixed(2) + '" fill="none" stroke="url(#' + id + ')" stroke-width=".7"/>';
      for (var f = 110; f <= 214; f += 15) { var bx = 60 + R * Math.cos(f * d), by = cy + R * Math.sin(f * d); g += leaf(bx, by, f + 58, m) + leaf(bx, by, f + 120, m); }
    });
    var L = lines2(t.label), zh = t === P.t.zh, sm = 'text-anchor="middle" font-family="NPP Lato,DM Sans,sans-serif" font-size="6" font-weight="900" letter-spacing="1.3" fill="url(#' + id + ')"';
    var mon = zh ? 'font-family="Noto Serif SC,serif" font-weight="600" font-size="17"' : 'font-family="NPP Instrument Serif,Georgia,serif" font-style="italic" font-size="' + (t.month.length > 8 ? 17 : 19) + '"';
    return '<svg width="100%" height="100%" style="display:block" viewBox="0 0 120 120" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7E3B5"/><stop offset=".5" stop-color="#D9B26A"/><stop offset="1" stop-color="#F2D79C"/></linearGradient>' +
      '<radialGradient id="' + sd + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#1B2742"/><stop offset="1" stop-color="#0A1020"/></radialGradient></defs>' +
      '<circle cx="60" cy="60" r="60" fill="url(#' + id + ')"/><circle cx="60" cy="60" r="57.6" fill="url(#' + sd + ')"/><circle cx="60" cy="60" r="54.2" fill="none" stroke="url(#' + id + ')" stroke-width=".5" opacity=".8"/>' + g +
      '<text x="60" y="43.5" ' + sm + '>' + L[0].toUpperCase() + '</text><text x="60" y="51.5" ' + sm + '>' + L[1].toUpperCase() + '</text>' +
      '<text x="60" y="71" text-anchor="middle" ' + mon + ' fill="#fff">' + t.month + '</text>' +
      '<text x="60" y="84" text-anchor="middle" font-family="NPP Lato,DM Sans,sans-serif" font-size="7.4" font-weight="900" letter-spacing="2.6" fill="url(#' + id + ')">' + t.year + '</text></svg>';
  }
  var psn = 0;
  function pseal(mon) { // v13-4, the reopen tag only: the popup's seal in small (38 px): gold-gradient rim, navy disc, gold laurels + month
    var g = '', R = 11, cy = 16.6, d2r = Math.PI / 180, id = 'npp-psg' + (++psn);
    function leaf(x, y, rot, m) {
      if (m) { x = 32 - x; rot = 180 - rot; }
      var cx = x + Math.cos(rot * d2r) * 2.7, c2 = y + Math.sin(rot * d2r) * 2.7;
      return '<ellipse cx="' + cx.toFixed(2) + '" cy="' + c2.toFixed(2) + '" rx="3" ry="1.45" fill="url(#' + id + ')" transform="rotate(' + rot.toFixed(0) + ' ' + cx.toFixed(2) + ' ' + c2.toFixed(2) + ')"/>';
    }
    [false, true].forEach(function (m) {
      var x0 = 16 + R * Math.cos(112 * d2r), y0 = cy + R * Math.sin(112 * d2r), x1 = 16 + R * Math.cos(214 * d2r), y1 = cy + R * Math.sin(214 * d2r);
      if (m) { x0 = 32 - x0; x1 = 32 - x1; }
      g += '<path d="M' + x0.toFixed(2) + ',' + y0.toFixed(2) + ' A' + R + ',' + R + ' 0 0,' + (m ? 0 : 1) + ' ' + x1.toFixed(2) + ',' + y1.toFixed(2) + '" fill="none" stroke="url(#' + id + ')" stroke-width=".9"/>';
      for (var f = 124; f <= 214; f += 30) g += leaf(16 + R * Math.cos(f * d2r), cy + R * Math.sin(f * d2r), f + 52, m);
    });
    return '<svg width="38" height="38" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7E3B5"/><stop offset=".5" stop-color="#D9B26A"/><stop offset="1" stop-color="#F2D79C"/></linearGradient>' +
      '<radialGradient id="' + id + 'd" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#1B2742"/><stop offset="1" stop-color="#0A1020"/></radialGradient></defs>' +
      '<circle cx="16" cy="16" r="16" fill="url(#' + id + ')"/><circle cx="16" cy="16" r="14.6" fill="url(#' + id + 'd)"/>' + g +
      '<text x="16" y="19.3" text-anchor="middle" font-family="NPP Lato,Lato,Arial,sans-serif" font-size="7.4" font-weight="900" letter-spacing=".5" fill="url(#' + id + ')">' + (mon || P.mon) + '</text></svg>';
  }
  function mini(mon) { // the popup seal in miniature: navy disc, gold ring, laurels, the month ("OCT") in the middle
    var g = '', R = 11, cy = 16.6, d2r = Math.PI / 180;
    function leaf(x, y, rot, m) {
      if (m) { x = 32 - x; rot = 180 - rot; }
      var cx = x + Math.cos(rot * d2r) * 2.7, c2 = y + Math.sin(rot * d2r) * 2.7;
      return '<ellipse cx="' + cx.toFixed(2) + '" cy="' + c2.toFixed(2) + '" rx="3" ry="1.45" fill="#F2C46D" transform="rotate(' + rot.toFixed(0) + ' ' + cx.toFixed(2) + ' ' + c2.toFixed(2) + ')"/>';
    }
    [false, true].forEach(function (m) {
      var x0 = 16 + R * Math.cos(112 * d2r), y0 = cy + R * Math.sin(112 * d2r), x1 = 16 + R * Math.cos(214 * d2r), y1 = cy + R * Math.sin(214 * d2r);
      if (m) { x0 = 32 - x0; x1 = 32 - x1; }
      g += '<path d="M' + x0.toFixed(2) + ',' + y0.toFixed(2) + ' A' + R + ',' + R + ' 0 0,' + (m ? 0 : 1) + ' ' + x1.toFixed(2) + ',' + y1.toFixed(2) + '" fill="none" stroke="#F2C46D" stroke-width=".9"/>';
      for (var f = 124; f <= 214; f += 30) {
        var bx = 16 + R * Math.cos(f * d2r), by = cy + R * Math.sin(f * d2r);
        g += leaf(bx, by, f + 90 - 38, m);
      }
    });
    return '<svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true" style="flex:0 0 auto"><circle cx="16" cy="16" r="16" fill="#0E1424"/>' +
      '<circle cx="16" cy="16" r="15" fill="none" stroke="#F2C46D" stroke-width="1"/>' + g +
      '<text x="16" y="18.9" text-anchor="middle" font-family="DM Sans,Arial,sans-serif" font-size="7.6" font-weight="800" letter-spacing=".2" fill="#F2C46D">' + (mon || P.mon) + '</text></svg>';
  }

  /* ---- units still open: the daily counts file (GitHub Actions "e-Enquiry counts", 06:30 MYT), the same file as the cards ---- */
  var CNT = null, cntP = null;
  function counts() {
    if (cntP) return cntP;
    var SRC = 'https://cdn.jsdelivr.net/gh/yewbryan091-eng/inewproject-lang@counts/eenquiry-counts.json', KEY = 'npp_cnt_v13', day = new Date(Date.now() + 8 * 36e5).toISOString().slice(0, 10);
    function valid(d) {
      if (!d || typeof d.t !== 'string' || !d.counts || typeof d.counts !== 'object') return null;
      var t = Date.parse(d.t), n = d.counts[P.slug]; if (!(t > 0) || Date.now() - t > 48 * 36e5 || t - Date.now() > 36e5) return null;
      return Number.isInteger(n) && n > 0 && n <= 5000 ? n : null;
    }
    try { var s = JSON.parse(sessionStorage.getItem(KEY) || 'null'), v = s && s.day === day && valid(s.d); if (v) { CNT = v; return (cntP = Promise.resolve(v)); } } catch (e) {}
    if (!window.fetch) return (cntP = Promise.resolve(null));
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 5000);
    return (cntP = fetch(SRC + '?d=' + day, { credentials: 'omit', signal: ctl ? ctl.signal : undefined }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { clearTimeout(to); var v = valid(d); if (v) { CNT = v; try { sessionStorage.setItem(KEY, JSON.stringify({ day: day, d: d })); } catch (e) {} } return v; })
      .catch(function () { clearTimeout(to); return null; }));
  }
  // the number shown: rounded DOWN, never the exact total (555 -> "500+", 87 -> "80+", 7 -> "7")
  function shown(n) { return { f: n, plus: '' }; }   // v13-15: the exact number from the daily counts file (was rounded down with a plus: "500+")

  /* ---- popup ---- */
  var root, pill, lastFocus, unsealed = true, tiltRaf = 0, cro = null;   // v13-13: no envelope; the card opens already open (was false)
  function fonts() {   // the seal's month in Chinese only: Noto Serif SC, just those letters
    if (lang() !== 'zh' || D.getElementById('npp-fonts-zh')) return;
    var l = D.createElement('link'); l.id = 'npp-fonts-zh'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@600&text=' + encodeURIComponent(P.t.zh.month) + '&display=swap';
    D.head.appendChild(l);
  }
  function build() {
    var t = T(), n = CNT ? shown(CNT) : null;
    var op = function (src, name, sub) { return '<div class="npp-op"><img src="' + src + '" alt=""><span><b>' + name + '</b><small>' + sub + '</small><em>' + t.worth + '</em></span></div>'; };
    return '<div class="npp-back"></div><div class="npp-card" tabindex="-1" role="dialog" aria-modal="true" aria-label="' + t.label + ': ' + t.name + '">' +
      '<button type="button" class="npp-x npp-dark" aria-label="' + t.close + '"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="1.6"/></svg></button>' +
      '<div class="npp-ph"><div class="npp-bg"><i></i></div><div class="npp-sh"></div><div class="npp-fg">' +
        '<div class="npp-lock"><div class="npp-ties"><span class="npp-tie npp-a"></span><span class="npp-tie npp-b"></span></div><div class="npp-s">' + seal(t) + '</div><hr><img class="npp-av npp-tc" src="' + IM.trop + '" alt="' + t.trop + '"></div>' +
        '<div class="npp-copy">' +
          '<div class="npp-wm" role="heading" aria-level="2" aria-label="' + t.wm + '"><i></i><b></b></div>' +
          '<div class="npp-ttl" role="img" aria-label="' + t.ttl + '"><span class="npp-l1"><i></i></span><div class="npp-l2"><span><i></i></span></div>' +
            '</div>' +
          '<div class="npp-pr"><b><span class="npp-from">' + t.from + '</span>' + t.price + '</b><span>' + t.facts + '</span></div>' +
        '</div><div class="npp-flash"></div></div>' +
        '<div class="npp-imp">' + t.ai + '</div></div>' +
      '<div class="npp-band">' +
        '<div class="npp-rw2"><div class="npp-rwc"><span class="npp-ribn">' + t.rk + '</span>' +
          '<div class="npp-opts">' + op(IM.r1, t.r1, t.r1s) + '<span class="npp-or"><span>' + t.or + '</span></span>' + op(IM.r2, t.r2, t.r2s) + '</div>' +
          '<p class="npp-tcl">' + t.fine + '</p></div></div>' +
        '<div class="npp-camp npp-tj"><div class="npp-tjh"><img src="' + IM.tj + '" alt="' + t.tjA + '"><p><span class="npp-tjt">' + t.tjh + '</span></p></div>' +
          '<ul><li>' + t.tj1 + '</li><li>' + t.tj2 + '</li><li>' + t.tj3 + '</li><li class="npp-tc">' + t.tc + '</li></ul></div>' +
        '<div class="npp-go">' + (n ? '<div class="npp-cnt"><b>' + n.f + n.plus + '</b><span>' + t.units + '</span></div>' : '') +
          '<a class="npp-btn" href="' + P.url + '">' + t.cta + ' <span aria-hidden="true">\u2192</span></a><p class="npp-note">' + t.note + '</p></div>' +
      '</div>' +
      (unsealed ? '' : '<div class="npp-env" role="button" tabindex="0" aria-label="' + t.openA + '"><div class="npp-body"><span class="npp-sw"></span><span class="npp-ew"></span></div><div class="npp-flapw"><div class="npp-flap"></div></div></div>' +
        '<span class="npp-halo" aria-hidden="true"></span><span class="npp-rings" aria-hidden="true"><i></i><i></i></span>' +
        '<div class="npp-wax" aria-hidden="true">' + seal(t) + '</div><div class="npp-hint' + (t === P.t.zh ? ' npp-hzh' : '') + '" aria-hidden="true">' + t.hint + '</div>') +
      '</div>';
  }
  function card() { return root && root.querySelector('.npp-card'); }
  // the envelope's size on phones (it floats mid-card, about as tall as the card is wide) and where the seal flies to
  function place() {
    var c = card(); if (!c) return;
    var slot = c.querySelector('.npp-lock .npp-s'), W = c.offsetWidth, H = c.offsetHeight, ph = mq('(max-width:700px)');
    var eh = ph ? Math.min(H, W * (mq('(max-width:360px)') ? 1.1 : 1.02)) : H, et = ph ? (H - eh) / 2 : 0, x = 0, y = 0, e = slot;
    while (e && e !== c) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    c.style.setProperty('--et', et + 'px'); c.style.setProperty('--eh', eh + 'px'); c.style.setProperty('--wy', (et + eh * (ph ? 0.49 : mq('(min-width:701px) and (max-height:760px)') ? 0.5 : 0.56)) + 'px');
    if (slot) { c.style.setProperty('--fx', (x + slot.offsetWidth / 2) + 'px'); c.style.setProperty('--fy', (y + slot.offsetHeight / 2) + 'px'); c.style.setProperty('--fs', slot.offsetWidth + 'px'); }
  }
  // the card's size on screen: the design's own size (laptops: the page runs at 90 %, so x 1/.9), x1.12 / 1.28 / 1.4 on big
  // screens like the first section behind it; smaller only when the screen is too short for the whole card
  function fitCard() {
    var c = card(); if (!c) return;
    var hz = parseFloat(getComputedStyle(D.documentElement).zoom) || 1, f = 1;
    if (mq('(min-width:1800px) and (min-height:860px)')) f = 1.12;
    if (mq('(min-width:2200px) and (min-height:1000px)')) f = 1.28;
    if (mq('(min-width:2800px) and (min-height:1200px)')) f = 1.4;
    var can = window.CSS && window.CSS.supports && window.CSS.supports('zoom', '1');   // window.: CSS here is this file's own stylesheet text
    if (!can) { place(); return; }
    var pad = mq('(max-width:700px)') ? 24 : 32, z = f / hz, was = parseFloat(c.style.zoom) || 0;
    // v13-15: nothing to do when the screen, the page scale and the card's own size are what they were at the last fit (the size
    // watcher also fires for changes that do not matter). And no transitions inside the card while it is measured: in Firefox a
    // zoom change starts the site's font-size transition on every element inside, the card's size then drifts for a moment, the
    // size watcher sees that, and the fit would run again on every frame.
    var key = function () { return innerWidth + 'x' + innerHeight + '|' + hz + '|' + f + '|' + c.offsetWidth + 'x' + c.offsetHeight; };
    if (was && c.__nppFit === key()) return;
    c.classList.add('npp-fit');
    c.style.zoom = z;
    var h = c.offsetHeight * z * hz, room = innerHeight - pad, nz = h > room ? Math.max(0.5, z * room / h) : z;   // screen px
    // v13-15: the estimate above is taken at full size, where narrow phones wrap more lines than they do once the card is smaller,
    // so it could come out smaller than needed. Find the biggest size that really fits (a few measured steps, same answer every
    // time), then step back 1.5%: the biggest size sits exactly where a line is about to wrap, and a late font must not tip it over.
    // A smaller card is wider in its own units, so it never wraps more: anything below a size that fits also fits.
    var fits = function (q) { c.style.zoom = q; return c.offsetHeight * q * hz <= room + 0.5; }, i;
    if (nz < z) {
      for (i = 0; i < 3 && !fits(nz); i++) nz = Math.max(0.5, nz * room / (c.offsetHeight * nz * hz));   // the estimate itself must fit
      var lo = nz, hi = Math.min(z, nz * 1.12);
      if (hi > lo) { if (fits(hi)) lo = hi; else for (i = 0; i < 6; i++) { var mid = (lo + hi) / 2; if (fits(mid)) lo = mid; else hi = mid; } }
      nz = lo < z ? Math.max(0.5, lo * 0.985) : z;
    }
    // v13-6: a change under 1% is ignored, so the size watcher stops (it shook the card). v13-15: but never keep a size that no longer fits.
    if (was && Math.abs(nz - was) < 0.01 * was && (was <= nz || fits(was))) nz = was;
    c.style.zoom = nz;
    place();
    c.__nppFit = key();              // reads the layout at the final size, with transitions still off ...
    c.classList.remove('npp-fit');   // ... so that taking the class away has nothing to animate
  }
  var fq; function fitSoon() { if (!fq) fq = requestAnimationFrame(function () { fq = 0; fitCard(); }); }
  addEventListener('resize', fitSoon);
  // the card leans toward the pointer (laptops) or sways a little on its own; layers inside move by their depth
  function tilt() {
    cancelAnimationFrame(tiltRaf); var c = card(); if (!c || reduce) return;
    var t0 = performance.now(), px = null, py = null, cx = 0, cy = 0;
    c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); px = (e.clientX - r.left) / r.width * 2 - 1; py = (e.clientY - r.top) / r.height * 2 - 1; });
    c.addEventListener('pointerleave', function () { px = py = null; });
    (function f(now) {
      if (!root || card() !== c) return;
      var s = (now - t0) / 1000, gx = px === null ? Math.sin(s * 0.55) * 0.75 : px, gy = py === null ? Math.sin(s * 0.38 + 1) * 0.55 : py, k = mq('(max-width:700px)') ? 2.2 : 3.2;
      cx += (gx - cx) * 0.06; cy += (gy - cy) * 0.06;
      c.style.transform = 'perspective(1600px) rotateY(' + (cx * k).toFixed(3) + 'deg) rotateX(' + (-cy * k * .8).toFixed(3) + 'deg)';
      c.style.setProperty('--tx', cx.toFixed(4)); c.style.setProperty('--ty', cy.toFixed(4));
      tiltRaf = requestAnimationFrame(f);
    })(t0);
  }
  function count() {
    var c = card(), b = c && c.querySelector('.npp-cnt b'); if (!b || !CNT) return;
    var n = shown(CNT); if (reduce) { b.textContent = n.f + n.plus; return; }
    var t0 = performance.now(); b.textContent = '0';
    (function f(t) { if (!b.isConnected) return; var k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3); b.textContent = Math.round(n.f * e) + (k < 1 ? '' : n.plus); if (k < 1) requestAnimationFrame(f); })(t0);
  }
  function unseal() {
    var c = card(); if (!c || c.classList.contains('npp-open')) return;
    place(); c.classList.add('npp-open'); unsealed = true; ev('potm_unseal');
    count();
    setTimeout(function () { var c2 = card(); if (c2 === c) ['.npp-env', '.npp-wax', '.npp-rings', '.npp-halo', '.npp-hint'].forEach(function (s) { var e = c.querySelector(s); if (e) e.remove(); }); }, reduce ? 0 : 700);
    try { c.focus({ preventScroll: true }); } catch (e) {}
  }
  function wire() {
    var c = card(); if (!c) return;
    if (unsealed) c.classList.add('npp-open');
    var env = c.querySelector('.npp-env'), wax = c.querySelector('.npp-wax');
    if (env) { env.addEventListener('click', unseal); env.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); unseal(); } }); }
    if (wax) wax.addEventListener('click', unseal);
    fitCard(); tilt();
    // the card can still change size after this (the count arriving, the fonts): keep the scale and the envelope's centre right
    if (cro) cro.disconnect(); cro = window.ResizeObserver ? new ResizeObserver(fitSoon) : null; if (cro) cro.observe(c);
    (env || c).focus({ preventScroll: true });
  }
  function open(auto) {
    if (root) return;
    fonts();
    lastFocus = D.activeElement;
    root = skip(el('div')); root.id = 'np-potm'; root.innerHTML = build();
    D.body.appendChild(root); D.documentElement.classList.add('npp-open');
    if (pill) pill.classList.remove('npp-in');
    wire();
    requestAnimationFrame(function () { requestAnimationFrame(function () { root && root.classList.add('npp-in'); }); });
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(fitSoon); setTimeout(fitSoon, 400); setTimeout(fitSoon, 1500);
    if (!CNT) counts().then(function (v) { var c = card(); if (!v || !c || c.querySelector('.npp-cnt')) return; var g = c.querySelector('.npp-go'), n = shown(v); if (!g) return; var d = el('div', 'npp-cnt', '<b>' + n.f + n.plus + '</b><span>' + T().units + '</span>'); g.insertBefore(d, g.firstChild); fitSoon(); });
    root.addEventListener('click', function (e) {
      var a = e.target.closest('a,button,.npp-back');
      if (!a) return;
      if (a.classList.contains('npp-btn')) { ev('potm_click'); return; }
      if (a.classList.contains('npp-x') || a.classList.contains('npp-back')) close();
    });
    D.addEventListener('keydown', onKey);
    ev(auto ? 'potm_view' : 'potm_reopen');
  }
  function onKey(e) { if (e.key === 'Escape') close(); }
  function close() {
    if (!root) return;
    ev('potm_close');
    var r = root; root = null; cancelAnimationFrame(tiltRaf); if (cro) { cro.disconnect(); cro = null; } r.classList.remove('npp-in'); r.classList.add('npp-bye'); D.documentElement.classList.remove('npp-open');
    D.removeEventListener('keydown', onKey);
    setTimeout(function () { r.remove(); }, 300);
    showPill();
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  function showPill() {
    if (!showPage) return;
    var t = T();
    if (!pill) {
      pill = skip(el('button', 'npp-pill')); pill.type = 'button';
      pill.addEventListener('click', function () { open(false); });
      D.body.appendChild(pill);
    }
    pill.innerHTML = pseal(P.mon) + '<span class="npp-ptx"><span class="npp-pk">' + t.label + '</span><span class="npp-pn">' + t.name +
      '</span></span><span class="npp-pgo" aria-hidden="true">\u203a</span>';   // v13-4: option A "Gold rim"
    pill.setAttribute('aria-label', t.label + ': ' + t.name);
    requestAnimationFrame(function () { pill.classList.add('npp-in'); tuck(); setTimeout(tuck, 400); setTimeout(tuck, 1500); });   // again once it has slid in and the fonts have settled
  }
  // The tag never sits on the homepage's headline, search bar or points tray: on the smallest phones (iPhone SE 1st gen,
  // 320x568) it waits out of sight at the top of the page and fades in once the page scrolls clear.
  var KEEP = ['.hero-title', '#searchWrap .search-bar', '.hero-tags'], tq;
  function tuck() {
    if (!pill || !home) return;
    var a = pill.getBoundingClientRect(), on = false;
    if (a.width) KEEP.forEach(function (s) {
      var e = D.querySelector(s), b = e && e.getBoundingClientRect();
      if (b && b.width && b.height && getComputedStyle(e).visibility !== 'hidden' && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) on = true;   // v13-15: only things that are really shown (the points tray is hidden, zero height, since the search card)
    });
    pill.classList.toggle('npp-tuck', on); pill.tabIndex = on ? -1 : 0;
  }
  function tuckSoon() { if (!tq) tq = requestAnimationFrame(function () { tq = 0; tuck(); }); }
  addEventListener('scroll', tuckSoon, { passive: true }); addEventListener('resize', tuckSoon);

  /* ---- permanent badges: every winner's cards (anywhere) + its listing ribbon ---- */
  var ro = window.ResizeObserver ? new ResizeObserver(function (list) {   // re-fit when a card appears or resizes (carousels, tabs);
    var ts = list.map(function (en) { return en.target; });   // v13: one frame later, outside the observer's own callback
    requestAnimationFrame(function () { ts.forEach(function (t) { var e = t.querySelector('.npp-badge') || t.querySelector('.npp-ribbon'); if (e && e.__t) fit(e, e.__t); }); });
  }) : null;
  function fit(e, tiers) { // longest text that fits; the box itself never grows past its container
    if (e.__t !== tiers) { e.__t = tiers; if (ro && e.parentElement && !e.__o) { ro.observe(e.parentElement); e.__o = 1; } }
    for (var k = 0; k < tiers.length; k++) {
      if (e.innerHTML !== tiers[k]) e.innerHTML = tiers[k];
      if (!e.clientWidth || (e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().right <= document.documentElement.clientWidth + 0.5)) return;   // v7: and inside the screen
    }
  }
  function badges() {
    var l = lang(), label = P.t[l].label;
    AWARDS.forEach(function (a) {
      var ic = mini(a.mon), tiers = [ic + label + ' \u00b7 <em>' + a.when[l] + '</em>', ic + label + ' \u00b7 <em>' + a.short[l] + '</em>', ic + label];
      a.cards.forEach(function (u) {
        var links = a.ribbonOnly ? [] : D.querySelectorAll('.project-card a[href$="' + u + '"]');
        for (var i = 0; i < links.length; i++) {
          var img = links[i].querySelector('.project-image');
          if (!img) continue;
          var b = img.querySelector('.npp-badge');
          if (!b) { b = skip(el('div', 'npp-badge')); if (getComputedStyle(img).position === 'static') img.style.position = 'relative'; img.appendChild(b); }
          fit(b, tiers);
        }
        if (path === u) {
          var h = D.querySelector('.hero-title'), r = D.querySelector('.npp-ribbon');
          if (h && !r) { r = skip(el('div', 'npp-ribbon')); h.parentNode.insertBefore(r, h.nextSibling); h.classList.add('npp-named'); }   // v11: beside the name
          if (r) fit(r, tiers);
        }
      });
    });
  }
  var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(badges, 150); });
  addEventListener('load', function () { badges(); tuck(); });
  addEventListener('np:cards', function () { badges(); });   // search v3 swaps in cards from later pages (price < RM300k / > RM2m)

  function rerender() {
    badges();
    if (pill) showPill();
    if (root) { fonts(); var keep = root.classList.contains('npp-in'); root.innerHTML = build(); if (keep) root.classList.add('npp-in'); wire(); }
  }

  function start() {
    var s = el('style'); s.id = 'npp-css'; s.textContent = CSS; D.head.appendChild(s);
    badges();
    new MutationObserver(rerender).observe(D.documentElement, { attributes: true, attributeFilter: ['data-np-lang'] });
    if (!showPage) return;
    // Open straight away (25 Oct: "make that immediate"), but only once the envelope's own images have decoded
    // (max 0.8 s) so it never flashes half-empty. NP_POTM_DELAY (ms) is only for tests.
    var delay = window.NP_POTM_DELAY != null ? +window.NP_POTM_DELAY : 0;
    counts();
    if (inList) return showPill();
    function ready(cb) {
      var list = [IM.swoosh, IM.wordmark, IM.dusk], left = list.length, done = false, fin = function () { if (!done) { done = true; cb(); } }, one = function () { if (!--left) fin(); };
      setTimeout(fin, 800);
      list.forEach(function (src) {
        var i = new Image(); i.src = src;
        if (i.decode) i.decode().then(one, one); else { i.onload = one; i.onerror = one; }
      });
    }
    // Never jump over someone who is already doing something: wait while a modal, the homepage search (nps-open)
    // or any text field is in use; once they have typed in a field on this page view, skip the auto-open (tag only).
    var typed = false, tries = 0;
    D.addEventListener('input', function (e) { var t = e.target; if (t && /^(INPUT|TEXTAREA)$/.test(t.tagName) && !(root && root.contains(t))) typed = true; }, true);
    function busy() {
      var a = D.activeElement;
      return D.body.classList.contains('modal-open') || D.documentElement.classList.contains('nps-open') ||
        !!(a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable));
    }
    function tryOpen() {
      if (root || D.querySelector('#np-potm')) return;
      if (typed || ++tries > 60) return showPill();   // they're searching: leave them be; the tag is there
      if (busy()) return setTimeout(tryOpen, 1500);
      open(true);
    }
    ready(function () { setTimeout(tryOpen, delay); });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
