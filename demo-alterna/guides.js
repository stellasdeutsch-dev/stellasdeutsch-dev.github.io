/* Записи гайдов: играют, пока телефон на экране. Нажатие ставит на паузу и запускает снова */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  document.querySelectorAll('.gv-p').forEach((b) => {
    const v = b.querySelector('video'), name = b.dataset.name;
    let hold = calm, seen = false;
    const paint = () => {
      b.classList.toggle('is-off', hold);
      b.setAttribute('aria-label', `${hold ? 'Включить' : 'Поставить на паузу'} запись гайда: ${name}`);
    };
    const run = () => {
      if (hold || !seen) { v.pause(); return; }
      const p = v.play();
      /* браузер не дал включить сам: показываем кнопку */
      if (p) p.catch((e) => { if (e.name === 'NotAllowedError') { hold = true; paint(); } });
    };
    v.muted = true;
    b.addEventListener('click', () => { hold = !hold; seen = true; paint(); run(); });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }, { threshold: 0.35 }).observe(b);
    paint();
  });
})();
