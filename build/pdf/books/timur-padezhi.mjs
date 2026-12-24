import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
const S = 'timur-padezhi', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo', TG = 'https://t.me/timur_turkish';
const f = n => `url(file://${ROOT}/${S}/assets/fonts/${n}.woff2)`;
// турецкие ğ ş İ лежат в latin-ext. Golos здесь не подходит: в нём ğ рисуется без дужки
const sets = [['cyrillic', 'U+0301,U+0400-045F,U+0490-0491,U+2116'], ['latin-ext', 'U+0100-0130,U+0132-0151,U+0154-02BA'], ['latin', 'U+0000-00FF,U+0131,U+2000-206F,U+20AC']];
const TEAL = 'linear-gradient(160deg,#5DB5B2,#1F8A8A 55%,#166B6B)', RED = '#C9282E', T = '#166B6B';
const css = `
${[['Pf', 'playfair', '400'], ['GV', 'greatvibes', '400'], ['Onest', 'onest', '400 900']].map(([n, x, w]) => sets.map(([k, u]) => `@font-face{font-family:${n};src:${f(x + '-' + k)};font-weight:${w};unicode-range:${u}}`).join('')).join('')}
:root{--ink:#26282e;--mute:#565c60;--card:#fff;--r:8px;--main:${T};--acc:${RED}}
*{font-variant-numeric:lining-nums!important}
body{font:400 16px/1.52 Onest;color:#454545}
.pg{background:#F8F8F8 url(file://${ROOT}/${S}/assets/img/marble.webp) center/cover}
.sky{background:${TEAL};color:#fff}
.pf{color:#565c60;font-size:14px}.sky .pf{color:#fff}.lg{display:flex;align-items:center;gap:8px;font-weight:700;letter-spacing:.06em}.lg img{width:22px}
.h{text-align:center;margin-bottom:6px;font-weight:400}.h .s{display:block;font:400 33px/1.18 Pf;color:#262626;letter-spacing:-.01em}.h .p{display:block;font:400 40px/1 GV;color:var(--acc);margin-top:-4px}
.sky .h .s{color:#fff}.sky .h .p{color:#FFE3E0}
.sub{text-align:center;margin-bottom:14px;text-wrap:balance}
.ic{width:52px;height:52px;border-radius:6px;background:linear-gradient(165deg,#5DB5B2,#2A9694 62%,#166B6B);color:#fff;display:grid;place-items:center;font-size:29px;flex:none}
.row{padding:10px 14px}.de i{font-style:normal;color:var(--acc)}.pk{color:var(--acc);font-weight:600}.tl{color:var(--main);font-weight:600}
.big .row{flex:1;max-height:100px;padding:8px 16px}.big .de{font-size:19.5px}.big .ru{font-size:15.5px}
.mag{background:radial-gradient(120% 90% at 0 75%,#F28A8D,rgba(242,138,141,0) 60%),linear-gradient(160deg,#DB4A4F,#C9282E 55%,#DE3338);color:#fff;border-radius:8px;padding:14px 18px}
.btn{display:flex;align-items:center;justify-content:center;min-height:66px;border-radius:5px;border-bottom:4px solid #97181D;background:linear-gradient(168deg,#EE6367,#DE3338 45%,#CE262B);color:#fff;font-weight:600;font-size:16px;letter-spacing:.12em;text-transform:uppercase}
.card{background:#fff;border-radius:8px;padding:15px 18px;color:#454545}
.dot li{position:relative;padding:5px 0 5px 26px;line-height:1.38;color:#333}.dot li::before{content:"";position:absolute;left:3px;top:11px;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#8ED2CF,#1F8A8A)}
.tb{background:#fff;border-radius:8px;overflow:hidden}.tb th{background:#1F8A8A;color:#fff;font-weight:600;font-size:15px}.tb td{border-top:1px solid #e6ecec;font-size:18px;font-weight:600}.tb td:first-child{font-weight:400;font-size:14.5px;color:#565c60;line-height:1.3}
.nm{font:400 46px/1 GV;color:var(--acc);width:40px;text-align:center;flex:none}
.end{font:400 25px/1 Pf;color:var(--acc)}
`;
let n = 0; const pages = [], raw = (cls, inner) => { n++; pages.push(`<section class="pg ${cls}" id="p${n}">${inner}</section>`); };
const pg = (inner, cls = '') => raw(cls, inner + `<div class="pf"><a class="lg" href="${URL}">${A('assets/img/favicon.svg')}ALTERNA</a><a href="#p2">${n + 1}</a></div>`);
const H = (a, b) => `<h2 class="h"><span class="s">${a}</span><span class="p">${b}</span></h2>`;
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
const li = (...x) => `<ul class="dot">${x.map(t => `<li>${t}</li>`).join('')}</ul>`;
const palm = (w, st) => `<div class="abs" style="width:${w}px;${st}">${A('assets/img/frond.webp', 'width:100%')}</div>`;
const hl = t => t.replace(/\[(.+?)\]/g, '<i>$1</i>');
const row = (e, d, r) => `<div class="row">${E(e, 54)}<div><span class="de">${hl(d)}</span><span class="ru">${r}</span></div></div>`;
const tip = (e, t) => `<div class="mag" style="display:flex;gap:14px;align-items:center">${E(e, 46)}<span style="line-height:1.4">${t}</span></div>`;

