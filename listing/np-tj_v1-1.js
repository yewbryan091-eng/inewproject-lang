/* np-tj_v1-1 (30 Nov 2026) = np-tj_v1 with the T Journey tab placed where its section is on the page (after Project Details,
   before Floor Plan; v1 put it right after Overview). Everything else = v1:
   iNewProject . Breeze Hill . the T Journey section v1 (29 Nov 2026). Runs ONLY on /project/breeze-hill/ (not the Shoppes, not the
   e-Enquiry page). Adds, in EN / BM / 中文:
   1. a section "T Journey" right after Selling Points (dark, the developer's logo top left): the 4 points on the developer's
      sales-gallery wall as icon cards (the rental line is the developer's brochure wording, "up to 75% nett rental entitlement",
      T&C apply), then "Choose your ownership style": an Investment / Lifestyle switch with a fixed 12-month picture (an example
      only; the month tiles cannot be tapped), and one line of small print (a separate sign-up with T Journey's own terms);
   2. a "T Journey" tab with the emblem in the listing's tab bar, where its section sits (v1-1; v1: right after Overview); dark while its section is on screen;
   A button under the switch opens the developer's T Journey brochure (PDF, pages 1-4; the contact page is left out) in a new tab.
   3. "Read more" with a down arrow under the T Journey tag below the title; it scrolls to the section.
   Keep this file BEFORE np-listtop in the box (listtop's tab highlight then knows the new tab). Icons: Tabler Icons (MIT).
   If anything fails the page stays as it was. */
