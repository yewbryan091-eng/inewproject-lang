/* np-dictx_v1.js (30 Nov 2026): extra BM / ZH dictionary rows without a new np-core. Its line sits right BEFORE np-core in the box
   (loaded the same way, not deferred). When a dictionary file runs `NP_DICT.ms = {...}` / `NP_DICT.zh = {...}`, a setter adds the rows
   below that the dictionary does not have yet (never changes an existing row), before np-core translates the page. If a dictionary
   is already there, the rows are added to it at once. If anything fails, the site translates exactly as before.
   v1 rows: Breeze Hill completion Q4 2028 (533 description sentence + the e-Enquiry "Expected Completion" value), made from dict v2's
   October 2030 rows with only the date changed. */
(function () {
  'use strict';
  var X = {"ms":{"With its freehold tenure, refreshing mountain setting, integrated conveniences and well-rounded residential offering, Breeze Hill presents a distinctive opportunity to experience the best of highland living. Phase 1 is expected to be completed in Q4 2028.":"Dengan pegangan bebas, suasana gunung yang menyegarkan, kemudahan bersepadu dan pilihan kediaman yang lengkap, Breeze Hill menawarkan peluang istimewa untuk menikmati kehidupan terbaik di tanah tinggi. Fasa 1 dijangka siap pada suku keempat 2028.","Q4 2028":"Suku keempat 2028"},"zh":{"With its freehold tenure, refreshing mountain setting, integrated conveniences and well-rounded residential offering, Breeze Hill presents a distinctive opportunity to experience the best of highland living. Phase 1 is expected to be completed in Q4 2028.":"\u51ed\u501f\u6c38\u4e45\u5730\u5951\u3001\u6e05\u65b0\u7684\u5c71\u95f4\u73af\u5883\u3001\u4e00\u7ad9\u5f0f\u4fbf\u5229\u548c\u5168\u9762\u7684\u4f4f\u5b85\u9009\u62e9\uff0cBreeze Hill \u4e3a\u60a8\u5e26\u6765\u4f53\u9a8c\u9ad8\u539f\u751f\u6d3b\u7cbe\u534e\u7684\u96be\u5f97\u673a\u4f1a\u3002\u7b2c 1 \u671f\u9884\u8ba1\u4e8e 2028 \u5e74\u7b2c\u56db\u5b63\u5ea6\u7ae3\u5de5\u3002","Q4 2028":"2028\u5e74\u7b2c\u56db\u5b63\u5ea6"}};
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