// 1. Обложка
raw('', `<a class="lg" href="${URL}" style="font-size:18px">${A('assets/img/favicon.svg', 'width:36px')}ALTERNA</a>
<p class="c" style="margin-top:28px;font-size:14px;letter-spacing:.14em">ТУРЕЦКИЙ ДЛЯ ЖИЗНИ</p>
<h1 class="h" style="margin-top:6px"><span class="s" style="font-size:66px;line-height:1.08">ПАДЕЖИ</span><span class="p" style="font-size:68px;margin-top:-10px">без путаницы</span></h1>
<p class="c" style="font-size:18px;margin:14px auto 0;max-width:310px">Шесть окончаний, гармония гласных, живые примеры и тренировка</p>
<div class="abs" style="left:0;right:0;bottom:0;height:360px;background:${TEAL}"></div>
${palm(250, 'left:-92px;bottom:138px;rotate:-10deg')}${palm(250, 'right:-92px;bottom:138px;rotate:10deg;scale:-1 1')}
<div class="abs" style="left:-24px;width:438px;bottom:34px">${A('assets/img/podium.webp', 'width:100%')}</div>
<div class="abs" style="left:50%;translate:-50%;bottom:132px;display:flex;gap:5px;align-items:flex-end">${[['ev', '#fff', 190], ['evi', '#EF4146', 236], ['eve', '#166B6B', 270], ['evde', '#fff', 252], ['evden', '#EF4146', 222], ['evin', '#166B6B', 184]].map(([t, c, h]) => `<div style="width:55px;height:${h}px;border-radius:7px 7px 0 0;background:${c};color:${c == '#fff' ? '#222' : '#fff'};font:400 19px/1 Pf;padding-top:17px;text-align:center;box-shadow:0 -6px 22px rgba(10,50,50,.16)">${t}</div>`).join('')}</div>
<div class="abs" style="left:116px;bottom:68px;width:160px">${A('assets/img/cay.webp', 'width:100%')}</div>`);

// 2. Оглавление
pg(`${H('Что внутри', 'книжки')}<p class="sub">Нажми на строку, и откроется нужная страница.</p><div class="fill" style="gap:7px">${[['🗂️', 'Все шесть на одном экране', 'таблица на каждый день', 3], ['🎵', 'Гармония гласных', 'как выбрать окончание', 4], ['🎯', 'Именительный, винительный', 'книга вообще и та самая книга', 5], ['🧭', 'Куда, где, откуда', 'дательный, местный, исходный', 7], ['👜', 'Чей?', 'родительный падеж', 10], ['🔤', 'Буквы, которые меняются', 'y, n и чередование k, p, ç, t', 12], ['👥', 'Местоимения', 'bana, seni, ondan и другие', 13], ['🧩', 'Глаголы', 'какой падеж любит глагол', 14], ['✏️', 'Тренировка', 'восемь заданий и ответы', 15]].map(([e, t, d, p]) => `<a class="row" href="#p${p}" style="padding:7px 14px">${E(e, 38)}<div><span class="de" style="font-size:16.5px">${t}</span><span class="ru" style="font-size:14.5px">${d}</span></div><span class="pk" style="font:400 22px/1 Pf">${p}</span></a>`).join('')}</div>`);

