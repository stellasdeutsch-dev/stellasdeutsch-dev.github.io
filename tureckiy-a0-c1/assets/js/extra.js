(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var cfg = window.SITE || {}, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Счётчик и цели */
  if (cfg.metrika) {
    (function (m, e, t, r, i, k, a) { m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); }; m[i].l = 1 * new Date(); k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a); })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    window.ym(cfg.metrika, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
  }
  var goal = function (n) { if (cfg.metrika && window.ym) window.ym(cfg.metrika, 'reachGoal', n); };
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-goal],[data-ask]');
    if (a) goal(a.dataset.goal || 'ask');
  });

  /* Окно бесплатных уроков: человек остаётся на странице */
  var dlg = $('.ls'), box = $('.ls__f'), days = [], day = 0, after = null;
  $$('[data-lesson]').forEach(function (a) {
    var n = +a.dataset.lesson, t = $('.wk__t i', a);
    days[n] = days[n] || {};
    days[n].url = a.href;
    if (t) days[n].name = t.textContent;
  });
  var last = days.length - 1;
  var open = function (n) {
    if (n !== day) {
      day = n;
      var f = document.createElement('iframe');
      f.src = days[n].url; f.title = 'Урок, день ' + n; f.allow = 'autoplay';
      box.replaceChildren(f);
      $('#ls-t').textContent = 'День ' + n + ' из ' + last;
      $('.ls__h span').textContent = days[n].name || '';
      $('[data-prev]', dlg).disabled = n === 1;
      $('[data-next] span', dlg).textContent = n === last ? 'Вся Alterna' : 'Следующий урок';
      goal(n === 1 ? 'lesson' : 'lesson' + n);
    }
    if (!dlg.open) {
      after = null;
      dlg.showModal();
      history.pushState({ ls: 1 }, '');
    }
  };
  if (dlg.showModal) {
    $$('[data-lesson]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault(); open(+a.dataset.lesson);
      });
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-x]')) dlg.close(); });
    $('[data-prev]', dlg).addEventListener('click', function () { open(day - 1); });
    $('[data-next]', dlg).addEventListener('click', function () {
      if (day < last) { open(day + 1); return; }
      after = $('.lv a[href="#price"]'); dlg.close();
    });
    /* кнопка "Назад" в телефоне закрывает урок и оставляет человека на странице */
    dlg.addEventListener('close', function () {
      if (history.state && history.state.ls) { if (after) history.replaceState(null, ''); else history.back(); }
      if (after) requestAnimationFrame(function () { after.click(); });
    });
    addEventListener('popstate', function () { if (dlg.open) dlg.close(); });
  }

  /* Конструктор слова */
  var W = [
    ['<b>gel</b>', 'приходи', 'Корень глагола. С него начинается слово'],
    ['gel<b>me</b>', 'не приходи', 'Деталь me добавила отрицание'],
    ['gelme<b>yecek</b>', 'он не придёт', 'Деталь yecek перенесла действие в будущее'],
    ['gelmeyeceğ<b>im</b>', 'я не приду', 'Деталь im говорит "я". Звук k по пути смягчился в ğ']
  ];
  var kit = $('.kit__box'), btns = $$('button', kit), out = $('.kit__out'), timer = null;
  var step = function (n) {
    btns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i < n)); });
    $('.kit__w', out).innerHTML = W[n - 1][0];
    $('.kit__ru', out).textContent = W[n - 1][1];
    $('.kit__n', out).textContent = W[n - 1][2];
    out.classList.remove('is-new'); void out.offsetWidth; out.classList.add('is-new');
  };
  btns.forEach(function (b, i) { b.addEventListener('click', function () { clearInterval(timer); step(i + 1); }); });
  if (!calm) {
    var seen = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      seen.disconnect();
      var n = 1; out.setAttribute('aria-live', 'off'); step(1);
      timer = setInterval(function () { step(++n); if (n === 4) { clearInterval(timer); out.setAttribute('aria-live', 'polite'); } }, 1500);
    }, { threshold: 0.7 });
    seen.observe(kit);
  }

  /* Цель: ноутбук показывает подходящий раздел */
  var gb = $$('.goal .glass button'), gt = $$('.goal__tx .text'), gs = $$('.talk__scr img');
  gb.forEach(function (b, i) {
    b.addEventListener('click', function () {
      gb.forEach(function (x, k) { x.setAttribute('aria-pressed', String(k === i)); });
      gt.forEach(function (x, k) { x.classList.toggle('is-on', k === i); });
      gs.forEach(function (x, k) { x.loading = 'eager'; x.classList.toggle('is-on', k === i); });
    });
  });

  /* Записи гайдов играют, пока телефон на экране */
  var save = calm || (navigator.connection && navigator.connection.saveData);
  $$('.gv-p').forEach(function (b) {
    var v = $('video', b), hold = !!save, vis = false;
    var paint = function () {
      b.classList.toggle('is-off', hold);
      b.setAttribute('aria-label', (hold ? 'Включить' : 'Поставить на паузу') + ' запись гайда: ' + b.dataset.name);
    };
    var run = function () {
      if (hold || !vis) { v.pause(); return; }
      var p = v.play();
      if (p) p.catch(function (e) { if (e.name === 'NotAllowedError') { hold = true; paint(); } });
    };
    v.muted = true;
    b.addEventListener('click', function () { hold = !hold; vis = true; paint(); run(); });
    new IntersectionObserver(function (en) { vis = en[0].isIntersecting; run(); }, { threshold: 0.35 }).observe(b);
    paint();
  });
})();
