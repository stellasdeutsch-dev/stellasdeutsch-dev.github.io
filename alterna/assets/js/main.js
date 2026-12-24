(function () {
  'use strict';
  var d = document, root = d.documentElement, cfg = window.ALTERNA || {};
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var query = new URLSearchParams(location.search);

  /* ссылки и цена из config.js; метки utm_ уходят дальше в ссылку на оплату */
  function withUtm(u) {
    var url = new URL(u);
    query.forEach(function (v, k) { if (/^utm_/.test(k)) url.searchParams.set(k, v); });
    return url.href;
  }
  $$('[data-link]').forEach(function (a) {
    var k = a.getAttribute('data-link'), u = cfg[k];
    if (u) a.href = k === 'buy' ? withUtm(u) : u;
  });
  if (cfg.price) $$('[data-price]').forEach(function (e) { e.textContent = cfg.price; });

  /* бесплатная неделя открыта: главные кнопки ведут туда */
  if (cfg.start) {
    $$('[data-main]').forEach(function (a) { a.href = withUtm(cfg.start); $('.btn__t', a).textContent = 'Начать бесплатно'; });
    $$('[data-free]').forEach(function (a) { a.replaceWith(Object.assign(d.createElement('span'), { className: 'free', textContent: 'Первая неделя без карты' })); });
  }

  /* заголовок под источник трафика: ?h=serialy */
  var head = (cfg.headlines || {})[query.get('h') || (cfg.start ? '5minut' : '')];
  if (head) $('#h1').innerHTML = head.map(function (l) { return '<span class="ln">' + l.replace(/\*(.+?)\*/g, '<b>$1</b>') + '</span>'; }).join(' ');

  /* Яндекс Метрика: грузится только с номером счётчика */
  if (cfg.metrika) {
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = +new Date();
    d.head.appendChild(Object.assign(d.createElement('script'), { async: true, src: 'https://mc.yandex.ru/metrika/tag.js' }));
    window.ym(cfg.metrika, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
    d.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      var goal = a.hasAttribute('data-main') ? 'main' : a.getAttribute('data-ev') || a.getAttribute('data-link');
      if (goal) window.ym(cfg.metrika, 'reachGoal', goal);
    });
  }

  /* конструктор слова: каждый шаг это настоящее слово */
  var words = [['gel', 'приходи'], ['gelme', 'не приходи'], ['gelmeyecek', 'он не придёт'], ['gelmeyeceğim', 'я не приду']];
  var tiles = $$('.tile'), out = $('.build__w'), timer;
  function build(n) {
    tiles.forEach(function (t, i) { t.classList.toggle('is-on', i <= n); t.setAttribute('aria-pressed', i <= n); });
    $('b', tiles[2]).textContent = n > 2 ? 'yeceğ' : 'yecek';
    $('b', out).textContent = words[n][0]; $('span', out).textContent = words[n][1];
  }
  tiles.forEach(function (t, i) { t.addEventListener('click', function () { clearInterval(timer); build(i); }); });
  function play() {
    var n = 0; build(0);
    timer = setInterval(function () { build(++n); if (n === 3) clearInterval(timer); }, 1300);
  }

  /* вкладки уровней */
  var tabs = $$('[role=tab]');
  function pick(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      $('#' + x.getAttribute('aria-controls')).hidden = !on;
    });
    var s = t.getAttribute('data-screen');
    $$('.mac__o').forEach(function (i) { var on = i.getAttribute('data-for') === s; if (on) i.loading = 'eager'; i.classList.toggle('is-on', on); });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) {
      var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); pick(tabs[(i + k + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); pick(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); pick(tabs[tabs.length - 1], true); }
    });
  });

  /* отзывы: стрелки, перетаскивание, скриншот */
  var rib = $('.ribbon'), moved = false;
  function cut() { $$('.rv blockquote', rib).forEach(function (q) { q.classList.toggle('is-cut', q.scrollHeight > q.clientHeight + 4); }); }
  cut(); if (d.fonts) d.fonts.ready.then(cut);
  $$('[data-rv]').forEach(function (b) {
    b.addEventListener('click', function () { rib.scrollBy({ left: +b.getAttribute('data-rv') * ($('.rv', rib).offsetWidth + 26), behavior: 'smooth' }); });
  });
  (function () {
    var x0 = 0, s0 = 0, on = false;
    rib.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button) return; on = true; moved = false; x0 = e.clientX; s0 = rib.scrollLeft; });
    window.addEventListener('pointermove', function (e) { if (!on) return; var dx = e.clientX - x0; if (Math.abs(dx) > 5) { moved = true; rib.classList.add('is-drag'); } if (moved) rib.scrollLeft = s0 - dx; });
    window.addEventListener('pointerup', function () { if (!on) return; on = false; rib.classList.remove('is-drag'); });
    rib.addEventListener('dragstart', function (e) { e.preventDefault(); });
  })();
  var dlg = $('.shot'), pic = $('img', dlg);
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-shot]'); if (!b) return;
    if (moved && rib.contains(b)) { moved = false; return; }
    pic.width = +b.getAttribute('data-w'); pic.height = +b.getAttribute('data-h');
    pic.src = 'assets/reviews/' + b.getAttribute('data-shot') + '.webp';
    pic.alt = b.closest('.rv') ? 'Скриншот отзыва: ' + $('header b', b.closest('.rv')).textContent : 'Сертификат TÖMER университета Akdeniz, уровень C1';
    dlg.showModal();
  });
  dlg.addEventListener('click', function (e) { if (e.target !== pic) dlg.close(); });

  /* ссылки внутри страницы: цель считается от реальной прокрутки, поэтому попадает точно */
  var lenis = null;
  d.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]:not(.skip)'), to = a && $(a.getAttribute('href'));
    if (!to) return;
    e.preventDefault();
    var y = Math.max(0, to.getBoundingClientRect().top + window.scrollY - 24);
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  /* ---------- движение ---------- */
  var g = window.gsap, motion = root.classList.contains('motion') && g && window.ScrollTrigger;
  if (!motion) { root.classList.remove('motion', 'intro'); return; }
  g.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  g.defaults({ ease: 'power3.out' });
  var mm = g.matchMedia(), fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); };

  ScrollTrigger.create({ trigger: '.build', start: 'top 60%', once: true, onEnter: play });

  $$('[data-count]').forEach(function (el) {
    var to = +el.getAttribute('data-count'), o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: function () {
      g.to(o, { v: to, duration: 1.7, ease: 'power2.out', onUpdate: function () { el.textContent = fmt(Math.round(o.v)); } });
    } });
  });
  /* бусины качаются на нитях, когда появляются */
  $$('.bead').forEach(function (b, i) {
    g.from(b, { rotation: i % 2 ? 7 : -7, duration: 2.6, ease: 'elastic.out(1,.28)', scrollTrigger: { trigger: '.beads', start: 'top 80%', once: true } });
  });

  function rise(sel, y) {
    var els = $$(sel).filter(function (e) { return e.getBoundingClientRect().top > innerHeight; });
    if (!els.length) return;
    g.set(els, { y: y, opacity: 0 });
    ScrollTrigger.batch(els, { start: 'top 92%', once: true, onEnter: function (b) { g.to(b, { y: 0, opacity: 1, duration: .9, stagger: .09, clearProps: 'transform,opacity', overwrite: true }); } });
  }
  /* город проезжает за окном: Измир, потом Анкара */
  function ride(shift) { g.fromTo('.ride__belt', { xPercent: 0 }, { xPercent: shift, ease: 'none', scrollTrigger: { trigger: '.ride', start: 'top 80%', end: 'bottom 40%', scrub: .5 } }); }

  mm.add('(max-width: 999px)', function () {
    rise('.card,.part,.q', 34);
    g.from('.hp', { y: 60, duration: 1, stagger: .1 });
    ride(innerWidth < 641 ? -62 : -50);
  });

  mm.add('(min-width: 1000px)', function () {
    var tick;
    if (window.Lenis && fine) {
      lenis = new Lenis({ lerp: .11 });
      lenis.on('scroll', ScrollTrigger.update);
      tick = function (t) { lenis.raf(t * 1000); };
      g.ticker.add(tick); g.ticker.lagSmoothing(0);
    }

    var h1 = $('h1'), split;
    root.classList.remove('intro');
    split = SplitText.create(h1, { type: 'lines', mask: 'lines', linesClass: 'sl' });
    g.timeline()
      .from(split.lines, { yPercent: 112, duration: 1.15, stagger: .11, ease: 'power4.out' }, .05)
      .from('.hero__sub', { y: 26, opacity: 0, duration: .9 }, .55)
      .from('.hero__cta', { y: 26, opacity: 0, duration: .9 }, .66)
      .from('.hp--c img', { yPercent: 46, scale: .9, opacity: 0, duration: 1.35, ease: 'power4.out' }, .25)
      .from('.hp--l img', { yPercent: 56, xPercent: 30, scale: .82, opacity: 0, duration: 1.4, ease: 'power4.out' }, .38)
      .from('.hp--r img', { yPercent: 56, xPercent: -30, scale: .82, opacity: 0, duration: 1.4, ease: 'power4.out' }, .44)
      .from('.hero .chip', { scale: .7, opacity: 0, duration: .8, stagger: .12, ease: 'back.out(1.7)' }, 1.05)
      .eventCallback('onComplete', function () { split.revert(); });
    g.to('.gull', { x: 26, y: -12, duration: 4.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: .8 });

    $$('[data-depth]').forEach(function (el) {
      var k = +el.getAttribute('data-depth'), sec = el.closest('section'), hero = sec.classList.contains('hero');
      g.fromTo(el, { y: hero ? 0 : k * 420 }, { y: hero ? k * 520 : k * -420, ease: 'none', scrollTrigger: { trigger: sec, start: hero ? 'top top' : 'top bottom', end: 'bottom top', scrub: true } });
    });

    if (fine) {
      var stage = $('.hero__stage'), mv = $$('.hp,.chip', stage).map(function (el) {
        return { x: g.quickTo(el, 'xPercent', { duration: .9 }), k: +el.getAttribute('data-depth') * 18 };
      });
      stage.addEventListener('pointermove', function (e) { var p = e.clientX / innerWidth - .5; mv.forEach(function (m) { m.x(-p * m.k); }); });
    }

    var heads = $$('[data-split]').map(function (h) {
      return SplitText.create(h, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: function (s) {
        return g.from(s.lines, { yPercent: 110, duration: 1, stagger: .1, scrollTrigger: { trigger: h, start: 'top 86%', once: true } });
      } });
    });

    $$('.under__in').forEach(function (el) {
      g.fromTo(el, { y: -90 }, { y: 0, ease: 'none', scrollTrigger: { trigger: el.parentNode, start: 'top bottom', end: 'top 25%', scrub: true } });
    });
    rise('.card', 70); rise('.q', 34); rise('.goal>div', 30);

    /* закреплённая сцена */
    root.classList.add('pinned');
    var steps = $$('.path .step'), shots = $$('.path__phone img'), num = $('.disc__n'), cur = 0;
    shots.forEach(function (i) { i.loading = 'eager'; });
    function go(i) {
      if (i === cur) return; cur = i;
      steps.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      shots.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      num.textContent = i + 1;
      g.fromTo(num, { scale: .6 }, { scale: 1, duration: .5, ease: 'back.out(2)' });
      g.fromTo('.path__phone', { rotationY: -7, y: 10 }, { rotationY: 0, y: 0, duration: .7, transformPerspective: 1100 });
    }
    var pinST = ScrollTrigger.create({ trigger: '.path__pin', start: 'top top', end: function () { return '+=' + innerHeight * 3.2; }, pin: true, anticipatePin: 1,
      onUpdate: function (s) { go(Math.min(steps.length - 1, Math.floor(s.progress * steps.length))); } });
    var stepClick = steps.map(function (s, i) {
      var f = function () { var y = pinST.start + (pinST.end - pinST.start) * ((i + .5) / steps.length); lenis ? lenis.scrollTo(y) : window.scrollTo(0, y); };
      s.style.cursor = 'pointer'; s.addEventListener('click', f); return f;
    });
    g.to('.disc__ring', { rotation: 200, ease: 'none', scrollTrigger: { trigger: '.path', start: 'top bottom', end: function () { return '+=' + innerHeight * 5; }, scrub: true } });
    g.fromTo('.frond--l', { y: 120 }, { y: -40, ease: 'none', scrollTrigger: { trigger: '.path', start: 'top bottom', end: 'bottom top', scrub: true } });
    g.fromTo('.frond--r', { y: 170 }, { y: -60, ease: 'none', scrollTrigger: { trigger: '.path', start: 'top bottom', end: 'bottom top', scrub: true } });

    ride(-41.8);
    rise('.part', 60);

    /* отзывы: стопка превращается в ленту */
    g.from($$('.rv').slice(0, 5), { x: function (i, el) { return innerWidth / 2 - el.offsetWidth / 2 - el.getBoundingClientRect().left; }, rotation: function (i) { return (i - 2) * 5; }, scale: .9, duration: 1.25, stagger: .05, ease: 'power4.out', clearProps: 'transform', scrollTrigger: { trigger: '.ribbon', start: 'top 74%', once: true } });

    /* магнитные кнопки */
    var off = [];
    if (fine) $$('.btn').forEach(function (b) {
      var x = g.quickTo(b, 'x', { duration: .5 }), y = g.quickTo(b, 'y', { duration: .5 });
      var mvf = function (e) { var r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .14); y((e.clientY - r.top - r.height / 2) * .26); };
      var lv = function () { x(0); y(0); };
      b.addEventListener('pointermove', mvf); b.addEventListener('pointerleave', lv);
      off.push(function () { b.removeEventListener('pointermove', mvf); b.removeEventListener('pointerleave', lv); });
    });

    return function () {
      root.classList.remove('pinned');
      if (lenis) { g.ticker.remove(tick); lenis.destroy(); lenis = null; }
      heads.forEach(function (h) { h.revert(); });
      off.forEach(function (f) { f(); });
      steps.forEach(function (s, i) { s.removeEventListener('click', stepClick[i]); s.style.cursor = ''; });
    };
  });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
