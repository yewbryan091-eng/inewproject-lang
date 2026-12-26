/*
 * iNewProject e-Enquiry conversion layer v1.23 (26 Dec 2026) = v1.22 + a red "Pick this level" button ("floor", "row", "block" or "type"
 *   where that is its name) on every level that has an open unit. The whole row stays one button, as before; the open level's says "Picked".
 *   The rest of the picker uses the same word: "Select a row", "2 Floors", "Row layout plan"; "Row 1 · Level Row 1" is "Row 1".
 * v1.22 (25 Dec 2026) = v1.21 with the words v1.19 had changed put back, on the projects in ASKPJ:
 *   the section "Speak With the Developer's Sales Representative", its points, form title, button and menu tab, the promotion line, the
 *   "Not sure?" line, the empty sales package line and step 4 on the listing page are the page's own again. The questions to tap stay.
 *   After sending: "The developer's sales representative will contact you shortly." If it was not sent, the form still says so.
 * v1.21 (24 Dec 2026) = v1.20 + where a button to the units lands, at every width, and for the
 *   page's own units tab too: the Site Plan Overview stays on screen, with at least one open unit's button under it.
 *   The heading on top when two units' buttons fit under it; else the site plan's card on top; else a little further, with at least a third of the plan on screen.
 *   The round back-to-top arrow is hidden while the open units or the levels are on screen (it stood on the "Pick this unit" buttons).
 * v1.20 (23 Dec 2026) = v1.19 + the top of every e-Enquiry page and of its unit list:
 *   - Under the project name: "From RM429,000", the lowest open unit's price ("Bumi price" and the LPHS words where they apply). Where
 *     the units carry no price: the page's own Starting Price, if that is one plain price; else nothing.
 *   - Under "or read about the project first" (wide screens: to its right): the reward block of the form's step 2, same words, same look.
 *   - Above the levels: "Open now, lowest price by layout", up to three open units, the lowest-priced one of each layout. "Pick this unit"
 *     opens that unit. Units without a price: no such list. More than one tower or row: the list stands above the tower buttons.
 *   GA4: quick_pick (unit_type, price_band, rank), then unit_open as for any unit.
 * v1.19 (23 Dec 2026) = v1.18 + words:
 *   - Projects in ASKPJ: the message form, its menu tab, the sales package line, the "not sure" line and step 4 on the listing page all
 *     say the same thing: send your question to iNewProject. After sending, the form shows our own thank-you, or says it was not sent.
 *   - Projects in BUMI: the words "Bumi price" also stand beside the price in the listing page's side box and under "Starting price".
 * v1.18 (22 Dec 2026) = v1.17 + asking about a project:
 *   - Listing pages of the projects in ASKPJ: the from-price under the name (phones and upright tablets; on laptops the box beside the
 *     photos has it), and "Ask about this project" beside the red button. It opens the message form of the e-Enquiry page in a new tab.
 *   - Their e-Enquiry pages: the same button under "Pick your unit"; the message form starts with questions to tap, then the message.
 *   - Listing pages in ASKLIST (no e-Enquiry): the red button goes to a message form just above the developer's details.
 *   GA4: ask_tap and ask_sent with ask_from = listing_top, eenquiry_top, unit_popup, page or listing_no_eenquiry. Never a name, phone,
 *   email or message.
 * v1.17 (22 Dec 2026) = v1.16 + in the unit pop-up of the projects named in ASK, a second,
 *   quieter button under the red one: "Ask about this project" / "Tanya tentang projek ini" / "咨询这个项目". It closes the pop-up and
 *   goes to the page's own message form (#salesRepForm). The red button keeps its words and its place in the order. The small line
 *   under the red button is one line there, so the pinned foot stays short on small phones.
 *   GA4: ask_tap (the button) and ask_sent (that form, accepted by the server). No name, phone, email or message, ever.
 *   Other projects have no such button.
 *   Also: projects named in BUMI (listed prices, by standard price) show the Bumi price under the
 *   standard one: unit boxes, level rows, unit pop-up, the form's unit card, compare, and the bars' "from". A price that is not in
 *   the list shows no Bumi line. It is plain text, never the "Bumi lot" tag (that one means the lot itself).
 *   Also: the heading above the unit boxes says "Pick your unit", as everywhere else; the "units open" label no longer covers a
 *   level's price on phones; the unit boxes show the whole position word at every width.
 * v1.16 (17 Dec 2026) = v1.15 + its buttons say "Pick your unit" / "Pilih unit anda" / "选你的单位".
 * v1.15 (29 Nov 2026) = v1.14 with the phone landing moved (owner 29 Nov): arriving at the
 *   units from any button lands at the TOP of "Select Your Unit" (its heading just under whatever bar is pinned at the top), so the
 *   Site Plan Overview is on screen; v1.14 landed on the first level row. For 12 s it keeps the heading there while the page
 *   settles (photos above loading late, pinned bars hiding), until the visitor touches, scrolls, clicks or types.
 *   Laptops and tablets are unchanged (they already land on the top of the section).
 * v1.14 (26 Nov 2026) = v1.13 + on phones, arriving at the units (the listing's
 *   "View available units", which still opens in a new tab, or the bar) lands with the first level row about a third down the
 *   screen and the tower choice above it (aimed again for 4 s while photos above still load); v1.13 put the top of the section on screen and the first level started below it.
 * v1.13 (25 Nov 2026) = v1.12 + the listing page's bottom bar says the price only
 *   ("From RM429,000", BM "Dari RM429,000", 中文 "RM429,000 起", the cheapest open unit; on an affordable layout's price, its
 *   "Affordable (LPHS) · conditions apply" line under it, as everywhere else that price shows), no unit count, and its button says
 *   "View available units", the same words as the column's button (owner 25 Nov). A listing with no price keeps
 *   "e-Enquiry open / free, no payment". The e-Enquiry page's bar, the tag and the counting are unchanged.
 * v1.12 (20 Nov 2026) = v1.11 + a link ending '#units&layout=Type C' (the listing photo
 *   section's "Type C units still open") lands on the units with that layout chosen in the Layout filter. The name is only
 *   compared with this tower's own open layouts (never written on the page); no match -> the units as before.
 * v1.11 (20 Nov 2026) = v1.10 + the jump to the units also works when an ad platform has
 *   added its click code after the link's '#units' (Meta/Google: '#units?fbclid=…'); everything else is v1.10 unchanged.
 * v1.10 (20 Nov 2026) = v1.9 + two things from a buyer's review of the site:
 *   1. The e-Enquiry page's unit filter: Layout and Budget are dropdowns (the rows of buttons "felt messy"). Each choice keeps its
 *      count, "Type A (12)" / "Up to RM500k (8)"; a choice filters exactly as the buttons did. Compare stays as it is.
 *   2. The listing page's e-Enquiry box wears a tag (the rewards' champagne gold, a green dot: units open) with the units
 *      still open, rounded DOWN so it never says more than is open (189 -> "150+", 554 -> "550+", 1,234 -> "1,200+"; under 20 the
 *      real number), and the words beside it ("units still open"; under 20: "units left"; BM / 中文). From the bar's count;
 *      with no count there is no tag. A tap goes to the units. The bottom bar says the same rounded number ("150+ units open"). The count is read once, when the bar first shows or when
 *      the e-Enquiry box comes near the screen, whichever is first (still at most once in 10 minutes).
 * v1.9 (18 Nov 2026) = v1.8 + the open-unit count is remembered for 10 minutes (localStorage
 *   "npc_units:<e-Enquiry path>", all the visitor's tabs): a listing page reads its e-Enquiry page at most once in that time, and the
 *   e-Enquiry page writes its own count, so the listing downloads nothing after it (the site sends no-store: every read was a full page).
 * v1.8 (17 Nov 2026) = v1.7 + the listing page's bar says how many units are open
 *   ("554 units open · from RM451,000", BM / 中文), as the e-Enquiry page's bar already does: the first time the bar shows, it reads
 *   this project's e-Enquiry page once (same site) and counts the open units the same way; if that fails, the bar keeps its words.
 *   Also v1.8: starts on window load too, so a copy that arrives after DOMContentLoaded (box 89's backup networks) still runs.
 * v1.7 (16 Nov 2026) = v1.6 + once a layout or budget is chosen, the filter lists the
 *   three lowest-priced matching units in this tower (level, unit, size, price); a tap opens that unit's own card, the filter stays.
 *   Not while picking units to compare, not when nothing matches.
 *   Also v1.7: affordable layouts (Rosedale Type A/M, LPHS) say "Affordable (LPHS) · conditions apply" (BM / 中文) wherever their price
 *   leads: the listing's Price From, the e-Enquiry Starting Price, that layout's floor-plan price, the matches and the unit's own card.
 *   Everything else is v1.6 unchanged.
 * v1.6 (16 Nov 2026) = v1.5 + on listing pages the e-Enquiry section's own button says
 *   "See units still open" (BM / 中文 too) and opens the e-Enquiry page at the unit chooser, where the bar and the Project of
 *   the Month button already land. Its icon, colours, size and new-tab behaviour stay the site's own. Everything else is v1.5 unchanged.
 * v1.5 (11 Nov 2026) = v1.4 + each level row in the unit chooser says what its open units
 *   start from ("from RM694,300", BM "dari", 中文 "起"), following the layout and budget filter, so a buyer can pick a floor by price
 *   instead of tapping each one. Rows with no priced open unit say nothing new. Everything else is v1.4 unchanged.
 * v1.4 (6 Nov 2026). Loaded from the admin Header Scripts box, after np-unit.
 * e-Enquiry pages:
 *   - "Choose your unit" under the project name, and a bar while reading (phones: bottom bar; laptops: small floating pill).
 *     The page keeps its order: project information first.
 *   - The promotion band still goes to the sales representative's form; it says so and types the question in.
 *   - Layout and budget filter right above the level list. Floor by floor stays; a tapped level shows its level plan first.
 *     All and Any price are lit from the start, as the defaults.
 *     No dead ends: a tower only offers what it has open; a choice that can't combine replaces the other and says why; a layout
 *     missing in this tower points to the tower that has it. Where there is nothing to narrow, the filter stays away.
 *   - Phones: while choosing units the site header and section tabs step away and the tower chooser is one slim line.
 *   - "All 28 units open" where nothing on a floor is taken; "Only N of M left" stays everywhere else.
 *   - Unit details, ranked: Share and Compare beside the unit number; availability together; price; the loan estimate in a box;
 *     the incentive as one slim row of whole pictures. Bedrooms follow the approved brochure where the unit list differs.
 *   - Compare beside the filter: Layouts opens two layouts side by side at once, inside the budget if one is set; Units lets the buyer tap two green units.
 *   - Compare from a unit: the pop-up closes, the next green unit tapped opens the comparison. Any level, any tower or row, under any filter, high-rise or landed.
 *   - The form: plain name hint and the incentive pictures above Submit.
 *   - Tracking: steps between the page view and the submit (GA4), ViewContent on a unit (Meta Pixel). No name, phone or email.
 * Listing pages with e-Enquiry open:
 *   - The red e-Enquiry button stays the site's own: it goes to the e-Enquiry section on the same page.
 *   - v1.6: the button inside that section says "See units still open" and lands on the units of the e-Enquiry page.
 *   - The same bar appears while reading, opens the e-Enquiry page in a new tab as the section's own button does, and steps aside at the reward card.
 * Every listing: the loan calculator starts at 4.25%.
 *
 * Do no harm: everything reads the page's own unit list and wraps the site's own functions. If something is missing or throws, that
 * part steps aside and the site works as before. Our words carry their own EN / BM / 中文; the site's words go through its
 * language switcher as usual.
 */