// 3. Таблица
const C = (a, q) => `<b style="font-size:14.5px;color:#26282e;letter-spacing:-.01em">${a}</b><br><span style="font-size:14px">${q}</span>`;
pg(`${H('Шесть падежей', 'на одном экране')}<p class="sub">Берём ev (дом) и araba (машина).</p>
<table class="tb" style="flex:1"><tr><th style="width:36%">Падеж</th><th>-</th><th>ev</th><th>araba</th></tr>${[['Именительный', 'кто? что?', '', 'ev', 'araba'], ['Винительный', 'кого? что?', '-ı -i<br>-u -ü', 'ev[i]', 'araba[yı]'], ['Дательный', 'кому? куда?', '-a -e', 'ev[e]', 'araba[ya]'], ['Местный', 'у кого? где?', '-da<br>-de', 'ev[de]', 'araba[da]'], ['Исходный', 'откуда?', '-dan<br>-den', 'ev[den]', 'araba[dan]'], ['Родительный', 'чей?', '-ın -in<br>-un -ün', 'ev[in]', 'araba[nın]']].map(r => `<tr><td>${C(r[0], r[1])}</td><td style="font-size:15px;color:${T};white-space:nowrap;padding:8px 4px">${r[2] || 'нет'}</td>${r.slice(3).map(x => `<td style="font-size:16.5px;padding:8px 6px">${x.replace(/\[(.+)\]/, '<span class="pk">$1</span>')}</td>`).join('')}</tr>`).join('')}</table>
<div style="margin-top:12px">${tip('💡', 'Турецкий корень почти не меняется. Падеж показывает короткий суффикс в конце слова.')}</div>`);
pages[2] = pages[2].replace('<th>-</th>', '<th style="padding:10px 4px">Суффикс</th>');

// 4. Гармония
pg(`${H('Гармония', 'гласных')}<p class="sub">Окончание смотрит на последнюю гласную слова.</p>
<table class="tb"><tr><th>В слове</th><th>Вин.</th><th>Дат.</th><th>Пример</th></tr>${[['a, ı', '-ı', '-a', 'kız', 'девушка', 'kız[ı], kız[a]'], ['e, i', '-i', '-e', 'ev', 'дом', 'ev[i], ev[e]'], ['o, u', '-u', '-a', 'okul', 'школа', 'okul[u], okul[a]'], ['ö, ü', '-ü', '-e', 'göz', 'глаз', 'göz[ü], göz[e]']].map(r => `<tr><td style="font-size:18px;font-weight:600;color:${T}">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td style="font-size:16px">${r[5].replace(/\[(.+?)\]/g, '<span class="pk">$1</span>')}<br><span style="font-weight:400;font-size:14.5px">${r[3]}: ${r[4]}</span></td></tr>`).join('')}</table>
<div class="fill" style="margin-top:10px;gap:9px"><p class="c" style="font-size:15px;line-height:1.4;padding:0 6px">Родительный идёт как винительный, а местный и исходный как дательный.</p>
<div class="card" style="padding:12px 16px;display:flex;gap:14px;align-items:center">${E('🤫', 46)}<div style="line-height:1.4"><b>После глухих d становится t</b><br><span style="font-size:15px">Это f, s, t, k, ç, ş, h, p:</span><br><b style="color:#26282e">kitap<span class="pk">ta</span>, süt<span class="pk">te</span>, uçak<span class="pk">tan</span></b><br><span style="font-size:14.5px">в книге, в молоке, из самолёта</span></div></div>
<div class="mag" style="line-height:1.45;padding:13px 16px"><b>Как читать</b><br><b>ı</b> ы, <b>ş</b> ш, <b>ç</b> ч, <b>c</b> дж, <b>ö</b> как ё в "мёд", <b>ü</b> как ю в "люк", <b>ğ</b> тянет гласную перед собой</div></div>`);

// 5. Именительный
const cas = (a, b, txt, rows, t, ic) => pg(`${H(a, b)}<p class="sub">${txt}</p><div class="fill big">${rows.map(r => row(...r)).join('')}${tip(ic, t)}</div>`);
cas('Именительный', 'без окончания', 'Kim? Ne? Кто? Что? Форма прямо из словаря.', [['🐈', '[Kedi] uyuyor.', 'Кошка спит'], ['👩', '[Annem] geldi.', 'Моя мама пришла'], ['🍎', 'Bu bir [elma].', 'Это яблоко'], ['☀️', '[Hava] güzel.', 'Погода хорошая'], ['☕', '[Çay] içiyorum.', 'Я пью чай, просто какой-то чай']], 'В последнем примере чай любой, поэтому окончания нет. Если чай тот самый, нужен винительный.', '👉');

