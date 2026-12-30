(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, C = window.BURSY || {};
  window.__ready = true;

  /* ---------- настройки из config.js ---------- */
  if (C.buy) $$('[data-buy]').forEach((a) => { a.href = C.buy; });
  if (C.price) { const v = $('#pv'); v.classList.add('has'); v.textContent = C.price; if (C.priceNote) v.insertAdjacentHTML('beforeend', `<small>${C.priceNote}</small>`); }

  /* ---------- остановки ---------- */
  const STAGE = ['Заявка, январь и февраль', 'Отбор, апрель - июнь', 'Документы и переезд, с августа', 'Жизнь и учёба, первый год'];
  const STOPS = [
    [0, 'Что это такое', 'Учёба, общежитие, страховка, два билета и 6 500 лир в месяц. Подвох есть, он называется "бумаги в августе".', '<b>Открыто в демо.</b> Читай целиком'],
    [0, 'Как подать заявку', 'Дела по месяцам: у кого просить рекомендацию осенью и когда садиться за письмо.', '<b>Внутри:</b> разбор мотивационного письма по абзацам'],
    [0, 'Анкета на сайте', 'Экран за экраном. Что писать в каждом поле и какой файл прикреплять.', '<b>Внутри:</b> скриншоты анкеты TBBS'],
    [1, 'Собеседование', 'Комиссия спросит, почему Турция. Ответ про море сегодня уже слышали.', '<b>Внутри:</b> 25 вопросов и что хотят услышать'],
    [1, 'Экзамен по математике', '30 вопросов за 60 минут. Семь типов заданий, их видно заранее.', '<b>Внутри:</b> разбор типов и две тренировки'],
    [2, 'Вас взяли', 'Договор, медсправка, апостиль, перевод. Порядок важен, сроки короткие.', '<b>Внутри:</b> список по твоей стране и бланки денклика'],
    [2, 'Виза и ВНЖ', 'ABC Visa, VFS Global или Sefa Vize. Какая папка нужна в твоём визовом центре.', '<b>Внутри:</b> чек-лист документов на учебную визу'],
    [2, 'Приезд в Турцию', 'Общежитие, вуз, банк, симка. И почему телефон отключат через 120 дней.', '<b>Внутри:</b> памятка на первую неделю'],
    [3, 'Города', 'Стамбул громкий и дорогой, Конья тихая, в Анталье надо уметь не ходить на пляж.', '<b>Внутри:</b> гиды по 8 городам'],
    [3, 'Год подготовки', '960 часов турецкого до первого курса. На выходе нужен C1.', '<b>Внутри:</b> ритм года и что будет, если не сдать'],
    [3, 'Студенческий билет', 'Где его забрать и сколько стоит проезд, когда он уже в кармане.', '<b>Внутри:</b> скидки и проездные по городам'],
    [3, 'Первый курс', 'Регистрация, выбор предметов, первая пара. Конечная, выходим.', '<b>Дальше:</b> раздел "Диплом дома"']
  ];
  const stops = $('#stops'), dots = $('#dots');
  stops.innerHTML = STOPS.map(([, t, p, e], k) => `<li class="stop${k ? '' : ' on'}"><div class="stop__b"><span class="stop__n">${k + 1}</span><h3>${t}</h3><p>${p}</p><em>${e}</em></div></li>`).join('');
  dots.innerHTML = STOPS.map(([, t], k) => `<button type="button" class="${k ? '' : 'on was'}" aria-label="Остановка ${k + 1}: ${t}">${k + 1}</button>`).join('');

  /* ночной город: два слоя силуэтов, рисуются здесь же */
  const city = (seed, col, win) => {
    let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, W = 1800, H = 420; let x = 0, d = '', l = '';
    const mosque = (x, s) => { const w = 170 * s, b = H, t = H - 96 * s, m = x + w / 2; d += `M${x} ${b}V${t}h${w}V${b}zM${m - 62 * s} ${t + 2}a${62 * s} ${56 * s} 0 0 1 ${124 * s} 0z`; d += `M${m - 2 * s} ${t - 78 * s}h${4 * s}v${26 * s}h-${4 * s}z`; for (const o of [-1, 1]) { const q = m + o * 104 * s; d += `M${q - 5 * s} ${b}V${t - 92 * s}l${5 * s}-${34 * s} ${5 * s} ${34 * s}V${b}zM${q - 9 * s} ${t - 46 * s}h${18 * s}v${6 * s}h-${18 * s}zM${m + o * 72 * s - 24 * s} ${t + 2}a${24 * s} ${22 * s} 0 0 1 ${48 * s} 0z`; } return w + 60 * s; };
    const tower = (x) => { d += `M${x} ${H}V${H - 168}h52V${H}zM${x - 6} ${H - 168}h64v-14h-64zM${x} ${H - 182}l26-62 26 62z`; return 84; };
    while (x < W - 60) {
      const k = rnd();
      if (k < 0.13 && x < W - 330) x += 40 + mosque(x + 40, 0.8 + rnd() * 0.5);
      else if (k < 0.2) x += tower(x + 14);
      else { const w = 44 + rnd() * 62, h = 58 + rnd() * 120; d += `M${x} ${H}V${H - h}h${w}V${H}z`; if (rnd() < 0.4) d += `M${x + w * 0.3} ${H - h}v-${12 + rnd() * 12}h${w * 0.24}v30z`; if (win) for (let a = x + 9; a < x + w - 12; a += 17) for (let b = H - h + 12; b < H - 14; b += 22) if (rnd() < 0.34) l += `M${a.toFixed(0)} ${b.toFixed(0)}h7v9h-7z`; x += w + rnd() * 8; }
    }
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path fill="${col}" d="${d.replace(/(\d+\.\d)\d+/g, '$1')}"/>${l && `<path fill="#e8bd62" opacity=".7" d="${l}"/>`}</svg>`)}")`;
  };
  $('.sky--1').style.backgroundImage = city(7, '#1a3277', false); $('.sky--2').style.backgroundImage = city(41, '#122861', true);

  /* ---------- билет ---------- */
  const f = $('#cf'), stamp = $('#stamp'); let was = '';
  const years = (n) => (n % 10 === 1 && n !== 11 ? 'год' : n % 10 > 1 && n % 10 < 5 && (n < 11 || n > 14) ? 'года' : 'лет');
  const check = () => {
    const mag = f.lv.value === 'mag', age = +f.age.value, gr = +f.gr.value, med = !mag && f.med.checked, max = mag ? 30 : 21, need = mag ? 75 : med ? 90 : 70;
    f.age.style.setProperty('--v', (age - f.age.min) / (f.age.max - f.age.min) * 100 + '%'); f.gr.style.setProperty('--v', (gr - f.gr.min) / (f.gr.max - f.gr.min) * 100 + '%');
    $('#o-age').textContent = age; $('#o-agew').textContent = years(age); $('#o-gr').textContent = gr; $('#o-five').textContent = `Это ${(gr / 20).toFixed(1).replace('.', ',')} из 5`; $('#medw').classList.toggle('off', mag);
    $('#tk-l').textContent = mag ? 'Магистратура' : 'Бакалавриат'; $('#tk-m').textContent = mag ? '9 500 лир' : '6 500 лир'; $('#tk-d').textContent = mag ? 'первый год' : 'все годы';
    let ok = false, t, p, s;
    if (age >= max) { t = `Нужно быть младше ${max}`; p = mag ? 'Для магистратуры порог 30 лет. В платформе есть раздел о поступлении без гранта, там условия у каждого вуза свои.' : 'Для бакалавриата порог 21 год. Если диплом бакалавра уже есть или будет до августа, переключи билет на магистратуру.'; s = 'Мимо по возрасту'; }
    else if (gr < need && med && gr >= 70) { t = 'На медицину нужно 90%'; p = `Не хватает ${90 - gr}%. То же правило у стоматологии и фармации. На остальные программы с твоим баллом можно.`; s = 'Смени программу'; }
    else if (gr < need) { t = `Порог ${need}%`; p = `Не хватает ${need - gr}%. Переведи оценки ещё раз по своей шкале, а в платформе посмотри раздел о поступлении без гранта.`; s = 'Мимо по баллу'; }
    else { ok = true; t = 'Двери открыты'; p = 'Порог по возрасту и баллу пройден. Дальше смотрят на письмо, список из 12 вариантов и разговор с комиссией.' + (gr >= 90 && !mag ? ' С таким баллом проверь Merit: там стипендия вдвое больше.' : ''); s = 'Проходишь'; }
    if (mag && !ok && age >= max) p = 'Для магистратуры порог 30 лет. В платформе есть раздел о самостоятельном поступлении, без гранта.';
    $('#tk-t').textContent = t; $('#tk-p').textContent = p; stamp.textContent = s; stamp.classList.toggle('no', !ok);
    if (was && was !== s && window.gsap && !calm) { gsap.fromTo(stamp, { scale: 2.1, opacity: 0, rotation: -18 }, { scale: 1, opacity: 0.92, rotation: -7, duration: 0.32, ease: 'power4.in', overwrite: true }); gsap.fromTo('#tk', { y: 0 }, { y: 5, duration: 0.07, delay: 0.3, repeat: 1, yoyo: true, overwrite: true }); }
    was = s;
  };
  f.addEventListener('input', check); f.addEventListener('submit', (e) => e.preventDefault()); check();

  /* ---------- базы ---------- */
  const UNI = [['Hacettepe', 'Анкара', 93, 'me it ec ps'], ['İstanbul Teknik', 'Стамбул', 76, 'it ar ec'], ['Ankara Üniversitesi', 'Анкара', 169, 'me it ec ps'], ['METU', 'Анкара', 52, 'it ar ec ps'], ['Gazi', 'Анкара', 74, 'me it ar ps'], ['Ege', 'Измир', 105, 'me it ec ps'], ['Yıldız Teknik', 'Стамбул', 91, 'it ar ec ps'], ['Bursa Uludağ', 'Бурса', 90, 'me it ar ec ps'], ['Muğla Sıtkı Koçman', 'Мугла', 79, 'me it ar ec ps'], ['Erciyes', 'Кайсери', 106, 'me it ar ec ps']];
  const DIR = [['me', 'Медицина'], ['it', 'ИТ'], ['ar', 'Архитектура'], ['ec', 'Экономика'], ['ps', 'Психология']];
  const uf = $('#uf'), ub = $('#ub');
  const uni = (d) => { $$('button', uf).forEach((b) => b.setAttribute('aria-pressed', b.dataset.d === d)); ub.innerHTML = UNI.filter((u) => u[3].includes(d)).slice(0, 5).map((u) => `<tr><td lang="tr">${u[0]}</td><td>${u[1]}</td><td>${u[2]}</td></tr>`).join(''); if (window.gsap && !calm) gsap.from('#ub tr', { opacity: 0, x: -14, stagger: 0.04, duration: 0.3, ease: 'power2.out' }); };
  uf.innerHTML = DIR.map(([d, t]) => `<button type="button" data-d="${d}">${t}</button>`).join(''); uf.addEventListener('click', (e) => { const b = e.target.closest('button'); b && uni(b.dataset.d); }); uni('me');
  const Q = [['Почему Турция?', 'Почему именно эта страна, раз бесплатно учат и в других.', 'Свяжи Турцию со своей профессией: медицина, строительство, авиация, туризм.'], ['Расскажите о себе', 'Кто ты, кроме оценок. Самый частый первый вопрос.', 'Минута-полторы: откуда ты, чем горишь, один сильный факт.'], ['Хотите ли вы остаться в Турции?', 'Понимаешь ли ты цель программы.', 'Говори о планах у себя в стране, с конкретным местом применения.']];
  let qi = 0, open = false; const qc = $('#qc');
  const card = () => { $('.qc__q').textContent = Q[qi][0]; $('.qc__a').innerHTML = open ? `<b>Хотят услышать.</b> ${Q[qi][1]} ${Q[qi][2]}` : 'Нажми, чтобы увидеть, что хочет услышать комиссия'; if (window.gsap && !calm) gsap.from(open ? '.qc__a' : '#qc > *', { opacity: 0, y: 10, duration: 0.3, stagger: 0.05 }); };
  qc.addEventListener('click', () => { open = !open; card(); }); $('#qn').addEventListener('click', () => { qi = (qi + 1) % Q.length; open = false; card(); }); card();

  /* ---------- экраны ноутбука ---------- */
  const S = [['s-home', 'Главная'], ['s-karta', 'Карта пути'], ['s-bak', 'Бакалавриат'], ['s-mag', 'Магистратура'], ['s-other', 'Другие стипендии'], ['s-dark', 'Тёмная тема']], sl = $('#slides'), tb = $('#tabs'); let si = 0, timer = 0, seen = false;
  sl.innerHTML = S.map(([n, t], k) => `<img src="assets/img/${n}.webp" width="1400" height="908" alt="Экран платформы: ${t}" loading="lazy" class="${k ? '' : 'on'}">`).join('');
  tb.innerHTML = S.map(([, t], k) => `<button type="button" role="tab" aria-selected="${!k}">${t}</button>`).join('');
  const show = (k, hand) => { si = (k + S.length) % S.length; $$('img', sl).forEach((x, n) => x.classList.toggle('on', n === si)); $$('button', tb).forEach((x, n) => { x.setAttribute('aria-selected', n === si); if (n === si && tb.scrollWidth > tb.clientWidth) tb.scrollTo({ left: x.offsetLeft - 30, behavior: 'smooth' }); }); if (hand) { clearInterval(timer); timer = -1; } };
  tb.addEventListener('click', (e) => { const k = $$('button', tb).indexOf(e.target.closest('button')); if (k > -1) show(k, true); });
  let sx = null; sl.addEventListener('pointerdown', (e) => { sx = e.clientX; }); addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 40) show(si + (e.clientX < sx ? 1 : -1), true); sx = null; }); sl.addEventListener('dragstart', (e) => e.preventDefault());
  new IntersectionObserver(([e]) => { if (timer === -1 || calm) return; clearInterval(timer); timer = e.isIntersecting ? setInterval(() => show(si + 1), 3600) : 0; }, { threshold: 0.4 }).observe($('#show'));

  /* ---------- отзывы, картинки крупно, демо ---------- */
  const rl = $('#rl'); $$('[data-r]').forEach((b) => b.addEventListener('click', () => rl.scrollBy({ left: +b.dataset.r * Math.min(560, rl.clientWidth * 0.8), behavior: 'smooth' })));
  const big = $('#big'); $$('[data-full]').forEach((b) => b.addEventListener('click', () => { $('img', big).src = b.dataset.full; big.showModal(); }));
  $$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-x]')) d.close(); }));
  const dm = $('#dm'); let buying = false;
  $$('[data-demo]').forEach((b) => b.addEventListener('click', () => { if (!$('iframe', dm)) { const i = document.createElement('iframe'); i.src = 'demo/'; i.title = 'Демо платформы Türkiye Bursları'; $('.dm__f', dm).append(i); } buying = false; dm.showModal(); history.pushState({ dm: 1 }, ''); }));
  /* кнопка "Назад" на телефоне закрывает демо и оставляет на странице */
  dm.addEventListener('close', () => { if (!history.state || !history.state.dm) return; if (buying) history.replaceState(null, ''); else history.back(); });
  addEventListener('popstate', () => { if (dm.open) dm.close(); });
  addEventListener('message', (e) => { if (e.origin !== location.origin || !e.data || e.data.alternaDemo !== 'buy') return; buying = true; dm.close(); requestAnimationFrame(() => $('#price').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })); });

  /* ---------- движение ---------- */
  if (!window.gsap || !window.ScrollTrigger) { document.documentElement.classList.remove('js'); return; }
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
  const spin = (tram, px) => px / (Math.PI * tram.offsetWidth * 0.0977) * 360;
  const drive = (tram, from, dur) => { const w = $$('.tram__w', tram); return gsap.timeline().fromTo(tram, { x: from }, { x: 0, duration: dur, ease: 'power3.out' }).fromTo(w, { rotation: spin(tram, from) }, { rotation: 0, duration: dur, ease: 'power3.out' }, 0).fromTo($('.tram__b', tram), { rotation: 0 }, { rotation: 0.5, transformOrigin: '50% 90%', duration: 0.16, ease: 'power1.out', repeat: 1, yoyo: true }, dur * 0.72); };

  if (!calm) {
    const tram = $('#tram'), from = () => -(tram.offsetLeft + tram.offsetWidth + 60);
    const intro = drive(tram, from(), 2.6).from('h1 .ln', { x: -90, rotation: -220, opacity: 0, duration: 1.1, ease: 'power3.out' }, 0.1);
    intro.eventCallback('onComplete', () => {
      gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: 0.6, invalidateOnRefresh: true } }).to(tram, { x: () => innerWidth, ease: 'power1.in' }, 0).to($$('.tram__w', tram), { rotation: () => spin(tram, innerWidth), ease: 'power1.in' }, 0);
    });
    if (scrollY > 40) intro.progress(1);
    gsap.from('.fan img', { rotation: 0, x: 0, y: 40, xPercent: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06, scrollTrigger: { trigger: '.fan', start: 'top 78%' }, clearProps: 'all' });
    const t2 = $('#tram2'); gsap.set(t2, { x: () => -(t2.offsetWidth + 80) }); ScrollTrigger.create({ trigger: '.track--f', start: 'top 82%', once: true, onEnter: () => drive(t2, -(t2.offsetWidth + 80), 2.8).to(t2, { x: () => Math.max(0, (innerWidth - t2.offsetWidth) * 0.42), duration: 0 }, 0).fromTo(t2, { x: -(t2.offsetWidth + 80) }, { x: Math.max(0, (innerWidth - t2.offsetWidth) * 0.42), duration: 2.8, ease: 'power3.out', overwrite: true }, 0) });
  }

  /* поездка: секция стоит на месте, город и остановки едут навстречу */
  const ride = $('#ride'), pin = $('.ride__pin'), rt = $('.tram--r'), rw = $$('.tram__w', rt), li = $$('.stop'), db = $$('button', dots); let sw = 0, fx = 0, cur = -1, st;
  const size = () => { const W = innerWidth, H = pin.offsetHeight, m = W < 761; sw = m ? Math.round(W * 0.86) : Math.min(560, Math.max(430, W * 0.36)); const tw = m ? Math.min(W * 1.12, H * 0.62) : Math.min(W * 0.56, H * 0.86, 900); pin.style.setProperty('--sw', sw + 'px'); pin.style.setProperty('--tw', tw + 'px'); pin.style.setProperty('--tx', (m ? (W - tw) * 0.5 : W * 0.09) + 'px'); fx = m ? W * 0.05 : W * 0.29; };
  const place = (p) => {
    const run = p * (STOPS.length - 1) * sw, k = Math.round(p * (STOPS.length - 1));
    gsap.set(stops, { x: fx - run }); gsap.set(rw, { rotation: spin(rt, run) }); gsap.set('.sky--1', { x: -run * 0.12 }); gsap.set('.sky--2', { x: -run * 0.26 }); $('.rail--r').style.backgroundPosition = `0 0,${-run % 58}px 0`;
    if (k !== cur) { cur = k; li.forEach((x, n) => x.classList.toggle('on', n === k)); db.forEach((x, n) => { x.classList.toggle('on', n === k); x.classList.toggle('was', n <= k); }); $('#stage').textContent = STAGE[STOPS[k][0]]; }
  };
  size();
  const o = { p: 0 }, follow = gsap.quickTo(o, 'p', { duration: calm ? 0.01 : 0.45, ease: 'power3', onUpdate: () => place(o.p) });
  st = ScrollTrigger.create({ trigger: ride, onUpdate: (s) => follow(s.progress), start: 'top top', end: () => '+=' + (STOPS.length - 1) * (innerWidth < 761 ? 330 : 380), pin, scrub: true, invalidateOnRefresh: true, anticipatePin: 1, onRefreshInit: size, snap: calm ? false : { snapTo: 1 / (STOPS.length - 1), duration: { min: 0.15, max: 0.45 }, delay: 0.08, ease: 'power2.inOut' } });
  ScrollTrigger.addEventListener('refresh', () => { o.p = st.progress; place(o.p); }); place(0);
  db.forEach((b, k) => b.addEventListener('click', () => scrollTo({ top: st.start + (st.end - st.start) * k / (STOPS.length - 1) + 1, behavior: calm ? 'auto' : 'smooth' })));
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
