/* Alterna, главный лендинг. GSAP + ScrollTrigger + SplitText + Lenis */
(function () {
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  root.classList.add('js');

  /* Цена и ссылки на оплату из config.js */
  const cfg = window.SITE || {};
  if (cfg.buy) $$('[data-buy]').forEach(a => { a.href = cfg.buy; });
  if (cfg.price) $$('[data-price]').forEach(p => { p.textContent = cfg.price; });

  /* Подзаголовок под источник трафика: ?h=serialy */
  const lead = (cfg.leads || {})[new URLSearchParams(location.search).get('h')];
  if (lead) {
    const p = $('[data-lead]'), row = (txt, tag) => { const s = document.createElement('span'), i = document.createElement(tag); i.textContent = txt; s.append(i); return s; };
    p.replaceChildren(row(lead[0], 'b'), row(lead[1], 'i'));
  }

  /* Яндекс Метрика и цели */
  if (cfg.metrika) {
    const id = +cfg.metrika;
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    const s = document.createElement('script'); s.async = true; s.src = 'https://mc.yandex.ru/metrika/tag.js'; document.head.append(s);
    window.ym(id, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-goal],a[href="#price"]');
    if (a && cfg.metrika) window.ym(+cfg.metrika, 'reachGoal', a.dataset.goal || 'price');
  });

  /* Конструктор слова */
  const lego = $('[data-lego]');
  if (lego) {
    /* t: деталь, n: что значит, w и r: слово и перевод, когда деталь уже стоит. end: вид детали, пока она последняя */
    const WORDS = [
      [['gel', 'приходить', 'gel', 'приходи'], ['me', 'не', 'gelme', 'не приходи'], ['yeceğ', 'будущее', 'gelmeyecek', 'он не придёт', 'yecek'], ['im', 'я', 'gelmeyeceğim', 'я не приду']],
      [['arkadaş', 'друг', 'arkadaş', 'друг'], ['lar', 'много', 'arkadaşlar', 'друзья'], ['ım', 'мой', 'arkadaşlarım', 'мои друзья'], ['la', 'с', 'arkadaşlarımla', 'с моими друзьями']],
      [['konuş', 'говорить', 'konuş', 'говори'], ['uyor', 'сейчас', 'konuşuyor', 'он говорит'], ['uz', 'мы', 'konuşuyoruz', 'мы говорим']]
    ];
    const bricks = $$('.brick', lego), picks = $$('.lego__pick button', lego), out = $('.lego__out', lego);
    let word = 0, on = WORDS[0].length, timer = 0;
    const draw = () => {
      const w = WORDS[word];
      bricks.forEach((b, i) => {
        const p = w[i];
        b.hidden = !p; if (!p) return;
        b.firstElementChild.textContent = p[4] && on === i + 1 ? p[4] : p[0];
        b.lastElementChild.textContent = p[1];
        b.classList.toggle('is-off', i >= on);
        b.classList.toggle('is-next', i === on);
        b.setAttribute('aria-pressed', i < on);
      });
      out.firstElementChild.textContent = w[on - 1][2];
      out.lastElementChild.textContent = w[on - 1][3];
      picks.forEach((b, i) => b.setAttribute('aria-pressed', i === word));
    };
    const play = () => {
      clearInterval(timer);
      const full = WORDS[word].length;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { on = full; draw(); return; }
      on = 1; draw();
      timer = setInterval(() => { on++; draw(); if (on >= full) clearInterval(timer); }, 950);
    };
    picks.forEach((b, i) => b.addEventListener('click', () => { word = i; play(); }));
    /* нажали на деталь: собираем слово до неё, на последнюю стоящую: снимаем */
    bricks.forEach((b, i) => b.addEventListener('click', () => { clearInterval(timer); on = i + 1 === on ? Math.max(1, on - 1) : i + 1; draw(); }));
    draw();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); play(); } }, { threshold: .55 });
    io.observe(lego);
  }

  /* Цели: пункт открывает текст и меняет экран ноутбука */
  const aims = $$('.aim li'), shots = $$('.mac__scr img');
  const aim = i => {
    aims.forEach((l, n) => { l.classList.toggle('is-on', n === i); $('button', l).setAttribute('aria-expanded', n === i); });
    shots.forEach((m, n) => { m.classList.toggle('is-on', n === i); m.setAttribute('aria-hidden', n !== i); });
  };
  aims.forEach((l, i) => $('button', l).addEventListener('click', () => aim(i)));
  aim(0);

  /* Урок открывается окном поверх страницы. Там, где чужой сайт во фрейм не пускают, работает обычная ссылка */
  const lesson = $('[data-lesson]');
  if (lesson) {
    if (cfg.lesson) lesson.href = cfg.lesson;
    const host = new URL(lesson.href).host;
    let win;
    if (location.host === host || /^(localhost|127\.)/.test(location.hostname)) lesson.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (!win) {
        win = document.createElement('dialog');
        win.className = 'win'; win.setAttribute('aria-label', 'Бесплатный урок'); win.setAttribute('data-lenis-prevent', '');
        win.innerHTML = '<div class="win__h"><b>Первый урок</b><button type="button">Закрыть</button></div>';
        const f = document.createElement('iframe'); f.src = lesson.href; f.title = 'Первый урок турецкого: аэропорт Стамбула'; win.append(f);
        win.addEventListener('click', ev => { if (ev.target === win || ev.target.closest('.win__h button')) win.close(); });
        /* кнопка "Назад" в телефоне закрывает урок и оставляет человека на странице */
        win.addEventListener('close', () => { if (history.state && history.state.lesson) history.back(); });
        addEventListener('popstate', () => { if (win.open) win.close(); });
        document.body.append(win);
      }
      win.showModal(); history.pushState({ lesson: 1 }, '');
    });
  }

  /* Табы программы */
  const tabs = $$('.tab'), steps = $$('.step'), screens = $$('.scr img');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap;
  let current = 0;
  function show(i, animate = true) {
    if (i === current) return;
    const back = i < current, prev = current;
    current = i;
    tabs.forEach((t, n) => {
      t.classList.toggle('is-on', n === i);
      t.setAttribute('aria-selected', n === i);
      t.tabIndex = n === i ? 0 : -1;
    });
    steps.forEach((s, n) => s.classList.toggle('is-on', n === i));
    const row = tabs[i].parentNode;
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tabs[i].offsetLeft - (row.clientWidth - tabs[i].offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
    if (!G || calm || !animate) { screens.forEach((im, n) => { im.style.opacity = n === i ? 1 : 0; }); return; }
    const d = back ? -1 : 1;
    screens.forEach((im, n) => { if (n !== i && n !== prev) G.set(im, { opacity: 0 }); });
    G.killTweensOf(screens);
    G.fromTo(screens[i], { opacity: 1, yPercent: 100 * d, zIndex: 2 }, { yPercent: 0, duration: .55, ease: 'power3.out' });
    G.fromTo(screens[prev], { opacity: 1, yPercent: 0, zIndex: 1 }, { yPercent: -28 * d, opacity: 0, duration: .55, ease: 'power3.out' });
    G.fromTo($$('h3, .cap, li', steps[i]), { y: 22 * d, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .035, ease: 'power2.out', overwrite: true });
  }
  screens.forEach((im, n) => { im.style.opacity = n ? 0 : 1; });
  let jump = i => show(i);
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => jump(i));
    t.addEventListener('keydown', e => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      const k = (n + tabs.length) % tabs.length;
      jump(k); tabs[k].focus({ preventScroll: true });
    });
  });

  /* Ленты: стрелки, клавиши, перетаскивание */
  $$('.tape').forEach(tape => {
    const slide = d => tape.scrollBy({ left: d * Math.min(innerWidth * .8, 662), behavior: calm ? 'auto' : 'smooth' });
    $$('[data-tape]', tape.parentNode).forEach(b => b.addEventListener('click', () => slide(+b.dataset.tape)));
    tape.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); slide(e.key === 'ArrowRight' ? 1 : -1); }
    });
    let grab = null;
    tape.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { grab = { x: e.clientX, l: tape.scrollLeft }; tape.classList.add('drag'); } });
    addEventListener('pointermove', e => { if (grab) tape.scrollLeft = grab.l - (e.clientX - grab.x); });
    addEventListener('pointerup', () => { grab = null; tape.classList.remove('drag'); });
  });

  if (!G || calm) { root.classList.remove('intro'); return; }

  G.registerPlugin(ScrollTrigger, SplitText);
  G.defaults({ ease: 'power3.out' });
  ScrollTrigger.config({ ignoreMobileResize: true });
  const mm = G.matchMedia();

  /* Градиент антиквы не рвется, когда строка разбита на буквы */
  function splitGradient(el) {
    const w = el.offsetWidth, s = SplitText.create(el, { type: 'chars', charsClass: 'serif-g' });
    s.chars.forEach(c => { c.style.backgroundSize = `${w}px 100%`; c.style.backgroundPosition = `${-(c.offsetLeft - el.offsetLeft)}px 0`; c.style.paddingBlock = '.14em'; c.style.marginBlock = '-.14em'; });
    return s;
  }

  /* КОМПЬЮТЕР: полная версия */
  mm.add('(min-width: 900px)', () => {
    let lenis, tick, dead = false;
    if (matchMedia('(pointer: fine)').matches && window.Lenis) {
      lenis = new Lenis({ lerp: .11, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);
      tick = t => lenis.raf(t * 1000);
      G.ticker.add(tick); G.ticker.lagSmoothing(0);
    }

    /* Hero: строки, затем телефоны из глубины */
    const splits = [];
    document.fonts.ready.then(() => {
      if (dead) return;
      const serif = splitGradient($('.h1__serif'));
      const lead = SplitText.create('.hero__lead', { type: 'lines', mask: 'lines' });
      splits.push(serif, lead);
      root.classList.remove('intro');
      G.timeline()
        .from('.meta li', { y: -18, opacity: 0, stagger: .08, duration: .6 }, 0)
        .from('.over > *', { y: 16, opacity: 0, stagger: .08, duration: .6 }, .1)
        .from(serif.chars, { yPercent: 60, opacity: 0, stagger: .035, duration: .75 }, .15)
        .from('.h1__script', { xPercent: -9, rotation: -5, opacity: 0, duration: .9, transformOrigin: '0 80%' }, .55)
        .from(lead.lines, { yPercent: 110, stagger: .1, duration: .7 }, .75)
        .from('.buy, .by', { y: 30, opacity: 0, stagger: .12, duration: .7 }, .9)
        .from('.ph--front', { y: 320, scale: .82, opacity: 0, duration: 1.25, ease: 'expo.out' }, .35)
        .from('.ph--back', { y: 380, x: -160, scale: .72, rotation: -16, opacity: 0, duration: 1.35, ease: 'expo.out' }, .5)
        .from('.hero__obj', { x: 160, opacity: 0, duration: 1.2, ease: 'expo.out' }, .85);
      const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
      G.to('.hero__pic', { yPercent: -9, ease: 'none', scrollTrigger: st });
      G.to('.hero__pane', { yPercent: 8, ease: 'none', scrollTrigger: { ...st } });
    });

    /* Мышь: телефоны чуть смещаются по глубине */
    const px = G.quickTo('.hero__pic', 'x', { duration: .8 }), pr = G.quickTo('.hero__pic', 'rotation', { duration: .9 });
    const move = e => { if (scrollY > innerHeight) return; const k = e.clientX / innerWidth - .5; px(k * 22); pr(k * 1.2); };
    addEventListener('pointermove', move, { passive: true });

    /* Заголовки секций */
    $$('.h2').forEach(h => {
      const s = $('.h2__serif', h), c = $('.script', h), tl = G.timeline({ scrollTrigger: { trigger: h, start: 'top 82%' } });
      tl.from(s, { y: 46, opacity: 0, duration: .8 }).from(c, { xPercent: -8, rotation: -4, opacity: 0, duration: .85, transformOrigin: '0 80%' }, .22);
    });
    G.from('.prog__title', { y: 40, opacity: 0, duration: .8, scrollTrigger: { trigger: '.prog', start: 'top 60%' } });

    ScrollTrigger.batch('.tiles li', { start: 'top 88%', once: true, onEnter: b => G.from(b, { y: 44, opacity: 0, duration: .7, stagger: .08 }) });
    G.from('.ask > *', { y: 30, opacity: 0, stagger: .1, scrollTrigger: { trigger: '.ask', start: 'top 92%' } });

    /* Подиум: телефоны поднимаются, карточки выходят из-за них */
    const stage = G.timeline({ scrollTrigger: { trigger: '.stage', start: 'top 72%' } });
    stage.from('.podium', { y: 90, opacity: 0, duration: .9 })
      .from('.sp', { yPercent: 46, scale: .86, opacity: 0, stagger: .14, duration: 1.1, ease: 'expo.out' }, .2)
      .from('.fern--l', { rotation: -30, opacity: 0, duration: 1.1, transformOrigin: '60% 100%' }, .4)
      .from('.fern--r', { rotation: -30, opacity: 0, duration: 1.1, transformOrigin: '60% 100%' }, .4)
      .from('.card:nth-child(odd)', { x: 90, opacity: 0, stagger: .1, duration: .8 }, .45)
      .from('.card:nth-child(even)', { x: -90, opacity: 0, stagger: .1, duration: .8 }, .45);
    G.fromTo('.stage__pic', { y: 40 }, { y: -40, ease: 'none', scrollTrigger: { trigger: '.stage', start: 'top bottom', end: 'bottom top', scrub: true } });
    G.from('.btn--edge', { y: 40, opacity: 0, duration: .7, scrollTrigger: { trigger: '.btn--edge', start: 'top 96%' } });

    /* Ноутбук рядом со списком */
    G.from('.aim li', { x: -26, opacity: 0, stagger: .07, duration: .6, scrollTrigger: { trigger: '.aim', start: 'top 82%' } });
    G.from('.split__bg', { scaleX: 0, transformOrigin: '100% 50%', duration: 1, scrollTrigger: { trigger: '.split__pic', start: 'top 76%' } });
    G.fromTo('.split__pic .mac', { x: 90 }, { x: 0, ease: 'none', scrollTrigger: { trigger: '.split__pic', start: 'top bottom', end: 'center center', scrub: .6 } });

    /* Закрепленная сцена: скролл листает этапы и экран в телефоне */
    const n = tabs.length;
    const pin = ScrollTrigger.create({
      trigger: '.prog__pin', start: 'top top', end: () => '+=' + innerHeight * (n - 1) * .72, pin: true, anticipatePin: 1,
      onUpdate: s => show(Math.min(n - 1, Math.floor(s.progress * n * .999)))
    });
    const click = jump;
    jump = i => { const y = pin.start + (pin.end - pin.start) * ((i + .5) / n); lenis ? lenis.scrollTo(y, { duration: .8 }) : scrollTo({ top: y, behavior: 'smooth' }); };

    /* Цифры: цветная плашка проезжает по диагонали */
    G.fromTo('.slab', { xPercent: 90, skewX: -30 }, { xPercent: 0, skewX: -30, ease: 'none', scrollTrigger: { trigger: '.nums', start: 'top 90%', end: 'top 15%', scrub: .5 } });
    G.fromTo('.nums__mac', { x: 170 }, { x: 0, ease: 'none', scrollTrigger: { trigger: '.nums', start: 'top 80%', end: 'center center', scrub: .7 } });

    /* Отзывы едут вместе со скроллом */
    if ($('.reviews')) G.fromTo('.reviews .tape__row', { x: 120 }, { x: -120, ease: 'none', scrollTrigger: { trigger: '.reviews', start: 'top bottom', end: 'bottom top', scrub: .6 } });

    /* Экраны, автор, цена и финал */
    G.from('.lego__box', { y: 60, opacity: 0, duration: .9, scrollTrigger: { trigger: '.lego__box', start: 'top 86%' } });
    G.from('.lv li', { yPercent: 40, opacity: 0, stagger: .09, duration: .8, scrollTrigger: { trigger: '.lv', start: 'top 84%' } });
    G.from('.less__ph', { yPercent: 34, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.less__pic', start: 'top 74%' } });
    G.from('.say', { y: 26, scale: .8, opacity: 0, stagger: .22, duration: .6, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.less__pic', start: 'top 60%' } });
    G.from('.who__pic', { x: -60, opacity: 0, duration: .9, scrollTrigger: { trigger: '.who', start: 'top 78%' } });
    G.from('.pay', { y: 60, opacity: 0, duration: .9, scrollTrigger: { trigger: '.pay', start: 'top 88%' } });
    G.from('.plan', { y: 80, opacity: 0, stagger: .14, duration: .9, scrollTrigger: { trigger: '.plans', start: 'top 80%' } });
    G.from('.banner', { y: 60, opacity: 0, duration: .9, scrollTrigger: { trigger: '.banner', start: 'top 85%' } });
    G.fromTo('.banner__pic', { yPercent: 14 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.banner', start: 'top bottom', end: 'bottom top', scrub: .5 } });

    /* Магнитные кнопки */
    const magnets = matchMedia('(pointer: fine)').matches ? $$('.btn').map(b => {
      const x = G.quickTo(b, 'x', { duration: .45 }), y = G.quickTo(b, 'y', { duration: .45 });
      const on = e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .16); y((e.clientY - r.top - r.height / 2) * .22); };
      const off = () => { x(0); y(0); };
      b.addEventListener('pointermove', on); b.addEventListener('pointerleave', off);
      return () => { b.removeEventListener('pointermove', on); b.removeEventListener('pointerleave', off); };
    }) : [];

    return () => {
      dead = true; jump = click;
      removeEventListener('pointermove', move);
      magnets.forEach(f => f()); splits.forEach(s => s.revert());
      if (lenis) { G.ticker.remove(tick); lenis.destroy(); }
    };
  });

  /* ТЕЛЕФОН: короткие появления без закрепления и параллакса */
  mm.add('(max-width: 899px)', () => {
    root.classList.remove('intro');
    G.from('.hero .ph, .hero__obj', { y: 70, duration: .9, stagger: .1 });
    ScrollTrigger.batch('.h2, .lego__box, .tiles li, .card, .lv li, .stats div, .plan, .pay, .who__pic, .less__pic, .banner', {
      start: 'top 92%', once: true, onEnter: b => G.from(b, { y: 28, opacity: 0, duration: .55, stagger: .06, clearProps: 'all' })
    });
    G.from('.sp', { yPercent: 26, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: '.stage__pic', start: 'top 80%' } });
  });

  /* Счетчики: общие для всех размеров */
  $$('.cnt').forEach(el => {
    const to = +el.dataset.to, o = { v: 0 };
    el.style.minWidth = el.offsetWidth + 'px';
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => G.to(o, { v: to, duration: 1.4, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v) + (el.dataset.suf || ''); } }) });
  });

  /* по ссылке с якорем: картинки и закреплённые сцены сдвигают блок, поэтому сверяем место после загрузки */
  let still = true;
  ['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach(k => addEventListener(k, () => { still = false; }, { once: true, passive: true }));
  const toHash = () => {
    const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (!t || !still) return;
    const d = t.getBoundingClientRect().top;
    if (Math.abs(d) > 4) scrollTo({ top: scrollY + d, behavior: 'instant' });
  };
  addEventListener('load', () => { ScrollTrigger.refresh(); setTimeout(toHash, 80); setTimeout(toHash, 600); });
})();
