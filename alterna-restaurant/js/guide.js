/* Гайд: озвучка фраз, сборка брони и заказа, перевод в рассказе, диалог с официантом. Тексты лежат в data.js */
(() => {
  const G = window.GUIDE, read = window.guideRead;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fill = (t, o) => t.replace(/\{(\w)\}/g, (_, k) => o[k]);
  const pop = (el) => { if (calm) return; el.classList.remove("is-new"); void el.offsetWidth; el.classList.add("is-new"); };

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
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-a]"); if (b) play(b.dataset.a, b); });

  /* ---------- бронь ---------- */
  const val = (n, c) => $(`input[name="${n}"]:checked`, c).value;
  const book = $(".book__f"), sign = $(".sign"), bookBtn = $("[data-book]");
  const setBook = (e) => {
    const [d, h, n] = [["day", G.days], ["hour", G.hours], ["num", G.nums]].map(([k, a]) => a.find((x) => x[0] === val(k, book)));
    bookBtn.dataset.a = `t-${d[0]}-${h[0]}-${n[0]}`;
    $("[data-b-day]").textContent = d[1]; $("[data-b-hour]").textContent = h[2]; $("[data-b-num]").textContent = n[1];
    $("[data-b-lt]").textContent = read($(".say__de", bookBtn).textContent);
    $("[data-b-ru]").textContent = fill(G.bookRu, { d: d[2], h: h[3], n: n[2] });
    $("[data-sign-day]").textContent = `${d[1]}, ${h[1]}`; $("[data-sign-n]").textContent = n[3];
    if (e) pop(sign);
  };
  book.addEventListener("change", setBook); setBook();

  /* ---------- заказ ---------- */
  const order = $(".order"), orderBtn = $("[data-order]"), slip = $(".slip"), up = (t) => t[0].toLocaleUpperCase(G.lang) + t.slice(1);
  const setOrder = (e) => {
    const f = val("food", order), d = val("drink", order), F = G.food[f], D = G.drink[d];
    orderBtn.dataset.a = `o-${f}-${d}`;
    $("[data-o-food]").textContent = F[0]; $("[data-o-drink]").textContent = D[0];
    $("[data-o-lt]").textContent = read($(".slip__de").textContent);
    $("[data-o-ru]").textContent = fill(G.orderRu, { f: F[1], d: D[1] });
    $("[data-o-tip]").innerHTML = G.lang === "en"
      ? `<b lang="en">${F[0]}</b>: блюдо из меню, вы оба знаете какое. Поэтому the. <b lang="en">${D[0]}</b>: ${D[2]}`
      : `<b lang="tr">${F[2][0]} → ${F[2][1]}.</b> ${f === "pasta" ? "Осторожно, это торт. Макароны тут makarna. " : ""}Блюдо уже назвали? Оно отращивает окончание: <span lang="tr">${up(F[2][1])} alayım.</span>`;
    if (!e) return;
    const it = e.target.closest(".dish"), sh = it.parentElement;
    sh.scrollTo({ left: it.offsetLeft - (sh.clientWidth - it.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
    pop(slip);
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
    f.className = "vid"; f.title = b.getAttribute("aria-label"); f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    audio.pause(); stop(); b.replaceWith(f); f.focus();
  }));

  /* ---------- рассказ ---------- */
  const story = $("[data-story]"), all = $("[data-all]"), words = $$(".tw", story);
  const open = (w) => w.getAttribute("aria-expanded") === "true";
  const show = (w, on) => {
    if (open(w) === on) return;
    w.setAttribute("aria-expanded", on);
    if (on) { const t = document.createElement("span"); t.className = "tr"; t.textContent = `${read(w.textContent)} ${w.dataset.ru}`; w.after(" ", t); }
    else { w.nextElementSibling.remove(); w.nextSibling.remove(); }
  };
  story.addEventListener("click", (e) => { const w = e.target.closest(".tw"); if (w) show(w, !open(w)); });
  story.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".tw")) { e.preventDefault(); e.target.click(); } });
  all.addEventListener("click", () => {
    const on = words.some((w) => !open(w));
    words.forEach((w) => show(w, on));
    all.textContent = on ? "Скрыть перевод" : "Показать весь перевод";
  });

  /* ---------- диалог с официантом ---------- */
  const talk = $("[data-talk]"), ico = (n) => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  let first = 0;
  const el = (tag, cls, html = "") => { const n = document.createElement(tag); n.className = cls; n.innerHTML = html; return n; };
  const line = (t) => `<span lang="${G.lang}">${t}</span><span class="lt">${read(t)}</span>`;
  const bubble = (who, id, t, ru) => el("div", `bub bub--${who}`, `<button type="button" data-a="${id}"><span>${line(t)}</span>${ico("say")}</button>${ru ? `<small>${ru}</small>` : ""}`);
  const ask = (i) => {
    const t = G.talk[i], turn = el("div", "turn"), opts = el("div", "opts"), note = el("p", "opts__n");
    note.setAttribute("role", "status");
    turn.append(bubble("k", `k-${i + 1}`, t.k, t.ru));
    let clean = true;
    const list = [...t.no]; list.splice([2, 0, 1, 2, 0, 1][i], 0, [t.a, null]);
    list.forEach(([text, why]) => {
      const b = el("button", "opt", line(text)); b.type = "button";
      b.addEventListener("click", () => {
        if (why) { clean = false; b.disabled = true; b.classList.add("is-no"); note.textContent = why; return; }
        if (clean) first++;
        const me = bubble("g", `g-${i + 1}`, t.a);
        opts.replaceWith(me); note.remove(); play(`g-${i + 1}`, $("button", me));
        const next = i + 1 < G.talk.length ? ask(i + 1) : end();
        talk.append(next);
        const f = $("button", next); if (f) f.focus({ preventScroll: true });
        const r = next.getBoundingClientRect();
        if (r.bottom > innerHeight - 16) scrollBy({ top: Math.min(r.bottom - innerHeight + 24, r.top - 80), behavior: calm ? "auto" : "smooth" });
      });
      opts.append(b);
    });
    turn.append(opts, note);
    return turn;
  };
  const end = () => {
    const d = el("div", "done", `<p class="done__n">${first} из ${G.talk.length}</p><p>${first === G.talk.length ? "Все верно с первого раза. Иди бронируй столик, пока помнишь." : "Ужин состоялся, никто не пострадал. Пройди еще раз, ошибок станет меньше."}</p><p><button class="link" type="button">${ico("again")}Пройти еще раз</button></p>`);
    $(".link", d).addEventListener("click", start);
    return d;
  };
  const start = () => { first = 0; talk.replaceChildren(ask(0)); };
  start();

  /* ---------- мягкое появление заголовков и карточек ---------- */
  if (!calm && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$("[data-r]").forEach((n) => { if (n.getBoundingClientRect().top > innerHeight) { n.classList.add("is-wait"); io.observe(n); } });
  }
})();
