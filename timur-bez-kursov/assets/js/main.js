/* Alterna: поведение и движение. Анимируются только transform и opacity. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cfg = window.SITE || {};
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = !reduce && window.gsap && window.ScrollTrigger && window.SplitText;
  let lenis = null;

  /* ссылки и цена из config.js, метки рекламы уходят в ссылку оплаты */
  const utm = [...new URLSearchParams(location.search)].filter(([k]) => /^(utm_|yclid|fbclid|gclid|ttclid)/.test(k));
  const withUtm = (url) => { const u = new URL(url); utm.forEach(([k, v]) => u.searchParams.set(k, v)); return u.href; };
  if (cfg.buy) $$('[data-buy]').forEach((a) => { a.href = withUtm(cfg.buy); });
  if (cfg.whatsapp) $$('[data-wa]').forEach((a) => { a.href = cfg.whatsapp; });
  if (cfg.telegram) $$('[data-tg]').forEach((a) => { a.href = cfg.telegram; });
  if (cfg.price) $$('[data-price]').forEach((n) => { n.textContent = cfg.price; });

  /* первый экран под источник трафика: ?h=serialy и так далее, тексты лежат в config.js */
  const own = Object.prototype.hasOwnProperty, key = new URLSearchParams(location.search).get('h') || '';
  const lead = cfg.headlines && own.call(cfg.headlines, key) ? cfg.headlines[key] : null;
  if (lead) {
    $('[data-h-hand]').textContent = lead[0];
    const p = $('[data-h-lead]');
    p.textContent = '';
    lead[1].split('*').forEach((t, i) => { if (t) { const n = document.createElement(i % 2 ? 'b' : 'span'); n.textContent = t; p.append(n); } });
  }

  /* якоря */
  const topOf = (t) => { let s = -16; for (let n = t; n; n = n.offsetParent) s += n.offsetTop; return Math.max(0, Math.round(s)); };
  const go = (hash) => {
    const t = hash === '#top' ? document.body : $(hash);
    if (!t) return;
    /* место считаем по раскладке: панели появляются с масштабом, и их видимые границы в этот момент меньше */
    const y = () => topOf(t);
    let busy = true;
    const stop = () => { busy = false; };
    ['touchstart', 'wheel', 'keydown'].forEach((k) => addEventListener(k, stop, { once: true, passive: true }));
    /* картинки по пути могли догрузиться и сдвинуть блок, поэтому в конце один раз сверяемся */
    const fix = () => { if (busy && Math.abs(scrollY - y()) > 4) { busy = false; lenis ? lenis.scrollTo(y(), { duration: 0.4 }) : scrollTo({ top: y(), behavior: reduce ? 'auto' : 'smooth' }); } };
    if (lenis) lenis.scrollTo(y(), { duration: 1.3, onComplete: fix });
    else { addEventListener('scrollend', fix, { once: true }); scrollTo({ top: y(), behavior: reduce ? 'auto' : 'smooth' }); }
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    const dlg = a.closest('dialog');
    if (dlg) dlg.close();
    go(a.getAttribute('href'));
  });

  /* просмотр скриншота */
  const shot = $('#shot');
  const pause = (d) => { d.showModal(); if (lenis) lenis.stop(); };
  [shot].forEach((d) => {
    d.addEventListener('close', () => lenis && lenis.start());
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  });
  $$('[data-shot]').forEach((b) => b.addEventListener('click', () => { $('img', shot).src = b.dataset.shot; pause(shot); }));

  /* вкладки отзывов */
  const tabs = $$('[role=tab]');
  const pick = (t) => {
    tabs.forEach((x) => {
      const on = x === t, p = document.getElementById(x.getAttribute('aria-controls'));
      x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; p.hidden = !on;
      if (on) { p.scrollLeft = 0; if (motion) gsap.fromTo($$('.rv', p), { x: 90, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' }); }
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', (e) => { if (/Arrow(Left|Right)/.test(e.key)) { const n = tabs[(i + 1) % tabs.length]; n.focus(); pick(n); } });
  });

  /* стрелки лент и перетаскивание мышью */
  $$('.ar').forEach((b) => b.addEventListener('click', () => {
    const rail = b.dataset.for === 'rail' ? $('.rail:not([hidden])') : $('#' + b.dataset.for);
    const card = $('.card, .rv, .sm', rail);
    rail.scrollBy({ left: b.dataset.dir * (card.offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth' });
  }));
  $$('.rail').forEach((r) => {
    let x0 = null, s0 = 0;
    r.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !e.target.closest('button')) { x0 = e.clientX; s0 = r.scrollLeft; } });
    addEventListener('pointermove', (e) => { if (x0 !== null) { r.style.scrollSnapType = 'none'; r.scrollLeft = s0 - (e.clientX - x0); } });
    addEventListener('pointerup', () => { if (x0 !== null) { x0 = null; r.style.scrollSnapType = ''; } });
  });

  /* вопросы: открыт один, соседи съезжают через transform */
  const qs = $$('.q');
  qs.forEach((q) => $('button', q).addEventListener('click', () => {
    const before = qs.map((x) => x.getBoundingClientRect().top);
    const open = !q.classList.contains('is-open');
    qs.forEach((x) => {
      const on = x === q && open;
      x.classList.toggle('is-open', on);
      $('button', x).setAttribute('aria-expanded', on);
      $('.q-a', x).hidden = !on;
    });
    if (!motion) return;
    qs.forEach((x, i) => gsap.fromTo(x, { y: before[i] - (x.getBoundingClientRect().top - gsap.getProperty(x, 'y')) }, { y: 0, duration: 0.5, ease: 'power3.out', overwrite: true }));
    if (open) gsap.fromTo($('.q-a p', q), { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, delay: 0.06, ease: 'power2.out' });
    ScrollTrigger.refresh();
  }));


  /* слово-конструктор: каждая деталь меняет смысл */
  const mk = $('[data-mk]');
  if (mk) {
    const parts = $$('button', mk), word = $('[data-mk-w]'), mean = $('[data-mk-m]'), fut = $('b', parts[2]);
    const steps = [['gel', 'приходи'], ['gelme', 'не приходи'], ['gelmeyecek', 'он не придёт'], ['gelmeyeceğim', 'я не приду']];
    let n = 3, timer = 0;
    const set = (k) => {
      n = k;
      parts.forEach((b, i) => b.setAttribute('aria-pressed', i <= k));
      fut.textContent = k > 2 ? 'yeceğ' : 'yecek'; /* k между гласными смягчается */
      [word.textContent, mean.textContent] = steps[k];
      if (motion) gsap.fromTo([word, mean], { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power3.out', overwrite: true });
    };
    parts.forEach((b, i) => b.addEventListener('click', () => { clearTimeout(timer); set(i === n && i ? i - 1 : i); }));
    if (motion) {
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const play = (k) => { set(k); if (k < 3) timer = setTimeout(play, 1100, k + 1); };
        play(0);
      }, { threshold: 0.9 });
      io.observe(mk);
    }
  }

  if (!motion) return;

  /* движение */
  clearTimeout(window.__anim);
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: 'power3.out' });
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* рукописные строки: буквы пишутся по одной, для чтения с экрана остается целая фраза */
  const hand = (el) => {
    const text = el.textContent;
    el.innerHTML = `<span class="vh">${text}</span><span aria-hidden="true">${text}</span>`;
    return new SplitText(el.lastChild, { type: 'words,chars', aria: 'none' }).chars;
  };
  const write = (chars, vars = {}) => gsap.from(chars, { opacity: 0, y: 24, scale: 0.5, rotation: (i) => (i % 2 ? 16 : -14), transformOrigin: '20% 90%', duration: 0.5, ease: 'back.out(2.2)', stagger: 0.028, ...vars });

  const start = () => {
    /* страницу открыли по якорю или с середины: строим сцены от верха и возвращаемся на место */
    const y0 = scrollY;
    if (y0) scrollTo({ top: 0, behavior: 'instant' });
    const mm = gsap.matchMedia();
    const D = '(min-width:1000px)', M = '(max-width:999px)';

    /* первый экран */
    const heroHand = hand($('.hero [data-hand]'));
    root.classList.add('ready');
    gsap.timeline()
      .from('.hero .ln-i', { yPercent: 118, duration: 0.95, stagger: 0.1, ease: 'power4.out' })
      .add(write(heroHand), 0.38)
      .from('.hero .seal', { scale: 0, rotation: -160, duration: 0.8, ease: 'back.out(1.7)' }, 0.45)
      .from('.hero .seal-w small', { opacity: 0, x: -14, duration: 0.5 }, 0.7)
      .from('.hero .lead, .hero .btn, .hero .cta-n', { opacity: 0, y: 26, duration: 0.7, stagger: 0.08 }, 0.55)
      .from('.sc-hero use', { opacity: 0, scale: 0.72, rotation: -16, transformOrigin: '0% 30%', duration: 1.2 }, 0.1)
      .from('.ph img', { opacity: 0, y: 260, z: -420, rotationX: 38, rotationY: (i) => (i ? 26 : -26), duration: 1.25, stagger: 0.12 }, 0.12)
      .from('.hero .tag-de, .hero .wave', { opacity: 0, scale: 0.4, duration: 0.6, stagger: 0.12, ease: 'back.out(2)' }, 1.0)
      .from('.hero-flag', { opacity: 0, x: 90, y: 60, rotation: 24, duration: 1 }, 0.6);

    /* заголовки секций */
    $$('main h2').forEach((h) => {
      const st = { trigger: h, start: 'top 84%', end: 'bottom top', once: true };
      const lines = $$('.l:not(.hand)', h);
      if (lines.length) SplitText.create(lines, { type: 'lines', mask: 'lines', linesClass: 'sl', aria: 'none', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 115, duration: 0.9, stagger: 0.08, ease: 'power4.out', scrollTrigger: st }) });
      $$('[data-hand]', h).forEach((el) => write(hand(el), { delay: 0.18, scrollTrigger: st }));
      const tile = $('.tile', h);
      if (tile) gsap.from(tile, { scale: 0, rotation: -90, duration: 0.7, delay: 0.3, ease: 'back.out(2)', scrollTrigger: st });
    });

    /* стык секций: панель подъезжает и раскрывается, как лист на стол */
    $$('.panel:not(.hero)').forEach((p) => gsap.fromTo(p, { scale: 0.93, y: 70 }, { scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'top 40%', scrub: true } }));
    gsap.from('.say-p, .more', { opacity: 0, y: 30, duration: 0.8, stagger: 0.1, scrollTrigger: { trigger: '.say-p', start: 'top 88%', end: 'bottom top', once: true } });

    /* счетчики */
    $$('[data-count]').forEach((n) => {
      const o = { v: 0 }, to = +n.dataset.count;
      gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: n, start: 'top 90%', end: 'bottom top', once: true }, onUpdate: () => { n.textContent = Math.round(o.v); } });
    });

    /* мысли и ответы */
    $$('.th').forEach((t) => {
      const st = { trigger: t, start: 'top 84%', end: 'bottom top', once: true };
      gsap.timeline({ scrollTrigger: st })
        .from($('.b-q', t), { opacity: 0, x: -50, scale: 0.86, transformOrigin: '0% 100%', duration: 0.6, ease: 'back.out(1.5)' })
        .from($('.b-a', t), { opacity: 0, x: 50, scale: 0.86, transformOrigin: '100% 100%', duration: 0.6, ease: 'back.out(1.5)' }, 0.32);
    });

    mm.add(D, () => {
      /* плавный скролл */
      lenis = new Lenis({ lerp: 0.11 });
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);

      /* глубина первого экрана: мышь двигает слои, скролл разводит их */
      const hero = $('.hero');
      const layers = $$('[data-depth]', hero).map((el) => ({ d: +el.dataset.depth, x: gsap.quickTo(el, 'x', { duration: 0.9 }), y: gsap.quickTo(el, 'y', { duration: 0.9 }), el }));
      const move = (e) => { const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5; layers.forEach((l) => { l.x(-nx * l.d); l.y(-ny * l.d * 0.7); }); };
      hero.addEventListener('pointermove', move);
      layers.forEach((l) => gsap.to(l.el, { yPercent: -l.d * 0.55, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } }));

      /* росчерки и карта живут в своем темпе */
      $$('.scribble:not(.sc-hero)').forEach((s) => gsap.fromTo(s, { yPercent: 9, rotation: -5 }, { yPercent: -9, rotation: 4, ease: 'none', scrollTrigger: { trigger: s.parentNode, start: 'top bottom', end: 'bottom top', scrub: 0.6 } }));
      gsap.fromTo('[data-map]', { yPercent: 7, scale: 0.94 }, { yPercent: -7, scale: 1.04, ease: 'none', scrollTrigger: { trigger: '.say', start: 'top bottom', end: 'bottom top', scrub: true } });

      /* карточки: предмет ложится на стол */
      const cards = $$('.card'), tilt = (el) => (el.closest('.c-plan') ? -8 : 0);
      gsap.set(cards, { opacity: 0, y: 80 });
      ScrollTrigger.batch(cards, { start: 'top 88%', end: 'bottom top', once: true, onEnter: (b) => {
        gsap.to(b, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, overwrite: true });
        gsap.fromTo(b.map((c) => $('.card-i', c)), { y: 50, scale: 1.16, rotation: (i, el) => tilt(el) + 7 }, { y: 0, scale: 1, rotation: (i, el) => tilt(el), duration: 1.1, stagger: 0.09, ease: 'power4.out' });
      } });
      cards.forEach((c) => { const i = $('.card-i', c); c.addEventListener('pointerenter', () => gsap.to(i, { y: -10, rotation: tilt(i) - 2, duration: 0.6 })); c.addEventListener('pointerleave', () => gsap.to(i, { y: 0, rotation: tilt(i), duration: 0.8, ease: 'elastic.out(1,.6)' })); });

      /* закрепленная сцена: экран в телефоне меняется при скролле */
      const st = $$('.st'), sc = $$('.st-sc'), bars = $$('.bars i'), num = $('[data-stepn]'), n = st.length;
      let cur = 0;
      const show = (i) => {
        if (i === cur) return;
        const dir = i > cur ? 1 : -1, a = cur; cur = i;
        gsap.killTweensOf([...st, ...sc, num]);
        st.forEach((x, k) => gsap.set(x, { autoAlpha: k === a ? 1 : 0, y: 0 }));
        sc.forEach((x, k) => gsap.set(x, { visibility: k === a || k === i ? 'visible' : 'hidden', zIndex: k === i ? 2 : 1, yPercent: 0, scale: 1 }));
        gsap.to(st[a], { autoAlpha: 0, y: -34 * dir, duration: 0.28, ease: 'power2.in' });
        gsap.fromTo(st[i], { autoAlpha: 0, y: 46 * dir }, { autoAlpha: 1, y: 0, duration: 0.55, delay: 0.18 });
        gsap.fromTo(sc[i], { yPercent: 101 * dir }, { yPercent: 0, duration: 0.65, ease: 'power3.inOut' });
        gsap.to(sc[a], { yPercent: -24 * dir, duration: 0.65, ease: 'power3.inOut' });
        gsap.fromTo('.st-phs', { rotation: 2.2 * dir }, { rotation: 0, duration: 1, ease: 'elastic.out(1,.55)' });
        num.textContent = i + 1;
        gsap.fromTo(num, { y: 18 * dir, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });
      };
      const pin = ScrollTrigger.create({ trigger: '.path-pin', start: 'center center', end: () => `+=${innerHeight * 0.62 * n}`, pin: true, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: (s) => {
        const p = s.progress * n;
        bars.forEach((b, k) => gsap.set(b, { scaleX: Math.max(0, Math.min(1, p - k)) }));
        show(Math.min(n - 1, Math.floor(p)));
      } });

      /* ноутбук, карандаш, ленты, билет, финал */
      gsap.fromTo('.exam-mac', { x: 260, rotation: 5 }, { x: 0, rotation: 0, ease: 'none', scrollTrigger: { trigger: '.exam', start: 'top 85%', end: 'center 55%', scrub: 0.5 } });
      gsap.fromTo('.exam-pen', { y: 160, rotation: 22 }, { y: 0, rotation: -11, ease: 'none', scrollTrigger: { trigger: '.exam', start: 'top 60%', end: 'bottom 90%', scrub: 0.5 } });
      gsap.from('.n', { opacity: 0, y: 70, scale: 0.94, duration: 0.8, stagger: 0.07, scrollTrigger: { trigger: '.bento', start: 'top 82%', end: 'bottom top', once: true } });
      gsap.fromTo('.rvs', { x: 240 }, { x: 0, ease: 'none', scrollTrigger: { trigger: '.revs', start: 'top 75%', end: 'top 5%', scrub: 0.6 } });
      gsap.fromTo('.who-p img', { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.who', start: 'top bottom', end: 'center center', scrub: true } });
      gsap.from('.who-t>p, .who-f li, .who-x figure', { opacity: 0, y: 40, duration: 0.8, stagger: 0.07, scrollTrigger: { trigger: '.who-t', start: 'top 72%', end: 'bottom top', once: true } });
      gsap.timeline({ scrollTrigger: { trigger: '.tk', start: 'top 80%', end: 'bottom top', once: true } })
        .from('.tk-l', { x: 120, opacity: 0, duration: 0.8 }).from('.tk-r', { x: -120, opacity: 0, duration: 0.8 }, 0)
        .from('.code', { scaleY: 0, transformOrigin: '50% 0%', duration: 0.7 }, 0.35).from('.tk-p', { scale: 0.5, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, 0.45);
      gsap.from('.tk3>div', { opacity: 0, y: 60, duration: 0.8, stagger: 0.09, scrollTrigger: { trigger: '.tk3', start: 'top 88%', end: 'bottom top', once: true } });
      gsap.from('.q', { opacity: 0, y: 60, duration: 0.7, stagger: 0.07, scrollTrigger: { trigger: '.qs', start: 'top 80%', end: 'bottom top', once: true } });
      gsap.fromTo('.end-v img', { x: (i) => [190, 0, -190][i], y: 220, rotation: 0 }, { x: 0, y: 0, rotation: (i) => [-12, -1, 11][i], ease: 'none', scrollTrigger: { trigger: '.end', start: 'top 80%', end: 'center 60%', scrub: 0.5 } });

      /* магнитные кнопки */
      const off = [];
      if (matchMedia('(hover:hover) and (pointer:fine)').matches) $$('[data-magnetic]').forEach((b) => {
        const x = gsap.quickTo(b, 'x', { duration: 0.5 }), y = gsap.quickTo(b, 'y', { duration: 0.5 }), c = $('.btn-c', b);
        const mv = (e) => { const r = b.getBoundingClientRect(); const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2; x(dx * 0.16); y(dy * 0.34); gsap.to($('.btn-t>span', b), { x: dx * 0.05, y: dy * 0.12, duration: 0.5 }); };
        const lv = () => gsap.to([b, $('.btn-t>span', b)], { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,.45)' });
        b.addEventListener('pointermove', mv); b.addEventListener('pointerleave', lv);
        off.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); });
      });

      return () => { hero.removeEventListener('pointermove', move); off.forEach((f) => f()); pin.kill(); gsap.ticker.remove(raf); lenis.destroy(); lenis = null; gsap.set([...st, ...sc], { clearProps: 'all' }); };
    });

    /* телефон и планшет: только легкие появления, без закрепления и плавного скролла */
    mm.add(M, () => {
      ScrollTrigger.batch('.n, .tk-l, .tk-r, .tk3>div, .q, .exs li', { start: 'top 92%', end: 'bottom top', once: true, onEnter: (b) => gsap.from(b, { opacity: 0, y: 36, duration: 0.6, stagger: 0.06, overwrite: true }) });
      gsap.from('.exam-mac', { x: 90, duration: 1, scrollTrigger: { trigger: '.exam-mac', start: 'top 92%', end: 'bottom top', once: true } });
      gsap.from('.end-v img', { x: (i) => [100, 0, -100][i], y: 90, duration: 1, scrollTrigger: { trigger: '.end-v', start: 'top 88%', end: 'bottom top', once: true } });
    });

    if (y0) {
      const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
      let free = true;
      ['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach((k) => addEventListener(k, () => { free = false; }, { once: true, passive: true }));
      const place = () => {
        if (!free) return;
        const y = t ? topOf(t) : y0;
        if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }); }
        scrollTo({ top: y, behavior: 'instant' });
        ScrollTrigger.update();
      };
      place();
      /* закреплённая сцена и картинки могут сдвинуть блок, поэтому сверяемся ещё раз */
      if (document.readyState !== 'complete') addEventListener('load', () => setTimeout(place, 60));
      setTimeout(place, 400);
    }
  };

  document.fonts.ready.then(start);
  addEventListener('load', () => ScrollTrigger.refresh());
})();
