/* Alterna: данные из config.js и анимация на GSAP */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const root = document.documentElement;

  /* ---------- данные ---------- */
  const cfg = window.SITE;
  if (cfg) {
    $$('[data-buy]').forEach((a) => { a.href = cfg.buy; });
    $$('[data-price]').forEach((e) => { e.textContent = cfg.price; });
    $$('[data-contact]').forEach((a) => { a.href = cfg.contact; });
    $$('[data-channel]').forEach((a) => { a.href = cfg.channel; });
  }

  /* ---------- кнопки покупки ведут к тарифу ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href="#price"]');
    if (!a || root.classList.contains('lenis')) return;
    e.preventDefault();
    $('#price').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  /* ---------- точки карусели на телефоне ---------- */
  const strip = $('.features');
  const dots = $('.inside__dots');
  if (strip && dots) {
    const cards = $$('.feature', strip);
    dots.innerHTML = cards.map((_, i) => '<i' + (i ? '' : ' class="on"') + '></i>').join('');
    const marks = $$('i', dots);
    let tick = false;
    strip.addEventListener('scroll', () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        tick = false;
        const mid = strip.scrollLeft + strip.clientWidth / 2;
        let best = 0; let dist = Infinity;
        cards.forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = i; } });
        marks.forEach((m, i) => m.classList.toggle('on', i === best));
      });
    }, { passive: true });
  }

  /* ---------- экраны платформы: стрелки и счётчик ---------- */
  const row = $('.shots__row');
  if (row) {
    const items = $$('.shot', row);
    const go = $$('.shots__b');
    const lab = $('.shots__n b');
    let cur = 0;
    const paint = () => { lab.textContent = cur + 1; go[0].disabled = cur === 0; go[1].disabled = cur === items.length - 1; };
    const near = () => {
      const mid = row.getBoundingClientRect().left + row.clientWidth / 2;
      let best = 0; let dist = Infinity;
      items.forEach((it, i) => { const r = it.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < dist) { dist = d; best = i; } });
      if (best !== cur) { cur = best; paint(); }
    };
    row.addEventListener('scroll', () => requestAnimationFrame(near), { passive: true });
    go.forEach((b) => b.addEventListener('click', () => {
      const it = items[Math.max(0, Math.min(items.length - 1, cur + Number(b.dataset.go)))];
      row.scrollTo({ left: row.scrollLeft + it.getBoundingClientRect().left + it.offsetWidth / 2 - row.getBoundingClientRect().left - row.clientWidth / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));
    paint();
  }

  if (!window.gsap || !window.ScrollTrigger) { root.classList.add('ready'); $('.inside__panel').classList.add('no-pin'); root.classList.remove('js'); return; }

  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: 'power3.out' });
  ScrollTrigger.config({ ignoreMobileResize: true });

  const fontsReady = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]) : Promise.resolve();

  const mm = gsap.matchMedia();

  /* Закреплённая сцена нужна и при выключенной анимации: только мгновенная смена экранов */
  mm.add({
    desk: '(min-width: 900px)',
    phone: '(max-width: 899px)',
    calm: '(prefers-reduced-motion: reduce)',
    fine: '(hover: hover) and (pointer: fine)'
  }, (ctx) => {
    const { desk, phone, calm, fine } = ctx.conditions;
    const off = [];

    if (desk) insideScene(calm);
    if (calm) { root.classList.add('ready'); return undefined; }

    /* ---------- плавный скролл ---------- */
    if (desk && fine && window.Lenis) {
      const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, anchors: true });
      const raf = (t) => lenis.raf(t * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      off.push(() => { gsap.ticker.remove(raf); lenis.destroy(); gsap.ticker.lagSmoothing(500, 33); });
    }

    if (desk) heroDesktop(fine, off); else heroPhone();
    if (desk) { headings(); depth(); sections(); if (fine) magnet(off); } else phoneReveals();
    counters();
    return () => off.forEach((f) => f());
  });

  /* ================= HERO ================= */
  function heroDesktop(fine, off) {
    const hero = $('#hero');
    const lays = $$('.lay', hero);
    const foils = $$('.hero .foil');
    gsap.set('.hero__h>*,.hero__sub,.hero__cta,.who', { autoAlpha: 0 });
    root.classList.add('ready');

    /* предметы стартуют сразу, текст ждёт шрифт */
    const scene = gsap.timeline({ defaults: { duration: 1.5, ease: 'expo.out' } });
    scene
      .from('.lay--p1', { yPercent: 46, scale: 0.86, rotation: 12, transformOrigin: '50% 100%', opacity: 0 }, 0.35)
      .from('.lay--p2', { yPercent: 60, xPercent: -30, scale: 0.8, rotation: -16, opacity: 0 }, 0.5)
      .from('.lay--b-main', { yPercent: 130, rotation: 10, duration: 2.1 }, 0.25)
      .from('.lay--b-second', { yPercent: 170, rotation: -14, duration: 2.3 }, 0.35)
      .from('.lay--b-pearl', { yPercent: 150, rotation: 12, duration: 2.4 }, 0.45)
      .from('.lay--book', { xPercent: -90, rotation: -40, opacity: 0 }, 0.5)
      .from('.lay--f1', { xPercent: 80, yPercent: -30, rotation: 20, opacity: 0 }, 0.6)
      .from('.lay--f2', { xPercent: -70, yPercent: 40, rotation: -30, opacity: 0 }, 0.7)
      .from('.lay--i1,.lay--i2', { scale: 0, rotation: -90, duration: 1.1, ease: 'back.out(1.7)', stagger: 0.12 }, 1.05)
      .from('.lay--tag', { scale: 0, rotation: -30, transformOrigin: '50% 0%', duration: 1.1, ease: 'back.out(1.6)' }, 1.25)
      .from(foils, { x: () => gsap.utils.random(-260, 260), y: () => gsap.utils.random(-220, -60), scale: 0, rotation: () => gsap.utils.random(-300, 300), duration: 1.7, stagger: 0.04 }, 0.7);

    fontsReady.then(() => {
      const t = gsap.timeline({ defaults: { ease: 'expo.out' } });
      const a = SplitText.create('.hero__h1', { type: 'lines', mask: 'lines', linesClass: 'ln', aria: 'none' });
      const b = SplitText.create('.hero__h2', { type: 'lines', mask: 'lines', linesClass: 'ln', aria: 'none' });
      gsap.set('.hero__h1,.hero__h2', { autoAlpha: 1 });
      t.fromTo('.who', { autoAlpha: 0, y: -18, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: 'back.out(1.6)' }, 0)
        .fromTo('.hero__h>.script', { autoAlpha: 0, y: 26, rotation: -4 }, { autoAlpha: 1, y: 0, rotation: 0, duration: 1 }, 0.08)
        .from(a.lines, { yPercent: 115, duration: 1.15, stagger: 0.1 }, 0.16)
        .fromTo('.pill', { autoAlpha: 0, scaleX: 0.2 }, { autoAlpha: 1, scaleX: 1, duration: 0.95 }, 0.5)
        .from('.pill span', { opacity: 0, y: 14, duration: 0.6 }, 0.78)
        .from(b.lines, { yPercent: 115, duration: 1.05, stagger: 0.09 }, 0.62)
        .fromTo('.hero__sub', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.9)
        .fromTo('.hero__cta', { autoAlpha: 0, y: 34, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1, ease: 'back.out(1.5)' }, 1.0)
        .add(() => { a.revert(); b.revert(); });
    });

    /* дыхание предметов: внутренняя картинка, чтобы не спорить с параллаксом */
    const idle = gsap.timeline({ paused: true });
    [['.lay--b-main>*', 14, 2.4, 4.6], ['.lay--b-pearl>*', 18, -3, 5.4], ['.lay--b-second>*', 16, 3, 5], ['.lay--p1>*', 9, 0.7, 5.8], ['.lay--p2>*', 11, -1, 6.4], ['.lay--book>*', 10, 2, 5.6], ['.lay--tag>*', 7, 2, 4.4]].forEach(([s, y, r, d], i) => {
      idle.to(s, { y: -y, rotation: '+=' + r, duration: d, ease: 'sine.inOut', repeat: 40, yoyo: true }, 1.6 + i * 0.12);
    });
    ScrollTrigger.create({ trigger: hero, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? idle.play() : idle.pause()) });

    /* параллакс на скролл: каждый слой со своей глубиной */
    lays.concat(foils).forEach((el) => {
      const d = parseFloat(el.dataset.depth || 1);
      gsap.to(el, { y: -d * 90, ease: 'none', immediateRender: false, scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 } });
    });
    gsap.to('.hero__text', { y: 90, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 } });

    /* курсор двигает слои по x, чтобы не конфликтовать со скроллом по y */
    if (fine) {
      const movers = lays.map((el) => ({ d: parseFloat(el.dataset.depth || 1), x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }) }));
      const move = (e) => { const k = e.clientX / innerWidth - 0.5; movers.forEach((m) => m.x(-k * m.d * 26)); };
      scene.eventCallback('onComplete', () => hero.addEventListener('pointermove', move, { passive: true }));
      off.push(() => hero.removeEventListener('pointermove', move));
    }
  }

  function heroPhone() {
    root.classList.add('ready');
    gsap.from('.lay--p1', { yPercent: 16, duration: 1.2, ease: 'expo.out' });
    gsap.from('.lay--p2', { yPercent: 26, duration: 1.3, ease: 'expo.out' });
    gsap.from('.lay--b-main,.lay--b-pearl,.lay--b-second', { yPercent: 50, duration: 1.7, stagger: 0.08, ease: 'expo.out' });
    gsap.to('.lay--b-main,.lay--b-pearl', { y: -46, ease: 'none', scrollTrigger: { trigger: '.hero__scene', start: 'top 80%', end: 'bottom top', scrub: true } });
  }

  /* ================= Заголовки по строкам ================= */
  function headings() {
    fontsReady.then(() => {
      $$('.split').forEach((el) => {
        if (el.closest('#hero')) return;
        const shine = el.classList.contains('shine');
        SplitText.create(el, {
          type: 'lines', mask: 'lines', linesClass: 'ln', aria: 'none', autoSplit: true,
          onSplit(self) {
            if (shine) el.classList.add('is-split');
            return gsap.from(self.lines, { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
          }
        });
      });
      $$('.light').forEach((el) => gsap.from(el, { opacity: 0, y: 30, duration: 0.9, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
      ScrollTrigger.refresh();
    });
  }

  /* ================= Параллакс мелочей ================= */
  function depth() {
    $$('.foil').forEach((el) => {
      if (el.closest('#hero')) return;
      const d = parseFloat(el.dataset.depth || 1);
      gsap.fromTo(el, { y: 60 * d, rotation: -40 }, { y: -60 * d, rotation: 60, ease: 'none', scrollTrigger: { trigger: el.parentNode, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
    });
    gsap.fromTo('.ribbon img', { xPercent: -2.5 }, { xPercent: 2.5, ease: 'none', scrollTrigger: { trigger: '.ribbon', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
  }

  /* ================= Секции ================= */
  function sections() {
    const st = (trigger, start) => ({ trigger, start: start || 'top 78%', once: true });

    /* проблема: шары поднимаются из-под карточек */
    gsap.from('.duo__c .bl', { yPercent: 70, rotation: (i) => [-14, 14, 0][i], opacity: 0, duration: 1.6, ease: 'expo.out', stagger: 0.12, scrollTrigger: st('.duo', 'top 74%') });
    gsap.from('.duo__l', { x: -50, opacity: 0, duration: 1, scrollTrigger: st('.duo', 'top 66%') });
    gsap.from('.duo__r', { x: 50, opacity: 0, duration: 1, scrollTrigger: st('.duo', 'top 66%') });
    gsap.from('.pain', { y: 70, opacity: 0, duration: 0.9, stagger: 0.1, scrollTrigger: st('.pains', 'top 88%') });
    gsap.to('.duo__c', { y: -36, ease: 'none', scrollTrigger: { trigger: '.duo', start: 'top 30%', end: 'bottom top', scrub: 0.8 } });

    /* путь: карточка садится на место, ярлык выезжает из-под неё, устройство живёт глубже */
    $$('.step').forEach((s) => {
      const tl = gsap.timeline({ scrollTrigger: st(s, 'top 80%') });
      tl.from($('.step__card', s), { y: 90, scale: 0.95, opacity: 0, duration: 1, ease: 'expo.out' }, 0)
        .from($('.step__tab', s), { xPercent: 105, duration: 0.7, ease: 'back.out(1.4)' }, 0.45)
        .from($$('.dots li', s), { x: -18, opacity: 0, duration: 0.6, stagger: 0.07 }, 0.35)
        .from($$('.step__v>*', s), { yPercent: 26, rotation: 8, opacity: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out' }, 0.2);
      gsap.fromTo($('.step__v', s), { y: 26 }, { y: -26, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
    });

    gsap.fromTo('.iso__img', { scale: 1.12, yPercent: 3 }, { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.iso', start: 'top bottom', end: 'bottom 70%', scrub: 0.8 } });

    /* экзамены: MacBook выезжает из карточки, надпись едет за скроллом */
    gsap.from('.exams__mac', { yPercent: 24, scale: 0.9, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: st('.exams__card', 'top 70%') });
    gsap.fromTo('.exams__bg .script', { xPercent: 12 }, { xPercent: -18, ease: 'none', scrollTrigger: { trigger: '.exams', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
    gsap.from('.exams__list li', { y: 50, opacity: 0, duration: 0.8, stagger: 0.08, scrollTrigger: st('.exams__list', 'top 92%') });

    gsap.from('.cell', { y: 80, opacity: 0, duration: 0.95, stagger: 0.09, scrollTrigger: st('.bento', 'top 80%') });
    gsap.from('.cell__mug', { yPercent: 40, rotation: 14, duration: 1.4, ease: 'back.out(1.4)', scrollTrigger: st('.cell--b', 'top 70%') });

    /* автор */
    gsap.from('.notch__obj', { y: -90, scale: 0.3, rotation: -40, opacity: 0, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: st('.author', 'top 80%') });
    gsap.from('.author__ph', { x: -80, rotation: -6, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: st('.author__g', 'top 78%') });
    gsap.from('.author__ph .tagcard', { scale: 0, duration: 0.9, ease: 'back.out(1.7)', scrollTrigger: st('.author__g', 'top 62%') });
    gsap.from('.author__t>*', { y: 34, opacity: 0, duration: 0.8, stagger: 0.08, scrollTrigger: st('.author__g', 'top 74%') });
    $$('.au-obj').forEach((el, i) => gsap.fromTo(el, { y: 50 + i * 20 }, { y: -50 - i * 20, ease: 'none', scrollTrigger: { trigger: '.author', start: 'top bottom', end: 'bottom top', scrub: 0.8 } }));

    gsap.from('.shots', { y: 80, opacity: 0, duration: 1, scrollTrigger: st('.shots', 'top 84%') });

    /* отзывы: стопка раскрывается */
    const cards = $$('.rcard');
    gsap.from(cards.slice(0, 3), { x: (i) => [340, 0, -340][i], y: 130, rotation: (i) => [-10, 0, 10][i], scale: 0.9, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: 0.05, scrollTrigger: st('.tri', 'top 76%') });
    cards.slice(3).forEach((c) => gsap.from(c, { y: 90, opacity: 0, duration: 1, scrollTrigger: st(c, 'top 86%') }));
    [['.rv-obj--pencil', -70], ['.rv-obj--ring', -120], ['.rv-obj--mug', -90], ['.rv-obj--f1', -140]].forEach(([s, y]) => gsap.fromTo(s, { y: -y * 0.6 }, { y: y * 0.6, ease: 'none', scrollTrigger: { trigger: '.reviews', start: 'top bottom', end: 'bottom top', scrub: 0.8 } }));

    gsap.from('.pcard', { y: 80, opacity: 0, duration: 1, stagger: 0.1, scrollTrigger: st('.price', 'top 80%') });
    gsap.from('.pcard__b', { yPercent: 50, rotation: 16, duration: 1.7, ease: 'expo.out', scrollTrigger: st('.price', 'top 66%') });
    gsap.from('.pcard__p', { yPercent: 22, duration: 1.4, ease: 'expo.out', scrollTrigger: st('.price', 'top 66%') });
    gsap.from('.faq details', { y: 36, opacity: 0, duration: 0.7, stagger: 0.06, scrollTrigger: st('.faq', 'top 78%') });

    /* финал */
    const fin = gsap.timeline({ scrollTrigger: st('.final', 'top 62%'), defaults: { ease: 'expo.out', duration: 1.4 } });
    fin.from('.fin--p', { yPercent: 50, rotation: 10 }, 0)
      .from('.fin--b1,.fin--b2', { yPercent: 120, stagger: 0.12, duration: 1.9 }, 0)
      .from('.fin--book', { xPercent: -90, rotation: -30 }, 0.1)
      .from('.fin--f1', { xPercent: -70, rotation: -20 }, 0.2)
      .from('.fin--f2', { xPercent: 70, rotation: 20 }, 0.2)
      .from('.fin--i1,.fin--i2', { scale: 0, rotation: -80, ease: 'back.out(1.7)', stagger: 0.1, duration: 1 }, 0.6)
      .from('.final__t .script,.final__note', { opacity: 0, y: 24, duration: 0.8, stagger: 0.3 }, 0.2)
      .from('.final__cta .btn', { scale: 0.8, opacity: 0, duration: 0.9, ease: 'back.out(1.8)' }, 0.6)
      .from('.arr', { y: -16, opacity: 0, duration: 0.7, stagger: 0.1 }, 1);
  }

  /* ================= Закреплённая сцена ================= */
  function insideScene(calm) {
    const panel = $('.inside__panel');
    const feats = $$('.feature', panel);
    const shots = $$('.st-phone .phone__scr img', panel);
    const pads = $$('.st-ipad', panel);
    const num = $('.js-num', panel);
    const n = feats.length;
    const phones = shots.length;
    gsap.set(feats, { autoAlpha: (i) => (i ? 0 : 1) });
    gsap.set(shots, { yPercent: (i) => (i ? 101 : 0) });
    gsap.set('.st-phone', { yPercent: -50, y: 0 });
    gsap.set(pads, { autoAlpha: 0, yPercent: -50, y: 0 });

    const tl = gsap.timeline({
      defaults: { ease: calm ? 'none' : 'power2.inOut', duration: calm ? 0.01 : 1 },
      scrollTrigger: {
        trigger: '.inside', start: 'top 20px', end: '+=' + n * 560, pin: true, scrub: calm ? true : 0.5, anticipatePin: 1,
        onUpdate(s) { num.textContent = Math.min(n, Math.floor(s.progress * n * 0.999) + 1); }
      }
    });
    for (let i = 1; i < n; i++) {
      const at = i * 1.6 - 0.6;
      const prev = feats[i - 1]; const cur = feats[i];
      tl.to(prev, { autoAlpha: 0, y: -46, duration: calm ? 0.01 : 0.45, ease: 'power2.in' }, at)
        .fromTo(cur, { autoAlpha: 0, y: 56 }, { autoAlpha: 1, y: 0, duration: calm ? 0.01 : 0.55, ease: 'power2.out' }, at + 0.45);
      if (i < phones) {
        tl.to(shots[i - 1], { yPercent: -28 }, at).to(shots[i], { yPercent: 0 }, at);
        if (!calm) tl.to('.st-phone', { rotation: i % 2 ? 2.4 : -1.6 }, at);
      } else {
        const k = i - phones;
        if (k === 0) tl.to('.st-phone', { xPercent: 130, rotation: 22, autoAlpha: 0 }, at);
        else tl.to(pads[k - 1], { xPercent: 70, rotation: 10, autoAlpha: 0 }, at);
        tl.fromTo(pads[k], { autoAlpha: 0, xPercent: calm ? 0 : -24, rotation: calm ? 0 : -10, scale: calm ? 1 : 0.86 }, { autoAlpha: 1, xPercent: 0, rotation: -3, scale: 1 }, at);
      }
    }
    tl.to('.inside__bar i', { scaleX: 1, ease: 'none', duration: tl.duration() }, 0);
    if (!calm) {
      tl.fromTo('.st-balloon', { y: 60 }, { y: -90, ease: 'none', duration: tl.duration() }, 0)
        .fromTo('.st-ic--1', { y: 30 }, { y: -40, ease: 'none', duration: tl.duration() }, 0)
        .fromTo('.st-ic--2', { y: 40 }, { y: -60, ease: 'none', duration: tl.duration() }, 0)
        .fromTo('.st-bub', { y: 50, rotation: -8 }, { y: -50, rotation: 10, ease: 'none', duration: tl.duration() }, 0);
    }
    tl.to({}, { duration: 0.6 });
  }

  /* ================= Телефон: лёгкие проявления ================= */
  function phoneReveals() {
    $$('.pain,.step__card,.cell,.rcard,.pcard,.exams__list li,.duo__l,.duo__r,.author__ph,.author__t').forEach((el) => {
      gsap.from(el, { y: 34, opacity: 0, duration: 0.7, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });
    gsap.from('.duo__c .bl', { yPercent: 40, duration: 1.2, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.duo__c', start: 'top 82%', once: true } });
    gsap.from('.fin--b1,.fin--b2', { yPercent: 40, duration: 1.3, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.final__scene', start: 'top 90%', once: true } });
  }

  /* ================= Счётчики ================= */
  function counters() {
    $$('[data-count]').forEach((el) => {
      const end = parseInt(el.dataset.count, 10);
      const o = { v: 0 };
      gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', snap: { v: 1 }, onUpdate: () => { el.textContent = o.v; }, onStart: () => { el.textContent = '0'; }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
  }

  /* ================= Магнитные кнопки ================= */
  function magnet(off) {
    $$('.btn').forEach((b) => {
      const face = $('.btn__t', b);
      const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' });
      const y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
      const fx = gsap.quickTo(face, 'x', { duration: 0.6, ease: 'power3' });
      const move = (e) => {
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2); const dy = e.clientY - (r.top + r.height / 2);
        x(dx * 0.16); y(dy * 0.22); fx(dx * 0.06);
      };
      const leave = () => { x(0); y(0); fx(0); };
      b.addEventListener('pointermove', move); b.addEventListener('pointerleave', leave);
      off.push(() => { b.removeEventListener('pointermove', move); b.removeEventListener('pointerleave', leave); });
    });
  }

  addEventListener('load', () => ScrollTrigger.refresh());
})();
