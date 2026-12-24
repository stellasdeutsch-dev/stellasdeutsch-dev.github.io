/* Демо платформы Stellas. Здесь только названия и устройство: учебного текста в файлах нет. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('#app'), crumbs = $('#crumbs'), dlg = $('#lock'), toast = $('#toast'), drawer = $('#drawer');
  const ic = (id, c = '') => `<svg class="i ${c}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const embedded = window.parent !== window;
  document.documentElement.classList.toggle('embedded', embedded);

  /* сайт, на котором стоит демо: ?s=папка&p=якорь цены&a=цвет кнопки&t=цвет текста на ней */
  const ask = new URLSearchParams(location.search), hex = (k) => (/^[0-9a-f]{6}$/.test(ask.get(k) || '') ? '#' + ask.get(k) : '');
  const site = /^[a-z0-9-]+$/.test(ask.get('s') || '') ? ask.get('s') : 'stellas-bez-kursov';
  const PRICE = `../${site}/#${/^[a-z]+$/.test(ask.get('p') || '') ? ask.get('p') : 'price'}`;
  if (hex('a')) document.documentElement.style.setProperty('--red', hex('a'));
  if (hex('t')) document.documentElement.style.setProperty('--on', hex('t'));
  $$('[data-buy]').forEach((a) => { a.href = PRICE; });

  /* ---------- данные ---------- */
  const HOME = 'A0-A1-A2 Stellas';
  const NAV = [
    { go: 'grammar', i: 'grammar', t: 'Грамматика' },
    { lock: 'newlex', i: 'case', t: 'Новая лексика' },
    { go: 'lexicon', i: 'lang', t: 'Лексика' },
    { lock: 'exam', i: 'gem', t: 'Экзамен' },
    { lock: 'roadmap', i: 'map', t: 'Дорожная карта <span class="nb">A0-A2</span>' }
  ];
  const LOCK = {
    newlex: ['Новая лексика', 'Диалоги для врача, банка, магазина и работы.'],
    exam: ['Экзамен', 'Гайды и пробники Goethe, telc, ÖSD и TestDaF.'],
    roadmap: ['Дорожная карта A0-A2', 'План на 28 недель: что учить каждый день.'],
    reading: ['Чтение', 'Гайд, как читать на немецком и понимать без словаря.'],
    listening: ['Слушание', 'Гайд, как разобрать речь на слух.'],
    speaking: ['Разговор', 'Гайд, как начать говорить вслух.'],
    writing: ['Письмо', 'Гайд и тренажёр писем.'],
    b1: ['B1', 'Вторая часть платформы: темы и гайды уровня B1.'],
    b2: ['B2', 'Вторая часть платформы: темы и гайды уровня B2.'],
    c1: ['C1', 'Вторая часть платформы: темы и гайды уровня C1.'],
    youtube: ['Ютуб', 'Каналы, отобранные по уровням.'],
    cartoons: ['Мультфильмы', 'Мультфильмы, отобранные по уровням.'],
    books: ['Книги', 'Книги, отобранные по уровням.'],
    podcasts: ['Подкасты', 'Подкасты, отобранные по уровням.'],
    films: ['Фильмы', 'Фильмы, отобранные по уровням.']
  };
  const RES = [['youtube', 'play'], ['cartoons', 'film'], ['books', 'book'], ['podcasts', 'mic'], ['films', 'phone']];
  const WORDS = [
    ['A1', 'red', [['der Termin', 'запись, встреча'], ['die Wohnung', 'квартира'], ['lernen', 'учить']]],
    ['A2', 'yellow', [['die Anmeldung', 'прописка'], ['der Vertrag', 'договор'], ['das Rezept', 'рецепт']]]
  ];
  const HABITS = [['Грамматика', 'yellow', '11011101110110', 2], ['Слова', 'green', '10111110111111', 6], ['Слушание', 'purple', '01010110011010', 0]];
  const NOTES = ['Выучить 20 слов', 'Сделать упражнение по падежам', 'Посмотреть видео о Dativ'];

  /* раздел: [иконка, название]; массив массивов рисуется вложенной группой, как на платформе */
  const GRAMMAR = [
    ['Основы', false, [['exam', 'Немецкий алфавит'], ['bookopen', 'Правила чтения и произношения'], ['ear', 'Правила чтения'], ['hand', 'Почему в немецком все существительные пишутся с большой буквы?'], ['hash', 'Порядковые числа в немецком']]],
    ['Глаголы', true, [['bolt2', 'Глаголы'],
      [['gear', 'Модальные глаголы'], ['gear', 'Модальные глаголы, вторая версия гайда'], ['puzzle', 'Отделяемые и неотделяемые приставки'], ['speaker', 'Повелительное наклонение'], ['star', 'Глаголы sein и haben'], ['puzzle', 'Приставочные глаголы'], ['refresh', 'Возвратные глаголы']],
      ['chat', 'Konjunktiv I'], ['chat', 'Konjunktiv II']]],
    ['Местоимения', true, [['user', 'Местоимения'],
      [['question', 'Неопределённые местоимения'], ['hand', 'Указательные местоимения'], ['tag', 'Притяжательные местоимения'], ['chain', 'Относительные местоимения'], ['cards', 'Множественное число: правила и исключения'], ['table', 'Таблицы склонения по падежам']]]],
    ['Существительные и артикли', true, [['cube', 'Род существительных'], ['booktext', 'Артикли в немецком языке'],
      [['cube', 'Нулевой артикль'], ['cube', 'Определённые артикли'], ['cube', 'Неопределённый артикль'], ['cube', 'Отрицательный артикль'], ['smile', 'Артикли: делаем немецкий проще']]]],
    ['Предлоги', true, [['path', 'Предлоги'],
      [['path', 'Предлоги винительного падежа'], ['path', 'Предлоги родительного падежа'], ['path', 'Предлоги дательного падежа'], ['clock', 'Предлоги времени'], ['map', 'Предлоги места']],
      ['sparkle', 'Как запомнить предлоги?']]],
    ['Падежи', true, [['table', 'Падежи'],
      [['crown', 'Nominativ, именительный падеж'], ['hand', 'Dativ, дательный падеж'], ['star', 'Akkusativ, винительный падеж'], ['tag', 'Genitiv, родительный падеж']],
      ['scales', 'Akkusativ или Dativ? Как разобраться с падежами']]],
    ['Построение предложения', true, [['puzzle', 'Структура немецкого предложения'],
      [['chain', 'Союзы в немецком языке'], ['chain', 'Союзы, дополнение'], ['scales', 'Obwohl или Trotzdem'], ['chat', 'Немецкие союзы и вводные слова'], ['question', 'Как задавать вопросы: порядок слов и виды'], ['question', 'Вопросы без вопросительного слова'], ['hand', 'Отрицание в немецком языке'], ['scales', 'Сравнительные предложения'], ['puzzle', 'Прямой порядок слов'], ['puzzle', 'Обратный порядок слов'], ['puzzle', 'Порядок слов в сложных предложениях']]]],
    ['Прилагательные', true, [['smile', 'Прилагательные'], ['chart', 'Степени сравнения прилагательных']]],
    ['Время', true, [['clock', 'Времена'],
      [['clock', 'Präsens, настоящее время'], ['clock', 'Präteritum, прошедшее время'], ['clock', 'Perfekt, прошедшее время'], ['calendar', 'Futur I, будущее время'], ['calendar', 'Futur II, будущее время']]]]
  ];
  const PHOTO = [['Еда', '🥨', 'food'], ['Ресторан', '☕', 'restaurant'], ['Семья', '👪', 'family'], ['Больница', '🏥', 'hospital'], ['Дом и мебель', '🛋️', 'home'], ['Внешность', '🧥', 'look'], ['Характер', '🎭', 'character'], ['Влюблённость', '❤️', 'love']];
  const PLAIN = [['Погода', '🌦️'], ['Деньги', '💶'], ['Транспорт', '🚌'], ['Время', '⏰'], ['Профессия', '👷'], ['Университет', '🎓'], ['Узнать дорогу', '🧭'], ['На природе', '🌲'], ['Смартфон', '📱'], ['Отпуск', '🏖️'], ['Гостиница', '🏨'], ['Хобби', '🎨'], ['Тело', '💪'], ['На кухне', '🍳'], ['В санузле', '🛁'], ['В гостиной', '📺'], ['Дома', '🏠'], ['На балконе или в саду', '🪴'], ['В спальне', '🛏️'], ['Мать на детской площадке', '🧸'], ['Спорт', '⚽'], ['Одежда', '👕'], ['Город', '🏙️'], ['Покупки', '🛍️'], ['Праздники', '🎉'], ['Друзья и встречи', '🤝'], ['Животные', '🐈'], ['Работа в офисе', '💼']];
  const MORE = [['star', 'ТОП 100 самых используемых слов'], ['bolt2', '100 важных глаголов'], ['chat', 'Диалоги для начинающих'], ['exam', 'Тест на определение уровня A1'], ['exam', 'Тест на определение уровня A2'], ['games', 'Онлайн-игры для изучения немецкого']];

  /* все уроки, до которых можно дойти: id нужен только для переходов внутри демо */
  const PAGES = {};
  let n = 0;
  const lesson = (from, i, t, x = {}) => { const id = 'p' + (++n); PAGES[id] = { from, i, t, ...x }; return id; };
  const mark = (items) => items.map((it) => (Array.isArray(it[0]) ? mark(it) : { id: lesson('grammar', it[0], it[1]), i: it[0], t: it[1] }));
  const GR = GRAMMAR.map(([t, group, items]) => ({ t, group, items: mark(items) }));
  const PLAN = lesson('grammar', 'sparkle', 'План');
  const TOPICS = [...PHOTO.map(([t, e, img]) => ({ t, e, img, id: lesson('lexicon', '', t, { e, img }) })), ...PLAIN.map(([t, e]) => ({ t, e, id: lesson('lexicon', '', t, { e }) }))];
  const EXTRA = MORE.map(([i, t]) => ({ i, t, id: lesson('lexicon', i, t) }));

  /* то, что посетитель успел накликать, живет, пока открыта страница */
  const state = { notes: [false, false, false], words: {}, habits: [false, false, false], more: false, q: '', find: false, star: {} };

  /* ---------- куски страниц ---------- */
  const flag = (c) => `<svg class="${c}" viewBox="0 0 64 48" aria-hidden="true"><path class="fl-o" d="M9 9c9-5 17-3 24 0s14 4 22-1l3 28c-8 5-16 4-23 1s-15-5-23 0z"/><path fill="#1d1d1d" d="M9 9c9-5 17-3 24 0s14 4 22-1l1 9.400c-8 5-15 4-22 1s-15-5-24 0z"/><path fill="#dd2a2a" d="M10 18.400c9-5 17-3 24 0s14 4 22-1l1 9.300c-8 5-15 4-22 1s-15-5-24 0z"/><path fill="#f6c52b" d="M11 27.700c9-5 17-3 24 0s14 4 22-1l1 9.300c-8 5-16 4-23 1s-15-5-23 0z"/></svg>`;
  const link = (o, c = '') => {
    const a = o.go ? `href="#${o.go}" data-go="${o.go}"` : `href="#" data-lock="${o.lock}"`;
    return `<a class="lk ${c}" ${a}>${ic(o.i, 'g')}<span>${o.t}</span>${o.lock ? ic('lock', 'lk-l') + '<span class="vh">закрыто в демо</span>' : ''}</a>`;
  };
  const box = (inner, c = '') => `<div class="box ${c}">${inner}</div>`;
  const nav = (cur) => box(`${ic('knight', 'g box-i')}<div class="box-b"><b>Навигация</b>
    <a class="hb" href="#home" data-go="home">${ic('star', 'g')}Главная страница</a>
    <nav class="nv" aria-label="Разделы платформы">${NAV.map((o) => link(o, o.go === cur ? 'is-cur' : '')).join('')}</nav></div>`, 'box--i');
  const head = (cover, icon, title) => `<div class="cover${cover ? '' : ' cover--no'}"${cover ? ` style="background-image:url(img/${cover}.webp)"` : ''}></div>
    <div class="pg"><div class="pi${cover ? '' : ' pi--no'}">${icon}</div><h1 tabindex="-1">${title}</h1>`;

  const views = {};
  views.home = () => head('cover-home', flag('fl'), `${flag('fl-s')}${HOME}`) + `
    <div class="cols"><div class="col">
      ${nav('home')}
      ${box(`<div class="clock" role="img" aria-label="Часы"><span id="hh"></span><span id="mm"></span></div>`)}
      ${box(`${ic('note', 'g box-i')}<div class="box-b">Заметки<ul class="todo">${NOTES.map((t, k) => `<li><label><input type="checkbox" data-note="${k}"${state.notes[k] ? ' checked' : ''}><i>${ic('check')}</i><span>${t}</span></label></li>`).join('')}</ul></div>`, 'box--i')}
      ${box(`<div class="box-b">Другие уровни<div class="nv">${['b1', 'b2', 'c1'].map((l) => link({ lock: l, i: 'chart', t: l.toUpperCase() })).join('')}</div></div>`)}
      ${[['reading', 'booktext'], ['listening', 'phones'], ['speaking', 'chat'], ['writing', 'pen']].map(([l, i]) => box(link({ lock: l, i, t: LOCK[l][0] }), 'box--r')).join('')}
    </div><div class="col">
      ${box(`${ic('cards', 'g box-i')}<div class="box-b">Подборка ресурсов
        <div class="bar"><span class="tab">${ic('grid')}Для уровня A1+</span></div>
        <div class="gal gal--3">${RES.map(([l, i]) => `<a class="cd" href="#" data-lock="${l}"><img src="img/res-${l}.webp" width="440" height="202" alt="" loading="lazy"><span class="cd-t">${ic(i, 'g')}<span>${LOCK[l][0]}</span>${ic('lock', 'lk-l')}<span class="vh">закрыто в демо</span></span></a>`).join('')}</div></div>`, 'box--i')}
      ${box(`${ic('calendar', 'g box-i')}<div class="box-b">Трекер привычек<div class="hbt" id="habits"></div></div>`, 'box--i')}
      ${box(`<div class="box-b"><h2 class="h3">Система для запоминания слов</h2>
        <div class="srs-b"><button type="button" class="hb" data-all="1">${ic('check', 'g')}Показать перевод всех слов</button><button type="button" class="hb" data-all="0">Скрыть перевод</button></div>
        <div class="srs" id="srs"></div></div>`)}
    </div></div></div>`;

  const row = (o) => `<a class="rw" href="#${o.id}" data-go="${o.id}">${ic(o.i, 'g')}<span>${o.t}</span></a>`;
  const group = (items) => items.map((it) => (Array.isArray(it) ? `<div class="grp">${group(it)}</div>` : row(it))).join('');
  views.grammar = () => head('cover-grammatik', ic('grammar', 'g'), 'Грамматика') + nav('grammar') + box(row({ id: PLAN, i: 'sparkle', t: 'План' }), 'box--r') +
    GR.map((s, k) => `<section id="s${k}"><h2>${s.t}:</h2>${s.group ? `<div class="grp">${group(s.items)}</div>` : s.items.map((o) => box(row(o), 'box--r')).join('')}</section>`).join('') +
    `</div><nav class="toc" aria-label="Темы грамматики">${GR.map((s, k) => `<a href="#s${k}" data-sec="s${k}"><i></i><span>${s.t}</span></a>`).join('')}</nav>`;

  const card = (o) => `<a class="cd${o.img ? '' : ' cd--p'}" href="#${o.id}" data-go="${o.id}">${o.img ? `<img src="img/t-${o.img}.webp" width="554" height="292" alt="" loading="lazy">` : '<span class="sk" aria-hidden="true"><i></i><i></i><i></i></span>'}<span class="cd-t"><span class="em" aria-hidden="true">${o.e}</span><span>${o.t}</span></span></a>`;
  const topics = () => {
    const q = state.q.trim().toLowerCase().replace(/ё/g, 'е');
    const all = q ? TOPICS.filter((o) => o.t.toLowerCase().replace(/ё/g, 'е').includes(q)) : state.more ? TOPICS : TOPICS.slice(0, PHOTO.length);
    $('#topics').innerHTML = all.map(card).join('') || '<p class="none">Такой темы нет. Есть, например, "Еда" и "Город".</p>';
    $('#more').hidden = !!q || state.more;
  };
  views.lexicon = () => head('cover-lexika', ic('lang', 'g'), 'Лексика') + nav('lexicon') + `
    <section><div class="db"><h2>Темы:</h2><div class="find${state.find ? ' is-on' : ''}"><button type="button" data-find aria-label="Поиск по темам" aria-expanded="${state.find}">${ic('search')}</button><input id="q" type="search" placeholder="Найти тему" aria-label="Найти тему" value="${state.q.replace(/"/g, '&quot;')}"></div></div>
      <div class="gal gal--4" id="topics"></div><button type="button" class="ld" id="more">${ic('arrowdown')}Показать ещё ${PLAIN.length} тем</button></section>
    <section><h2>Больше материала:</h2><div class="gal gal--3 gal--t">${EXTRA.map((o) => box(row(o), 'box--r')).join('')}</div></section></div>`;

  views.lesson = (p) => {
    const lex = p.from === 'lexicon' && p.e;
    const line = (w) => `<i style="width:${w}%"></i>`;
    return head(p.img ? 't-' + p.img : '', p.e ? `<span class="em">${p.e}</span>` : ic(p.i, 'g'), p.t) + `
      <div class="ls"><div class="ls-s" aria-hidden="true">
        ${lex ? `<div class="tb">${['Слово', 'Перевод', 'Озвучка'].map((h) => `<b>${h}</b>`).join('')}${Array.from({ length: 8 }, (_, k) => `<span>${line([62, 48, 70, 55, 66, 44, 58, 72][k])}</span><span>${line([54, 66, 46, 72, 50, 60, 68, 42][k])}</span><span class="sp">${ic('speaker')}</span>`).join('')}</div>`
        : `<p class="hl">${line(34)}</p><p>${line(96)}${line(91)}${line(74)}</p><div class="co">${ic('sparkle', 'g')}<p>${line(88)}${line(63)}</p></div><p class="hl">${line(27)}</p><p>${line(93)}${line(84)}${line(97)}${line(52)}</p><div class="tb tb--g">${Array.from({ length: 12 }, (_, k) => `<span>${line([58, 40, 66, 48, 70, 52, 44, 62, 50, 68, 42, 56][k])}</span>`).join('')}</div>`}
      </div>
      <div class="ls-l"><div class="ls-c">${ic('lock')}<h2>${lex ? 'Слова темы откроются после оплаты' : 'Урок откроется после оплаты'}</h2>
        <p>${lex ? 'Внутри слова с переводом, транскрипцией и озвучкой.' : 'Внутри правило на русском, примеры и упражнения с ответами.'}</p>
        <div class="bt"><a class="buy" href="${PRICE}" data-buy>Получить доступ</a><a class="gh" href="#${p.from}" data-go="${p.from}">${p.from === 'grammar' ? 'Назад к грамматике' : 'Назад к лексике'}</a></div></div></div></div></div>`;
  };

  /* ---------- живые части главной ---------- */
  const paintWords = () => {
    const el = $('#srs'); if (!el) return;
    el.innerHTML = WORDS.map(([lv, c, ws]) => `<div class="srs-c srs-c--${c}"><span class="lv">${lv}</span>${ws.map(([w, tr]) => {
      const on = !!state.words[w];
      return `<div class="wd"><b lang="de">${w}</b><label class="ck"><input type="checkbox" data-word="${w}"${on ? ' checked' : ''}><i>${ic('check')}</i><span>Показать перевод</span></label><span class="tr${on ? ' is-on' : ''}">${on ? tr : ''}</span><span class="st"><i></i>Überprüfen</span></div>`;
    }).join('')}</div>`).join('');
  };
  const paintHabits = () => {
    const el = $('#habits'); if (!el) return;
    el.innerHTML = HABITS.map(([t, c, days, streak], k) => {
      const on = state.habits[k];
      return `<div class="hr"><span class="hn hn--${c}">${t}</span><span class="dy" aria-hidden="true">${[...days].map((d) => `<i class="${d === '1' ? 'on' : ''}"></i>`).join('')}<i class="now${on ? ' on' : ''}"></i></span><span class="sn">${ic('flame')}${streak + (on ? 1 : 0)}</span><button type="button" class="do${on ? ' is-on' : ''}" data-habit="${k}" aria-pressed="${on}">${on ? 'Готово' : 'Сделать'}</button></div>`;
    }).join('');
  };
  const tick = () => {
    const h = $('#hh'); if (!h) return;
    const d = new Date(), z = (v) => String(v).padStart(2, '0');
    h.textContent = z(d.getHours()); $('#mm').textContent = z(d.getMinutes());
  };
  setInterval(tick, 5000);

  /* ---------- переходы ---------- */
  const past = [], next = [];
  let cur = null;
  const titleOf = (id) => ({ home: HOME, grammar: 'Грамматика', lexicon: 'Лексика' }[id] || PAGES[id].t);
  const iconOf = (id) => (id === 'home' ? flag('fl-c') : id === 'grammar' ? ic('grammar', 'g') : id === 'lexicon' ? ic('lang', 'g') : PAGES[id].e ? `<span class="em">${PAGES[id].e}</span>` : ic(PAGES[id].i, 'g'));
  const draw = (id, y = 0, focus = true) => {
    cur = id;
    const p = PAGES[id];
    app.className = 'v-' + (p ? 'lesson' : id);
    app.innerHTML = (p ? views.lesson(p) : views[id]());
    const path = p ? ['home', p.from, id] : id === 'home' ? ['home'] : ['home', id];
    crumbs.innerHTML = path.map((x, k) => (k === path.length - 1 ? `<span aria-current="page">${iconOf(x)}<b>${titleOf(x)}</b></span>` : `<a href="#${x}" data-go="${x}">${iconOf(x)}<b>${titleOf(x)}</b></a><i>/</i>`)).join('');
    if (id === 'home') { paintWords(); paintHabits(); tick(); }
    if (id === 'lexicon') topics();
    $('#back').disabled = !past.length; $('#fwd').disabled = !next.length;
    const s = $('#star'); s.classList.toggle('is-on', !!state.star[id]); s.setAttribute('aria-pressed', !!state.star[id]);
    document.title = titleOf(id) + ' | Демо платформы Stellas';
    scrollTo(0, y);
    app.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches && app.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: 'ease-out' });
    if (focus) $('h1', app).focus({ preventScroll: true });
    if (!embedded) history.replaceState(null, '', location.pathname + location.search + (id === 'home' || p ? '' : '#' + id));
  };
  const go = (id) => { if (id === cur) return scrollTo({ top: 0, behavior: 'smooth' }); if (cur) past.push([cur, scrollY]); next.length = 0; draw(id); };
  const step = (from, to) => { if (!from.length) return; to.push([cur, scrollY]); const [id, y] = from.pop(); draw(id, y); };

  const buy = () => {
    if (embedded) parent.postMessage({ stellasDemo: 'buy' }, location.origin);
    else location.href = PRICE;
  };
  const lock = (k) => { const [t, d] = LOCK[k]; $('#lock-t').textContent = `Раздел "${t}" закрыт в демо`; $('#lock-p').textContent = d; dlg.showModal(); };
  let tt = 0;
  const say = (t) => { toast.textContent = t; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-on'), 1800); };

  $('#drawer-n').innerHTML = link({ go: 'home', i: 'star', t: 'Главная страница' }) + NAV.map((o) => link(o)).join('');

  document.addEventListener('click', (e) => {
    const t = (s) => e.target.closest(s);
    const g = t('[data-go]'), l = t('[data-lock]'), s = t('[data-sec]');
    if (t('a')) e.preventDefault();
    if (g) { drawer.open && drawer.close(); go(g.dataset.go); }
    else if (l) { drawer.open && drawer.close(); lock(l.dataset.lock); }
    else if (s) $('#' + s.dataset.sec).scrollIntoView({ behavior: 'smooth' });
    else if (t('[data-buy]')) { dlg.open && dlg.close(); buy(); }
    else if (t('[data-close]') || e.target === dlg || e.target === drawer) { dlg.open && dlg.close(); drawer.open && drawer.close(); }
    else if (t('#back')) step(past, next);
    else if (t('#fwd')) step(next, past);
    else if (t('#menu')) drawer.showModal();
    else if (t('#star')) { state.star[cur] = !state.star[cur]; const b = $('#star'); b.classList.toggle('is-on', state.star[cur]); b.setAttribute('aria-pressed', state.star[cur]); say(state.star[cur] ? 'Добавлено в избранное' : 'Убрано из избранного'); }
    else if (t('[data-off]')) say('В демо эта кнопка не работает');
    else if (t('#more')) { state.more = true; topics(); $$('#topics .cd')[PHOTO.length].focus({ preventScroll: true }); }
    else if (t('[data-find]')) { state.find = !state.find; const f = t('.find'), q = $('#q'); f.classList.toggle('is-on', state.find); $('button', f).setAttribute('aria-expanded', state.find); if (state.find) q.focus(); else { state.q = q.value = ''; topics(); } }
    else if (t('[data-all]')) { const on = t('[data-all]').dataset.all === '1'; WORDS.forEach((c) => c[2].forEach(([w]) => { state.words[w] = on; })); paintWords(); }
    else if (t('[data-habit]')) { const k = +t('[data-habit]').dataset.habit; state.habits[k] = !state.habits[k]; paintHabits(); $(`[data-habit="${k}"]`).focus(); }
  });
  document.addEventListener('change', (e) => {
    const d = e.target.dataset;
    if (d.note) state.notes[d.note] = e.target.checked;
    if (d.word) { state.words[d.word] = e.target.checked; paintWords(); $(`[data-word="${d.word}"]`).focus(); }
  });
  document.addEventListener('input', (e) => { if (e.target.id === 'q') { state.q = e.target.value; topics(); } });

  const first = location.hash.slice(1);
  draw(['grammar', 'lexicon'].includes(first) ? first : 'home', 0, false);
})();
