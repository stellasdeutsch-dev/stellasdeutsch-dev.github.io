(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Ссылки ---------- */
  const cfg = window.STELLAS || {};
  const map = { a: cfg.buyA, b: cfg.buyB, all: cfg.buyAll };
  $$('[data-buy]').forEach(a => { const u = map[a.dataset.buy] || cfg.buy; if (u) a.href = u; });
  $$('[data-contact]').forEach(a => { if (cfg.contact) a.href = cfg.contact; });

  /* ---------- FAQ: открыт один вопрос ---------- */
  const faq = $$('.acc details');
  faq.forEach(d => d.addEventListener('toggle', () => { if (d.open) faq.forEach(o => { if (o !== d) o.open = false; }); }));

  /* ---------- Лента отзывов ---------- */
  const ribbon = $('[data-ribbon]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const go = dir => ribbon.scrollBy({ left: dir * Math.min(ribbon.clientWidth * 0.7, 760), behavior: reduce.matches ? 'auto' : 'smooth' });
  $('[data-prev]').addEventListener('click', () => go(-1));
  $('[data-next]').addEventListener('click', () => go(1));
  let drag = null;
  ribbon.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) { drag = { x: e.clientX, l: ribbon.scrollLeft }; ribbon.classList.add('is-drag'); } });
  addEventListener('pointermove', e => { if (drag) ribbon.scrollLeft = drag.l - (e.clientX - drag.x); });
  addEventListener('pointerup', () => { drag = null; ribbon.classList.remove('is-drag'); });
  ribbon.addEventListener('dragstart', e => e.preventDefault());

  /* ---------- Точки под каруселью разделов на телефоне ---------- */
  const cards = $('[data-cards]'), stepDots = $$('.steps li');
  const markStep = i => stepDots.forEach((d, k) => d.classList.toggle('on', k === i));
  markStep(0);
  cards.addEventListener('scroll', () => {
    const max = cards.scrollWidth - cards.clientWidth;
    if (max > 0) markStep(Math.round(cards.scrollLeft / max * (stepDots.length - 1)));
  }, { passive: true });

  if (!window.gsap || !window.ScrollTrigger) { document.documentElement.classList.remove('js'); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const mm = gsap.matchMedia();
  const EASE = 'power3.out';

  /* ---------- Закрепленная сцена: экран меняется при скролле.
     Создается первой, чтобы триггеры ниже учитывали ее высоту ---------- */
  mm.add('(min-width: 1000px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
    const root = $('.inside'), box = $('[data-screens]'), mods = $$('[data-mod]');
    root.classList.add('is-pinned');
    box.innerHTML = '';
    const shots = mods.map(m => { const i = $('.mod__shot img', m).cloneNode(); i.loading = 'eager'; i.alt = ''; box.append(i); return i; });
    gsap.set(shots.slice(1), { yPercent: 101 });
    gsap.set(mods.slice(1), { autoAlpha: 0, y: 70 });
    markStep(0);
    const n = mods.length;
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut', duration: 0.5 },
      scrollTrigger: { trigger: '.inside__pin', start: 'top top', end: () => '+=' + innerHeight * 0.72 * n, pin: true, scrub: 0.5, refreshPriority: 1, invalidateOnRefresh: true },
      onUpdate: () => markStep(Math.min(n - 1, Math.floor(tl.time() + 0.26)))
    });
    for (let i = 1; i < n; i++) {
      const t = i - 0.5;
      tl.to(mods[i - 1], { autoAlpha: 0, y: -60, duration: 0.26, ease: 'power2.in' }, t)
        .to(mods[i], { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' }, t + 0.22)
        .to(shots[i - 1], { yPercent: -28, scale: 0.94 }, t)
        .to(shots[i], { yPercent: 0 }, t)
        .to('.inside__phone .phone', { rotateY: i % 2 ? -10 : 8, rotateZ: i % 2 ? 1.6 : -1.2 }, t);
    }
    tl.to({}, { duration: 0.45 });
    return () => { root.classList.remove('is-pinned'); box.innerHTML = ''; };
  });

  /* ---------- Плавный скролл: только десктоп с мышью ---------- */
  mm.add('(min-width: 1000px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    let lenis, tick, dead = false;
    const s = document.createElement('script');
    s.src = 'js/vendor/lenis.min.js';
    s.onload = () => {
      if (dead) return;
      lenis = new Lenis({ lerp: 0.11, anchors: { offset: 0 } });
      lenis.on('scroll', ScrollTrigger.update);
      tick = t => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };
    document.head.append(s);
    return () => { dead = true; if (tick) gsap.ticker.remove(tick); if (lenis) lenis.destroy(); s.remove(); };
  });

  mm.add({
    motion: '(prefers-reduced-motion: no-preference)',
    desk: '(min-width: 1000px)',
    fine: '(pointer: fine)'
  }, ctx => {
    const { motion, desk, fine } = ctx.conditions;
    if (!motion) return;
    const off = [];

    /* ---------- Первый экран ---------- */
    const h1 = $('.h1');
    SplitText.create(h1, {
      type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
      onSplit: self => {
        h1.classList.add('is-ready');
        return gsap.from(self.lines, { yPercent: 108, duration: 1.1, stagger: 0.1, ease: 'power4.out' });
      }
    });
    if (desk) {
      gsap.timeline({ defaults: { ease: EASE } })
        .from('.flag', { yPercent: -110, duration: 0.8 }, 0)
        .from('.meta > div', { y: -18, autoAlpha: 0, stagger: 0.07, duration: 0.6 }, 0.15)
        .from('.hero .eyebrow-row > *', { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, 0.1)
        .from('.hero .lead, .hero .cta-row, .hero .cta-note', { y: 24, autoAlpha: 0, stagger: 0.09, duration: 0.8 }, 0.55)
        .from('.hero__mac img', { y: 70, scale: 0.92, autoAlpha: 0, duration: 1.3 }, 0.25)
        .from('.hero__phone img', { y: 180, rotateY: -38, rotateX: 14, rotateZ: 5, z: -260, autoAlpha: 0, duration: 1.5 }, 0.35)
        .from('.hero__leaf img', { rotate: -18, scale: 0.7, autoAlpha: 0, transformOrigin: '50% 100%', duration: 1.3 }, 0.6)
        .from('.hero__tile', { scale: 0.2, autoAlpha: 0, duration: 1.1, stagger: 0.12, ease: 'back.out(1.7)' }, 0.8)
        .from('.hero__sign', { autoAlpha: 0, x: 20, duration: 0.7 }, 1.1);
    }

    /* ---------- Парение плиток ---------- */
    $$('[data-float]').forEach((el, i) => {
      const t = gsap.to(el, { y: i % 2 ? 14 : -14, rotate: i % 2 ? 4 : -4, duration: 3 + (i % 3) * 0.7, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true });
      ScrollTrigger.create({ trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', onToggle: s => s.isActive ? t.play() : t.pause() });
    });

    /* ---------- Параллакс слоев ---------- */
    $$('[data-depth]').forEach(el => {
      const d = parseFloat(el.dataset.depth) * (desk ? 1 : 0.45), hero = !!el.closest('.hero');
      gsap.fromTo(el, { y: hero ? 0 : d * 420 }, {
        y: hero ? -d * 520 : -d * 420, ease: 'none',
        scrollTrigger: { trigger: el.closest('section'), start: hero ? 'top top' : 'top bottom', end: 'bottom top', scrub: desk ? 0.8 : true }
      });
    });

    /* ---------- Глубина сцены от курсора ---------- */
    if (desk && fine) {
      const scene = $('.hero__scene');
      const parts = [['.hero__phone picture', 14, 9], ['.hero__mac picture', -8, 0], ['.hero__tile--main', 30, 0], ['.hero__tile--top', 40, 0]].map(([s, k, r]) => {
        const el = $(s); return { k, r, x: gsap.quickTo(el, 'x', { duration: 0.9, ease: EASE }), ry: r ? gsap.quickTo(el, 'rotationY', { duration: 0.9, ease: EASE }) : null };
      });
      const mv = e => { const n = e.clientX / innerWidth - 0.5; parts.forEach(p => { p.x(n * p.k); if (p.ry) p.ry(n * p.r); }); };
      $('.hero').addEventListener('pointermove', mv);
      off.push(() => $('.hero').removeEventListener('pointermove', mv));
      gsap.set(scene, { perspective: 1400 });
    }

    /* ---------- Заголовки секций ---------- */
    $$('[data-split]').forEach(el => {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
        onSplit: self => gsap.from(self.lines, { yPercent: 105, duration: 0.95, stagger: 0.09, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } })
      });
    });

    /* ---------- Появление групп ---------- */
    const rise = (targets, trigger, o = {}) => $(trigger) && gsap.from(targets, { y: 46, autoAlpha: 0, duration: 0.85, stagger: 0.1, ease: EASE, scrollTrigger: { trigger, start: 'top 80%', once: true }, ...o });
    if (desk) {
      rise('.zig__item', '.zig', { stagger: 0.14 });
      gsap.from('.orb__obj', { scale: 0.4, y: 40, duration: 0.9, stagger: 0.14, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.zig', start: 'top 74%', once: true } });
      gsap.fromTo('.zig__lines path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', stagger: 0.25, scrollTrigger: { trigger: '.zig', start: 'top 78%', end: 'top 25%', scrub: 0.6 } });
      rise('.route__col--l li', '.route__grid', { x: -50, y: 0, stagger: 0.12 });
      rise('.route__col--r li', '.route__grid', { x: 50, y: 0, stagger: 0.12 });
      rise('.quad--none, .exams .quad li', '.exams .quad');
      rise('.start .quad li', '.start .quad');
      gsap.from('.ribbon .col', { x: 160, rotate: 3, autoAlpha: 0, duration: 1, stagger: 0.08, ease: EASE, scrollTrigger: { trigger: '.ribbon', start: 'top 82%', once: true } });
      gsap.from('.plan', { y: 120, rotateX: -16, transformPerspective: 1200, transformOrigin: '50% 100%', autoAlpha: 0, duration: 1, stagger: 0.13, ease: EASE, scrollTrigger: { trigger: '.plans', start: 'top 80%', once: true } });
    } else {
      $$('.zig__item, .inside__cards, .route__col li, .plan, .quad li').forEach(el => gsap.from(el, { y: 28, autoAlpha: 0, duration: 0.6, ease: EASE, scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
    }

    /* ---------- Дуги между секциями ---------- */
    $$('[data-arc]').forEach(a => gsap.fromTo(a, { scaleY: 1.9 }, { scaleY: 0.35, ease: 'none', scrollTrigger: { trigger: a, start: 'top bottom', end: 'top 15%', scrub: true } }));
    $$('[data-arc-top]').forEach(a => gsap.fromTo(a, { scaleY: 1.7 }, { scaleY: 0.2, ease: 'none', scrollTrigger: { trigger: a, start: 'top bottom', end: 'top 20%', scrub: true } }));

    /* ---------- Лента из телефона и кольцо ---------- */
    gsap.from('.numbers__phone img', { y: 90, rotate: 7, scale: 0.9, ease: 'none', scrollTrigger: { trigger: '.numbers__scene', start: 'top bottom', end: 'center center', scrub: desk ? 0.8 : true } });
    gsap.to('.seal__ring', { rotate: 200, ease: 'none', transformOrigin: '50% 50%', scrollTrigger: { trigger: '.numbers', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });

    /* ---------- Счетчики ---------- */
    $$('[data-count]').forEach(el => {
      const end = +el.dataset.count, o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true }, onStart: () => { el.style.minWidth = el.offsetWidth + 'px'; }, onUpdate: () => { el.textContent = Math.round(o.v); }, onComplete: () => { el.textContent = end; el.style.minWidth = ''; } });
    });

    /* ---------- Лист маршрута ---------- */
    gsap.fromTo('[data-sheet]', { rotate: 9, y: 80 }, { rotate: 2.4, y: 0, ease: 'none', scrollTrigger: { trigger: '.route__grid', start: 'top bottom', end: 'center center', scrub: desk ? 0.8 : true } });
    gsap.fromTo('.route__fern', { rotate: -14 }, { rotate: 6, ease: 'none', transformOrigin: '20% 100%', scrollTrigger: { trigger: '.route__grid', start: 'top bottom', end: 'bottom top', scrub: 1 } });

    /* ---------- Магнитные кнопки ---------- */
    if (fine) $$('.btn').forEach(b => {
      const x = gsap.quickTo(b, 'x', { duration: 0.45, ease: EASE }), y = gsap.quickTo(b, 'y', { duration: 0.45, ease: EASE });
      const sp = $('span', b), sx = gsap.quickTo(sp, 'x', { duration: 0.6, ease: EASE });
      const mv = e => { const r = b.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2; x(dx * 0.16); y(dy * 0.26); sx(dx * 0.07); };
      const lv = () => { x(0); y(0); sx(0); };
      b.addEventListener('pointermove', mv); b.addEventListener('pointerleave', lv);
      off.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); });
    });

    return () => off.forEach(f => f());
  });

  addEventListener('load', () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
})();
