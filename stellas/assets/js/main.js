(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var links = window.STELLAS || {};
  $$('[data-link]').forEach(function (a) { var u = links[a.getAttribute('data-link')]; if (u) a.href = u; });

  /* вкладки экзаменов */
  var tabs = $$('[role=tab]');
  function pick(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      $('#' + x.getAttribute('aria-controls')).hidden = !on;
    });
    var s = t.getAttribute('data-screen');
    $$('.mac__o').forEach(function (i) { if (i.getAttribute('data-for') === s) i.loading = 'eager'; i.classList.toggle('is-on', i.getAttribute('data-for') === s); });
    if (focus) t.focus();
    var strip = t.parentNode;
    if (strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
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
  rib.addEventListener('click', function (e) {
    var b = e.target.closest('[data-shot]'); if (!b || moved) { moved = false; return; }
    pic.width = +b.getAttribute('data-w'); pic.height = +b.getAttribute('data-h');
    pic.src = 'assets/reviews/' + b.getAttribute('data-shot') + '.webp';
    pic.alt = 'Скриншот отзыва: ' + $('header b', b.closest('.rv')).textContent;
    dlg.showModal();
  });
  dlg.addEventListener('click', function (e) { if (e.target !== pic) dlg.close(); });

  /* нижняя кнопка на телефоне */
  var bar = $('.bar'), st = { hero: true, price: false, fin: false, foot: false };
  if ('IntersectionObserver' in window) {
    [['hero', '.hero__cta'], ['price', '.price .btn'], ['fin', '.final .btn'], ['foot', '.foot']].forEach(function (p) {
      new IntersectionObserver(function (es) {
        var e = es[0]; st[p[0]] = e.isIntersecting || (p[0] === 'hero' && e.boundingClientRect.top > 0);
        var show = !st.hero && !st.price && !st.fin && !st.foot; bar.classList.toggle('is-on', show); bar.setAttribute('aria-hidden', !show); $('a', bar).tabIndex = show ? 0 : -1;
      }).observe($(p[1]));
    });
  }

  /* ---------- движение ---------- */
  var g = window.gsap, motion = root.classList.contains('motion') && g && window.ScrollTrigger;
  if (!motion) { root.classList.remove('motion', 'intro'); return; }
  g.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  g.defaults({ ease: 'power3.out' });
  var mm = g.matchMedia(), fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); };

  /* счетчики: на всех экранах */
  $$('[data-count]').forEach(function (el) {
    var to = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix'), o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: function () {
      g.to(o, { v: to, duration: 1.7, ease: 'power2.out', onUpdate: function () { el.textContent = fmt(Math.round(o.v)) + suf; } });
    } });
  });

  /* мягкое появление карточек: на всех экранах */
  function rise(sel, y) {
    var els = $$(sel).filter(function (e) { return e.getBoundingClientRect().top > innerHeight; });
    if (!els.length) return;
    g.set(els, { y: y, opacity: 0 });
    ScrollTrigger.batch(els, { start: 'top 92%', once: true, onEnter: function (b) { g.to(b, { y: 0, opacity: 1, duration: .9, stagger: .09, clearProps: 'transform,opacity', overwrite: true }); } });
  }

  mm.add('(max-width: 999px)', function () {
    rise('.card,.part,.q,.badge', 34);
    g.from('.hp', { y: 60, duration: 1, stagger: .1 });
  });

  mm.add('(min-width: 1000px)', function () {
    /* плавная прокрутка */
    var lenis = null, tick;
    if (window.Lenis && fine) {
      lenis = new Lenis({ lerp: .11, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);
      tick = function (t) { lenis.raf(t * 1000); };
      g.ticker.add(tick); g.ticker.lagSmoothing(0);
    }

    /* hero */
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
    g.to('.balloon', { y: -14, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: .7 });

    /* глубина по прокрутке */
    $$('[data-depth]').forEach(function (el) {
      var k = +el.getAttribute('data-depth'), sec = el.closest('section'), hero = sec.classList.contains('hero');
      g.fromTo(el, { y: hero ? 0 : k * 420 }, { y: hero ? k * 520 : k * -420, ease: 'none', scrollTrigger: { trigger: sec, start: hero ? 'top top' : 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* глубина по курсору */
    if (fine) {
      var stage = $('.hero__stage'), mv = $$('.hp,.chip,.hero__front .lf', stage).map(function (el) {
        var k = +(el.getAttribute('data-depth') || .1) * 60;
        return { x: g.quickTo(el, 'xPercent', { duration: .9 }), k: el.classList.contains('lf') ? k * .16 : k * .3 };
      });
      stage.addEventListener('pointermove', function (e) { var p = e.clientX / innerWidth - .5; mv.forEach(function (m) { m.x(-p * m.k); }); });
    }

    /* заголовки секций */
    var heads = $$('[data-split]').map(function (h) {
      return SplitText.create(h, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: function (s) {
        return g.from(s.lines, { yPercent: 110, duration: 1, stagger: .1, scrollTrigger: { trigger: h, start: 'top 86%', once: true } });
      } });
    });

    /* следующая секция выезжает из-под листа */
    $$('.under__in').forEach(function (el) {
      g.fromTo(el, { y: -90 }, { y: 0, ease: 'none', scrollTrigger: { trigger: el.parentNode, start: 'top bottom', end: 'top 25%', scrub: true } });
    });
    rise('.card', 70); rise('.badge', 60); rise('.q', 34);

    /* закрепленная сцена */
    root.classList.add('pinned');
    var steps = $$('.path .step'), shots = $$('.path__phone .phone__s'), num = $('.disc__n'), cur = 0;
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
    g.to('.path__disc .badge__ring', { rotation: 200, ease: 'none', scrollTrigger: { trigger: '.path', start: 'top bottom', end: function () { return '+=' + innerHeight * 5; }, scrub: true } });
    g.fromTo('.lf--pl', { y: 120 }, { y: -60, ease: 'none', scrollTrigger: { trigger: '.path', start: 'top bottom', end: 'bottom top', scrub: true } });
    g.fromTo('.lf--pr', { y: 170 }, { y: -90, ease: 'none', scrollTrigger: { trigger: '.path', start: 'top bottom', end: 'bottom top', scrub: true } });

    /* веер достопримечательностей */
    g.timeline({ scrollTrigger: { trigger: '.fan', start: 'top 62%', end: 'bottom 88%', scrub: .6 } })
      .from('.fan__o--3', { yPercent: 105, ease: 'none' }, 0)
      .from('.fan__o--2', { rotation: 46, yPercent: 60, ease: 'none' }, .06)
      .from('.fan__o--4', { rotation: -46, yPercent: 60, ease: 'none' }, .06)
      .from('.fan__o--1', { rotation: -62, yPercent: 70, ease: 'none' }, .12);
    rise('.part', 60);

    /* отзывы: стопка превращается в ленту */
    var cards = $$('.rv').slice(0, 5);
    g.from(cards, { x: function (i, el) { return innerWidth / 2 - el.offsetWidth / 2 - el.getBoundingClientRect().left; }, rotation: function (i) { return (i - 2) * 5; }, scale: .9, duration: 1.25, stagger: .05, ease: 'power4.out', clearProps: 'transform', scrollTrigger: { trigger: '.ribbon', start: 'top 74%', once: true } });

    /* магнитные кнопки */
    var off = [];
    if (fine) $$('.btn').forEach(function (b) {
      var x = g.quickTo(b, 'x', { duration: .5 }), y = g.quickTo(b, 'y', { duration: .5 }), t = $('.btn__t', b), tx = g.quickTo(t, 'x', { duration: .6 });
      var mvf = function (e) { var r = b.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2; x(dx * .14); y(dy * .26); tx(dx * .06); };
      var lv = function () { x(0); y(0); tx(0); };
      b.addEventListener('pointermove', mvf); b.addEventListener('pointerleave', lv);
      off.push(function () { b.removeEventListener('pointermove', mvf); b.removeEventListener('pointerleave', lv); });
    });

    return function () {
      root.classList.remove('pinned');
      if (lenis) { g.ticker.remove(tick); lenis.destroy(); }
      heads.forEach(function (h) { h.revert(); });
      off.forEach(function (f) { f(); });
      steps.forEach(function (s, i) { s.removeEventListener('click', stepClick[i]); s.style.cursor = ''; });
    };
  });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