// 6. Винительный
pg(`${H('Винительный', 'тот самый')}<p class="sub">Kimi? Neyi? Окончания <b>-ı, -i, -u, -ü</b>.</p><div class="fill">
<table class="tb"><tr><th style="width:50%;text-align:center">какой-то</th><th style="text-align:center">тот самый</th></tr>${[['Kitap okuyorum.', 'Читаю книгу', 'Kitab[ı] okuyorum.', 'Читаю эту книгу'], ['Çay içtim.', 'Я выпил чаю', 'Çay[ı] içtim.', 'Я выпил тот чай'], ['Ev aldık.', 'Мы купили дом', 'Ev[i] aldık.', 'Мы купили этот дом']].map(r => `<tr><td class="c" style="font-size:16px;font-weight:600;color:#26282e;padding:9px 4px">${r[0]}<br><span style="font-weight:400;font-size:14.5px;color:#565c60">${r[1]}</span></td><td class="c" style="font-size:16px;padding:9px 4px">${r[2].replace(/\[(.+?)\]/g, '<span class="pk">$1</span>')}<br><span style="font-weight:400;font-size:14.5px;color:#565c60">${r[3]}</span></td></tr>`).join('')}</table>
${row('🚪', 'Kapı[yı] aç.', 'Открой дверь')}${row('👋', "Ali'[yi] gördüm.", 'Я увидел Али')}${row('🎬', 'Bu film[i] seviyorum.', 'Я люблю этот фильм')}
${tip('🎯', 'После bu, şu, o (этот, тот), с именами людей и местоимениями окончание нужно всегда.')}</div>`);

// 7-9
cas('Дательный', 'кому и куда', 'Kime? Neye? Nereye? Окончания <b>-a, -e</b>.', [['🏫', 'Okul[a] gidiyorum.', 'Я иду в школу'], ['🏠', 'Ev[e] geldim.', 'Я пришёл домой'], ['💐', 'Annem[e] çiçek aldım.', 'Я купил маме цветы'], ['👨‍⚕️', 'Doktor[a] sordum.', 'Я спросил у врача'], ['✈️', "Antalya'[ya] uçuyoruz.", 'Мы летим в Анталью']], 'После имён людей и городов ставят апостроф: <b>Antalya\'ya</b>, <b>Ali\'ye</b>. Читать его не нужно.', '✍️');
cas('Местный', 'где и когда', 'Kimde? Nerede? Окончания <b>-da, -de, -ta, -te</b>.', [['🛋️', 'Ev[de]yim.', 'Я дома'], ['📖', 'Kitap masa[da].', 'Книга на столе'], ['🚌', 'Otobüs[te] yer yok.', 'В автобусе нет мест'], ['🕔', 'Saat beş[te] buluşalım.', 'Давай встретимся в пять'], ['👛', 'Ben[de] para yok.', 'У меня с собой нет денег']], 'Otobüs и beş кончаются на глухой звук, поэтому там <b>-te</b>. После гласных и звонких будет -da или -de.', '👂');
cas('Исходный', 'откуда и от кого', 'Kimden? Nereden? Окончания <b>-dan, -den, -tan, -ten</b>.', [['💼', 'İş[ten] geliyorum.', 'Я иду с работы'], ['🕌', "İstanbul'[dan] geldik.", 'Мы приехали из Стамбула'], ['🍞', 'Market[ten] ekmek aldım.', 'Я купил хлеб в магазине'], ['🐕', 'Köpek[ten] korkuyorum.', 'Я боюсь собаки'], ['📏', 'Kardeşim ben[den] uzun.', 'Мой брат выше меня']], 'Сравниваешь? Тот, с кем сравнивают, получает -dan или -den: <b>benden uzun</b>, выше меня.', '⚖️');

// 10. Родительный
cas('Родительный', 'чей', 'Kimin? Neyin? Окончания <b>-ın, -in, -un, -ün</b>.', [['🚪', 'ev[in] kapı[sı]', 'дверь дома'], ['👜', 'annem[in] çanta[sı]', 'сумка моей мамы'], ['🚗', "Ali'[nin] araba[sı]", 'машина Али'], ['🏫', 'okul[un] bahçe[si]', 'двор школы'], ['📖', 'kitab[ın] ad[ı]', 'название книги']], 'Окончаний два. Хозяин берёт <b>-ın</b>, а вещь берёт <b>-ı</b> после согласной или <b>-sı</b> после гласной.', '🔗');

