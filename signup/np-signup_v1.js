/* iNewProject new-account ping (18 Nov 2026; agents added 1 Dec), signup/np-signup_v1.js
   When the site's own sign-up succeeds (the /register/ page: member, developer or agent; or the listing pop-up), this
   tells our engine: the team gets an alert and a new member gets the welcome email. It changes nothing on the
   page and never sends the password: only name, email, phone, company (agents: firm + REA/REN no.), the page
   and the project name.
   Off switch: window.NP_SIGNUP_OFF = true. */
(function () {
  'use strict';
  var w = window;
  if (w.__NPSU__) return; w.__NPSU__ = true;
  var URL = 'https://enquiry-engine-production.up.railway.app/signup';
  function data(o) {
    if (o && typeof o === 'object') return o;
    var r = {}; String(o || '').split('&').forEach(function (kv) {
      var i = kv.indexOf('='); if (i < 1) return;
      try { r[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); } catch (e) {}
    });
    return r;
  }
  function project() {
    try { if (typeof APP_CONFIG !== 'undefined' && APP_CONFIG.projectName) return String(APP_CONFIG.projectName); } catch (e) {}
    return /^\/project\/[^\/?#]+\//.test(location.pathname) ? String(document.title.split('|')[0]).trim() : '';
  }
  function ping(kind, f) {
    if (w.NP_SIGNUP_OFF) return;
    var dev = kind === 'dev', g = function (k) { return String(f[dev ? k + '_2' : k] || f[k] || '').trim(); };
    var body = {
      kind: kind, firstname: g('firstname'), lastname: g('lastname'), email: g('email'),
      phone: g(dev ? 'contactNo2' : 'contactNo') || g('contactNo'), company: dev ? g('compname') : kind === 'agent' ? g('firmName') : '',
      page: location.pathname, project: kind === 'member' ? project() : '',
    };
    if (kind === 'agent') body.rea = g('rea');
    if (!body.email) return;
    try { fetch(URL, { method: 'POST', mode: 'cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body) }).catch(function () {}); } catch (e) {}
  }
  function hook() {
    var $ = w.jQuery; if (!$ || !$.ajaxPrefilter) return setTimeout(hook, 200);
    $.ajaxPrefilter(function (opts, orig, xhr) {
      try {
        var url = String((opts && opts.url) || ''), kind = /\/register\/process2?\//.test(url) ? 'member' : /\/register\/devprocess\//.test(url) ? 'dev' : /\/register\/agentprocess\//.test(url) ? 'agent' : '';
        if (!kind || !xhr || !xhr.done) return;
        var f = data((orig && orig.data) || (opts && opts.data));
        xhr.done(function (r) { try { if (typeof r === 'string') r = JSON.parse(r); if (r && r.status == true) ping(kind, f); } catch (e) {} });
      } catch (e) {}
    });
  }
  hook();
})();
