/* np-unit_v1-18.js (26 Dec 2026) = v1-17 + the "Only 3 of 15 left on this level" line says "on this floor", "in this row" or "in this block"
   where that is the level's own name. Nothing else changes. */
/* np-unit_v1-17.js (3 Dec 2026) = v1-16 + the level count beside the tab title is hidden when that tab has ONE level (owner:
   "it says here 1 level and not 1 row?" on a landed row tab: "Row 1 \u00b7 No. 22 to 50  1 LEVELS"). Nothing else changes. */
/*
 * v1.16 (26 Nov 2026) = v1.15 + the "Last few left" banner (unit popup, level panel, enquiry form) redesigned, owner's pick A + fire:
 *   a plain white card (thin border, no thick red stripe, no tint, no "HOT" sticker), the headline "🔥 Last few left" in sentence
 *   case with a small still flame in front, the facts in dark grey under it. Same facts, same rule, same words (EN / BM / 中文).
 *   The grid's flames, orange frames and legend stay as they are.
 * v1.15 (24 Nov 2026) = v1.14 + the orange line drawn on all 4 sides of a last-few-left tile (a frame over the tile's edge;
 *   the neighbouring tiles no longer cover its right / bottom side). Nothing else changes.
 * v1.14 (23 Nov 2026) = v1.13 + the unit grid (owner's pick B): no red "🔥 HOT" band across the top of a last-few-left tile; the
 *   flame alone sits on the tile's top-right corner (24 px, a light shadow, the same gentle flicker) and the orange ring stays.
 *   The tile is no longer pushed down, so its row lines up. Legend: "🔥 Last few left" (no "HOT" word). The popup's
 *   "HOT · LAST FEW LEFT" banner is unchanged. Same rule for which units get it.
 */
/*
 * v1.13 (21 Nov 2026) = v1.12 + a third HOT fact, "a best-selling floor": in a tower with 8+ floors (4+ units each), a floor that
 *   is at least 60% sold AND among the top quarter of that tower's floors by share sold (Breeze Hill's floors 28-33). Banner:
 *   "Only 11 of 32 left · a best-selling floor". Charts that list only open units can never show it (nothing sold to count).
 * v1.12 (21 Nov 2026) = v1.11 + "HOT" (BM "LARIS", 中文 "热卖"): the flame on a scarce unit's tile becomes a small "🔥 HOT" pill, the
 *   banner reads "HOT · LAST FEW LEFT", the legend "HOT · last few left". So HOT always means mostly sold, the layout rule now also
 *   needs at least half of that layout sold (the level rule, <= 25% open, already means 75%+ sold).
 * v1.11 (20 Nov 2026) = v1.10 + the push to enquire, every fact from the developer's own unit chart (BD), nothing invented:
 *   - "Last few left": a scarce green unit = its level has <= 25% open (levels of 4+ units) or its layout has <= 5 open in
 *     the project. Such units get a flame on the edge of their tile in the unit grid (+ a legend line), and a red banner
 *     with a big flame in the popup: "LAST FEW LEFT · Only 3 of 16 left on this level · Last 4 units of this layout open"
 *     (step 1, the Step 2 card and the leave question). When the banner carries the level count, the conversion layer's
 *     amber level pill hides (no repeat). Units that are not scarce get nothing.
 *   - phones / tablets (< 900 px, where the button is pinned): the project's reward above the red button, from the page's
 *     own reward band ("Free to enquire. Reward worth RM 5,500 when you sign the SPA (T&C apply)"), only while the
 *     conversion layer's reward card is out of view; laptops never (the card sits beside the button).
 *   - the zero-risk line: "No payment, no booking, no obligation. About 1 minute." (step 1 and step 2);
 *   - one gentle question when the visitor closes the form (X or a click outside; not Esc, never after sending), once per
 *     page view: "Leave this unit?" Keep my enquiry / Leave. GA4 'leave_nudge' (shown / keep / leave).
 *   No timers, no "people viewing", no price-rise claims. The flame flickers gently; not with "reduce motion".
 * v1.10 (20 Nov 2026) = v1.9 without the "Change" link on the Step 2 unit card; another unit is picked with the ticked
 *   "Unit details" step above the card, or by closing the popup. A card with no price has no empty right side. Rest = v1.9.
 * iNewProject e-Enquiry unit popup ("Step 1 of 2"): a new left side (v1, 28 Oct 2026; v1.1, 28 Oct 2026: the steps line,
 *   its numbers and the availability pill at 14 px like all reading text; narrow phones show "1 Unit details of 2";
 *   a layout written as "null" in the admin counts as empty; v1.2: Step 2 "Your details" in the same style: the steps line
 *   with step 2 on, a title, the chosen unit as a card with "Change", the site's own form restyled (labels in plain words,
 *   16 px fields so phones don't zoom in, bigger tick boxes), the same red button; the form, its checks and its consent
 *   wording stay the site's own; v1.3: "Change" on the Step 2 card closes the popup so the visitor picks another unit
 *   from where they were on the page; the name, phone and email they typed come back in the next unit's form;
 *   v1.4, 7 Nov 2026: "Retail" and "Business Suites" in a block's name read in the visitor's language, like "Lots";
 *   v1.5, 8 Nov 2026: the site's pop-up messages read in the visitor's language, and enquiry wording in all three; the word
 *   "null" no longer prints in a unit box with no layout; on phones the sold-out stamp sits clear of the level's name and count;
 *   v1.6, 10 Nov 2026: a Bumi unit says so in Step 1 (a tag at the end of the position and level line) and on the Step 2 unit card,
 *   the same words as the receipt ("Bumi lot"); the site's own BUMI tag sat in the left column this layer hides;
 *   v1.7, 11 Nov 2026: step 2 in the steps line is called "e-Enquiry" in all three languages (was "Your details"); the
 *   Step 2 heading under it stays "Your details"); v1.8, 17 Nov 2026: a block named "Tower · K Residence" or
 *   "Building · 9 Madge" reads "Tower: K Residence" / "Building: 9 Madge" (was "Tower: Tower · K Residence"); no Block row
 *   when the position line already names it (a level "Block A" in block "Block A"); no View row that only repeats the
 *   block's name (a view "South-facing · Block A" once its facing word is out); v1.9, 17 Nov 2026: the level title above the
 *   level plan says a name once ("Block A", was "Block A · Level Block A") when the level carries its block's name.
 *   The chosen design (option A, "Guided split"): the left side reads top to bottom: the two steps, the unit (number,
 *   position + level, availability), the unit price, the rooms (one ruled row), the details (layout, facing, view, row),
 *   then the button. The floor plan on the right stays the site's own; it only gets sized so it always fits.
 *   Fixes, on every e-Enquiry page, automatically:
 *     · the floor plan always fits inside the screen; "Click to enlarge" kept
 *     · no price shown when the unit's price is 0 or blank (also in Step 2 and the on-page receipt): never "RM 0"
 *     · only facts that have a value (no "—")
 *     · the level once, with the right word ("Level 28", "First Floor"); no "Unit on level"
 *     · the facing word once (taken out of the view when the view repeats it)
 *     · built-up always shown (today it sits in the price line and goes when the price is hidden)
 *     · phones and tablets: the button stays at the bottom of the popup
 *
 * A layer on top of the site's popup, loaded from the admin Header Scripts box:
 *   window.NP_UNIT_LIVE = true   → visitors see it. Leave it out (or false) for the hidden test.
 *   ?np_unit_preview=1           → this browser sees it while hidden (remembered; ?np_unit_preview=0 turns it off).
 *
 * Do no harm: the site still fills its own popup first; this layer then draws the left side from the same unit data and
 * hides the site's left column. If anything is missing or throws, the layer steps aside and the site's popup shows as
 * before. Labels carry their own EN / BM / 中文; the unit's own words (layout, position ...) go through the site's
 * language switcher exactly as today.
 */
