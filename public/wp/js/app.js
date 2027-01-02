/*
 * IMKAT Homes – front-end behaviors for the rebuilt Elementor markup.
 * Replaces Elementor/WordPress JavaScript: sticky header, popups, multi-step forms,
 * tabs, accordions, counters, mobile menu, cost calculator, model grids and sliders.
 */
(function () {
  'use strict';

  var ready = function (fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  };
  var $all = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ------------------------------------------------------------------ header */
  function initHeader() {
    var heads = $all('.she-header-yes');
    if (!heads.length) return;
    heads.forEach(function (h) { h.classList.add('she-header-transparent-yes'); });
    var onScroll = function () {
      var y = window.scrollY || window.pageYOffset;
      heads.forEach(function (h) {
        h.classList.toggle('she-header', y > 60);
        h.classList.toggle('elementor-sticky--effects', y > 80);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------ popups */
  var openPopupEl = null;
  function popupEl(id) { return document.getElementById('elementor-popup-modal-' + id); }
  function openPopup(id) {
    var el = popupEl(id);
    if (!el) return false;
    if (openPopupEl && openPopupEl !== el) closePopup(true);
    if (el._imkClose) { clearTimeout(el._imkClose); el._imkClose = null; }
    el.classList.remove('is-closing');
    el.style.display = '';
    el.classList.add('is-open');
    var content = el.querySelector('.dialog-widget-content');
    if (content) { content.classList.add('animated'); }
    document.documentElement.classList.add('imkat-popup-open');
    openPopupEl = el;
    return true;
  }
  // owner 2027-01-01: popups (the phone menu most of all) slide or fade out instead of vanishing
  function closePopup(now) {
    if (!openPopupEl) return;
    var el = openPopupEl;
    openPopupEl = null;
    document.documentElement.classList.remove('imkat-popup-open');
    var done = function () {
      el._imkClose = null;
      el.style.display = 'none';
      el.classList.remove('is-open', 'is-closing');
      Array.prototype.forEach.call(el.querySelectorAll('.imk-menu__group[open]'), function (d) { d.open = false; });
      var nav = el.querySelector('.imk-menu__nav'); if (nav) nav.scrollTop = 0;
    };
    if (now === true || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return done();
    el.classList.add('is-closing');
    el._imkClose = setTimeout(done, 320);
  }
  function parseAction(href) {
    try {
      var h = decodeURIComponent(href || '');
      var m = h.match(/elementor-action:action=([^&]+)(?:&settings=([^&#]+))?/);
      if (!m) return null;
      var settings = {};
      if (m[2]) { try { settings = JSON.parse(atob(m[2])); } catch (e) {} }
      return { action: m[1], settings: settings };
    } catch (e) { return null; }
  }
  function initPopups() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="elementor-action"]');
      if (a) {
        var act = parseAction(a.getAttribute('href'));
        if (!act) return;
        e.preventDefault();
        if (act.action === 'popup:open') {
          var id = String(act.settings.id || '');
          if (act.settings.toggle && openPopupEl && openPopupEl.id === 'elementor-popup-modal-' + id) closePopup();
          else if (!openPopupEl || openPopupEl.id !== 'elementor-popup-modal-' + id) openPopup(id);
          else closePopup();
        } else if (act.action === 'popup:close') {
          closePopup();
        }
        return;
      }
      if (e.target.closest && e.target.closest('.dialog-close-button')) { e.preventDefault(); closePopup(); return; }
      if (openPopupEl && e.target === openPopupEl) closePopup();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePopup(); });
    // phone menu: swipe right to close
    var sx = 0, sy = 0;
    document.addEventListener('touchstart', function (e) { if (!e.target.closest || !e.target.closest('.imk-menu')) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    document.addEventListener('touchend', function (e) {
      if (!sx || !openPopupEl || !e.target.closest || !e.target.closest('.imk-menu')) { sx = 0; return; }
      var dx = e.changedTouches[0].clientX - sx, dy = Math.abs(e.changedTouches[0].clientY - sy);
      sx = 0;
      if (dx > 80 && dy < 60) closePopup();
    }, { passive: true });
    // Close the mobile menu popup when a link inside it navigates
    $all('.elementor-location-popup a[href^="/"], .elementor-location-popup a[href^="http"]').forEach(function (a) {
      a.addEventListener('click', function () { setTimeout(closePopup, 50); });
    });
  }

  /* ------------------------------------------------------------------ forms */
  function widgetSettings(el) {
    var w = el.closest('.elementor-widget-form');
    if (!w) return {};
    try { return JSON.parse(w.getAttribute('data-settings') || '{}'); } catch (e) { return {}; }
  }

  function buildSteps(form) {
    var wrapper = form.querySelector('.elementor-form-fields-wrapper');
    if (!wrapper) return null;
    var markers = $all(':scope > .elementor-field-type-step', wrapper);
    if (!markers.length) return null;
    var settings = widgetSettings(form);
    var prevLabel = settings.step_previous_label || 'Back';
    var nextLabel = settings.step_next_label || 'Next';
    var children = Array.prototype.slice.call(wrapper.children);
    var steps = [];
    var current = null;
    children.forEach(function (child) {
      if (child.classList.contains('elementor-field-type-step')) {
        child.classList.remove('elementor-field-group');
        child.classList.add('e-form__step');
        current = child;
        steps.push(child);
      } else if (current) {
        current.appendChild(child);
      }
    });
    steps.forEach(function (step, i) {
      var marker = step.querySelector('.e-field-step');
      var pl = (marker && marker.getAttribute('data-previousbutton')) || prevLabel;
      var nl = (marker && marker.getAttribute('data-nextbutton')) || nextLabel;
      var submit = step.querySelector('.elementor-field-type-submit');
      var box = document.createElement('div');
      box.className = 'e-form__buttons elementor-column elementor-col-100';
      if (i > 0) {
        box.insertAdjacentHTML('beforeend', '<div class="elementor-field-group e-form__buttons__wrapper elementor-field-type-previous"><button type="button" class="elementor-button elementor-size-lg e-form__buttons__wrapper__button e-form__buttons__wrapper__button-previous" data-direction="previous">' + pl + '</button></div>');
      }
      if (submit) {
        submit.classList.remove('elementor-column', 'elementor-col-100', 'e-form__buttons');
        submit.classList.add('e-form__buttons__wrapper');
        var btn = submit.querySelector('button');
        if (btn) btn.classList.add('e-form__buttons__wrapper__button');
        box.appendChild(submit);
      } else {
        box.insertAdjacentHTML('beforeend', '<div class="elementor-field-group e-form__buttons__wrapper elementor-field-type-next"><button type="button" class="elementor-button elementor-size-lg e-form__buttons__wrapper__button e-form__buttons__wrapper__button-next" data-direction="next">' + nl + '</button></div>');
      }
      step.appendChild(box);
      if (i > 0) step.classList.add('elementor-hidden');
    });

    // indicators
    var type = settings.step_type || 'icon_text';
    var ind = document.createElement('div');
    ind.className = 'e-form__indicators e-form__indicators--type-' + type;
    steps.forEach(function (step, i) {
      var m = step.querySelector('.e-field-step');
      var label = m ? m.getAttribute('data-label') : '';
      var icon = m ? m.getAttribute('data-iconurl') : '';
      var item = document.createElement('div');
      item.className = 'e-form__indicators__indicator e-form__indicators__indicator--state-' + (i === 0 ? 'active' : 'inactive');
      var iconHtml = icon && type.indexOf('icon') === 0
        ? '<div class="e-form__indicators__indicator__icon e-form__indicators__indicator--shape-circle"><img src="' + icon + '" alt="" width="20" height="20"></div>'
        : (type.indexOf('number') === 0 ? '<div class="e-form__indicators__indicator__number e-form__indicators__indicator--shape-circle">' + (i + 1) + '</div>' : '');
      item.innerHTML = iconHtml + (type.indexOf('text') > -1 ? '<label class="e-form__indicators__indicator__label">' + label + '</label>' : '');
      if (i > 0) {
        var sep = document.createElement('div');
        sep.className = 'e-form__indicators__indicator__separator';
        ind.appendChild(sep);
      }
      ind.appendChild(item);
    });
    form.insertBefore(ind, wrapper);

    var idx = 0;
    var isPopup = !!form.closest('.elementor-location-popup');
    var render = function () {
      steps.forEach(function (s, i) { s.classList.toggle('elementor-hidden', i !== idx); });
      var items = $all('.e-form__indicators__indicator', ind);
      var seps = $all('.e-form__indicators__indicator__separator', ind);
      items.forEach(function (it, i) {
        it.className = 'e-form__indicators__indicator e-form__indicators__indicator--state-' + (i < idx ? 'completed' : i === idx ? 'active' : 'inactive');
        // On the popup, only current + next step are shown (matches live site)
        if (isPopup) {
          var show = i === idx || i === idx + 1;
          it.style.display = show ? '' : 'none';
          if (i === idx + 1) it.classList.add('mobile-next');
        }
      });
      seps.forEach(function (sp, i) {
        if (isPopup) sp.style.display = (i === idx) ? '' : 'none';
        if (isPopup && i === idx) sp.classList.add('mobile-separator');
      });
    };
    form.addEventListener('click', function (e) {
      var b = e.target.closest('.e-form__buttons__wrapper__button-next, .e-form__buttons__wrapper__button-previous');
      if (!b) return;
      e.preventDefault();
      if (b.getAttribute('data-direction') === 'next') {
        var zipEl = steps[idx].querySelector('input[name="form_fields[zip_code]"]');
        if (zipEl && zipEl.getAttribute('data-ok') !== zipEl.value.trim()) {
          b.disabled = true;
          checkZip(zipEl).then(function (ok) {
            b.disabled = false;
            if (ok) { idx = Math.min(idx + 1, steps.length - 1); render(); }
          });
          return;
        }
        var fields = $all('input, select, textarea', steps[idx]);
        for (var i = 0; i < fields.length; i++) { if (!fields[i].checkValidity()) { fields[i].reportValidity(); return; } }
        idx = Math.min(idx + 1, steps.length - 1);
      } else {
        idx = Math.max(idx - 1, 0);
      }
      render();
    });
    render();
    initZipSteps();
    return { reset: function () { idx = 0; render(); } };
  }



  /* ZIP code step of the Get an Estimate form (tools/estimate_form.py; owner, 2026-12-18): five digits, and a ZIP
     that exists (looked up on api.zippopotam.us). If the lookup cannot be reached, a well-formed ZIP is let through so
     no lead is lost. */
  var zipCache = {};
  function zipMsg(el, text, ok) {
    var m = el.parentNode.querySelector('[data-imk-zip-msg]');
    if (!m) { m = document.createElement('p'); m.className = 'imk-zip__msg'; m.setAttribute('data-imk-zip-msg', ''); m.setAttribute('aria-live', 'polite'); el.parentNode.appendChild(m); }
    if (m) { m.textContent = text; m.classList.toggle('is-ok', !!ok); m.classList.toggle('is-bad', !ok && !!text); }
  }
  function checkZip(el) {
    var v = el.value.replace(/\D/g, '').slice(0, 5);
    el.value = v;
    var fail = function (text) {
      el.removeAttribute('data-ok');
      el.setCustomValidity(text); el.reportValidity(); zipMsg(el, text, false);
      return false;
    };
    if (!/^\d{5}$/.test(v) || v === '00000') return Promise.resolve(fail('Please enter your 5-digit ZIP code.'));
    var pass = function (place) {
      el.setCustomValidity(''); el.setAttribute('data-ok', v);
      zipMsg(el, place ? '\u2713 ' + place : '', true);
      return true;
    };
    if (zipCache[v] !== undefined) return Promise.resolve(zipCache[v] === false ? fail('That ZIP code doesn\u2019t exist. Please check it.') : pass(zipCache[v]));
    zipMsg(el, 'Checking ZIP code\u2026', true);
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 5000);
    return fetch('https://api.zippopotam.us/us/' + v, ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) {
        clearTimeout(timer);
        if (r.status === 404) { zipCache[v] = false; return fail('That ZIP code doesn\u2019t exist. Please check it.'); }
        if (!r.ok) return pass('');
        return r.json().then(function (d) {
          var p = d && d.places && d.places[0];
          zipCache[v] = p ? p['place name'] + ', ' + p['state abbreviation'] : '';
          return pass(zipCache[v]);
        });
      })
      .catch(function () { clearTimeout(timer); return pass(''); });
  }
  function initZipSteps() {
    $all('input[name="form_fields[zip_code]"]').forEach(function (el) {
      if (el.__imkZip) return; el.__imkZip = true;
      el.setAttribute('inputmode', 'numeric'); el.setAttribute('autocomplete', 'postal-code');
      el.setAttribute('maxlength', '5'); el.setAttribute('pattern', '[0-9]{5}');
      zipMsg(el, '', false);
      el.addEventListener('input', function () {
        el.value = el.value.replace(/\D/g, '').slice(0, 5);
        el.setCustomValidity(''); el.removeAttribute('data-ok'); zipMsg(el, '', false);
        if (el.value.length === 5) checkZip(el);
      });
      el.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        var step = el.closest('.e-form__step');
        var next = step && step.querySelector('.e-form__buttons__wrapper__button-next');
        if (next) next.click();
      });
    });
  }


  /* ------------------------------------------------------------------ ADU Process journey: a curved line through every step,
     drawn as the visitor scrolls (owner, 2026-12-18; tools/process_journey.py) */
  function initJourney() {
    $all('[data-imk-journey]').forEach(function (sec) {
      if (sec.__jrn) return; sec.__jrn = true;
      var track = sec.querySelector('.imk-jrn__track');
      var svg = track.querySelector('.imk-jrn__svg');
      var bg = svg.querySelector('.imk-jrn__line-bg'), line = svg.querySelector('.imk-jrn__line');
      var nodes = $all('.imk-jrn__node', track), len = 0, pts = [];
      var draw = function () {
        var box = track.getBoundingClientRect();
        var narrow = window.innerWidth <= 900;
        var nodeX = nodes.length ? nodes[0].getBoundingClientRect().left + nodes[0].offsetWidth / 2 - box.left : 22;
        pts = $all('[data-jrn-point]', track).map(function (el) {
          var r = el.getBoundingClientRect();
          var isNode = el.classList.contains('imk-jrn__node');
          var x = isNode ? r.left + r.width / 2 - box.left : (narrow ? nodeX : box.width / 2);
          var y = isNode ? r.top + r.height / 2 - box.top : (narrow ? r.top - box.top + 22 : r.top + r.height / 2 - box.top);
          var step = isNode && el.closest('.imk-jrn__step');
          var side = step ? (step.classList.contains('is-left') ? 1 : -1) : 0; // the open side next to the card
          return [x, y, side];
        });
        if (pts.length < 2) return;
        var bulge = narrow ? 0 : Math.min(110, box.width * .09);
        var d = 'M' + pts[0][0] + ' ' + pts[0][1];
        for (var i = 1; i < pts.length; i++) {
          var a = pts[i - 1], b = pts[i], dy = (b[1] - a[1]) / 2;
          d += ' C' + (a[0] + a[2] * bulge) + ' ' + (a[1] + dy) + ' ' + (b[0] + b[2] * bulge) + ' ' + (b[1] - dy) + ' ' + b[0] + ' ' + b[1];
        }
        svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
        bg.setAttribute('d', d); line.setAttribute('d', d);
        len = line.getTotalLength();
        line.style.strokeDasharray = len + ' ' + len;
        progress();
      };
      var progress = function () {
        if (!len) return;
        var box = track.getBoundingClientRect(), mid = window.innerHeight * .6;
        var p = Math.max(0, Math.min(1, (mid - box.top - (pts[0] ? pts[0][1] : 0)) / Math.max(1, (pts.length ? pts[pts.length - 1][1] : box.height) - (pts[0] ? pts[0][1] : 0))));
        line.style.strokeDashoffset = String(len * (1 - p));
        nodes.forEach(function (n) { var r = n.getBoundingClientRect(); n.classList.toggle('is-on', r.top + r.height / 2 < mid); });
      };
      draw();
      var t;
      window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(draw, 120); });
      window.addEventListener('scroll', progress, { passive: true });
      $all('img', track).forEach(function (im) { if (!im.complete) im.addEventListener('load', function () { clearTimeout(t); t = setTimeout(draw, 60); }); });
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { line.style.transition = 'none'; }
    });
  }


  /* ------------------------------------------------------------------ About Us "Our Journey So Far": the line fills and
     each milestone lights up as the visitor scrolls (owner, 2026-12-21; tools/about_story.py) */
  function initStory() {
    $all('[data-imk-story]').forEach(function (sec) {
      if (sec.__story) return; sec.__story = true;
      var track = sec.querySelector('.imk-story__track'), fill = sec.querySelector('.imk-story__fill');
      var items = $all('.imk-story__item', sec);
      var tick = function () {
        var mid = window.innerHeight * .62, r = track.getBoundingClientRect();
        var p = Math.max(0, Math.min(1, (mid - r.top) / Math.max(1, r.height)));
        if (fill) fill.style.height = (p * 100).toFixed(1) + '%';
        items.forEach(function (it) { var b = it.getBoundingClientRect(); it.classList.toggle('is-on', b.top + 30 < mid); });
      };
      window.addEventListener('scroll', tick, { passive: true });
      window.addEventListener('resize', tick);
      tick();
    });
  }


  /* ------------------------------------------------------------------ city rules tabs (components/sections/city/LocalRules.tsx; owner, 2026-12-21) */
  function initRuleTabs() {
    $all('[data-imk-tabs]').forEach(function (box) {
      if (box.__tabs) return; box.__tabs = true;
      var tabs = $all('[role="tab"]', box);
      var show = function (tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
          var panel = document.getElementById(t.getAttribute('aria-controls'));
          if (panel) panel.hidden = !on;
        });
        if (focus) tab.focus();
      };
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { show(t); });
        t.addEventListener('keydown', function (e) {
          var k = e.key, n = null;
          if (k === 'ArrowDown' || k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
          if (k === 'ArrowUp' || k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
          if (n) { e.preventDefault(); show(n, true); }
        });
      });
    });
  }

  /* ------------------------------------------------------------------ event page sticky RSVP bar (phones) */
  function initEventBar() {
    var bar = document.querySelector('.imk-ev__bar');
    var card = document.getElementById('rsvp');
    var top = document.querySelector('.imk-ev__top');
    if (!bar || !card || !('IntersectionObserver' in window)) return;
    var cardIn = true, topIn = true;
    var set = function () { bar.classList.toggle('is-on', !cardIn && !topIn); };
    new IntersectionObserver(function (es) { cardIn = es[0].isIntersecting; set(); }).observe(card);
    if (top) new IntersectionObserver(function (es) { topIn = es[0].isIntersecting; set(); }).observe(top);
    bar.addEventListener('click', function (e) {
      e.preventDefault();
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      var f = card.querySelector('input:not([type=hidden])');
      if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 500);
    });
  }


  /* ------------------------------------------------------------------ footer Instagram feed (Trustindex, as on the live site) */
  function initInstagramFeed() {
    var slot = document.querySelector('.wp-footer [data-id="18b6b7b3"], .wp-footer [data-id="4c67d40"]');
    if (!slot || slot.querySelector('script, .ti-widget')) return;
    var load = function () {
      var sc = document.createElement('script');
      sc.src = 'https://cdn.trustindex.io/loader-feed.js?92ce4ca6206d46470356b104766';
      sc.async = true;
      slot.appendChild(sc);
    };
    if (!('IntersectionObserver' in window)) return load();
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { io.disconnect(); load(); }
    }, { rootMargin: '600px 0px' });
    io.observe(slot);
  }


  /* ------------------------------------------------------------------ home page motion (reveal on scroll, hero intro) */
  function initHomeMotion() {
    var main = document.querySelector('main.wp-page');
    if (!main || !/(^|\s)home(\s|$)/.test(main.getAttribute('data-body-class') || '')) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var root = main.querySelector('[data-elementor-type]') || main;
    var hero = root.firstElementChild;
    document.documentElement.classList.add('imk-motion');

    // hero: background eases in, headline rises word by word
    if (hero) hero.classList.add('imk-hero-in');
    var h1 = hero && hero.querySelector('h1');
    if (h1 && !h1.children.length) {
      var words = h1.textContent.trim().split(/\s+/);
      h1.setAttribute('aria-label', h1.textContent.trim());
      h1.innerHTML = words.map(function (w, i) {
        return '<span class="imk-w" aria-hidden="true"><span style="animation-delay:' + (150 + i * 60) + 'ms">' + w + '</span></span>';
      }).join(' ');
    }

    var sel = [
      '.elementor-widget-heading', '.elementor-widget-text-editor', '.elementor-widget-button', '.elementor-widget-icon-box',
      '.elementor-widget-image', '.elementor-widget-icon-list', '.imk-intro__copy > *', '.imk-intro__photo',
      '.model-card', '.project-item', '.imk-faq__head > *', '.imk-faq__item', '.imk-oh__inner > *', '.imk-int__inner > *',
      '.imk-rev > *', '.imk-tile', '.e-n-tabs-heading', '.post-card', '.blog-card'
    ].join(',');
    var els = [];
    var phone = window.innerWidth <= 767;
    // phones (owner, 2027-01-01): cards and review rows show at once; waiting for them read as blank blocks
    var now = phone ? '.model-card, .project-item, .project-item-mg, .imk-tile, .post-card, .blog-card, .imk-rev > *, .imk-faq__item' : '';
    Array.prototype.forEach.call(root.querySelectorAll(sel), function (el) {
      if (now && el.matches(now)) return;
      if (el.querySelector('h1') || el.closest('.imk-w') || !el.getClientRects().length || getComputedStyle(el.parentElement).position === 'absolute') return;
      var p = el.parentElement;
      while (p && p !== root) { if (p.classList.contains('imk-rv')) return; p = p.parentElement; }
      el.classList.add('imk-rv');
      if (el.matches('.model-card, .project-item, .imk-intro__photo, .elementor-widget-image')) el.classList.add('imk-rv--card');
      els.push(el);
    });
    // stagger siblings that enter together
    var groups = new Map();
    els.forEach(function (el) {
      var key = el.parentElement;
      var n = groups.get(key) || 0;
      groups.set(key, n + 1);
      el.style.setProperty('--d', Math.min(n, phone ? 2 : 6) * (phone ? 60 : 90) + 'ms');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        el.classList.add('is-in');
        // safety net: anything in the same section the observer can't see (clipped, hover layers) follows shortly
        var sec = el;
        while (sec.parentElement && sec.parentElement !== root) sec = sec.parentElement;
        if (!sec.__imkSweep) {
          sec.__imkSweep = true;
          setTimeout(function () {
            Array.prototype.forEach.call(sec.querySelectorAll('.imk-rv:not(.is-in)'), function (x) {
              var r = x.getBoundingClientRect();
              if (r.bottom > 0 && r.top < window.innerHeight * 1.2) { io.unobserve(x); x.classList.add('is-in'); setTimeout(function () { x.classList.remove('imk-rv', 'imk-rv--card', 'is-in'); }, 1200); }
            });
            sec.__imkSweep = false;
          }, 1500);
        }
        var d = parseInt(el.style.getPropertyValue('--d'), 10) || 0;
        // hand the element back to its normal hover/slider styles once it has arrived
        setTimeout(function () { el.classList.remove('imk-rv', 'imk-rv--card', 'is-in'); el.style.removeProperty('--d'); }, 1100 + d);
      });
    }, phone ? { rootMargin: '0px 0px 15% 0px', threshold: 0 } : { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });

    // gentle parallax on the intro photo stack
    var photos = root.querySelectorAll('.imk-intro__photo');
    if (photos.length && window.innerWidth > 900) {
      var tick = false;
      var move = function () {
        tick = false;
        Array.prototype.forEach.call(photos, function (ph, i) {
          var r = ph.getBoundingClientRect();
          var c = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
          ph.style.translate = '0 ' + (c * (i ? -36 : 18)).toFixed(1) + 'px';
        });
      };
      window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(move); } }, { passive: true });
      move();
    }
  }



  /* ------------------------------------------------------------------ layout guards (owner, 2027-01-01)
   * 1. The header floats over the page (made for the home page's full-screen photo). Where a page's first section is
   *    not such a photo, its content started under the header: it gets the room it needs.
   * 2. On phones a heading or paragraph that runs to the screen edge gets 20px on each side.
   * 3. Every tan pill label (eyebrow) gets one style, .imk-eb in site-extra.css. */


  // owner 2027-01-01: short, consistent button labels (no arrows, one wording per action); one line on phones.
  var BTN_SHORT = [
    [/^book (your |a )?free (design )?consultation$/i, 'Book a Free Consultation'],
    [/^start your home addition project$/i, 'Start Your Project'],
    [/^check financing eligibility$/i, 'Check Financing'],
    [/^download the brochure$/i, 'Get the Brochure'],
    [/^view completed projects$/i, 'View Our Projects']
  ];
  var BTN_PHONE = [[/^book a free consultation$/i, 'Book a Consultation'], [/^talk to an adu expert$/i, 'Talk to an Expert'], [/^view latest projects$/i, 'View Projects']];
  function shortLabel(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, node = null, arrows = [];
    while ((n = w.nextNode())) if (/^\s*[→›»]\s*$/.test(n.nodeValue)) arrows.push(n);
    arrows.forEach(function (a) { a.nodeValue = ''; });
    w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while ((n = w.nextNode())) if (n.nodeValue.trim()) { if (node) return; node = n; }
    if (!node) return;
    var t = node.nodeValue.replace(/\s*[→›»]\s*$/, '').replace(/\s+/g, ' ').trim();
    BTN_SHORT.forEach(function (p) { if (p[0].test(t)) t = p[1]; });
    node.nodeValue = t;
    if (window.innerWidth <= 767 && el.scrollWidth > el.clientWidth + 1) {
      BTN_PHONE.forEach(function (p) { if (p[0].test(t)) node.nodeValue = p[1]; });
      if (el.scrollWidth > el.clientWidth + 1) el.style.setProperty('font-size', '14px', 'important');
    }
  }

  // owner 2027-01-01: one button system. Every CTA button gets one of four types from its own colour and what it sits on.
  function initButtons() {
    var SEL = '#content .elementor-button, #content .imk-btn, #content [class*="__btn"], #content .load-more-mg-btn, #content .imk-calc__cta, #content .imk-contact__submit, .elementor-popup-modal .elementor-button, .elementor-popup-modal [type=submit]';
    function rgb(v) { var m = (v || '').match(/[\d.]+/g) || []; return { r: +m[0] || 0, g: +m[1] || 0, b: +m[2] || 0, a: m[3] == null ? 1 : +m[3] }; }
    function lum(c) { return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b; }
    function behind(el) {
      for (var p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
        var c = getComputedStyle(p);
        if (c.backgroundImage && c.backgroundImage !== 'none' && !/gradient/.test(c.backgroundImage)) return 'dark';
        if (p.querySelector(':scope > .elementor-background-video-container, :scope > .elementor-background-overlay')) return 'dark';
        var b = rgb(c.backgroundColor);
        if (b.a > 0.5) return lum(b) < 110 ? 'dark' : 'light';
      }
      return 'light';
    }
    Array.prototype.forEach.call(document.querySelectorAll(SEL), function (el) {
      if (el.dataset.imkB) return;
      var r = el.getBoundingClientRect();
      if (!r.width || r.height < 36 || r.height > 90) return;
      var c = getComputedStyle(el), bg = rgb(c.backgroundColor), fg = rgb(c.color), on = behind(el), t;
      if (bg.a < 0.35) t = lum(fg) > 180 || on === 'dark' ? 'outline-light' : 'outline';
      else if (Math.abs(bg.r - 215) < 14 && Math.abs(bg.g - 178) < 14 && Math.abs(bg.b - 133) < 14) t = 'tan';
      else if (lum(bg) < 90) t = on === 'dark' ? 'light' : 'dark';
      else t = on === 'dark' ? 'light' : 'outline';
      el.dataset.imkB = t;
      shortLabel(el);
      el.classList.add('imk-b', 'imk-b--' + t);
    });
  }

  function initLayoutGuards() {
    if (window.innerWidth <= 880) Array.prototype.forEach.call(document.querySelectorAll('.project-image-mg img[srcset]'), function (img) { img.setAttribute('sizes', '46vw'); });
    var main = document.getElementById('content');
    if (!main) return;
    var header = null;
    Array.prototype.some.call(document.querySelectorAll('.wp-header *'), function (e) {
      var c = getComputedStyle(e);
      if ((c.position === 'absolute' || c.position === 'fixed') && e.getBoundingClientRect().height > 40) { header = e; return true; }
      return false;
    });
    var first = main.querySelector('.e-con.e-parent, section.elementor-section, .imk-hero, section');
    if (header && first && location.pathname !== '/' && !/^\/(sacramento|walnut-creek|bay-area|san-jose|stockton|reno|phoenix)\/$/.test(location.pathname)) {
      var fc = getComputedStyle(first);
      var photo = fc.backgroundImage !== 'none' || parseFloat(fc.marginTop) < 0 || first.querySelector('.elementor-background-video-container, #hero-slideshow');
      if (!photo) {
        var content = Array.prototype.find.call(first.querySelectorAll('*'), function (e) { var r = e.getBoundingClientRect(); return r.height > 20 && r.width > 100; });
        var need = header.getBoundingClientRect().bottom + 14 - (content ? content.getBoundingClientRect().top : first.getBoundingClientRect().top);
        if (need > 0) first.style.paddingTop = (parseFloat(fc.paddingTop) + need) + 'px';
      }
    }
    if (window.innerWidth <= 767) {
      Array.prototype.forEach.call(main.querySelectorAll('.elementor-widget-heading, .elementor-widget-text-editor'), function (w) {
        if (w.closest('.imk-swipe, .slick-slider, .imk-rev')) return;
        var r = w.getBoundingClientRect();
        if (r.width && (r.left < 6 || r.right > window.innerWidth - 6)) { w.style.paddingLeft = '20px'; w.style.paddingRight = '20px'; }
      });
    }
    var tan = function (bg) { var m = bg.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/); return m && (m[4] === undefined || +m[4] > .5) && +m[1] > 185 && +m[2] > 150 && +m[2] < 200 && +m[3] > 100 && +m[3] < 160 && +m[1] - +m[3] > 50; };
    Array.prototype.forEach.call(document.querySelectorAll('#content *, .elementor-popup-modal *'), function (e) {
      if (e.children.length > 3 || e.closest('.imk-eb, a.elementor-button, .elementor-button, button, .imk-swipe-dots, .imk-calc, form, .imk-mega, [class*="tabs"], .imk-menu')) return;
      var t = e.textContent.replace(/\s+/g, ' ').trim();
      if (t.length < 3 || t.length > 70) return;
      var c = getComputedStyle(e);
      if (parseFloat(c.fontSize) > 16 && !e.children.length && !(tan(c.backgroundColor) && t.length <= 40)) return;
      if (tan(c.backgroundColor) && (c.textTransform === 'uppercase' || t === t.toUpperCase() || /eyebrow/.test(e.className))) e.classList.add('imk-eb');
    });
  }

  /* ------------------------------------------------------------------ Areas We Serve: city search + show all */
  function initAreas() {
    Array.prototype.forEach.call(document.querySelectorAll('.imk-areas'), function (sec) {
      var items = Array.prototype.slice.call(sec.querySelectorAll('.imk-areas__grid li'));
      var input = sec.querySelector('.imk-areas__search input');
      var more = sec.querySelector('.imk-areas__more');
      var empty = sec.querySelector('.imk-areas__empty');
      var LIMIT = 24, open = items.length <= LIMIT + 4;
      var render = function () {
        var q = (input && input.value || '').trim().toLowerCase();
        var shown = 0;
        items.forEach(function (li, i) {
          var match = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
          var vis = match && (q || open || i < LIMIT);
          li.hidden = !vis;
          if (vis) shown++;
        });
        if (more) more.hidden = !!q || open;
        if (empty) empty.hidden = !(q && !shown);
      };
      if (input) input.addEventListener('input', render);
      if (more) more.addEventListener('click', function () { open = true; render(); });
      render();
    });
  }


  /* ------------------------------------------------------------------ service page background video (muted YouTube loop over a poster) */
  function initSvcVideo() {
    Array.prototype.forEach.call(document.querySelectorAll('.imk-svc-video[data-yt]'), function (box) {
      if (box.querySelector('iframe')) return;
      var id = box.getAttribute('data-yt');
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&mute=1&loop=1&playlist=' + id + '&controls=0&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1';
      f.title = 'IMKAT retirement ADU video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.setAttribute('tabindex', '-1');
      f.setAttribute('aria-hidden', 'true');
      f.addEventListener('load', function () { setTimeout(function () { box.classList.add('is-playing'); }, 900); });
      box.appendChild(f);
    });
  }


  /* ------------------------------------------------------------------ "Load more" under partial model / project grids */
  function initLoadMore() {
    var path = location.pathname;
    var cardsP = null;
    var getCards = function () {
      return cardsP || (cardsP = fetch(wpBase() + '/cards.json').then(function (r) { return r.json(); }).catch(function () { return { models: [], projects: [] }; }));
    };
    var grids = Array.prototype.filter.call(document.querySelectorAll('main .models-grid, main .projects-wrapper'), function (g) {
      if (g.id === 'our-models-grid' || g.closest('.wp-header, .wp-footer, .elementor-location-popup')) return false;
      if (g.matches('.projects-wrapper') && /\/adu-projects\/$/.test(path)) return false;
      if (g.parentElement && g.parentElement.closest('.models-grid, .projects-wrapper')) return false;
      return true;
    });
    grids.forEach(function (grid) {
      var type = grid.matches('.projects-wrapper') ? 'projects' : 'models';
      var cardSel = type === 'projects' ? '.project-item' : '.model-card';
      var initial = grid.querySelectorAll(cardSel + ':not(.slick-cloned)').length || 3;
      var batch = Math.max(3, Math.min(6, initial));
      var wrap = document.createElement('div');
      wrap.className = 'imk-more';
      wrap.hidden = true;
      wrap.innerHTML = '<button type="button" class="imk-more__btn"><span class="imk-more__d">Load more ' + type + '</span><span class="imk-more__m">See all ' + type + '</span></button>';
      grid.parentNode.insertBefore(wrap, grid.nextSibling);
      var btn = wrap.firstChild;
      var shown = function () {
        var s = {};
        Array.prototype.forEach.call(grid.querySelectorAll(cardSel + ' a[href]'), function (a) { s[a.getAttribute('href').replace(/^https?:\/\/[^/]+/, '')] = 1; });
        return s;
      };
      var bedroom = function () {
        var holder = grid.closest('.models-wrapper');
        var li = holder && holder.querySelector('#models-tabs li.active');
        return li ? String(li.getAttribute('data-bedroom') || '') : '';
      };
      var remaining = function (cards) {
        var s = shown(), bed = type === 'models' ? bedroom() : '';
        return (cards[type] || []).filter(function (c) { return !s[c.href] && (!bed || (c.beds || []).indexOf(bed) !== -1); });
      };
      var update = function () { getCards().then(function (cards) { wrap.hidden = !remaining(cards).length && window.innerWidth > 880; }); };
      btn.addEventListener('click', function () {
        if (grid.classList.contains('slick-initialized') || window.innerWidth <= 880) {
          location.href = wpBase() + (type === 'projects' ? '/adu-projects/' : '/adu-models/');
          return;
        }
        btn.disabled = true;
        getCards().then(function (cards) {
          var next = remaining(cards).slice(0, batch);
          var $ = window.jQuery;
          next.forEach(function (c) {
            if ($ && $(grid).hasClass('slick-initialized')) $(grid).slick('slickAdd', c.html);
            else grid.insertAdjacentHTML('beforeend', c.html);
          });
          btn.disabled = false;
          update();
        });
      });
      // tab switches reload the grid: re-check what's left
      var t = null;
      new MutationObserver(function () { clearTimeout(t); t = setTimeout(update, 150); }).observe(grid, { childList: true });
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); update(); } }, { rootMargin: '800px 0px' });
        io.observe(grid);
      } else update();
    });
  }


  /* ------------------------------------------------------------------ reviews on phones: one card at a time, swipe or it moves on by itself
   * (owner, 2027-01-01: the old version moved the row half a pixel per frame, which phones round off: it stuttered, stalled
   * and fought the finger). Now each row snaps card by card (CSS scroll-snap) and glides to the next card every few
   * seconds with a smooth scroll; a touch pauses it for 6 seconds. The copies made for the desktop loop are removed. */
  function initRevMobile() {
    if (window.innerWidth > 767) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    Array.prototype.forEach.call(document.querySelectorAll('.imk-rev__row'), function (row, i) {
      var track = row.querySelector('.imk-rev__track');
      if (!track || !track.querySelector('.imk-rev__card') || row.classList.contains('is-js')) return;
      row.classList.add('is-js');
      Array.prototype.forEach.call(track.querySelectorAll('.imk-rev__card[aria-hidden="true"]'), function (c) { c.remove(); });
      row.scrollLeft = 0;
      if (reduce) return;
      var idleUntil = 0, seen = false;
      var hold = function () { idleUntil = Date.now() + 6000; };
      row.addEventListener('touchstart', hold, { passive: true });
      row.addEventListener('pointerdown', hold, { passive: true });
      row.addEventListener('wheel', hold, { passive: true });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }).observe(row);
      else seen = true;
      setInterval(function () {
        if (!seen || document.hidden || Date.now() < idleUntil) return;
        var card = track.querySelector('.imk-rev__card');
        if (!card) return;
        var stepW = card.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 16);
        var atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 8;
        row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + stepW, behavior: 'smooth' });
      }, 4500 + i * 900);
    });
  }


  /* ------------------------------------------------------------------ projects page: "Load more" button + bedroom filter, from the card list */
  function initProjectsPage() {
    var list = document.querySelector('.projects-listing-wrapper');
    if (!list) return;
    var box = list.closest('.projects-filter-wrapper') || list.parentElement;
    var sentinel = box.querySelector('.projects-sentinel');
    if (sentinel) sentinel.remove();
    Array.prototype.forEach.call(box.querySelectorAll('.projects-loader, .projects-load-more-mobile-wrap, .projects-wrapper-mobile, .load-more-mg-wrap'), function (el) { el.style.display = 'none'; });
    var PER = 9, bedroom = '';
    var wrap = document.createElement('div');
    wrap.className = 'imk-more imk-more--projects';
    wrap.innerHTML = '<button type="button" class="imk-more__btn">Load more projects</button>';
    list.parentNode.insertBefore(wrap, list.nextSibling);
    var btn = wrap.firstChild;
    var shown = function () {
      var s = {};
      Array.prototype.forEach.call(list.querySelectorAll('.project-item a[href]'), function (a) { s[a.getAttribute('href').replace(/^https?:\/\/[^/]+/, '')] = 1; });
      return s;
    };
    var beds = function (html) { var m = /(\d)\s*Bedroom/i.exec(html.replace(/<[^>]+>/g, ' ')); return m ? m[1] : ''; };
    var cardsP = null;
    var cards = function () {
      return cardsP || (cardsP = fetch(wpBase() + '/cards.json').then(function (r) { return r.json(); }).then(function (d) { return d.projects || []; }).catch(function () { return []; }));
    };
    var fromCards = function (reset) {
      return cards().then(function (all) {
        var have = reset ? {} : shown();
        var rest = all.filter(function (c) { return !have[c.href] && (!bedroom || beds(c.html) === bedroom); });
        var next = rest.slice(0, PER);
        var html = next.map(function (c) { return '<div class="project-card-wrap" data-bedroom="' + beds(c.html) + '">' + c.html + '</div>'; }).join('');
        if (reset) list.innerHTML = html; else list.insertAdjacentHTML('beforeend', html);
        wrap.hidden = rest.length <= PER;
        if (reset && !next.length) list.innerHTML = '<p class="imk-empty">No projects in this category yet.</p>';
      });
    };
    var load = function (reset) {
      btn.disabled = true;
      return fromCards(reset).catch(function () {})
        .then(function () { btn.disabled = false; });
    };
    btn.addEventListener('click', function () { load(false); });
    // take over the bedroom filter so it works without WordPress
    box.addEventListener('click', function (e) {
      var f = e.target.closest('.filter-btn');
      if (!f || !box.contains(f)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      Array.prototype.forEach.call(box.querySelectorAll('.filter-btn'), function (b) { b.classList.toggle('active', b === f); });
      bedroom = String(f.getAttribute('data-bedroom') || '');
      load(true);
    }, true);
    // show or hide the button for the first page
    cards().then(function (all) { var have = shown(); wrap.hidden = !all.some(function (c) { return !have[c.href]; }); });
  }


  /* ------------------------------------------------------------------ service area map (Leaflet, loaded only when the map is on the page) */
  function initCoverageMap() {
    var el = document.getElementById('imk-cov-map');
    if (!el) return;
    var CITIES = [
      ['Yuba City', 39.140, -121.617, 'yuba-city-adu-builder'], ['Marysville', 39.146, -121.591, 'marysville-adu-builder'], ['Grass Valley', 39.219, -121.061, 'grass-valley-adu-builder'], ['Roseville', 38.752, -121.288, 'roseville-adu-builder'],
      ['Placerville', 38.730, -120.799, 'placerville-adu-builder'], ['Davis', 38.545, -121.741, 'davis-adu-builder'], ['Sacramento', 38.582, -121.494, 'sacramento-adu-builder'],
      ['Elk Grove', 38.409, -121.372, 'elk-grove-adu-builder'], ['Stockton', 37.958, -121.291, 'stockton-adu-builder'], ['Lodi', 38.130, -121.272, 'lodi-adu-builder'], ['Tracy', 37.740, -121.425, 'tracy-adu-builder'], ['Manteca', 37.797, -121.216, 'manteca-adu-builder'], ['Santa Rosa', 38.440, -122.714, 'santa-rosa-adu-builder'],
      ['Napa', 38.297, -122.286, 'napa-adu-builder'], ['Walnut Creek', 37.910, -122.065, 'walnut-creek-adu-builder'], ['Oakland', 37.804, -122.271, 'oakland-adu-builder'],
      ['San Francisco', 37.775, -122.419, 'san-francisco-adu-builder'], ['Pleasanton', 37.662, -121.875, 'pleasanton-adu-builder'], ['San Mateo', 37.563, -122.325, 'san-mateo-adu-builder'],
      ['Fremont', 37.548, -121.989, 'fremont'], ['Palo Alto', 37.442, -122.143, 'palo-alto-adu-builder'], ['San Jose', 37.338, -121.886, 'san-jose-adu-builder'],
      ['Santa Cruz', 36.974, -122.031, 'santa-cruz-adu-builder'], ['Watsonville', 36.910, -121.757, 'watsonville-adu-builder'], ['Gilroy', 37.006, -121.568, 'gilroy-adu-builder'],
      ['Sparks', 39.535, -119.753, '/reno/cities/sparks-adu-builder/'], ['Carson City', 39.164, -119.767, '/reno/cities/carson-city-adu-builder/']
    ];
    // offices (owner, 2026-12-18; tools/cities_list.py writes them on the map element): labelled pins; the cities are plain dots
    var OFFICES = [];
    try { OFFICES = JSON.parse(el.getAttribute('data-offices') || '[]'); } catch (e) { OFFICES = []; }
    var MAJOR = ['Yuba City', 'Sacramento', 'Stockton', 'Santa Rosa', 'San Francisco', 'San Jose', 'Santa Cruz', 'Gilroy', 'Walnut Creek'];
    var AREA = [[39.32, -121.78], [39.30, -121.00], [38.95, -120.72], [38.62, -120.62], [38.20, -121.02], [37.85, -121.08], [37.55, -121.38], [37.12, -121.42],
      [36.90, -121.55], [36.88, -121.90], [36.92, -122.12], [37.25, -122.42], [37.60, -122.52], [37.82, -122.56], [38.08, -122.78], [38.42, -122.98],
      [38.62, -122.80], [38.62, -122.25], [38.82, -122.00], [39.10, -121.92]];
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
    document.head.appendChild(css);
    var start = function () {
      var L = window.L;
      var map = L.map(el, { scrollWheelZoom: false, zoomControl: false, attributionControl: true, tap: true, zoomSnap: 0.25 });
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 16, attribution: 'Tiles &copy; Esri: Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
      }).addTo(map);
      var bounds = L.latLngBounds(AREA); // frames the service area; no outline drawn
      CITIES.forEach(function (c) {
        var major = !OFFICES.length && MAJOR.indexOf(c[0]) !== -1;
        var icon = L.divIcon({ className: 'imk-cov__pin' + (major ? ' is-major' : ''), html: '<span></span>' + (major ? '<b class="' + (c[0] === 'Santa Cruz' ? 'is-left' : '') + '">' + c[0] + '</b>' : ''), iconSize: [12, 12], iconAnchor: [6, 6] });
        var m = L.marker([c[1], c[2]], { icon: icon, keyboard: !!c[3], title: c[0] }).addTo(map);
        if (!major) m.bindTooltip(c[0], { direction: 'top', offset: [0, -6], className: 'imk-cov__tip' });
        if (c[3]) m.on('click', function () { location.href = c[3].charAt(0) === '/' ? c[3] : '/cities/' + c[3] + '/'; });
      });
      OFFICES.forEach(function (o) {
        var esc = function (t) { return String(t).replace(/[&<>"]/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]; }); };
        var left = o.name === 'San Jose' || o.name === 'Pleasanton' || o.name === 'Walnut Creek'; // Walnut Creek's label would run into the Stockton pin
        var m = L.marker([o.lat, o.lng], {
          icon: L.divIcon({ className: 'imk-cov__pin is-major imk-cov__office-pin', html: '<span></span><b' + (left ? ' class="is-left"' : '') + '>' + esc(o.name) + '</b>', iconSize: [16, 16], iconAnchor: [8, 8] }),
          title: o.name + ' office', zIndexOffset: 1000
        }).addTo(map);
        m.bindPopup('<strong>IMKAT ' + esc(o.name) + ' Office</strong><br>' + esc(o.addr) +
          '<br><a href="' + esc(o.url) + '">Office page</a> · <a href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(o.addr) + '" target="_blank" rel="noopener">Directions</a>', { className: 'imk-off-pop' });
        bounds.extend([o.lat, o.lng]);
        // hovering or focusing an office card lights up its pin (cards in .imk-cov__offices, matched by name)
        $all('.imk-cov__office').forEach(function (card) {
          var h = card.querySelector('h3');
          if (!h || h.textContent.trim() !== o.name) return;
          var on = function () { var e = m.getElement(); if (e) e.classList.add('is-hot'); m.setZIndexOffset(2000); };
          var off = function () { var e = m.getElement(); if (e) e.classList.remove('is-hot'); m.setZIndexOffset(1000); };
          card.addEventListener('mouseenter', on); card.addEventListener('mouseleave', off);
          card.addEventListener('focusin', on); card.addEventListener('focusout', off);
        });
      });
      var wide = el.clientWidth > 900;
      map.fitBounds(bounds, { paddingTopLeft: [wide ? Math.min(520, el.clientWidth * .42) : 10, 10], paddingBottomRight: [10, 10] });
    };
    var load = function () {
      if (window.L) return start();
      var sc = document.createElement('script');
      sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
      sc.onload = start;
      document.head.appendChild(sc);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '600px 0px' });
      io.observe(el);
    } else load();
  }

  /* ------------------------------------------------------------------ city page map: the city, its nearby city pages and a soft service radius */
  function initCityMap() {
    var el = document.getElementById('imk-city-map');
    if (!el) return;
    var city, near;
    try { city = JSON.parse(el.getAttribute('data-city')); near = JSON.parse(el.getAttribute('data-near') || '[]'); } catch (e) { return; }
    if (!city || city.lat == null || city.lng == null) return;
    var start = function () {
      var L = window.L;
      var map = L.map(el, { scrollWheelZoom: false, zoomControl: false, attributionControl: true, zoomSnap: 0.25 });
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 16, attribution: 'Tiles &copy; Esri: Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
      }).addTo(map);
      L.circle([city.lat, city.lng], { radius: 6000, stroke: false, fillColor: '#D7B285', fillOpacity: .28 }).addTo(map);
      var pts = [[city.lat, city.lng]];
      near.forEach(function (c) {
        pts.push([c.lat, c.lng]);
        var m = L.marker([c.lat, c.lng], { icon: L.divIcon({ className: 'imk-cov__pin', html: '<span></span>', iconSize: [12, 12], iconAnchor: [6, 6] }), title: c.name }).addTo(map);
        m.bindTooltip(c.name, { direction: 'top', offset: [0, -6], className: 'imk-cov__tip' });
        m.on('click', function () { location.href = c.url; });
      });
      L.marker([city.lat, city.lng], {
        icon: L.divIcon({ className: 'imk-cov__pin is-major imk-city-pin', html: '<span></span><b>' + city.name.replace(/</g, '') + '</b>', iconSize: [16, 16], iconAnchor: [8, 8] }),
        keyboard: false, zIndexOffset: 1000
      }).addTo(map);
      map.fitBounds(L.latLngBounds(pts), { padding: [36, 36], maxZoom: 11 });
    };
    var load = function () {
      if (window.L) return start();
      if (!document.querySelector('link[href*="leaflet.min.css"]')) {
        var css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
        document.head.appendChild(css);
      }
      var sc = document.createElement('script');
      sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
      sc.onload = start;
      document.head.appendChild(sc);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '600px 0px' });
      io.observe(el);
    } else load();
  }

  /* ------------------------------------------------------------------ Our Offices map: one pin per office */
  function initOfficesMap() {
    var el = document.getElementById('imk-offices-map');
    if (!el) return;
    var offices;
    try { offices = JSON.parse(el.getAttribute('data-offices')); } catch (e) { return; }
    var start = function () {
      var L = window.L;
      var map = L.map(el, { scrollWheelZoom: false, zoomControl: false, zoomSnap: 0.25 });
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 16, attribution: 'Tiles &copy; Esri: Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
      }).addTo(map);
      var pts = [];
      offices.forEach(function (o) {
        pts.push([o.lat, o.lng]);
        var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
        var m = L.marker([o.lat, o.lng], {
          icon: L.divIcon({ className: 'imk-cov__pin is-major imk-off-pin', html: '<span></span><b>' + esc(o.name) + '</b>', iconSize: [16, 16], iconAnchor: [8, 8] }),
          title: o.name + ' office'
        }).addTo(map);
        m.bindPopup('<strong>IMKAT ' + esc(o.name) + ' Office</strong><br>' + esc(o.addr) +
          '<br><a href="' + esc(o.url) + '">Office page</a> · <a href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(o.addr) + '" target="_blank" rel="noopener">Directions</a>', { className: 'imk-off-pop' });
      });
      map.fitBounds(L.latLngBounds(pts), { padding: [50, 50] });
    };
    var load = function () {
      if (window.L) return start();
      if (!document.querySelector('link[href*="leaflet.min.css"]')) {
        var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(css);
      }
      var sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'; sc.onload = start; document.head.appendChild(sc);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '600px 0px' });
      io.observe(el);
    } else load();
  }

  // Where a sent form leads (owner, 2027-01-01): events and the finance form to their own page, everything else to the
  // office's thank-you page (/phoenix/thank-you/ …) or /thank-you/. The brochure forms go to /brochure-thank-you/
  // (site-extra.js); the job application stays on its page.
  var THANKS_OFFICES = /^\/(sacramento|walnut-creek|bay-area|san-jose|stockton|phoenix|reno)(\/|$)/;
  function thanksPage(form, name) {
    if (form.closest('#elementor-popup-modal-5650, #elementor-popup-modal-6880') || /brochure/i.test(name)) return '';
    if (/reserve your spot|event/i.test(name) || form.querySelector('[name="form_fields[event_id]"]')) return '/event-thank-you/';
    if (/financ/i.test(name)) return '/finance-thank-you/';
    var office = location.pathname.match(THANKS_OFFICES);
    return office ? '/' + office[1] + '/thank-you/' : '/thank-you/';
  }

  function initForms() {
    // Clickable option cards that drive hidden radio buttons
    document.addEventListener('click', function (e) {
      var card = e.target.closest && e.target.closest('.step_first');
      if (!card) return;
      var form = card.closest('form');
      var value = (card.getAttribute('data-value') || '').trim();
      var group = card.closest('.elementor-field-group');
      var radioGroup = group && group.previousElementSibling;
      var radios = radioGroup ? $all('input[type="radio"]', radioGroup) : [];
      if (!radios.length && form) radios = $all('input[type="radio"]', form);
      radios.forEach(function (r) { if (r.value.trim() === value) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } });
      var holder = card.parentElement;
      if (holder) $all('.step_first', holder).forEach(function (c) { c.classList.toggle('active', c === card); });
    });

    // the site's phone number, written on <main> by components/WpPage.tsx from content/settings/sites.json
    var phone = (document.getElementById('content') || document.body).getAttribute('data-phone') || '(916) 702-7802';
    var say = function (form, ok, text) {
      var div = document.createElement('div');
      div.className = 'elementor-message elementor-message-' + (ok ? 'success' : 'danger');
      div.setAttribute('role', 'alert');
      div.textContent = text;
      form.appendChild(div);
    };
    // Trap for spam robots: a field nobody sees, refused by the server when filled (lib/leadChecks.ts). It has the
    // classes of a form step that is not open yet, so a robot cannot tell it from the real ones.
    var addTrap = function (form) {
      var box = document.createElement('div');
      box.className = 'e-form__step elementor-hidden';
      box.style.display = 'none';
      box.setAttribute('aria-hidden', 'true');
      // the data- attributes tell password managers to leave it alone
      box.innerHTML = '<input type="text" name="form_fields[reference_link]" value="" tabindex="-1" autocomplete="off" data-lpignore="true" data-1p-ignore data-bwignore="true" data-form-type="other">';
      form.appendChild(box);
    };
    $all('form.elementor-form').forEach(function (form) {
      var stepper = buildSteps(form);
      addTrap(form);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        // a form with a file (job application) goes as multipart, so the résumé arrives with it
        var job = !!form.querySelector('input[type="file"]');
        var data = { form: job ? 'Job application' : form.getAttribute('name') || form.id || 'form', page: location.href };
        // the popup a form sits in: the two booklets (5650 ADU models, 6880 interior design) share form names with others
        var pop = form.closest('[id^="elementor-popup-modal-"]');
        if (pop && !job) data.popup = pop.id.replace('elementor-popup-modal-', '').replace(/^\w+:/, '');
        var body = job ? new FormData() : null;
        if (job) { body.append('form', data.form); body.append('page', data.page); }
        // where the visitor came from, the office site and the page (public/wp/js/tracking.js), one JSON field
        var tracking = '';
        try { if (window.imkatTracking) tracking = JSON.stringify(window.imkatTracking()); } catch (err) {}
        if (tracking) { if (job) body.append('tracking', tracking); else data.tracking = tracking; }
        new FormData(form).forEach(function (v, k) {
          var m = k.match(/^form_fields\[(.+?)\]/);
          var key = m ? m[1] : k;
          if (/^(post_id|form_id|referer_title|queried_id|referrer|turnx_vid)$/.test(key)) return;
          if (job) body.append(v instanceof File ? 'resume' : key, v);
          else data[key] = data[key] ? data[key] + ', ' + v : v;
        });
        var btn = form.querySelector('[type="submit"]');
        if (btn) btn.disabled = true;
        $all('.elementor-message', form).forEach(function (m) { m.remove(); });
        var sent = job ? fetch('/api/lead/', { method: 'POST', body: body })
          : fetch('/api/lead/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        sent
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw { status: r.status, error: j.error }; }); })
          .then(function () {
            say(form, true, job ? 'Your application was sent. Thank you.' : 'Your submission was successful.');
            form.reset();
            if (stepper) stepper.reset();
            $all('.step_first.active', form).forEach(function (c) { c.classList.remove('active'); });
            if (!job) {
              if (window.imkatLeadSent) window.imkatLeadSent(data.form);
              else if (window.dataLayer) window.dataLayer.push({ event: 'imkat_lead', form: data.form });
              // then the thank-you page, as on the WordPress site (ad conversions count its visit)
              var next = thanksPage(form, data.form);
              if (next) setTimeout(function () { location.href = next; }, 600);
            }
          })
          .catch(function (x) {
            if (job && x && (x.status === 413 || x.status === 415)) say(form, false, x.error || 'Please attach a PDF or Word file under 3 MB.');
            else say(form, false, job ? 'Your application was not sent. Please call ' + phone + '.' : 'An error occurred. Please call ' + phone + '.');
          })
          .then(function () { if (btn) btn.disabled = false; });
      });
    });
  }

  /* ------------------------------------------------------------------ tabs & accordions */
  function initTabs() {
    // Nested tabs widget
    $all('.e-n-tabs').forEach(function (tabs) {
      var titles = $all(':scope > .e-n-tabs-heading > .e-n-tab-title, :scope .e-n-tabs-heading .e-n-tab-title', tabs);
      var panes = $all(':scope > .e-n-tabs-content > .e-con', tabs);
      titles.forEach(function (t, i) {
        t.addEventListener('click', function (e) {
          e.preventDefault();
          titles.forEach(function (x, j) { x.setAttribute('aria-selected', j === i ? 'true' : 'false'); x.setAttribute('tabindex', j === i ? '0' : '-1'); });
          var id = t.getAttribute('aria-controls');
          panes.forEach(function (p, j) {
            var on = id ? p.id === id : j === i;
            p.classList.toggle('e-active', on);
            if (on) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
          });
        });
      });
    });
    // Classic tabs / accordion / toggle widgets
    $all('.elementor-tabs, .elementor-accordion, .elementor-toggle').forEach(function (w) {
      var isTabs = w.classList.contains('elementor-tabs');
      var isToggle = w.classList.contains('elementor-toggle');
      $all('.elementor-tab-title', w).forEach(function (t) {
        t.addEventListener('click', function (e) {
          e.preventDefault();
          var tab = t.getAttribute('data-tab');
          var content = $all('.elementor-tab-content[data-tab="' + tab + '"]', w)[0];
          var active = t.classList.contains('elementor-active');
          if (isTabs) {
            $all('.elementor-tab-title', w).forEach(function (x) { x.classList.toggle('elementor-active', x.getAttribute('data-tab') === tab); x.setAttribute('aria-selected', x.getAttribute('data-tab') === tab); });
            $all('.elementor-tab-content', w).forEach(function (c) { var on = c.getAttribute('data-tab') === tab; c.classList.toggle('elementor-active', on); c.style.display = on ? 'block' : 'none'; });
            return;
          }
          if (!isToggle) {
            $all('.elementor-tab-title', w).forEach(function (x) { if (x !== t) { x.classList.remove('elementor-active'); x.setAttribute('aria-expanded', 'false'); } });
            $all('.elementor-tab-content', w).forEach(function (c) { if (c !== content) { c.classList.remove('elementor-active'); c.style.display = 'none'; } });
          }
          t.classList.toggle('elementor-active', !active);
          t.setAttribute('aria-expanded', String(!active));
          if (content) { content.classList.toggle('elementor-active', !active); content.style.display = active ? 'none' : 'block'; }
        });
      });
    });
    // Nested accordion: one open at a time when configured
    $all('.e-n-accordion').forEach(function (acc) {
      var settings = {};
      var w = acc.closest('.elementor-widget-n-accordion');
      try { settings = JSON.parse((w && w.getAttribute('data-settings')) || '{}'); } catch (e) {}
      if (settings.max_items_expended !== 'one') return;
      var items = $all(':scope > details', acc);
      items.forEach(function (d) {
        d.addEventListener('toggle', function () {
          if (d.open) items.forEach(function (o) { if (o !== d) o.open = false; });
        });
      });
    });
  }

  /* ------------------------------------------------------------------ counters */
  function initCounters() {
    var els = $all('.elementor-counter-number[data-to-value]');
    if (!els.length) return;
    var run = function (el) {
      var to = parseFloat(el.getAttribute('data-to-value')) || 0;
      var from = parseFloat(el.getAttribute('data-from-value')) || 0;
      var delim = el.getAttribute('data-delimiter') || '';
      var dur = parseInt(el.getAttribute('data-duration') || '1500', 10);
      var start = null;
      var fmt = function (n) { var s = String(Math.round(n)); return delim ? s.replace(/\B(?=(\d{3})+(?!\d))/g, delim) : s; };
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        el.textContent = fmt(from + (to - from) * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.textContent = el.getAttribute('data-to-value'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.3 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------ nav menu toggle */
  function initNavToggle() {
    $all('.elementor-menu-toggle').forEach(function (t) {
      t.addEventListener('click', function () {
        var on = !t.classList.contains('elementor-active');
        t.classList.toggle('elementor-active', on);
        t.setAttribute('aria-expanded', String(on));
        var dd = t.parentElement && t.parentElement.querySelector('.elementor-nav-menu--dropdown');
        if (dd) dd.setAttribute('aria-hidden', String(!on));
      });
    });
  }

  /* ------------------------------------------------------------------ "six ways" section animation */
  function initSixWays() {
    var sec = document.querySelector('.imkat-six-ways');
    if (!sec) return;
    sec.classList.add('imkat-sw-ready');
    var go = function () {
      sec.classList.add('imkat-sw-in');
      var anim = function (sel, fmt) {
        var el = sec.querySelector(sel);
        if (!el) return;
        var start = null;
        var step = function (ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1150, 1);
          el.textContent = fmt(1 - Math.pow(1 - p, 4));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      anim('.elementor-element-5c74908f .elementor-heading-title', function (e) { return '$' + Math.round(2500 * e).toLocaleString('en-US'); });
      anim('.elementor-element-232fd224 .elementor-heading-title', function (e) { return '+' + Math.round(25 * e) + '–' + Math.round(35 * e) + '%'; });
      anim('.elementor-element-5f1d27ca .elementor-heading-title', function (e) { return Math.round(1200 * e).toLocaleString('en-US'); });
    };
    if (!('IntersectionObserver' in window)) return go();
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { go(); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(sec);
  }

  /* ------------------------------------------------------------------ cost calculator */
  /* ------------------------------------------------------------------ jQuery parts (model grids + sliders) */
  function whenJQ(fn, tries) {
    tries = tries || 0;
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.slick) return fn(window.jQuery);
    if (tries > 100) return;
    setTimeout(function () { whenJQ(fn, tries + 1); }, 100);
  }

  // asset base of the site this page belongs to ("/wp" or "/wp/reno")
  function wpBase() {
    var m = document.getElementById('content');
    return (m && m.getAttribute('data-wp-base')) || '/wp';
  }

  function unlazy(html) {
    return String(html)
      .replace(/<img\b([^>]*?)\ssrc="data:[^"]*"([^>]*?)data-lazy-src=/g, '<img$1$2src=')
      .replace(/data-lazy-src=/g, 'src=').replace(/data-lazy-srcset=/g, 'srcset=').replace(/data-lazy-sizes=/g, 'sizes=')
      .replace(/https:\/\/imkatconstruction\.com(\/[^"'\s?#]*)/g, function (m, p) {
        var clean = p;
        try { clean = decodeURIComponent(p); } catch (e) {}
        if (clean.slice(-1) !== '/') clean += '/';
        return (window.IMKAT_PATHS || []).indexOf(clean) > -1 ? p : m;
      });
  }

  function jqParts($) {
    var MOBILE = 880;
    var AJAX = null;
    var loadAjaxMap = function () {
      if (!AJAX) AJAX = fetch(wpBase() + '/ajax.json').then(function (r) { return r.json(); }).catch(function () { return {}; });
      return AJAX;
    };
    // Answer the theme's WordPress AJAX calls from pre-captured responses
    window.modelsAjax = { ajax_url: '/wp-ajax/', nonce: '' };
    $.ajaxTransport('+*', function (opts) {
      if (!opts.url || (opts.url.indexOf('/wp-ajax/') === -1 && opts.url.indexOf('admin-ajax.php') === -1)) return;
      return {
        send: function (headers, done) {
          var p = {};
          String(opts.data || '').split('&').forEach(function (kv) { var a = kv.split('='); if (a[0]) p[decodeURIComponent(a[0])] = decodeURIComponent((a[1] || '').replace(/\+/g, ' ')); });
          // projects page: initProjectsPage loads more from cards.json; the theme's own call gets "nothing more"
          if (p.action === 'load_more_projects') { done(200, 'success', { text: '{"success":false}' }, 'Content-Type: application/json'); return; }
          var key = [p.action, p.bedroom || '', p.bathroom || '', p.sqft || '', p.category || '', p.count || ''].join('|');
          loadAjaxMap().then(function (map) {
            var body = map[key];
            if (body == null) {
              // fall back: same action ignoring count
              var pref = key.slice(0, key.lastIndexOf('|') + 1);
              Object.keys(map).some(function (k) { if (k.indexOf(pref) === 0) { body = map[k]; return true; } return false; });
            }
            done(200, 'success', { text: unlazy(body || '<p>No models found</p>') });
          });
        },
        abort: function () {}
      };
    });
    var slickBase = { slidesToShow: 1, slidesToScroll: 1, dots: true, arrows: false, infinite: false, adaptiveHeight: true, autoplay: true, autoplaySpeed: 3000, pauseOnHover: true, pauseOnFocus: true };
    // Model and project cards on phones: a native swipe row (owner, 2027-01-01). Slick measured the cards before the page
    // had its width (cards sat off-centre) and its 3 s autoplay with adaptiveHeight made the page jump on every slide.
    // The row scrolls by itself with CSS scroll-snap: centred cards with a peek either side, dots, and a gentle move to
    // the next card every 5 s that stops for 8 s after a touch. Other sliders (blog) keep slick.
    var swipeRow = function (el) {
      if (el.__imkSwipe) { el.__imkSwipe.refresh(); return; }
      var dots = document.createElement('div');
      dots.className = 'imk-swipe-dots';
      el.parentNode.insertBefore(dots, el.nextSibling);
      var idleUntil = 0, seen = false;
      var cards = function () { return Array.prototype.filter.call(el.children, function (c) { return c.offsetWidth > 0; }); };
      var index = function () {
        var list = cards(), mid = el.scrollLeft + el.clientWidth / 2, best = 0, gap = Infinity;
        list.forEach(function (c, i) { var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < gap) { gap = d; best = i; } });
        return best;
      };
      var go = function (i) { var c = cards()[i]; if (c) el.scrollTo({ left: c.offsetLeft - (el.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' }); };
      var paint = function () { var i = index(); Array.prototype.forEach.call(dots.children, function (d, n) { d.classList.toggle('is-on', n === i); }); };
      var refresh = function () {
        var n = cards().length;
        dots.innerHTML = '';
        for (var i = 0; i < n; i++) {
          var b = document.createElement('button');
          b.type = 'button'; b.setAttribute('aria-label', 'Show card ' + (i + 1));
          (function (k) { b.addEventListener('click', function () { idleUntil = Date.now() + 8000; go(k); }); })(i);
          dots.appendChild(b);
        }
        dots.hidden = n < 2;
        if (el.nextSibling !== dots) el.parentNode.insertBefore(dots, el.nextSibling);
        el.scrollLeft = 0;
        paint();
      };
      var hold = function () { idleUntil = Date.now() + 8000; };
      el.addEventListener('touchstart', hold, { passive: true });
      el.addEventListener('pointerdown', hold, { passive: true });
      var raf = 0;
      el.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; paint(); }); }, { passive: true });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }, { threshold: 0.5 }).observe(el);
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduce) setInterval(function () {
        if (!seen || document.hidden || Date.now() < idleUntil || !el.classList.contains('imk-swipe')) return;
        var n = cards().length, i = index();
        if (n > 1) go(i + 1 >= n ? 0 : i + 1);
      }, 5000);
      el.__imkSwipe = { refresh: refresh };
      refresh();
    };
    window.imkSwipeRow = swipeRow;
    // "Types of ADUs We Build For You" on phones: the three cards swipe (owner, 2027-01-01)
    if ($(window).width() <= 767) Array.prototype.forEach.call(document.querySelectorAll('[data-id="77583d7"]'), function (box) {
      if (box.querySelector('.imk-types')) return;
      var items = Array.prototype.filter.call(box.children, function (c) { return c.querySelector('.elementor-widget-icon-box'); });
      if (items.length < 2) return;
      var row = document.createElement('div');
      row.className = 'imk-types imk-swipe';
      items[0].parentNode.insertBefore(row, items[0]);
      items.forEach(function (c) { row.appendChild(c); });
      swipeRow(row);
    });
    var mobileSlick = function ($el, opts) {
      if (!$el.length) return;
      var phone = $(window).width() <= MOBILE;
      $el.each(function () {
        var el = this, $one = $(el);
        // model cards on phones: a 2-column grid like the projects (owner, 2027-01-01)
        if ($one.is('.models-grid')) {
          if ($one.hasClass('slick-initialized')) $one.slick('unslick');
          $one.removeClass('imk-swipe').toggleClass('imk-grid2', phone);
          return;
        }
        if ($one.is('.projects-wrapper')) {
          if ($one.hasClass('slick-initialized')) $one.slick('unslick');
          // the same section has the 2-column project grid for phones: only that one shows (owner, 2027-01-01)
          var sec = el.closest('.e-con.e-parent, section') || el.parentElement;
          if (sec && sec.querySelector('.projects-mobile-grid-container')) {
            $one.removeClass('imk-swipe').toggleClass('imk-phone-off', phone);
            var d0 = el.nextElementSibling && el.nextElementSibling.classList.contains('imk-swipe-dots') ? el.nextElementSibling : null;
            if (d0) d0.style.display = 'none';
            return;
          }
          $one.toggleClass('imk-swipe', phone);
          if (el.__imkSwipe || phone) {
            var dots = el.nextElementSibling && el.nextElementSibling.classList.contains('imk-swipe-dots') ? el.nextElementSibling : null;
            if (phone && $one.children().length) swipeRow(el);
            if (dots) dots.style.display = phone ? '' : 'none';
          }
          return;
        }
        if (phone) { if (!$one.hasClass('slick-initialized') && $one.children().length) $one.slick($.extend({}, slickBase, opts || {})); }
        else if ($one.hasClass('slick-initialized')) $one.slick('unslick');
      });
    };
    var post = function (data) { return $.ajax({ url: window.modelsAjax.ajax_url, type: 'POST', dataType: 'html', data: data }); };

    // Home / landing "models-wrapper" grids with bedroom tabs
    $('.models-wrapper').not('[data-city-id]').each(function () {
      var $w = $(this), $grid = $w.find('.models-grid').first(), $tabs = $w.find('#models-tabs li');
      if (!$grid.length) return;
      var count = $w.attr('data-count') || '12';
      // home pages (main and offices): "All" shows the owner's picks, in this order (owner, 2027-01-01)
      var home = /^\/((sacramento|walnut-creek|bay-area|san-jose|stockton|reno|phoenix)\/)?$/.test(location.pathname);
      var FEATURED = ['/models/model-a1/', '/models/model-a3/', '/models/model-b1/', '/models/model-b2/', '/models/model-c1/', '/models/y-1-model/'];
      var featured = function () {
        return fetch(wpBase() + '/cards.json').then(function (r) { return r.json(); }).then(function (d) {
          var by = {};
          (d.models || []).forEach(function (m) { by[m.href] = m.html; });
          var html = FEATURED.map(function (h) { return by[h] || ''; }).join('');
          if (!html) throw new Error('no cards');
          return html;
        });
      };
      var show = function (html) {
        var office = (location.pathname.match(/^\/([a-z-]+)\/$/) || [])[1];
        // office home pages link to their own copies of the model pages when they have them
        if (office && window.IMKAT_PATHS) html = html.replace(/href="\/models\/([^"]+)"/g, function (all, slug) { var own = '/' + office + '/models/' + slug; return window.IMKAT_PATHS.indexOf(own) > -1 ? 'href="' + own + '"' : all; });
        $grid.html(html); setTimeout(function () { mobileSlick($grid); }, 0);
      };
      var load = function (bed) {
        if ($grid.hasClass('slick-initialized')) $grid.slick('unslick');
        var ajax = function () { post({ action: 'load_models', bedroom: bed || '', count: count }).done(show); };
        if (home && !bed) featured().then(show, ajax); else ajax();
      };
      if (home) load($tabs.filter('.active').data('bedroom') || '');
      else if ($grid.children('.model-card').length) mobileSlick($grid); else load($tabs.filter('.active').data('bedroom') || '');
      $tabs.on('click', function (e) { e.preventDefault(); $tabs.removeClass('active'); $(this).addClass('active'); load($(this).data('bedroom')); });
      $(window).on('resize orientationchange', function () { mobileSlick($grid); });
    });

    // "Our models" page grid with bedroom tabs + bathroom select
    if ($('#our-models-grid').length) {
      var $og = $('#our-models-grid');
      var loadOur = function (bed) {
        if ($og.hasClass('slick-initialized')) $og.slick('unslick');
        post({ action: 'load_our_models', bedroom: bed || '', bathroom: $('#bathroom-select').val() || '' }).done(function (html) { $og.html(html); setTimeout(function () { mobileSlick($og, { autoplaySpeed: 5000 }); }, 250); });
      };
      loadOur($('#our-models-tabs li.active').data('bedroom') || '');
      $(document).on('click', '#our-models-tabs li', function () { $('#our-models-tabs li').removeClass('active'); $(this).addClass('active'); loadOur($(this).data('bedroom') || ''); });
      $(document).on('change', '#bathroom-select', function () { loadOur($('#our-models-tabs li.active').data('bedroom') || ''); });
      $(window).on('resize orientationchange', function () { mobileSlick($og, { autoplaySpeed: 5000 }); });
    }

    // Models filtered by area + bath
    if ($('#models-area-bath-grid').length) {
      var loadAB = function () { post({ action: 'load_models_by_area_bath', bathroom: $('#models-bathroom-select').val() || '', sqft: $('#models-sqft-select').val() || '' }).done(function (html) { $('#models-area-bath-grid').html(html); }); };
      $('#models-bathroom-select, #models-sqft-select').on('change', loadAB);
      loadAB();
    }
    // 1/2/3-bedroom category pages
    if ($('#models-area-bath-grid-category').length) {
      var $cg = $('#models-area-bath-grid-category');
      var loadCat = function () {
        post({ action: 'load_models_by_area_bath_category', bathroom: $('#models-bathroom-select-category').val() || '', sqft: $('#models-sqft-select-category').val() || '', category: $('#models-area-bath-wrapper-category').data('category') || '' })
          .done(function (html) { if ($cg.hasClass('slick-initialized')) $cg.slick('unslick'); $cg.empty().html(html); setTimeout(function () { mobileSlick($cg); }, 60); });
      };
      $('#models-bathroom-select-category, #models-sqft-select-category').on('change', loadCat);
      $(window).on('resize orientationchange', function () { mobileSlick($cg); });
      loadCat();
    }

    // Mobile sliders for projects + latest posts
    var arrows = function (dir) {
      var d = dir === 'prev' ? 'M14.0391 4.52018L1.06283 4.52015M4.87235 8.68685L0.705715 4.52015L4.87238 0.353516' : 'M0 4.52018L12.9762 4.52015M9.16671 8.68685L13.3333 4.52015L9.16668 0.353516';
      return '<button type="button" class="slick-' + dir + ' custom-arrow"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="10" viewBox="0 0 15 10" fill="none"><path d="' + d + '" stroke="#0F0F0F"/></svg></button>';
    };
    var mobileSliders = function () {
      mobileSlick($('.projects-wrapper').not('.projects-listing-wrapper'));
      mobileSlick($('.latest-posts-except-current, .blog_slider'), { arrows: true, infinite: true, autoplaySpeed: 5000, prevArrow: arrows('prev'), nextArrow: arrows('next') });
    };
    mobileSliders();
    $(window).on('resize', mobileSliders);

    // Style slider (Classic / Spanish / Modern / Farmhouse)
    var $style = $('.slick-style-slider');
    if ($style.length) {
      var $tabs = $('.style-tab'), $label = $('.active-style-name');
      $style.slick({ slidesToShow: 1, slidesToScroll: 1, arrows: false, dots: false, speed: 500, adaptiveHeight: true, autoplay: true, autoplaySpeed: 5000, centerMode: true, centerPadding: '170px',
        responsive: [{ breakpoint: 1200, settings: { centerPadding: '100px' } }, { breakpoint: 992, settings: { centerPadding: '60px' } }, { breakpoint: 768, settings: { centerMode: false, centerPadding: '0px' } }] });
      $tabs.on('click', function () { $style.slick('slickGoTo', $(this).data('slide')); $label.text($(this).text().trim()); $tabs.removeClass('active'); $(this).addClass('active'); });
      $style.on('afterChange', function (e, s, cur) { var $t = $tabs.filter('[data-slide="' + cur + '"]'); $tabs.removeClass('active'); $t.addClass('active'); $label.text($t.text().trim()); });
    }

    // Floor plan slider
    var $fp = $('.models-floorplan-slider');
    if ($fp.length) {
      var arrow20 = function (dir) {
        var d = dir === 'prev' ? 'M16.6667 9.99967L3.69043 9.99964M7.49994 14.1663L3.33331 9.99964L7.49998 5.83301' : 'M3.33331 9.99967L16.3095 9.99964M12.5 14.1663L16.6667 9.99964L12.5 5.83301';
        return '<button type="button" class="slick-' + dir + ' custom-slick-arrow" aria-label="' + (dir === 'prev' ? 'Previous' : 'Next') + '"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="' + d + '" stroke="#0F0F0F"/></svg></button>';
      };
      var align = function () {
        $fp.find('.slick-slide').removeClass('align-left align-right');
        if (window.innerWidth <= 767) return;
        var $c = $fp.find('.slick-current');
        $c.prev('.slick-slide').addClass('align-right');
        $c.next('.slick-slide').addClass('align-left');
      };
      $fp.on('init afterChange', align);
      $fp.slick({ slidesToShow: 1, slidesToScroll: 1, arrows: true, dots: false, centerMode: true, infinite: true, centerPadding: '250px', speed: 1000, prevArrow: arrow20('prev'), nextArrow: arrow20('next'),
        responsive: [{ breakpoint: 1024, settings: { centerPadding: '150px' } }, { breakpoint: 991, settings: { centerPadding: '100px' } }, { breakpoint: 767, settings: { centerMode: false, centerPadding: '0px' } }] });
      $(window).on('resize', align);
    }

    // Project galleries
    $('.project-gallery').each(function () {
      var $g = $(this), $main = $g.find('.project-slider-main'), $th = $g.find('.project-slider-thumbs');
      if ($main.length && $th.length) {
        var pgArrow = function (dir) {
          var d = dir === 'prev' ? 'M16.6641 9.99992L3.68783 9.99989M7.49735 14.1666L3.33072 9.99989L7.49738 5.83325' : 'M3.33594 9.99992L16.3122 9.99989M12.5027 14.1666L16.6693 9.99989L12.5026 5.83325';
          return '<button type="button" class="slick-' + dir + ' custom-slick-arrow" aria-label="' + (dir === 'prev' ? 'Previous' : 'Next') + '"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="' + d + '" stroke="#0F0F0F"/></svg></button>';
        };
        $main.find('img').attr('loading', 'eager');
        $main.slick({ slidesToShow: 1, slidesToScroll: 1, arrows: true, fade: true, adaptiveHeight: true, asNavFor: $th, prevArrow: pgArrow('prev'), nextArrow: pgArrow('next') });
        $th.slick({ slidesToShow: 4, slidesToScroll: 1, asNavFor: $main, dots: true, focusOnSelect: true, arrows: false, infinite: true });
      }
    });
    $('.project-gallery.slick-slider').not('.slick-initialized').slick({ slidesToShow: 1, slidesToScroll: 1, arrows: false, dots: false, infinite: true, autoplay: true, autoplaySpeed: 4000, adaptiveHeight: true, centerMode: true, centerPadding: '148px',
      responsive: [{ breakpoint: 1025, settings: { centerPadding: '100px' } }, { breakpoint: 768, settings: { centerPadding: '12px' } }] });
  }

  /* ------------------------------------------------------------------ swiper carousels (Elementor carousel widgets) */
  function initSwipers() {
    var els = $all('.elementor-widget-n-carousel .swiper, .elementor-widget-image-carousel .swiper, .elementor-widget-testimonial-carousel .swiper, .elementor-widget-loop-carousel .swiper');
    if (!els.length) return;
    var go = function () {
      els.forEach(function (el) {
        if (el.swiper) return;
        var w = el.closest('[data-settings]');
        var s = {};
        try { s = JSON.parse((w && w.getAttribute('data-settings')) || '{}'); } catch (e) {}
        var n = function (v, d) { var x = parseFloat(v); return isNaN(x) ? d : x; };
        var gap = s.image_spacing_custom && s.image_spacing_custom.size != null ? s.image_spacing_custom.size : 20;
        new window.Swiper(el, {
          slidesPerView: n(s.slides_to_show_mobile, 1), spaceBetween: n(gap, 20), loop: s.infinite === 'yes',
          speed: n(s.speed, 500), autoplay: s.autoplay === 'yes' ? { delay: n(s.autoplay_speed, 5000), pauseOnMouseEnter: s.pause_on_hover === 'yes' } : false,
          pagination: { el: w.querySelector('.swiper-pagination'), clickable: true },
          navigation: { nextEl: w.querySelector('.elementor-swiper-button-next'), prevEl: w.querySelector('.elementor-swiper-button-prev') },
          breakpoints: { 768: { slidesPerView: n(s.slides_to_show_tablet, n(s.slides_to_show, 2)) }, 1025: { slidesPerView: n(s.slides_to_show, 3) } }
        });
      });
    };
    if (window.Swiper) return go();
    var sc = document.createElement('script');
    sc.src = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js';
    sc.onload = go;
    document.head.appendChild(sc);
  }

  /* ------------------------------------------------------------------ inline widget scripts */
  // Scripts that lived inside Elementor HTML widgets are shipped inert and run here, in order,
  // with DOMContentLoaded / load listeners fired immediately (the page is already loaded).
  function runInlineScripts() {
    var docAdd = document.addEventListener, winAdd = window.addEventListener;
    document.addEventListener = function (type, fn, opts) {
      if (type === 'DOMContentLoaded') { try { fn.call(document, new Event('DOMContentLoaded')); } catch (e) { console.error(e); } return; }
      return docAdd.call(document, type, fn, opts);
    };
    window.addEventListener = function (type, fn, opts) {
      if (type === 'load' && document.readyState === 'complete') { try { fn.call(window, new Event('load')); } catch (e) { console.error(e); } return; }
      return winAdd.call(window, type, fn, opts);
    };
    try {
      $all('script[type="text/imkat-inline"]').forEach(function (old) {
        var s = document.createElement('script');
        s.text = old.textContent;
        old.parentNode.replaceChild(s, old);
      });
    } finally {
      document.addEventListener = docAdd;
      window.addEventListener = winAdd;
    }
  }

  /* ------------------------------------------------------------------ blog filter */
  function initBlogFilter() {
    var buttons = $all('#post-filters button');
    var results = document.getElementById('post-results');
    if (!buttons.length || !results) return;
    var overlay = document.getElementById('post-overlay-loader');
    var data = null;
    // an office blog (lib/officeBlog.js): its cards are in the page, so the buttons only show and hide them
    if (results.hasAttribute('data-static')) {
      buttons.forEach(function (b) {
        b.addEventListener('click', function () {
          buttons.forEach(function (x) { x.classList.remove('active'); });
          b.classList.add('active');
          var term = b.getAttribute('data-term');
          $all('#post-results article').forEach(function (a) { a.style.display = (' ' + (a.getAttribute('data-terms') || '') + ' ').indexOf(' ' + term + ' ') >= 0 ? '' : 'none'; });
        });
      });
      (document.querySelector('#post-filters button[data-term="all"]') || buttons[0]).classList.add('active');
      return;
    }
    var load = function (term) {
      if (overlay) overlay.style.display = 'flex';
      (data || (data = fetch(wpBase() + '/blog.json').then(function (r) { return r.json(); })))
        .then(function (map) { results.innerHTML = unlazy(map[term] || map.all || ''); })
        .catch(function () {})
        .then(function () { if (overlay) overlay.style.display = 'none'; });
    };
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        load(b.getAttribute('data-term'));
      });
    });
    var first = document.querySelector('#post-filters button[data-term="all"]') || buttons[0];
    first.classList.add('active');
    load(first.getAttribute('data-term'));
  }

  /* ------------------------------------------------------------------ Elementor gallery + lightbox */
  function initGalleries() {
    $all('.elementor-widget-gallery').forEach(function (w) {
      var s = {};
      try { s = JSON.parse(w.getAttribute('data-settings') || '{}'); } catch (e) {}
      var g = w.querySelector('.elementor-gallery__container');
      if (!g) return;
      g.classList.add('e-gallery-container', 'e-gallery-grid', 'e-gallery--ltr');
      var ratio = String(s.aspect_ratio || '3:2').split(':');
      var pct = (parseFloat(ratio[1]) / parseFloat(ratio[0]) * 100) || 66.6667;
      var size = function (v, d) { return v && v.size !== '' && v.size != null ? v.size : d; };
      var apply = function () {
        var wdt = window.innerWidth;
        var cols = wdt <= 767 ? (s.columns_mobile || 1) : wdt <= 1024 ? (s.columns_tablet || 2) : (s.columns || 4);
        var gap = wdt <= 767 ? size(s.gap_mobile, size(s.gap, 10)) : wdt <= 1024 ? size(s.gap_tablet, size(s.gap, 10)) : size(s.gap, 10);
        g.style.setProperty('--columns', cols);
        g.style.setProperty('--hgap', gap + 'px');
        g.style.setProperty('--vgap', gap + 'px');
        g.style.setProperty('--aspect-ratio', pct + '%');
        g.style.setProperty('--animation-duration', '350ms');
      };
      apply();
      window.addEventListener('resize', apply);
      $all('.e-gallery-image[data-thumbnail]', g).forEach(function (img) {
        img.style.backgroundImage = 'url("' + img.getAttribute('data-thumbnail') + '")';
      });
    });

    // Lightbox for gallery items and any link marked to open in Elementor's lightbox
    var items = [], idx = 0, box = null;
    var show = function () {
      if (!box) {
        box = document.createElement('div');
        box.className = 'imk-lightbox';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.innerHTML = '<img alt=""><button type="button" class="imk-lb-close" aria-label="Close">×</button><button type="button" class="imk-lb-prev" aria-label="Previous">‹</button><button type="button" class="imk-lb-next" aria-label="Next">›</button><span class="imk-lb-count"></span>';
        box.addEventListener('click', function (e) {
          if (e.target.closest('.imk-lb-next')) { idx = (idx + 1) % items.length; show(); }
          else if (e.target.closest('.imk-lb-prev')) { idx = (idx - 1 + items.length) % items.length; show(); }
          else if (e.target === box || e.target.closest('.imk-lb-close')) close();
        });
        document.addEventListener('keydown', function (e) {
          if (!box || !box.parentNode) return;
          if (e.key === 'Escape') close();
          if (e.key === 'ArrowRight') { idx = (idx + 1) % items.length; show(); }
          if (e.key === 'ArrowLeft') { idx = (idx - 1 + items.length) % items.length; show(); }
        });
      }
      box.querySelector('img').src = items[idx];
      box.querySelector('.imk-lb-count').textContent = (idx + 1) + ' / ' + items.length;
      $all('.imk-lb-prev, .imk-lb-next', box).forEach(function (b) { b.style.display = items.length > 1 ? '' : 'none'; });
      if (!box.parentNode) { document.body.appendChild(box); document.documentElement.classList.add('imkat-popup-open'); }
    };
    var close = function () { if (box && box.parentNode) { box.parentNode.removeChild(box); document.documentElement.classList.remove('imkat-popup-open'); } };
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-elementor-open-lightbox="yes"], a[data-elementor-lightbox-slideshow]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (!/\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(href)) return;
      e.preventDefault();
      var group = a.getAttribute('data-elementor-lightbox-slideshow');
      var links = group ? $all('a[data-elementor-lightbox-slideshow="' + group + '"]') : [a];
      items = links.map(function (l) { return l.getAttribute('href'); });
      idx = Math.max(0, links.indexOf(a));
      show();
    });
  }

  /* ------------------------------------------------------------------ video widget (YouTube / Vimeo / hosted) */
  function initVideos() {
    var ytId = function (u) { var m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; };
    var vimeoId = function (u) { var m = String(u || '').match(/vimeo\.com\/(?:video\/)?(\d+)/); return m ? m[1] : null; };
    $all('.elementor-widget-video').forEach(function (w) {
      var s = {};
      try { s = JSON.parse(w.getAttribute('data-settings') || '{}'); } catch (e) {}
      var holder = w.querySelector('.elementor-video');
      if (!holder) return;
      var build = function (autoplay) {
        if (holder.firstChild) return;
        var src = null;
        if (s.video_type === 'vimeo' && vimeoId(s.vimeo_url)) src = 'https://player.vimeo.com/video/' + vimeoId(s.vimeo_url) + '?autoplay=' + (autoplay ? 1 : 0);
        else if (ytId(s.youtube_url)) src = 'https://www.youtube-nocookie.com/embed/' + ytId(s.youtube_url) + '?rel=0&controls=' + (s.controls === 'yes' ? 1 : 0) + (autoplay ? '&autoplay=1' : '') + (s.mute === 'yes' ? '&mute=1' : '') + (s.loop === 'yes' ? '&loop=1&playlist=' + ytId(s.youtube_url) : '');
        if (src) {
          var f = document.createElement('iframe');
          f.className = 'elementor-video';
          f.src = src;
          f.title = 'Video';
          f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
          f.setAttribute('allowfullscreen', '');
          f.setAttribute('frameborder', '0');
          f.style.cssText = 'width:100%;height:100%;border:0';
          holder.replaceWith(f);
          holder = f;
        } else if (s.video_type === 'hosted' && s.hosted_url && s.hosted_url.url) {
          var v = document.createElement('video');
          v.className = 'elementor-video';
          v.src = s.hosted_url.url;
          v.controls = s.controls === 'yes';
          v.playsInline = true;
          if (autoplay) v.autoplay = true;
          holder.replaceWith(v);
          holder = v;
        }
      };
      var overlay = w.querySelector('.elementor-custom-embed-image-overlay');
      if (overlay) {
        var play = function () { build(true); overlay.remove(); };
        overlay.addEventListener('click', play);
        overlay.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } });
      } else {
        build(s.autoplay === 'yes');
      }
    });
  }

  /* ------------------------------------------------------------------ review wall loop */
  function initReviewLoops() {
    if (window.innerWidth <= 767) return; // phones swipe the plain list (initRevMobile)
    $all('.imk-rev__track[data-loop]').forEach(function (track) {
      Array.prototype.slice.call(track.children).forEach(function (card) {
        var c = card.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        $all('a', c).forEach(function (a) { a.setAttribute('tabindex', '-1'); });
        track.appendChild(c);
      });
    });
  }

  // Home "Open houses" ticket: show the next upcoming event from the events page
  function initNextEvent() {
    $all('[data-imk-next-event]').forEach(function (t) {
      fetch(t.getAttribute('data-imk-next-event')).then(function (r) { return r.text(); }).then(function (html) {
        var d = new DOMParser().parseFromString(html, 'text/html');
        var c = d.querySelector('.events-grid .event-card');
        if (!c) return;
        var q = function (s) { var e = c.querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
        var a = c.querySelector('.event-title a');
        t.querySelector('.imk-oh__ticket-title').textContent = q('.event-title');
        t.querySelector('.imk-oh__ticket-meta').textContent = [q('.event-date p'), q('.event-time p'), q('.event-location p')].filter(Boolean).join(' · ');
        if (a) t.setAttribute('href', a.getAttribute('href'));
      }).catch(function () {});
    });
  }

  // Compact cost calculator (lib/calculator/compact.ts; owner, 2026-12-18), same prices as lib/calculator/pricing.ts
  function initImkCalc() {
    var BASE = { 328: 101305, 462: 115055, 500: 119100, 588: 128115, 692: 135820, 704: 137642, 736: 140925, 738: 153390, 748: 159560, 1035: 193980, 1183: 203750 };
    var KEYS = Object.keys(BASE).map(Number);
    var k = function (n) { return n >= 1000000 ? '$' + (n / 1000000).toFixed(2) + 'M' : '$' + Math.round(n / 1000) + 'K'; };
    $all('[data-imk-calc]').forEach(function (root) {
      if (root.__imkCalc) return; root.__imkCalc = true;
      var size = parseInt(root.getAttribute('data-imk-start'), 10) || 600;
      var county = root.querySelector('[data-county]');
      var render = function () {
        var best = KEYS[0];
        KEYS.forEach(function (x) { if (Math.abs(size - x) < Math.abs(size - best)) best = x; });
        var markup = county ? parseFloat(county.value) || 0 : 0;
        var total = Math.round(BASE[best] * 1.4 * (1 + markup / 100));
        root.querySelector('[data-low]').textContent = k(total * 0.92);
        root.querySelector('[data-high]').textContent = k(total * 1.08);
        root.querySelector('[data-monthly]').textContent = '$' + Math.round(total * 0.007).toLocaleString();
        root.querySelector('[data-size-out]').textContent = size.toLocaleString() + ' sq ft';
        $all('.imk-calc__size', root).forEach(function (b) { b.setAttribute('aria-checked', String(+b.getAttribute('data-size') === size)); });
      };
      root.addEventListener('click', function (e) {
        var b = e.target.closest('.imk-calc__size, [data-step]');
        if (!b) return;
        if (b.hasAttribute('data-step')) size = Math.max(300, Math.min(1200, size + parseInt(b.getAttribute('data-step'), 10)));
        else size = parseInt(b.getAttribute('data-size'), 10);
        render();
      });
      if (county) county.addEventListener('change', render);
      render();
    });
  }

  // the cost calculator runs in components/calculator/CalculatorRuntime.tsx

  /* ------------------------------------------------------------------ boot */
  ready(function () {
    var page = document.querySelector('[data-body-class]');
    if (page) page.getAttribute('data-body-class').split(/\s+/).forEach(function (c) { if (c) document.body.classList.add(c); });
    try { initHeader(); } catch (e) { console.error(e); }
    try { initPopups(); } catch (e) { console.error(e); }
    try { initForms(); } catch (e) { console.error(e); }
    try { initEventBar(); } catch (e) { console.error(e); }
    try { initInstagramFeed(); } catch (e) { console.error(e); }
    try { initAreas(); } catch (e) { console.error(e); }
    try { initSvcVideo(); } catch (e) { console.error(e); }
    try { initProjectsPage(); } catch (e) { console.error(e); }
    try { initCoverageMap(); } catch (e) { console.error(e); }
    try { initCityMap(); } catch (e) { console.error(e); }
    try { initOfficesMap(); } catch (e) { console.error(e); }
    try { initRevMobile(); } catch (e) { console.error(e); }
    try { initLayoutGuards(); } catch (e) { console.error(e); }
    try { initButtons(); } catch (e) { console.error(e); }
    // owner 2027-01-01: menu icon has no circle, so on headers with the white logo (over a photo) it turns white too
    (function () {
      var run = function () {
        var logo = Array.prototype.find.call(document.querySelectorAll('.wp-header svg'), function (x) { var r = x.getBoundingClientRect(); return r.width > 60 && r.top < 80 && r.bottom > 0; });
        if (!logo) return;
        var light = 0, all = 0;
        Array.prototype.forEach.call(logo.querySelectorAll('path'), function (p) { var m = (getComputedStyle(p).fill || '').match(/\d+/g); if (!m) return; all++; if (+m[0] + +m[1] + +m[2] > 690) light++; });
        document.documentElement.classList.toggle('imk-hdr-light', all > 0 && light / all > 0.5);
      };
      run();
      var q = false;
      window.addEventListener('scroll', function () { if (q) return; q = true; requestAnimationFrame(function () { q = false; run(); }); }, { passive: true });
    })();
    setTimeout(function () { try { initButtons(); } catch (e) { console.error(e); } }, 1900);
    setTimeout(function () { try { initLayoutGuards(); } catch (e) { console.error(e); } }, 1800); // popups and late sections
    setTimeout(function () { try { initRevMobile(); } catch (e) { console.error(e); } }, 1500); // rows filled late
    setTimeout(function () { try { initLoadMore(); } catch (e) { console.error(e); } }, 400);
    try { initHomeMotion(); } catch (e) { console.error(e); }
    try { initTabs(); } catch (e) { console.error(e); }
    try { initCounters(); } catch (e) { console.error(e); }
    try { initNavToggle(); } catch (e) { console.error(e); }
    try { initSixWays(); } catch (e) { console.error(e); }
    try { initSwipers(); } catch (e) { console.error(e); }
    try { initBlogFilter(); } catch (e) { console.error(e); }
    try { initReviewLoops(); } catch (e) { console.error(e); }
    try { initGalleries(); } catch (e) { console.error(e); }
    try { initVideos(); } catch (e) { console.error(e); }
    try { initNextEvent(); } catch (e) { console.error(e); }
    try { initImkCalc(); } catch (e) { console.error(e); }
    try { initZipSteps(); } catch (e) { console.error(e); }
    try { initJourney(); } catch (e) { console.error(e); }
    try { initStory(); } catch (e) { console.error(e); }
    try { initRuleTabs(); } catch (e) { console.error(e); }
    whenJQ(function ($) {
      try { jqParts($); } catch (e) { console.error(e); }
      try { runInlineScripts(); } catch (e) { console.error(e); }
    });
  });
})();
