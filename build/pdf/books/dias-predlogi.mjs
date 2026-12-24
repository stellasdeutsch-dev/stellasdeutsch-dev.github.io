import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
const S = 'dias-predlogi', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo', WA = 'https://wa.me/message/IX7YNJVXVIL4I1';
const f = n => `url(file://${ROOT}/${S}/assets/fonts/${n}.woff2)`;
const cy = 'unicode-range:U+0301,U+0400-045F,U+0490-0491,U+2116', la = 'unicode-range:U+0000-00FF,U+2000-206F,U+20AC';
const DARK = 'linear-gradient(160deg,#4a4f5c,#262932 55%,#15171c)', RED = '#C21F36';
const css = `
${[['Prata', 'prata', '400'], ['GV', 'greatvibes', '400'], ['Golos', 'golos', '400 900']].map(([n, x, w]) => `@font-face{font-family:${n};src:${f(x + '-cyrillic')};font-weight:${w};${cy}}@font-face{font-family:${n};src:${f(x + '-latin')};font-weight:${w};${la}}`).join('')}
:root{--ink:#26282e;--mute:#5a5d66;--card:#fff;--r:8px;--main:#2b2e37;--acc:${RED}}
body{font:400 16px/1.52 Golos;color:#454545}
.pg{background:#F8F8F8 url(file://${ROOT}/${S}/assets/img/marble.webp) center/cover}
.sky{background:${DARK};color:#fff}
.pf{color:#5a5d66;font-size:14px}.sky .pf{color:#fff}.lg{display:flex;align-items:center;gap:8px;font-weight:600}.lg img{width:22px;border-radius:5px}.sky .lg img{box-shadow:0 0 0 1px rgba(255,255,255,.4)}
.h{text-align:center;margin-bottom:6px;font-weight:400}.h .s{display:block;font:400 33px/1.18 Prata;color:#262626;letter-spacing:-.01em}.h .p{display:block;font:400 40px/1 GV;color:var(--acc);margin-top:-4px}
.sky .h .s{color:#fff}.sky .h .p{color:#FF9AA6}
.sub{text-align:center;margin-bottom:14px;text-wrap:balance}
.ic{width:52px;height:52px;border-radius:6px;background:linear-gradient(165deg,#5d6270,#2f323b 62%,#15171c);color:#fff;display:grid;place-items:center;font-size:29px;flex:none}
.row{padding:10px 14px}.big .row{flex:1;max-height:100px;padding:8px 16px}.big .de{font-size:19.5px}.big .ru{font-size:15.5px}.de i{font-style:normal;color:var(--acc)}.pk{color:var(--acc);font-weight:600}
.mag{background:radial-gradient(120% 90% at 0 75%,#E77281,rgba(231,114,129,0) 60%),linear-gradient(160deg,#CB3A4E,#B51B31 55%,#D7263D);color:#fff;border-radius:8px;padding:14px 18px}
.btn{display:flex;align-items:center;justify-content:center;min-height:66px;border-radius:5px;border-bottom:4px solid #8A1224;background:linear-gradient(168deg,#E4596B,#D7263D 45%,#C41C32);color:#fff;font-weight:600;font-size:16px;letter-spacing:.12em;text-transform:uppercase}
.card{background:#fff;border-radius:8px;padding:15px 18px;color:#454545}
.dot li{position:relative;padding:5px 0 5px 26px;line-height:1.38;color:#333}.dot li::before{content:"";position:absolute;left:3px;top:11px;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F49AA5,#C21F36)}
.nm{font:400 46px/1 GV;color:var(--acc);width:40px;text-align:center;flex:none}
.pw{font:400 27px/1 Prata;color:var(--acc)}
.x{color:#5f626b;text-decoration:line-through;text-decoration-color:var(--acc);text-decoration-thickness:1.5px;font-size:16.5px;line-height:1.3;display:block}
`;
let n = 0; const pages = [], raw = (cls, inner) => { n++; pages.push(`<section class="pg ${cls}" id="p${n}">${inner}</section>`); };
const pg = (inner, cls = '') => raw(cls, inner + `<div class="pf"><a class="lg" href="${URL}">${A('assets/img/logo.webp')}Dias English</a><a href="#p2">${n + 1}</a></div>`);
const H = (a, b) => `<h2 class="h"><span class="s">${a}</span><span class="p">${b}</span></h2>`;
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
const li = (...x) => `<ul class="dot">${x.map(t => `<li>${t}</li>`).join('')}</ul>`;
const fern = (w, st) => `<div class="abs" style="width:${w}px;${st}">${A('assets/img/fern.webp', 'width:100%')}</div>`;
const hl = t => t.replace(/\[(.+?)\]/g, '<i>$1</i>');
const row = (e, d, r) => `<div class="row">${E(e, 54)}<div><span class="de">${hl(d)}</span><span class="ru">${r}</span></div></div>`;
const row2 = (e, d, r, x = '') => `<div class="row" style="padding:6px 14px">${E(e, 40)}<div style="line-height:1.25">${x && `<span class="x">${x}</span>`}<span class="de" style="font-size:17.5px">${hl(d)}</span><span class="ru" style="font-size:14.5px">${r}</span></div></div>`;
const tip = (e, t) => `<div class="mag" style="display:flex;gap:14px;align-items:center">${E(e, 46)}<span style="line-height:1.4">${t}</span></div>`;

