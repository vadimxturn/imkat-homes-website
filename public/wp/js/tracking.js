/* Tracking and lead attribution (owner, 2027-01-01).
 *
 * 1. The same tags as the WordPress site (checked on imkatconstruction.com and its office sites, all share one set):
 *    Google Tag Manager GTM-MLXFTQMZ; Google tag GT-NFDFGSS6 (GA4 G-BGH4L84NYQ, set up by Site Kit); Google Ads
 *    AW-10801221166 with its call conversion; Meta pixel 1514673965980853; CallRail number swap (company 222696699);
 *    TVSquared TV-4554545445-1; OpenAI ads pixel 9skiehPe9duwQPNQGuuiu6; Ahrefs analytics.
 *    They load only on imkatconstruction.com, so visits to the Vercel preview do not reach the ad accounts. Add
 *    ?tracking=on to a preview address to test them there (remembered for that tab), ?tracking=off to stop.
 * 2. Where the visitor came from, kept in the browser for 90 days: the first visit and the latest one with a campaign,
 *    ad click or outside referrer (UTMs, gclid/gbraid/wbraid, fbclid, msclkid, ttclid, referrer, landing page).
 *    window.imkatTracking() returns it with the page, the previous page and the office site; app.js sends it with
 *    every form as the field "tracking" (read by app/api/lead/route.js).
 * 3. window.imkatLeadSent(form, office) tells Tag Manager (dataLayer "imkat_lead") and the OpenAI pixel that a form was
 *    sent; app.js then opens the thank-you page, where the ad conversions are counted as on WordPress.
 */
