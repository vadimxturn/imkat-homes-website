/* Small additions by session B, loaded before app.js (see HANDOFF.md, tasks 16 and 17). */
(function () {
  'use strict';
  // the site's phone number, written on <main> by components/WpPage.tsx from content/settings/sites.json
  var MAIN = document.getElementById('content') || document.body;
  var PHONE = MAIN.getAttribute('data-phone') || '';
  var TEL = MAIN.getAttribute('data-tel') || '';
  var $all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- past events: an event leaves the list the day after it took place ---------- */
  function isPast(card) {
    var el = card.querySelector('.event-date p');
    var d = el ? new Date(el.textContent.replace(/\s+/g, ' ').trim()) : null;
    if (!d || isNaN(d)) return false; // unknown date: keep showing it
    d.setHours(23, 59, 59);
    return d < new Date();
  }
  var NONE = 'New dates are announced regularly. Call <a href="tel:' + TEL + '">' + PHONE + '</a> to ask about the next one.';
  function cleanGrids() {
    $all('.events-grid').forEach(function (grid) {
      var cards = $all('.event-card', grid);
      if (!cards.length) return;
      var past = cards.filter(isPast);
      past.forEach(function (c) { c.remove(); });
      if (past.length === cards.length) grid.insertAdjacentHTML('beforeend', '<p class="imk-no-events">' + NONE + '</p>');
    });
    $all('main p').forEach(function (p) {
      if (p.textContent.trim() === 'No events found.') { p.className = 'imk-no-events'; p.innerHTML = NONE; }
    });
  }
  function fillTicket(t) {
    var url = t.getAttribute('data-imk-next-event');
    t.removeAttribute('data-imk-next-event'); // app.js would show the first event, even a past one
    fetch(url).then(function (r) { return r.text(); }).then(function (html) {
      var d = new DOMParser().parseFromString(html, 'text/html');
      var next = $all('.events-grid .event-card', d).filter(function (c) { return !isPast(c); })[0];
      if (!next) return; // the ticket keeps its "New dates every month" text
      var q = function (s) { var e = next.querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
      var a = next.querySelector('.event-title a');
      t.querySelector('.imk-oh__ticket-title').textContent = q('.event-title');
      t.querySelector('.imk-oh__ticket-meta').textContent = [q('.event-date p'), q('.event-time p'), q('.event-location p')].filter(Boolean).join(' · ');
      if (a) t.setAttribute('href', a.getAttribute('href'));
    }).catch(function () {});
  }

  /* ---------- page of one event: after the date it shows the next event instead of the booking form (lib/events.js) ---------- */
  function eventPage(sec) {
    var d = new Date(sec.getAttribute('data-imk-date'));
    if (isNaN(d)) return;
    d.setHours(23, 59, 59);
    if (d < new Date()) sec.classList.add('is-past');
    var link = sec.querySelector('[data-imk-ev-next]');
    if (!link || !sec.classList.contains('is-past')) return;
    fetch(link.getAttribute('data-imk-ev-next')).then(function (r) { return r.text(); }).then(function (html) {
      var next = $all('.events-grid .event-card', new DOMParser().parseFromString(html, 'text/html'))
        .filter(function (c) { return !isPast(c); })
        .sort(function (a, b) { return when(a) - when(b); })[0];
      var q = function (s) { var e = next && next.querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
      var a = next && next.querySelector('.event-title a');
      if (!a) return;
      link.querySelector('b').textContent = q('.event-title');
      link.querySelector('span').textContent = [q('.event-date p'), q('.event-time p'), q('.event-location p')].filter(Boolean).join(' · ');
      link.setAttribute('href', a.getAttribute('href'));
      link.hidden = false;
    }).catch(function () {});
  }
  function when(card) { return +new Date(card.querySelector('.event-date p').textContent.replace(/\s+/g, ' ').trim()) || Infinity; }

  /* ---------- forms with a file: send the file itself (app.js sends JSON, which loses it) ---------- */
  function message(form, ok, text) {
    $all('.elementor-message', form).forEach(function (m) { m.remove(); });
    var div = document.createElement('div');
    div.className = 'elementor-message elementor-message-' + (ok ? 'success' : 'danger');
    div.setAttribute('role', 'alert');
    div.textContent = text;
    form.appendChild(div);
  }
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.matches || !form.matches('form.elementor-form') || !form.querySelector('input[type="file"]')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var data = new FormData();
    data.append('form', 'Job application');
    data.append('page', location.href);
    new FormData(form).forEach(function (v, k) {
      var m = k.match(/^form_fields\[(.+?)\]/);
      var key = m ? m[1] : k;
      if (/^(post_id|form_id|referer_title|queried_id|referrer)$/.test(key)) return;
      data.append(v instanceof File ? 'resume' : key, v);
    });
    var btn = form.querySelector('[type="submit"]');
    if (btn) btn.disabled = true;
    fetch('/api/lead/', { method: 'POST', body: data })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { r: r, j: j }; }); })
      .then(function (x) {
        if (x.r.ok) { message(form, true, 'Your application was sent. Thank you.'); form.reset(); return; }
        message(form, false, x.r.status === 413 || x.r.status === 415 ? x.j.error || 'Please attach a PDF or Word file under 3 MB.' : 'Your application was not sent. Please call ' + PHONE + '.');
      })
      .catch(function () { message(form, false, 'Your application was not sent. Please call ' + PHONE + '.'); })
      .then(function () { if (btn) btn.disabled = false; });
  }, true);

  /* ---------- after app.js sends a form: right phone number on errors, brochure page on success ---------- */
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      [].forEach.call(m.addedNodes, function (n) {
        if (n.classList && n.classList.contains('elementor-message-danger') && n.textContent.indexOf('347-5679') > -1) n.textContent = n.textContent.replace('(916) 347-5679', PHONE);
        /* the brochures (popups 5650 and 6880) are on the thank-you page, as on the old site */
        if (n.classList && n.classList.contains('elementor-message-success') && n.closest('#elementor-popup-modal-5650, #elementor-popup-modal-6880')) {
          setTimeout(function () { location.href = (/^\/reno(\/|$)/.test(location.pathname) ? '/reno' : '') + '/brochure-thank-you/'; }, 600);
        }
      });
    });
  }).observe(document.body, { childList: true, subtree: true });

  /* ---------- model pages: the calculator starts at this plan (app.js always starts at 600 sq ft) ---------- */
  function startCalc(root, tries) {
    var out = root.querySelector('[data-size-out]');
    var plan = root.querySelector('.imk-calc__size[data-size="' + root.getAttribute('data-imk-start') + '"]');
    if (!out || !plan) return;
    var before = out.textContent;
    out.textContent = '';
    plan.click();
    if (out.textContent) return; // app.js answered
    out.textContent = before;
    if (tries < 60) setTimeout(function () { startCalc(root, tries + 1); }, 100);
  }
  $all('[data-imk-start]').forEach(function (root) { startCalc(root, 0); });

  cleanGrids();
  $all('[data-imk-next-event]').forEach(fillTicket);
  $all('.imk-ev[data-imk-date]').forEach(eventPage);
})();
