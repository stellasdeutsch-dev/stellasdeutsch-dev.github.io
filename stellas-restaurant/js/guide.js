/* Гайд: озвучка фраз, сборка брони и заказа, перевод в рассказе, диалог с официантом. Работает и без анимаций. */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const laut = window.stellasLaut;
  const layout = () => window.ScrollTrigger && ScrollTrigger.refresh();

  /* ---------- озвучка: один проигрыватель на всю страницу ---------- */
  const audio = new Audio();
  let now = null;
  const stop = () => { if (now) now.classList.remove("is-on"); now = null; };
  audio.addEventListener("ended", stop);
  const play = (id, el) => {
    if (now === el && !audio.paused) { audio.pause(); return stop(); }
    stop(); now = el; el.classList.add("is-on");
    audio.src = `assets/audio/${id}.mp3`;
    audio.play().catch((e) => { if (e.name !== "AbortError" && now === el) stop(); });
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (b) play(b.dataset.a, b);
  });

  /* ---------- бронь ---------- */
  const DAY = { mo: ["Montag", "понедельник"], fr: ["Freitag", "пятницу"], sa: ["Samstag", "субботу"] };
  const NUM = { 2: "двоих", 4: "четверых", 6: "шестерых" };
  const val = (n, c) => $(`input[name="${n}"]:checked`, c).value;
  const book = $(".book__f"), brass = $(".brass"), bookBtn = $("[data-book]");
  const setBook = (e) => {
    const d = val("day", book), h = val("hour", book), n = val("num", book);
    bookBtn.dataset.a = `t-${d}-${h}-${n}`;
    $("[data-b-day]").textContent = DAY[d][0]; $("[data-b-hour]").textContent = `${h} Uhr`; $("[data-b-num]").textContent = `${n} Personen`;
    $("[data-b-lt]").textContent = laut($(".say__de", bookBtn).textContent);
    $("[data-b-ru]").textContent = `Я хочу забронировать столик на ${DAY[d][1]} в ${h}:00 на ${NUM[n]}.`;
    $("[data-brass-day]").textContent = `${DAY[d][0]}, ${h}:00`; $("[data-brass-n]").textContent = `${n} Personen`;
    if (e && !calm) { brass.classList.remove("is-new"); void brass.offsetWidth; brass.classList.add("is-new"); }
  };
  book.addEventListener("change", setBook); setBook();

  /* ---------- заказ ---------- */
  /* немецкий в винительном, русский, род: только мужской меняет артикль */
  const FOOD = {
    burger: ["den Burger", "бургер", "der Burger"], salat: ["den Salat", "салат", "der Salat"], suppe: ["die Suppe", "суп", "die Suppe"],
    schwein: ["das Schweinefleisch", "свинину", "das Schweinefleisch"], huhn: ["das Hühnerfleisch", "курицу", "das Hühnerfleisch"],
    rind: ["das Rindfleisch", "говядину", "das Rindfleisch"], lamm: ["das Lammfleisch", "баранину", "das Lammfleisch"],
    nudel: ["das Nudelgericht", "блюдо из макарон", "das Nudelgericht"], auflauf: ["den Auflauf", "запеканку", "der Auflauf"],
    pommes: ["die Pommes", "картофель фри", "die Pommes"], kartoffel: ["die Ofenkartoffel", "запеченный картофель", "die Ofenkartoffel"],
    kuchen: ["den Kuchen", "торт", "der Kuchen"], eis: ["das Eis", "мороженое", "das Eis"]
  };
  const DRINK = { bier: ["ein Bier", "пиво"], wasser: ["eine Flasche Mineralwasser", "бутылку минералки"], saft: ["einen Saft", "сок"], tee: ["einen Tee", "чай"], kaffee: ["einen Kaffee", "кофе"] };
  const order = $(".order"), orderBtn = $("[data-order]"), slip = $(".slip");
  const setOrder = (e) => {
    const f = val("food", order), d = val("drink", order), [de, ru, nom] = FOOD[f];
    orderBtn.dataset.a = `o-${f}-${d}`;
    $("[data-o-food]").textContent = de; $("[data-o-drink]").textContent = DRINK[d][0];
    $("[data-o-lt]").textContent = laut($(".slip__de").textContent);
    $("[data-o-ru]").textContent = `Мне ${ru} и ${DRINK[d][1]}, пожалуйста.`;
    $("[data-o-tip]").innerHTML = de === nom
      ? `<b lang="de">${nom} → ${de}.</b> После <span lang="de">nehme</span> артикль не меняется. Тут можно выдохнуть.`
      : `<b lang="de">${nom} → ${de}.</b> После <span lang="de">nehme</span> мужской род меняет артикль. Остальные живут спокойно.`;
    if (!e) return;
    const it = e.target.closest(".dish"), sh = it.parentElement;
    sh.scrollTo({ left: it.offsetLeft - (sh.clientWidth - it.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
    if (!calm) { slip.classList.remove("is-new"); void slip.offsetWidth; slip.classList.add("is-new"); }
  };
  order.addEventListener("change", setOrder); setOrder();

  /* ---------- слова: спрятать перевод ---------- */
  const menu = $("[data-menu]"), hide = $("[data-hide]");
  hide.addEventListener("click", () => {
    const on = menu.classList.toggle("is-hidden");
    hide.setAttribute("aria-pressed", on);
    $("span", hide).textContent = on ? "Показать перевод" : "Скрыть перевод";
    $$(".word.is-seen", menu).forEach((w) => w.classList.remove("is-seen"));
  });
  menu.addEventListener("click", (e) => { const w = e.target.closest(".word"); if (w) w.classList.add("is-seen"); });

  /* ---------- видео: YouTube грузится только по нажатию ---------- */
  $$("[data-yt]").forEach((b) => b.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&playsinline=1&rel=0`;
    f.title = b.getAttribute("aria-label"); f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    audio.pause(); stop(); b.replaceWith(f); f.focus();
  }));

  /* ---------- рассказ ---------- */
  const story = $("[data-story]"), all = $("[data-all]");
  const show = (w, on) => {
    const open = w.getAttribute("aria-expanded") === "true";
    if (open === on) return;
    w.setAttribute("aria-expanded", on);
    if (on) { const t = document.createElement("span"); t.className = "tr"; t.lang = "ru"; t.textContent = `${laut(w.textContent)} ${w.dataset.ru}`; w.after(" ", t); }
    else { w.nextElementSibling.remove(); w.nextSibling.remove(); }
  };
  const words = $$(".tw", story);
  story.addEventListener("click", (e) => { const w = e.target.closest(".tw"); if (w) { show(w, w.getAttribute("aria-expanded") !== "true"); layout(); } });
  story.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".tw")) { e.preventDefault(); e.target.click(); } });
  all.addEventListener("click", () => {
    const on = words.some((w) => w.getAttribute("aria-expanded") !== "true");
    words.forEach((w) => show(w, on));
    all.textContent = on ? "Скрыть перевод" : "Показать весь перевод"; layout();
  });

  /* ---------- диалог с официантом ---------- */
  const TALK = [
    { k: "Guten Abend! Haben Sie reserviert?", ru: "Добрый вечер! Вы бронировали?", a: "Ja, einen Tisch für vier Personen.", no: [["Ja, die Rechnung, bitte.", "Ты еще не сел, а уже просишь счет."], ["Ja, ich zahle in bar.", "Платить будешь потом. Спросили про бронь."]] },
    { k: "Was möchten Sie trinken?", ru: "Что будете пить?", a: "Eine Flasche Mineralwasser, bitte.", no: [["Ist dieser Platz frei?", "Ты спросил у официанта, свободно ли место. Ты на нем сидишь."], ["Stimmt so.", "Сдачи не надо? Ты еще ничего не заказал."]] },
    { k: "Haben Sie schon gewählt?", ru: "Вы уже выбрали?", a: "Ja, ich nehme den Burger.", no: [["Ja, ich nehme der Burger.", "Почти. После nehme артикль der превращается в den. Обидно, знаю."], ["Ja, ich nehme das Trinkgeld.", "Ты заказал чаевые. Обычно их оставляют."]] },
    { k: "Hat es Ihnen geschmeckt?", ru: "Вам понравилось?", a: "Ja, sehr lecker, danke!", no: [["Ja, für Montag, bitte.", "Тебя спросили про еду, а ты бронируешь понедельник."], ["Ja, die Karte, bitte.", "Меню уже было. Спрашивают, вкусно ли."]] },
    { k: "Zahlen Sie zusammen oder getrennt?", ru: "Вы платите вместе или раздельно?", a: "Getrennt, bitte.", no: [["Lecker, bitte.", "Lecker значит вкусно. Приятно, но кто платит?"], ["Ich nehme die Suppe.", "Суп был. Теперь пора платить."]] },
    { k: "Das macht 36,50 Euro.", ru: "С вас 36,50 евро.", a: "Vierzig Euro. Stimmt so.", no: [["Darf ich mich hier hinsetzen?", "Садиться поздно. Ты уходишь."], ["Was können Sie empfehlen?", "Совет по меню надо было просить час назад."]] }
  ];
  const talk = $("[data-talk]"), say = '<svg class="ic" aria-hidden="true"><use href="#i-say"/></svg>';
  let first = 0;
  const el = (tag, cls, html) => { const n = document.createElement(tag); n.className = cls; if (html) n.innerHTML = html; return n; };
  const bubble = (who, id, de, ru) => el("div", `bub bub--${who}`, `<button type="button" data-a="${id}"><span><span lang="de">${de}</span><span class="lt">${laut(de)}</span></span>${say}</button>${ru ? `<small>${ru}</small>` : ""}`);
  const ask = (i) => {
    const t = TALK[i], turn = el("div", "turn"), opts = el("div", "opts"), note = el("p", "opts__n");
    note.setAttribute("role", "status");
    turn.append(bubble("k", `k-${i + 1}`, t.k, t.ru));
    let clean = true;
    const list = [[t.a, null], ...t.no], at = [2, 0, 1, 2, 0, 1][i];
    list.splice(at, 0, list.shift());
    list.forEach(([de, why]) => {
      const b = el("button", "opt"); b.type = "button"; b.innerHTML = `<span lang="de">${de}</span><span class="lt">${laut(de)}</span>`;
      b.addEventListener("click", () => {
        if (why) { clean = false; b.disabled = true; b.classList.add("is-no"); note.textContent = why; return layout(); }
        if (clean) first++;
        const me = bubble("g", `g-${i + 1}`, t.a);
        opts.replaceWith(me); note.remove();
        play(`g-${i + 1}`, $("button", me));
        const next = i + 1 < TALK.length ? ask(i + 1) : end();
        talk.append(next); layout();
        /* держим новый вопрос на экране, фокус переводим к нему */
        const f = $("button", next); f && f.focus({ preventScroll: true });
        const r = next.getBoundingClientRect();
        if (r.bottom > innerHeight - 16) scrollBy({ top: Math.min(r.bottom - innerHeight + 24, r.top - 80), behavior: calm ? "auto" : "smooth" });
      });
      opts.append(b);
    });
    turn.append(opts, note);
    return turn;
  };
  const end = () => {
    const d = el("div", "fin", `<p class="fin__n">${first} из ${TALK.length}</p><p>${first === TALK.length ? "Все верно с первого раза. Иди бронируй столик, пока помнишь." : "Ужин состоялся, никто не пострадал. Пройди еще раз, ошибок станет меньше."}</p><p><button class="link" type="button"><svg class="ic" aria-hidden="true"><use href="#i-again"/></svg>Пройти еще раз</button></p>`);
    $(".link", d).addEventListener("click", start);
    return d;
  };
  const start = () => { first = 0; talk.replaceChildren(ask(0)); layout(); };
  start();
})();