// рисунки: коробка, мяч и стрелка
const BX = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#D3D6DD" stroke="#2b2e37" stroke-width="2"/>`;
const BL = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#D7263D"/>`;
const svg = (s, w = 74, h = 62) => `<svg viewBox="0 0 64 54" width="${w}" height="${h}" style="margin:0 auto;display:block;flex:none">${s}</svg>`;
const AR = d => `<path d="${d}" fill="none" stroke="#D7263D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;

// 1. Обложка
raw('', `<a class="lg" href="${URL}" style="font-size:18px">${A('assets/img/logo.webp', 'width:36px;border-radius:9px')}Dias English</a>
<p class="c" style="margin-top:28px;font-size:14px;letter-spacing:.14em">АНГЛИЙСКИЙ ПО ПОРЯДКУ</p>
<h1 class="h" style="margin-top:8px"><span class="s" style="font-size:56px;line-height:1.08">ПРЕДЛОГИ</span><span class="p" style="font-size:66px;margin-top:-18px">в картинках</span></h1>
<p class="c" style="font-size:18px;margin:14px auto 0;max-width:310px">In, on, at и другие предлоги: место, время, движение и тренировка</p>
<div class="abs" style="left:0;right:0;bottom:0;height:360px;background:${DARK}"></div>
${fern(230, 'left:-54px;bottom:134px;rotate:-14deg')}${fern(230, 'right:-54px;bottom:134px;rotate:14deg;scale:-1 1')}
<div class="abs" style="left:-24px;width:438px;bottom:34px">${A('assets/img/podium.webp', 'width:100%')}</div>
<div class="abs" style="left:50%;translate:-50%;bottom:216px;display:flex;gap:9px;align-items:flex-end">${[['in', '#2b2e37', 150], ['on', '#D7263D', 196], ['at', '#fff', 128]].map(([t, c, h]) => `<div style="width:88px;height:${h}px;border-radius:8px 8px 0 0;background:${c};color:${c == '#fff' ? '#222' : '#fff'};font:400 36px/1 Prata;padding-top:20px;text-align:center;box-shadow:0 -6px 22px rgba(20,22,28,.14)">${t}</div>`).join('')}</div>
<div class="abs" style="left:82px;bottom:72px;width:228px">${A('assets/img/bus.webp', 'width:100%')}</div>`);

// 2. Оглавление
pg(`${H('Что внутри', 'книжки')}<p class="sub">Нажми на строку, и откроется нужная страница.</p><div class="fill" style="gap:7px">${[['🎯', 'Главная идея', 'in, on, at на одной картинке', 3], ['📦', 'Место', 'in, on и at по отдельности', 4], ['⏰', 'Время', 'годы, дни, часы и исключения', 7], ['🚶', 'Движение', 'to, into, through, across, along', 10], ['🐈', 'Между и рядом', 'between, among, under, behind', 11], ['⏳', 'Сроки', 'by, until, for, since, during', 12], ['🧩', 'Готовые пары', 'listen to, wait for, good at', 13], ['🙈', 'Частые ошибки', 'что путают русскоязычные', 14], ['✏️', 'Тренировка', 'восемь заданий и ответы', 15]].map(([e, t, d, p]) => `<a class="row" href="#p${p}" style="padding:7px 14px">${E(e, 38)}<div><span class="de" style="font-size:17px">${t}</span><span class="ru" style="font-size:14.5px">${d}</span></div><span class="pk" style="font:400 22px/1 Prata">${p}</span></a>`).join('')}</div>`);

// 3. Главная идея
pg(`${H('Главная идея', 'трёх предлогов')}<p class="sub">Спроси себя: внутри, на поверхности или в точке?</p><div class="fill">
${[['in', 'внутри', 'Есть границы: комната, коробка, город, страна.', 'in the box', 'в коробке', BX(16, 12, 34, 34) + BL(33, 29, 8)], ['on', 'на поверхности', 'Предмет касается стола, стены, пола, страницы.', 'on the box', 'на коробке', BX(16, 22, 34, 26) + BL(33, 13, 8)], ['at', 'в точке', 'Место как точка на карте: остановка, дверь, вход.', 'at the door', 'у двери', `<path d="M33 48C22 34 18 28 18 21a15 15 0 0 1 30 0c0 7-4 13-15 27z" fill="#D3D6DD" stroke="#2b2e37" stroke-width="2"/>` + BL(33, 21, 7)]].map(([w, r, d, e, er, s]) => `<div class="card" style="display:flex;gap:16px;align-items:center;padding:14px 16px">${svg(s, 96, 82)}<div style="line-height:1.35;flex:1"><span class="pw" style="font-size:34px">${w}</span> <b>${r}</b><p style="font-size:15px;margin:5px 0">${d}</p><b style="font-size:17px;color:#26282e">${e}</b> <span style="font-size:15px">${er}</span></div></div>`).join('')}
${tip('💡', 'По-русски часто одно "в": в сумке, в автобусе, в аэропорту. По-английски их три: <b>in</b> the bag, <b>on</b> the bus, <b>at</b> the airport.')}</div>`);

// 4-6. Место
const cas = (a, b, txt, rows, t, ic) => pg(`${H(a, b)}<p class="sub">${txt}</p><div class="fill big">${rows.map(r => row(...r)).join('')}${tip(ic, t)}</div>`);
cas('In: место', 'внутри границ', 'Комната, сумка, город, страна: всё, у чего есть "внутри".', [['👜', 'The keys are [in] the bag.', 'Ключи в сумке'], ['🏙️', 'She lives [in] London.', 'Она живёт в Лондоне'], ['🍳', 'We are [in] the kitchen.', 'Мы на кухне'], ['🚕', 'He is [in] a taxi.', 'Он в такси'], ['🛏️', 'The kids are [in] bed.', 'Дети в кровати']], 'В машине и такси сидят: <b>in</b> the car, <b>in</b> a taxi. В автобусе можно пройтись, поэтому <b>on</b> the bus.', '🚗');
cas('On: место', 'на поверхности', 'Стол, стена, пол. А ещё большой транспорт и интернет.', [['☕', 'The cup is [on] the table.', 'Чашка на столе'], ['🖼️', 'The picture is [on] the wall.', 'Картина на стене'], ['🚌', "I'm [on] the bus.", 'Я в автобусе'], ['💻', 'I found it [on] the internet.', 'Я нашёл это в интернете'], ['📞', 'She is [on] the phone.', 'Она говорит по телефону']], '<b>On</b> the bus, <b>on</b> the train, <b>on</b> the plane: внутри можно встать и пройти.', '✈️');
cas('At: место', 'в точке', 'Важно, где ты встретишься. Что внутри здания, сейчас не важно.', [['🚏', "I'm [at] the bus stop.", 'Я на остановке'], ['🚪', 'Someone is [at] the door.', 'У двери кто-то стоит'], ['💼', 'She is [at] work.', 'Она на работе'], ['🏠', 'Dad is [at] home.', 'Папа дома'], ['🛫', 'We met [at] the airport.', 'Мы встретились в аэропорту']], 'Запомни парами без артикля: <b>at home</b>, <b>at work</b>, <b>at school</b>. Они встречаются каждый день.', '📍');

// 7. Время
pg(`${H('Время', 'от года до минуты')}<p class="sub">Чем точнее время, тем ниже по лестнице.</p><div class="fill">
${[['in', 'большой отрезок', DARK, '100%', [['in 2026', 'в 2026 году'], ['in May', 'в мае'], ['in summer', 'летом'], ['in the morning', 'утром']], '📅'], ['on', 'день и дата', 'linear-gradient(160deg,#CB3A4E,#B51B31 55%,#D7263D)', '92%', [['on Monday', 'в понедельник'], ['on 5 May', '5 мая'], ['on my birthday', 'в мой день рождения']], '🎂'], ['at', 'точное время', '#fff', '84%', [["at 7 o'clock", 'в 7 часов'], ['at noon', 'в полдень']], '⏰']].map(([w, r, bg, W, ex, e]) => `<div style="width:${W};margin:0 auto;border-radius:8px;background:${bg};color:${bg == '#fff' ? '#454545' : '#fff'};padding:14px 16px;display:flex;gap:16px;align-items:center"><div style="flex:none;width:70px;display:grid;justify-items:center;gap:10px"><span style="font:400 38px/1 Prata;${bg == '#fff' ? 'color:' + RED : ''}">${w}</span>${E(e, 44)}</div><div style="flex:1;line-height:1.25"><b>${r}</b>${ex.map(([a, b]) => `<p style="margin-top:6px"><b style="font-size:17.5px">${a}</b> <span style="font-size:14.5px;white-space:nowrap">${b}</span></p>`).join('')}</div></div>`).join('')}
${tip('🪜', 'Век, год, месяц: <b>in</b>. День: <b>on</b>. Час: <b>at</b>.')}</div>`);

// 8. Исключения
pg(`${H('Время:', 'исключения')}<p class="sub">Их немного, проще запомнить готовыми.</p><div class="fill big">${[['🌙', '[at] night', 'ночью. Но in the morning, in the evening'], ['🛋️', '[at] the weekend', 'на выходных. В США говорят on the weekend'], ['🎄', '[at] Christmas', 'на Рождество. Но on Christmas Day: один день'], ['🌅', '[on] Monday morning', 'утром в понедельник: день недели главнее'], ['⏱️', '[in] ten minutes', 'через десять минут']].map(r => row(...r)).join('')}
<div class="mag"><b>Совсем без предлога</b><p style="margin-top:5px;line-height:1.45">Перед next, last, this и every предлог не нужен: <b>next week</b>, <b>last year</b>, <b>this morning</b>, <b>every day</b>.</p></div></div>`);

// 9. Реклама 1
pg(`${H('Каждой теме', 'свой гайд')}<p class="sub" style="color:#fff">В Dias English 210+ гайдов по грамматике и 170+ по лексике с озвучкой. Порядок уже расписан.</p>
<div style="flex:1;position:relative">${fern(150, 'left:-44px;top:200px;rotate:-20deg')}${fern(150, 'right:-44px;top:200px;rotate:20deg;scale:-1 1')}<div class="abs" style="left:-14px;width:378px;bottom:12px">${A('assets/img/podium.webp', 'width:100%')}</div><div class="abs" style="left:28px;top:4px;width:196px;rotate:-5deg">${A('assets/img/phone-plan.webp', 'width:100%')}</div><div class="abs" style="right:20px;top:34px;width:186px;rotate:6deg">${A('assets/img/phone-words.webp', 'width:100%')}</div></div>${btn('Что внутри курса', DEMO)}`, 'sky');

// 10. Движение
const M = [['to', 'к цели', 'go to work', 'идти на работу', BX(42, 14, 18, 28) + AR('M6 28h28M27 21l7 7-7 7')], ['into', 'внутрь', 'run into the room', 'вбежать в комнату', `<path d="M30 10h28v36H30" fill="#D3D6DD" stroke="#2b2e37" stroke-width="2"/>` + AR('M4 28h38M35 21l7 7-7 7')], ['out of', 'изнутри', 'get out of the car', 'выйти из машины', `<path d="M34 10H6v36h28" fill="#D3D6DD" stroke="#2b2e37" stroke-width="2"/>` + AR('M20 28h38M51 21l7 7-7 7')], ['through', 'сквозь', 'walk through the park', 'идти через парк', `<path d="M16 8v38M31 8v38M46 8v38" stroke="#A9ADB8" stroke-width="6" stroke-linecap="round"/>` + AR('M4 28h54M51 21l7 7-7 7')], ['across', 'поперёк', 'walk across the street', 'перейти улицу', `<path d="M0 17h64v20H0z" fill="#D3D6DD"/><path d="M2 27h60" stroke="#fff" stroke-width="2" stroke-dasharray="7 5"/><path d="M0 17h64M0 37h64" stroke="#2b2e37" stroke-width="2"/>` + AR('M32 50V6M25 13l7-7 7 7')], ['along', 'вдоль', 'walk along the river', 'идти вдоль реки', `<path d="M0 34c8-5 13 5 21 0s13 5 21 0 13 5 22 0v14H0z" fill="#D3D6DD" stroke="#2b2e37" stroke-width="2"/>` + AR('M4 18h54M51 11l7 7-7 7')]];
pg(`${H('Движение', 'куда и как')}<p class="sub" style="margin-bottom:10px">Стрелка показывает путь. Сравни рисунки.</p>
<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:9px;flex:1">${M.map(([w, r, e, er, s]) => `<div class="card c" style="padding:10px 6px;line-height:1.25;display:flex;flex-direction:column;justify-content:center">${svg(s, 86, 72)}<p style="margin-top:7px"><span class="pw" style="font-size:23px">${w}</span> <span style="font-size:14.5px">${r}</span></p><b style="font-size:15.5px;color:#262626;margin-top:4px">${e}</b><span style="font-size:14.5px;color:#5a5d66">${er}</span></div>`).join('')}</div>
<div style="margin-top:10px">${tip('🏠', 'Со словом home предлог to не нужен: <b>go home</b>, <b>come home</b>.')}</div>`);

// 11. Где
const W = [['under', 'под', `<path d="M14 18h36M19 18v28M45 18v28" stroke="#2b2e37" stroke-width="4" stroke-linecap="round"/>` + BL(32, 38)], ['above', 'над', BX(18, 26, 28, 20) + BL(32, 10)], ['behind', 'позади', `<circle cx="42" cy="17" r="8" fill="#D7263D"/>` + BX(18, 20, 28, 26)], ['in front of', 'перед', BX(18, 10, 28, 26) + BL(32, 40, 8)], ['next to', 'рядом с', BX(8, 20, 26, 26) + BL(44, 38)], ['opposite', 'напротив', BX(2, 16, 17, 26) + BX(45, 16, 17, 26) + `<path d="M23 29h18M27 25l-4 4 4 4M37 25l4 4-4 4" fill="none" stroke="#D7263D" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`]];
const wide = (s, w, r, d, t) => `<div class="card" style="padding:12px 14px;display:flex;gap:14px;align-items:center">${svg(s)}<div style="flex:1;line-height:1.3"><span class="pw" style="font-size:22px">${w}</span> ${r}<span class="de" style="font-size:16px;margin-top:4px">${hl(d)}</span><span class="ru" style="font-size:14.5px">${t}</span></div></div>`;
pg(`${H('Между', 'и рядом')}<p class="sub" style="margin-bottom:10px">Мяч и коробка показывают, кто где.</p>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${W.map(([a, r, s]) => `<div class="card c" style="padding:9px 4px 11px;line-height:1.2">${svg(s)}<b style="font-size:17px;color:#262626;display:block;margin-top:5px">${a}</b><span style="font-size:14.5px">${r}</span></div>`).join('')}</div>
<div class="fill" style="margin-top:10px;gap:8px">
${wide(BX(2, 20, 20, 24) + BX(42, 20, 20, 24) + BL(32, 37), 'between', 'между двумя', 'The bank is [between] the café and the shop.', 'Банк между кафе и магазином')}
${wide([[12, 14], [32, 9], [52, 15], [10, 38], [54, 38], [32, 47]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#D3D6DD" stroke="#2b2e37" stroke-width="2"/>`).join('') + BL(32, 28), 'among', 'среди многих', 'He is [among] friends.', 'Он среди друзей')}
${tip('🐈', 'The cat is <b>under</b> the bed, <b>next to</b> my shoes. Кот под кроватью, рядом с моими туфлями.')}</div>`);

// 12. Сроки
const TL = s => `<svg viewBox="0 0 150 44" width="150" height="44" style="display:block;flex:none"><path d="M4 30h140M138 25l6 5-6 5" fill="none" stroke="#8b8e97" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>${s}</svg>`;
const tk = x => `<path d="M${x} 21v18" stroke="#2b2e37" stroke-width="3" stroke-linecap="round"/>`, br = (a, b, o = 1) => `<path d="M${a} 30H${b}" stroke="#D7263D" stroke-width="8" stroke-linecap="round" opacity="${o}"/>`, tx = (x, t) => `<text x="${x}" y="14" text-anchor="middle" font-family="Golos" font-weight="600" font-size="14" fill="#2b2e37">${t}</text>`;
pg(`${H('Сроки', 'на шкале времени')}<p class="sub">Красным отмечено то, о чём говорит предлог.</p><div class="fill" style="gap:7px">${[['by', 'не позже чем', TL(br(14, 98, .25) + BL(62, 30, 6) + tk(104) + tx(104, 'Friday')), 'Finish it [by] Friday.', 'Закончи не позже пятницы'], ['until', 'всё время до', TL(br(14, 96) + tk(104) + tx(104, 'six')), 'I work [until] six.', 'Я работаю до шести: всё это время'], ['for', 'как долго', TL(tk(32) + br(40, 102) + tk(110) + tx(71, 'two years')), 'I lived there [for] two years.', 'Я жил там два года'], ['since', 'с какого момента', TL(tk(28) + br(36, 122) + tx(28, '2020') + tx(124, 'now')), 'I have lived here [since] 2020.', 'Я живу здесь с 2020 года'], ['during', 'во время чего-то', TL(tk(34) + br(42, 104, .25) + tk(112) + BL(74, 30, 6) + tx(74, 'lesson')), 'My phone rang [during] the lesson.', 'Мой телефон зазвонил во время урока']].map(([w, r, s, d, t]) => `<div class="card" style="padding:7px 16px 9px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><div style="line-height:1.2"><span class="pw" style="display:block;margin-bottom:3px">${w}</span><span style="font-size:14.5px">${r}</span></div>${s}</div><span class="de" style="font-size:17px;margin-top:3px">${hl(d)}</span><span class="ru" style="font-size:14.5px">${t}</span></div>`).join('')}</div>`);

// 13. Пары
pg(`${H('Готовые пары', 'слово и предлог')}<p class="sub">Учи сразу вдвоём: так предлог не потеряется.</p><div class="fill" style="gap:7px">${[['🎧', 'I [listen to] music.', 'Я слушаю музыку'], ['⏳', '[Wait for] me!', 'Подожди меня!'], ['☔', 'It [depends on] the weather.', 'Это зависит от погоды'], ['♟️', 'She is [good at] chess.', 'Она хорошо играет в шахматы'], ['👀', '[Look at] this photo.', 'Посмотри на это фото'], ['🔑', "I'm [looking for] my keys.", 'Я ищу ключи'], ['🏛️', "He's [interested in] history.", 'Ему интересна история'], ['🕷️', "I'm [afraid of] spiders.", 'Я боюсь пауков']].map(r => row2(...r)).join('')}</div>`);

// 14. Ошибки
pg(`${H('Частые ошибки', 'русскоязычных')}<p class="sub">Сверху ошибка, снизу правильный вариант.</p><div class="fill" style="gap:7px">${[['🚌', "I'm waiting [for] you.", 'Я тебя жду', "I'm waiting you."], ['📅', 'See you [on] Monday.', 'Увидимся в понедельник', 'See you in Monday.'], ['🏰', 'We arrived [in] London.', 'Мы приехали в Лондон', 'We arrived to London.'], ['📷', 'Who is [in] the photo?', 'Кто на фотографии?', 'Who is on the photo?'], ['💍', 'She is married [to] Tom.', 'Она замужем за Томом', 'She is married with Tom.'], ['🏠', "I'm going home.", 'Я иду домой. Предлог не нужен', "I'm going to home."], ['💬', 'We discussed the plan.', 'Мы обсудили план. Без about', 'We discussed about the plan.']].map(r => row2(...r)).join('')}</div>`);

// 15-16. Тренировка и ответы
const Q = [['The meeting is ___ Monday.', 'Встреча в понедельник', '🗓️', 'on', 'день недели: on'], ['I wake up ___ seven.', 'Я просыпаюсь в семь', '⏰', 'at', 'точное время: at'], ['She was born ___ 2001.', 'Она родилась в 2001 году', '👶', 'in', 'год: in'], ['We are waiting ___ the bus.', 'Мы ждём автобус', '🚌', 'for', 'готовая пара wait for'], ['He is good ___ maths.', 'Он хорошо знает математику', '🧮', 'at', 'готовая пара good at'], ['Send it ___ Friday.', 'Отправь не позже пятницы', '📨', 'by', 'не позже срока: by'], ['I have known her ___ 2019.', 'Я знаю её с 2019 года', '🤝', 'since', 'начало отрезка: since'], ['We walked ___ the street.', 'Мы перешли улицу', '🚦', 'across', 'на другую сторону: across']];
const gap = `<span style="display:inline-block;width:36px;border-bottom:2.5px solid ${RED}"></span>`;
pg(`${H('Тренировка', 'вставь предлог')}<p class="sub">Подсказка в переводе. Ответы на следующей странице.</p><div class="fill">${Q.map(([q, w, e], i) => `<div class="row" style="padding:7px 14px"><span class="nm">${i + 1}</span><div><span class="de" style="font-size:17px">${q.replace('___', gap)}</span><span class="ru" style="font-size:14.5px">${w}</span></div>${E(e, 38)}</div>`).join('')}</div>`);
pg(`${H('Ответы', 'и почему так')}<p class="sub">Есть ошибка? Вернись к теме через оглавление.</p><div class="fill">${Q.map(([q, w, e, a, y], i) => `<div class="row" style="padding:7px 14px"><span class="nm">${i + 1}</span><div><span class="de" style="font-size:17px">${q.replace('___', `<i>${a}</i>`)}</span><span class="ru">${y}</span></div>${E('✅', 26)}</div>`).join('')}</div>`);

// 17. Реклама 2
pg(`${H('Дальше', 'по дорожной карте')}<p class="sub" style="margin-bottom:6px">Предлоги тут одна из тем. Карта ведёт от A0 до C1.</p>
<div style="position:relative;height:216px;margin:0 -20px"><div class="abs" style="right:0;bottom:0;width:300px;height:150px;background:linear-gradient(160deg,#CB3A4E,#D7263D);clip-path:polygon(30% 0,100% 0,100% 100%,0 100%)"></div><div class="abs" style="left:23px;top:0;width:344px">${A('assets/img/mac-words.webp', 'width:100%')}</div></div>
<div class="fill" style="margin-top:12px;gap:7px">${[['map-trifold', 'Дорожная карта', 'A0 за 6 недель, A1 примерно за 16'], ['chat-circle-dots', 'Разговор с Gemini', 'Кафе, документы, город'], ['film-slate', 'Архив', '700+ книг, фильмов и аудио']].map(([i, t, d]) => `<div class="row" style="padding:8px 12px"><span class="ic" style="width:44px;height:44px;font-size:25px">${I(i, 'fill')}</span><div><span class="de" style="font-size:17px">${t}</span><span class="ru" style="font-size:14.5px">${d}</span></div></div>`).join('')}
<div class="mag" style="display:flex;align-items:center;gap:14px;padding:12px 16px"><div style="width:64px;height:64px;border-radius:50%;overflow:hidden;flex:none;border:2px solid #fff;position:relative">${A('assets/img/author.webp', 'position:absolute;width:250px;max-width:none;left:-98px;top:-146px', 'abs')}</div><div style="flex:1;line-height:1.3"><b>Курс собрал Диас</b><br><span style="font-size:14.5px">Учится в Риме на&nbsp;английском</span></div><div class="c" style="line-height:1"><b style="font-size:15px;letter-spacing:.12em">IELTS</b><br><span style="font:400 40px/1.1 Prata">7.5</span></div></div></div>
<div style="margin-top:10px">${btn('Получить доступ', BUY)}</div>`);

// 18. Цена
pg(`${H('Весь путь', 'от A0 до C1')}<div class="card" style="margin-top:10px;padding:18px 20px"><b style="font-size:18px">Три ступени в одном доступе</b>${li('A0-A1, A2-B1 и B2-C1 сразу', '210+ гайдов по грамматике', '170+ гайдов по лексике с озвучкой', 'Тест на уровень и трекер привычек', 'Чтение, слушание, речь и письмо')}</div>
<div class="mag" style="margin-top:10px"><b>Открывается в Notion</b><p style="margin-top:4px;line-height:1.45">На телефоне и ноутбуке, хватает бесплатной версии</p></div>
<div class="c" style="margin:auto 0"><span style="font:400 64px/1 Prata;color:#262626">30 €</span><p style="margin-top:8px">один платёж, доступ навсегда,<br>подписки нет</p></div>${btn('Купить A0-C1', BUY)}`);

// 19. Финал
raw('sky', `<a class="lg" href="${URL}" style="font-size:17px">${A('assets/img/logo.webp', 'width:34px;border-radius:9px')}Dias English</a><div style="margin-top:22px">${H('Первый шаг', 'уже сегодня')}</div><p class="c" style="font-size:17px;margin:8px 0 18px">Назови вслух пять предметов вокруг: что in, что on, а что under.</p>
<div class="rows">${[[DEMO, '📱', 'Экраны курса', 'Посмотри, как всё устроено'], [BUY, '🎓', 'Весь путь A0-C1', 'План, грамматика и слова'], [WA, '💬', 'Вопрос Диасу', 'Напиши в WhatsApp']].map(([h, e, t, d]) => `<a class="row" href="${h}">${E(e, 44)}<div><span class="de">${t}</span><span class="ru">${d}</span></div></a>`).join('')}</div>
${fern(200, 'left:-40px;bottom:96px;rotate:-12deg')}${fern(200, 'right:-40px;bottom:96px;rotate:12deg;scale:-1 1')}<div class="abs" style="left:-24px;width:438px;bottom:-14px">${A('assets/img/podium.webp', 'width:100%')}</div><div class="abs" style="left:65px;bottom:34px;width:260px">${A('assets/img/bus.webp', 'width:100%')}</div>`);
export default { title: 'Предлоги in, on, at в картинках', html: doc('Предлоги in, on, at в картинках. Dias English', css, pages), pages: n };
