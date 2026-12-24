(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Ссылки из config.js */
  var cfg = window.SITE || {};
  if (cfg.buyUrl) $$('[data-buy]').forEach(function (a) { a.href = cfg.buyUrl; });
  if (cfg.askUrl) $$('[data-ask]').forEach(function (a) { a.href = cfg.askUrl; });

  /* Тема */
  var themeBtn = $('.theme');
  var paintTheme = function (t) {
    root.dataset.theme = t;
    themeBtn.setAttribute('aria-pressed', String(t === 'dark'));
    $('meta[name=theme-color]').content = t === 'dark' ? '#0D1819' : '#FAF7F5';
  };
  paintTheme(root.dataset.theme);
  themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    paintTheme(next);
    try { localStorage.setItem('alterna-theme', next); } catch (e) { /* приватный режим */ }
  });


  /* Вкладки "Что внутри" */
  var tabs = $$('.tabs button'), notes = $$('.note'), screens = [], laps = [];
  $$('.phone__screen img').forEach(function (n) { screens[+n.dataset.i] = n; });
  $$('.lap').forEach(function (n) { laps[+n.dataset.i] = n; });
  var panel = $('.panel'), tabsBg = $('.tabs__bg'), now = 0, G = window.gsap, rich = false, seek = null;

  function show(i) {
    if (i === now) return;
    var prev = now, dir = i > prev ? 1 : -1; now = i;
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 't' + i);
    if (rich) {
      G.to(tabsBg, { yPercent: 100 * i, duration: 0.55, ease: 'power3.out', overwrite: true });
      screens.forEach(function (s, k) { if (k !== i && k !== prev) G.set(s, { opacity: 0 }); });
      if (screens[prev] && screens[i]) G.to(screens[prev], { yPercent: -12 * dir, opacity: 0, duration: 0.45, ease: 'power2.out', overwrite: true });
      else if (screens[prev]) G.set(screens[prev], { opacity: 0, delay: 0.45, overwrite: true });
      if (screens[i]) G.fromTo(screens[i], { yPercent: 26 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out', overwrite: true });
      notes.forEach(function (n, k) { if (k !== i) G.to(n, { autoAlpha: 0, y: -14 * dir, duration: 0.25, overwrite: true }); });
      G.fromTo(notes[i], { autoAlpha: 0, y: 26 * dir }, { autoAlpha: 1, y: 0, duration: 0.5, delay: 0.12, ease: 'power3.out', overwrite: true });
      laps.forEach(function (n, k) {
        G.to(n, k === i ? { opacity: 1, x: 0, scale: 1, duration: 0.8, ease: 'power3.out', overwrite: true }
          : { opacity: 0, x: 220, scale: 0.92, duration: 0.35, ease: 'power2.in', overwrite: true });
      });
      G.to('.phone', { opacity: laps[i] ? 0 : 1, scale: laps[i] ? 0.9 : 1, duration: 0.45, ease: 'power2.out', overwrite: true });
      $$('.pop').forEach(function (p, k) {
        G.to(p, i === 4 ? { opacity: 1, scale: 1, rotate: 0, y: 0, duration: 0.8, delay: 0.08 * k, ease: 'back.out(1.7)', overwrite: true }
          : { opacity: 0, scale: 0.4, rotate: 50, y: 60, duration: 0.35, ease: 'power2.in', overwrite: true });
      });
    } else {
      screens.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
      notes.forEach(function (n, k) { n.classList.toggle('is-on', k === i); });
      laps.forEach(function (n, k) { n.classList.toggle('is-on', k === i); });
      panel.classList.toggle('is-game', i === 4); panel.classList.toggle('is-lib', !!laps[i]);
      var row = tabs[i].parentNode;
      row.scrollTo({ left: tabs[i].offsetLeft - (row.clientWidth - tabs[i].offsetWidth) / 2, behavior: 'smooth' });
    }
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { if (seek) seek(i); else show(i); });
    t.addEventListener('keydown', function (e) {
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      var n = (i + d + tabs.length) % tabs.length;
      tabs[n].focus({ preventScroll: true }); if (seek) seek(n); else show(n);
    });
  });

  /* Движение */
  var ST = window.ScrollTrigger;
  if (!G || !ST) { root.classList.remove('motion'); return; }
  G.registerPlugin(ST, window.SplitText);
  ST.config({ ignoreMobileResize: true });
  var mm = G.matchMedia();

  /* Телефон и планшет: короткие появления без закреплений */
  mm.add('(max-width:999px) and (prefers-reduced-motion:no-preference)', function () {
    ST.batch('.rise', {
      start: 'top 92%', once: true,
      onEnter: function (b) {
        G.fromTo(b, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.07, clearProps: 'transform,opacity' });
      }
    });
    $$('.problem .coin,.final .coin').forEach(function (c) {
      G.fromTo(c, { y: 40 }, { y: -40, ease: 'none', scrollTrigger: { trigger: c.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });

  /* Компьютер: полная версия */
  mm.add('(min-width:1000px) and (prefers-reduced-motion:no-preference)', function () {
    var lenis = new window.Lenis({ duration: 1.05 });
    lenis.on('scroll', ST.update);
    var raf = function (t) { lenis.raf(t * 1000); };
    G.ticker.add(raf); G.ticker.lagSmoothing(0);
    var splits = [], offs = [];

    /* Якоря: своя прокрутка, без спора с браузерной */
    var jump = function (e) {
      var a = e.target.closest('a[href^="#"]'); if (!a) return;
      var id = a.getAttribute('href').slice(1), t = document.getElementById(id); if (!t) return;
      e.preventDefault();
      history.replaceState(null, '', '#' + id);
      lenis.scrollTo(id === 'top' ? 0 : t, { offset: { inside: 98, pdf: -48, week: 40, price: 60, reviews: 40, faq: -28 }[id] || 0, duration: 1.3, onComplete: function () { if (id === 'main') { t.tabIndex = -1; t.focus({ preventScroll: true }); } } });
    };
    document.addEventListener('click', jump);
    offs.push(function () { document.removeEventListener('click', jump); });

    /* слова через неразрывный пробел держим вместе и после разбивки на строки */
    function glue(el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), list = [], n;
      while ((n = w.nextNode())) if (/\S\u00a0\S/.test(n.data) && !n.parentNode.classList.contains('nb')) list.push(n);
      list.forEach(function (t) {
        var f = document.createDocumentFragment();
        t.data.split(/([^\s\u00a0]+(?:\u00a0[^\s\u00a0]+)+)/).forEach(function (p, i) {
          if (i % 2) { var s = document.createElement('span'); s.className = 'nb'; s.textContent = p; f.append(s); } else if (p) f.append(p);
        });
        t.replaceWith(f);
      });
    }
    function lines(el) {
      glue(el);
      var s = new window.SplitText(el, { type: 'lines', mask: 'lines', linesClass: 'ln' });
      splits.push(s); return s.lines;
    }

    /* Первый экран */
    var stage = $$('.stage>*');
    var intro = function () {
      var h1 = $('.hero h1'), ln = lines(h1);
      G.set([h1, '.hero .lead', '.hero .cta', '.hero .hint', '.hero .stats'].concat(stage), { opacity: 1 });
      root.classList.remove('motion');
      G.timeline({ defaults: { ease: 'power4.out' } })
        .from(ln, { yPercent: 115, duration: 1, stagger: 0.09 })
        .from('.hero .lead,.hero .cta,.hero .hint', { y: 26, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.35)
        .from('.hero .stats', { y: 44, opacity: 0, duration: 0.9 }, 0.55)
        .from('.stage__pad img', { y: 260, rotate: 26, scale: 0.86, opacity: 0, duration: 1.35 }, 0.25)
        .from('.stage__phone img', { y: 340, rotate: -8, scale: 0.8, opacity: 0, duration: 1.4 }, 0.42)
        .from('.chip', { scale: 0.7, opacity: 0, duration: 0.7, stagger: 0.14, ease: 'back.out(1.8)' }, 1.05);
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
      if (!alive) return; intro(); heads(); ST.refresh();
    });
    var alive = true;

    /* Глубина мокапов */
    $$('[data-depth]').forEach(function (n) {
      var d = +n.dataset.depth, sec = n.closest('section'), hero = sec.classList.contains('hero');
      G.fromTo(n, { y: hero ? 0 : d }, { y: -d, ease: 'none', scrollTrigger: { trigger: hero ? sec : n, start: hero ? 'top top' : 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
    /* Жетоны */
    $$('[data-speed]').forEach(function (c) {
      var s = +c.dataset.speed, r = +c.dataset.rot;
      G.fromTo(c, { y: -s, rotate: -r }, { y: s, rotate: r, ease: 'none', scrollTrigger: { trigger: c.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.9 } });
    });

    /* Закреплённая сцена с телефоном */
    rich = true;
    screens.forEach(function (n, k) { G.set(n, { opacity: k === now ? 1 : 0 }); });
    G.set(notes, { autoAlpha: function (i) { return i === now ? 1 : 0; } });
    G.set('.pop', { opacity: 0, scale: 0.4, rotate: 50, y: 60 });
    G.set('.lap', { opacity: 0, x: 220, scale: 0.92 });
    var pin = ST.create({
      trigger: '.inside__pin', start: 'top top', end: function () { return '+=' + innerHeight * 3.4; }, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: function (s) { show(Math.min(5, Math.floor(s.progress * 6))); }
    });
    seek = function (i) { lenis.scrollTo(pin.start + (pin.end - pin.start) * ((i + 0.5) / 6), { duration: 0.9 }); };
    G.from('.panel', { scale: 0.88, y: 80, ease: 'none', scrollTrigger: { trigger: '.inside', start: 'top bottom', end: 'top top', scrub: 0.6 } });

    /* Заголовки по строкам */
    function heads() {
      $$('main h2').forEach(function (h) {
        G.from(lines(h), { yPercent: 115, duration: 0.95, ease: 'power4.out', stagger: 0.08, scrollTrigger: { trigger: h, start: 'top 88%', end: 'top 40%', once: true } });
      });
    }

    /* Списки и карточки */
    G.set('.dots li', { opacity: 0, x: 30 });
    ST.batch('.dots li', { start: 'top 90%', once: true, onEnter: function (b) { G.to(b, { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07 }); } });
    G.set('.rise', { opacity: 0, y: 60 });
    ST.batch('.rise', {
      start: 'top 90%', once: true,
      onEnter: function (b) { G.to(b, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.09, onComplete: function () { b.forEach(function (n) { n.classList.add('is-in'); }); } }); }
    });

    /* Ситуации: ноутбук приближается */
    G.fromTo('.talk__mac', { scale: 0.82, y: 90 }, { scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: '.talk__stage', start: 'top bottom', end: 'top 25%', scrub: 0.6 } });

    /* Счётчики */
    $$('[data-count]').forEach(function (n) {
      var to = +n.dataset.count, o = { v: 0 };
      G.to(o, {
        v: to, duration: 1.6, ease: 'power3.out', snap: { v: 1 }, onUpdate: function () { n.textContent = o.v; },
        scrollTrigger: { trigger: n, start: 'top 85%', end: 'top 20%', once: true }
      });
    });
    G.from('.nums__box', { scale: 0.93, ease: 'none', scrollTrigger: { trigger: '.nums', start: 'top bottom', end: 'top 35%', scrub: 0.6 } });

    /* Стопка отзывов */
    var cards = $$('.rv');
    cards.forEach(function (c, i) {
      if (i === cards.length - 1) return;
      G.to(c, { scale: 0.9 + i * 0.035, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 120px', scrub: true } });
    });
    $$('.rv__r').forEach(function (n) { n.setAttribute('data-lenis-prevent', ''); n.tabIndex = 0; n.setAttribute('role', 'region'); n.setAttribute('aria-label', 'Скриншот отзыва, прокручивается'); });

    /* Магнитные кнопки */
    $$('.btn').forEach(function (b) {
      var x = G.quickTo(b, 'x', { duration: 0.45, ease: 'power3.out' }), y = G.quickTo(b, 'y', { duration: 0.45, ease: 'power3.out' });
      var move = function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.22); y((e.clientY - r.top - r.height / 2) * 0.3);
      };
      var out = function () { x(0); y(0); };
      b.addEventListener('pointermove', move); b.addEventListener('pointerleave', out);
      offs.push(function () { b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', out); });
    });

    return function () {
      alive = false; rich = false; seek = null;
      G.ticker.remove(raf); lenis.destroy();
      splits.forEach(function (s) { s.revert(); }); offs.forEach(function (f) { f(); });
      $$('[style]', $('#inside')).forEach(function (n) { n.removeAttribute('style'); });
      screens.forEach(function (s, k) { s.classList.toggle('is-on', k === now); });
      notes.forEach(function (n, k) { n.classList.toggle('is-on', k === now); });
    };
  });

  /* Открытый вопрос меняет высоту страницы */
  $$('.faq details').forEach(function (d) { d.addEventListener('toggle', function () { ST.refresh(); }); });
  addEventListener('load', function () { ST.refresh(); });
})();