(function () {
  'use strict';
  var D = document, KEY = 'np_unit_preview', on = window.NP_UNIT_LIVE === true;
  try {
    var pv = /[?&]np_unit_preview=([01])/.exec(location.search);
    if (pv) { if (pv[1] === '1') localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); }
    if (localStorage.getItem(KEY) === '1') on = true;
  } catch (e) {}
  if (!on || window.NP_UNIT_LIVE === false || window.__npunit) return;
  window.__npunit = 1;   // the block pasted twice still runs once
  if (!/^\/project\/[^\/]+\/e-enquiry\/?$/.test(location.pathname)) return;

  // Our own words: [EN, BM, 中文]. The site's dictionary and glossary wording where it has one.
  var T = {
    step1: ['Unit details', 'Butiran unit', '单位详情'],
    step2: ['e-\u2060Enquiry', 'e-\u2060Enquiry', 'e-\u2060Enquiry'],   // the product name, kept whole (word joiner, as in the dictionaries)
    of2: ['of 2', 'daripada 2', '（共 2 步）'],
    title2: ['Your details', 'Butiran anda', '您的资料'],
    sub2: ['The developer\u2019s sales representative will contact you about this unit.', 'Wakil jualan pemaju akan menghubungi anda tentang unit ini.', '发展商的销售代表将就此单位与您联系。'],
    change: ['Change', 'Tukar', '更换'],
    bumi: ['Bumi lot', 'Lot Bumi', '土著单位'],   // as the receipt says it
    sel: ['Selected unit', 'Unit dipilih', '所选单位'],
    avail: ['Available to enquire', 'Terbuka untuk pertanyaan', '可咨询'],
    level: ['Level {n}', 'Tingkat {n}', '第 {n} 层'],
    price: ['Unit price', 'Harga unit', '单位价格'],
    psf: ['RM {n} per sq ft', 'RM {n} sekaki persegi', '每平方尺 RM {n}'],
    bu: ['{n} sq ft built-up', 'Keluasan binaan {n} kaki persegi', '建筑面积 {n} 平方尺'],
    sqft: ['{n} sq ft', '{n} kaki persegi', '{n} 平方尺'],
    bed: ['Bedrooms', 'Bilik tidur', '卧室'], bed1: ['Bedroom', 'Bilik tidur', '卧室'],
    bath: ['Bathrooms', 'Bilik air', '浴室'], bath1: ['Bathroom', 'Bilik air', '浴室'],
    car: ['Car parks', 'Petak letak kereta', '停车位'], car1: ['Car park', 'Petak letak kereta', '停车位'],
    layout: ['Layout', 'Susun atur', '格局'],
    facing: ['Facing', 'Arah menghadap', '朝向'],
    view: ['View', 'Pemandangan', '景观'],
    size: ['Built-up', 'Keluasan binaan', '建筑面积'],
    row: ['Row', 'Baris', '排'], block: ['Block', 'Blok', '楼座'], tower: ['Tower', 'Menara', '楼座'], phase: ['Phase', 'Fasa', '期数'],
    building: ['Building', 'Bangunan', '大楼'],
    lots: ['Lots', 'Lot', '地段'],
    retail: ['Retail', 'Runcit', '零售'], suites: ['Business Suites', 'Suite Perniagaan', '商务套房'],
    raw: ['{n}', '{n}', '{n}'],   // a value of the unit's own (a row's name and numbers): only "Lots", "Retail", "Business Suites" are translated
    dir: ['', '', ''],            // a compass word (from DIR)
    cta: ['Enquire about this unit', 'Tanya tentang unit ini', '咨询此单位'],
    note: ['No payment, no booking, no obligation. About 1\u00a0minute.', 'Tiada bayaran, tiada tempahan, tiada komitmen. Kira-kira 1\u00a0minit.', '无需付款、无需预订、无任何义务，约 1 分钟。'],
    // v1.11: the push to enquire (true facts only)
    hotLvl: ['Only {a} of {b} left on this level', 'Tinggal {a} daripada {b} di tingkat ini', '本层仅剩 {a} 个（共 {b} 个）'],
    hotFlr: ['Only {a} of {b} left on this floor', 'Tinggal {a} daripada {b} di tingkat ini', '本层仅剩 {a} 个（共 {b} 个）'],
    hotRow: ['Only {a} of {b} left in this row', 'Tinggal {a} daripada {b} di baris ini', '本排仅剩 {a} 个（共 {b} 个）'],
    hotBlk: ['Only {a} of {b} left in this block', 'Tinggal {a} daripada {b} di blok ini', '本座仅剩 {a} 个（共 {b} 个）'],
    hotAny: ['Only {a} of {b} left', 'Tinggal {a} daripada {b}', '仅剩 {a} 个（共 {b} 个）'],   // v1.18: the level is a type, or whole shops ("Ground – 3rd Floor")
    hotType: ['Last {a} units of this layout open', 'Tinggal {a} unit terakhir susun atur ini', '此格局仅剩最后 {a} 个单位'],
    hotType1: ['Last unit of this layout open', 'Unit terakhir susun atur ini', '此格局最后 1 个单位'],
    hotTop: ['Only {a} of {b} left · a best-selling floor', 'Tinggal {a} daripada {b} · antara tingkat terlaris', '仅剩 {a} 个（共 {b} 个）· 热销楼层'],
    hotH: ['Last few left', 'Tinggal sedikit lagi', '所剩无几'],   // the banner's headline and the grid legend
    hot: ['HOT', 'LARIS', '热卖'],   // v1.12: on the tile, the banner and the legend (only when mostly sold)
    rwdA: ['Free to enquire. Reward worth ', 'Pertanyaan percuma. Ganjaran bernilai ', '免费咨询。签署 SPA 后可获价值 '],   // + the amount +
    rwdB: [' when you sign the SPA (T&C apply).', ' apabila anda menandatangani SPA (tertakluk T&S).', ' 的奖励（须遵守条款）。'],
    lvT: ['Leave this unit?', 'Tinggalkan unit ini?', '要离开这个单位吗？'],
    lvP: ['It\u2019s open now, but the developer can sell it at any time. Your enquiry is free and takes about a minute.',
      'Unit ini terbuka sekarang, tetapi pemaju boleh menjualnya pada bila-bila masa. Pertanyaan anda percuma dan mengambil masa kira-kira seminit.',
      '此单位目前开放，但发展商随时可能售出。咨询免费，只需约一分钟。'],
    lvKeep: ['Keep my enquiry', 'Teruskan pertanyaan', '继续咨询'],
    lvGo: ['Leave', 'Tinggalkan', '离开']
  };
  var DIR = {   // compass words: [EN, BM, 中文]
    'north': ['North', 'Utara', '北'], 'south': ['South', 'Selatan', '南'], 'east': ['East', 'Timur', '东'], 'west': ['West', 'Barat', '西'],
    'north-east': ['North-east', 'Timur laut', '东北'], 'north-west': ['North-west', 'Barat laut', '西北'],
    'south-east': ['South-east', 'Tenggara', '东南'], 'south-west': ['South-west', 'Barat daya', '西南']
  };
  function lang() { var l = D.documentElement.getAttribute('data-np-lang'); return l === 'ms' ? 1 : l === 'zh' ? 2 : 0; }

  var ICON = {   // quiet line icons, grey (red is kept for the selection and the button)
    bed: '<path d="M3 19v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8M3 15h18M7 9V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2"/>',
    bath: '<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2zM6 12V6a2 2 0 0 1 3.5-1.3M7 19l-1 2M17 19l1 2"/>',
    car: '<path d="M5 17v-5l1.8-4.5A2 2 0 0 1 8.7 6h6.6a2 2 0 0 1 1.9 1.5L19 12v5M5 17h14M5 17v2M19 17v2M5 12h14"/><circle cx="8.5" cy="14.5" r=".6"/><circle cx="15.5" cy="14.5" r=".6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };

  // Sizes are CSS px × --k: laptops run the site at 90% zoom, so --k = 1/0.9 keeps the same size on screen
  // (reading text ≥ 14 px, small caps ≥ 12 px). The right side keeps the site's own look; only its sizing changes.
  var CSS = [
    '#unitInfoOverlay.npu-on{--k:1;--ink:#1F2421;--mute:#666D69;--line:#E2E4E0}',
    '#unitInfoOverlay.npu-on .unit-detail-info{display:none!important}',
    // the site animates every change on every element (body *{transition:all .3s}); inside our popup sizes land at once
    '#unitInfoOverlay.npu-on,#unitInfoOverlay.npu-on *{transition:none}',
    // laptop: the left side sets the height (never more than the window); the plan fills the rest of its column
    '#unitInfoOverlay.npu-on .unit-detail-modal{height:auto;min-height:min(100%,calc(560px*var(--k)));max-height:100%;overflow:hidden;display:flex}',
    '#unitInfoOverlay.npu-on .unit-detail-grid{flex:1;min-width:0;min-height:0;height:auto;grid-template-rows:minmax(0,1fr) auto;grid-template-areas:"info plan" "foot plan"}',
    '#unitInfoOverlay.npu-on.npu-noplan .unit-detail-modal{max-width:calc(520px*var(--k));min-height:0}',
    '#unitInfoOverlay.npu-on.npu-noplan .unit-detail-grid{grid-template-columns:minmax(0,1fr);grid-template-areas:"info" "foot"}',
    '#unitInfoOverlay.npu-on.npu-noplan .unit-detail-plan{display:none}',
    '#unitInfoOverlay.npu-on .unit-detail-plan{grid-area:plan;contain:size;min-height:0;min-width:0}',
    '#unitInfoOverlay.npu-on .unit-plan-frame{flex:1 1 0;min-height:0;max-height:none}',
    '#unitInfoOverlay.npu-on .unit-plan-frame img{max-width:100%;max-height:100%}',
    // the left side
    '.npu-info{grid-area:info;min-height:0;overflow-y:auto;padding:calc(26px*var(--k)) calc(30px*var(--k)) calc(14px*var(--k));color:var(--ink);font-family:inherit;line-height:1.45;text-align:left}',
    '.npu-steps{display:flex;align-items:center;gap:calc(10px*var(--k));list-style:none;margin:0;padding:0;font-size:calc(14px*var(--k));color:#80867F;white-space:nowrap}',
    '.npu-steps li{display:flex;align-items:center;gap:calc(7px*var(--k))}',
    '.npu-steps b{display:grid;place-items:center;width:calc(24px*var(--k));height:calc(24px*var(--k));border-radius:50%;border:1px solid var(--line);font-size:calc(14px*var(--k));font-weight:600;line-height:1}',
    '.npu-of{display:none;font-weight:400;color:#80867F}',
    '.npu-steps .npu-now{color:var(--ink);font-weight:600}',
    '.npu-steps .npu-now b{background:#D0021B;border-color:#D0021B;color:#fff}',
    '.npu-steps i{width:calc(14px*var(--k));height:1px;background:#C4C8C2}',
    '.npu-eyebrow{margin-top:calc(26px*var(--k));font-size:calc(12px*var(--k));font-weight:600;letter-spacing:.13em;text-transform:uppercase;color:#D0021B}',
    '.npu-id{margin-top:calc(4px*var(--k));font-size:calc(38px*var(--k));font-weight:600;letter-spacing:-.04em;line-height:1.15;color:var(--ink);overflow-wrap:anywhere}',
    '.npu-desc{margin-top:calc(6px*var(--k));font-size:calc(15px*var(--k));color:var(--mute)}',
    '.npu-sep{margin:0 .5em;color:#AEB3AD}',
    '.npu-pill{display:inline-flex;align-items:center;gap:calc(7px*var(--k));margin-top:calc(12px*var(--k));padding:calc(5px*var(--k)) calc(10px*var(--k));border-radius:calc(5px*var(--k));background:#ECF5EC;color:#167145;font-size:calc(14px*var(--k));font-weight:600;line-height:1.3}',
    '.npu-pill i{width:calc(7px*var(--k));height:calc(7px*var(--k));border-radius:50%;background:#167145}',
    // a Bumi unit: a red-tint tag like the site's own BUMI tag (only drawn for a Bumi unit; other units unchanged)
    '.npu-descb{display:flex;flex-wrap:wrap;align-items:center;column-gap:calc(10px*var(--k));row-gap:calc(6px*var(--k))}',
    '.npu-bumi{display:inline-flex;align-items:center;padding:calc(5px*var(--k)) calc(10px*var(--k));border-radius:calc(5px*var(--k));background:#FBEAEC;color:#B00018;font-size:calc(13px*var(--k));font-weight:700;letter-spacing:.06em;line-height:1.3;text-transform:uppercase;white-space:nowrap}',
    '.npu2-bumi{margin-top:calc(8px*var(--k))}',
    'html[data-np-lang="zh"] .npu-bumi{letter-spacing:.04em}',
    '.npu-price{margin-top:calc(24px*var(--k))}',
    '.npu-plbl{font-size:calc(12px*var(--k));font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--mute)}',
    '.npu-amt{margin-top:calc(2px*var(--k));font-size:calc(34px*var(--k));font-weight:600;letter-spacing:-.04em;line-height:1.25;color:var(--ink);font-variant-numeric:tabular-nums}',
    '.npu-amt small{font-size:calc(19px*var(--k));font-weight:500;letter-spacing:-.01em;margin-right:calc(5px*var(--k))}',
    '.npu-psub{margin-top:calc(4px*var(--k));font-size:calc(14px*var(--k));color:var(--mute)}',
    '.npu-rooms{display:flex;gap:calc(10px*var(--k));margin-top:calc(22px*var(--k));padding:calc(15px*var(--k)) 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}',
    '.npu-room{flex:1;min-width:0;display:grid;grid-template-columns:calc(22px*var(--k)) minmax(0,1fr);column-gap:calc(9px*var(--k));align-items:start;align-content:start}',   // numbers and labels each on one line even when a label wraps (BM)
    '.npu-room svg{grid-row:1/3;margin-top:calc(1px*var(--k));width:calc(22px*var(--k));height:calc(22px*var(--k));fill:none;stroke:#6F7870;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
    '.npu-room b{font-size:calc(19px*var(--k));font-weight:600;line-height:1.15;color:var(--ink)}',
    '.npu-room>span{font-size:calc(14px*var(--k));line-height:1.2;color:var(--mute);overflow-wrap:break-word}',
    '.npu-specs{margin:calc(14px*var(--k)) 0 0;padding:0}',
    '.npu-specs>div{display:flex;justify-content:space-between;align-items:baseline;gap:calc(18px*var(--k));padding:calc(8px*var(--k)) 0}',
    '.npu-specs dt{flex:none;font-size:calc(15px*var(--k));color:var(--mute);font-weight:400}',
    '.npu-specs dd{margin:0;min-width:0;font-size:calc(15px*var(--k));font-weight:600;color:var(--ink);text-align:right;overflow-wrap:break-word}',
    // the button, at the foot of the left side
    '.npu-foot{grid-area:foot;padding:calc(16px*var(--k)) calc(30px*var(--k)) calc(18px*var(--k));border-top:1px solid var(--line);background:#fff}',
    '.npu-cta{display:flex;align-items:center;justify-content:space-between;gap:calc(16px*var(--k));width:100%;min-height:calc(52px*var(--k));padding:calc(12px*var(--k)) calc(20px*var(--k));border:0;border-radius:calc(8px*var(--k));background:#D0021B;color:#fff;font-family:inherit;font-size:calc(16px*var(--k));font-weight:600;line-height:1.25;text-align:left;cursor:pointer}',
    '#unitInfoOverlay.npu-on .npu-cta{transition:background .15s}',
    '.npu-cta:hover{background:#A80016}',
    '.npu-cta svg{flex:none;width:calc(20px*var(--k));height:calc(20px*var(--k));fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.npu-note{margin-top:calc(9px*var(--k));font-size:calc(14px*var(--k));color:var(--mute);text-align:center}',
    // v1.11: scarcity (red, from the unit chart), the reward (the rewards' champagne gold), the leave question
    '.npu-hot{display:block;margin-top:calc(12px*var(--k));padding:calc(12px*var(--k)) calc(14px*var(--k));border:1px solid #E7DCD7;border-radius:calc(10px*var(--k));background:#fff;color:#3D3D3D;line-height:1.35}',   // v1.16
    '.npu-hot .npu-fl{display:inline-block;margin-right:calc(6px*var(--k));font-size:calc(17px*var(--k));line-height:1;vertical-align:-1px;animation:none}',   // v1.16: small, still, in the headline
    '.npu-hot-h{font-size:calc(16px*var(--k));font-weight:700;line-height:1.3;color:#B42318}',   // v1.16: sentence case
    '.npu-hot-p{margin-top:calc(3px*var(--k));font-size:calc(14px*var(--k));font-weight:500;line-height:1.45;color:#3D3D3D}',
    '#unitInfoOverlay.npu-hotlvl .npc-left-pill{display:none!important}',   // the banner already says the level count
    '@keyframes npuFlick{0%{transform:scale(1) rotate(-3deg)}50%{transform:scale(1.08) rotate(2deg)}100%{transform:scale(.96) rotate(4deg)}}',
    // the unit grid: a flame on the edge of a green unit that is one of the last few
    '#ofbWingsMount .ofb-wing-grid{overflow:visible!important}',
    // v1.15: the tiles overlap by 1 px (the site's margin:-1px 0 0 -1px), so each later tile covered the ring's right / bottom side.
    // The orange line is now a frame laid over the tile's own edge (2 px, all 4 sides), one layer below the flame and above every
    // tile; the tile itself is not lifted, so a neighbouring flame is never covered.
    '#ofbWingsMount .ofb-cell.green.npu-fire{position:relative;overflow:visible!important;box-shadow:0 4px 14px rgba(229,52,27,.22)}',   // the glow stays on the tile (as v1.14; hover unchanged)
    '#ofbWingsMount .ofb-cell.green.npu-fire::after{content:"";position:absolute;top:-1px;right:-1px;bottom:-1px;left:-1px;z-index:2;border:2px solid #F97316;border-radius:inherit;pointer-events:none}',
    // v1.14: the flame alone on the tile's top-right corner (no band; the ring above stays)
    '#ofbWingsMount .npu-fire-b{position:absolute;top:-13px;right:-9px;z-index:3;display:block;margin:0;padding:0;line-height:1;pointer-events:none}',
    '#ofbWingsMount .npu-fire-b i{font-size:24px;line-height:1;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}',
    '.npu-hot-tag{display:inline-block;margin-right:7px;padding:2px 7px;border-radius:5px;background:#E5341B;color:#fff;font-weight:800;letter-spacing:.04em}',
    '#ofbWingsMount .npu-lg b{font-weight:800}',
    '#ofbWingsMount .npu-fire-b i{font-style:normal;display:inline-block;transform-origin:50% 90%;animation:npuFlick 1.3s ease-in-out infinite alternate}',
    '#ofbWingsMount .npu-fire-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '#ofbWingsMount .npu-lg{font-weight:600;color:#C1121F}',
    '#ofbWingsMount .npu-lg i{font-style:normal;margin-right:6px}',
    '@media (prefers-reduced-motion:reduce){.npu-hot .npu-fl,#ofbWingsMount .npu-fire-b i{animation:none}}',
    '.npu-rwd{margin:0 0 calc(10px*var(--k));padding:calc(9px*var(--k)) calc(12px*var(--k));border:1px solid #E9D9A8;border-radius:calc(8px*var(--k));background:#FBF3DF;color:#2B2005;font-size:calc(14px*var(--k));line-height:1.4;text-align:center}',
    '.npu-rwd strong{color:#765A16;font-weight:700;white-space:nowrap}',
    '@media (min-width:900px){.npu-rwd{display:none}}',   // laptops: the reward card (conv) is in view beside the button
    '.npu-rwd.npu-rwd-off{display:none}',   // phones: hidden while the reward card itself is on screen
    '.npu-lv{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(20,22,21,.45)}',
    '.npu-lv>div{--k:1;width:min(100%,420px);padding:24px 24px 20px;border-radius:14px;background:#fff;box-shadow:0 18px 50px rgba(0,0,0,.25);text-align:left;color:var(--ink,#1F2421);font-family:inherit}',
    '.npu-lv .npu-lv-t{margin:0;font-size:20px;font-weight:700;line-height:1.3;color:#1F2421}',
    '.npu-lv p{margin:8px 0 0;font-size:15px;line-height:1.5;color:#3F4541}',
    '.npu-lv .npu-hot{margin-top:12px}',
    '.npu-lv-acts{display:flex;flex-direction:column;gap:8px;margin-top:18px}',
    '.npu-lv-acts button{min-height:48px;border-radius:8px;font-family:inherit;font-size:16px;font-weight:600;cursor:pointer}',
    '.npu-lv-keep{border:0;background:#D0021B;color:#fff}',
    '.npu-lv-keep:hover{background:#A80016}',
    '.npu-lv-go{border:1px solid #CFD3CE;background:#fff;color:#1F2421}',
    'html[data-np-lang="zh"] .npu-eyebrow,html[data-np-lang="zh"] .npu-plbl{letter-spacing:.04em}',
    // phones + tablets under 900 px (the site's own switch to one column): the plan sized to the screen, the button
    // stays at the bottom while scrolling
    '@media (max-width:899px){',
    ' #unitInfoOverlay.npu-on .unit-detail-modal{height:100%;min-height:0;max-height:100%;overflow-y:auto;display:block}',
    ' #unitInfoOverlay.npu-on.npu-noplan .unit-detail-modal{height:auto}',
    ' #unitInfoOverlay.npu-on .unit-detail-grid{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto 1fr;grid-template-areas:"info" "plan" "foot";min-height:100%}',
    ' .npu-info{overflow:visible;padding:20px 20px 22px}',
    ' .npu-steps{padding-right:44px}',
    ' .npu-eyebrow{margin-top:20px}',
    ' .npu-id{font-size:32px}',
    ' .npu-amt{font-size:30px}',
    ' #unitInfoOverlay.npu-on .unit-detail-plan{contain:none;align-self:start}',
    ' #unitInfoOverlay.npu-on .unit-plan-frame{flex:none;width:100%;min-height:0;aspect-ratio:var(--npu-ar,3/4);max-height:62vh;max-height:62svh}',
    ' .npu-foot{position:sticky;bottom:0;z-index:5;align-self:end;padding:12px 20px 14px;box-shadow:0 -6px 16px rgba(0,0,0,.05)}',
    '}',
    // narrow phones: one step label, "1 Unit details of 2" (BM is longer)
    '@media (max-width:480px){',
    ' .npu-steps:not(.npu-steps2)>i,.npu-steps:not(.npu-steps2)>li~li,.npu-steps2>i,.npu-steps2>li:first-child{display:none}',
    ' .npu-of{display:inline}',
    '}'
  ].join('\n');

  // Step 2 "Your details": the site's own form, restyled; our steps line, title and unit card on top, our note under the
  // button. Doubled class: the bigger-text sheet's rules are stronger than one class.
  var CSS2 = [
    '#reservationOverlay.npu-on2{--k:1;--ink:#1F2421;--mute:#666D69;--line:#E2E4E0;padding:calc(12px*var(--k))}',
    '#reservationOverlay.npu-on2,#reservationOverlay.npu-on2 *{transition:none}',
    '#reservationOverlay.npu-on2 .ofb-modal{width:min(100%,calc(560px*var(--k)));max-width:none;max-height:100%;overflow-y:auto;padding:calc(26px*var(--k)) calc(32px*var(--k)) calc(24px*var(--k));border-radius:calc(16px*var(--k));text-align:left}',
    '#reservationOverlay.npu-on2 .ofb-step-pill,#reservationOverlay.npu-on2 .ofb-modal-eyebrow,#reservationOverlay.npu-on2 .reserve-summary,#reservationOverlay.npu-on2 .ofb-modal-back{display:none!important}',
    '#reservationOverlay.npu-on2 .modal-close-x{top:calc(35px*var(--k) - 18px);right:calc(20px*var(--k))}',
    '.npu2{color:var(--ink);font-family:inherit;line-height:1.45}',
    '.npu2 .npu-steps{padding-right:calc(44px*var(--k))}',
    '.npu-done button{display:flex;align-items:center;gap:calc(7px*var(--k));padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer}',
    '.npu-done button:hover{color:#D0021B}',
    '.npu-steps .npu-done b{background:#ECF5EC;border-color:#ECF5EC;color:#167145}',
    '.npu-done svg{width:calc(13px*var(--k));height:calc(13px*var(--k));fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}',
    '.npu2-title{margin-top:calc(22px*var(--k));font-size:calc(28px*var(--k));font-weight:600;letter-spacing:-.03em;line-height:1.2;color:var(--ink)}',
    '.npu2-sub{margin-top:calc(6px*var(--k));font-size:calc(15px*var(--k));color:var(--mute)}',
    '.npu2-card{display:flex;justify-content:space-between;align-items:flex-start;gap:calc(16px*var(--k));margin:calc(20px*var(--k)) 0 calc(22px*var(--k));padding:calc(16px*var(--k)) calc(18px*var(--k));border:1px solid var(--line);border-radius:calc(12px*var(--k));background:#FAFAF8}',
    '.npu2-main{min-width:0}',
    '.npu2-id{font-size:calc(20px*var(--k));font-weight:600;letter-spacing:-.02em;line-height:1.2;color:var(--ink);overflow-wrap:anywhere}',
    '.npu2-desc,.npu2-meta{margin-top:calc(3px*var(--k));font-size:calc(14px*var(--k));color:var(--mute)}',
    '.npu2-desc npu-o,.npu2-meta npu-o{white-space:nowrap}',   // "1,119 sq ft", "Level 28" stay on one line
    '.npu2-side{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:calc(6px*var(--k));text-align:right}',
    '.npu2-amt{font-size:calc(20px*var(--k));font-weight:600;letter-spacing:-.02em;line-height:1.2;color:var(--ink);font-variant-numeric:tabular-nums}',
    '.npu2-amt small{font-size:calc(14px*var(--k));font-weight:500;margin-right:calc(3px*var(--k))}',
    '.npu2-change{padding:0;border:0;background:none;font:inherit;font-size:calc(14px*var(--k));font-weight:600;color:#D0021B;text-decoration:underline;text-underline-offset:3px;cursor:pointer}',
    // the site's own form, restyled
    '#reservationOverlay.npu-on2.npu-on2 .ofb-modal-form{gap:calc(16px*var(--k))}',
    '#reservationOverlay.npu-on2.npu-on2 .ofb-modal-form label{gap:calc(8px*var(--k));font-size:calc(14px*var(--k));font-weight:600;letter-spacing:0;text-transform:none;color:var(--ink)}',
    '#reservationOverlay.npu-on2.npu-on2 .ofb-modal-form input:not([type=checkbox]){height:calc(50px*var(--k));padding:0 calc(16px*var(--k));border:1px solid #CFD3CE;border-radius:calc(10px*var(--k));font-size:calc(16px*var(--k));font-weight:400;color:var(--ink);background:#fff}',
    '#reservationOverlay.npu-on2.npu-on2 .ofb-modal-form input:not([type=checkbox]):focus{border-color:#D0021B;box-shadow:0 0 0 3px rgba(208,2,27,.12)}',
    '#reservationOverlay.npu-on2.npu-on2 .ofb-modal-form input::placeholder{color:#9AA09B}',
    '#reservationOverlay.npu-on2.npu-on2 .ofb-modal-check{gap:calc(12px*var(--k))!important;font-size:calc(14px*var(--k))!important;font-weight:400!important;line-height:1.5;color:#3D3D3D}',
    '#reservationOverlay.npu-on2.npu-on2 .ofb-modal-check input{width:calc(20px*var(--k));height:calc(20px*var(--k));margin-top:calc(1px*var(--k));accent-color:#D0021B;cursor:pointer}',
    '#reservationOverlay.npu-on2.npu-on2 .ofb-modal-check a{color:#D0021B}',
    '#reservationOverlay.npu-on2.npu-on2 form .ofb-modal-cta{display:flex;align-items:center;justify-content:space-between;gap:calc(16px*var(--k));min-height:calc(52px*var(--k));margin-top:calc(22px*var(--k));padding:calc(12px*var(--k)) calc(20px*var(--k));border-radius:calc(8px*var(--k));background:#D0021B;box-shadow:none;font-size:calc(16px*var(--k));font-weight:600;text-align:left}',
    '#reservationOverlay.npu-on2.npu-on2 form .ofb-modal-cta:hover{background:#A80016}',
    '#reservationOverlay.npu-on2 form .ofb-modal-cta::after{content:"";flex:none;width:calc(20px*var(--k));height:calc(20px*var(--k));background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%271.8%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M5 12h14M13 6l6 6-6 6%27/%3E%3C/svg%3E") center/contain no-repeat}',
    '#reservationOverlay.npu-on2 form .ofb-modal-cta:disabled::after{display:none}',
    '.npu2-note{margin-top:calc(9px*var(--k));font-size:calc(14px*var(--k));color:var(--mute);text-align:center}',
    // phones + tablets: a full-height sheet that scrolls
    '@media (max-width:899px){',
    ' #reservationOverlay.npu-on2{padding:8px}',
    ' #reservationOverlay.npu-on2 .ofb-modal{width:100%;height:100%;padding:20px 20px 22px;border-radius:16px}',
    ' #reservationOverlay.npu-on2 .modal-close-x{top:12px;right:12px}',
    ' .npu2-title{margin-top:18px;font-size:26px}',
    ' #reservationOverlay.npu-on2.npu-on2 .ofb-modal-form input:not([type=checkbox]){font-size:16px}',   // 16 px: phones don't zoom into the field
    '}',
    // phones: with a price, it moves under the unit's details and "Change" sits opposite it
    '@media (max-width:480px){',
    ' .npu2-card:not(.npu2-noprice){flex-direction:column;gap:calc(10px*var(--k))}',
    ' .npu2-card:not(.npu2-noprice) .npu2-side{flex-direction:row;align-items:baseline;justify-content:space-between;width:100%;padding-top:calc(10px*var(--k));border-top:1px solid var(--line)}',
    '}'
  ].join('\n');

  var ov, grid, plan, img, info, foot, made = false, ro, ro2, rnote, keep = null, FIELDS = ['rfName', 'rfPhone', 'rfEmail'];

  function el(tag, cls) { var e = D.createElement(tag); if (cls) e.className = cls; return e; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function num(n) { return Number(n).toLocaleString('en-MY'); }
  // A fixed word of ours, written in the visitor's language. It sits in its own tag with data-np-skip (a tag the switcher
  // never treats as part of a sentence), and a language change only rewrites its text in place, so the switcher never
  // reads our BM / 中文 as new English.
  function txt(k, v, L) {
    var s = T[k][L];
    if (v) {
      s = s.replace(/\{(\w)\}/g, function (m, x) { return v[x]; });
      if (v.lots) s = s.replace(/\bLots\b/g, T.lots[L]);   // "RB1 · Lots 2–56" → "RB1 · Lot 2–56" / "RB1 · 地段 2–56"
      if (v.lots) s = s.replace(/\bRetail\b/g, T.retail[L]).replace(/\bBusiness Suites\b/g, T.suites[L]);   // "A · Retail" → "A · Runcit" / "A · 零售"
      if (v.dir) s = DIR[v.dir][L];
    }
    return s;
  }
  function own(k, vars) {
    return '<npu-o data-np-skip data-npu-t="' + k + '"' + (vars ? ' data-npu-v="' + esc(JSON.stringify(vars)) + '"' : '') + '>' + esc(txt(k, vars, lang())) + '</npu-o>';
  }
  // the unit's own words: plain English, translated by the site's switcher as today (own element, so each piece is its own key)
  function val(s) { return '<npu-w>' + esc(s) + '</npu-w>'; }
  function paint(root) {
    var L = lang();
    Array.prototype.forEach.call(root.querySelectorAll('[data-npu-t]'), function (e) {
      var v = e.getAttribute('data-npu-v'), s = txt(e.getAttribute('data-npu-t'), v ? JSON.parse(v) : null, L);
      if (e.childNodes.length === 1 && e.firstChild.nodeType === 3) { if (e.firstChild.nodeValue !== s) e.firstChild.nodeValue = s; }
      else e.textContent = s;
    });
  }
  // empty, 0, a dash, or the words null / undefined (two listings carry the word "null" as a layout)
  function filled(v) { if (v == null) return ''; v = String(v).trim(); return /^(0|-|—|–|n\/?a|null|undefined)?$/i.test(v) ? '' : v; }
  function rx(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  // v1.11: scarcity from the developer's unit chart (BD), only when true and scarce; '' otherwise
  function hotFacts(u, typeOnly) { var l = hotList(u, typeOnly); return l.length ? l[0] : null; }
  // every true scarcity fact for a green unit on the level being shown: the level (open <= 25% of 4+), the layout (<= 5 open)
  function hotList(u, typeOnly) {
    var out = [];
    try {
      /* globals from the page: BD, ofbCurrentBlock, currentFloor */
      if (!u || u.status !== 'green' || typeof BD !== 'object') return out;
      var all = function (lv) { var a = []; (lv && lv.wings || []).forEach(function (w) { (w.units || []).forEach(function (x) { a.push(x); }); }); return a; };
      var lv = BD[ofbCurrentBlock] && BD[ofbCurrentBlock][currentFloor], here = all(lv), open = here.filter(function (x) { return x.status === 'green'; }).length;
      if (!typeOnly && here.length >= 4 && open >= 1 && open * 4 <= here.length) out.push({ k: 'hotLvl', v: { a: open, b: here.length } });
      else if (!typeOnly && here.length >= 4 && open >= 1 && BD[ofbCurrentBlock]) {   // v1.13: a best-selling floor of this tower
        var shares = Object.keys(BD[ofbCurrentBlock]).map(function (k) { var a = all(BD[ofbCurrentBlock][k]); return a.length >= 4 ? (a.length - a.filter(function (x) { return x.status === 'green'; }).length) / a.length : -1; }).filter(function (x) { return x >= 0; }).sort(function (a, b) { return b - a; });
        var mine = (here.length - open) / here.length;
        if (shares.length >= 8 && mine >= 0.6 && mine >= shares[Math.max(0, Math.ceil(shares.length / 4) - 1)]) out.push({ k: 'hotTop', v: { a: open, b: here.length } });
      }
      var t = String(u.type || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (t) {
        var n = 0, tot = 0;
        Object.keys(BD).forEach(function (b) { Object.keys(BD[b]).forEach(function (l) { all(BD[b][l]).forEach(function (x) {
          if (String(x.type || '').replace(/\s+/g, ' ').trim().toLowerCase() === t) { tot++; if (x.status === 'green') n++; }
        }); }); });
        if (n >= 1 && n <= 5 && n * 2 <= tot) out.push(n === 1 ? { k: 'hotType1' } : { k: 'hotType', v: { a: n } });   // v1.12: and at least half sold
      }
    } catch (e) {}
    return out;
  }
  // the banner: a big flame, "Last few left", then the true facts ("Only 3 of 16 left on this level · Last 4 units of this layout open")
  // v1.18: the level by its own name, else the page's setting
  function hotWhere() {
    try {
      var lv = BD[ofbCurrentBlock][currentFloor], n = String(lv && lv.displayName || currentFloor).replace(/\s+/g, ' ').trim();
      return /\s[\u2013-]\s.*\bfloor\b/i.test(n) ? 'hotAny' : /\brow\b/i.test(n) ? 'hotRow' : /\bblock\b/i.test(n) ? 'hotBlk' : /^type\b/i.test(n) ? 'hotAny' : /\b(floor|ground|mezzanine|basement)\b/i.test(n) ? 'hotFlr' : /\blevel\b/i.test(n) || levelWord(ofbCurrentBlock) !== 'row' ? 'hotLvl' : 'hotRow';
    } catch (e) { return 'hotLvl'; }
  }
  function hotLine(u) {
    var l = hotList(u);
    if (!l.length) return '';
    return '<div class="npu-hot"><div class="npu-hot-h"><span class="npu-fl" aria-hidden="true">\ud83d\udd25</span>' + own('hotH') + '</div><div class="npu-hot-p">' +   // v1.16: no HOT sticker
      l.map(function (h) { return own(h.k === 'hotLvl' ? hotWhere() : h.k, h.v); }).join('<span class="npu-sep">·</span>') + '</div></div>';
  }
  // the unit grid: a flame on each green unit that is one of the last few (same facts), and a legend line
  function fireGrid() {
    try {
      var mount = D.getElementById('ofbWingsMount'); if (!mount || typeof BD !== 'object') return;
      var lv = BD[ofbCurrentBlock] && BD[ofbCurrentBlock][currentFloor]; if (!lv) return;
      var byNo = {}; (lv.wings || []).forEach(function (w) { (w.units || []).forEach(function (x) { byNo[String(x.unitNo)] = x; }); });
      Array.prototype.forEach.call(mount.querySelectorAll('.ofb-wing'), function (wing) {
        var any = false;
        Array.prototype.forEach.call(wing.querySelectorAll('.ofb-cell.green'), function (c) {
          var m = /openUnitInfo\('([^']*)'\)/.exec(c.getAttribute('onclick') || ''), u = m && byNo[m[1]], hot = !!u && hotList(u).length > 0;
          var b = c.querySelector('.npu-fire-b');
          if (hot && !b) {
            c.classList.add('npu-fire');
            b = D.createElement('span'); b.className = 'npu-fire-b'; b.setAttribute('aria-hidden', 'true'); b.innerHTML = '<i>\ud83d\udd25</i>'; c.appendChild(b);   // v1.14: the flame only
            var sr = D.createElement('span'); sr.className = 'npu-fire-sr'; sr.innerHTML = own('hotH'); c.appendChild(sr);
          } else if (!hot && b) { c.classList.remove('npu-fire'); b.parentNode.removeChild(b); var s2 = c.querySelector('.npu-fire-sr'); if (s2) s2.parentNode.removeChild(s2); }
          if (hot) any = true;
        });
        var lg = wing.querySelector('.ofb-legend'), mine = lg && lg.querySelector('.npu-lg');
        if (lg && any && !mine) { var it = D.createElement('div'); it.className = 'ofb-legend-item npu-lg'; it.innerHTML = '<i aria-hidden="true">\ud83d\udd25</i>' + own('hotH'); lg.appendChild(it); }   // v1.14: no "HOT" word
        else if (mine && !any) mine.parentNode.removeChild(mine);
      });
    } catch (e) {}
  }
  // v1.11: the project's reward, as the page's own reward band states it ("Worth RM 5,500"); '' when the page has none
  function rewardLine() {
    try {
      var v = D.querySelector('.rw-band .rw-value'), m = v && /RM\s?[\d,]+/.exec(v.textContent);
      if (!m) return '';
      var amt = m[0].replace(/RM\s?/, 'RM ');
      return '<div class="npu-rwd" data-np-skip>' + own('rwdA') + '<strong>' + esc(amt) + '</strong>' + own('rwdB') + '</div>';
    } catch (e) { return ''; }
  }
  // v1.11: the reward line by the button shows only while the reward card itself (the conversion layer's) is out of view
  var rio = null, rtimer = 0;
  function watchReward() {
    try {
      if (rio) { rio.disconnect(); rio = null; } clearTimeout(rtimer);
      var line = foot.querySelector('.npu-rwd'), tries = 0;
      if (!line || !window.IntersectionObserver) return;
      (function find() {
        var card = ov.querySelector('.npc-rw');
        if (!card) { if (++tries < 12) rtimer = setTimeout(find, 150); return; }
        var fh = Math.round(foot.getBoundingClientRect().height) || 0;
        rio = new IntersectionObserver(function (es) {
          var e = es[es.length - 1]; line.classList.toggle('npu-rwd-off', e.isIntersecting && e.intersectionRatio >= 0.5);
        }, { rootMargin: '0px 0px -' + fh + 'px 0px', threshold: [0, 0.5, 1] });
        rio.observe(card);
      })();
    } catch (e) {}
  }
  function render() {
    /* globals from the site's own script: currentUnit, ofbCurrentBlock, currentFloor, towerLabel */
    var u = currentUnit;
    if (!u || typeof towerLabel !== 'function') throw new Error('no unit');
    var unitNo = D.getElementById('uiId').textContent.replace(/\s+/g, ' ').trim() || String(u.unitNo);
    var price = Number(u.price) > 0 ? Number(u.price) : 0, sqft = Number(u.sqft) > 0 ? Number(u.sqft) : 0;
    var bumi = !!u.bumiOnly;   // the site's own test for its BUMI tag

    // position · level ("Level 28" for a code like 28 / 23A / G; a name like "First Floor" as it is)
    var fl = filled(currentFloor), desc = [val(filled(u.position) || 'Intermediate')];   // the site's own default
    if (fl) desc.push(/^([0-9]{1,3}[A-Za-z]?|[A-Za-z]{1,2}[0-9]{0,2})$/.test(fl) ? own('level', { n: fl }) : val(fl));

    // rooms: only the ones with a value
    var rooms = [];
    [['bed', u.bedrooms], ['bath', u.bathrooms], ['car', u.carpark]].forEach(function (c) {
      var v = filled(c[1]);
      if (v) rooms.push('<div class="npu-room"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[c[0]] + '</svg><b>' +
        (/[A-Za-z]/.test(v) ? val(v) : esc(v)) + '</b><span>' + own(v === '1' ? c[0] + '1' : c[0]) + '</span></div>');
    });

    // details: layout, facing, view (without the facing again), row / block, built-up when there is no price line
    var specs = [], lay = filled(u.type), face = filled(u.face), vt = filled(u.viewType);
    if (lay) specs.push(['layout', val(lay)]);
    var dir = face && DIR[face.toLowerCase()] ? face.toLowerCase() : null;
    if (face) specs.push(['facing', dir ? own('dir', { dir: dir }) : val(face)]);
    if (vt && face) {
      var f = rx(face);
      // "East-facing · Jalan …", "West · Faces Parcel 2", "West Facing", "Batu Caves View (North)": the facing word goes;
      // a name that only starts with it ("North Row (Jalan Haruan 5/8)", "South-Facing Commercial Frontage") stays
      vt = vt.replace(new RegExp('^\\s*' + f + '([- ]facing)?(\\s*[·|,]\\s*|\\s+-\\s+)', 'i'), '')
             .replace(new RegExp('\\s*\\(\\s*' + f + '\\s*\\)\\s*$', 'i'), '')
             .replace(new RegExp('^\\s*' + f + '([- ]facing)?\\s*$', 'i'), '').trim();
    }
    // "Row RB1 · Lots 2–56" → Row: RB1 · Lots 2–56 · "Block A" → Block: A · "Row 1 · Lots 1–23" stays whole (a bare number reads oddly)
    // v1.8: "Tower · K Residence" → Tower: K Residence; no View row that only repeats the block's name; no Block row when the
    // position line above already shows the same name (fl = the level)
    var blk = filled(towerLabel(ofbCurrentBlock)), same = function (a, b) { return !!a && !!b && a.replace(/\s+/g, ' ').toLowerCase() === b.replace(/\s+/g, ' ').toLowerCase(); };
    if (vt && !same(vt, blk)) specs.push(['view', val(vt)]);
    var bd = /^(Row|Block|Tower|Phase|Building)\s*\u00b7\s*(\S.*)$/i.exec(blk),
        bm = /^(Row|Block|Tower|Phase)\s+([A-Za-z].*)$/i.exec(blk), bw = /^(Row|Block|Tower|Phase|Building)\b/i.exec(blk);
    if (blk && !same(fl, blk)) specs.push(bd ? [bd[1].toLowerCase(), own('raw', { n: bd[2], lots: 1 })]
      : bm ? [bm[1].toLowerCase(), own('raw', { n: bm[2], lots: 1 })] : [bw ? bw[1].toLowerCase() : 'block', val(blk)]);
    if (sqft && !price) specs.push(['size', own('sqft', { n: num(sqft) })]);

    info.innerHTML =
      '<ol class="npu-steps"><li class="npu-now"><b>1</b>' + own('step1') + '<span class="npu-of">' + own('of2') + '</span></li><i></i><li><b>2</b>' + own('step2') + '</li></ol>' +
      '<div class="npu-eyebrow">' + own('sel') + '</div>' +
      '<div class="npu-id" data-np-skip translate="no">' + esc(unitNo) + '</div>' +
      (bumi ? '<div class="npu-desc npu-descb"><span>' + desc.join('<span class="npu-sep">·</span>') + '</span><span class="npu-bumi">' + own('bumi') + '</span></div>'
            : '<div class="npu-desc">' + desc.join('<span class="npu-sep">·</span>') + '</div>') +
      '<div class="npu-pill"><i></i>' + own('avail') + '</div>' + hotLine(u) +
      (price ? '<div class="npu-price"><div class="npu-plbl">' + own('price') + '</div><div class="npu-amt" data-np-skip><small>RM</small>' + num(price) + '</div>' +
        '<div class="npu-psub">' + (sqft ? own('psf', { n: num(Math.round(price / sqft)) }) + '<span class="npu-sep">·</span>' + own('bu', { n: num(sqft) }) : '') + '</div></div>' : '') +
      (rooms.length ? '<div class="npu-rooms">' + rooms.join('') + '</div>' : '') +
      '<dl class="npu-specs">' + specs.map(function (s) { return '<div><dt>' + own(s[0]) + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl>';
    ov.classList.toggle('npu-hotlvl', hotList(u).some(function (h) { return h.k === 'hotLvl'; }));
    foot.innerHTML = rewardLine() + '<button type="button" class="npu-cta">' + own('cta') + '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON.arrow + '</svg></button>' +
      '<div class="npu-note">' + own('note') + '</div>';
    watchReward();

    var hasPlan = !!(img.getAttribute('src') && img.style.display !== 'none');
    ov.classList.toggle('npu-noplan', !hasPlan);
    var z = parseFloat(getComputedStyle(D.documentElement).zoom) || 1;
    ov.style.setProperty('--k', String(Math.round(1 / z * 10000) / 10000));
    ov.classList.add('npu-on');
    info.scrollTop = 0;
    var m = ov.querySelector('.unit-detail-modal'); if (m) m.scrollTop = 0;
    ratio();
  }
  // phones and tablets: the plan's box takes the drawing's own shape, up to 62% of the screen
  function ratio() {
    try {
      if (img.naturalWidth && img.naturalHeight) ov.style.setProperty('--npu-ar', img.naturalWidth + ' / ' + img.naturalHeight);
      else ov.style.removeProperty('--npu-ar');
    } catch (e) {}
  }

  function off() {
    try {
      if (ov) { ov.classList.remove('npu-on', 'npu-noplan'); ['--k', '--npu-ar'].forEach(function (p) { ov.style.removeProperty(p); }); }
      [info, foot].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); });
      made = false;
    } catch (e) {}
  }

  // "RM 0" never shows in Step 2 or on the on-page receipt either
  function hideZeroPrice() {
    try {
      var u = currentUnit, rf = D.getElementById('rfPriceSummary');
      if (rf) rf.style.display = u && Number(u.price) > 0 ? '' : 'none';
    } catch (e) {}
  }
  // Step 2: our steps line, title and unit card on top of the site's own form, our note under its button
  function render2() {
    var u = currentUnit;
    if (!u) throw new Error('no unit');
    var unitNo = (D.getElementById('uiId').textContent || '').replace(/\s+/g, ' ').trim() || String(u.unitNo);
    var price = Number(u.price) > 0 ? Number(u.price) : 0, sqft = Number(u.sqft) > 0 ? Number(u.sqft) : 0;
    var fl = filled(currentFloor), desc = [val(filled(u.position) || 'Intermediate')];
    if (fl) desc.push(/^([0-9]{1,3}[A-Za-z]?|[A-Za-z]{1,2}[0-9]{0,2})$/.test(fl) ? own('level', { n: fl }) : val(fl));
    var bumi = !!u.bumiOnly;
    var meta = [], lay = filled(u.type);
    if (lay) meta.push(val(lay));
    if (sqft) meta.push(own('sqft', { n: num(sqft) }));
    ro2.innerHTML =
      '<ol class="npu-steps npu-steps2"><li class="npu-done"><button type="button" class="npu-back"><b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></b>' + own('step1') + '</button></li><i></i>' +
        '<li class="npu-now"><b>2</b>' + own('step2') + '<span class="npu-of">' + own('of2') + '</span></li></ol>' +
      '<div class="npu2-title">' + own('title2') + '</div>' +
      '<div class="npu2-sub">' + own('sub2') + '</div>' +
      '<div class="npu2-card' + (price ? '' : ' npu2-noprice') + '"><div class="npu2-main"><div class="npu2-id" data-np-skip translate="no">' + esc(unitNo) + '</div>' +
        '<div class="npu2-desc">' + desc.join('<span class="npu-sep">·</span>') + '</div>' +
        (meta.length ? '<div class="npu2-meta">' + meta.join('<span class="npu-sep">·</span>') + '</div>' : '') +
        (bumi ? '<div class="npu-bumi npu2-bumi">' + own('bumi') + '</div>' : '') + hotLine(u) + '</div>' +
        (price ? '<div class="npu2-side"><div class="npu2-amt" data-np-skip><small>RM</small>' + num(price) + '</div></div>' : '') + '</div>';   // v1.10: no "Change" link
    var z = parseFloat(getComputedStyle(D.documentElement).zoom) || 1;
    ro.style.setProperty('--k', String(Math.round(1 / z * 10000) / 10000));
    ro.classList.add('npu-on2');
    var m = ro.querySelector('.ofb-modal'); if (m) m.scrollTop = 0;
  }
  function off2() {
    try {
      if (ro) { ro.classList.remove('npu-on2'); ro.style.removeProperty('--k'); }
      [ro2, rnote].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); });
    } catch (e) {}
  }

  function hideZeroReceipt() {
    try {
      var rp = D.getElementById('receiptPrice'), row = rp && rp.closest('.receipt-detail'), t = rp ? rp.textContent.trim() : '';
      if (row) row.style.display = /^RM\s*0(\.0+)?$/.test(t) || t === '-' ? 'none' : '';
    } catch (e) {}
  }

  // v1.5. Not about the popup, so these run even if the popup is not one we know.
  // The site's own pop-up messages: [EN (null = the site's words), BM, 中文]
  var ALERT = {
    'Please fill in your name, email, and phone number.': [null, 'Sila isi nama, e-mel dan nombor telefon anda.', '请填写您的姓名、电邮和电话号码。'],
    'Please fill in your name, phone number, and email address.': [null, 'Sila isi nama, nombor telefon dan alamat e-mel anda.', '请填写您的姓名、电话号码和电邮地址。'],
    'Please enter a valid email address.': [null, 'Sila masukkan alamat e-mel yang sah.', '请输入有效的电邮地址。'],
    'Please agree to the Privacy Notice (PDPA) to continue.': [null, 'Sila bersetuju dengan Notis Privasi (PDPA) untuk meneruskan.', '请同意隐私声明（PDPA）以继续。'],
    'Please fill in all fields.': [null, 'Sila isi semua ruangan.', '请填写所有栏位。'],
    'Please enter your full name.': [null, 'Sila masukkan nama penuh anda.', '请输入您的全名。'],
    'Please enter your phone number.': [null, 'Sila masukkan nombor telefon anda.', '请输入您的电话号码。'],
    'Please acknowledge the enquiry only and final availability, pricing, promotions terms.': [null, 'Sila akui bahawa ini hanyalah pertanyaan, dan status unit, harga serta promosi yang muktamad tertakluk kepada pengesahan.', '请确认这只是询问，最终的单位供应、价格及优惠均以确认为准。'],
    'This unit is no longer available.': [null, 'Unit ini tidak lagi tersedia.', '此单位已不可选。'],
    'You have already submitted a reservation for this unit. Our team will be in touch.': ['You have already sent an enquiry for this unit. The developer\u2019s sales representative will be in touch.', 'Anda telah menghantar pertanyaan untuk unit ini. Wakil jualan pemaju akan menghubungi anda.', '您已就此单位提交询问。发展商的销售代表将与您联系。'],
    'Too many reservation attempts. Please contact us directly via WhatsApp or phone.': ['Too many enquiries sent. Please contact us directly via WhatsApp or phone.', 'Terlalu banyak pertanyaan dihantar. Sila hubungi kami terus melalui WhatsApp atau telefon.', '提交的询问过多。请直接通过 WhatsApp 或电话联系我们。'],
    'Something went wrong. Please try again.': [null, 'Ada masalah berlaku. Sila cuba lagi.', '出现问题，请重试。']
  };
  // A phone's level row: the tilted sold-out stamp moves to the right, off the level's name and count. Laptops stay as they are.
  var CSS3 = '@media (max-width:479px){.ofb-floor-row-available.zero{left:auto!important;right:8px!important;transform:translateY(-50%) rotate(-5deg)!important;white-space:nowrap!important}}' +
    '@media (max-width:359px){.ofb-floor-row-available.zero{font-size:15px!important;padding:5px 10px!important;top:auto!important;bottom:6px!important;transform:rotate(-5deg)!important}}';
  function tidy() {
    try { var st = el('style'); st.id = 'npu-css3'; st.textContent = CSS3; D.head.appendChild(st); } catch (e) {}
    // a unit saved with no layout prints the word "null" in its box: blank, like the other units with no layout
    try {
      /* globals from the page: BD */
      Object.keys(BD).forEach(function (b) { Object.keys(BD[b]).forEach(function (l) { (BD[b][l].wings || []).forEach(function (w) { (w.units || []).forEach(function (u) {
        if (u.type == null || /^\s*null\s*$/i.test(String(u.type))) u.type = '';
      }); }); }); });
    } catch (e) {}
    // a block that is not open yet: enquiry wording
    try {
      wrap('renderFloorList', function () {
        Array.prototype.forEach.call(D.querySelectorAll('#ofbFloorList .ofb-empty div'), function (e) {
          if (/open for booking yet/.test(e.textContent)) e.textContent = 'This tower isn\'t open for enquiries yet \u2014 please check back later.';
        });
      });
    } catch (e) {}
    try {
      var al = window.alert;
      window.alert = function (m) { var a = ALERT[m]; return al.call(window, a ? a[lang()] || m : m); };
    } catch (e) {}
  }

  function wrap(name, after) {
    var f = window[name];
    if (typeof f !== 'function' || f.__npu) return false;
    var w = function () { var r = f.apply(this, arguments); after(); return r; };
    w.__npu = 1; window[name] = w; return true;
  }

  function start() {
    ov = D.getElementById('unitInfoOverlay');
    grid = ov && ov.querySelector('.unit-detail-modal .unit-detail-grid');
    plan = grid && grid.querySelector('.unit-detail-plan');
    img = D.getElementById('unitPlanImg');
    var siteInfo = grid && grid.querySelector('.unit-detail-info'), siteCta = siteInfo && siteInfo.querySelector('.ofb-modal-cta');
    // only on the popup we know: its two columns, the plan picture, the site's button, the unit number and the functions
    if (!grid || !plan || !img || !siteInfo || !siteCta || !D.getElementById('uiId') ||
        typeof window.openUnitInfo !== 'function' || typeof window.openReservationForm !== 'function') return;
    var st = el('style'); st.id = 'npu-css'; st.textContent = CSS; D.head.appendChild(st);
    info = el('div', 'npu-info'); foot = el('div', 'npu-foot');
    foot.addEventListener('click', function (e) { if (e.target.closest('.npu-cta')) siteCta.click(); });
    img.addEventListener('load', ratio);
    wrap('openUnitInfo', function () {
      try {
        if (!ov.classList.contains('open')) return;   // the site found no such unit and opened nothing
        if (!made) { grid.insertBefore(info, plan); grid.appendChild(foot); made = true; }
        render();
      } catch (e) { off(); }
    });
    // Step 2, only on the form we know (its box, summary, form, button and the way back); else it stays the site's
    ro = D.getElementById('reservationOverlay');
    var rm = ro && ro.querySelector('.ofb-modal'), rsum = rm && rm.querySelector('.reserve-summary'), rform = rm && rm.querySelector('#ebookingForm'),
        rcta = rform && rform.querySelector('.ofb-modal-cta'), rback = rm && rm.querySelector('.ofb-modal-back');
    var step2 = !!(rm && rsum && rform && rcta && rback && D.getElementById('rfName') && D.getElementById('rfConsent'));
    if (step2) {
      var st2 = el('style'); st2.id = 'npu-css2'; st2.textContent = CSS2; D.head.appendChild(st2);
      ro2 = el('div', 'npu2'); rnote = el('div', 'npu2-note');
      // "Change" closes the popup (as a click outside it does) so the visitor picks another unit where they left the page;
      // what they typed comes back in the next unit's form (kept in this page view only). "Unit details" goes back to step 1.
      ro2.addEventListener('click', function (e) {
        if (e.target.closest('.npu2-change')) {
          keep = FIELDS.map(function (id) { return D.getElementById(id).value; });
          if (typeof window.closeReservation === 'function') window.closeReservation(); else { ro.classList.remove('open'); D.body.style.overflow = ''; }
        } else if (e.target.closest('.npu-back')) rback.click();
      });
      // v1.11: one gentle question the first time the visitor closes the form (the X or a click outside; not Esc, and never
      // after sending: the site closes the form itself then). Leave is always one tap.
      var asked = false, lv = null;
      var ga = function (a) { try { if (typeof window.gtag === 'function') window.gtag('event', 'leave_nudge', { action: a }); } catch (e) {} };
      var leaveNow = function () { if (lv && lv.parentNode) lv.parentNode.removeChild(lv); if (typeof window.closeReservation === 'function') window.closeReservation(); else { ro.classList.remove('open'); D.body.style.overflow = ''; } };
      D.addEventListener('click', function (e) {
        try {
          if (asked || !ro.classList.contains('open') || !ro.classList.contains('npu-on2')) return;
          var x = e.target.closest && e.target.closest('#reservationOverlay .modal-close-x');
          if (!x && e.target !== ro) return;
          asked = true;
          e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation();
          lv = el('div', 'npu-lv'); lv.setAttribute('role', 'alertdialog'); lv.setAttribute('aria-modal', 'true'); lv.setAttribute('aria-labelledby', 'npu-lv-t');
          lv.innerHTML = '<div><div class="npu-lv-t" id="npu-lv-t" role="heading" aria-level="2">' + own('lvT') + '</div><p>' + own('lvP') + '</p>' + hotLine(currentUnit) +
            '<div class="npu-lv-acts"><button type="button" class="npu-lv-keep">' + own('lvKeep') + '</button><button type="button" class="npu-lv-go">' + own('lvGo') + '</button></div></div>';
          lv.addEventListener('click', function (ev) {
            ev.stopPropagation();
            if (ev.target.closest('.npu-lv-go')) { ga('leave'); leaveNow(); }
            else if (ev.target.closest('.npu-lv-keep') || ev.target === lv) {
              ga('keep'); lv.parentNode.removeChild(lv);
              var f = FIELDS.map(function (id) { return D.getElementById(id); }).filter(function (i) { return i && !i.value; })[0]; if (f) f.focus();
            }
          });
          ro.appendChild(lv); ga('shown');
          var k = lv.querySelector('.npu-lv-keep'); if (k) k.focus();
        } catch (err) { asked = true; }
      }, true);
    }
    wrap('openReservationForm', function () {
      hideZeroPrice();
      if (!step2) return;
      try {
        if (!ro.classList.contains('open')) return;
        if (ro2.parentNode !== rm) rm.insertBefore(ro2, rsum);
        if (rnote.parentNode !== rform) { rnote.innerHTML = own('note'); rcta.parentNode.insertBefore(rnote, rcta.nextSibling); }
        render2();
      } catch (e) { off2(); }
      try {
        if (keep) FIELDS.forEach(function (id, i) { var f = D.getElementById(id); if (f && !f.value && keep[i]) f.value = keep[i]; });
      } catch (e) {}
      keep = null;
    });
    wrap('showEnquiryReceipt', hideZeroReceipt);
    // the visitor switches language with the popup open: our words follow
    // v1.11: flames on the grid after every redraw (a level, a filter, a language), whatever else wraps the site's renderWings
    try {
      var fm = D.getElementById('ofbWingsMount'), fq = 0;
      if (fm) { new MutationObserver(function () { if (!fq) fq = setTimeout(function () { fq = 0; fireGrid(); }, 30); }).observe(fm, { childList: true, subtree: true }); fireGrid(); }
    } catch (e) {}
    new MutationObserver(function () { var gm = D.getElementById('ofbWingsMount'); if (gm) paint(gm); if (made) { paint(info); paint(foot); } if (ro2 && ro2.parentNode) { paint(ro2); paint(rnote); } })
      .observe(D.documentElement, { attributes: true, attributeFilter: ['data-np-lang'] });
  }
  // v1.9: "Block A · Level Block A" (a landed row whose level is named after its block) → "Block A"; any other title stays.
  // The site writes the title in selectFloor / ofbSwitchBlock; we tidy right after, before np-lang translates it.
  function tidyTitle() {
    var ts = D.querySelectorAll('.ofb-floor-layout-title');
    for (var i = 0; i < ts.length; i++) {
      var t = ts[i]; if (t.children.length) continue;
      var s = t.textContent.replace(/\s+/g, ' ').trim(), m = /^(.+?) \u00b7 (?:(?:Level|Row|Tingkat|Baris) )?(.+)$/.exec(s);
      if (m && m[1].toLowerCase() === m[2].toLowerCase()) t.textContent = m[1];
    }
  }
  // v1.17: the count beside the tab title ("1 LEVELS") says nothing when the tab holds one level (landed rows: the tab IS the row)
  // and reads wrong ("1 Levels"). Hidden when the count is 1; shown again for a tab with more. The site rewrites it on every switch.
  function tidyCount() {
    var c = D.getElementById('ofbBlockLevels'); if (!c) return;
    var one = /^\s*1(?!\d)/.test(c.textContent);   // "1 Levels", "1 Rows", "1 Tingkat", "1 \u5c42": the number comes first
    if (one) c.style.display = 'none'; else if (c.style.display === 'none') c.style.display = '';
  }
  function startTitles() {
    var f = function () { try { tidyTitle(); } catch (e) {} try { tidyCount(); } catch (e) {} };
    wrap('selectFloor', f); wrap('ofbSwitchBlock', f); f();
  }
  function safeStart() { try { tidy(); } catch (e) {} try { startTitles(); } catch (e) {} try { start(); } catch (e) { off(); } }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', safeStart); else safeStart();
})();
