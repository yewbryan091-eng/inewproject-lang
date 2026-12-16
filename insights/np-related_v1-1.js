/* np-related_v1-1.js (16 Dec 2026: + jl99, cheras-hong-soon, m-astra; v1 30 Nov 2026): a "Where to look next" box under 12 area guides and 3 busy articles, from the SEO list
   (projects/seo-basics/RELATED_PROJECT_LINKS_2026-11-30.md). ONLY the exact article paths below get a box (no keyword matching),
   max 2 links, each to a project page checked live on 30 Nov. EN / BM / ZH are in this file (area names as the site dictionary
   writes them); the box is marked data-np-skip so the site translator leaves it alone. Sits right after the article text,
   before "Related" and the footer. GA4 event np_related_click on a tap. If anything fails the page stays as it was. */
(function () {
  'use strict';
  var W = window, D = document, H = D.documentElement;
  if (W.__NPREL__) return; W.__NPREL__ = 1;
  var MAP = {"/insights/puchong-2/":[["anja-residence","Anja Residence",["Condos near Puchong","Kondominium berhampiran Puchong","\u84b2\u79cd\u9644\u8fd1\u7684\u5171\u7ba1\u516c\u5bd3"]],["7-square-bukit-serdang","7 Square",["Industrial units nearby","Unit perindustrian berhampiran","\u9644\u8fd1\u7684\u5de5\u4e1a\u5355\u4f4d"]]],"/insights/shah-alam-1/":[["residensi-sinaran","Residensi Sinaran",["Townhouses in Shah Alam","Rumah bandar di Shah Alam","\u838e\u963f\u5357\u7684\u57ce\u9547\u5c4b"]]],"/insights/kota-kemuning/":[["residensi-sinaran","Residensi Sinaran",["Townhouses in Shah Alam","Rumah bandar di Shah Alam","\u838e\u963f\u5357\u7684\u57ce\u9547\u5c4b"]]],"/insights/wangsa-maju/":[["irama-wangsa-wangsa-maju","Irama Wangsa",["New condo in Wangsa Maju","Kondominium baharu di Wangsa Maju","\u65fa\u6c99\u739b\u6731\u7684\u65b0\u5171\u7ba1\u516c\u5bd3"]]],"/insights/setapak/":[["irama-wangsa-wangsa-maju","Irama Wangsa",["New condo next to Setapak","Kondominium baharu bersebelahan Setapak","\u6587\u826f\u6e2f\u65c1\u7684\u65b0\u5171\u7ba1\u516c\u5bd3"]]],"/insights/kajang/":[["damaira-setia-mayuri","Damaira at Setia Mayuri",["Semi-Ds near Kajang","Rumah berkembar berhampiran Kajang","\u52a0\u5f71\u9644\u8fd1\u7684\u534a\u72ec\u7acb\u5f0f\u6d0b\u623f"]],["queensville-setia-ecohill","Queensville at Setia EcoHill",["Bungalows near Kajang","Banglo berhampiran Kajang","\u52a0\u5f71\u9644\u8fd1\u7684\u72ec\u7acb\u5f0f\u6d0b\u623f"]]],"/insights/kuchai-lama/":[["anja-residence","Anja Residence",["Condos near Kuchai Lama","Kondominium berhampiran Kuchai Lama","Kuchai Lama \u9644\u8fd1\u7684\u5171\u7ba1\u516c\u5bd3"]]],"/insights/sri-petaling/":[["anja-residence","Anja Residence",["Condos near Sri Petaling","Kondominium berhampiran Sri Petaling","\u5927\u57ce\u5821\u9644\u8fd1\u7684\u5171\u7ba1\u516c\u5bd3"]]],"/insights/old-klang-road/":[["anja-residence","Anja Residence",["Condos near Old Klang Road","Kondominium berhampiran Jalan Klang Lama","\u65e7\u5df4\u751f\u8def\u9644\u8fd1\u7684\u5171\u7ba1\u516c\u5bd3"]]],"/insights/brickfields/":[["sutera-suites","Sutera Suites",["Serviced suites near Brickfields","Suite servis berhampiran Brickfields","\u5341\u4e94\u7891\u9644\u8fd1\u7684\u670d\u52a1\u5f0f\u5957\u623f"]],["minest-residence","Minest Residence",["Completed condos in KL","Kondominium siap di KL","\u5409\u9686\u5761\u7684\u5df2\u5b8c\u5de5\u5171\u7ba1\u516c\u5bd3"]]],"/insights/setia-alam/":[["the-aura-1","The Aura Townvilla",["Townhouses near Setia Alam","Rumah bandar berhampiran Setia Alam","Setia Alam \u9644\u8fd1\u7684\u57ce\u9547\u5c4b"]],["rosedale-by-ancubic","Rosedale by Ancubic",["New launch in Klang","Pelancaran baharu di Klang","\u5df4\u751f\u7684\u65b0\u63a8\u51fa\u9879\u76ee"]]],"/insights/mont-kiara/":[["kenny-heights-villa","KH Villa",["Town villas in Sri Hartamas","Vila bandar di Sri Hartamas","Sri Hartamas \u7684\u57ce\u9547\u522b\u5885"]],["k-residence","K Residence",["Penthouses in KLCC","Penthouse di KLCC","KLCC \u7684\u9876\u5c42\u516c\u5bd3"]]],"/insights/jl99/":[["tuju-residences-1","TuJu Residences",["Serviced apartments in KL Duta North","Pangsapuri servis di KL Duta North","KL Duta North \u7684\u670d\u52a1\u5f0f\u516c\u5bd3"]],["irama-wangsa-wangsa-maju","Irama Wangsa",["Completed condo in Wangsa Maju","Kondominium siap di Wangsa Maju","\u65fa\u6c99\u739b\u6731\u7684\u5df2\u5b8c\u5de5\u5171\u7ba1\u516c\u5bd3"]]],"/insights/cheras-hong-soon-development-sdn-bhd/":[["candela","Candela",["Terraced houses in Cheras","Rumah teres di Cheras","\u8549\u8d56\u7684\u6392\u5c4b"]]],"/insights/m-astra/":[["irama-wangsa-wangsa-maju","Irama Wangsa",["Completed condo in Wangsa Maju","Kondominium siap di Wangsa Maju","\u65fa\u6c99\u739b\u6731\u7684\u5df2\u5b8c\u5de5\u5171\u7ba1\u516c\u5bd3"]]]};
  var HEAD = ['Where to look next', 'Lihat seterusnya', '\u63a5\u4e0b\u6765\u53ef\u4ee5\u770b\u770b'];
  var path = (location.pathname || '').toLowerCase().replace(/\/?$/, '/'), items = MAP[path];
  if (!items) return;
  function li() { var l = H.getAttribute('data-np-lang'); return l === 'ms' ? 1 : l === 'zh' ? 2 : 0; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var box = null;
  function css() {
    if (D.getElementById('nprel-css')) return; var s = D.createElement('style'); s.id = 'nprel-css';
    s.textContent = '.nprel{margin:32px 0 8px;padding:18px 20px;border:1px solid #E7E1D8;border-left:3px solid #D0021B;border-radius:10px;background:#FFFCF7;font-family:inherit}'
      + '.nprel .nprel-h{margin:0 0 6px!important;padding:0!important;font-size:17px!important;line-height:1.3!important;font-weight:700!important;color:#1d1d1f!important}'
      + '.nprel ul{list-style:none!important;margin:0!important;padding:0!important}'
      + '.nprel li{list-style:none!important;margin:0!important;padding:10px 0!important;border-top:1px solid #EFE9E0}.nprel li:first-child{border-top:0}'
      + '.nprel li::before{display:none!important;content:none!important}'
      + '.nprel a{font-size:16px!important;line-height:1.45!important;font-weight:600;color:#B0021A!important;text-decoration:underline!important;text-underline-offset:3px}'
      + '.nprel a span{font-weight:400;color:#4A4A4A}';
    D.head.appendChild(s);
  }
  function render() {
    var i = li(), h = '<p class="nprel-h">' + esc(HEAD[i]) + '</p><ul>';
    items.forEach(function (it) { h += '<li><a href="/project/' + it[0] + '/" data-nprel="' + it[0] + '">' + esc(it[2][i]) + ' <span>\u00b7 ' + esc(it[1]) + '</span></a></li>'; });
    box.innerHTML = h + '</ul>'; box.setAttribute('aria-label', HEAD[i]);
  }
  function start() {
    if (box) return; var body = D.querySelector('.article-body'); if (!body || !body.parentNode) return;
    css(); box = D.createElement('aside'); box.className = 'nprel'; box.setAttribute('data-np-skip', '');
    body.parentNode.insertBefore(box, body.nextSibling); render();
    box.addEventListener('click', function (e) { var a = e.target && e.target.closest ? e.target.closest('a[data-nprel]') : null;
      if (a && typeof W.gtag === 'function') try { W.gtag('event', 'np_related_click', { link_url: a.getAttribute('href'), page_path: path }); } catch (x) {} });
    new MutationObserver(function () { render(); }).observe(H, { attributes: true, attributeFilter: ['data-np-lang'] });
  }
  try { if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start(); } catch (e) {}
})();
