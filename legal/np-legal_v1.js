/* iNewProject footer company line (16 Dec 2026), legal/np-legal_v1.js
   Adds one line at the bottom of the site footer: the registered company name, its registration number and its
   business address. Names and numbers only, so it reads the same in English, BM and Chinese.
   It changes nothing else. Off switch: window.NP_LEGAL_OFF = true. */
(function () {
  'use strict';
  var w = window, d = document;
  if (w.__NPLG__ || w.NP_LEGAL_OFF) return; w.__NPLG__ = true;
  function add() {
    try {
      var bar = d.querySelector('#footer .footer-bottom');
      if (!bar || d.getElementById('np-coline')) return;
      var el = d.createElement('div');
      el.id = 'np-coline';
      el.setAttribute('translate', 'no');
      el.style.cssText = 'margin:18px 0 0;padding:0;text-align:left;font-size:15px;line-height:1.6;overflow-wrap:break-word;';
      var touch = d.querySelector('#footer .footer-contact-item span') || bar;
      el.style.color = w.getComputedStyle(touch).color;
      [['INEWPROJECT SDN. BHD.', '202601032926 (1695021-V)'], ['No. 23A, Jalan USJ 10/1C,', '47620 Subang Jaya, Selangor']].forEach(function (parts) {
        var r = d.createElement('div');
        parts.forEach(function (t, i) {   /* each part stays whole, so a phone breaks the line between the two */
          var s = d.createElement('span'); s.textContent = t; s.style.whiteSpace = 'nowrap';
          if (i) r.appendChild(d.createTextNode(' '));
          r.appendChild(s);
        });
        el.appendChild(r);
      });
      bar.appendChild(el);
    } catch (e) {}
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', add); else add();
})();