// 11. Реклама 1
pg(`${H('Каждому падежу', 'свой гайд')}<p class="sub" style="color:#fff">В Alterna 128 гайдов по грамматике на русском и 109 интерактивных тренажёров.</p>
<div style="flex:1;position:relative">${palm(170, 'left:-70px;top:226px;rotate:-14deg')}${palm(170, 'right:-70px;top:226px;rotate:14deg;scale:-1 1')}<div class="abs" style="left:-14px;width:378px;bottom:12px">${A('assets/img/podium.webp', 'width:100%')}</div><div class="abs" style="left:28px;top:4px;width:196px;rotate:-5deg">${A('assets/img/phone-grammar.webp', 'width:100%')}</div><div class="abs" style="right:20px;top:34px;width:186px;rotate:6deg">${A('assets/img/phone-words.webp', 'width:100%')}</div></div>${btn('Что внутри Alterna', DEMO)}`, 'sky');

// 12. Буквы
const ch = (e, a, b, w, r, t) => `<div class="card c" style="padding:12px 6px;line-height:1.3">${E(e, 44).replace('<img', '<img style="margin:0 auto 6px"')}<span class="end">${a}</span> <span style="font-size:14.5px">меняется на</span> <span class="end">${b}</span><b style="display:block;font-size:17px;color:#26282e;margin-top:5px">${w}, ${r.replace(/\[(.+?)\]/, '<span class="pk">$1</span>')}</b><span style="font-size:14.5px">${t}</span></div>`;
pg(`${H('Буквы,', 'которые меняются')}<p class="sub">Две гласные рядом не стоят: между ними встаёт y или n.</p><div class="fill">
<div class="card" style="padding:13px 16px;line-height:1.55;font-size:17px;color:#26282e"><b>araba</b> и <b>-ı</b> дают <b>araba<span class="pk">y</span>ı</b><br><b>araba</b> и <b>-a</b> дают <b>araba<span class="pk">y</span>a</b><br><b>araba</b> и <b>-ın</b> дают <b>araba<span class="pk">n</span>ın</b> <span style="font-size:14.5px;color:#565c60">(родительный)</span></div>
<p class="c" style="line-height:1.4">Перед гласной конец слова меняется:</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">${ch('🧒', 'k', 'ğ', 'çocuk', 'çocu[ğ]u', 'ребёнок')}${ch('📖', 'p', 'b', 'kitap', 'kita[b]ı', 'книга')}${ch('🌳', 'ç', 'c', 'ağaç', 'ağa[c]ı', 'дерево')}${ch('🦅', 't', 'd', 'kanat', 'kana[d]ı', 'крыло')}</div>
${tip('📌', 'Короткие слова часто не меняются: <b>top, topu</b> (мяч), <b>saç, saçı</b> (волосы). Слово su особое: <b>suyu, suyun</b>.')}</div>`);

// 13. Местоимения
const P = [['Им.', 'ben', 'sen', 'o', 'biz', 'siz', 'onlar'], ['Вин.', 'beni', 'seni', 'onu', 'bizi', 'sizi', 'onları'], ['Дат.', '*bana', '*sana', 'ona', 'bize', 'size', 'onlara'], ['Местн.', 'bende', 'sende', 'onda', 'bizde', 'sizde', 'onlarda'], ['Исх.', 'benden', 'senden', 'ondan', 'bizden', 'sizden', 'onlardan'], ['Род.', 'benim', 'senin', 'onun', 'bizim', 'sizin', 'onların']];
const tp = (h, k) => `<table class="tb"><tr><th style="width:21%"></th>${h.map(x => `<th>${x}</th>`).join('')}</tr>${P.map(r => `<tr><td style="padding:7px 8px 7px 12px">${r[0]}</td>${r.slice(k, k + 3).map(x => `<td style="font-size:17px;padding:7px 8px">${x[0] == '*' ? `<span class="pk">${x.slice(1)}</span>` : x}</td>`).join('')}</tr>`).join('')}</table>`;
pg(`${H('Местоимения', 'во всех падежах')}<p class="sub" style="margin-bottom:10px">Они нужны в каждом разговоре.</p><div class="fill">${tp(['я', 'ты', 'он, она'], 1)}${tp(['мы', 'вы', 'они'], 4)}
${tip('🌟', 'Два слова меняют корень: <b>ben, bana</b> и <b>sen, sana</b>. Их проще выучить сразу.')}</div>`);

