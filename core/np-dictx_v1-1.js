/* np-dictx_v1-1.js (2 Dec 2026) = v1 + rows for: the two Rosedale cross-links (retail listing <-> homes listing, one sentence each,
   BM + ZH) and Breeze Hill bedrooms "Studio-3" (ZH only; BM keeps "Studio" like the dictionary's own "Studio" row).
   v1 (30 Nov 2026): extra BM / ZH dictionary rows without a new np-core. Its line sits right BEFORE np-core in the box
   (loaded the same way, not deferred). When a dictionary file runs `NP_DICT.ms = {...}` / `NP_DICT.zh = {...}`, a setter adds the rows
   below that the dictionary does not have yet (never changes an existing row), before np-core translates the page. If a dictionary
   is already there, the rows are added to it at once. If anything fails, the site translates exactly as before.
   v1 rows: Breeze Hill completion Q4 2028 (533 description sentence + the e-Enquiry "Expected Completion" value), made from dict v2's
   October 2030 rows with only the date changed. */
(function () {
  'use strict';
  var X = {"ms":{"With its freehold tenure, refreshing mountain setting, integrated conveniences and well-rounded residential offering, Breeze Hill presents a distinctive opportunity to experience the best of highland living. Phase 1 is expected to be completed in Q4 2028.":"Dengan pegangan bebas, suasana gunung yang menyegarkan, kemudahan bersepadu dan pilihan kediaman yang lengkap, Breeze Hill menawarkan peluang istimewa untuk menikmati kehidupan terbaik di tanah tinggi. Fasa 1 dijangka siap pada suku keempat 2028.","Q4 2028":"Suku keempat 2028","Looking for a home at Rosedale? See the Rosedale serviced apartments.":"Mencari kediaman di Rosedale? Lihat pangsapuri servis Rosedale.","Looking for a shop or office at Rosedale? See the Rosedale retail lots and business suites.":"Mencari kedai atau pejabat di Rosedale? Lihat lot runcit dan suite perniagaan Rosedale."},"zh":{"With its freehold tenure, refreshing mountain setting, integrated conveniences and well-rounded residential offering, Breeze Hill presents a distinctive opportunity to experience the best of highland living. Phase 1 is expected to be completed in Q4 2028.":"凭借永久地契、清新的山间环境、一站式便利和全面的住宅选择，Breeze Hill 为您带来体验高原生活精华的难得机会。第 1 期预计于 2028 年第四季度竣工。","Q4 2028":"2028年第四季度","Looking for a home at Rosedale? See the Rosedale serviced apartments.":"想在 Rosedale 找住宅？查看 Rosedale 服务式公寓。","Looking for a shop or office at Rosedale? See the Rosedale retail lots and business suites.":"想在 Rosedale 找店铺或办公室？查看 Rosedale 零售店铺与商务套房。","Studio – 3 / 1 – 3":"开放式 – 3 / 1 – 3","Studio-3 / 1-3":"开放式-3 / 1-3","Studio - 3 / 1 - 3":"开放式 - 3 / 1 - 3","Studio – 3":"开放式 – 3","Studio-3":"开放式-3","Studio - 3":"开放式 - 3","Studio–3":"开放式–3"}};
  try {
    var W = window, has = Object.prototype.hasOwnProperty, base = (W.NP_DICT && typeof W.NP_DICT === 'object') ? W.NP_DICT : {};
    var add = function (l, d) { var x = X[l], k; if (d && typeof d === 'object') for (k in x) if (has.call(x, k) && !has.call(d, k)) d[k] = x[k]; return d; };
    Object.keys(X).forEach(function (l) {
      if (base[l]) { add(l, base[l]); return; }
      var v; Object.defineProperty(base, l, { configurable: true, enumerable: true, get: function () { return v; }, set: function (d) { v = add(l, d); } });
    });
    W.NP_DICT = base;
  } catch (e) {}
})();
