/* Вставка демо на лендинг. На компьютере демо живет прямо в секции, на телефоне открывается на весь экран.
   Разметка: [data-dm] > .dm-f + a.dm-go. Адрес ссылки задает сайт (s), якорь цены (p) и цвета кнопки (a, t). */
(() => {
  const root = document.querySelector('[data-dm]');
  if (!root) return;
  const link = root.querySelector('.dm-go'), box = root.querySelector('.dm-f'), src = link.href;
  const price = '#' + (new URL(src).searchParams.get('p') || 'price');
  const wide = matchMedia('(min-width:1000px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  let inl = null, dlg = null, buying = false;

  const frame = (to) => {
    const f = document.createElement('iframe');
    f.src = src; f.title = 'Демо платформы Stellas';
    to.append(f);
    return f;
  };
  const load = () => { if (!inl) { inl = frame(box); inl.inert = true; } return inl; };
  new IntersectionObserver(([e]) => { if (e.isIntersecting && wide.matches) load(); }, { rootMargin: '700px 0px' }).observe(root);
  /* ушли с секции: возвращаем кнопку, чтобы колесо мыши снова листало страницу */
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && inl) { root.classList.remove('is-live'); inl.inert = true; } }).observe(root);

  const full = () => {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'dm-d';
      dlg.setAttribute('aria-label', 'Демо платформы');
      dlg.innerHTML = '<div class="dm-h"><b>Демо платформы</b><button type="button">Закрыть<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div><div class="dm-df"></div>';
      dlg.querySelector('button').addEventListener('click', () => dlg.close());
      /* кнопка "Назад" в телефоне закрывает демо и оставляет человека на странице */
      dlg.addEventListener('close', () => {
        if (!history.state || !history.state.dm) return;
        if (buying) history.replaceState(null, ''); else history.back();
      });
      addEventListener('popstate', () => { if (dlg.open) dlg.close(); });
      document.body.append(dlg);
      frame(dlg.querySelector('.dm-df'));
    }
    buying = false;
    dlg.showModal();
    history.pushState({ dm: 1 }, '');
  };

  /* ставим окно по центру экрана. Едем сами по кадрам: плавная прокрутка браузера спорит с Lenis на этих сайтах */
  const center = () => {
    const from = scrollY, t0 = performance.now(), ms = calm.matches ? 1 : 520;
    let on = true;
    ['wheel', 'touchstart', 'keydown'].forEach((k) => addEventListener(k, () => { on = false; }, { once: true, passive: true }));
    const step = (now) => {
      if (!on) return;
      const k = Math.min(1, Math.max(0, now - t0) / ms), r = root.getBoundingClientRect();
      const to = r.top + scrollY - Math.max(16, (innerHeight - r.height) / 2);
      scrollTo({ top: from + (to - from) * (1 - (1 - k) ** 3), behavior: 'instant' });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  link.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (!wide.matches) return full();
    load().inert = false;
    root.classList.add('is-live');
    inl.focus({ preventScroll: true });
    center();
  });

  addEventListener('message', (e) => {
    if (e.origin !== location.origin || !e.data || e.data.stellasDemo !== 'buy') return;
    if (dlg && dlg.open) { buying = true; dlg.close(); }
    /* жмем обычную кнопку сайта, чтобы страница ехала к цене своим способом */
    const a = [...document.querySelectorAll(`a[href="${price}"]`)].find((x) => !x.matches('.skip'));
    requestAnimationFrame(() => { if (a) a.click(); else location.hash = price; });
  });
})();
