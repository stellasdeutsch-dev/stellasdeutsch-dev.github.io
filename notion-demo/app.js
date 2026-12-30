/* Общий движок демо. Данные и страницы каждой платформы лежат в её файле data.js (window.DEMO).
   Адрес страницы виден в ссылке: demo/#/road откроет дорожную карту. Внутри окна на лендинге адрес не меняется. */
(() => {
  const D = window.DEMO, BASE = document.currentScript.src.replace(/app\.js.*$/, '');
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const embedded = window.parent !== window, root = document.documentElement;
  const mem = { get(k, d) { try { const v = localStorage.getItem(D.key + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(D.key + k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- детали, из которых собраны страницы ---------- */
  const ic = (id, c = '') => `<svg class="i ${c}" aria-hidden="true"><use href="${BASE}icons.svg#${id}"/></svg>`;
  const em = (e) => `<span class="em" aria-hidden="true">${e}</span>`;
  const mark = (x) => (!x ? '' : /^[a-z0-9]+$/i.test(x) ? ic(x) : em(x));
  const lkd = '<span class="lkd">' + ic('lock') + '<span class="vh">закрыто в демо</span></span>';
  const attr = (o) => (o.go ? `href="#/${o.go}" data-go="${o.go}"` : o.url ? `href="${o.url}" target="_blank" rel="noopener"` : `href="#" data-lock="${o.lock}"`);
  const link = (o, cur) => `<a class="lk${o.go && o.go === cur ? ' is-cur' : ''}" ${attr(o)}>${mark(o.i)}<span class="n">${o.t}</span>${o.lock ? lkd : ''}</a>`;
  const row = (o) => `<a class="rw" ${attr(o)}>${mark(o.i || 'fileo')}<span class="n">${o.t}</span>${o.lock ? lkd : `<span class="open">${o.tag || 'открыто'}</span>`}</a>`;
  const box = (inner, c = '') => `<div class="box ${c}">${inner}</div>`;
  const ibox = (i, inner) => box(`${ic(i, 'g box-i')}<div>${inner}</div>`, 'box--i');
  const co = (i, inner, c = '') => `<div class="co ${c && 'co--' + c}">${mark(i)}<div>${inner}</div></div>`;
  const nav = (cur, items = D.nav, home = D.home) => ibox('knight', `<b class="t">Навигация</b><nav class="nv" aria-label="Разделы платформы">${link({ go: home.id, i: 'star', t: home.t }, cur)}${items.map((o) => link(o, cur)).join('')}</nav>`);
  const card = (o) => `<a class="cd" ${attr(o)}>${o.img ? `<img src="img/${o.img}.webp" width="554" height="310" alt="" loading="lazy">` : o.flag || ''}<span class="cd-t">${mark(o.i)}<span>${o.t}</span>${o.lock ? lkd : ''}</span>${o.p ? `<p>${o.p}</p>` : ''}</a>`;
  const gal = (items, c = '') => `<div class="gal ${c && 'gal--' + c}">${items.map(card).join('')}</div>`;
  const tab = (t, i = 'grid') => `<div><span class="tab">${ic(i)}${t}</span></div>`;
  const table = (head, rows, id = '') => `<div class="tw" tabindex="0" role="group" aria-label="Таблица, листается вбок"><table${id && ` id="${id}"`}><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr${r.a || ''}>${(r.c || r).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const tg = (t, b, o = {}) => `<details class="tg ${o.s ? 'tg--s' : ''}"${o.open ? ' open' : ''}><summary>${ic('tri')}<span>${t}</span>${o.tag || ''}</summary><div class="tg-b tx">${b}</div></details>`;
  const tabs = (list) => `<div class="tabs"><div class="tabs-h" role="tablist">${list.map((x, k) => `<button type="button" role="tab" aria-selected="${!k}" data-tab="${k}">${mark(x.i)}${x.t}</button>`).join('')}</div>${list.map((x, k) => `<div role="tabpanel" data-panel="${k}"${k ? ' hidden' : ''}>${x.b}</div>`).join('')}</div>`;
  const todo = (key, items) => { const s = mem.get('todo', {}); return `<ul class="todo">${items.map((t, k) => { const id = key + k; return `<li><label><input type="checkbox" data-todo="${id}"${s[id] ? ' checked' : ''}><i>${ic('check')}</i><span>${t}</span></label></li>`; }).join('')}</ul>`; };
  const tag = (t, c = '') => `<span class="tag ${c && 'tag--' + c}">${t}</span>`;
  const gate = (t, n = 3) => `<div class="gate"><div class="rowsk" aria-hidden="true">${Array.from({ length: n }, (_, k) => `<i style="width:${[92, 78, 86, 70][k % 4]}%"></i>`).join('')}</div><div class="gate-c">${ic('lock')}<p>${t}</p><a class="buy" href="${D.buy}" target="_blank" rel="noopener" data-buy>Получить доступ</a></div></div>`;
  const clock = () => box('<div class="clock" role="img" aria-label="Часы"><span data-hh></span><span data-mm></span></div>');
  const end = () => `<div class="end"><p><b>${D.endT}</b>${D.endP}</p><a class="buy" href="${D.buy}" target="_blank" rel="noopener" data-buy>Получить доступ</a></div><p class="fine">${D.fine}</p>`;
  const U = { ic, em, mark, link, row, box, ibox, co, nav, card, gal, tab, table, tg, tabs, todo, tag, gate, clock, mem, $, $$ };
  const PAGES = D.pages(U), LOCKS = D.locks;

  /* ---------- каркас ---------- */
  document.body.insertAdjacentHTML('afterbegin', `<header class="tb0">
    <button type="button" class="b" id="menu" aria-label="Открыть меню разделов">${ic('menu')}</button>
    <button type="button" class="b" id="back" aria-label="Назад">${ic('left')}</button><button type="button" class="b" id="fwd" aria-label="Вперёд">${ic('right')}</button>
    <nav id="crumbs" aria-label="Путь по страницам"></nav><span class="demo-t">Демо</span>
    <button type="button" class="b" id="star" aria-label="В избранное" aria-pressed="false">${ic('staro')}</button>
    <button type="button" class="b" id="theme" aria-label="Сменить тему"></button>
    <a class="buy" href="${D.buy}" target="_blank" rel="noopener" data-buy>Полный доступ</a></header><main id="app"></main>
    <dialog id="lock" aria-labelledby="lock-t"><div class="dg">${ic('lock')}<h2 id="lock-t"></h2><p id="lock-p"></p><div class="bt"><a class="buy" href="${D.buy}" target="_blank" rel="noopener" data-buy>Получить доступ</a><button type="button" class="gh" data-close>Остаться в демо</button></div></div></dialog>
    <dialog id="drawer" aria-label="Разделы платформы"><div class="dr-h">${D.name}<button type="button" data-close aria-label="Закрыть меню">${ic('x')}</button></div><nav class="dr">${(D.drawer || [{ go: D.home.id, i: 'star', t: D.home.t }, ...D.nav]).map((o) => link(o)).join('')}</nav></dialog>
    <div id="toast" role="status"></div>`);
  const app = $('#app'), dlg = $('#lock'), drawer = $('#drawer'), toast = $('#toast');

  const theme = (t) => { root.dataset.theme = t; $('#theme').innerHTML = ic(t === 'dark' ? 'sun' : 'moon'); $('#theme').setAttribute('aria-label', t === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'); const m = $('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#191919' : '#ffffff'; };
  const q = new URLSearchParams(location.search).get('theme');
  theme(q === 'dark' || q === 'light' ? q : mem.get('theme', 'light'));

  const past = [], next = []; let cur = null, moves = 0;
  const known = (id) => (Object.prototype.hasOwnProperty.call(PAGES, id) ? id : D.home.id);
  const val = (x) => (typeof x === 'function' ? x() : x);
  const draw = (id, y = 0, focus = true) => {
    cur = id; const p = PAGES[id];
    app.innerHTML = `<div class="cover${p.cover ? '' : ' cover--no'}"${p.cover ? ` style="background-image:url(img/${p.cover}.webp)"` : ''}></div><div class="pg${p.narrow ? ' pg--n' : ''}"><div class="pi${p.cover ? '' : ' pi--no'}">${mark(p.i)}</div><h1 tabindex="-1">${p.h || p.t}</h1>${val(p.html)}${end()}</div>`;
    const path = [...(p.path || (id === D.home.id ? [] : [D.home.id])), id];
    $('#crumbs').innerHTML = path.map((x, k) => (k === path.length - 1 ? `<span aria-current="page">${mark(PAGES[x].i)}<b>${PAGES[x].t}</b></span>` : `<a href="#/${x}" data-go="${x}">${mark(PAGES[x].i)}<b>${PAGES[x].t}</b></a><i>/</i>`)).join('');
    $('#back').disabled = embedded ? !past.length : !moves; $('#fwd').disabled = embedded && !next.length;
    const on = !!mem.get('star', {})[id]; $('#star').classList.toggle('is-on', on); $('#star').setAttribute('aria-pressed', on); $('#star').innerHTML = ic(on ? 'star' : 'staro');
    document.title = `${p.t} | Демо ${D.name}`; tick(); p.mount && p.mount(app);
    scrollTo(0, y);
    if (app.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) app.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: 'ease-out' });
    if (focus) $('h1', app).focus({ preventScroll: true });
  };
  const go = (id) => {
    if (id === cur) return scrollTo({ top: 0, behavior: 'smooth' });
    if (embedded) { past.push([cur, scrollY]); next.length = 0; draw(id); } else { moves++; location.hash = '/' + id; }
  };
  const step = (from, to) => { if (!from.length) return; to.push([cur, scrollY]); const [id, y] = from.pop(); draw(id, y); };
  const here = () => known(location.hash.replace(/^#\/?/, ''));
  if (!embedded) addEventListener('hashchange', () => { if (here() !== cur) draw(here()); });

  function tick() { const h = $('[data-hh]', app); if (!h) return; const d = new Date(), z = (v) => String(v).padStart(2, '0'); h.textContent = z(d.getHours()); $('[data-mm]', app).textContent = z(d.getMinutes()); }
  setInterval(tick, 5000);
  let tt; const say = (t) => { toast.textContent = t; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-on'), 1800); };
  const lock = (k) => { const [t, d] = LOCKS[k] || [k, 'Раздел откроется вместе с полной версией.']; $('#lock-t').textContent = `Раздел "${t}" закрыт в демо`; $('#lock-p').textContent = d; dlg.showModal(); };

  document.addEventListener('click', (e) => {
    const t = (s) => e.target.closest(s), g = t('[data-go]'), l = t('[data-lock]'), b = t('[data-tab]');
    if (t('a[href^="#"]')) e.preventDefault();
    if (t('[data-buy]')) { if (dlg.open) dlg.close(); }
    else if (g) { drawer.open && drawer.close(); go(g.dataset.go); }
    else if (l) { drawer.open && drawer.close(); lock(l.dataset.lock); }
    else if (b) { const w = b.closest('.tabs'); $$('[data-tab]', w).forEach((x) => x.setAttribute('aria-selected', x === b)); $$('[data-panel]', w).forEach((x) => { x.hidden = x.dataset.panel !== b.dataset.tab; }); }
    else if (t('[data-close]') || e.target === dlg || e.target === drawer) { dlg.open && dlg.close(); drawer.open && drawer.close(); }
    else if (t('#back')) { if (embedded) step(past, next); else history.back(); }
    else if (t('#fwd')) { if (embedded) step(next, past); else history.forward(); }
    else if (t('#menu')) drawer.showModal();
    else if (t('#theme')) { const n = root.dataset.theme === 'dark' ? 'light' : 'dark'; theme(n); mem.set('theme', n); }
    else if (t('#star')) { const s = mem.get('star', {}); s[cur] = !s[cur]; mem.set('star', s); $('#star').classList.toggle('is-on', s[cur]); $('#star').setAttribute('aria-pressed', !!s[cur]); $('#star').innerHTML = ic(s[cur] ? 'star' : 'staro'); say(s[cur] ? 'Добавлено в избранное' : 'Убрано из избранного'); }
  });
  document.addEventListener('change', (e) => { const k = e.target.dataset.todo; if (k) { const s = mem.get('todo', {}); s[k] = e.target.checked; mem.set('todo', s); } });
  document.addEventListener('keydown', (e) => { const b = e.target.closest('[role=tab]'); if (!b || !/^Arrow(Left|Right)$/.test(e.key)) return; const a = $$('[role=tab]', b.parentNode), n = a[(a.indexOf(b) + (e.key === 'ArrowRight' ? 1 : a.length - 1)) % a.length]; n.focus(); n.click(); });

  draw(embedded ? known(new URLSearchParams(location.search).get('page') || '') : here(), 0, false);
})();
