/* SIYS · Star-60 public site behaviour. Vanilla JS, no dependencies. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };

  /* Small SVG icon helper for injected UI */
  var icon = function (d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  };
  var ICONS = {
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>'
  };

  document.addEventListener('DOMContentLoaded', function () {
    var isAuth = !!$('.auth');

    /* ---------- Opening curtain (first page view of a visit) ---------- */
    var curtain = $('.curtain');
    if (curtain) {
      var lift = function () {
        curtain.classList.add('is-done');
        try { sessionStorage.setItem('siys-seen', '1'); } catch (e) { /* storage may be blocked */ }
        setTimeout(function () { root.classList.remove('first'); }, 800);
      };
      if (root.classList.contains('first')) {
        var minShow = setTimeout(function () { if (document.readyState === 'complete') lift(); }, 1100);
        window.addEventListener('load', function () { setTimeout(lift, 300); });
        setTimeout(lift, 2600); /* never hold the page longer than this */
        void minShow;
      }
    }

    /* ---------- Injected site-wide UI ---------- */
    var progress = document.createElement('div');
    progress.className = 'progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progress);

    var totop = null, concierge = null;
    if (!isAuth) {
      totop = document.createElement('button');
      totop.type = 'button';
      totop.className = 'totop';
      totop.setAttribute('aria-label', 'Back to top');
      totop.innerHTML = '<svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/></svg>' +
        icon(ICONS.up).replace('<svg', '<svg class="arw"');
      totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
      document.body.appendChild(totop);

      concierge = document.createElement('div');
      concierge.className = 'concierge';
      concierge.innerHTML =
        '<div class="concierge-panel" id="concierge-panel" role="dialog" aria-label="Contact the Society">' +
        '<h4>How can we help?</h4><p>Admissions desk, Monday to Saturday.</p>' +
        '<a href="tel:+919558004482"><em>' + icon(ICONS.phone) + '</em><span>Call admissions<small>+91 95580 04482</small></span></a>' +
        '<a href="tel:+912612472786"><em>' + icon(ICONS.phone) + '</em><span>Society office<small>0261 247 2786</small></span></a>' +
        '<a href="mailto:info@siyssurat.com"><em>' + icon(ICONS.mail) + '</em><span>Email us<small>info@siyssurat.com</small></span></a>' +
        '<a href="https://www.google.com/maps/search/?api=1&query=Surat+Islam+Yatimkhana+Society+Nanpura+Surat" target="_blank" rel="noopener"><em>' + icon(ICONS.pin) + '</em><span>Visit the campus<small>Nanpura, Athwa Gate, Surat</small></span></a>' +
        '<a href="web-apply-online.html"><em>' + icon(ICONS.pen) + '</em><span>Apply for 2026–27<small>Takes about ten minutes</small></span></a>' +
        '</div>' +
        '<button type="button" class="concierge-btn" aria-expanded="false" aria-controls="concierge-panel"><i>' + icon(ICONS.chat) + '</i><b>Talk to us</b></button>';
      document.body.appendChild(concierge);
      var cBtn = $('.concierge-btn', concierge);
      var setC = function (open) {
        concierge.classList.toggle('is-open', open);
        cBtn.setAttribute('aria-expanded', String(open));
      };
      cBtn.addEventListener('click', function (e) { e.stopPropagation(); setC(!concierge.classList.contains('is-open')); });
      document.addEventListener('click', function (e) { if (!concierge.contains(e.target)) setC(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setC(false); });
    }

    /* ---------- Scroll-linked effects (one rAF loop) ---------- */
    var hdr = $('.hdr'), fab = $('.fab');
    var heroBg = $('.hero-bg'), pheroBg = $('.phero-bg');
    var lastY = window.scrollY, ticking = false;
    var onScroll = function () {
      var y = window.scrollY;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var p = Math.min(1, y / max);
      progress.style.setProperty('--p', p.toFixed(4));
      if (totop) { totop.style.setProperty('--p', p.toFixed(4)); totop.classList.toggle('is-on', y > window.innerHeight * 0.9); }
      if (hdr) {
        hdr.classList.toggle('is-solid', y > 40);
        /* Hide the header while reading down, bring it back on any scroll up */
        var menuOpen = $('#mnav.is-open') || hdr.matches(':focus-within');
        hdr.classList.toggle('is-hidden', !menuOpen && y > 420 && y > lastY + 4);
        if (y < lastY - 4 || y < 420) hdr.classList.remove('is-hidden');
      }
      if (fab) fab.classList.toggle('is-on', y > window.innerHeight * 0.8);
      if (concierge) concierge.classList.toggle('is-on', y > window.innerHeight * 0.5);
      if (!reduce) {
        if (heroBg && y < window.innerHeight * 1.2) heroBg.style.transform = 'translate3d(0,' + (y * 0.18).toFixed(1) + 'px,0)';
        if (pheroBg && y < window.innerHeight * 1.2) pheroBg.style.transform = 'translate3d(0,' + (y * 0.14).toFixed(1) + 'px,0)';
      }
      lastY = y; ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; raf(onScroll); } }, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    /* ---------- Reveal photographs and content blocks ---------- */
    var auto = [
      '.sec-head > *', '.points > li', '.progs > .prog', '.steps > li', '.roster li', '.faq details',
      '.cols-3 > *', '.cols-2 > *', '.feed li', '.docs li', '.tl li', '.photos figure', '.roles > .role',
      '.stars figure', '.mission li', '.contact-list li', '.impact > div', '.smap > *', '.count', '.prize', '.cta'
    ].join(',');
    $$(auto).forEach(function (el) {
      if (el.classList.contains('rv') || el.closest('.hero')) return;
      el.classList.add('reveal');
      var sibs = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.style.setProperty('--d', Math.min(sibs, 6) * 80 + 'ms');
    });
    var rv = $$('.rv'), rev = $$('.reveal');
    /* After a block has arrived, drop the reveal classes so hover and tilt transforms work */
    var settle = function (el) {
      if (!el.classList.contains('reveal')) return;
      setTimeout(function () { el.classList.remove('reveal', 'in'); el.style.removeProperty('--d'); }, 1300 + (parseInt(el.style.getPropertyValue('--d'), 10) || 0));
    };
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); settle(x.target); io.unobserve(x.target); } });
      }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
      rv.forEach(function (el, i) { el.style.transitionDelay = (el.parentNode.classList.contains('rv-group') ? (i % 2) * 120 : 0) + 'ms'; io.observe(el); });
      rev.forEach(function (el) { io.observe(el); });
    } else {
      rv.forEach(function (el) { el.classList.add('in'); });
      rev.forEach(function (el) { el.classList.remove('reveal'); });
    }

    /* ---------- Count-up numbers ---------- */
    var counters = [];
    $$('.hero-facts dt, .impact b, [data-count]').forEach(function (el) {
      var since = el.getAttribute('data-since');
      var txt = el.textContent.trim();
      if (since) { txt = String(new Date().getFullYear() - parseInt(since, 10)); el.textContent = txt; }
      var m = txt.match(/^([^\d]*)([\d,]+)([^\d]*)$/);
      if (!m || /[a-z]/i.test(m[1])) return;
      var target = parseInt(m[2].replace(/,/g, ''), 10);
      if (!(target > 0)) return;
      counters.push({ el: el, pre: m[1], post: m[3], to: target });
    });
    var runCount = function (c) {
      if (reduce) return;
      var t0 = null, dur = Math.min(2200, 900 + c.to * 2);
      var step = function (t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        c.el.textContent = c.pre + Math.round(c.to * e).toLocaleString('en-IN') + c.post;
        if (k < 1) raf(step);
      };
      raf(step);
    };
    if (counters.length && 'IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (es) {
        es.forEach(function (x) {
          if (!x.isIntersecting) return;
          counters.forEach(function (c) { if (c.el === x.target) runCount(c); });
          cio.unobserve(x.target);
        });
      }, { threshold: .6 });
      counters.forEach(function (c) { cio.observe(c.el); });
    }

    /* ---------- Pointer effects: tilt, spotlight, magnetic buttons, cursor ring ---------- */
    if (finePointer && !reduce) {
      $$('.prog, .pillar').forEach(function (card) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
          card.style.setProperty('--ry', ((x - .5) * 6).toFixed(2) + 'deg');
          card.style.setProperty('--rx', ((.5 - y) * 6).toFixed(2) + 'deg');
        });
        card.addEventListener('pointerleave', function () { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
      });
      $$('.panel').forEach(function (card) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
      });
      $$('.btn--saffron, .hero .btn, .cta .btn, .pull .btn').forEach(function (b) {
        b.addEventListener('pointermove', function (e) {
          var r = b.getBoundingClientRect();
          b.style.setProperty('--mgx', ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px');
          b.style.setProperty('--mgy', ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px');
        });
        b.addEventListener('pointerleave', function () { b.style.setProperty('--mgx', '0px'); b.style.setProperty('--mgy', '0px'); });
      });
      var hero = $('.hero');
      if (hero) hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        hero.style.setProperty('--sx', (e.clientX - r.left) + 'px');
        hero.style.setProperty('--sy', (e.clientY - r.top) + 'px');
      });
      var cur = document.createElement('div');
      cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true');
      document.body.appendChild(cur);
      document.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        cur.style.setProperty('--cx', e.clientX + 'px');
        cur.style.setProperty('--cy', e.clientY + 'px');
        cur.classList.add('is-on');
        cur.classList.toggle('is-link', !!(e.target.closest && e.target.closest('a, button, summary, [role=tab], input, select, textarea, label')));
      }, { passive: true });
      document.addEventListener('pointerleave', function () { cur.classList.remove('is-on'); });
      document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) cur.classList.remove('is-on'); });
    }

    /* ---------- Mobile navigation panel ---------- */
    var mnav = $('#mnav');
    $$('[data-menu-open]').forEach(function (b) {
      b.addEventListener('click', function () {
        mnav.classList.add('is-open'); b.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        var first = $('a, button', mnav); if (first) first.focus();
      });
    });
    var closeMenu = function () {
      if (!mnav) return;
      mnav.classList.remove('is-open'); document.body.style.overflow = '';
      $$('[data-menu-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    };
    $$('[data-menu-close]').forEach(function (b) { b.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); closeLb(); } });

    /* ---------- Registration countdown (deadline: 28 Dec 2026, end of day IST) ---------- */
    var deadline = new Date('2026-12-28T23:59:59+05:30').getTime();
    var daysLeft = Math.ceil((deadline - Date.now()) / 86400000);
    $$('[data-countdown]').forEach(function (el) {
      if (daysLeft > 1) el.textContent = daysLeft + ' days';
      else if (daysLeft === 1) el.textContent = '1 day';
      else el.textContent = 'Closed';
    });
    $$('[data-countdown-n]').forEach(function (el) { el.textContent = daysLeft > 0 ? daysLeft : '0'; });
    $$('[data-countdown-label]').forEach(function (el) { el.textContent = daysLeft === 1 ? 'day left' : 'days left'; });

    /* ---------- Hero: slow cross-fade between full-bleed photos, with manual dots ---------- */
    var frames = $$('.hero-bg img'), dots = $$('.hero-dots button'), fi = 0, timer = null;
    var showFrame = function (n) {
      if (!frames.length) return;
      frames[fi].classList.remove('is-on');
      fi = (n + frames.length) % frames.length;
      frames[fi].classList.add('is-on');
      dots.forEach(function (d, i) { d.setAttribute('aria-pressed', String(i === fi)); });
    };
    var startTimer = function () {
      if (frames.length > 1 && !reduce) timer = setInterval(function () { showFrame(fi + 1); }, 6500);
    };
    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { clearInterval(timer); showFrame(i); startTimer(); });
    });
    startTimer();

    /* ---------- Horizontal photo strip: arrows plus drag with the mouse ---------- */
    $$('[data-strip]').forEach(function (wrap) {
      var strip = $('.strip', wrap), prev = $('[data-prev]', wrap), next = $('[data-next]', wrap);
      if (!strip) return;
      var step = function () { var f = $('figure', strip); return f ? f.getBoundingClientRect().width + 24 : 300; };
      var sync = function () {
        if (prev) prev.disabled = strip.scrollLeft < 8;
        if (next) next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 8;
      };
      if (prev) prev.addEventListener('click', function () { strip.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); });
      if (next) next.addEventListener('click', function () { strip.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); });
      strip.addEventListener('scroll', sync, { passive: true });
      window.addEventListener('resize', sync);
      sync();
      var down = false, sx = 0, sl = 0, moved = false;
      strip.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse') return;
        down = true; moved = false; sx = e.clientX; sl = strip.scrollLeft;
      });
      window.addEventListener('pointermove', function (e) {
        if (!down) return;
        var dx = e.clientX - sx;
        if (Math.abs(dx) > 4) { moved = true; strip.classList.add('is-drag'); }
        strip.scrollLeft = sl - dx;
      });
      window.addEventListener('pointerup', function () {
        if (!down) return;
        down = false; strip.classList.remove('is-drag');
      });
      strip.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
    });

    /* ---------- YouTube facade: load the player only when the visitor asks for it ---------- */
    $$('[data-yt]').forEach(function (box) {
      var btn = $('.yt-play', box);
      if (!btn) return;
      btn.addEventListener('click', function () {
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + box.getAttribute('data-yt') + '?autoplay=1&rel=0';
        f.title = 'SIYS introduction video';
        f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        f.allowFullscreen = true;
        box.appendChild(f); box.classList.add('is-playing');
      });
    });

    /* ---------- Policy pages: highlight the section being read ---------- */
    var tocLinks = $$('.toc a[href^="#"]');
    if (tocLinks.length && 'IntersectionObserver' in window) {
      var tio = new IntersectionObserver(function (es) {
        es.forEach(function (x) {
          if (!x.isIntersecting) return;
          tocLinks.forEach(function (a) { a.classList.toggle('is-on', a.getAttribute('href') === '#' + x.target.id); });
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      tocLinks.forEach(function (a) { var t = document.getElementById(a.getAttribute('href').slice(1)); if (t) tio.observe(t); });
    }

    /* ---------- Gallery filters ---------- */
    $$('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        $$('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        $$('.masonry figure').forEach(function (fig) {
          fig.hidden = !(f === 'all' || fig.getAttribute('data-cat') === f);
        });
      });
    });

    /* ---------- Lightbox for gallery images ---------- */
    var lb = $('#lb'), lbImg = lb && $('img', lb), lbCap = lb && $('p', lb), lbList = [], lbI = 0, lbReturn = null;
    function showLb(i) {
      var vis = lbList.filter(function (b) { return !b.closest('figure').hidden; });
      if (!vis.length) return;
      lbI = (i + vis.length) % vis.length;
      var b = vis[lbI], img = $('img', b);
      lbImg.src = img.src; lbImg.alt = img.alt;
      lbCap.textContent = img.alt;
    }
    function closeLb() {
      if (!lb || !lb.classList.contains('is-open')) return;
      lb.classList.remove('is-open'); document.body.style.overflow = '';
      if (lbReturn) lbReturn.focus();
    }
    if (lb) {
      lbList = $$('.masonry button');
      lbList.forEach(function (b) {
        b.addEventListener('click', function () {
          var vis = lbList.filter(function (x) { return !x.closest('figure').hidden; });
          lbReturn = b; showLb(vis.indexOf(b));
          lb.classList.add('is-open'); document.body.style.overflow = 'hidden';
          $('.x', lb).focus();
        });
      });
      $('.x', lb).addEventListener('click', closeLb);
      $('.pv', lb).addEventListener('click', function () { showLb(lbI - 1); });
      $('.nx', lb).addEventListener('click', function () { showLb(lbI + 1); });
      lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
      document.addEventListener('keydown', function (e) {
        if (!lb.classList.contains('is-open')) return;
        if (e.key === 'ArrowLeft') showLb(lbI - 1);
        if (e.key === 'ArrowRight') showLb(lbI + 1);
      });
    }

    /* ---------- Demo forms: validate in the browser and show a confirmation ---------- */
    $$('form[data-demo]').forEach(function (form) {
      form.setAttribute('novalidate', '');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = true, firstBad = null;
        $$('input, select, textarea', form).forEach(function (el) {
          var field = el.closest('.field'); if (!field) return;
          var bad = !el.checkValidity();
          field.classList.toggle('is-bad', bad);
          if (bad) { ok = false; if (!firstBad) firstBad = el; }
        });
        if (!ok) { firstBad.focus(); return; }
        var host = form.closest('[data-form-host]') || form.parentNode;
        host.classList.add('is-sent');
        var done = $('.form-done', host);
        if (done) { done.setAttribute('tabindex', '-1'); done.focus(); }
      });
      $$('input, select, textarea', form).forEach(function (el) {
        el.addEventListener('input', function () {
          var field = el.closest('.field');
          if (field && field.classList.contains('is-bad') && el.checkValidity()) field.classList.remove('is-bad');
        });
      });
    });

    /* ---------- Donate: frequency + amount selection updates the summary ---------- */
    var give = $('[data-give]');
    if (give) {
      var freq = 'once', amount = 6000, purpose = 'Sponsor a student for one month';
      var fmt = function (n) { return '₹' + Number(n).toLocaleString('en-IN'); };
      var render = function () {
        $('[data-total]').textContent = fmt(amount);
        $('[data-freq]').textContent = freq === 'month' ? 'every month' : 'one-time gift';
        $('[data-purpose-out]').textContent = purpose;
        $('[data-cta]').textContent = freq === 'month' ? 'Give ' + fmt(amount) + ' monthly' : 'Give ' + fmt(amount);
      };
      $$('[data-freq-btn]', give).forEach(function (b) {
        b.addEventListener('click', function () {
          freq = b.getAttribute('data-freq-btn');
          $$('[data-freq-btn]', give).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          render();
        });
      });
      $$('.amt', give).forEach(function (b) {
        b.addEventListener('click', function () {
          amount = Number(b.getAttribute('data-amt')); purpose = b.getAttribute('data-purpose');
          $$('.amt', give).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          var custom = $('#custom-amt'); if (custom) custom.value = '';
          render();
        });
      });
      var custom = $('#custom-amt');
      if (custom) custom.addEventListener('input', function () {
        var v = parseInt(custom.value, 10);
        if (v > 0) {
          amount = v; purpose = 'General support for students and care home';
          $$('.amt', give).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          render();
        }
      });
      render();
    }

    /* ---------- Login: role tabs decide which portal the sign-in opens ---------- */
    var roleBtns = $$('[data-role]');
    if (roleBtns.length) {
      var go = $('#go'), who = $('#who');
      roleBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          roleBtns.forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
          go.setAttribute('href', b.getAttribute('data-role'));
          go.textContent = 'Sign in as ' + b.textContent.trim().toLowerCase();
          if (who) who.textContent = b.getAttribute('data-hint');
        });
      });
    }
  });
})();
