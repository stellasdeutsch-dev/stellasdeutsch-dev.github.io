/* Alterna, лендинг. GSAP + ScrollTrigger + SplitText + Lenis */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const motionOK = matchMedia('(prefers-reduced-motion: no-preference)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger && window.SplitText);
  const full = motionOK && hasGsap && matchMedia('(min-width: 1024px) and (min-height: 640px)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  window.__alternaReady = true;
  if (!hasGsap) root.classList.remove('motion', 'motion-full');
  if (!full) root.classList.remove('motion-full');

  /* ---------- Плавный скролл ---------- */
  let lenis = null;
  if (hasGsap) gsap.registerPlugin(ScrollTrigger, SplitText);
  if (full && finePointer && window.Lenis) {
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollTo = (y) => {
    if (lenis) lenis.scrollTo(y, { duration: 1 });
    else window.scrollTo({ top: typeof y === 'number' ? y : y.getBoundingClientRect().top + scrollY, behavior: motionOK ? 'smooth' : 'auto' });
  };
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const t = $(a.getAttribute('href'));
    if (!t || a.classList.contains('skip')) return;
    e.preventDefault();
    scrollTo(t);
  }));

  /* ---------- Что внутри: вкладки и закреплённая сцена ---------- */
  const inside = $('[data-inside]');
  const show = $('.show', inside);
  const tabs = $$('.key', inside);
  const panels = $$('.panel', inside);
  const screens = $$('.phone__screen > img', inside);
  const bar = $('.show__bar i', inside);
  let cur = 0;
  let pin = null;
  const setTab = (i) => {
    if (i === cur) return;
    cur = i;
    tabs.forEach((t, k) => { t.classList.toggle('is-on', k === i); t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
    screens.forEach((s, k) => s.classList.toggle('is-on', k === i));
    panels.forEach((p, k) => p.classList.toggle('is-on', k === i));
    show.classList.toggle('is-lib', i === 5);
    if (motionOK && hasGsap) gsap.fromTo(panels[i].children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power2.out', overwrite: true });
    if (!pin) bar.style.transform = `scaleX(${(i + 1) / 6})`;
    const row = tabs[i].parentElement;
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: tabs[i].offsetLeft - row.clientWidth / 2 + tabs[i].offsetWidth / 2, behavior: motionOK ? 'smooth' : 'auto' });
  };
  const goTab = (i) => {
    i = (i + 6) % 6;
    if (pin) scrollTo(pin.start + (pin.end - pin.start) * ((i + 0.5) / 6));
    else setTab(i);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => goTab(i));
    t.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = (i + d + 6) % 6;
      goTab(n);
      tabs[n].focus({ preventScroll: true });
    });
  });
  $('[data-prev]').addEventListener('click', () => goTab(cur - 1));
  $('[data-next]').addEventListener('click', () => goTab(cur + 1));

  /* ---------- Калькулятор: минуты уроков каждого города из дорожной карты Alterna ---------- */
  const calc = $('[data-calc]');
  const CITY = [['Стамбула', 'Стамбул', 384], ['Измира', 'Измир', 434], ['Антальи', 'Анталья', 631], ['Анкары', 'Анкара', 632], ['Самсуна', 'Самсун', 739]];
  const upTo = (i) => CITY.slice(0, i + 1).reduce((sum, c) => sum + c[2], 0);
  const term = (minutes, perDay) => {
    const half = Math.round((minutes / perDay / 30.4) * 2) / 2;
    if (half <= 1) return 'около месяца';
    if (half === 1.5) return 'около полутора месяцев';
    return `около ${String(half).replace('.', ',')} ${half % 1 ? 'месяца' : 'месяцев'}`;
  };
  const runCalc = () => {
    const goal = +calc.goal.value;
    const perDay = +calc.min.value;
    $('[data-calc-min]').textContent = perDay;
    calc.min.setAttribute('aria-valuetext', `${perDay} минут`);
    $('[data-calc-title]').textContent = 'до ' + CITY[goal][0];
    $$('[data-mile-t]').forEach((el) => { const i = +el.dataset.mileT; el.textContent = `${CITY[i][1]}, ${term(upTo(i), perDay)}`; });
    $$('[data-mile] li').forEach((li, i) => li.classList.toggle('is-in', i - 1 <= goal));
    const out = $('[data-calc-out]');
    const next = term(upTo(goal), perDay);
    if (out.textContent === next) return;
    out.textContent = next;
    if (motionOK && hasGsap) gsap.fromTo(out, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
  };
  calc.addEventListener('input', runCalc);
  runCalc();

  /* ---------- Конструктор слова ---------- */
  const lab = $('[data-lab]');
  const WORDS = [
    [['gel', 'приходить', 'gel', 'приходи', 'Корень. С него начинается каждое слово'],
      ['me', 'отрицание', 'gelme', 'не приходи', 'Одна деталь, и смысл перевернулся'],
      ['yecek', 'будущее', 'gelmeyecek', 'он не придёт', 'Деталь будущего времени встаёт следом'],
      ['im', 'я', 'gelmeyeceğim', 'я не приду', 'Последняя деталь говорит, кто это. Буква k между гласными смягчилась до ğ', { 2: 'yeceğ' }]],
    [['anla', 'понимать', 'anla', 'пойми', 'Корень. С него начинается каждое слово'],
      ['ma', 'отрицание', 'anlama', 'не понимай', 'То же отрицание: после a гласная подстроилась, me стало ma'],
      ['yor', 'сейчас', 'anlamıyor', 'он не понимает', 'Деталь настоящего времени. Перед ней a сузилась до ı', { 1: 'mı' }],
      ['um', 'я', 'anlamıyorum', 'я не понимаю', 'Последняя деталь говорит, кто это', { 1: 'mı' }]],
    [['ev', 'дом', 'ev', 'дом', 'Корень. С него начинается каждое слово'],
      ['ler', 'много', 'evler', 'дома', 'Одна деталь, и домов стало много'],
      ['imiz', 'наш', 'evlerimiz', 'наши дома', 'Чьи дома? Ответ тоже прячется в детали'],
      ['de', 'где', 'evlerimizde', 'в наших домах', 'По-русски три слова, по-турецки одно']]
  ];
  let word = 0;
  let stage = 1;
  let touched = false;
  const row = $('[data-lab-row]');
  const drawLab = (rebuild) => {
    const parts = WORDS[word];
    if (rebuild) row.innerHTML = parts.map((p, i) => `<button type="button" class="lab__part" data-part="${i}"><b></b><small lang="ru">${p[1]}</small></button>`).join('');
    const now = parts[stage - 1];
    const fix = now[5] || {};
    $$('.lab__part', row).forEach((el, i) => {
      el.classList.toggle('is-off', i >= stage);
      el.classList.toggle('is-later', i > stage);
      el.setAttribute('aria-pressed', i < stage);
      $('b', el).textContent = fix[i] || parts[i][0];
    });
    $('[data-lab-word]', lab).textContent = now[2];
    $('[data-lab-ru]', lab).textContent = now[3];
    $('[data-lab-tip]', lab).textContent = now[4];
  };
  row.addEventListener('click', (e) => {
    const el = e.target.closest('[data-part]');
    if (!el) return;
    touched = true;
    const i = +el.dataset.part;
    stage = i + 1 === stage ? Math.max(1, i) : i + 1;
    drawLab();
  });
  $$('[data-word]', lab).forEach((b) => b.addEventListener('click', () => {
    touched = true;
    word = +b.dataset.word;
    stage = 1;
    $$('[data-word]', lab).forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
    drawLab(true);
    playLab(true);
  }));
  let labTimer = 0;
  const playLab = (own) => {
    clearInterval(labTimer);
    if (!motionOK) { stage = 4; drawLab(); return; }
    const from = word;
    labTimer = setInterval(() => {
      if ((touched && !own) || word !== from || stage >= 4) { clearInterval(labTimer); return; }
      stage += 1;
      drawLab();
    }, 950);
  };
  row.addEventListener('pointerdown', () => clearInterval(labTimer));
  drawLab(true);
  new IntersectionObserver((en, ob) => { if (en[0].isIntersecting) { ob.disconnect(); if (!touched) playLab(); } }, { threshold: 0.6 }).observe(lab);

  /* ---------- Выбор цели ---------- */
  const GOALS = [
    ['situations', 'Решаешь дела сама, без переводчика', 'Врач, аренда, банк, ВНЖ, школа ребёнка. Слова и диалоги собраны по местам, куда ты и так ходишь.', [['Больница и аптека', 'запись, приём, скорая, страховая'], ['Покупки и сервис', 'касса, возврат, вопросы продавцу']]],
    ['phrases', 'Слышишь актёров раньше субтитров', 'Живые фразы, сокращения и слова-связки, которые в сериале звучат каждую минуту.', [['Слова-связки', 'yani, şey, aslında, neyse'], ['Фильмы и подкасты', 'разложены по уровням']]],
    ['lexicon', 'Становишься своей за столом', 'Говоришь с семьёй мужа на их языке: знакомство, еда, гости, дом и новости.', [['Темы для семьи', 'люди, дом, характер, праздники'], ['Лёгкая беседа', 'фразы, чтобы поддержать разговор']]],
    ['home', 'Проходишь собеседование на турецком', 'Гайды по работе в Турции: ресторан, отель, магазин, общение с коллегами.', [['36 гайдов по работе', 'от поиска до первых дней'], ['Письма и звонки', 'готовые фразы и примеры']]],
    ['roadmap', 'Видишь весь путь до экзамена', 'Начинаешь с теста уровня и идёшь по дорожной карте. Каждому уровню отведён свой блок подготовки.', [['32 блока к экзаменам', 'A1, A2, B1, B2 и C1 отдельно'], ['Контрольные точки', 'в конце каждого уровня']]],
    ['grammar', 'Родной язык работает на тебя', 'Казахский, узбекский, кыргызский: общие слова и похожая грамматика. Гармонию гласных ты уже чувствуешь.', [['Үйлер и evler', 'оба слова значат дома'], ['Падежи и суффиксы', 'логика, знакомая с детства']]]
  ];
  const goalBox = $('[data-goals]');
  const goalImg = $('[data-goal-img]', goalBox);
  const goalText = $('[data-goal-text]', goalBox);
  $$('[data-goal]', goalBox).forEach((b) => b.addEventListener('click', () => {
    if (b.classList.contains('is-on')) return;
    $$('[data-goal]', goalBox).forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
    const [img, title, text, facts] = GOALS[+b.dataset.goal];
    goalImg.src = `assets/mockups/macbook-${img}${img === 'home' ? '-900' : ''}.webp`;
    goalText.innerHTML = `<h3>${title}</h3><p>${text}</p><ul class="exam__facts">${facts.map((f) => `<li><b>${f[0]}</b>${f[1]}</li>`).join('')}</ul>`;
    if (motionOK && hasGsap) {
      gsap.fromTo(goalImg, { opacity: 0.2, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out', overwrite: true });
      gsap.fromTo(goalText.children, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power2.out' });
    }
    track_('goal_pick', { goal: title });
  }));

  /* ---------- Источник трафика и события ----------
     Метки utm_* и h из адреса страницы переходят в ссылки на урок и оплату.
     Счётчик подключается отдельно: события складываются в dataLayer. */
  function track_(event, data) { (window.dataLayer = window.dataLayer || []).push({ event, ...data }); }
  const here = new URLSearchParams(location.search);
  $$('[data-free],[data-buy]').forEach((a) => {
    const place = a.dataset.free || a.dataset.buy;
    const u = new URL(a.href);
    here.forEach((v, k) => { if (/^utm_/.test(k)) u.searchParams.set(k, v); });
    if (!u.searchParams.has('utm_source')) u.searchParams.set('utm_source', 'alterna-landing');
    u.searchParams.set('utm_content', place + (here.get('h') ? '-' + here.get('h') : ''));
    a.href = u.href;
    a.addEventListener('click', () => track_(a.dataset.buy ? 'click_buy' : 'click_free', { place }));
  });
  $$('[data-ask]').forEach((a) => a.addEventListener('click', () => track_('click_ask', { place: a.dataset.ask })));

  /* ---------- Отзывы: слайдер с перетаскиванием ---------- */
  const track = $('[data-track]');
  const cards = $$('.rv', track);
  const count = $('[data-rcount]');
  const list = cards;
  let ri = 0;
  let base = 0;
  const place = (x, instant) => {
    if (hasGsap) gsap.to(track, { x, duration: instant || !motionOK ? 0 : 0.6, ease: 'power3.out', overwrite: true });
    else track.style.transform = `translateX(${x}px)`;
  };
  const goRev = (i, instant) => {
    ri = Math.max(0, Math.min(list.length - 1, i));
    base = -(list[ri].offsetLeft - list[0].offsetLeft);
    cards.forEach((c) => c.classList.toggle('is-on', c === list[ri]));
    count.textContent = `${ri + 1} / ${list.length}`;
    place(base, instant);
  };
  $('[data-rprev]').addEventListener('click', () => goRev(ri === 0 ? list.length - 1 : ri - 1));
  $('[data-rnext]').addEventListener('click', () => goRev(ri === list.length - 1 ? 0 : ri + 1));
  let drag = null;
  let moved = false;
  track.addEventListener('pointerdown', (e) => { if (e.button) return; drag = { x: e.clientX, id: e.pointerId }; moved = false; });
  window.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = e.clientX - drag.x;
    if (Math.abs(d) > 6) moved = true;
    if (moved) place(base + d, true);
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = e.clientX - drag.x;
    drag = null;
    if (moved) goRev(d < -60 ? ri + 1 : d > 60 ? ri - 1 : ri);
  };
  window.addEventListener('pointerup', drop);
  window.addEventListener('pointercancel', drop);
  goRev(0, true);
  addEventListener('resize', () => goRev(ri, true));

  /* ---------- Просмотр скриншота ---------- */
  const box = $('[data-box]');
  $$('[data-full]').forEach((b) => b.addEventListener('click', () => {
    if (moved) return;
    $('img', box).src = b.dataset.full;
    box.showModal();
    if (lenis) lenis.stop();
    if (motionOK && hasGsap) gsap.fromTo($('img', box), { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' });
  }));
  $('[data-box-x]').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => lenis && lenis.start());

  /* ---------- FAQ ---------- */
  $$('.qa details').forEach((d) => d.addEventListener('toggle', () => {
    if (d.open && motionOK && hasGsap) gsap.fromTo($('p', d), { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
    if (hasGsap) ScrollTrigger.refresh();
  }));


  if (!hasGsap || !motionOK) return;

  /* ---------- Появление блоков ---------- */
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%', once: true,
    onEnter: (els) => {
      /* при прыжке по якорю всё, что выше экрана, показываем сразу, лесенка только для видимых */
      let k = 0;
      els.forEach((el) => {
        if (el.getBoundingClientRect().bottom < 0) { el.classList.add('in'); return; }
        gsap.to(el, {
          y: 0, opacity: 1, duration: 0.75, delay: Math.min(k++, 5) * 0.08, ease: 'power3.out',
          onComplete: () => { el.classList.add('in'); gsap.set(el, { clearProps: 'transform,opacity' }); }
        });
      });
    }
  });

  /* ---------- Счётчики ---------- */
  $$('[data-count]').forEach((el) => {
    const to = +el.dataset.count;
    const suf = el.dataset.suf || '';
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v) + suf; } }) });
  });

  if (!full) return;

  /* ================= Полная версия: от 1024 px ================= */

  /* Hero: строки заголовка, затем мокап с глубиной */
  document.fonts.ready.then(() => {
    const title = $('[data-hero-title]');
    const sp = SplitText.create(title, { type: 'lines', linesClass: 'h-line', mask: 'lines' });
    title.classList.add('is-split');
    gsap.set(title, { opacity: 1 });
    const stage = $$('.hero__stage > *');
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from(sp.lines, { yPercent: 110, duration: 0.95, stagger: 0.13 })
      .fromTo('[data-hero-item]', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.09 }, '-=0.6')
      .fromTo('.stage__mac', { y: 150, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1.2 }, '-=0.75')
      .fromTo('.stage__cay', { x: -70, y: 60, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 1.05 }, '-=0.9')
      .fromTo('.stage__phone', { x: 80, y: 120, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 1.05 }, '<0.08')
      .fromTo('.price-dot', { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.6)' }, '<0.2')
      .add(() => {
        /* параллакс от скролла и курсора включается после входа */
        stage.forEach((el) => {
          const d = +el.dataset.depth || 0;
          if (d) gsap.to(el, { yPercent: -d / 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
        });
        if (finePointer) {
          const q = stage.map((el) => [gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }), (+el.dataset.depth || 14) / 9]);
          $('.hero').addEventListener('pointermove', (e) => { const k = e.clientX / innerWidth - 0.5; q.forEach(([to, m]) => to(-k * m * 2)); });
        }
      });

    /* Заголовки секций по строкам */
    $$('[data-split]').forEach((h) => {
      const s = SplitText.create(h, { type: 'lines', linesClass: 'h-line', mask: 'lines' });
      h.classList.add('is-split');
      gsap.set(h, { visibility: 'visible' });
      gsap.from(s.lines, { yPercent: 110, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 86%', once: true } });
    });
    ScrollTrigger.refresh();
  });

  /* Отгиб страницы: лист открывается при скролле */
  gsap.from('[data-curl]', { scale: 0.35, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero__stage', start: 'top 70%', end: 'bottom 75%', scrub: 0.6 } });

  /* Закреплённая сцена: экран телефона меняется при скролле */
  const barTo = gsap.quickSetter(bar, 'scaleX');
  pin = ScrollTrigger.create({
    trigger: '.inside__pin', start: () => { const h = $('.inside__pin').offsetHeight; return h > innerHeight ? `bottom bottom` : 'center center'; }, end: () => '+=' + innerHeight * 3.4,
    pin: true, anticipatePin: 1, invalidateOnRefresh: true,
    onUpdate: (s) => { barTo(Math.max(0.04, s.progress)); setTab(Math.min(5, Math.floor(s.progress * 6))); }
  });

  /* Параллакс предметов и водяных знаков */
  $$('[data-drift]').forEach((el) => {
    const d = +el.dataset.drift;
    gsap.fromTo(el, { y: -d / 2 }, { y: d / 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.7 } });
  });
  $$('[data-float]').forEach((el, i) => gsap.fromTo(el, { y: 26, rotation: i % 2 ? 3 : -3 }, { y: -18, rotation: i % 2 ? -2 : 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.9 } }));

  /* Переписка в телефоне прокручивается вместе со страницей */
  const feed = $('[data-chat]');
  gsap.from($$('.msg', feed), { y: 26, opacity: 0, duration: 0.5, stagger: 0.28, ease: 'power2.out', scrollTrigger: { trigger: '.rev__phone', start: 'top 62%', once: true } });

  /* Карточки тарифов съезжаются с разной глубины */
  gsap.from('.price__curve', { scaleY: 0.1, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: '.price', start: 'bottom 110%', end: 'bottom 60%', scrub: true } });

  /* Магнитные кнопки */
  if (finePointer) {
    $$('[data-magnetic]').forEach((m) => {
      const x = gsap.quickTo(m, 'x', { duration: 0.5, ease: 'power3' });
      const y = gsap.quickTo(m, 'y', { duration: 0.5, ease: 'power3' });
      m.addEventListener('pointermove', (e) => { const r = m.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.16); y((e.clientY - r.top - r.height / 2) * 0.22); });
      m.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }
  addEventListener('load', () => ScrollTrigger.refresh());
})();