(function () {
  'use strict';
  if (window.__npConv) return;
  window.__npConv = 1;
  var D = document, path = location.pathname;
  var isEnq = /^\/project\/[^\/]+\/e-enquiry\/?$/.test(path), isList = /^\/project\/[^\/]+\/?$/.test(path) && !/^\/project\/\d+\/?$/.test(path);
  if (!isEnq && !isList) return;
  var $ = function (s, r) { return (r || D).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  function el(h) { var t = D.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tidy(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function rm(n) { return 'RM' + Math.round(n).toLocaleString('en-MY'); }
  function rmk(n) { return 'RM' + (n >= 1e6 ? +(n / 1e6).toFixed(2) + 'm' : Math.round(n / 1000) + 'k'); }
  function monthly(p) { var L = p * 0.9, r = 0.0425 / 12, f = Math.pow(1 + r, 420); return L * r * f / (f - 1); }   // 90% loan, 4.25%, 35 years
  function cfg(k) { try { if (typeof APP_CONFIG !== 'undefined' && APP_CONFIG[k]) return String(APP_CONFIG[k]); } catch (e) {} return ''; }
  function lang() { var l = D.documentElement.getAttribute('data-np-lang'); if (!l) { try { l = localStorage.getItem('np_lang'); } catch (e) {} } return l === 'ms' || l === 'zh' ? l : 'en'; }
  function ix() { return { en: 0, ms: 1, zh: 2 }[lang()]; }

  var W = {
    // v1.20: the open units above the levels; the reward block's words are the form's (form/np-form: rk, orW, worthW, fineB, fine, ewc)
    qkH: ['Open now, lowest price by layout', 'Dibuka sekarang, harga terendah setiap susun atur', '现在开放，每种格局的最低价'], qkH1: ['Open now, lowest price', 'Dibuka sekarang, harga terendah', '现在开放，最低价'], qkH0: ['Open now', 'Dibuka sekarang', '现在开放'], qkB: ['Pick this unit', 'Pilih unit ini', '选这个单位'], lvOn: ['Picked', 'Dipilih', '已选'], lvG: ['Pick these floors', 'Pilih tingkat ini', '选这几层'], hnA: ['Select a ', 'Pilih ', '请选择'], hnB: [' · Last updated: ', ' · Kemas kini terakhir: ', ' · 最后更新：'], agoNow: ['just now', 'sebentar tadi', '刚刚'], agoMin: ['{n} min ago', '{n} minit lalu', '{n} 分钟前'], agoHr: ['{n} hr ago', '{n} jam lalu', '{n} 小时前'],
    qkAF: ['See all {n} open units by floor', 'Lihat semua {n} unit dibuka mengikut tingkat', '按楼层查看全部 {n} 个开放单位'], qkAR: ['See all {n} open units by row', 'Lihat semua {n} unit dibuka mengikut baris', '按排查看全部 {n} 个开放单位'],
    // v1.23: what a project calls its levels. k "Select a …", n the count, p the plan, b the button, c compare mode, e and f nothing picked yet
    kLevel: ['level', 'tingkat', '楼层'], nLevel: ['{n} Levels', '{n} Tingkat', '{n} 层'], pLevel: ['Level layout plan', 'Pelan susun atur tingkat', '楼层平面图'], bLevel: ['Pick this level', 'Pilih tingkat ini', '选这一层'],
    cLevel: ['Choose a level below first', 'Pilih satu tingkat di bawah dahulu', '请先在下方选择楼层'], eLevel: ['Pick a level above', 'Pilih tingkat di atas', '请在上方选择楼层'], fLevel: ['Select a level to see available units.', 'Pilih tingkat untuk melihat unit yang masih ada.', '选择楼层，查看可选单位。'],
    kFloor: ['floor', 'tingkat', '楼层'], nFloor: ['{n} Floors', '{n} Tingkat', '{n} 层'], pFloor: ['Floor layout plan', 'Pelan susun atur tingkat', '楼层平面图'], bFloor: ['Pick this floor', 'Pilih tingkat ini', '选这一层'],
    cFloor: ['Choose a floor below first', 'Pilih satu tingkat di bawah dahulu', '请先在下方选择楼层'], eFloor: ['Pick a floor above', 'Pilih tingkat di atas', '请在上方选择楼层'], fFloor: ['Select a floor to see available units.', 'Pilih tingkat untuk melihat unit yang masih ada.', '选择楼层，查看可选单位。'],
    kRow: ['row', 'baris', '排'], nRow: ['{n} Rows', '{n} Baris', '{n} 排'], pRow: ['Row layout plan', 'Pelan susun atur baris', '排平面图'], bRow: ['Pick this row', 'Pilih baris ini', '选这一排'],
    cRow: ['Choose a row below first', 'Pilih satu baris di bawah dahulu', '请先在下方选择一排'], eRow: ['Pick a row above', 'Pilih baris di atas', '请在上方选择排'], fRow: ['Select a row to see available units.', 'Pilih baris untuk melihat unit yang masih ada.', '选择一排，查看可选单位。'],
    kBlock: ['block', 'blok', '楼座'], nBlock: ['{n} Blocks', '{n} Blok', '{n} 座'], pBlock: ['Block layout plan', 'Pelan susun atur blok', '楼座平面图'], bBlock: ['Pick this block', 'Pilih blok ini', '选这一座'],
    cBlock: ['Choose a block below first', 'Pilih satu blok di bawah dahulu', '请先在下方选择楼座'], eBlock: ['Pick a block above', 'Pilih blok di atas', '请在上方选择楼座'], fBlock: ['Select a block to see available units.', 'Pilih blok untuk melihat unit yang masih ada.', '选择楼座，查看可选单位。'],
    kType: ['type', 'jenis', '类型'], nType: ['{n} Types', '{n} Jenis', '{n} 个类型'], pType: ['Row layout plan', 'Pelan susun atur baris', '排平面图'], bType: ['Pick this type', 'Pilih jenis ini', '选这个类型'],
    cType: ['Choose a type below first', 'Pilih satu jenis di bawah dahulu', '请先在下方选择类型'], eType: ['Pick a type above', 'Pilih jenis di atas', '请在上方选择类型'], fType: ['Select a type to see available units.', 'Pilih jenis untuk melihat unit yang masih ada.', '选择类型，查看可选单位。'],
   
    qkAL: ['See all {n} open units by level', 'Lihat semua {n} unit dibuka mengikut tingkat', '按楼层查看全部 {n} 个开放单位'], qkA: ['See all {n} open units', 'Lihat semua {n} unit dibuka', '查看全部 {n} 个开放单位'],
    gfK: ['e-\u2060ENQUIRY EXCLUSIVE', 'EKSKLUSIF e-\u2060ENQUIRY', 'e-\u2060ENQUIRY 独家'], gfOr: ['OR', 'ATAU', '或'], gfW: ['Worth', 'Bernilai', '价值'], gfC: ['eWallet credit', 'Kredit eWallet', '电子钱包额度'],
    gfB: ['Your choice of one, once the SPA is signed.', 'Pilih satu, selepas SPA ditandatangani.', '签署 SPA 后二选一。'], gf1: ['Yours once the SPA is signed.', 'Milik anda selepas SPA ditandatangani.', '签署 SPA 后即可获得。'], gfT: ['T&C', 'T&S', '条款'],
    heroBtn: ['Pick your unit', 'Pilih unit anda', '选你的单位'], heroOpen: ['{n} open', '{n} dibuka', '开放 {n} 个'], heroNote: ['or read about the project first', 'atau baca tentang projek dahulu', '或先了解项目'],
    units1: ['1 unit open', '1 unit dibuka', '开放 1 个单位'], unitsN: ['{n} units open', '{n} unit dibuka', '开放 {n} 个单位'], from: ['from {p}', 'dari {p}', '{p} 起'], barFrom: ['From {p}', 'Dari {p}', '{p} 起'], barView: ['View available units', 'Lihat unit tersedia', '查看可选单位'], free: ['e-Enquiry is free', 'e-⁠Enquiry percuma', 'e-⁠Enquiry 免费'], barBtn: ['Pick your unit', 'Pilih unit anda', '选你的单位'],
    sealOpen: ['units still open', 'unit masih dibuka', '仍开放单位'], sealFew: ['units left', 'baki unit', '剩余单位'], sealOne: ['unit left', 'baki unit', '剩余单位'],
    listOpen: ['e-Enquiry open', 'e-⁠Enquiry dibuka', 'e-⁠Enquiry 开放中'], listFree: ['free, no payment', 'percuma, tanpa bayaran', '免费，无需付款'], listBtn: ['See units still open', 'Lihat unit yang masih dibuka', '查看仍开放的单位'], listBtnS: ['See open units', 'Lihat unit dibuka', '查看开放单位'],
    promoLine: ['Promotion & rebate available. Ask the developer’s sales representative.', 'Promosi & rebat tersedia. Tanya wakil jualan pemaju.', '现有促销与回扣。请咨询发展商的销售代表。'], promoBtn: ['Ask about promotions', 'Tanya tentang promosi', '咨询促销'], promoAlt: ['Ready to pick a unit?', 'Sedia memilih unit?', '准备好选单位了吗？'],
    promoMsg: ['Hi, I would like to know the latest promotion and rebate for {p}.', 'Hai, saya ingin tahu promosi dan rebat terkini untuk {p}.', '您好，我想了解 {p} 的最新促销与回扣。'],
    askPj: ['Ask about this project', 'Tanya tentang projek ini', '咨询这个项目'], askNote: ['<b>Free. No payment.</b> <span>About 1 minute.</span>', '<b>Percuma. Tiada bayaran.</b> <span>Kira-kira 1 minit.</span>', '<b>免费，无需付款。</b><span>约 1 分钟。</span>'],
    askPjMsg: ['Hi, I have a question about {p}. I was looking at {u}.', 'Hai, saya ada soalan tentang {p}. Saya sedang melihat {u}.', '您好，我想咨询 {p}。我刚才在看{u}。'],
    bpL: ['Bumi price', 'Harga Bumi', '土著价'], bpFrom: ['Bumi price from {p}', 'Harga Bumi dari {p}', '土著价 {p}\u00a0起'], bpBar: ['from {p} (Bumi price)', 'dari {p} (harga Bumi)', '{p} 起（土著价）'],
    bpPop: ['Bumi price <b>{p}</b> <i>({d} off)</i>', 'Harga Bumi <b>{p}</b> <i>(diskaun {d})</i>', '土著价 <b>{p}</b><i>（折扣 {d}）</i>'], bpNote: ['Prices shown in RM. Bumi price = after the {d} Bumiputera discount.', 'Harga dalam RM. Harga Bumi = selepas diskaun Bumiputera {d}.', '价格以 RM 计。土著价 = 已扣除 {d} 土著折扣。'],
    askHi: ['Hi, I have a question about {p}.', 'Hai, saya ada soalan tentang {p}.', '您好，我想咨询 {p}。'], askPh: ['Hi, I have a question about…', 'Hai, saya ada soalan tentang…', '您好，我想咨询……'], askTap: ['Tap a question, or write your own', 'Tekan soalan, atau tulis sendiri', '点选问题，或自己写'],
    srOk: ['Message sent. The developer’s sales representative will contact you shortly.', 'Mesej dihantar. Wakil jualan pemaju akan menghubungi anda tidak lama lagi.', '留言已发送。发展商的销售代表会尽快联系您。'],
    auHead: ['Ask about {p}', 'Tanya tentang {p}', '咨询 {p}'], auSub: ['Send your question to iNewProject. We will reply by phone or email.', 'Hantar soalan anda kepada iNewProject. Kami akan membalas melalui telefon atau e-mel.', '把您的问题发给 iNewProject，我们会通过电话或电邮回复您。'],
    au_msg: ['Message', 'Mesej', '留言'], au_name: ['Full name', 'Nama penuh', '全名'], au_phone: ['Phone number', 'Nombor telefon', '电话号码'], au_email: ['Email address', 'Alamat e-mel', '电邮地址'],
    ae_msg: ['Tap a question, or write your own.', 'Tekan soalan, atau tulis sendiri.', '请点选问题，或自己写。'], ae_name: ['Please fill in your name.', 'Sila isi nama anda.', '请填写您的姓名。'], ae_phone: ['Please check your phone number.', 'Sila semak nombor telefon anda.', '请检查您的电话号码。'], ae_email: ['Please check your email address.', 'Sila semak alamat e-mel anda.', '请检查您的电邮地址。'], ae_ok: ['Please tick this box to continue.', 'Sila tandakan kotak ini untuk teruskan.', '请勾选此项以继续。'],
    auTick: ['I have read and agree to the <a href="/privacy-policy/" target="_blank" rel="noopener">Privacy Notice</a> (PDPA) — <em>Saya telah membaca dan bersetuju dengan <a href="/privacy-policy/" target="_blank" rel="noopener">Notis Privasi</a> (PDPA)</em>.', 'Saya telah membaca dan bersetuju dengan <a href="/privacy-policy/" target="_blank" rel="noopener">Notis Privasi</a> (PDPA).', '我已阅读并同意<a href="/privacy-policy/" target="_blank" rel="noopener">隐私声明</a> (PDPA) — <em>Saya telah membaca dan bersetuju dengan <a href="/privacy-policy/" target="_blank" rel="noopener">Notis Privasi</a> (PDPA)</em>。'],
    auGo: ['Send message', 'Hantar mesej', '发送留言'], auBusy: ['Sending…', 'Menghantar…', '发送中…'], auOk: ['Message sent. We will reply by phone or email.', 'Mesej dihantar. Kami akan membalas melalui telefon atau e-mel.', '留言已发送。我们会通过电话或电邮回复您。'], auNo: ['Your message was not sent. Please try again.', 'Mesej anda tidak dihantar. Sila cuba lagi.', '留言未能发送，请再试一次。'],
    askMsg: ['Hi, I am looking for {w} at {p}.', 'Hai, saya mencari {w} di {p}.', '您好，我想在 {p} 找 {w}。'], askUnit: ['a unit', 'unit', '单位'], askBudget: ['a unit up to {p}', 'unit sehingga {p}', '{p} 以内的单位'],
    affL: ['Affordable (LPHS) · conditions apply', 'Mampu milik (LPHS) · tertakluk syarat', '可负担房屋（LPHS）· 须符合条件'],
    pkHead: ['Lowest prices open · tap to see the unit', 'Harga terendah dibuka · ketik untuk lihat unit', '最低价开放单位 · 点击查看'],
    fLayout: ['Layout:', 'Susun Atur:', '格局：'], fBudget: ['Budget:', 'Bajet:', '预算：'], fAll: ['All', 'Semua', '全部'], fAny: ['Any price', 'Semua harga', '不限价格'], fUpto: ['Up to {p}', 'Sehingga {p}', '{p} 以内'], fClear: ['Clear', 'Kosongkan', '清除'], fAsk: ['Not sure? Ask the developer\u2019s sales representative', 'Tidak pasti? Tanya wakil jualan pemaju', '不确定？询问发展商的销售代表'],
    bed: ['{n} bed', '{n} bilik', '{n} 房'], sqft: ['{n} sq ft', '{n} kaki persegi', '{n} 平方尺'], onLevels: [' on {n} levels', ' di {n} tingkat', '，分布于 {n} 层'], onName: [' on {n}', ' di {n}', '，位于{n}'], sumFrom: [' · from {p}', ' · dari {p}', '，{p} 起'],
    bL1: ['1 {t} unit open', '1 unit {t} dibuka', '开放 1 个 {t} 单位'], bLN: ['{n} {t} units open', '{n} unit {t} dibuka', '开放 {n} 个 {t} 单位'], bB1: ['1 unit in budget', '1 unit dalam bajet', '预算内 1 个单位'], bBN: ['{n} units in budget', '{n} unit dalam bajet', '预算内 {n} 个单位'], bM1: ['1 unit matches', '1 unit sepadan', '符合 1 个单位'], bMN: ['{n} units match', '{n} unit sepadan', '符合 {n} 个单位'],
    allOpen: ['All {n} units open', 'Semua {n} unit dibuka', '{n} 个单位全部开放'],
    noLB: ['No {t} up to {p}. The cheapest {t} is {c}.', 'Tiada {t} sehingga {p}. {t} termurah ialah {c}.', '{p} 以内没有 {t}。最便宜的 {t} 是 {c}。'], noBL: ['No {t} up to {p}. Showing all units up to {p}.', 'Tiada {t} sehingga {p}. Menunjukkan semua unit sehingga {p}.', '{p} 以内没有 {t}。现显示 {p} 以内的所有单位。'],
    none: ['No {w} open in {b}.', 'Tiada {w} dibuka di {b}.', '{b} 暂无开放的 {w}。'], noneUnits: ['units up to {p}', 'unit sehingga {p}', '{p} 以内的单位'], see: ['See {b} ({n})', 'Lihat {b} ({n})', '查看 {b}（{n}）'],
    left: ['Only {a} of {b} units left', 'Tinggal {a} daripada {b} unit', '仅剩 {a} 个（共 {b} 个单位）'], loanT: ['Est. monthly loan', 'Anggaran pinjaman bulanan', '每月贷款估算'], loanS: ['90% loan · 4.25% · 35 years', 'Pinjaman 90% · 4.25% · 35 tahun', '贷款 90% · 4.25% · 35 年'], loanM: ['a month', 'sebulan', '每月'],
    rwMany: ['Choose 1 · worth {v}', 'Pilih 1 · bernilai {v}', '任选 1 项 · 价值 {v}'], rwManyNo: ['Choose 1 reward', 'Pilih 1 ganjaran', '任选 1 项奖励'], rwOne: ['Worth {v}', 'Bernilai {v}', '价值 {v}'], rwOneNo: ['e-Enquiry reward', 'Ganjaran e-⁠Enquiry', 'e-⁠Enquiry 奖励'], rwSub: ['once SPA is signed.', 'selepas SPA ditandatangani.', '签署 SPA 后可得。'], rwTc: ['T&C apply.', 'Tertakluk kepada T&S.', '须符合条款。'],
    share: ['Share', 'Kongsi', '分享'], compare: ['Compare', 'Bandingkan', '比较'], added: ['Added', 'Ditambah', '已添加'], copied: ['Link copied', 'Pautan disalin', '链接已复制'], name: ['Your full name', 'Nama penuh anda', '您的全名'],
    cTitle: ['Compare 2 units', 'Bandingkan 2 unit', '比较 2 个单位'], cSep: [', ', ', ', '，'], cStop: ['.', '.', '。'], cPicked: ['{n} of 2 units picked', '{n} daripada 2 unit dipilih', '已选 {n}/2 个单位'], cPick2: ['Pick 2 green units', 'Pilih 2 unit hijau', '请选 2 个绿色单位'], cSide: ['to see them side by side', 'untuk lihat sebelah-menyebelah', '并排比较'], cPick1: ['{u} picked', '{u} dipilih', '已选 {u}'], cMore: ['Now pick 1 more green unit', 'Kini pilih 1 lagi unit hijau', '再选 1 个绿色单位'], cApart: ['{p} apart', 'beza {p}', '相差 {p}'], cSqApart: ['{n} sq ft apart', 'beza {n} kaki persegi', '相差 {n} 平方尺'],
    cBuilt: ['Built-up', 'Keluasan binaan', '建筑面积'], cPsf: ['Price per sq ft', 'Harga sekaki persegi', '每平方尺价格'], cBed: ['Bedrooms', 'Bilik tidur', '卧室'], cBath: ['Bathrooms', 'Bilik air', '浴室'], cWhere: ['Where', 'Lokasi', '位置'], cFace: ['Facing · view', 'Arah · pemandangan', '朝向 · 景观'], cPos: ['Position', 'Kedudukan', '位置类型'],
    cNote: ['Monthly: 90% loan, 4.25% a year, 35 years. An estimate only; the bank decides.', 'Bulanan: pinjaman 90%, 4.25% setahun, 35 tahun. Anggaran sahaja; bank yang memutuskan.', '每月：贷款 90%，年利率 4.25%，35 年。仅为估算，以银行批准为准。'], cEnq: ['Enquire {u}', 'Tanya {u}', '咨询 {u}'], cUnit: ['Unit {u}', 'Unit {u}', '单位 {u}'], cLvlUnit: ['{l} · Unit {u}', '{l} · Unit {u}', '{l} · 单位 {u}'],
    lvl: ['Level {n}', 'Tingkat {n}', '第 {n} 层'], clearCmp: ['Clear compare', 'Kosongkan perbandingan', '清除比较'],
    fCompare: ['Compare:', 'Banding:', '比较：'], cmpLayouts: ['Layouts', 'Susun Atur', '格局'], cmpUnits: ['Units', 'Unit', '单位'], cLTitle: ['Compare layouts', 'Bandingkan susun atur', '比较格局'], cOnly: ['Only units up to {p}.', 'Hanya unit sehingga {p}.', '仅显示 {p} 以内的单位。'], cOpen: ['Units open', 'Unit dibuka', '开放单位'], cSee: ['See {t}', 'Lihat {t}', '查看 {t}'], cChange: ['Change', 'Tukar', '更换']
  };
  function t(k, v) { var s = W[k][ix()]; if (v) Object.keys(v).forEach(function (x) { s = s.split('{' + x + '}').join(v[x]); }); return s; }
  // the site's own word for a name: its dictionary (also its &amp; keys), then its rules, then the Type pattern
  function word(n) {
    var l = lang(); if (l === 'en') return n;
    try {
      var d = window.NP_DICT && NP_DICT[l], k = d && (d[n] || d[n.replace(/&/g, '&amp;')]);
      if (k && k.indexOf('<') < 0) return k.replace(/&amp;/g, '&');
      var rules = window.NP_RULES && NP_RULES[l];
      if (rules) { var a = n; rules.forEach(function (r) { a = a.replace(r[0], r[1]); }); if (a !== n && a.indexOf('<') < 0) return a; }
    } catch (e) {}
    return l === 'ms' ? n.replace(/^Type /, 'Jenis ') : n.replace(/^Type (.+)$/, '$1 型');
  }
  function isPhone() { return innerWidth < 768 || innerHeight <= 500; }   // landscape phones too: the same media query in the CSS

  /* ---------- tracking: no personal details, ever ---------- */
  function ev(name, extra) {
    try {
      if (typeof window.gtag !== 'function') return;
      var p = {}, n = cfg('projectName'), id = cfg('projectId');
      if (n) p.project_name = n.slice(0, 100);
      if (/^\d{1,6}$/.test(id)) p.project_id = id;
      for (var k in extra) if (extra[k]) p[k] = extra[k];
      window.gtag('event', name, p);
    } catch (e) {}
  }
  function band(p) { return !p ? '' : p < 3e5 ? 'under 300k' : p < 5e5 ? '300k-500k' : p < 7e5 ? '500k-700k' : p < 1e6 ? '700k-1m' : '1m and up'; }

  var repaint = [];   // our words follow the language switcher, as the unit pop-up's do
  var langOn = false;
  function onLang() { if (langOn) return; langOn = true; new MutationObserver(function () { repaint.forEach(function (f) { try { f(); } catch (e) {} }); }).observe(D.documentElement, { attributes: true, attributeFilter: ['data-np-lang'] }); }


  /* ---------- the bar ---------- */
  function makeBar(paintText, onTap, showWhen, onFirst, btnKey) {   // v1.13: btnKey = the button's words (the e-Enquiry page's bar keeps 'barBtn')
    var bar = el('<div class="npc-bar" data-np-skip=""><div class="npc-bar-txt"><b></b><span></span></div><button type="button"></button></div>');
    function paint() { var x = paintText(); $('b', bar).textContent = x[0]; $('span', bar).textContent = x[1]; $('span', bar).style.display = x[1] ? '' : 'none'; $('button', bar).textContent = t(btnKey || 'barBtn'); }
    paint(); repaint.push(paint);
    $('button', bar).addEventListener('click', onTap);
    D.body.appendChild(bar);
    var first = !onFirst;
    function tick() { var on = showWhen(); bar.classList.toggle('on', on); D.documentElement.classList.toggle('npc-bar-on', on); if (on && !first) { first = true; try { onFirst(); } catch (e) {} } }
    addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
    return paint;
  }

  function sealNum(n) {   // never more than is open: under 20 the real number, then 20+, 30+ ... 100+, 150+ ... 1,000+, 1,100+ ...
    var step = n < 20 ? 1 : n < 100 ? 10 : n < 1000 ? 50 : 100, f = Math.floor(n / step) * step;
    return f.toLocaleString('en-MY') + (step > 1 ? '+' : '');
  }

  /* ---------- v1.18: ask about a project ---------- */
  var ASKPJ = { 'the-aura-1': 1, 'breeze-hill': 1, 'rosedale-by-ancubic': 1, 'tuju-residences-1': 1, 'araca-taman-bunga-raya-klang': 1 };
  var ASKLIST = ('7-square-bukit-serdang|963-industrial-park-sungai-purun|99-legend-kl-north|alaia-titiwangsa-kuala-lumpur-1|anja-residence|bukit-bahagia|damaira-setia-mayuri|desa-salak-gemilang|dynaton-casa-hill|dynaton-izona-bukit-bendera|idaman-pulai-swamp-park|imas-industrial-semenyih|kd-281-kundang|kd-285-kundang|lido-waterfront-boulevard|minest-residence|miracle-sentral-shop-lot|miracle-sentral-shop-office|queensville-setia-ecohill|residensi-klia|serai-avenue|sutera-suites|taman-ara-bayu-2|taman-intan-baiduri-salak-tinggi|taman-langat-utama-2|taman-langat-utama-2-1|taman-oscar-sungai-besar|taman-paya-kedalan-cluster-house|taman-paya-kedalan-semi-detached-house|taman-temerloh-jaya|tipp-7313-7314-rawang|tipp-7315-rawang|tipp-7316-rawang|windsor-villa-phase-1').split('|');
  // the project's own name and number, exactly as its page sends them
  function pj() {
    var n = cfg('projectName'), i = cfg('projectId');
    // the listing page holds both in its own script, which can still be waiting to run: read its text
    if (!n || !i) { try { var s = typeof window.submitEnquiry === 'function' ? String(window.submitEnquiry) : $$('script:not([src])').map(function (x) { return x.textContent; }).filter(function (x) { return x.indexOf('function submitEnquiry') >= 0; })[0] || ''; s = s.slice(Math.max(0, s.indexOf('function submitEnquiry'))); var a = /var projectname = '((?:[^'\\]|\\.)*)'/.exec(s), b = /var projectid = '(\d{1,6})'/.exec(s); if (a && b) { n = a[1].replace(/\\(.)/g, '$1'); i = b[1]; } } catch (e) {} }
    return { n: tidy(n), i: i };
  }
  function evPj(name, from) { var p = pj(); ev(name, { ask_from: from, project_name: p.n.slice(0, 100), project_id: p.i }); }
  var askCssOn = false;
  function askCss() {
    if (askCssOn) return; askCssOn = true;
    var F = "'DM Sans',system-ui,'PingFang SC','Microsoft YaHei',sans-serif", s = D.createElement('style');
    s.textContent =
      // the price line and the button on the listing page
      '.npc-top-p{margin:8px 0;font-family:' + F + ';font-size:21px;line-height:1.25;font-weight:700;color:#111;letter-spacing:-.01em}.npc-top-p small{font-size:15px;font-weight:500;color:#4B5563;letter-spacing:0;margin-left:6px}.npc-top-p small.b{display:block;margin:2px 0 0}html.npl-side .npc-top-p{display:none}' +
      '.npe-price .npc-bpl{white-space:nowrap}#project-info .npc-bpl{display:block;margin:6px 0 0;font-family:' + F + ';font-size:16px;line-height:1.35;font-weight:600;color:#4B5563}' +
      '@media (min-width:1080px){html.npj-on .npc-top-p{display:none}}@media (max-width:767.98px){html.npj-on #overview .hero-action-btns.npc-has-ask{max-width:100%!important;min-width:0!important}html.npj-on #overview .hero-action-btns .hero-btn.npc-askt{width:auto!important;padding:0 14px!important;font-size:14px!important}}' +
      '.hero-action-btns .hero-btn.npc-askt{border-color:#1F2328;color:#1F2328;background:#fff;text-decoration:none;white-space:nowrap}.hero-action-btns .hero-btn.npc-askt:hover{background:#F6F6F7}.npc-brk{display:none}' +
      '@media (max-width:767.98px){.hero-action-btns.npc-has-ask{flex-wrap:wrap;gap:8px}.npc-brk{display:block;flex-basis:100%;width:100%;height:0}}' +
      // the button on the e-Enquiry page
      '.npc-askh{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border:1px solid #1F2328;border-radius:999px;background:#fff;color:#1F2328;font-family:' + F + ';font-size:16px;font-weight:600;line-height:1.2;cursor:pointer}.npc-askh:hover{background:#F6F6F7}.npc-hero-cta.npc-has-ask .npc-hero-note{flex-basis:100%}' +
      '.npc-askt:focus-visible,.npc-askh:focus-visible,.npc-q:focus-visible{outline:2px solid #1F2328;outline-offset:2px}' +
      // the questions
      '.npc-ql{display:block;margin:0 0 8px;font-family:' + F + ';font-size:14px;font-weight:700;line-height:1.4;color:#667085}.npc-qc{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}' +
      '.npc-q{min-height:44px;margin:0;padding:0 11px;border:1px solid #CBD0D6;border-radius:999px;background:#fff;color:#1F2328;font-family:' + F + ';font-size:15px;font-weight:600;line-height:1.2;cursor:pointer;-webkit-tap-highlight-color:transparent}.npc-q[aria-pressed="true"]{border-color:#D0021B;background:#FDECEE;color:#B00218}' +
      '@media (hover:hover){.npc-q:hover{border-color:#1F2328}.npc-q[aria-pressed="true"]:hover{border-color:#D0021B}}' +
      // the message form on a listing without e-Enquiry
      '.npc-au,.npc-au *{box-sizing:border-box}.npc-au{font-family:' + F + '}.npc-au .npc-au-h{margin:0 0 8px;overflow-wrap:break-word}.npc-au .npc-au-s{margin:0 0 18px;font-size:16px;line-height:1.5;color:#374151}.npc-au .npc-au-c{margin:0;padding:22px;background:#fff;border:1px solid #E5E7EB;border-radius:16px}' +
      '.npc-au .npc-f{margin:0 0 16px}.npc-au .npc-f label{display:block;margin:0 0 8px;font-size:12px;font-weight:700;line-height:1.4;letter-spacing:.08em;text-transform:uppercase;color:#667085}html[data-np-lang="zh"] .npc-au .npc-f label{font-size:14px;letter-spacing:.02em}.npc-au i{margin-left:3px;color:#D0021B;font-style:normal}' +
      '.npc-au .npc-f input,.npc-au .npc-f textarea{display:block;width:100%!important;max-width:none!important;height:auto;margin:0;padding:14px;border:1px solid #D5D9DF;border-radius:12px;background:#fff;color:#111;font-family:' + F + ';font-size:16px;font-weight:400;line-height:1.45;-webkit-appearance:none;appearance:none}.npc-au .npc-f textarea{min-height:112px;resize:vertical}' +
      '.npc-au .npc-f input:focus,.npc-au .npc-f textarea:focus{outline:none;border-color:#1F2328;box-shadow:0 0 0 1px #1F2328}.npc-au .npc-f ::placeholder{color:#8A919C;opacity:1}.npc-au [aria-invalid="true"]{border-color:#D0021B!important}' +
      '.npc-au .npc-e{display:none;margin:6px 0 0;font-size:14px;font-weight:500;line-height:1.4;color:#B00218}.npc-au .npc-bad>.npc-e{display:block}' +
      '.npc-au .npc-k{margin:2px 0 18px}.npc-au .npc-k label{display:flex;gap:10px;margin:0;font-size:14px;font-weight:500;line-height:1.5;color:#374151;cursor:pointer}.npc-au .npc-k input{flex:none;width:20px;height:20px;margin:1px 0 0;accent-color:#D0021B}.npc-au .npc-k em{font-style:normal}.npc-au .npc-k a{color:inherit;text-decoration:underline}' +
      '.npc-au .npc-go{display:block;width:100%;min-height:52px;margin:0;padding:0 16px;border:0;border-radius:12px;background:#D0021B;color:#fff;font-family:' + F + ';font-size:16px;font-weight:700;line-height:1.2;cursor:pointer}.npc-au .npc-go:hover{background:#B00218}.npc-au .npc-go:focus-visible{outline:2px solid #1F2328;outline-offset:2px}.npc-au .npc-go[disabled]{opacity:.6;cursor:default}' +
      '.npc-au .npc-n{display:none;margin:14px 0 0;padding:12px 14px;border-radius:12px;font-size:15px;font-weight:500;line-height:1.45}.npc-au .npc-n.ok{display:block;background:#E9F7EF;color:#14633A}.npc-au .npc-n.no{display:block;background:#FDECEE;color:#8E0014}' +
      '@media (min-width:900px){.npc-au .npc-au-c{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 40px;padding:28px}.npc-au .npc-f textarea{min-height:190px}}';
    D.head.appendChild(s);
  }
  var Q = {
    price: [['Price today', 'What is the price today?'], ['Harga hari ini', 'Berapakah harga hari ini?'], ['今天的价格', '今天的价格是多少？']],
    loan: [['Monthly loan', 'How much would the monthly loan be?'], ['Ansuran bulanan', 'Berapakah anggaran ansuran bulanan?'], ['每月供款', '每月供款大约多少？']],
    units: [['Which units are open', 'Which units are still open?'], ['Unit yang masih ada', 'Unit mana yang masih ada?'], ['哪些单位还开放', '还有哪些单位开放？']],
    avail: [['What is available', 'What is still available?'], ['Apa yang masih ada', 'Apa yang masih ada?'], ['还有哪些可选', '还有哪些可选？']],
    plan: [['Floor plan', 'Can I see the floor plans?'], ['Pelan lantai', 'Boleh saya lihat pelan lantai?'], ['平面图', '可以看平面图吗？']],
    gallery: [['Visit the sales gallery', 'I would like to visit the sales gallery.'], ['Lawat galeri jualan', 'Saya ingin melawat galeri jualan.'], ['参观销售展厅', '我想参观销售展厅。']],
    visit: [['Arrange a visit', 'I would like to arrange a visit.'], ['Atur lawatan', 'Saya ingin mengatur lawatan.'], ['安排参观', '我想安排参观。']]
  };
  /* tap a question: its sentence goes into the message box; tap again: it comes out. The visitor's own words are never changed. */
  function askBox(ta, keys, name) {
    askCss();
    var box = el('<div class="npc-qs" role="group" data-np-skip="" translate="no"><span class="npc-ql"></span><div class="npc-qc"></div></div>');
    var on = {}, hi = '', sep = ' ';   // on: question -> the sentence as we wrote it
    function vals() { return Object.keys(on).map(function (k) { return on[k]; }); }
    function ours() { return !!hi && ta.value === hi + '\n' + vals().join(sep); }
    function mark() { $$('.npc-q', box).forEach(function (b) { b.setAttribute('aria-pressed', on[b.getAttribute('data-q')] ? 'true' : 'false'); }); }
    function grow() { if (ta.value && ta.scrollHeight > ta.clientHeight + 1) ta.style.height = ta.scrollHeight + (ta.offsetHeight - ta.clientHeight) + 'px'; else if (!ta.value) ta.style.height = ''; }
    function sync() { Object.keys(on).forEach(function (k) { if (ta.value.indexOf(on[k]) < 0) delete on[k]; }); if (hi && ta.value.indexOf(hi) < 0) hi = ''; mark(); grow(); }
    function put(v) { ta.value = v; ta.dispatchEvent(new Event('input', { bubbles: true })); }
    function tap(k) {
      var v = ta.value, s, i, a, b;
      if (on[k]) {
        s = on[k]; i = v.lastIndexOf(s); delete on[k];
        a = v.slice(0, i); b = v.slice(i + s.length);
        if (/ $/.test(a)) a = a.slice(0, -1); else if (!a || /\n$/.test(a)) b = b.replace(/^ /, '');
        v = a + b; if (!b) v = v.replace(/\n$/, '');
        return put(hi && v === hi ? '' : v);
      }
      s = Q[k][ix()][1];
      if (!tidy(v)) { hi = t('askHi', { p: name }); sep = lang() === 'zh' ? '' : ' '; v = hi + '\n' + s; }
      else { v = v.replace(/\s+$/, ''); v += (vals().some(function (x) { return v.slice(-x.length) === x; }) ? (lang() === 'zh' ? '' : ' ') : '\n') + s; }
      on[k] = s; put(v);
    }
    function paint() {
      if (ours()) {   // the language changed and the message is still only ours: say it in the new language
        var ks = Object.keys(on); on = {}; ks.forEach(function (k) { on[k] = Q[k][ix()][1]; });
        hi = t('askHi', { p: name }); sep = lang() === 'zh' ? '' : ' '; put(hi + '\n' + vals().join(sep));
      }
      ta.placeholder = t('askPh'); $('.npc-ql', box).textContent = t('askTap'); box.setAttribute('aria-label', t('askTap'));
      var c = $('.npc-qc', box); c.textContent = '';
      (keys[ix()] || keys[0]).forEach(function (k) {
        var b = el('<button type="button" class="npc-q"></button>'); b.setAttribute('data-q', k); b.textContent = Q[k][ix()][0];
        b.addEventListener('click', function () { tap(k); }); c.appendChild(b);
      });
      mark();
    }
    ta.style.transition = 'none';   // it grows at once with the text
    paint(); repaint.push(paint);
    ta.addEventListener('input', sync);
    if (ta.form) ta.form.addEventListener('reset', function () { setTimeout(sync, 0); });
    return box;
  }
  /* listing pages with e-Enquiry (ASKPJ): the from-price under the name, and the button beside the red one. It opens the message form of the e-Enquiry page. */
  function listTop() {
    var row = $('.hero-action-btns'), red = row && $('.hero-btn.primary', row), loc = $('.hero-top .hero-loc'), link = $('#e-enquiry a[href*="/e-enquiry"]');
    if (!ASKPJ[slug] || !row || !red || !link) return;
    askCss(); try { bpSide(); } catch (e) {}
    var kv = $('.key-facts .kf-value'), n = kv && /^RM\s?[\d,]+$/.test(tidy(kv.textContent)) ? +kv.textContent.replace(/[^\d]/g, '') : 0, bp = false;
    if (BUMI && n) { if (bumi(n)) { n = bumi(n); bp = true; } else bp = Object.keys(BUMI.of).some(function (k) { return BUMI.of[k] === n; }); }
    if (n && loc) {
      var pr = el('<div class="npc-top-p" data-np-skip="" translate="no"></div>');
      var pp = function () { var ap = AFFORD[slug] ? affPrices() : [], lphs = ap.length && n <= Math.max.apply(null, ap) * 1.02; pr.innerHTML = esc(t('barFrom', { p: rm(n) })) + (bp ? ' <small>' + esc(t('bpL')) + '</small>' : '') + (lphs ? '<small class="b">' + esc(t('affL')) + '</small>' : ''); };
      pp(); repaint.push(pp); loc.parentNode.insertBefore(pr, loc);
      if (AFFORD[slug]) { D.addEventListener('DOMContentLoaded', pp); addEventListener('load', pp); }   // the floor-plan data can come a moment later
    }
    var a = el('<a class="hero-btn npc-askt" target="_blank" rel="noopener" data-np-skip="" translate="no"></a>'), pa = function () { a.textContent = t('askPj'); };
    a.setAttribute('href', link.getAttribute('href').replace(/#.*$/, '') + '#ask'); pa(); repaint.push(pa);
    a.addEventListener('click', function () { evPj('ask_tap', 'listing_top'); });
    row.classList.add('npc-has-ask'); row.insertBefore(a, red.nextSibling); row.insertBefore(el('<span class="npc-brk" aria-hidden="true"></span>'), a.nextSibling);
    onLang(); return true;
  }
  /* listing pages without e-Enquiry (ASKLIST): the red button goes to a message form just above the developer's details */
  function listAsk() {
    var btn = $('.hero-action-btns .hero-btn.primary[onclick*="developer"]'), dev = $('#developer'), p = pj(), home = dev && $('.container', dev);
    if (ASKLIST.indexOf(slug) < 0 || $('#e-enquiry') || !btn || !dev || !home || !p.n || !p.i) return;
    askCss();
    var fld = function (k, tag, at) { return '<div class="npc-f" data-f="' + k + '"><label for="npcA-' + k + '"><span data-w="au_' + k + '"></span><i>*</i></label><' + tag + ' id="npcA-' + k + '" aria-required="true" aria-describedby="npcE-' + k + '" ' + at + '></' + tag + '><div class="npc-e" id="npcE-' + k + '" data-w="ae_' + k + '"></div></div>'; };
    var inp = function (k, at) { return fld(k, 'input', at).replace('></input>', '>'); };
    var sec = el('<section class="section npc-au" id="ask-us" data-np-skip="" translate="no"><div class="container"><h2 class="sec-title npc-au-h" tabindex="-1" style="outline:none"></h2><p class="npc-au-s" data-w="auSub"></p>' +
      '<form class="npc-au-c" novalidate><div class="npc-au-1">' + fld('msg', 'textarea', 'rows="4" maxlength="2000"') + '</div><div>' +
      inp('name', 'type="text" name="name" autocomplete="name" autocapitalize="words" autocorrect="off" spellcheck="false" maxlength="100"') +
      inp('phone', 'type="tel" name="tel" autocomplete="tel" inputmode="tel" placeholder="+60 12 345 6789" maxlength="30"') +
      inp('email', 'type="email" name="email" autocomplete="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="you@example.com" maxlength="120"') +
      '<div class="npc-k" data-f="ok"><label><input type="checkbox" id="npcA-ok" aria-required="true" aria-describedby="npcE-ok"><span class="npc-kt"></span></label><div class="npc-e" id="npcE-ok" data-w="ae_ok"></div></div>' +
      '<button type="submit" class="npc-go"></button><div class="npc-n" role="status"></div></div></form></div></section>');
    var form = $('form', sec), ta = $('#npcA-msg', sec), go = $('.npc-go', sec), note = $('.npc-n', sec), busy = false, said = '';
    var f = function (k) { return $('#npcA-' + k, sec); }, v = function (k) { return f(k).value.trim(); };
    var good = { msg: function () { return !!v('msg'); }, name: function () { return !!v('name'); }, phone: function () { var d = v('phone').replace(/\D/g, '').length; return d >= 7 && d <= 15; }, email: function () { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')); }, ok: function () { return f('ok').checked; } };
    function bad(k, is) { f(k).setAttribute('aria-invalid', is ? 'true' : 'false'); $('[data-f="' + k + '"]', sec).classList.toggle('npc-bad', is); }
    function tell(k) { said = k; note.className = 'npc-n' + (k ? k === 'auOk' ? ' ok' : ' no' : ''); note.textContent = k ? t(k) : ''; }
    function paint() {
      $('.npc-au-h', sec).textContent = t('auHead', { p: p.n }); $$('[data-w]', sec).forEach(function (e) { e.textContent = t(e.getAttribute('data-w')); });
      f('name').placeholder = t('name'); $('.npc-kt', sec).innerHTML = t('auTick') + '<i>*</i>'; go.textContent = t(busy ? 'auBusy' : 'auGo'); if (said) tell(said);
    }
    paint(); repaint.push(paint);
    Object.keys(good).forEach(function (k) { f(k).addEventListener(k === 'ok' ? 'change' : 'input', function () { if ($('[data-f="' + k + '"]', sec).classList.contains('npc-bad') && good[k]()) bad(k, false); if (said) tell(''); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (busy) return; tell('');
      var wrong = Object.keys(good).filter(function (k) { var no = !good[k](); bad(k, no); return no; });
      if (wrong.length) { var w = f(wrong[0]); w.focus({ preventScroll: true }); var r = w.getBoundingClientRect(), top = barH(); if (r.top < top + 40 || r.bottom > innerHeight - 40) scrollBy({ top: r.top - top - 90, behavior: calm() ? 'auto' : 'smooth' }); return; }
      function end(k) { busy = false; go.disabled = false; go.textContent = t('auGo'); if (k === 'auOk') form.reset(); tell(k); }
      if (!window.jQuery || !window.jQuery.ajax) return tell('auNo');
      busy = true; go.disabled = true; go.textContent = t('auBusy');
      window.jQuery.ajax({
        type: 'POST', url: '/home/sendEnquiryPromotion/', dataType: 'json', timeout: 30000,
        data: { name: v('name'), telNumber: v('phone'), emailAddr: v('email'), message: v('msg'), projectname: p.n, projectid: p.i, consentAt: new Date().toISOString(), consentText: 'I have read and agree to the Privacy Notice (PDPA) — Saya telah membaca dan bersetuju dengan Notis Privasi (PDPA).', channels: [] },
        success: function (d) { var y = !!d && d.status == true; if (y) evPj('ask_sent', 'listing_no_eenquiry'); end(y ? 'auOk' : 'auNo'); },
        error: function () { end('auNo'); }
      });
    });
    var one = $('.npc-au-1', sec); one.insertBefore(askBox(ta, [['price', 'loan', 'avail', 'plan', 'visit']], p.n), one.firstChild);
    dev.parentNode.insertBefore(sec, dev);
    btn.removeAttribute('onclick');
    btn.addEventListener('click', function () { evPj('ask_tap', 'listing_no_eenquiry'); glide($('.npc-au-h', sec)); });
    onLang(); return true;
  }
  function calm() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }
  /* v1.15: how much of the top of the screen the pinned bars cover right now (they change as the page scrolls) */
  function barH() {
    var h = 0, x = Math.round(innerWidth / 2), y, e, p, f;
    try {
      for (y = 2; y < 260; y += 6) {
        e = document.elementFromPoint(x, y); f = false;
        while (e && e !== document.body && e !== document.documentElement) {
          p = getComputedStyle(e).position;
          if (p === 'fixed' || p === 'sticky') { f = e.getBoundingClientRect().height < 300; break; }
          e = e.parentElement;
        }
        if (!f) break;
        h = y + 6;
      }
    } catch (er) {}
    return h;
  }
  // scroll to a place and hold it there while photos on the way still load, until the visitor does anything
  function glide(to, arrive) {
    function y() { var se = D.scrollingElement || D.documentElement; return Math.min(Math.max(0, Math.round(to.getBoundingClientRect().top + scrollY - barH() - 16)), Math.max(0, se.scrollHeight - innerHeight)); }
    scrollTo({ top: y(), behavior: arrive || calm() ? 'auto' : 'smooth' });
    try { if (!to.hasAttribute('tabindex')) to.setAttribute('tabindex', '-1'); to.style.outline = 'none'; to.focus({ preventScroll: true }); } catch (e) {}
    var n = 0, max = arrive ? 48 : 24, last = -1, jumps = 0, k = ['touchstart', 'wheel', 'keydown', 'mousedown'];
    function stop() { clearInterval(iv); k.forEach(function (e) { removeEventListener(e, stop, true); }); }
    k.forEach(function (e) { addEventListener(e, stop, true); });
    var iv = setInterval(function () { if (++n > max) return stop(); var w = y(); if (scrollY === last && Math.abs(scrollY - w) > 6 && jumps < 8) { jumps++; scrollTo(0, w); } last = scrollY; }, 250);
  }

  /* ---------- listing page ---------- */
  function listing() {
    var r = $('#calcRate');   // every listing: the calculator starts where banks start
    if (r && parseFloat(r.value) === 4) { r.value = '4.25'; r.step = '0.05'; if (typeof window.calcMortgage === 'function') window.calcMortgage(); }
    var card = $('#e-enquiry'); if (!card) return;
    var link = $('#e-enquiry a[href*="/e-enquiry"]'), url = link ? link.getAttribute('href') : path.replace(/\/?$/, '/') + 'e-enquiry/';
    if (link) {   // v1.6: the section's own button lands on the units and says so; the icon and everything else stay the site's
      try {
        var lab = D.createElement('span'); lab.setAttribute('data-np-skip', ''); lab.setAttribute('translate', 'no');
        Array.prototype.slice.call(link.childNodes).forEach(function (n) { if (!/^svg$/i.test(n.nodeName)) link.removeChild(n); });
        link.appendChild(D.createTextNode(' ')); link.appendChild(lab);
        link.setAttribute('href', url.replace(/#.*$/, '') + '#units');
        // one line always: the full words where they fit, the short ones on a narrow button (small phones, BM)
        var paintBtn = function () {
          lab.textContent = '';   // measure the button as the site lays it out, before our words can stretch it
          var cs = getComputedStyle(link), ic = $('svg', link), room = link.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
          var side = ic ? (parseFloat(getComputedStyle(ic).width) || 0) + (parseFloat(cs.columnGap) || 0) : 0, keys = ['listBtn', 'listBtnS'];
          lab.style.whiteSpace = 'nowrap';
          for (var i = 0; i < keys.length; i++) { lab.textContent = t(keys[i]); if (!room || lab.offsetWidth + side <= room + 0.5) return; }
          lab.style.whiteSpace = '';   // narrower than any phone we know: wrap as the site's own words would
        };
        paintBtn(); repaint.push(paintBtn);
        var bq; addEventListener('resize', function () { clearTimeout(bq); bq = setTimeout(paintBtn, 120); }); addEventListener('load', paintBtn);
        if (D.fonts && D.fonts.ready) D.fonts.ready.then(paintBtn);
      } catch (e) {}
    }
    var price = ''; $$('.kf-value').some(function (v) { var x = tidy(v.textContent); if (/^RM\s?[\d,]+$/.test(x)) { price = x; return true; } return false; });
    try { affMarks(); repaint.push(affMarks); } catch (e) {}
    var asked = false, live = null;   // v1.8: { n: open units, from: lowest open price } read from this project's e-Enquiry page
    var known = unitGet(url); if (known) live = { n: known.n, from: known.from };   // v1.9: read in the last 10 min: the bar's first paint has it
    var paintBar = makeBar(function () {
      // v1.13: the price only, no unit count; when that price is an affordable layout's (Rosedale Type A/M, LPHS) its conditions line stays under it
      var shown = live && live.from ? live.from : price ? +price.replace(/[^\d]/g, '') : 0, ap = shown && AFFORD[slug] ? affPrices() : [];
      var note = ap.length && shown <= Math.max.apply(null, ap) * 1.02 ? t('affL') : '';
      if (BUMI) { var std = live && bumi(live.from) ? +live.from : bumi(shown) ? +shown : +Object.keys(BUMI.of).filter(function (k) { return BUMI.of[k] === shown; })[0] || 0; if (std) return [t('barFrom', { p: rm(bumi(std)) }), t('bpL')]; }
      if (live && live.from) return [t('barFrom', { p: rm(live.from) }), note];
      return price ? [t('barFrom', { p: price }), note] : [t('listOpen'), t('listFree')];
    }, function () { var to = url.replace(/#.*$/, '') + '#units', w = window.open(to, '_blank'); if (w) { try { w.opener = null; } catch (e) {} } else location.href = to; }, function () {
      var c = card.getBoundingClientRect();
      return scrollY > innerHeight * 0.8 && (c.top > innerHeight * 0.7 || c.bottom < 0);
    }, countUnits, 'barView');
    // v1.13: very small phones (under 360 px): a tighter bar, so the longest price never runs under the longer button (text 15 px)
    try { var bl = D.querySelector('.npc-bar'); bl.classList.add('npc-bar-l'); var bs = D.createElement('style'); bs.textContent = '@media (max-width:359.98px){.npc-bar.npc-bar-l{gap:8px;padding-left:12px;padding-right:12px}.npc-bar.npc-bar-l button{padding:0 11px;font-size:15px}.npc-bar.npc-bar-l .npc-bar-txt b{font-size:15px}}'; D.head.appendChild(bs); } catch (e) {}
    function countUnits() {   // once, when the bar first shows or the e-Enquiry box comes near: count the open units (about 27 KB)
      if (live || asked || !window.fetch) return; asked = true;   // v1.9: remembered, nothing to download
      fetch(url.replace(/#.*$/, '').replace(/\/?$/, '/'), { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
        var n = 0, lo = 0, k = 0, m, re = /\{"unitNo"[^{}]*\}/g;
        while ((m = re.exec(h))) { var u; try { u = JSON.parse(m[0]); } catch (e) { continue; } k++; if (green(u)) { n++; if (priced(u) && (!lo || +u.price < lo)) lo = +u.price; } }
        if (k && n) { live = { n: n, from: lo }; unitPut(url, n, lo); paintBar(); paintSeal(); }   // no units read, or none open: the bar keeps its words
      }).catch(function () {});
    }
    // v1.10: the tag on the e-Enquiry box: the open-unit number, the words under it
    var spot = $('#e-enquiry .ebooking-spotlight'), seal = null;
    function paintSeal() {
      if (!spot || !live || !(live.n > 0)) return;
      if (!seal) {
        seal = el('<a class="npc-seal" data-np-skip="" translate="no"><b class="npc-seal-n"></b><span class="npc-seal-tag"></span></a>');
        seal.setAttribute('href', url.replace(/#.*$/, '') + '#units'); spot.appendChild(seal);
      }
      var w = t(live.n === 1 ? 'sealOne' : live.n < 20 ? 'sealFew' : 'sealOpen'), sn = sealNum(live.n); $('.npc-seal-tag', seal).textContent = w;
      $('.npc-seal-n', seal).textContent = sn; seal.setAttribute('aria-label', sn + ' ' + w);
    }
    paintSeal(); repaint.push(paintSeal);
    if (spot && !live && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); countUnits(); } }, { rootMargin: '600px 0px' });
      io.observe(spot);
    }
    onLang();
  }

  /* ---------- e-Enquiry page ---------- */
  var BROCHURE = { 'rosedale-by-ancubic': { 'Type B': '2+1' } };   // the approved brochure wins over the unit list
  var slug = (/\/project\/([^\/]+)/.exec(path) || [])[1];
  var AFFORD = { 'rosedale-by-ancubic': ['A/M'] };   // v1.7: affordable layouts with buyer conditions (developer price list), by layout code
  function affCode(x) { var s = tidy(x); return (AFFORD[slug] || []).some(function (c) { return s === c || s.slice(-(c.length + 1)) === ' ' + c; }); }
  function aff(u) { return !!u && affCode(short(u.type)); }
  function affTag(cls) { return '<span class="npc-aff' + (cls ? ' ' + cls : '') + '" data-np-skip="" translate="no">' + esc(t('affL')) + '</span>'; }
  function affPrices() {   // the affordable layouts' prices, from the floor-plan data both pages carry
    var o = []; try { if (typeof floorPlanData !== 'undefined') Object.keys(floorPlanData).forEach(function (b) { Object.keys(floorPlanData[b] || {}).forEach(function (k) {
      var sp = floorPlanData[b][k].specs || [], ty = (sp.filter(function (r) { return r[0] === 'Type'; })[0] || [])[1], pr = (sp.filter(function (r) { return r[0] === 'Price'; })[0] || [])[1];
      var n = +String(pr || '').replace(/[^\d]/g, ''); if (affCode(ty || k) && n) o.push(n); }); }); } catch (e) {}
    try { if (!o.length && typeof allProjectUnits === 'function') allProjectUnits().forEach(function (u) { if (aff(u) && +u.price > 0) o.push(+u.price); }); } catch (e) {}   // the e-Enquiry page: its unit list
    return o;
  }
  function isBumi(x) { var m = tidy(x).match(/RM\s?[\d,]+/g), n = m && m.length === 1 ? +m[0].replace(/[^\d]/g, '') : 0; return !!BUMI && n > 0 && Object.keys(BUMI.of).some(function (k) { return BUMI.of[k] === n; }); }   // one price only, never a range
  function bpTag() { return '<span class="npc-bpl" data-np-skip="" translate="no">' + esc(t('bpL')) + '</span>'; }
  function bpSide() {
    var grid = $('.gallery-grid'), box = null; if (!BUMI || !grid) return;
    function mark() { var p = $('.npe-price', box), b = p && $('b', p), l = p && $('.npc-bpl', p); if (!b || !isBumi(b.textContent)) return; if (!l) p.insertAdjacentHTML('beforeend', bpTag()); else if (l.textContent !== t('bpL')) l.textContent = t('bpL'); }
    function find() { box = $('.npe', grid); if (!box) return false; mark(); new MutationObserver(mark).observe(box, { childList: true }); repaint.push(mark); return true; }
    if (!find()) { var mo = new MutationObserver(function () { if (find()) mo.disconnect(); }); mo.observe(grid, { childList: true }); }
  }
  function bpTile() {   // only once np-pi has laid the facts out: it counts what is inside each tile
    if (!BUMI) return;
    $$('#project-info .npi .pi-tile-value').forEach(function (v) {
      var l = v.nextElementSibling; if (l && !l.classList.contains('npc-bpl')) l = null;
      if (!isBumi(v.textContent)) return; if (l) l.textContent = t('bpL'); else v.insertAdjacentHTML('afterend', bpTag());
    });
  }
  function affMarks() {   // Price From / Starting Price, and the affordable layout's floor-plan price
    if (!AFFORD[slug]) return;
    $$('.npc-aff-kf').forEach(function (e) { e.remove(); });
    var ps = affPrices(); if (ps.length) { var lo = Math.min.apply(null, ps);
      $$('.kf-item .kf-value, .pi-tile-value').forEach(function (v) { var x = tidy(v.textContent); if (/RM\s?[\d,]+/.test(x) && +x.replace(/[^\d]/g, '') === lo) v.insertAdjacentHTML('afterend', affTag('npc-aff-kf')); }); }
    $$('[id^="fpSpecs-"]').forEach(function (tb) {
      $$('.npc-aff', tb).forEach(function (e) { e.remove(); });
      if (!tb.__npcAff) { tb.__npcAff = 1; new MutationObserver(function () { if (!$('.npc-aff', tb)) affMarks(); }).observe(tb, { childList: true, subtree: true }); }   // the site redraws it per layout tab; the language switcher can rewrite a cell
      var rows = $$('tr', tb), ty = rows.filter(function (r) { return r.cells.length > 1 && affCode(r.cells[1].getAttribute('data-np-k') || r.cells[1].textContent); })[0];   // data-np-k: the English the language switcher started from
      if (!ty) return;
      var pr = rows.filter(function (r) { return r.cells.length > 1 && /RM\s?[\d,]+/.test(r.cells[1].textContent) && !/sq/i.test(r.cells[1].textContent); })[0];
      if (pr) pr.cells[1].insertAdjacentHTML('beforeend', affTag('npc-aff-fp'));
    });
  }
  // one choice per real layout: "Type A1 · Left Entrance", "Type A / Aa" and "Type A — 2+1 Bedrooms" group under their type
  function short(x) { var n = tidy(x).split(/\s+[·\/]\s+/)[0]; if (/^Type\b/i.test(n)) n = n.split(/\s+[—–]\s+/)[0]; n = n.trim(); return n ? n.charAt(0).toUpperCase() + n.slice(1) : n; }
  function bedOf(u) { var o = (BROCHURE[slug] || {})[short(u.type)]; if (o) return o; var m = /(\d(?:\+\d)?)\s*Bedrooms?/i.exec(u.type || ''); if (m) return m[1]; var b = +u.bedrooms || 0; return b ? String(b) : ''; }
  // v1.17: standard price -> Bumi price, as listed (never worked out here)
  var BUMI = { 'the-aura-1': { d: '7%', of: { 521510: 485004, 526350: 489506, 532260: 495002, 537100: 499503, 696780: 648005 } } }[slug] || null;
  function bumi(p) { return BUMI && Object.prototype.hasOwnProperty.call(BUMI.of, String(+p)) ? BUMI.of[+p] : 0; }
  function green(u) { return u.status === 'green'; }
  function priced(u) { return +u.price > 0; }
  // v1.9: a project's open-unit count, remembered for 10 minutes in this browser (all tabs), keyed by its e-Enquiry page's path; not personal
  function unitKey(u) { try { return 'npc_units:' + new URL(u, location.href).pathname.replace(/\/?$/, '/'); } catch (e) { return ''; } }
  function unitGet(u) { try { var k = unitKey(u), c = k && JSON.parse(localStorage.getItem(k) || 'null'); if (c && !(Date.now() - c.t < 6e5)) { localStorage.removeItem(k); c = null; } return c && c.n > 0 ? c : null; } catch (e) { return null; } }
  function unitPut(u, n, from) { try { var k = unitKey(u); if (k && n > 0) localStorage.setItem(k, JSON.stringify({ t: Date.now(), n: n, from: from || 0 })); } catch (e) {} }
  function nice(p) { var s = p < 1e6 ? 5e4 : p < 5e6 ? 1e5 : 5e5; return Math.ceil(p / s) * s; }
  function stepsOf(open) {   // from where the open units really are, rounded up; a step catching over 90% is no use
    var pr = open.filter(priced).map(function (u) { return +u.price; }).sort(function (a, b) { return a - b; }), seen = {};
    if (Object.keys(pr.reduce(function (o, p) { o[p] = 1; return o; }, {})).length < 2) return [];
    return [.2, .4, .6, .8].map(function (q) { return nice(pr[Math.floor(q * pr.length)]); }).filter(function (v) { if (seen[v]) return false; seen[v] = 1; var n = pr.filter(function (p) { return p <= v; }).length; return n && n <= pr.length * 0.9; }).sort(function (a, b) { return a - b; }).slice(0, 4);
  }
  function enquiry() {
    var N = window.NPC = { layout: null, budget: 0, note: null, cmp: [] };
    function all() { return allProjectUnits(); }
    function projectName() { return tidy(($('.hero-project-name') || {}).textContent) || cfg('projectName'); }
    function inBudget(u) { return !N.budget || (priced(u) && +u.price <= N.budget); }
    function fits(u) { return (N.layout === null || short(u.type) === N.layout) && inBudget(u); }
    function active() { return N.layout !== null || !!N.budget; }
    N.active = active;
    function blockOf(btn) { var m = /ofbSwitchBlock\((".*?"),/.exec(btn.getAttribute('onclick') || ''); try { return m && JSON.parse(m[1]); } catch (e) { return null; } }
    function placeOf(x) {
      var b = BD[x.block], d = tidy(b && b[String(x.level)] && b[String(x.level)].displayName), m = /^Level\s+(.+)$/i.exec(d);
      if (m) return t('lvl', { n: m[1] });
      return d ? word(d) : levelWord(x.block) === 'level' ? t('lvl', { n: x.level }) : word(levelWord(x.block, true) + ' ' + x.level);
    }
    function towerName(k) { return word(tidy(towerLabel(k))); }
    function isLevelName(x) { var b = BD[x.block], d = b && b[String(x.level)] && b[String(x.level)].displayName; return !d || /^level\b/i.test(d); }

    /* v1.15: the top of "Select Your Unit" (its heading), 12 px under the pinned bars. v1.21: the site plan on screen AND a unit to pick */
    function docY(e, side) { return e.getBoundingClientRect()[side || 'top'] + scrollY; }
    function aim(bk) {
      var up = barH() + 12, top = docY(bk.querySelector('.ofb-head') || bk) - up, to = top;
      try {
        var pick = $$('.npc-qk-b', bk), plan = $('.ofb-plate', bk), im = plan && $('img', plan);
        if (!pick.length) pick = $$('#ofbFloorList .ofb-floor-row', bk).slice(0, 1);   // units without a price: the first level
        if (pick.length) {
          var see = function (i) { return docY(pick[i], 'bottom') + 16 - innerHeight; };   // scrolled this far, the whole button shows
          if (see(Math.min(pick.length, 2) - 1) > top) {
            if (plan && plan.offsetHeight) to = Math.max(top, docY(plan) - up);
            if (see(0) > to) to = Math.max(to, Math.min(see(0), im && im.offsetHeight > 60 ? docY(im, 'bottom') - up - im.offsetHeight / 3 : docY(pick[0].closest('.npc-qk,.ofb-floors-card') || pick[0]) - up));
          }
        }
      } catch (e) { to = top; }
      return Math.max(0, Math.round(to));
    }
    var stA = -1, stD = 0, stT = 0, stN = 0, stY = -1, stJ = 0, stK = ['touchstart', 'wheel', 'keydown', 'mousedown'];
    function unSettle() { clearInterval(stT); stT = 0; stK.forEach(function (k) { removeEventListener(k, unSettle, true); }); }
    function toUnits() {
      var bk = $('#booking'); if (!bk) return;
        scrollTo({ top: aim(bk), behavior: calm() ? 'auto' : 'smooth' });
        // v1.14: photos above can still be loading and push the section down after the jump, and the pinned bars shrink once the
        // units are on screen. v1.15: every 0.25 s for 12 s, once the scroll has stopped, aim again (no animation) if it is more than
        // 6 px off (8 jumps at most): a slow phone settles after 4 s, and Safari does not hold the place when a photo above loads
        // late. The visitor's own touch / wheel / key / click stops it at once.
        // v1.21: a page moved without any of those (scroll bar, screen reader) is left where the visitor put it.
        unSettle(); stN = 0; stY = -1; stJ = 0; stA = -1; stK.forEach(function (k) { addEventListener(k, unSettle, true); });
        stT = setInterval(function () {
          if (++stN > 48) return unSettle();
          var y = scrollY, se = document.scrollingElement || document.documentElement, w = Math.min(aim(bk), Math.max(0, se.scrollHeight - innerHeight));
          if (stA >= 0 && Math.abs(y - stA) > 6 && Math.abs(docY(bk) - stD) < 2) return unSettle();
          if (Math.abs(y - w) <= 6) { stA = y; stD = docY(bk); }
          else if (y === stY && stJ < 8) { stJ++; stA = -1; scrollTo(0, w); }
          stY = scrollY;
        }, 250);
    }
    var _sts = window.scrollToSection;   // v1.21: the page's own units tab lands on the same spot
    if (typeof _sts === 'function') window.scrollToSection = function (id) { return id === 'booking' ? toUnits() : _sts.apply(this, arguments); };
    var openAll = all().filter(green), openCount = openAll.length;
    // v1.18: the projects in ASKPJ: questions to tap, then the message, then name / phone / email
    var formOn = !!$('#contact-us #salesRepForm') && !!$('#srMessage'), topOn = !!ASKPJ[slug] && formOn, askFrom = '', askQs = null, srK = '';
    if (topOn) {
      askCss();
      try {
        var am = $('#srMessage'), mf = am.closest('.psr-field'), nf = $('#srName').closest('.psr-field');
        askQs = askBox(am, [['price', 'loan', 'units', 'plan', 'gallery'], ['price', 'loan', 'units', 'plan', 'gallery'], ['price', 'units', 'loan', 'plan', 'gallery']], cfg('projectName') || projectName());
        nf.parentNode.insertBefore(askQs, nf); if (mf.parentNode === nf.parentNode) nf.parentNode.insertBefore(mf, nf);
      } catch (e) {}
    }

    /* the shortcut under the project name, and the bar while reading */
    D.documentElement.classList.add('npc-hr');   // v1.20: from here the real parts stand where conv/np-conv_v1-20.css kept the space free
    if (openCount) {
      var link = $('.hero-details-link');
      if (link) {
        var cta = el('<div class="npc-hero-cta" data-np-skip=""><button type="button" class="npc-jump"><span class="t"></span><b></b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14"/><path d="m5 12 7 7 7-7"/></svg></button><span class="npc-hero-note"></span></div>');
        var pc = function () { $('.t', cta).textContent = t('heroBtn'); $('b', cta).textContent = t('heroOpen', { n: openCount }); $('.npc-hero-note', cta).textContent = t('heroNote'); };
        pc(); repaint.push(pc); link.parentNode.insertBefore(cta, link.nextSibling); $('.npc-jump', cta).addEventListener('click', toUnits);
        try { heroMore(cta); } catch (e) {}   // v1.20
        if (topOn) {   // v1.18
          var hb = el('<button type="button" class="npc-askh"></button>'), ph = function () { hb.textContent = t('askPj'); }; ph(); repaint.push(ph);
          cta.classList.add('npc-has-ask'); cta.insertBefore(hb, $('.npc-hero-note', cta));
          hb.addEventListener('click', function () { askFrom = 'eenquiry_top'; ev('ask_tap', { ask_from: askFrom }); toAsk(); });
        }
      }
      var from = openAll.filter(priced).map(function (u) { return +u.price; });
      from = from.length ? Math.min.apply(null, from) : 0;
      unitPut(location.pathname, openCount, from);   // v1.9: this project's listing page reads this instead of downloading this page again
      makeBar(function () { return [t(openCount === 1 ? 'units1' : 'unitsN', { n: openCount }), bumi(from) ? t('bpBar', { p: rm(bumi(from)) }) : from ? t('from', { p: rm(from) }) : t('free')]; }, toUnits, function () {
        var b = $('#booking').getBoundingClientRect(), c = $('#contact-us');
        return scrollY > innerHeight * 0.8 && b.top > innerHeight * 0.6 && (!c || c.getBoundingClientRect().top > innerHeight);
      });
    }

    /* v1.20: the price under the name, and the reward block of the form's step 2 */
    function heroMore(cta) {
      if (!cta.parentNode.classList.contains('hero-project-block')) return;   // only where we know the page
      var h1 = $('.hero-project-name', cta.parentNode), low = openAll.filter(priced).sort(function (a, b) { return +a.price - +b.price; })[0], n = low ? +low.price : 0;
      if (!n) $$('#project-info .pi-tile-label').forEach(function (l) {   // the units carry no price: the page's own Starting Price, one plain price only
        var v = $('.pi-tile-value', l.parentNode), m = v && /^(?:From\s+)?RM\s?([\d,]{5,})$/i.exec(tidy(v.getAttribute('data-np-k') || v.textContent));
        if (!n && m && /^(?:Retail )?Starting Price$/i.test(tidy(l.getAttribute('data-np-k') || l.textContent))) n = +m[1].replace(/,/g, '');
      });
      moreCss();
      if (h1 && n) {
        var pr = el('<div class="npc-hero-p" data-np-skip="" translate="no"></div>'), b = bumi(n), pp = function () { pr.innerHTML = esc(t('barFrom', { p: rm(b || n) })) + (b ? ' <small>' + esc(t('bpL')) + '</small>' : '') + (low && aff(low) ? '<small class="b">' + esc(t('affL')) + '</small>' : ''); };
        pp(); repaint.push(pp); h1.parentNode.insertBefore(pr, h1.nextSibling);
      }
      var gs = rewards().filter(function (r) { return r.title && r.img; }).slice(0, 2); if (!gs.length) return;
      var g = el('<div class="npc-gift" data-np-skip="" translate="no"></div>');
      var pg = function () {
        g.innerHTML = '<div class="npc-gift-h"><span>' + esc(t('gfK')) + '</span></div><div class="npc-gift-o">' + gs.map(function (r) { var x = giftName(r.en); return '<div class="npc-gift-c"><img src="' + esc(r.img) + '" alt=""><b>' + esc(x[0]) + '</b><span>' + (esc(x[1]) || '&nbsp;') + '</span>' + (r.value ? '<i><u>' + esc(t('gfW')) + '</u> ' + esc(r.value.replace(/RM\s?/, 'RM\u00a0')) + '</i>' : '') + '</div>'; }).join('<em>' + esc(t('gfOr')) + '</em>') + '</div><p>' + esc(t(gs.length > 1 ? 'gfB' : 'gf1')) + ' <button type="button">' + esc(t('gfT')) + '</button></p>';
      };
      pg(); repaint.push(pg); g.addEventListener('click', function (e) { if (e.target.closest('button')) terms(); });
      cta.parentNode.insertBefore(g, cta.nextSibling); cta.parentNode.classList.add('npc-gift-on');
    }
    function giftName(s) {   // = the form's: "Brand New iPhone Duo (256GB)" -> iPhone Duo, 256GB; "Touch 'n Go eWallet Credit" -> Touch 'n Go, eWallet credit
      var x = tidy(s), m = /\(([^)]+)\)\s*$/.exec(x), n = x.replace(/^brand[\s-]+new\s+/i, '').replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+(e-?wallet\s+)?credits?$/i, '').trim() || x;
      if (m && tidy(m[1])) return [n, tidy(m[1])];
      return [n, /\se-?wallet\s+credits?$/i.test(x) ? t('gfC') : ''];
    }

    /* v1.20: up to three open units above the levels, the lowest-priced one of each layout */
    function quick() {
      var card = $('#booking .ofb-floors-card'), bar = $('#booking .tower-choice-bar'), towers = Object.keys(BD), L = [], seen = {}, by = ''; if (!card) return;
      var tl = $('.tower-choice-label', bar || card); if (tl && /^Choose /.test(tidy(tl.getAttribute('data-np-k') || tl.textContent)) && !/^Choose (Block|Building|Phase|Row|Tower|Zone|Wing):?$/i.test(tidy(tl.getAttribute('data-np-k') || tl.textContent))) tl.style.display = 'none';   // the site takes the first word of the name: "Choose Breeze:"
      towers.forEach(function (b) { Object.keys(BD[b]).forEach(function (l) { BD[b][l].wings.forEach(function (w) { w.units.forEach(function (u) { if (green(u) && priced(u) && u.unitNo != null) L.push({ u: u, block: b, level: l }); }); }); }); });
      if (!L.length || L.length !== openCount) return;   // an open unit without a price: we cannot say which is the lowest
      function num(a, b) { return String(a).localeCompare(String(b), undefined, { numeric: true }); }
      L.sort(function (a, b) { return +a.u.price - +b.u.price || towers.indexOf(a.block) - towers.indexOf(b.block) || num(a.level, b.level) || num(a.u.unitNo, b.u.unitNo); });
      var rows = L.filter(function (x) { var k = short(x.u.type); if (seen[k]) return false; seen[k] = 1; return true; }), kinds = rows.length; rows = rows.slice(0, 3);
      towers.forEach(function (b) { if (Object.keys(BD[b]).length) { var k = kindIn(b); by = !by || by === k ? k : 'x'; } });   // v1.23
      moreCss();
      var q = el('<div class="npc-qk" data-np-skip="" translate="no"></div>');
      function where(x) { return (towers.length > 1 ? [towerName(x.block)] : []).concat(Object.keys(BD[x.block]).length > 1 || isLevelName(x) ? [placeOf(x)] : [], [t('cUnit', { u: x.u.unitNo })]); }
      function paint() {
        q.innerHTML = '<h3>' + esc(t(kinds > 1 ? 'qkH' : openCount > 1 ? 'qkH1' : 'qkH0')) + '</h3><div class="npc-qk-l">' + rows.map(function (x, i) {
          var sq = +x.u.sqft || 0, bed = bedOf(x.u), b = bumi(x.u.price), sub = [short(x.u.type) ? word(short(x.u.type)) : '', bed ? t('bed', { n: bed }) : '', sq && !/\d\s*sf\b/i.test(short(x.u.type)) ? t('sqft', { n: sq.toLocaleString('en-MY') }) : ''].filter(Boolean);
          var nw = function (a) { return a.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join(' '); };
          return '<div class="npc-qk-r"><div class="npc-qk-t"><b>' + esc(rm(+x.u.price)) + '</b>' + (b ? '<div class="npc-qk-bp">' + esc(t('bpL')) + ' <b>' + esc(rm(b)) + '</b></div>' : '') + (aff(x.u) ? affTag() : '') + '<div class="npc-qk-s">' + nw(sub) + '</div><div class="npc-qk-w">' + nw(where(x)) + '</div></div><button type="button" class="npc-qk-b" data-qk="' + i + '" aria-label="' + esc(t('qkB') + ': ' + where(x).join(', ')) + '">' + esc(t('qkB')) + '</button></div>';
        }).join('') + '</div>' + (openCount > rows.length ? '<button type="button" class="npc-qk-a">' + esc(t({ Level: 'qkAL', Floor: 'qkAF', Row: 'qkAR' }[by] || 'qkA', { n: openCount })) + '</button>' : '');
      }
      paint(); repaint.push(paint);
      q.addEventListener('click', function (e) {
        var b = e.target.closest('[data-qk]'); if (b) return quickOpen(rows[+b.getAttribute('data-qk')], +b.getAttribute('data-qk') + 1);
        if (e.target.closest('.npc-qk-a')) { var to = towers.length > 1 && bar && bar.offsetHeight ? bar : card; scrollTo({ top: to.getBoundingClientRect().top + scrollY - barH() - 12, behavior: 'smooth' }); }
      });
      var at = towers.length > 1 && bar && bar.parentNode === card.parentNode ? bar : card;
      at.parentNode.insertBefore(q, at);
    }
    function quickOpen(x, rank) {
      ev('quick_pick', { unit_type: short(x.u.type).slice(0, 40), price_band: band(+x.u.price), rank: String(rank) });
      if (N.picking || N.cmp.length) N.clearCompare();
      if (x.block !== ofbCurrentBlock) { var i = -1; $$('#booking .fp-block-btn').forEach(function (b, k) { if (blockOf(b) === x.block) i = k; }); if (i >= 0) $$('#booking .fp-block-btn')[i].click(); }
      if (active()) N.clear();
      quiet = true; try { selectFloor(x.level); } finally { quiet = false; }
      openUnitInfo(x.u.unitNo);   // not quiet: it counts as a unit opened
    }
    function arrowOff() {   // v1.21: no back-to-top arrow while the open units or the levels are on screen
      var a = D.getElementById('back-top'), els = $$('#booking .npc-qk,#booking .ofb-floors-card'), on = []; if (!a || !els.length) return;
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { on[els.indexOf(e.target)] = e.isIntersecting; }); a.style.visibility = on.some(Boolean) ? 'hidden' : ''; });
      els.forEach(function (e) { io.observe(e); });
    }
    function moreCss() {
      if (D.getElementById('npc-more')) return;
      var F = "'DM Sans',system-ui,'PingFang SC','Microsoft YaHei',sans-serif", s = D.createElement('style'); s.id = 'npc-more';
      s.textContent =
        '.npc-hero-p{margin:0 0 12px;font-family:' + F + ';font-size:calc(22px*var(--npc-k,1));line-height:1.25;font-weight:700;color:#111;letter-spacing:-.01em}.npc-hero-p small{margin-left:6px;font-size:calc(15px*var(--npc-k,1));font-weight:500;color:#4B5563;letter-spacing:0}.npc-hero-p small.b{display:block;margin:2px 0 0}' +
        // the reward block: two equal cards, every line level (same rows in both cards)
        '.npc-gift,.npc-gift *{box-sizing:border-box}.npc-gift{margin:16px 0 0;padding:10px 12px 12px;max-width:440px;border:1px solid #E9D9A8;border-radius:14px;background:#FDF8EA;font-family:' + F + ';color:#111;overflow:hidden}' +
        '.npc-gift-h{display:flex;justify-content:flex-end;margin:0 -12px 10px 0}.npc-gift-h span{padding:7px 14px 7px 22px;background:linear-gradient(180deg,#E8152F,#B5001A);color:#fff;font-size:calc(12px*var(--npc-k,1));font-weight:800;line-height:1;letter-spacing:.08em;white-space:nowrap;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,10px 50%)}' +
        '.npc-gift-o{position:relative;display:flex;gap:12px}.npc-gift-c{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;padding:10px 6px;border:1px solid #E9D9A8;border-radius:12px;background:#fff;text-align:center}' +
        '.npc-gift-c img{display:block;width:100%;max-width:calc(104px*var(--npc-k,1));height:calc(48px*var(--npc-k,1));object-fit:contain;border:0;border-radius:0;background:none}.npc-gift-c b{margin-top:6px;font-size:calc(15px*var(--npc-k,1));font-weight:700;line-height:1.3}.npc-gift-c span{font-size:calc(14px*var(--npc-k,1));font-weight:500;line-height:1.35;color:#5F6368}.npc-gift-c i{margin-top:2px;font-size:calc(15px*var(--npc-k,1));font-style:normal;font-weight:700;line-height:1.35;color:#8A6A1E;white-space:nowrap}' +
        '.npc-gift-o em{position:absolute;left:50%;top:50%;z-index:1;display:grid;place-items:center;min-width:calc(30px*var(--npc-k,1));height:calc(30px*var(--npc-k,1));padding:0 5px;border:2px solid #FDF8EA;border-radius:999px;background:#8A6A1E;color:#fff;font-size:calc(12px*var(--npc-k,1));font-style:normal;font-weight:700;line-height:1;transform:translate(-50%,-50%)}' +
        '.npc-gift p{margin:9px 0 0;font-size:calc(14px*var(--npc-k,1));font-weight:500;line-height:1.4;color:#4B5563;text-align:center}.npc-gift p button{margin:-10px -6px;padding:10px 6px;border:0;background:none;color:#1F2328;font:inherit;text-decoration:underline;text-underline-offset:2px;cursor:pointer}' +
        '@media (min-width:768px){.npc-hero-p{font-size:calc(26px*var(--npc-k,1))}.npc-hero-p small{font-size:calc(17px*var(--npc-k,1))}}' +
        '@media (min-width:1000px){.hero-project-block.npc-gift-on{position:relative;padding-right:calc(420px*var(--npc-k,1));min-height:calc(232px*var(--npc-k,1))}.npc-gift-on>.npc-gift{position:absolute;top:0;right:0;width:calc(380px*var(--npc-k,1));margin:0}}' +
        '.npc-gift-c i u{text-decoration:none}@media (max-width:359.98px){.npc-gift-c i u{display:block}.npc-gift-c img{max-width:84px}.npc-gift-o em{top:34px}}' +
        // the open units
        '.npc-qk,.npc-qk *{box-sizing:border-box}.npc-qk{margin:0 0 20px;padding:18px 16px;border:1px solid #E5E7EB;border-radius:16px;background:#fff;font-family:' + F + ';color:#111}.npc-qk h3{margin:0 0 4px;font-family:inherit;font-size:calc(20px*var(--npc-k,1));font-weight:700;line-height:1.3;letter-spacing:-.01em;color:#111;text-wrap:balance}' +
        '.npc-qk-r{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 0;border-bottom:1px solid #E5E7EB}.npc-qk-t{min-width:0;flex:1 1 auto}.npc-qk-t>b{display:block;font-size:calc(18px*var(--npc-k,1));font-weight:700;line-height:1.3}.npc-qk-bp{font-size:calc(14px*var(--npc-k,1));font-weight:500;line-height:1.35;color:#4B5563}.npc-qk-bp b{color:#111;font-weight:700}' +
        '.npc-qk-s,.npc-qk-w{display:flex;flex-wrap:wrap;margin-left:-12px;clip-path:inset(0 0 0 12px);font-size:calc(14px*var(--npc-k,1));line-height:1.4;color:#5F6368}.npc-qk-s{margin-top:3px;color:#374151}.npc-qk-s span,.npc-qk-w span{position:relative;padding-left:12px}.npc-qk-s span::before,.npc-qk-w span::before{content:"·";position:absolute;left:0;width:12px;text-align:center}' +
        '.npc-qk-b{flex:none;min-height:calc(46px*var(--npc-k,1));padding:0 14px;border:0;border-radius:10px;background:#D0021B;color:#fff;font-family:inherit;font-size:calc(15px*var(--npc-k,1));font-weight:700;line-height:1.2;white-space:nowrap;cursor:pointer}.npc-qk-b:hover{background:#B00217}' +
        '.npc-qk-a{display:block;min-height:calc(44px*var(--npc-k,1));margin:4px 0 -8px;padding:8px 0;border:0;background:none;color:#B00218;font-family:inherit;font-size:calc(15px*var(--npc-k,1));font-weight:700;line-height:1.35;text-align:left;cursor:pointer}.npc-qk-a:hover{text-decoration:underline}' +
        '.npc-qk-l:last-child .npc-qk-r:last-child{border-bottom:0;padding-bottom:0}.npc-qk button:focus-visible,.npc-gift button:focus-visible{outline:2px solid #1F2328;outline-offset:2px}' +
        '@media (min-width:900px){.npc-qk{padding:22px 24px}.npc-qk-l{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:12px 0 0}.npc-qk-r,.npc-qk-l:last-child .npc-qk-r:last-child{flex-direction:column;align-items:stretch;justify-content:space-between;gap:14px;padding:16px;border:1px solid #E5E7EB;border-radius:12px}.npc-qk-b{align-self:flex-start}.npc-qk-a{margin-top:8px}}' +
        '@media (min-width:1200px) and (max-height:720px){.npc-qk-r,.npc-qk-l:last-child .npc-qk-r:last-child{flex-direction:row;align-items:center;gap:10px}.npc-qk-b{align-self:center}}' +   // v1.21: a short laptop screen: the button beside the price
        '@media (max-width:359.98px){.npc-qk{padding:16px 12px}.npc-qk-r{gap:8px}.npc-qk-b{padding:0 10px;font-size:calc(14px*var(--npc-k,1))}}';
      D.head.appendChild(s);
    }

    /* the promotion band: still the sales representative, by design */
    var band_ = $('.sp-promo');
    if (band_) {
      var line = $('.sp-promo-line', band_), btn = $('.sp-promo-cta', band_), span = btn && $('span', btn), copy = $('.sp-promo-copy', band_);
      if (line && btn && span && copy) {
        line.setAttribute('data-np-skip', ''); span.setAttribute('data-np-skip', '');
        var alt = el('<span class="npc-promo-alt" data-np-skip=""><span></span> <button type="button"></button></span>');
        copy.appendChild(alt); $('button', alt).addEventListener('click', toUnits);
        var pp = function () { line.textContent = t('promoLine'); span.textContent = t('promoBtn'); $('span', alt).textContent = t('promoAlt'); $('button', alt).textContent = t('heroBtn'); };
        pp(); repaint.push(pp);
        btn.removeAttribute('onclick');
        btn.addEventListener('click', function () { fillAsk(t('promoMsg', { p: projectName() })); scrollToSection('contact-us'); });
      }
    }
    function fillAsk(msg) { var m = $('#srMessage'); if (m && !m.value) { m.value = msg; m.dispatchEvent(new Event('input', { bubbles: true })); } }

    /* "All 28 units open", and the filter's numbers */
    var _badge = availabilityBadge;
    window.availabilityBadge = function (a, b) {
      if (active()) {
        var nm = N.layout !== null ? word(N.layout) : '';
        return { text: N.layout !== null && N.budget ? t(a === 1 ? 'bM1' : 'bMN', { n: a }) : N.layout !== null ? (nm.length <= 9 ? t(a === 1 ? 'bL1' : 'bLN', { n: a, t: nm }) : t(a === 1 ? 'units1' : 'unitsN', { n: a })) : t(a === 1 ? 'bB1' : 'bBN', { n: a }), tier: a ? 'green' : 'amber' };
      }
      if (a === b && b > 0) return { text: b === 1 ? t('units1') : t('allOpen', { n: b }), tier: 'green' };
      return _badge(a, b);
    };

    /* the filter */
    var rail = $('#ofbFloorList'), box = el('<div class="npc-filter" data-np-skip=""></div>');
    D.documentElement.classList.add('npc-f-on');
    rail.parentNode.insertBefore(box, rail);
    var _match = unitMatchesFilter;
    window.unitMatchesFilter = function (u) { return _match(u) && fits(u); };
    var _floors = renderFloorList;
    window.renderFloorList = function () { _floors(); try { paintFilter(); if (N.picking) tray(); } catch (e) { box.hidden = true; } };
    var _wings = renderWings;
    window.renderWings = function () { _wings(); if (active()) $$('#ofbWingsMount .ofb-wing').forEach(function (w) { if (!$('.ofb-cell', w)) w.classList.add('npc-hide'); }); marks(); try { pickHead(); bumiCells(); } catch (e) {} };
    function pickHead() { var h = $('#ofbWingsMount .ofb-instruction-title'); if (h && tidy(h.textContent) === 'Select Your Unit') h.textContent = 'Pick your unit'; }   // BM / Chinese: the site's switcher, as for the other headings
    // every project: on phones the green "units open" label sat over the "from" price; at some widths the unit boxes cut the last letters of the position
    var gs = D.createElement('style');
    gs.textContent = '@media (min-width:360px) and (max-width:479px){.ofb-floor-row:has(.npc-from){align-items:flex-start!important}}' +
      '.npc-lv{display:flex;align-items:center;justify-content:center;box-sizing:border-box;flex:none;min-width:calc(140px*var(--npc-k,1));min-height:calc(44px*var(--npc-k,1));padding:4px 12px;border:1px solid #D0021B;border-radius:10px;background:#D0021B;color:#fff;font-size:calc(15px*var(--npc-k,1));font-weight:700;line-height:1.2;letter-spacing:0;text-align:center;white-space:nowrap}' +
      '.ofb-floor-row:hover .npc-lv{border-color:#B00217;background:#B00217}.ofb-floor-row .npc-lv.on,.ofb-floor-row:hover .npc-lv.on{border-color:#D0021B;background:#fff;color:#D0021B}' +
      '.ofb-floor-row{transition-property:border-color,background-color,box-shadow,transform!important}.ofb-floor-row *{transition:none!important}' +   // the site animates everything: the row's height moved while the page was landing on the plan
      '.npc-f-lbl{min-width:calc(68px*var(--npc-k,1))}html[data-np-lang="ms"] .npc-f-lbl{min-width:calc(79px*var(--npc-k,1))}' +   // Layout, Budget and Compare start on one line
      '@media (min-width:480px){.ofb-floor-row-stats:has(.npc-lv){gap:16px}}' +
      '@media (max-width:479.98px){.ofb-floor-row:has(.npc-lv){display:grid!important;grid-template-columns:minmax(0,1fr) auto;column-gap:8px;row-gap:0;align-items:start!important;padding:14px 13px}.ofb-floor-row:has(.npc-lv) .ofb-floor-row-main{display:contents}' +
        '.ofb-floor-row:has(.npc-lv) .ofb-floor-row-main>*{grid-column:1}.ofb-floor-row:has(.npc-lv) .ofb-floor-row-title{margin-top:5px}.ofb-floor-row:has(.npc-lv) .ofb-floor-row-total{margin-top:3px;letter-spacing:0!important}' +
        '.ofb-floor-row:has(.npc-lv) .npc-from{font-size:15px;white-space:normal}.ofb-floor-row:has(.npc-lv) .npc-from.npc-bp{grid-column:1/-1;margin-top:6px;font-size:14px}' +
        'html .ofb-floor-row-stats:has(.npc-lv){width:min-content;min-width:126px;max-width:none!important;grid-column:2;grid-row:1/4;flex-direction:column;align-items:stretch;align-self:stretch;justify-content:space-between;gap:8px}.ofb-floor-row-stats:has(.npc-lv) .ofb-floor-row-available{padding:6px 3px;text-align:center}.npc-lv{min-width:0;padding:4px 10px}html[data-np-lang="zh"] .ofb-floor-row-stats:has(.npc-lv){min-width:108px}' +
        '.ofb-floors-card-head .ofb-floors-block-sub{margin-right:10px;white-space:nowrap}.ofb-floors-card-head .ofb-total-units,.ofb-floors-card-head .ofb-tower-availability{margin:6px 6px 0 0!important}}' +
      '@media (max-width:359px),(min-width:1100px) and (max-width:1439px){#ofbWingsMount .ofb-cell .ofb-cell-pos{letter-spacing:0!important;transition:none!important}}' +
      '@media (min-width:1100px) and (max-width:1279px){#ofbWingsMount .ofb-cell .ofb-cell-pos{font-size:12px!important;max-width:none!important;margin-right:-7px}}';
    D.head.appendChild(gs);
    var rov = $('#reservationOverlay');
    if (BUMI) {
      var bs = D.createElement('style');
      bs.textContent = '.npc-bp{color:#4B5563;font-weight:500;line-height:1.3;letter-spacing:0}.npc-bp b{color:#111;font-weight:700}' +
        '.ofb-cell .npc-bp{font-size:var(--npc-bp,13px);white-space:nowrap}#ofbWingsMount.npc-bp2 .ofb-cell .npc-bp b{display:block;font-size:14px}' +
        '.ofb-floor-row .npc-from.npc-bp{margin-top:2px;font-size:14px;font-weight:500;color:#4B5563}' +
        '.npu-price .npc-bp{margin-top:calc(8px*var(--k,1));font-size:calc(15px*var(--k,1))}.npu-price .npc-bp b,.npu-price .npc-bp i{white-space:nowrap;font-style:normal}' +
        '#reservationOverlay .npc-bp{margin-top:4px;font-size:calc(14px*var(--k,1))}' +
        '.npc-cmp-price .npc-bp{display:block;margin-top:2px;font-size:calc(14px*var(--npc-k))}' +
        '#reservationOverlay.npf-x2 .npc-bp{margin-top:0;text-align:right}';
      D.head.appendChild(bs);
      repaint.push(bumiCells);
      var bfit; addEventListener('resize', function () { clearTimeout(bfit); bfit = setTimeout(function () { try { bumiFit(); } catch (e) {} }, 150); });
      if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { try { bumiFit(); } catch (e) {} });
      // the form's unit card is drawn by other layers (and again on a language switch): put the line back whenever it is missing
      if (rov) { new MutationObserver(bumiCard).observe(rov, { childList: true, subtree: true }); repaint.push(function () { $$('.npc-bp', rov).forEach(function (e) { e.remove(); }); bumiCard(); }); }
    }
    if ($('#ofbWingsMount .ofb-cell')) { try { pickHead(); bumiCells(); } catch (e) {} }   // boxes drawn before this file arrived
    function bpLine(p, tag) { return '<' + (tag || 'div') + ' class="npc-bp" data-np-skip="">' + esc(t('bpL')) + ' <b>' + p + '</b></' + (tag || 'div') + '>'; }
    function digits(e) { return bumi(e.textContent.replace(/[^0-9]/g, '')); }
    function bumiCells() {
      if (!BUMI) return;
      $$('#ofbWingsMount .npc-bp').forEach(function (e) { e.remove(); });
      $$('#ofbWingsMount .ofb-cell.green .ofb-cell-price').forEach(function (e) { var v = digits(e); if (v) e.insertAdjacentHTML('afterend', bpLine(v.toLocaleString('en-MY'))); });
      if ($('#ofbWingsMount .npc-bp')) $$('#ofbWingsMount .ofb-price-note').forEach(function (n) { n.setAttribute('data-np-skip', ''); n.textContent = t('bpNote', { d: BUMI.d }); });
      bumiFit();
    }
    // one line at 14 to 13 px where the box is wide enough; else two lines, the label over the price. One way for the whole grid
    function bumiFit() {
      var a = $$('#ofbWingsMount .ofb-cell .npc-bp'), m = $('#ofbWingsMount'), ok = false; if (!a.length) return;
      m.classList.remove('npc-bp2');
      for (var z = 14; z >= 13 && !ok; z -= 0.5) { m.style.setProperty('--npc-bp', z + 'px'); ok = !a.some(function (e) { return e.scrollWidth > e.parentNode.clientWidth - parseFloat(getComputedStyle(e.parentNode).paddingLeft) - 4; }); }
      if (!ok) { m.classList.add('npc-bp2'); m.style.setProperty('--npc-bp', '13px'); }
    }
    function bumiCard() {
      try {
        $$('.npf-pr,.npu2-amt', rov).forEach(function (e) {
          var at = e.closest('.npf-mp') || e, nx = at.nextElementSibling; if (nx && nx.classList.contains('npc-bp')) return;
          var v = digits(e); if (v) at.insertAdjacentHTML('afterend', bpLine('RM ' + v.toLocaleString('en-MY')));
        });
      } catch (e) {}
    }
    function refresh() { setUnitTypePreference('all'); }   // the site's own redraw: levels, then the open level (closed if nothing matches)
    function poolOf(n) { return allUnitsForBlock().filter(function (u) { return green(u) && short(u.type) === n; }); }
    N.setType = function (x) {
      N.note = null; N.layout = x === 'all' ? null : x;
      if (N.layout !== null && N.budget) { var pool = poolOf(N.layout); if (pool.length && !pool.some(inBudget)) { var ps = pool.filter(priced).map(function (u) { return +u.price; }); N.note = ['noLB', { t: N.layout, p: rmk(N.budget), c: ps.length ? rm(Math.min.apply(null, ps)) : '' }]; N.noteIn = ofbCurrentBlock; N.budget = 0; } }
      if (N.layout !== null) ev('filter_use', { filter_type: 'layout', unit_type: N.layout.slice(0, 40) });
      refresh();
    };
    N.setBudget = function (v) {
      N.note = null; var had = N.layout; N.budget = v;
      if (v && had !== null) { var pool = poolOf(had); if (pool.length && !pool.some(inBudget)) { N.note = ['noBL', { t: had, p: rmk(v) }]; N.noteIn = ofbCurrentBlock; N.layout = null; } }
      if (v) ev('filter_use', { filter_type: 'budget', price_band: band(v) });
      refresh();
    };
    N.clear = function () { N.layout = null; N.budget = 0; N.note = null; refresh(); };
    box.addEventListener('click', function (e) {
      var pk = e.target.closest('[data-pk]'); if (pk) return N.openPick(+pk.getAttribute('data-pk'));
      var b = e.target.closest('[data-l],[data-b],[data-go],[data-cl],[data-cu],.npc-f-clear,.npc-f-ask'); if (!b) return;
      if (b.getAttribute('data-cl') !== null) return N.showLayouts();
      if (b.getAttribute('data-cu') !== null) return N.startPick();
      if (b.classList.contains('npc-f-clear')) return N.clear();
      if (b.classList.contains('npc-f-ask')) { fillAsk(t('askMsg', { w: N.layout !== null ? word(N.layout) : N.budget ? t('askBudget', { p: rmk(N.budget) }) : t('askUnit'), p: projectName() })); return scrollToSection('contact-us'); }
      if (b.getAttribute('data-go') !== null) return $$('#booking .fp-block-btn')[+b.getAttribute('data-go')].click();
      if (b.getAttribute('data-l') !== null) { var l = b.getAttribute('data-l'); return N.setType(l === '' || l === N.layout ? 'all' : l); }
      var v = +b.getAttribute('data-b'); N.setBudget(v === N.budget ? 0 : v);
    });
    box.addEventListener('change', function (e) { if (e.target.matches('.npc-sel-b')) return N.setBudget(+e.target.value || 0); if (e.target.matches('.npc-sel')) N.setType(e.target.value === '' ? 'all' : e.target.value); });
    function paintFilter() {
      var units = allUnitsForBlock(), open = units.filter(green), every = all().filter(green);
      // the buttons follow this tower or row: towers can sell different things
      var nameSet = {}; open.forEach(function (u) { var n = short(u.type); if (n) nameSet[n] = 1; }); if (N.layout !== null) nameSet[N.layout] = 1;
      var names = Object.keys(nameSet).sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); });
      var steps = stepsOf(open); if (N.budget && steps.indexOf(N.budget) < 0) { steps.push(N.budget); steps.sort(function (a, b) { return a - b; }); }
      var levelsAll = Object.keys(BD).reduce(function (n, b) { return n + Object.keys(BD[b]).length; }, 0);
      box.hidden = !units.length || levelsAll < 2 || (!active() && names.length < 2 && !steps.length);   // nothing to narrow: stay away
      if (box.hidden) { box.innerHTML = ''; if (active()) { N.layout = null; N.budget = 0; N.note = null; } $$('.ofb-floor-row.npc-hide', rail).forEach(function (r) { r.classList.remove('npc-hide'); }); return; }
      function anyOf(n) { return every.filter(function (u) { return short(u.type) === n; })[0] || all().filter(function (u) { return short(u.type) === n; })[0] || {}; }
      var beds = {}, sizes = {}; names.forEach(function (n) { beds[bedOf(anyOf(n))] = 1; sizes[+anyOf(n).sqft || 0] = 1; });
      function detail(n) { var u = anyOf(n), bed = bedOf(u), sq = +u.sqft || 0; return Object.keys(beds).length > 1 && bed ? t('bed', { n: bed }) : Object.keys(sizes).length > 1 && sq && !/\d\s*sf\b/i.test(n) ? t('sqft', { n: sq.toLocaleString('en-MY') }) : ''; }
      function count(n) { return open.filter(function (u) { return short(u.type) === n && inBudget(u); }).length; }
      var allN = open.filter(inBudget).length;
      function label(n) { var d = detail(n); return word(n) + (d ? ' · ' + d : ''); }
      var layoutRow = '';
      if (names.length >= 2) layoutRow =   // v1.10: a dropdown for any number of layouts
        '<select class="npc-sel" aria-label="' + esc(t('fLayout')) + '"><option value="">' + esc(t('fAll')) + ' (' + allN + ')</option>' + names.map(function (n) { return '<option value="' + esc(n) + '"' + (N.layout === n ? ' selected' : '') + '>' + esc(label(n)) + ' (' + count(n) + ')</option>'; }).join('') + '</select>';
      function budgetFit(v) { return open.some(function (u) { return (N.layout === null || short(u.type) === N.layout) && priced(u) && +u.price <= v; }); }
      function budgetN(v) { return open.filter(function (u) { return (N.layout === null || short(u.type) === N.layout) && (!v || (priced(u) && +u.price <= v)); }).length; }
      var budgetRow = steps.length ? '<select class="npc-sel npc-sel-b" aria-label="' + esc(t('fBudget')) + '">' + [0].concat(steps).map(function (v) { var on = v ? N.budget === v : !N.budget; return '<option value="' + v + '"' + (on ? ' selected' : '') + '>' + esc(v ? t('fUpto', { p: rmk(v) }) : t('fAny')) + ' (' + budgetN(v) + ')</option>'; }).join('') + '</select>' : '';
      var fitNames = {}; open.filter(inBudget).forEach(function (u) { var n = short(u.type); if (n) fitNames[n] = 1; });
      var compareRow = '<div class="npc-f-row"><div class="npc-f-lbl">' + esc(t('fCompare')) + '</div><div class="npc-chips">' + (Object.keys(fitNames).length >= 2 ? '<button type="button" class="npc-chip" data-cl="">' + esc(t('cmpLayouts')) + '</button>' : '') + '<button type="button" class="npc-chip' + (N.picking ? ' on' : '') + '" aria-pressed="' + !!N.picking + '" data-cu="">' + esc(t('cmpUnits')) + '</button></div></div>';
      var hit = open.filter(fits), on = active();
      // v1.7: the three lowest-priced matches in this tower, each with its own level; a tap opens the unit's card
      N.picks = [];
      if (on && hit.length && !N.picking) {
        Object.keys(BD[ofbCurrentBlock] || {}).forEach(function (l) { BD[ofbCurrentBlock][l].wings.forEach(function (w) { w.units.forEach(function (u) { if (green(u) && fits(u) && priced(u) && u.unitNo != null) N.picks.push({ u: u, block: ofbCurrentBlock, level: l }); }); }); });
        N.picks.sort(function (a, b) { return +a.u.price - +b.u.price || String(a.level).localeCompare(String(b.level), undefined, { numeric: true }); });
        N.picks = N.picks.slice(0, 3);
      }
      var picks = N.picks.length ? '<div class="npc-picks"><div class="npc-picks-h">' + esc(t('pkHead')) + '</div>' + N.picks.map(function (x, i) {
        var sq = +x.u.sqft || 0, sub = [sq ? t('sqft', { n: sq.toLocaleString('en-MY') }) : '', N.layout === null && short(x.u.type) ? word(short(x.u.type)) : ''].filter(Boolean).join(' · ');
        var nmx = isLevelName(x) ? t('cLvlUnit', { l: placeOf(x), u: x.u.unitNo }) : t('cUnit', { u: x.u.unitNo });
        return '<button type="button" class="npc-pick" data-pk="' + i + '"><span class="npc-pick-a"><b>' + nmx.split(' · ').map(function (s) { return '<span class="npc-nw">' + esc(s) + '</span>'; }).join(' · ') + '</b>' + (sub ? '<span class="npc-pick-s">' + esc(sub) + '</span>' : '') + (aff(x.u) ? affTag() : '') + '</span><span class="npc-pick-p">' + esc(rm(+x.u.price)) + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>';
      }).join('') + '</div>' : '';
      var lv = Object.keys(BD[ofbCurrentBlock] || {}).filter(function (l) { return floorAvailableCount(l) > 0; });
      var plain = lv.every(function (l) { var d = BD[ofbCurrentBlock][l].displayName; return !d || /^level\b/i.test(d); });
      var where = !on || !lv.length ? '' : lv.length === 1 ? t('onName', { n: placeOf({ block: ofbCurrentBlock, level: lv[0] }) }) : plain ? t('onLevels', { n: lv.length }) : '';
      var prices = hit.filter(priced).map(function (u) { return +u.price; }), fromTxt = on && prices.length ? t('sumFrom', { p: rm(Math.min.apply(null, prices)) }) : '';
      var none = '';
      if (on && !hit.length) {   // only reached when this tower has none: show where they are instead of a blank list
        var what = N.layout !== null ? word(N.layout) : t('noneUnits', { p: rmk(N.budget) });
        var others = $$('#booking .fp-block-btn').map(function (b, i) { var bk = blockOf(b); return { i: i, name: tidy(b.textContent), n: bk && bk !== ofbCurrentBlock && BD[bk] ? Object.keys(BD[bk]).reduce(function (c, f) { return c + BD[bk][f].wings.reduce(function (d, w) { return d + w.units.filter(function (u) { return green(u) && fits(u); }).length; }, 0); }, 0) : 0 }; }).filter(function (o) { return o.n; }).slice(0, 3);
        none = '<div class="npc-none"><b>' + esc(t('none', { w: what, b: towerName(ofbCurrentBlock) })) + '</b><div class="npc-none-a">' + others.map(function (o) { return '<button type="button" class="npc-chip" data-go="' + o.i + '">' + esc(t('see', { b: o.name, n: o.n })) + '</button>'; }).join('') + '</div><button type="button" class="npc-f-ask">' + esc(t('fAsk')) + '</button></div>';
      }
      var note = '';
      if (N.note && N.noteIn !== ofbCurrentBlock) N.note = null;
      if (N.note) { var v = {}; Object.keys(N.note[1]).forEach(function (k) { v[k] = k === 't' ? word(N.note[1][k]) : N.note[1][k]; }); note = t(N.note[0], v); }
      var keep = $$('.npc-chips', box).map(function (s) { return s.scrollLeft; });
      box.innerHTML = (layoutRow ? '<div class="npc-f-row"><div class="npc-f-lbl">' + esc(t('fLayout')) + '</div>' + layoutRow + '</div>' : '')
        + (budgetRow ? '<div class="npc-f-row"><div class="npc-f-lbl">' + esc(t('fBudget')) + '</div>' + budgetRow + '</div>' : '')
        + compareRow
        + (note ? '<div class="npc-f-note">' + esc(note) + '</div>' : '')
        + (on && hit.length ? '<div class="npc-f-sum"><span><b>' + esc(t(hit.length === 1 ? 'units1' : 'unitsN', { n: hit.length })) + '</b>' + esc(where) + esc(fromTxt) + '</span><button type="button" class="npc-f-clear">' + esc(t('fClear')) + '</button></div>' + picks : '')
        + (none ? none + '<div class="npc-f-sum"><span></span><button type="button" class="npc-f-clear">' + esc(t('fClear')) + '</button></div>' : '');
      $$('.npc-chips', box).forEach(function (s, i) { var c = $('.npc-chip.on', s); if (c && c.offsetLeft - s.offsetLeft + c.offsetWidth > s.clientWidth) s.scrollLeft = c.offsetLeft - s.offsetLeft - 12; else s.scrollLeft = c ? 0 : (keep[i] || 0); });
      $$('.ofb-floor-row', rail).forEach(function (r) { r.classList.toggle('npc-hide', on && !!$('.zero', r)); });
    }
    renderFloorList();
    if (currentFloor) renderWings();
    repaint.push(function () { renderFloorList(); if (currentFloor) renderWings(); });
    try { affMarks(); repaint.push(affMarks); addEventListener('load', affMarks); setTimeout(affMarks, 1500); } catch (e) {}   // v1.7: np-pi draws Starting Price on its own time
    if (BUMI) try { bpTile(); repaint.push(bpTile); addEventListener('load', bpTile); setTimeout(bpTile, 1500); } catch (e) {}   // v1.19

    /* phones: one slim bar while choosing units */
    D.documentElement.classList.add('npc-slim');
    function slimTick() { var b = $('#booking').getBoundingClientRect(); D.documentElement.classList.toggle('npc-in-units', isPhone() && b.top < 140 && b.bottom > 260); }
    addEventListener('scroll', slimTick, { passive: true }); addEventListener('resize', slimTick); slimTick();
    var _sf = selectFloor, quiet = false;   // quiet: we moved the page ourselves, so it isn't counted as a tap
    window.selectFloor = function (l) {
      _sf(l); if (!quiet) ev('level_tap', { level: String(l).slice(0, 30) });
      if (N.picking) tray();
      // the site scrolls 206 px short of a tapped level to clear its bars; with the slim bar the level plan sits right under it
      if (isPhone()) setTimeout(function () { var c = $('#ofbWingsCard'); if (c) { scrollTo({ top: c.getBoundingClientRect().top + scrollY - 64, behavior: 'instant' }); slimTick(); } }, 80);
    };

    /* the incentive as pictures, from the page's own incentives section */
    function rewards() { return $$('#how-it-works .rw-band').map(function (b) { var i = $('img', b), v = $('.rw-value', b), m = v && /RM\s?[\d,]+/.exec(v.textContent); var te = $('.rw-title', b); return { img: i && i.src, title: tidy((te || {}).textContent), en: tidy((te && te.getAttribute('data-np-k')) || (i && i.alt) || (te || {}).textContent), value: m ? m[0] : '' }; }).filter(function (r) { return r.img; }); }
    function terms() { var m = $('#ebooking-tnc-modal'); if (m) { if (m.parentNode !== D.body) D.body.appendChild(m); m.style.zIndex = 100005; m.style.display = 'flex'; } }
    function rewardRow() {
      var rs = rewards(); if (!rs.length) return null;
      var worth = rs.every(function (r) { return r.value === rs[0].value; }) ? rs[0].value : '';
      var head = rs.length > 1 ? (worth ? t('rwMany', { v: worth }) : t('rwManyNo')) : (worth ? t('rwOne', { v: worth }) : t('rwOneNo'));
      var r = el('<button type="button" class="npc-rw" data-np-skip=""><span class="npc-rw-imgs">' + rs.slice(0, 3).map(function (x) { return '<span class="npc-rw-i"><img src="' + esc(x.img) + '" alt="' + esc(x.title) + '"></span>'; }).join('') + '</span><span class="npc-rw-txt"><b>' + esc(head) + '</b><span>' + esc(t('rwSub')) + ' <u>' + esc(t('rwTc')) + '</u></span></span></button>');
      r.addEventListener('click', terms);
      return r;
    }

    /* unit details, ranked */
    function shareUnit(u) {
      var url = location.origin + path.replace(/\/?$/, '/') + '?u=' + encodeURIComponent([ofbCurrentBlock, currentFloor, u.unitNo].join('~'));
      ev('unit_share', { unit_type: short(u.type).slice(0, 40) });
      if (navigator.share) { navigator.share({ title: projectName(), url: url }).catch(function () {}); return; }
      function done() { toast(t('copied')); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { prompt('', url); }); else prompt('', url);
    }
    function toast(s) { $('.npc-toast') && $('.npc-toast').remove(); var x = el('<div class="npc-toast" data-np-skip="">' + esc(s) + '</div>'); D.body.appendChild(x); setTimeout(function () { x.remove(); }, 2000); }
    var ICON = { share: '<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>', plus: '<path d="M12 5v14"/><path d="M5 12h14"/>', tick: '<path d="m5 12 5 5 9-10"/>' };
    function paintPopup() {
      var ov = $('#unitInfoOverlay'), info = ov && $('.npu-info', ov), u = typeof currentUnit !== 'undefined' && currentUnit;
      if (!info || !u || !ov.classList.contains('open')) return;
      $$('.npc-ud,.npc-left-pill,.npc-aff-card,.npc-bp', info).forEach(function (e) { e.remove(); });
      if (bumi(u.price) && $('.npu-price', info)) $('.npu-price', info).insertAdjacentHTML('beforeend', '<div class="npc-bp" data-np-skip="">' + t('bpPop', { p: 'RM ' + bumi(u.price).toLocaleString('en-MY'), d: BUMI.d }) + '</div>');
      var id = $('.npu-id', info), row = $('.npc-idrow', info);
      if (id) {
        if (!row) { row = el('<div class="npc-idrow"></div>'); id.parentNode.insertBefore(row, id); row.appendChild(id); }
        var old = $('.npc-ud-acts', row); if (old) old.remove();
        var added = N.cmp.some(function (x) { return x.u === u; });
        var acts = el('<div class="npc-ud-acts" data-np-skip=""><button type="button" class="npc-share-btn" aria-label="' + esc(t('share')) + '"><svg viewBox="0 0 24 24">' + ICON.share + '</svg><span class="lbl">' + esc(t('share')) + '</span></button><button type="button" class="npc-cmp-btn' + (added ? ' on' : '') + '" aria-label="' + esc(t('compare')) + '"><svg viewBox="0 0 24 24">' + (added ? ICON.tick : ICON.plus) + '</svg><span class="lbl">' + esc(added ? t('added') : t('compare')) + '</span></button></div>');
        row.appendChild(acts);
        $('.npc-share-btn', acts).addEventListener('click', function () { shareUnit(u); });
        $('.npc-cmp-btn', acts).addEventListener('click', function () { N.addCompare(); });
      }
      var lvl = BD[ofbCurrentBlock][String(currentFloor)].wings.reduce(function (a, w) { return a.concat(w.units); }, []), left = lvl.filter(green).length;
      var pill = $('.npu-pill', info);
      if (pill) {
        var wrap = $('.npc-pills', info); if (!wrap) { wrap = el('<div class="npc-pills"></div>'); pill.parentNode.insertBefore(wrap, pill); wrap.appendChild(pill); }
        if (lvl.length > 1) wrap.appendChild(el('<div class="npc-left-pill" data-np-skip="">' + esc(left === lvl.length ? t('allOpen', { n: left }) : t('left', { a: left, b: lvl.length })) + '</div>'));
      }
      var box2 = el('<div class="npc-ud" data-np-skip="">' + (priced(u) ? '<div class="npc-loan"><div class="npc-loan-l"><div class="npc-loan-t">' + esc(t('loanT')) + '</div><div class="npc-loan-s">' + esc(t('loanS')) + '</div></div><div class="npc-loan-v">' + rm(monthly(+u.price)) + '<small>' + esc(t('loanM')) + '</small></div></div>' : '') + '</div>');
      var rw = rewardRow(); if (rw) { rw.removeAttribute('data-np-skip'); box2.appendChild(rw); }
      var anchor = $('.npu-price', info), rooms = $('.npu-rooms', info);   // hidden prices have no price block: same place, above the rooms
      if (anchor) anchor.parentNode.insertBefore(box2, anchor.nextSibling); else if (rooms) rooms.parentNode.insertBefore(box2, rooms); else info.appendChild(box2);
      if (aff(u) && priced(u)) box2.insertAdjacentHTML('beforebegin', '<div class="npc-aff-card" data-np-skip="">' + affTag() + '</div>');   // v1.7
      var bed = bedOf(u), room = $('.npu-room b', info); if (room && bed && (BROCHURE[slug] || {})[short(u.type)]) room.textContent = bed;
      try { paintAsk(ov); } catch (e) {}
    }

    /* v1.17: "Ask about this project", a quieter second button, on these projects only */
    var ASK = { 'breeze-hill': 1 }, askOn = !!ASK[slug] && formOn, askWrote = '';
    if (askOn) {
      var as = D.createElement('style');
      as.textContent = '.npc-askp{display:flex;align-items:center;justify-content:center;width:100%;min-height:calc(44px*var(--k,1));margin-top:calc(10px*var(--k,1));padding:calc(8px*var(--k,1)) calc(16px*var(--k,1));border:1px solid #C9CDD2;border-radius:calc(8px*var(--k,1));background:#fff;color:#1F2328;font-family:inherit;font-size:calc(15px*var(--k,1));font-weight:600;line-height:1.25;text-align:center;cursor:pointer}' +
        '.npc-askp:hover{border-color:#1F2328}' +
        '.npc-askp:focus-visible{outline:2px solid #1F2328;outline-offset:2px}' +
        '#unitInfoOverlay.npc-ask-on .npu-note{display:none}' +
        '.npc-askn{margin-top:calc(8px*var(--k,1));font-size:calc(14px*var(--k,1));line-height:1.3;color:#5F6B62;text-align:center}.npc-askn b{color:#111;font-weight:700}' +
        '@media (min-width:900px){#unitInfoOverlay.npc-ask-on .npu-foot{padding-top:calc(12px*var(--k,1));padding-bottom:calc(14px*var(--k,1))}}' +
        '@media (max-width:480px){#unitInfoOverlay.npc-ask-on .npu-foot{padding-top:10px;padding-bottom:12px}.npc-askp{margin-top:8px}.npc-askn{margin-top:6px}}@media (max-width:349px){html[data-np-lang="ms"] .npc-askn span{display:none}}' +
        // wide but short, or a tablet held upright: the two buttons share one row, so the foot is no taller than before
        '@media (min-width:560px) and (max-width:899px){#unitInfoOverlay.npc-ask-on .npu-foot{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);column-gap:12px}#unitInfoOverlay.npc-ask-on .npu-foot>*{grid-column:1/-1}#unitInfoOverlay.npc-ask-on .npu-foot>.npu-cta{grid-column:1}#unitInfoOverlay.npc-ask-on .npu-foot>.npc-askp{grid-column:2;margin-top:0}}';
      D.head.appendChild(as);
    }
    if (askOn || topOn) try {   // the form was really sent: the server said yes. The other form that posts to the same address has no consentAt.
      window.jQuery(D).ajaxSuccess(function (e, xhr, o, d) {
        if (!/\/home\/sendEnquiryPromotion\//.test(String(o && o.url)) || !/(^|&)consentAt=/.test(String(o && o.data))) return;
        if (typeof d === 'string') d = JSON.parse(d);
        if (d && d.status == true) { ev('ask_sent', { ask_from: askFrom || 'page' }); srSay('srOk'); }
      });
      window.jQuery(D).ajaxError(function (e, xhr, o) { if (/\/home\/sendEnquiryPromotion\//.test(String(o && o.url)) && /(^|&)consentAt=/.test(String(o && o.data))) srSay('auNo'); });
    } catch (e) {}
    function srSay(k) {   // v1.19
      var n = topOn && $('#srNoticeDiv'); if (!n) return;
      n.className = 'noticeDiv ' + (k === 'srOk' ? 'successmsg' : 'errormsg'); n.style.display = 'block'; n.innerHTML = '<span class="npc-sr" data-np-skip="" translate="no"></span>'; srK = k; srP();
    }
    function srP() { var e = srK && $('#srNoticeDiv .npc-sr'); if (e) e.textContent = t(srK); }
    if (topOn) repaint.push(srP);
    function paintAsk(ov) {
      if (!askOn) return;
      var ft = $('.npu-foot', ov), red = ft && $('.npu-cta', ft); if (!red) return;
      $$('.npc-askp,.npc-askn', ft).forEach(function (e) { e.remove(); });
      var b = el('<button type="button" class="npc-askp" data-np-skip="">' + esc(t('askPj')) + '</button>'), n = el('<div class="npc-askn" data-np-skip="">' + t('askNote') + '</div>');
      b.addEventListener('click', goAsk);
      red.parentNode.insertBefore(b, red.nextSibling); b.parentNode.insertBefore(n, b.nextSibling);
      ov.classList.add('npc-ask-on');
    }
    function goAsk() {
      var u = currentUnit, x = { u: u, block: ofbCurrentBlock, level: currentFloor }, m = $('#srMessage');
      askFrom = 'unit_popup';
      ev('ask_tap', { ask_from: askFrom, unit_type: short(u.type).slice(0, 40) });
      if (typeof window.closeUnitInfo === 'function') window.closeUnitInfo();
      var hi = t('askHi', { p: cfg('projectName') || projectName() }), old = askWrote && m.value.indexOf(askWrote) === 0 ? askWrote : m.value.indexOf(hi + '\n') === 0 ? hi : '', keep = m.value.slice(old.length);   // our own first line is renewed with this unit. What stands after it is never touched
      if (old) m.value = '';
      var where = (Object.keys(BD).length > 1 ? [towerName(x.block)] : []).concat(isLevelName(x) ? [placeOf(x)] : [], [t('cUnit', { u: u.unitNo })]).join(t('cSep'));
      if (!m.value) { askWrote = t('askPjMsg', { p: projectName(), u: where }); fillAsk(askWrote + keep); }
      toAsk();
    }
    // phones: the form itself (its section opens with a page of text); wider screens: the section's heading, the form is beside the text
    function toAsk(arrive) {
      var f = $('#contact-us .psr-form'), s = $('#contact-us'), h = $('.sec-header', s) || s;
      var to = f && f.getBoundingClientRect().top - h.getBoundingClientRect().top > 260 ? f : h;
      // the first place from which the questions show whole, or the message when it is already written
      if (askQs && f) { var m = $('#srMessage'), full = m && m.value.trim(), mf = m && m.closest('#salesRepForm > *') || m, need = full ? mf : askQs, c = [to, f, askQs, need], room = innerHeight - Math.max(barH(), innerWidth < 768 ? 160 : 124) - 32;   // the bars tuck away over the units and are back at the form
        for (var i = to === f ? 1 : 0; i < c.length; i++) { to = c[i]; if (need.getBoundingClientRect().bottom - to.getBoundingClientRect().top <= room) break; } }
      glide(to, arrive);
    }
    N.popup = paintPopup; setTimeout(function () { try { if (openCount) quick(); } catch (e) {} try { arrowOff(); } catch (e) {} }, 0);   // v1.20: once everything below is in place
    var _open = openUnitInfo;
    window.openUnitInfo = function (no) {
      if (N.picking && !quiet) { var f = BD[ofbCurrentBlock] && BD[ofbCurrentBlock][String(currentFloor)], hit = f && f.wings.reduce(function (a, w) { return a.concat(w.units); }, []).filter(function (x) { return x.unitNo === no && green(x); })[0]; if (hit) return pick(hit, ofbCurrentBlock, currentFloor); }
      _open(no);
      try {
        paintPopup();
        var u = typeof currentUnit !== 'undefined' && currentUnit;
        if (!quiet && u && $('#unitInfoOverlay').classList.contains('open')) {
          var ty = short(u.type).slice(0, 40), b = band(+u.price);
          ev('unit_open', { unit_type: ty, price_band: b });
          if (typeof window.fbq === 'function') { var p = { content_category: 'e_enquiry' }, n = cfg('projectName'), i = cfg('projectId'); if (n) p.content_name = n.slice(0, 100); if (/^\d{1,6}$/.test(i)) p.project_id = i; if (ty) p.unit_type = ty; window.fbq('track', 'ViewContent', p); }
        }
      } catch (e) {}
    };
    repaint.push(paintPopup);

    /* compare any two units: Compare closes the pop-up, the next green unit tapped opens the comparison */
    function pick(u, block, level) {
      var at = -1; N.cmp.forEach(function (x, i) { if (x.u === u) at = i; });
      if (at >= 0) N.cmp.splice(at, 1); else { if (N.cmp.length >= 2) N.cmp.shift(); N.cmp.push({ u: u, block: block, level: level }); ev('unit_compare', { unit_type: short(u.type).slice(0, 40) }); }
      N.picking = N.cmp.length < 2;
      after();
      if (at < 0 && N.cmp.length === 2) N.showCompare();
    }
    function after() { tray(); marks(); try { paintFilter(); } catch (e) {} }
    N.addCompare = function () {
      var u = currentUnit; if (!u) return;
      if (typeof window.closeUnitInfo === 'function') window.closeUnitInfo();
      pick(u, ofbCurrentBlock, currentFloor);
    };
    N.startPick = function () { var was = N.picking; N.cmp = []; N.picking = !was; after(); };
    N.clearCompare = function () { N.cmp = []; N.picking = false; after(); };
    function nm(x) { return isLevelName(x) ? placeOf(x) + ' · ' + x.u.unitNo : x.u.unitNo; }
    function marks() {
      $$('#ofbWingsMount .ofb-cell.green').forEach(function (c) {
        var m = /openUnitInfo\('(.*)'\)/.exec(c.getAttribute('onclick') || ''), no = m && m[1];
        c.classList.toggle('npc-picked', !!no && N.cmp.some(function (x) { return x.block === ofbCurrentBlock && String(x.level) === String(currentFloor) && x.u.unitNo === no; }));
      });
    }
    function tray() {
      var o = $('.npc-tray'); if (o) o.remove();
      var on = !!N.picking || !!N.cmp.length; D.documentElement.classList.toggle('npc-tray-on', on); if (!on) return;
      var n = N.cmp.length;
      var top = n === 2 ? t('cPicked', { n: 2 }) : n === 1 ? t('cPick1', { u: nm(N.cmp[0]) }) : t('cPick2');
      var sub = n === 2 ? N.cmp.map(nm).join('  vs  ') : n === 1 ? t('cMore') : currentFloor ? t('cSide') : t('c' + kindIn(ofbCurrentBlock));
      var x = el('<div class="npc-tray" data-np-skip=""><button type="button" class="npc-tray-x" aria-label="' + esc(t('clearCmp')) + '">×</button><div class="npc-tray-txt"><b>' + esc(top) + '</b><span>' + esc(sub) + '</span></div>' + (n === 2 ? '<button type="button" class="npc-tray-go">' + esc(t('compare')) + '</button>' : '') + '</div>');
      $('.npc-tray-x', x).addEventListener('click', N.clearCompare);
      if (n === 2) $('.npc-tray-go', x).addEventListener('click', N.showCompare);
      D.body.appendChild(x);
    }
    repaint.push(tray);
    N.openPick = function (i) {   // v1.7: open a listed match's own card; the filter stays as chosen
      var x = (N.picks || [])[i]; if (!x || x.block !== ofbCurrentBlock) return;
      ev('match_open', { unit_type: short(x.u.type).slice(0, 40), price_band: band(+x.u.price), rank: String(i + 1) });
      quiet = true; try { selectFloor(x.level); openUnitInfo(x.u.unitNo); } finally { quiet = false; }
    };
    function goUnit(x) {   // take the buyer to this unit's form, whichever tower and level it is on
      var s = $('.npc-cmp'); if (s) s.remove();
      N.picking = false;
      if (x.block !== ofbCurrentBlock) { var i = -1; $$('#booking .fp-block-btn').forEach(function (b, k) { if (blockOf(b) === x.block) i = k; }); if (i >= 0) $$('#booking .fp-block-btn')[i].click(); }
      if (active()) N.clear();
      quiet = true; selectFloor(x.level); openUnitInfo(x.u.unitNo); quiet = false;
      if (typeof window.openReservationForm === 'function') window.openReservationForm();
    }
    N.showCompare = function () {
      var o = $('.npc-cmp'); if (o) o.remove();
      var A = N.cmp[0], B = N.cmp[1]; if (!A || !B) return;
      var hasPrice = priced(A.u) && priced(B.u), towers = Object.keys(BD).length > 1;
      function psf(x) { return +x.u.price / +x.u.sqft; }
      function own(s) { return '<npc-o data-np-skip="">' + esc(s) + '</npc-o>'; }
      function site(s) { return '<npc-w>' + esc(s) + '</npc-w>'; }
      function head(x) { return isLevelName(x) ? t('cLvlUnit', { l: placeOf(x), u: x.u.unitNo }) : t('cUnit', { u: x.u.unitNo }); }
      function col(x) { var img = getUnitFloorPlanImage(x.u); return '<div class="npc-cmp-col"><div class="npc-cmp-plan">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(short(x.u.type)) + '">' : '') + '</div><div class="npc-cmp-id">' + own(head(x)) + '<span>' + site(short(x.u.type)) + (x.u.position ? ' · ' + site(x.u.position) : '') + '</span></div>' + (hasPrice ? '<div class="npc-cmp-price" data-np-skip="">' + rm(+x.u.price) + (bumi(x.u.price) ? bpLine(rm(bumi(x.u.price)), 'span') : '') + '</div>' : '') + '<button type="button" class="npc-cmp-chg" data-np-skip="">' + esc(t('cChange')) + '</button></div>'; }
      function row(lbl, f, isSite) { var a = f(A), b = f(B); if (!a && !b) return ''; function cell(v) { return '<div><small>' + own(lbl) + '</small>' + (isSite ? site(v || '-') : own(v || '-')) + '</div>'; } return '<div class="npc-cmp-r">' + cell(a) + cell(b) + '</div>'; }
      var dp = Math.abs(+A.u.price - +B.u.price), ds = Math.abs((+A.u.sqft || 0) - (+B.u.sqft || 0));
      var gap = [hasPrice && dp ? t('cApart', { p: rm(dp) }) : '', ds ? t('cSqApart', { n: ds.toLocaleString('en-MY') }) : ''].filter(Boolean).join(t('cSep'));
      var s = el('<div class="npc-cmp"><div class="npc-cmp-sheet"><div class="npc-cmp-head"><h3 data-np-skip="">' + esc(t('cTitle')) + '</h3><button type="button" class="npc-cmp-x" aria-label="×">×</button></div>' + (gap ? '<div class="npc-cmp-sub" data-np-skip="">' + esc(gap + t('cStop')) + '</div>' : '') + '<div class="npc-cmp-grid">' + col(A) + col(B) + '</div><div class="npc-cmp-rows">'
        + row(t('cBuilt'), function (x) { return +x.u.sqft ? t('sqft', { n: (+x.u.sqft).toLocaleString('en-MY') }) : ''; })
        + (hasPrice && +A.u.sqft && +B.u.sqft ? row(t('cPsf'), function (x) { return 'RM' + Math.round(psf(x)); }) : '')
        + (hasPrice ? row(t('loanT'), function (x) { return rm(monthly(+x.u.price)); }) : '')
        + row(t('cBed'), function (x) { return bedOf(x.u); })
        + row(t('cBath'), function (x) { return +x.u.bathrooms ? String(x.u.bathrooms) : ''; })
        + row(t('cWhere'), function (x) { return (towers ? towerName(x.block) + ' · ' : '') + placeOf(x); })
        + row(t('cFace'), function (x) { return x.u.viewType || x.u.face || ''; }, true)
        + row(t('cPos'), function (x) { return x.u.position || ''; }, true)
        + '</div>' + (hasPrice ? '<div class="npc-cmp-note" data-np-skip="">' + esc(t('cNote')) + '</div>' : '') + '<div class="npc-cmp-cta" data-np-skip=""><button type="button" class="a">' + esc(t('cEnq', { u: A.u.unitNo })) + '</button><button type="button" class="b">' + esc(t('cEnq', { u: B.u.unitNo })) + '</button></div></div></div>');
      $('.npc-cmp-x', s).addEventListener('click', function () { s.remove(); });
      s.addEventListener('click', function (e) { if (e.target === s) s.remove(); });
      function esc2(e) { if (e.key === 'Escape') { s.remove(); D.removeEventListener('keydown', esc2); } }
      D.addEventListener('keydown', esc2);
      $$('.npc-cmp-chg', s).forEach(function (c, i) { c.addEventListener('click', function () { s.remove(); N.cmp.splice(i, 1); N.picking = true; after(); }); });
      $('.npc-cmp-cta .a', s).addEventListener('click', function () { goUnit(A); });
      $('.npc-cmp-cta .b', s).addEventListener('click', function () { goUnit(B); });
      D.body.appendChild(s);
    };

    /* compare two layouts at once: what is open in this tower or row, inside the budget if one is set */
    N.showLayouts = function (A, B) {
      var o = $('.npc-cmp'); if (o) o.remove();
      var m = {}; allUnitsForBlock().filter(green).filter(inBudget).forEach(function (u) { var n = short(u.type); if (n) (m[n] = m[n] || []).push(u); });
      var names = Object.keys(m).sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); });
      if (names.length < 2) return;
      if (!A) ev('layout_compare', {});
      if (!m[A]) A = N.layout !== null && m[N.layout] ? N.layout : names[0];
      function sig(n) { var u = m[n][0]; return bedOf(u) + '|' + (+u.sqft || 0); }   // open on two layouts that really differ
      if (!m[B] || B === A) B = names.filter(function (n) { return n !== A && sig(n) !== sig(A); })[0] || names.filter(function (n) { return n !== A; })[0];
      function uniq(a) { return a.filter(function (v, i) { return v && a.indexOf(v) === i; }); }
      function span(a, f) { var lo = Math.min.apply(null, a), hi = Math.max.apply(null, a); return lo === hi ? f(lo) : f(lo) + ' - ' + f(hi); }
      function comma(n) { return (+n).toLocaleString('en-MY'); }
      function facts(n) {
        var us = m[n], pr = us.filter(priced), sq = us.map(function (u) { return +u.sqft || 0; }).filter(Boolean), psf = pr.filter(function (u) { return +u.sqft; }).map(function (u) { return +u.price / +u.sqft; });
        var low = pr.length ? Math.min.apply(null, pr.map(function (u) { return +u.price; })) : 0;
        var cheap = low ? pr.filter(function (u) { return +u.price === low; })[0] : us[0];
        return {
          n: n, count: us.length, low: low, img: getUnitFloorPlanImage(cheap),
          sq: sq.length ? t('sqft', { n: span(sq, comma) }) : '', psf: psf.length ? t('from', { p: 'RM' + Math.round(Math.min.apply(null, psf)) }) : '',
          mon: low ? t('from', { p: rm(monthly(low)) }) : '', bed: uniq(us.map(bedOf)).join(' / '), bath: uniq(us.map(function (u) { return +u.bathrooms ? String(u.bathrooms) : ''; })).join(' / ')
        };
      }
      var a = facts(A), b = facts(B), hasPrice = !!(a.low && b.low);
      function pickOf(me, other) {
        if (names.length === 2) return '<div class="npc-cmp-name">' + esc(word(me)) + '</div>';
        return '<div class="npc-cmp-name"><select class="npc-sel npc-cmp-pick" aria-label="' + esc(t('fLayout')) + '">' + names.filter(function (n) { return n !== other; }).map(function (n) { return '<option value="' + esc(n) + '"' + (n === me ? ' selected' : '') + '>' + esc(word(n)) + '</option>'; }).join('') + '</select></div>';
      }
      function col(f, other) { return '<div class="npc-cmp-col">' + pickOf(f.n, other) + '<div class="npc-cmp-plan">' + (f.img ? '<img src="' + esc(f.img) + '" alt="' + esc(f.n) + '">' : '') + '</div>' + (hasPrice ? '<div class="npc-cmp-price">' + esc(t('from', { p: rm(f.low) })) + (bumi(f.low) ? '<span class="npc-bp">' + esc(t('bpFrom', { p: rm(bumi(f.low)) })) + '</span>' : '') + '</div>' : '') + '</div>'; }
      function row(lbl, x, y) { if (!x && !y) return ''; function cell(v) { return '<div><small>' + esc(lbl) + '</small>' + esc(v || '-') + '</div>'; } return '<div class="npc-cmp-r">' + cell(x) + cell(y) + '</div>'; }
      var s = el('<div class="npc-cmp" data-np-skip=""><div class="npc-cmp-sheet"><div class="npc-cmp-head"><h3>' + esc(t('cLTitle')) + '</h3><button type="button" class="npc-cmp-x" aria-label="×">×</button></div>' + (N.budget ? '<div class="npc-cmp-sub">' + esc(t('cOnly', { p: rmk(N.budget) })) + '</div>' : '') + '<div class="npc-cmp-grid">' + col(a, B) + col(b, A) + '</div><div class="npc-cmp-rows">'
        + row(t('cOpen'), String(a.count), String(b.count))
        + row(t('cBed'), a.bed, b.bed)
        + row(t('cBath'), a.bath, b.bath)
        + row(t('cBuilt'), a.sq, b.sq)
        + (hasPrice ? row(t('cPsf'), a.psf, b.psf) : '')
        + (hasPrice ? row(t('loanT'), a.mon, b.mon) : '')
        + '</div>' + (hasPrice ? '<div class="npc-cmp-note">' + esc(t('cNote')) + '</div>' : '') + '<div class="npc-cmp-cta"><button type="button" class="a">' + esc(t('cSee', { t: word(A) })) + '</button><button type="button" class="b">' + esc(t('cSee', { t: word(B) })) + '</button></div></div></div>');
      function close() { s.remove(); D.removeEventListener('keydown', esc2); }
      function esc2(e) { if (e.key === 'Escape') close(); }
      D.addEventListener('keydown', esc2);
      $('.npc-cmp-x', s).addEventListener('click', close);
      s.addEventListener('click', function (e) { if (e.target === s) close(); });
      $$('.npc-cmp-pick', s).forEach(function (sel, i) { sel.addEventListener('change', function () { var top = $('.npc-cmp-sheet', s).scrollTop; close(); N.showLayouts(i ? A : sel.value, i ? sel.value : B); var again = $('.npc-cmp-sheet'); if (again) again.scrollTop = top; }); });
      function see(n) { close(); N.setType(n); }
      $('.npc-cmp-cta .a', s).addEventListener('click', function () { see(A); });
      $('.npc-cmp-cta .b', s).addEventListener('click', function () { see(B); });
      D.body.appendChild(s);
    };

    /* the forms: plain name hint; the incentive pictures above Submit */
    function namePlaceholders() { ['rfName', 'srName'].forEach(function (i) { var f = D.getElementById(i); if (f) { f.setAttribute('data-np-skip', ''); f.placeholder = t('name'); } }); }
    namePlaceholders(); repaint.push(namePlaceholders);
    function paintForm() {
      var f = $('#reservationOverlay'), go = f && $('#ebookingForm .ofb-modal-cta'); if (!go) return;
      var o = $('.npc-rw', f); if (o) o.remove();
      var r = rewardRow(); if (r) go.parentNode.insertBefore(r, go);
      namePlaceholders();
    }
    if (typeof window.openReservationForm === 'function') {
      var _rf = openReservationForm;
      window.openReservationForm = function () { _rf.apply(this, arguments); try { paintForm(); var u = typeof currentUnit !== 'undefined' && currentUnit; ev('form_open', { unit_type: u ? short(u.type).slice(0, 40) : '' }); } catch (e) {} };
      repaint.push(function () { if ($('#reservationOverlay.open')) paintForm(); });
    }
    // the site's form stops on the first problem with an alert: count which field it was (its name only, never what was typed)
    if (typeof window.submitReservation === 'function') {
      var _sub = submitReservation;
      window.submitReservation = function () {
        try {
          var v = function (i) { var f = D.getElementById(i); return f ? f.value.trim() : ''; }, c = function (i) { var f = D.getElementById(i); return !!(f && f.checked); };
          var why = !v('rfName') ? 'name' : !v('rfPhone') ? 'phone' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('rfEmail')) ? 'email' : !c('rfAck') ? 'acknowledge' : !c('rfConsent') ? 'consent' : '';
          if (why) ev('form_error', { field: why });
        } catch (e) {}
        return _sub.apply(this, arguments);
      };
    }
    // and the server saying no
    var notice = $('#ebookingnoticeDiv'), lastErr = 0;
    if (notice) new MutationObserver(function () { if (notice.classList.contains('errormsg') && Date.now() - lastErr > 2000) { lastErr = Date.now(); ev('form_error', { field: 'server' }); } }).observe(notice, { attributes: true, attributeFilter: ['class'] });

    /* tracking: the buyer reached the units */
    var seenEl = $('.ofb-floors-card');
    if (seenEl && 'IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); ev('units_seen', {}); } }); io.observe(seenEl); }

    /* a shared link opens that unit; the listing bar lands on the units */
    var q = /[?&]u=([^&#]+)/.exec(location.search);
    if (q) {
      var raw = ''; try { raw = decodeURIComponent(q[1]); } catch (e) {}   // a broken link is simply ignored
      var parts = raw.split('~'), bk = parts[0], l = parts[1], no = parts.slice(2).join('~');
      // a link only ever picks from the page's own list: its words are compared with the list and never put on the page
      var own = Object.prototype.hasOwnProperty;
      if (own.call(BD, bk) && own.call(BD[bk], l)) {
        if (bk !== ofbCurrentBlock) $$('#booking .fp-block-btn').forEach(function (b) { if (blockOf(b) === bk) b.click(); });
        quiet = true; selectFloor(l); quiet = false;
        if (BD[bk][l].wings.some(function (w) { return w.units.some(function (u) { return u.unitNo === no && green(u); }); })) setTimeout(function () { openUnitInfo(no); }, 120);
      }
    } else if (/^#units(?:$|[?&])/.test(location.hash)) {
      try {   // v1.12: '#units&layout=Type%20C' picks that layout first, when this tower has it open
        var lyM = /[?&]layout=([^&#]+)/.exec(location.hash), lyWant = '';
        if (lyM) { try { lyWant = decodeURIComponent(lyM[1].replace(/\+/g, ' ')).trim().toLowerCase(); } catch (e) {} }
        if (lyWant && lyWant.length <= 60) { var lyHit = null; allUnitsForBlock().forEach(function (u) { var n = short(u.type); if (green(u) && n && n.toLowerCase() === lyWant) lyHit = n; }); if (lyHit) N.setType(lyHit); }
      } catch (e) {}
      setTimeout(toUnits, 250);
    }   // v1.11: ad platforms can add their click code after the hash ('#units?fbclid=…');
    else if (topOn && /^#ask(?:$|[?&])/.test(location.hash)) {   // v1.18: from the listing page's button; the mark is used once
      askFrom = 'listing_top';
      try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
      setTimeout(function () { toAsk(true); }, 250);
    }

    /* v1.23: what this project calls a level. Its own name first: Level 09, Ground Floor, Row 1 or West Row, Block A, Type B.
       No such word in the name: a row where the page is set to rows, else a level. */
    function ranged(L) { return /\s[\u2013-]\s.*\bfloor\b/i.test(String(L && L.displayName || '')); }   // "Ground – 2nd Floor"
    function kindOf(b, l) {
      var L = BD[b] && BD[b][String(l)], n = tidy(L && L.displayName) || String(l);
      return /\brow\b/i.test(n) ? 'Row' : /\bblock\b/i.test(n) ? 'Block' : /^type\b/i.test(n) ? 'Type' : /\b(floor|ground|mezzanine|basement)\b/i.test(n) ? 'Floor' : /\blevel\b/i.test(n) || levelWord(b) !== 'row' ? 'Level' : 'Row';
    }
    function kindIn(b) {   // all of a tower's levels; mixed names: level
      var k = ''; Object.keys(BD[b] || {}).forEach(function (l) { var x = kindOf(b, l); k = !k || k === x ? x : 'Level'; });
      return k || (levelWord(b) === 'row' ? 'Row' : 'Level');
    }
    function ownText(e, s) { if (!e) return; e.setAttribute('data-np-skip', ''); e.setAttribute('translate', 'no'); if (e.textContent !== s) e.textContent = s; }
    // "Select a row · Last updated: 3 min ago": the whole line is ours, as the site's switcher only knows it with "level" or "row", and only "just now"
    function hint(k) {
      var w = D.getElementById('ofbFloorsHintWord'), u = D.getElementById('ofbLastUpdated'), h = w && w.parentNode; if (!w || !u || u.parentNode !== h) return;
      ownText(w, t('k' + k)); ago(); h.setAttribute('data-np-skip', ''); h.setAttribute('translate', 'no');
      while (h.firstChild) h.removeChild(h.firstChild);
      [D.createTextNode(t('hnA')), w, D.createTextNode(t('hnB')), u].forEach(function (x) { h.appendChild(x); });
    }
    var agoEn = '';
    function ago(en) {   // en: what the site just wrote
      var u = D.getElementById('ofbLastUpdated'); if (!u) return; if (en || !agoEn) agoEn = /ago$|^just now$/.test(tidy(u.textContent)) ? tidy(u.textContent) : agoEn;
      var m = /^(\d+) (min|hr) ago$/.exec(agoEn), s = m ? t(m[2] === 'min' ? 'agoMin' : 'agoHr', { n: m[1] }) : agoEn === 'just now' ? t('agoNow') : ''; if (s) ownText(u, s);
    }
    (function () { var u = D.getElementById('ofbLastUpdated'); if (u && window.MutationObserver) new MutationObserver(function () { try { ago(1); } catch (e) {} }).observe(u, { childList: true, characterData: true, subtree: true }); })();   // the site rewrites it in English every minute: ours goes in before it is painted
    function headWords() {
      var b = ofbCurrentBlock, k = kindIn(b), ls = Object.keys(BD[b] || {}), c = D.getElementById('ofbBlockLevels');
      hint(k); ownText(c, t('n' + k, { n: ls.length }).replace(/^1 (Level|Floor|Row|Block|Type)s$/, '1 $1'));
      if (c) c.classList.toggle('npc-hide', ls.some(function (l) { return ranged(BD[b][l]); }));   // "2 Floors" is not true of "Ground – 2nd Floor" and "3rd Floor"
      if ($('#ofbWingsMount > .ofb-empty')) $('#ofbWingsMount').innerHTML = ofbEmptyState();
    }
    function planWords() {
      if (!currentFloor || !BD[ofbCurrentBlock] || !BD[ofbCurrentBlock][String(currentFloor)]) return;
      var x = { block: ofbCurrentBlock, level: String(currentFloor) }, a = tidy(towerLabel(x.block)).toLowerCase(), d = tidy(BD[x.block][x.level].displayName).toLowerCase();
      var s = towerName(x.block) + (d && (a === d || a.indexOf(d + ' ') === 0) ? '' : ' \u00b7 ' + placeOf(x));   // the tab already says it
      $$('#ofbWingsMount .ofb-floor-layout-title,#ofbWingsMount .ofb-wing-sub').forEach(function (e) { ownText(e, s); });
      ownText($('#ofbWingsMount .ofb-floor-layout-sub'), t('p' + kindOf(x.block, x.level)));
    }
    window.ofbEmptyState = function () { var k = kindIn(ofbCurrentBlock); return '<div class="ofb-empty" data-np-skip="" translate="no"><div style="font-size:1.4rem;font-weight:800;color:var(--ink);margin-bottom:.45rem;">' + esc(t('e' + k)) + '</div><div style="color:var(--muted);">' + esc(t('f' + k)) + '</div></div>'; };
    var _plan = window.renderWings;
    window.renderWings = function () { _plan.apply(this, arguments); try { planWords(); } catch (e) {} };

    /* v1.5: each level row says what its open units start from (the filter's units only), in the visitor's language */
    function rowPrices() {
      if (!BD[ofbCurrentBlock]) return;
      $$('#ofbFloorList .ofb-floor-row').forEach(function (r) {
        $$('.npc-from', r).forEach(function (o) { o.parentNode.removeChild(o); });
        var m = /selectFloor\('((?:[^'\\]|\\.)*)'\)/.exec(r.getAttribute('onclick') || ''), lv = m ? m[1].replace(/\\(.)/g, '$1') : null;
        var L = lv !== null && Object.prototype.hasOwnProperty.call(BD[ofbCurrentBlock], lv) && BD[ofbCurrentBlock][lv], main = $('.ofb-floor-row-main', r);
        if (!L || !main) return;
        var pr = [], n = 0; L.wings.forEach(function (w) { w.units.forEach(function (u) { if (green(u) && unitMatchesFilter(u)) { n++; if (priced(u)) pr.push(+u.price); } }); });
        var st = $('.ofb-floor-row-stats', r), on = r.classList.contains('active'), had = $('.npc-lv', r);   // v1.23
        if (had) had.parentNode.removeChild(had);
        if (n && st) st.appendChild(el('<span class="npc-lv' + (on ? ' on' : '') + '" data-np-skip="" translate="no">' + esc(t(on ? 'lvOn' : ranged(L) ? 'lvG' : 'b' + kindOf(ofbCurrentBlock, lv))) + '</span>'));
        if (pr.length) main.appendChild(el('<span class="npc-from" data-np-skip="">' + esc(t('from', { p: rm(Math.min.apply(null, pr)) })) + '</span>'));
        if (pr.length && bumi(Math.min.apply(null, pr))) main.appendChild(el('<span class="npc-from npc-bp" data-np-skip="">' + esc(t('bpFrom', { p: rm(bumi(Math.min.apply(null, pr))) })) + '</span>'));
      });
    }
    var _rows = window.renderFloorList;
    window.renderFloorList = function () { _rows.apply(this, arguments); try { rowPrices(); headWords(); } catch (e) {} };
    try { rowPrices(); headWords(); planWords(); } catch (e) {}
    repaint.push(rowPrices, headWords, planWords);
    onLang();
  }

  /* the site's own functions and unit list must exist, and have drawn once, before we touch anything */
  var tries = 0, started = false;
  function ready() {
    if (started) return;
    if (isList) { started = true; try { listing(); } catch (e) {} return; }
    var ok = false;
    try { ok = typeof BD !== 'undefined' && typeof ofbCurrentBlock !== 'undefined' && !!ofbCurrentBlock && !!$('#ofbFloorList') && ['availabilityBadge', 'unitMatchesFilter', 'renderFloorList', 'renderWings', 'setUnitTypePreference', 'selectFloor', 'openUnitInfo', 'allProjectUnits', 'allUnitsForBlock', 'floorAvailableCount', 'towerLabel', 'levelWord', 'getUnitFloorPlanImage', 'scrollToSection'].every(function (f) { return typeof window[f] === 'function'; }) && $('#ofbFloorList').children.length > 0; } catch (e) {}
    if (ok) { started = true; try { enquiry(); } catch (e) { D.documentElement.classList.remove('npc-f-on', 'npc-slim', 'npc-in-units'); } return; }
    if (++tries < 200) setTimeout(ready, 50);
  }
  // v1.8: a copy loaded late (a backup network, after DOMContentLoaded but before load) used to wait for DOMContentLoaded forever;
  // load starts it now. Normal pages: unchanged, DOMContentLoaded comes first and `started` stops the second call.
  var earlyT = false, earlyA = false;
  function early() { if (!earlyT) try { earlyT = !!listTop(); } catch (e) {} if (!earlyA) try { earlyA = !!listAsk(); } catch (e) {} }
  if (isList) { if (D.readyState !== 'loading') early(); D.addEventListener('DOMContentLoaded', early); addEventListener('load', early); }
  if (D.readyState === 'complete') ready(); else { D.addEventListener('DOMContentLoaded', ready); addEventListener('load', ready); }
})();