(function () {
  'use strict';
  var W = window, D = document, H = D.documentElement;
  if (W.__NPTJ__) return; W.__NPTJ__ = 1;
  if (!/^\/project\/breeze-hill\/?$/.test(location.pathname)) return;
  var ID = 't-journey';
  var LOGO = 'https://cdn.jsdelivr.net/gh/yewbryan091-eng/inewproject-lang@78318ed7ede6fecc1460641506ee73e57cf3bd92/listing/img-tj-logo-420.png';
  var PDF = 'https://cdn.jsdelivr.net/gh/yewbryan091-eng/inewproject-lang@88ff138e5847381753e3ff5e4560924112a134d9/listing/breeze-hill-t-journey-brochure.pdf';
  var MARK = 'https://cdn.jsdelivr.net/gh/yewbryan091-eng/inewproject-lang@aeb8afa9cdc282c6d83888928b78e3c27c158891/listing/img-tj-mark-90.png';
  var T = {"tab": ["T Journey", "T Journey", "T Journey"], "rm": ["Read more", "Baca lagi", "了解更多"], "h": ["Own it. T Journey runs it.", "Anda miliki. T Journey uruskan.", "您拥有，T Journey 打理。"], "lead": ["T Journey is Tropicana’s own hospitality team. It turns your Breeze Hill unit into a hotel-style short stay, and handles everything for you.", "T Journey ialah pasukan hospitaliti milik Tropicana sendiri. Unit Breeze Hill anda dijadikan penginapan jangka pendek gaya hotel, dan semuanya diuruskan untuk anda.", "T Journey 是 Tropicana 旗下的酒店管理团队，把您的 Breeze Hill 单位打造成酒店式短租住宿，一切为您代劳。"], "p1": ["Exclusive VIP perks", "Faedah VIP eksklusif", "专属 VIP 礼遇"], "p1d": ["Curated rewards and lifestyle privileges for owners", "Ganjaran terpilih dan keistimewaan gaya hidup untuk pemilik", "为业主精选的奖赏与生活礼遇"], "p2": ["Worry-free management", "Pengurusan tanpa risau", "省心托管"], "p2d": ["360° full-service care for your unit: guests, cleaning, upkeep", "Penjagaan perkhidmatan penuh 360° untuk unit anda: tetamu, pembersihan, penyelenggaraan", "360° 全方位照料您的单位：接待住客、清洁、维护"], "p3": ["High profit sharing", "Perkongsian keuntungan tinggi", "高利润分享"], "p3d": ["Up to 75% nett rental entitlement", "Sehingga 75% kelayakan sewa bersih", "高达 75% 净租金权益"], "p4": ["365 days flexible stays", "Penginapan fleksibel 365 hari", "365 天灵活入住"], "p4d": ["Stay any time, with up to 20% off member rates", "Menginap bila-bila masa, dengan diskaun sehingga 20% kadar ahli", "随时入住，会员价可享高达 20% 折扣"], "tc": ["(T&C apply)", "(tertakluk kepada T&S)", "（须符合条款）"], "own": ["Choose your ownership style", "Pilih gaya pemilikan anda", "选择您的拥有方式"], "bInv": ["Investment", "Pelaburan", "投资型"], "bLife": ["Lifestyle", "Gaya Hidup", "生活型"], "kInv": ["INVESTMENT MODEL", "MODEL PELABURAN", "投资模式"], "kLife": ["LIFESTYLE MODEL", "MODEL GAYA HIDUP", "生活模式"], "tInv": ["Let T Journey run it", "Biar T Journey uruskan", "交给 T Journey 打理"], "tLife": ["Stay when you like", "Menginap bila anda suka", "想住就住"], "lInv": [["Fully managed", "Passive income", "Optimised returns", "Benefits pass to your spouse and children"], ["Diurus sepenuhnya", "Pendapatan pasif", "Pulangan dioptimumkan", "Faedah boleh dipindahkan kepada pasangan dan anak-anak"], ["全程托管", "被动收入", "优化回报", "权益可转让予合法配偶及子女"]], "lLife": [["Stay any time (subject to availability)", "Earn when you are not using it", "Flexible usage"], ["Menginap bila-bila masa (tertakluk kepada kekosongan)", "Jana pendapatan apabila anda tidak menggunakannya", "Penggunaan fleksibel"], ["随时入住（视供应情况而定）", "不住时照样赚取收入", "灵活使用"]], "yh": ["Your unit, across a year", "Unit anda, sepanjang tahun", "您的单位，一年四季"], "lgG": ["Guests stay, you earn", "Tetamu menginap, anda menjana pendapatan", "住客入住，您有收入"], "lgY": ["You stay", "Anda menginap", "您自己入住"], "eInv": ["All year round: guests stay, T Journey runs it, you earn.", "Sepanjang tahun: tetamu menginap, T Journey uruskan, anda menjana pendapatan.", "全年无休：住客入住，T Journey 打理，您有收入。"], "eLife": ["For example: your own stays over Chinese New Year, the June school holidays and year end.", "Contohnya: anda sendiri menginap semasa Tahun Baharu Cina, cuti sekolah bulan Jun dan hujung tahun.", "例如：农历新年、六月学校假期和年底，由您自己入住。"], "ex": ["Example only. You choose your own dates (subject to availability).", "Contoh sahaja. Anda pilih tarikh sendiri (tertakluk kepada kekosongan).", "仅为示例。入住日期由您自选（视供应情况而定）。"], "fine": ["T Journey is the hospitality division of Tropicana Corporation Berhad. Joining is a separate sign-up with its own terms, set by T Journey. Entitlements and perks are subject to those terms and to availability.", "T Journey ialah bahagian hospitaliti Tropicana Corporation Berhad. Penyertaan ialah pendaftaran berasingan dengan terma tersendiri yang ditetapkan oleh T Journey. Kelayakan dan faedah tertakluk kepada terma tersebut dan kekosongan.", "T Journey 是 Tropicana Corporation Berhad 的酒店管理部门。加入 T Journey 须另行报名，并受 T Journey 所定条款约束。各项权益与礼遇须符合相关条款，并视供应情况而定。"], "bro": ["View the T Journey brochure", "Lihat brosur T Journey", "查看 T Journey 手册"], "broN": ["PDF · 4 pages", "PDF · 4 halaman · Bahasa Inggeris", "PDF · 4 页 · 英文"], "mon": [["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"], ["JAN", "FEB", "MAC", "APR", "MEI", "JUN", "JUL", "OGO", "SEP", "OKT", "NOV", "DIS"], ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]]};
  var IC = {"gift": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M11 14v8h-4a3 3 0 0 1 -3 -3v-4a1 1 0 0 1 1 -1h6zm8 0a1 1 0 0 1 1 1v4a3 3 0 0 1 -3 3h-4v-8h6zm-2.5 -12a3.5 3.5 0 0 1 3.163 5h.337a2 2 0 0 1 2 2v1a2 2 0 0 1 -2 2h-7v-5h-2v5h-7a2 2 0 0 1 -2 -2v-1a2 2 0 0 1 2 -2h.337a3.486 3.486 0 0 1 -.337 -1.5c0 -1.933 1.567 -3.5 3.483 -3.5c1.755 -.03 3.312 1.092 4.381 2.934l.136 .243c1.033 -1.914 2.56 -3.114 4.291 -3.175l.209 -.002zm-9 2a1.5 1.5 0 0 0 0 3h3.143c-.741 -1.905 -1.949 -3.02 -3.143 -3zm8.983 0c-1.18 -.02 -2.385 1.096 -3.126 3h3.143a1.5 1.5 0 1 0 -.017 -3z\"/></svg>", "shield-check": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M11.998 2l.118 .007l.059 .008l.061 .013l.111 .034a.993 .993 0 0 1 .217 .112l.104 .082l.255 .218a11 11 0 0 0 7.189 2.537l.342 -.01a1 1 0 0 1 1.005 .717a13 13 0 0 1 -9.208 16.25a1 1 0 0 1 -.502 0a13 13 0 0 1 -9.209 -16.25a1 1 0 0 1 1.005 -.717a11 11 0 0 0 7.531 -2.527l.263 -.225l.096 -.075a.993 .993 0 0 1 .217 -.112l.112 -.034a.97 .97 0 0 1 .119 -.021l.115 -.007zm3.71 7.293a1 1 0 0 0 -1.415 0l-3.293 3.292l-1.293 -1.292l-.094 -.083a1 1 0 0 0 -1.32 1.497l2 2l.094 .083a1 1 0 0 0 1.32 -.083l4 -4l.083 -.094a1 1 0 0 0 -.083 -1.32z\"/></svg>", "coin": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M17 3.34a10 10 0 1 1 -15 8.66l.005 -.324a10 10 0 0 1 14.995 -8.336zm-5 2.66a1 1 0 0 0 -1 1a3 3 0 1 0 0 6v2a1.024 1.024 0 0 1 -.866 -.398l-.068 -.101a1 1 0 0 0 -1.732 .998a3 3 0 0 0 2.505 1.5h.161a1 1 0 0 0 .883 .994l.117 .007a1 1 0 0 0 1 -1l.176 -.005a3 3 0 0 0 -.176 -5.995v-2c.358 -.012 .671 .14 .866 .398l.068 .101a1 1 0 0 0 1.732 -.998a3 3 0 0 0 -2.505 -1.501h-.161a1 1 0 0 0 -1 -1zm1 7a1 1 0 0 1 0 2v-2zm-2 -4v2a1 1 0 0 1 0 -2z\"/></svg>", "calendar-event": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M16 2a1 1 0 0 1 .993 .883l.007 .117v1h1a3 3 0 0 1 2.995 2.824l.005 .176v12a3 3 0 0 1 -2.824 2.995l-.176 .005h-12a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-12a3 3 0 0 1 2.824 -2.995l.176 -.005h1v-1a1 1 0 0 1 1.993 -.117l.007 .117v1h6v-1a1 1 0 0 1 1 -1m3 8h-14v8.625c0 .705 .386 1.286 .883 1.366l.117 .009h12c.513 0 .936 -.53 .993 -1.215l.007 -.16zm-9 4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1z\"/></svg>", "circle-check": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-1.293 5.953a1 1 0 0 0 -1.32 -.083l-.094 .083l-3.293 3.292l-1.293 -1.292l-.094 -.083a1 1 0 0 0 -1.403 1.403l.083 .094l2 2l.094 .083a1 1 0 0 0 1.226 0l.094 -.083l4 -4l.083 -.094a1 1 0 0 0 -.083 -1.32z\"/></svg>", "key": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M14.52 2c1.029 0 2.015 .409 2.742 1.136l3.602 3.602a3.877 3.877 0 0 1 0 5.483l-2.643 2.643a3.88 3.88 0 0 1 -4.941 .452l-.105 -.078l-5.882 5.883a3 3 0 0 1 -1.68 .843l-.22 .027l-.221 .009h-1.172c-1.014 0 -1.867 -.759 -1.991 -1.823l-.009 -.177v-1.172c0 -.704 .248 -1.386 .73 -1.96l.149 -.161l.414 -.414a1 1 0 0 1 .707 -.293h1v-1a1 1 0 0 1 .883 -.993l.117 -.007h1v-1a1 1 0 0 1 .206 -.608l.087 -.1l1.468 -1.469l-.076 -.103a3.9 3.9 0 0 1 -.678 -1.963l-.007 -.236c0 -1.029 .409 -2.015 1.136 -2.742l2.643 -2.643a3.88 3.88 0 0 1 2.741 -1.136m.495 5h-.02a2 2 0 1 0 0 4h.02a2 2 0 1 0 0 -4\"/></svg>", "file-text": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 2l.117 .007a1 1 0 0 1 .876 .876l.007 .117v4l.005 .15a2 2 0 0 0 1.838 1.844l.157 .006h4l.117 .007a1 1 0 0 1 .876 .876l.007 .117v9a3 3 0 0 1 -2.824 2.995l-.176 .005h-10a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-14a3 3 0 0 1 2.824 -2.995l.176 -.005zm3 14h-6a1 1 0 0 0 0 2h6a1 1 0 0 0 0 -2m0 -4h-6a1 1 0 0 0 0 2h6a1 1 0 0 0 0 -2m-5 -4h-1a1 1 0 1 0 0 2h1a1 1 0 0 0 0 -2\"/><path d=\"M19 7h-4l-.001 -4.001z\"/></svg>"};
  var YOU = [1, 5, 11];
  var mode = 'inv';
  function L() { var l = H.getAttribute('data-np-lang'); return l === 'ms' ? 1 : l === 'zh' ? 2 : 0; }
  function t(k) { var v = T[k][L()]; return typeof v === 'string' ? v.replace(/T Journey/g, 'T\u00a0Journey') : v; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ga(target) { try { if (typeof W.gtag === 'function') W.gtag('event', 'tj_click', { target: target }); } catch (e) {} }
  function go() {
    try { if (typeof W.scrollToSection === 'function') { W.scrollToSection(ID); return; } } catch (e) {}
    try { var el = D.getElementById(ID); if (el) el.scrollIntoView({ block: 'start' }); } catch (e2) {}
  }
  function css() {
    if (D.getElementById('nptj-css')) return;
    var s = D.createElement('style'); s.id = 'nptj-css'; s.textContent = "#t-journey{--k:1;--tjf:Georgia,serif;position:relative;padding:calc(52px*var(--k)) 0 calc(48px*var(--k));background:linear-gradient(135deg,#2B1F18,#17100D);color:#fff;font-family:\"DM Sans\",Arial,sans-serif;-webkit-font-smoothing:antialiased}@media (min-width:1080px){#t-journey{--k:1.111111}}#t-journey *{box-sizing:border-box}#t-journey .nptj-logo{display:block;width:calc(104px*var(--k));height:auto;margin:0 0 calc(6px*var(--k))}@media (min-width:900px){#t-journey .nptj-logo{width:calc(128px*var(--k))}}#t-journey h2.nptj-h{font-family:var(--tjf)!important;font-weight:700!important;font-size:clamp(calc(30px*var(--k)),4.2vw,calc(44px*var(--k)))!important;line-height:1.1!important;letter-spacing:0!important;margin:calc(14px*var(--k)) 0 calc(12px*var(--k))!important;padding:0!important;color:#fff!important;text-align:left!important}#t-journey p.nptj-lead{font-size:calc(17px*var(--k))!important;line-height:1.6!important;max-width:calc(680px*var(--k));margin:0!important;color:#E3DAD0!important}#t-journey .nptj-pts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:calc(12px*var(--k));margin-top:calc(28px*var(--k))}@media (max-width:359.98px){#t-journey .nptj-pts{grid-template-columns:minmax(0,1fr)}}@media (max-width:479.98px){html[data-np-lang=ms] #t-journey .nptj-pts{grid-template-columns:minmax(0,1fr)}}@media (min-width:900px){#t-journey .nptj-pts{grid-template-columns:repeat(4,minmax(0,1fr));gap:calc(16px*var(--k))}}#t-journey .nptj-pt{display:flex;flex-direction:column;gap:calc(8px*var(--k));padding:calc(20px*var(--k)) calc(18px*var(--k));border-radius:16px;background:rgba(255,255,255,.07);border:1px solid rgba(224,176,112,.28)}#t-journey .nptj-pt>svg{width:calc(34px*var(--k));height:calc(34px*var(--k));color:#E8BC7C}#t-journey .nptj-pt b{font-size:calc(17px*var(--k));font-weight:700;line-height:1.25;color:#fff;overflow-wrap:break-word}#t-journey .nptj-pt span{font-size:calc(15px*var(--k));line-height:1.45;color:#D9CFC4;overflow-wrap:break-word}#t-journey .nptj-pt i{font-style:normal;font-size:calc(14px*var(--k));color:#BFAF9C;white-space:nowrap}#t-journey h3.nptj-h3{font-family:var(--tjf)!important;font-weight:700!important;font-size:calc(26px*var(--k))!important;line-height:1.2!important;margin:calc(40px*var(--k)) 0 calc(16px*var(--k))!important;padding:0!important;color:#fff!important;text-align:left!important}#t-journey .nptj-seg{display:inline-flex;padding:4px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(224,176,112,.3)}#t-journey .nptj-seg button{min-height:calc(44px*var(--k));border:0!important;background:none;color:#E3DAD0;font-family:inherit;font-size:calc(15px*var(--k));font-weight:700;line-height:1.2;padding:0 calc(20px*var(--k));border-radius:999px;cursor:pointer;box-shadow:none;text-transform:none;letter-spacing:0}#t-journey .nptj-seg button[aria-pressed=\"true\"]{background:linear-gradient(#F0C886,#D9A860);color:#2B1F18}#t-journey .nptj-panel{display:grid;grid-template-columns:minmax(0,1fr);gap:calc(22px*var(--k));margin-top:calc(16px*var(--k));padding:calc(24px*var(--k)) calc(22px*var(--k));border-radius:18px;background:rgba(255,255,255,.06);border:1px solid rgba(224,176,112,.3)}@media (min-width:900px){#t-journey .nptj-panel{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);align-items:center;gap:calc(36px*var(--k))}}#t-journey .nptj-k{display:block;font-size:calc(12px*var(--k));font-weight:700;letter-spacing:.12em;color:#E0B070}html[data-np-lang=zh] #t-journey .nptj-k{font-size:calc(13px*var(--k));letter-spacing:.04em}#t-journey .nptj-t{display:block;font-family:var(--tjf);font-size:calc(24px*var(--k));font-weight:700;line-height:1.2;margin:calc(4px*var(--k)) 0 calc(10px*var(--k));color:#fff}#t-journey ul.nptj-l{list-style:none!important;margin:0!important;padding:0!important}#t-journey ul.nptj-l li{display:flex;gap:calc(10px*var(--k));align-items:flex-start;margin:0;padding:calc(7px*var(--k)) 0;font-size:calc(16px*var(--k));line-height:1.4;color:#E3DAD0;list-style:none}#t-journey ul.nptj-l li svg{flex:none;width:calc(20px*var(--k));height:calc(20px*var(--k));margin-top:1px;color:#E8BC7C}#t-journey .nptj-yh{font-size:calc(14px*var(--k));font-weight:700;color:#E3DAD0;margin-bottom:calc(10px*var(--k))}#t-journey .nptj-cells{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px 6px;padding-top:8px;pointer-events:none;-webkit-user-select:none;user-select:none}@media (min-width:1280px){#t-journey .nptj-cells{grid-template-columns:repeat(12,minmax(0,1fr));gap:6px}}#t-journey .nptj-cells div{display:flex;flex-direction:column;align-items:center;justify-content:space-between;height:calc(66px*var(--k));padding:calc(8px*var(--k)) 0 calc(9px*var(--k));border-radius:10px;font-size:calc(12px*var(--k));font-weight:800;letter-spacing:.04em;line-height:1;transition:transform .45s cubic-bezier(.2,.8,.2,1),background .45s,box-shadow .45s,color .45s!important}#t-journey .nptj-cells div svg{width:calc(20px*var(--k));height:calc(20px*var(--k))}#t-journey .nptj-cells .g{background:linear-gradient(#F3CE90,#C7944E);color:#3B2A12}#t-journey .nptj-cells .g svg{color:#1B7A3E}#t-journey .nptj-cells .y{background:#fff;color:#2B1F18;transform:translateY(-8px);box-shadow:0 8px 18px rgba(0,0,0,.45),0 0 0 2px #F0C886}#t-journey .nptj-cells .y svg{color:#B8863B}#t-journey .nptj-lg{display:flex;flex-wrap:wrap;gap:calc(8px*var(--k)) calc(18px*var(--k));margin-top:calc(14px*var(--k));font-size:calc(14px*var(--k));line-height:1.4;color:#E3DAD0}#t-journey .nptj-lg span{display:flex;align-items:center;gap:calc(7px*var(--k))}#t-journey .nptj-lg i{display:flex;align-items:center;justify-content:center;width:calc(22px*var(--k));height:calc(22px*var(--k));border-radius:6px}#t-journey .nptj-lg i svg{width:calc(15px*var(--k));height:calc(15px*var(--k))}#t-journey .nptj-lg .g{background:linear-gradient(#F3CE90,#C7944E);color:#1B7A3E}#t-journey .nptj-lg .y{background:#fff;color:#B8863B}#t-journey .nptj-eg{margin-top:calc(10px*var(--k));font-size:calc(15px*var(--k));line-height:1.45;color:#fff}#t-journey .nptj-ex{margin-top:calc(8px*var(--k));font-size:calc(14px*var(--k));line-height:1.45;color:#A99A8A}#t-journey a.nptj-bro{display:inline-flex;align-items:center;gap:calc(10px*var(--k));min-height:calc(50px*var(--k));margin-top:calc(22px*var(--k));padding:calc(8px*var(--k)) calc(20px*var(--k));border:1px solid #E0B070;border-radius:12px;background:rgba(224,176,112,.08);color:#F3D29A!important;font-size:calc(16px*var(--k));font-weight:700;line-height:1.25;text-decoration:none!important;max-width:100%}#t-journey a.nptj-bro:hover{background:rgba(224,176,112,.18)}#t-journey a.nptj-bro svg{flex:none;width:calc(22px*var(--k));height:calc(22px*var(--k));color:#E8BC7C}#t-journey a.nptj-bro i{font-style:normal;font-weight:500;font-size:calc(14px*var(--k));color:#CDBFAE;white-space:nowrap}#t-journey a.nptj-bro span{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px calc(10px*var(--k))}#t-journey p.nptj-fine{margin:calc(22px*var(--k)) 0 0!important;font-size:calc(14px*var(--k))!important;line-height:1.6!important;color:#A99A8A!important}@media (prefers-reduced-motion:reduce){#t-journey .nptj-cells div{transition:none!important}}.section-nav .snav-link.nptj-tab{display:flex;align-items:center;gap:6px;align-self:center;margin:0 6px;padding:.4rem .85rem;border:1px solid #E6D3A8!important;border-radius:999px;background:#F7EEDB;color:#5A4220!important;font-weight:700;white-space:nowrap}.section-nav .snav-link.nptj-tab img{flex:none;display:block;width:16px;height:18px}.section-nav .snav-link.nptj-tab:hover{background:#F1E3C4}.section-nav .snav-link.nptj-tab.active{background:#2B1F18;border-color:#2B1F18!important;color:#fff!important}.npl-tags>span.nptj-tag{align-items:flex-start}.npl-tags .nptj-col{display:flex;flex-direction:column;gap:2px;min-width:0}.npl-tags a.nptj-rm{align-self:flex-start;font:inherit;font-weight:600;color:#D0021B!important;text-decoration:none!important;white-space:nowrap;cursor:pointer}.npl-tags a.nptj-rm:hover{text-decoration:underline!important}"; D.head.appendChild(s);
  }
  function pt(icon, k) {
    var tc = (k === 'p3' || k === 'p4') ? ' <i>' + esc(t('tc')) + '</i>' : '';
    return '<div class="nptj-pt">' + IC[icon] + '<b>' + esc(t(k)) + '</b><span>' + esc(t(k + 'd')) + tc + '</span></div>';
  }
  function panel() {
    var inv = mode === 'inv', list = t(inv ? 'lInv' : 'lLife'), mon = t('mon');
    return '<div class="nptj-txt"><span class="nptj-k">' + esc(t(inv ? 'kInv' : 'kLife')) + '</span><span class="nptj-t">' + esc(t(inv ? 'tInv' : 'tLife')) + '</span>' +
      '<ul class="nptj-l">' + list.map(function (x) { return '<li>' + IC['circle-check'] + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul></div>' +
      '<div class="nptj-yr"><div class="nptj-yh">' + esc(t('yh')) + '</div>' +
      '<div class="nptj-cells" aria-hidden="true">' + mon.map(function (m, i) { var you = !inv && YOU.indexOf(i) >= 0; return '<div class="' + (you ? 'y' : 'g') + '"><span>' + esc(m) + '</span>' + IC[you ? 'key' : 'coin'] + '</div>'; }).join('') + '</div>' +
      '<div class="nptj-lg"><span><i class="g">' + IC.coin + '</i>' + esc(t('lgG')) + '</span><span><i class="y">' + IC.key + '</i>' + esc(t('lgY')) + '</span></div>' +
      '<div class="nptj-eg">' + esc(t(inv ? 'eInv' : 'eLife')) + '</div><div class="nptj-ex">' + esc(t('ex')) + '</div></div>';
  }
  function html() {
    return '<div class="container">' +
      '<img class="nptj-logo" src="' + LOGO + '" alt="T Journey" width="420" height="413" onerror="this.style.display=\'none\'">' +
      '<h2 class="nptj-h">' + esc(t('h')) + '</h2>' +
      '<p class="nptj-lead">' + esc(t('lead')) + '</p>' +
      '<div class="nptj-pts">' + pt('gift', 'p1') + pt('shield-check', 'p2') + pt('coin', 'p3') + pt('calendar-event', 'p4') + '</div>' +
      '<h3 class="nptj-h3">' + esc(t('own')) + '</h3>' +
      '<div class="nptj-seg" role="group" aria-label="' + esc(t('own')) + '">' +
      '<button type="button" data-k="inv" aria-pressed="' + (mode === 'inv') + '">' + esc(t('bInv')) + '</button>' +
      '<button type="button" data-k="life" aria-pressed="' + (mode === 'life') + '">' + esc(t('bLife')) + '</button></div>' +
      '<div class="nptj-panel">' + panel() + '</div>' +
      '<a class="nptj-bro" href="' + PDF + '" target="_blank" rel="noopener">' + IC['file-text'] + '<span><b>' + esc(t('bro')) + '</b><i>' + esc(t('broN')) + '</i></span></a>' +
      '<p class="nptj-fine">' + esc(t('fine')) + '</p></div>';
  }
  var sec = null, tab = null;
  function paint() {
    if (!sec) return;
    sec.innerHTML = html();
    try { var ht = D.querySelector('.hero-title') || D.querySelector('h1'); if (ht) sec.style.setProperty('--tjf', getComputedStyle(ht).fontFamily); } catch (e) {}
    if (tab) { var sp = tab.querySelector('span'); if (sp) sp.textContent = t('tab'); }
  }
  function swap(k) {
    if (k !== 'inv' && k !== 'life') return;
    mode = k;
    var p = sec.querySelector('.nptj-panel'); if (p) p.innerHTML = panel();
    [].forEach.call(sec.querySelectorAll('.nptj-seg button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-k') === mode)); });
  }
  function readMore() {
    try {
      var img = D.querySelector('.npl-tags > span > img[src*="img-tj-mark"]'), sp = img && img.parentNode;
      if (!sp) return;
      var a = sp.querySelector('a.nptj-rm');
      if (a) { var w = t('rm') + ' '; if (a.firstChild && a.firstChild.nodeValue !== w) a.firstChild.nodeValue = w; return; }
      var b = sp.querySelector('b'); if (!b) return;
      var col = D.createElement('span'); col.className = 'nptj-col';
      sp.insertBefore(col, b); col.appendChild(b);
      a = D.createElement('a'); a.className = 'nptj-rm'; a.href = '#' + ID;
      a.appendChild(D.createTextNode(t('rm') + ' '));
      var ar = D.createElement('span'); ar.setAttribute('aria-hidden', 'true'); ar.textContent = '↓'; a.appendChild(ar);
      a.addEventListener('click', function (e) { e.preventDefault(); ga('readmore'); go(); });
      col.appendChild(a); sp.classList.add('nptj-tag');
    } catch (e) {}
  }
  function addTab() {
    var nav = D.querySelector('.section-nav .section-nav-inner') || D.querySelector('.section-nav');
    if (!nav) return;
    if (!nav.querySelector('.snav-link')) return;
    // v1-1: right before the first tab whose section comes after ours on the page (its order = the page's order)
    var next = null; [].slice.call(nav.querySelectorAll('.snav-link[onclick*="scrollToSection("]')).some(function (a) {
      var m = /scrollToSection\('([^']+)'\)/.exec(a.getAttribute('onclick') || ''), el = m && D.getElementById(m[1]);
      if (el && el !== sec && (sec.compareDocumentPosition(el) & 4)) { next = a; return true; } return false;
    });
    tab = D.createElement('div'); tab.className = 'snav-link nptj-tab'; tab.setAttribute('data-np-skip', '');
    tab.setAttribute('onclick', "scrollToSection('" + ID + "')");
    tab.innerHTML = '<img src="' + MARK + '" alt="" width="78" height="90" onerror="this.style.display=\'none\'"><span>' + esc(t('tab')) + '</span>';
    tab.addEventListener('click', function () { ga('tab'); });
    if (next) next.parentNode.insertBefore(tab, next); else nav.appendChild(tab);
  }
  // the tab is dark only while the T Journey section is under the bar; below it (About, Master Plan have no tab of their own)
  // the red tab is the one the page would mark without this tab
  function spy() {
    if (!tab || !sec) return;
    var nav = tab.parentNode, links = [].slice.call(nav.querySelectorAll('.snav-link[onclick*="scrollToSection("]'));
    var items = links.filter(function (a) { return a !== tab; }).map(function (a) { var m = /scrollToSection\('([^']+)'\)/.exec(a.getAttribute('onclick') || ''); return { a: a, el: m && D.getElementById(m[1]) }; }).filter(function (x) { return x.el; });
    function shown(a) { return getComputedStyle(a).display !== 'none' && a.getBoundingClientRect().width > 0; }
    var busy = 0, was = false;
    function run() {
      if (busy) return; busy = 1;
      try {
        var r = sec.getBoundingClientRect(), mine = r.top <= 140 && r.bottom > 140;
        if (mine) {
          links.forEach(function (a) { var on = a === tab; if (a.classList.contains('active') !== on) a.classList.toggle('active', on); });
          if (!was && nav.scrollWidth > nav.clientWidth + 2) {
            var tr = tab.getBoundingClientRect(), n = nav.getBoundingClientRect(), pin = 0;
            links.forEach(function (a) { if (a !== tab && getComputedStyle(a).position === 'sticky') pin = Math.max(pin, a.getBoundingClientRect().right - n.left); });
            if (tr.left < n.left + pin + 8 || tr.right > n.right - 8) nav.scrollLeft += (tr.left + tr.width / 2) - (n.left + pin + (n.width - pin) / 2);
          }
        } else if (tab.classList.contains('active')) {
          var byPos = items.slice().sort(function (p, q) { return p.el.getBoundingClientRect().top - q.el.getBoundingClientRect().top; });
          var cur = -1; byPos.forEach(function (x, i) { if (x.el.getBoundingClientRect().top <= 140) cur = i; });
          var pick = null, i, j;
          for (i = cur; i >= 0; i--) if (shown(byPos[i].a)) { pick = byPos[i].a; break; }
          if (!pick) for (j = cur + 1; j < byPos.length; j++) if (shown(byPos[j].a)) { pick = byPos[j].a; break; }
          links.forEach(function (a) { var on = a === pick; if (a.classList.contains('active') !== on) a.classList.toggle('active', on); });
        }
        was = mine;
      } catch (e) {}
      busy = 0;
    }
    var q = 0; function soon() { if (!q) q = requestAnimationFrame(function () { q = 0; run(); }); }
    addEventListener('scroll', soon, { passive: true }); addEventListener('resize', soon); addEventListener('load', soon);
    try { D.body.addEventListener('scroll', soon, { passive: true }); } catch (e) {}
    try { new MutationObserver(run).observe(nav, { attributes: true, attributeFilter: ['class'], subtree: true }); } catch (e2) {}
    setTimeout(run, 500); run();
  }
  function start() {
    if (D.getElementById(ID)) return;
    var after = D.getElementById('selling-points');
    if (!after || !after.parentNode) return;
    css();
    sec = D.createElement('section'); sec.id = ID; sec.className = 'nptj'; sec.setAttribute('data-np-skip', ''); sec.setAttribute('aria-label', 'T Journey');
    after.parentNode.insertBefore(sec, after.nextSibling);
    addTab(); paint();
    sec.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.nptj-seg button') : null;
      var br = e.target && e.target.closest ? e.target.closest('a.nptj-bro') : null; if (br) ga('brochure');
      if (b && sec.contains(b)) { var k = b.getAttribute('data-k'); if (k !== mode) { ga(k); swap(k); } }
    });
    readMore();
    try { var ov = D.getElementById('overview'), rq = 0; if (ov) new MutationObserver(function () { if (!rq) rq = setTimeout(function () { rq = 0; readMore(); }, 60); }).observe(ov, { childList: true, subtree: true }); } catch (e) {}
    try { new MutationObserver(function () { paint(); readMore(); setTimeout(readMore, 500); }).observe(H, { attributes: true, attributeFilter: ['data-np-lang'] }); } catch (e2) {}
    setTimeout(readMore, 800); setTimeout(readMore, 2500);
    spy();
  }
  function safe() {
    try { start(); } catch (e) {
      try { var s = D.getElementById(ID); if (s && s.parentNode) s.parentNode.removeChild(s); if (tab && tab.parentNode) tab.parentNode.removeChild(tab); } catch (e2) {}
    }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', safe); else safe();
})();