(function () {
  var w = window, d = document, loc = w.location;

  /* ------------------------------------------------------------------ switch */
  var on = /(^|\.)imkatconstruction\.com$/.test(loc.hostname);
  try {
    var flag = (loc.search.match(/[?&]tracking=(on|off)\b/) || [])[1];
    if (flag) sessionStorage.setItem('imkat_tracking', flag);
    var saved = sessionStorage.getItem('imkat_tracking');
    if (saved) on = saved === 'on';
  } catch (e) {}

  /* ------------------------------------------------------------------ attribution */
  var DAY = 864e5, KEEP = 90 * DAY;
  var PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'ttclid', 'li_fat_id'];
  var OFFICES = { sacramento: 'Sacramento', 'walnut-creek': 'Walnut Creek', 'bay-area': 'Bay Area', 'san-jose': 'San Jose', stockton: 'Stockton', reno: 'Reno', phoenix: 'Phoenix' };

  var read = function (store, key) { try { var v = JSON.parse(store.getItem(key) || 'null'); return v && (!v.at || Date.now() - v.at < KEEP) ? v : null; } catch (e) { return null; } };
  var write = function (store, key, value) { try { store.setItem(key, JSON.stringify(value)); } catch (e) {} };
  var cookie = function (name) { var m = d.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; };

  var query = {};
  try { new URLSearchParams(loc.search).forEach(function (v, k) { if (PARAMS.indexOf(k.toLowerCase()) > -1 && v) query[k.toLowerCase()] = v.slice(0, 300); }); } catch (e) {}
  var ref = '';
  try { if (d.referrer && new URL(d.referrer).hostname !== loc.hostname) ref = d.referrer.slice(0, 500); } catch (e) {}

  var touch = { at: Date.now(), landing_page: loc.href.slice(0, 500), referrer: ref };
  for (var k in query) touch[k] = query[k];
  var news = Object.keys(query).length > 0 || !!ref;
  if (!read(localStorage, 'imkat_first')) write(localStorage, 'imkat_first', touch);
  if (news || !read(localStorage, 'imkat_last')) write(localStorage, 'imkat_last', touch);
  // click IDs stay until a newer click replaces them (Google and Meta accept them for 90 days)
  if (query.fbclid) write(localStorage, 'imkat_fbc', { at: Date.now(), v: 'fb.1.' + Date.now() + '.' + query.fbclid });

  // the page before this one in the same tab: the "referring page" inside the site
  var prev = '';
  try { prev = sessionStorage.getItem('imkat_page') || ''; sessionStorage.setItem('imkat_page', loc.href.slice(0, 500)); } catch (e) {}
  var pages = 1;
  try { pages = (+sessionStorage.getItem('imkat_pages') || 0) + 1; sessionStorage.setItem('imkat_pages', String(pages)); } catch (e) {}

  var office = function () {
    var seg = loc.pathname.split('/')[1] || '';
    return OFFICES[seg] ? { id: seg, name: OFFICES[seg] } : { id: 'main', name: 'Main site' };
  };

  w.imkatTracking = function () {
    var first = read(localStorage, 'imkat_first') || {}, last = read(localStorage, 'imkat_last') || {}, o = office(), out = {};
    var put = function (prefix, t) { ['landing_page', 'referrer'].concat(PARAMS).forEach(function (p) { if (t[p]) out[prefix + p] = t[p]; }); if (t.at) out[prefix + 'date'] = new Date(t.at).toISOString(); };
    put('first_', first);
    put('last_', last);
    out.office = o.id;
    out.office_name = o.name;
    out.page_url = loc.href.slice(0, 500);
    out.page_path = loc.pathname;
    out.page_title = d.title.slice(0, 200);
    if (prev) out.previous_page = prev;
    if (d.referrer) out.page_referrer = d.referrer.slice(0, 500);
    out.pages_this_visit = String(pages);
    var fbc = cookie('_fbc') || (read(localStorage, 'imkat_fbc') || {}).v;
    if (fbc) out.fbc = fbc;
    if (cookie('_fbp')) out.fbp = cookie('_fbp');
    var ga = cookie('_ga').split('.');
    if (ga.length >= 4) out.ga_client_id = ga.slice(-2).join('.');
    if (cookie('calltrk_session_id')) out.callrail_session = cookie('calltrk_session_id');
    return out;
  };

  /* ------------------------------------------------------------------ lead events */
  // As the WordPress site did: the form tells Tag Manager and the OpenAI pixel, then the visitor lands on a thank-you
  // page, where Tag Manager's own thank-you triggers count the conversion (Google Ads, Meta). No Meta or GA4 event is
  // fired here, so a lead is never counted twice.
  var OAI_FLAG = 'oaiq_lead_fired';
  var oaiLead = function () { try { if (w.oaiq) w.oaiq('measure', 'lead_created', { type: 'customer_action' }); } catch (e) {} };
  w.imkatLeadSent = function (form, officeId) {
    var o = officeId || office().id, id = 'lead-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    (w.dataLayer = w.dataLayer || []).push({ event: 'imkat_lead', form: form, office: o, lead_id: id });
    try { sessionStorage.setItem(OAI_FLAG, '1'); } catch (e) {}
    oaiLead();
    return id;
  };
  if (!on) return;

  /* ------------------------------------------------------------------ tags */
  var add = function (src, attrs) { var s = d.createElement('script'); s.async = true; s.src = src; for (var a in attrs || {}) s.setAttribute(a, attrs[a]); d.head.appendChild(s); return s; };

  // Google: Tag Manager, the Google tag (GA4) and Google Ads, as on the WordPress site
  w.dataLayer = w.dataLayer || [];
  w.gtag = w.gtag || function () { w.dataLayer.push(arguments); };
  w.gtag('js', new Date());
  w.gtag('set', 'linker', { domains: ['imkatconstruction.com'] });
  w.gtag('config', 'GT-NFDFGSS6');
  w.gtag('config', 'AW-10801221166');
  w.gtag('config', 'AW-10801221166/42HzCO28-pQDEK6ctp4o', { phone_conversion_number: '(916) 702-7802' });
  add('https://www.googletagmanager.com/gtag/js?id=GT-NFDFGSS6');
  w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js', office: office().id });
  add('https://www.googletagmanager.com/gtm.js?id=GTM-MLXFTQMZ');

  // Meta pixel
  if (!w.fbq) {
    var n = w.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!w._fbq) w._fbq = n;
    n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    add('https://connect.facebook.net/en_US/fbevents.js');
  }
  w.fbq('init', '1514673965980853');
  w.fbq('track', 'PageView');

  // CallRail: swaps the phone numbers for tracked ones and records form sends
  add('https://cdn.callrail.com/companies/222696699/594fa72138e1beefe429/12/swap.js');

  // TVSquared (TV ad response)
  var tv = w._tvq = w._tvq || [];
  tv.push(['setSiteId', 'TV-4554545445-1']);
  tv.push(['setTrackerUrl', 'https://collector-54445.us.tvsquared.com/tv2track.php']);
  tv.push([function () { this.deleteCustomVariable(5, 'page'); }]);
  tv.push(['trackPageView']);
  add('https://collector-54445.us.tvsquared.com/tv2track.js');

  // OpenAI ads pixel (debug was on in WordPress; off here)
  if (!w.oaiq) { var q = function () { q.q.push(arguments); }; q.q = []; w.oaiq = q; add('https://bzrcdn.openai.com/sdk/oaiq.min.js'); }
  w.oaiq('init', { pixelId: '9skiehPe9duwQPNQGuuiu6' });

  // Ahrefs web analytics
  add('https://analytics.ahrefs.com/analytics.js', { 'data-key': 'vX5QRccxIMFqBPEtSNZhfQ' });

  // a thank-you page reached without the form's own event (the live rule, kept)
  if (/\/(thank-you|event-thank-you|finance-thank-you|brochure-thank-you)\/?$/.test(loc.pathname)) {
    var done = false;
    try { done = sessionStorage.getItem(OAI_FLAG) === '1'; sessionStorage.removeItem(OAI_FLAG); } catch (e) {}
    if (!done) oaiLead();
  }
})();
