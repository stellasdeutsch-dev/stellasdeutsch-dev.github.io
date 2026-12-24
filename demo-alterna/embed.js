/* Вставка демо на лендинг. По кнопке демо открывается окном поверх страницы, человек остается на лендинге.
   Разметка: [data-dm] > .dm-f + .dm-go. Адрес в data-src кнопки задает сайт (s), якорь цены (p) и цвета кнопки (a, t). */
(() => {
  const root = document.querySelector('[data-dm]');
  if (!root) return;
  const link = root.querySelector('.dm-go'), box = root.querySelector('.dm-f'), src = new URL(link.dataset.src, location.href).href;
  const price = '#' + (new URL(src).searchParams.get('p') || 'price');
  const wide = matchMedia('(min-width:1000px)');
  let inl = null, dlg = null, buying = false;

  const frame = (to) => {
    const f = document.createElement('iframe');
    f.src = src; f.title = 'Демо платформы Alterna';
    to.append(f);
    return f;
  };
  const load = () => { if (!inl) { inl = frame(box); inl.inert = true; } return inl; };
  new IntersectionObserver(([e]) => { if (e.isIntersecting && wide.matches) load(); }, { rootMargin: '700px 0px' }).observe(root);

  const full = () => {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'dm-d';
      dlg.setAttribute('aria-label', 'Демо платформы');
      dlg.setAttribute('data-lenis-prevent', ''); /* страница под окном не листается */
      dlg.innerHTML = '<div class="dm-h"><b>Демо платформы</b><button type="button">Закрыть<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div><div class="dm-df"></div>';
      dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('button')) dlg.close(); });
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

  link.addEventListener('click', full);

  addEventListener('message', (e) => {
    if (e.origin !== location.origin || !e.data || e.data.alternaDemo !== 'buy') return;
    if (dlg && dlg.open) { buying = true; dlg.close(); }
    /* жмем обычную кнопку сайта, чтобы страница ехала к цене своим способом */
    const a = [...document.querySelectorAll(`a[href="${price}"]`)].find((x) => !x.matches('.skip'));
    requestAnimationFrame(() => { if (a) a.click(); else location.hash = price; });
  });
})();