// 14. Глаголы
pg(`${H('Глаголы', 'и их падежи')}<p class="sub">По-русски падеж иногда другой. Учи вместе с глаголом.</p><div class="fill" style="gap:7px">${[['👀', '[Bana] bak.', 'Посмотри на меня', 'bakmak', 'дат.'], ['🤝', '[Sana] yardım ederim.', 'Я тебе помогу', 'yardım<br>etmek', 'дат.'], ['🚌', '[Otobüse] bindik.', 'Мы сели в автобус', 'binmek', 'дат.'], ['🏋️', '[Spora] başladım.', 'Я начал тренироваться', 'başlamak', 'дат.'], ['☕', '[Kahveden] hoşlanırım.', 'Мне нравится кофе', 'hoşlanmak', 'исх.'], ['🍬', '[Şekerden] vazgeçtim.', 'Я отказался от сахара', 'vazgeçmek', 'исх.'], ['📞', '[Annemi] aradım.', 'Я позвонил маме', 'aramak', 'вин.'], ['⏳', '[Otobüsü] bekliyorum.', 'Я жду автобус', 'beklemek', 'вин.']].map(([e, d, r, v, c]) => `<div class="row" style="padding:6px 14px">${E(e, 40)}<div style="line-height:1.25"><span class="de" style="font-size:17px">${hl(d)}</span><span class="ru" style="font-size:14.5px">${r}</span></div><div style="flex:none;text-align:right;line-height:1.2"><span class="tl" style="font-size:14.5px">${v}</span><br><b class="pk" style="font-size:16px">${c}</b></div></div>`).join('')}</div>`);

// 15-16. Тренировка и ответы
const Q = [['___ gidiyorum.', 'ev', 'Я иду домой', '🏠', 'Eve', 'куда? дательный'], ['___ bir kitap var.', 'masa', 'На столе есть книга', '📖', 'Masada', 'где? местный'], ['___ geliyorum.', 'okul', 'Я иду из школы', '🏫', 'Okuldan', 'откуда? исходный'], ['___ kapat.', 'kapı', 'Закрой дверь', '🚪', 'Kapıyı', 'что именно? винительный и y'], ['___ bindim.', 'otobüs', 'Я сел в автобус', '🚌', 'Otobüse', 'binmek и дательный'], ['___ adı ne?', 'çocuk', 'Как зовут ребёнка?', '🧒', 'Çocuğun', 'чей? родительный, k стала ğ'], ['___ çok seviyorum.', 'sen', 'Я тебя очень люблю', '❤️', 'Seni', 'кого? винительный'], ['Saat ___ görüşürüz.', 'dört', 'Увидимся в четыре часа', '🕓', 'dörtte', 'когда? местный, глухая t']];
const gap = `<span style="display:inline-block;width:62px;border-bottom:2.5px solid ${RED}"></span>`;
pg(`${H('Тренировка', 'поставь окончание')}<p class="sub">Слово справа поставь в нужный падеж. Ответы на следующей странице.</p><div class="fill">${Q.map(([q, b, w, e], i) => `<div class="row" style="padding:7px 14px"><span class="nm">${i + 1}</span><div><span class="de" style="font-size:17px">${q.replace('___', gap)}</span><span class="ru" style="font-size:14.5px">${w}</span></div><div style="flex:none;text-align:center;line-height:1.1">${E(e, 32).replace('<img', '<img style="margin:0 auto 3px"')}<span class="tl" style="font-size:15px">${b}</span></div></div>`).join('')}</div>`);
pg(`${H('Ответы', 'и почему так')}<p class="sub">Есть ошибка? Вернись к падежу через оглавление.</p><div class="fill">${Q.map(([q, b, w, e, a, y], i) => `<div class="row" style="padding:7px 14px"><span class="nm">${i + 1}</span><div><span class="de" style="font-size:17.5px">${q.replace('___', `<i>${a}</i>`)}</span><span class="ru">${y}</span></div>${E('✅', 26)}</div>`).join('')}</div>`);

// 17. Реклама 2
pg(`${H('Дальше', 'модуль за модулем')}<p class="sub" style="margin-bottom:6px">Падежи тут одна из тем. Карта ведёт от A0 до C1.</p>
<div style="position:relative;height:216px;margin:0 -20px"><div class="abs" style="right:0;bottom:0;width:300px;height:150px;background:linear-gradient(160deg,#F28A8D,#E2383E);clip-path:polygon(30% 0,100% 0,100% 100%,0 100%)"></div><div class="abs" style="left:23px;top:0;width:344px">${A('assets/img/mac-life.webp', 'width:100%')}</div></div>
<div class="fill" style="margin-top:12px;gap:7px">${[['stethoscope', 'Ситуации из жизни', 'Врач, аптека, касса, возврат'], ['cards-three', 'Слова по темам', '131 блок с чтением кириллицей'], ['film-slate', 'Библиотека', '1716 фильмов, книг и подкастов']].map(([i, t, d]) => `<div class="row" style="padding:8px 12px"><span class="ic" style="width:44px;height:44px;font-size:25px">${I(i, 'fill')}</span><div><span class="de" style="font-size:17px">${t}</span><span class="ru" style="font-size:14.5px">${d}</span></div></div>`).join('')}
<div class="mag" style="display:flex;align-items:center;gap:14px;padding:12px 16px"><div style="width:64px;height:64px;border-radius:50%;overflow:hidden;flex:none;border:2px solid #fff;position:relative">${A('assets/img/author.webp', 'position:absolute;width:150px;max-width:none;left:-46px;top:-62px', 'abs')}</div><div style="flex:1;line-height:1.3"><b>Alterna собрал Тимур</b><br><span style="font-size:14.5px">Живёт и учится в&nbsp;Анталье</span></div><div class="c" style="line-height:1.15"><span style="font:400 38px/1 Pf">C1</span><br><span style="font-size:14px">сертификат</span></div></div></div>
<div style="margin-top:10px">${btn('Получить доступ', BUY)}</div>`);

// 18. Цена
pg(`${H('Весь путь', 'от A0 до C1')}<div class="card" style="margin-top:10px;padding:18px 20px"><b style="font-size:18px">A0-A2 и B1-C1 вместе</b>${li('128 гайдов по грамматике', '131 блок лексики по темам', '109 интерактивных тренажёров', '32 блока к экзаменам A1-C1', '1716 фильмов, книг и подкастов')}</div>
<div class="mag" style="margin-top:10px"><b>Открывается в Notion</b><p style="margin-top:4px;line-height:1.45">На телефоне, планшете и ноутбуке</p></div>
<div class="c" style="margin:auto 0"><span style="font:400 64px/1 Pf;color:#262626">30 €</span><p style="margin-top:8px">один платёж, доступ навсегда</p></div>${btn('Купить A0-C1', BUY)}`);

// 19. Финал
raw('sky', `<a class="lg" href="${URL}" style="font-size:17px">${A('assets/img/favicon.svg', 'width:34px')}ALTERNA</a><div style="margin-top:22px">${H('Первый шаг', 'уже сегодня')}</div><p class="c" style="font-size:17px;margin:8px 0 18px;text-wrap:balance">Возьми слово ev и скажи вслух: домой, дома, из дома. Проверь себя на странице 3.</p>
<div class="rows">${[[DEMO, '📱', 'Экраны платформы', 'Посмотри, как всё устроено'], [BUY, '🎓', 'Весь путь A0-C1', 'Грамматика, слова, тренажёры'], [TG, '📣', 'Канал Тимура', 'Разборы турецкого в Telegram']].map(([h, e, t, d]) => `<a class="row" href="${h}">${E(e, 44)}<div><span class="de">${t}</span><span class="ru">${d}</span></div></a>`).join('')}</div>
${palm(220, 'left:-74px;bottom:92px;rotate:-8deg')}${palm(220, 'right:-74px;bottom:92px;rotate:8deg;scale:-1 1')}<div class="abs" style="left:-24px;width:438px;bottom:-14px">${A('assets/img/podium.webp', 'width:100%')}</div><div class="abs" style="left:85px;bottom:26px;width:220px">${A('assets/img/cay.webp', 'width:100%')}</div>`);
export default { title: 'Шесть турецких падежей без путаницы', html: doc('Шесть турецких падежей без путаницы. Alterna', css, pages), pages: n };
