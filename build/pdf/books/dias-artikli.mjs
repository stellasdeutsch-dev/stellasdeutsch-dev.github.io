import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
const S = 'dias-artikli', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo';
const f = n => `url(file://${ROOT}/${S}/assets/fonts/${n}-wght-normal.woff2)`;
const cy = 'unicode-range:U+0301,U+0400-045F,U+0490-0491,U+2116', la = 'unicode-range:U+0000-00FF,U+2000-206F,U+20AC';
const css = `
@font-face{font-family:Jost;src:${f('jost-cyrillic')};font-weight:100 900;${cy}}@font-face{font-family:Jost;src:${f('jost-latin')};font-weight:100 900;${la}}
@font-face{font-family:Mulish;src:${f('mulish-cyrillic')};font-weight:200 1000;${cy}}@font-face{font-family:Mulish;src:${f('mulish-latin')};font-weight:200 1000;${la}}
:root{--ink:#3B3D41;--mute:#565A61;--card:#fff;--r:8px;--red:#D7263D;--bt:#BF142D;--dark:#2B2F37}
body{font:400 16px/1.5 Mulish;color:#565A61}b{font-weight:700}
.pg{background:repeating-linear-gradient(90deg,transparent 0 77px,#EFEFF2 77px 78px),linear-gradient(#fff,#F6F6F8)}
.gr{background:linear-gradient(#F0EFF2,#E7E6EB)}.dk{background:radial-gradient(120% 60% at 50% 70%,#3a3e47,#23262d 55%,#15171c);color:#e2e3e6}
h1,h2{font-family:Jost;font-weight:500;text-transform:uppercase;letter-spacing:.018em;color:var(--ink)}
h2{font-size:27px;line-height:1.26}.dk h2{color:#fff}.low{text-transform:none}
.pf{color:#6C7179;font-family:Jost;letter-spacing:.06em}.pf b{font-weight:600;color:var(--ink);letter-spacing:.08em}.lg{display:flex;gap:8px;align-items:center}.lg img{width:24px}
.tag{align-self:flex-start;padding:5px 13px 7px;font:600 14px/1.3 Jost;letter-spacing:.1em;text-transform:uppercase;color:#fff;border-radius:4px;background:linear-gradient(#F24962,#D7263D 80%);border-bottom:3px solid #8C0C1F;margin-bottom:12px}
.tag.d{background:linear-gradient(#4a4e58,#2B2F37 80%);border-color:#15171c}.tag.w{background:linear-gradient(#8d9097,#5d6067 80%);border-color:#3b3d41}
.row{border-bottom:3px solid var(--c,#D7263D);box-shadow:0 10px 18px -14px rgba(40,50,70,.4);padding:8px 13px}
.ca{--c:#D7263D;--ct:#BF142D}.can{--c:#2B2F37;--ct:#15171c}.the{--c:#8c9097;--ct:#5d6067}.no{--c:#c6c8ce;--ct:#5d6067}
.de i{font-style:normal;color:var(--ct,#BF142D)}.the .de i,.can .de i{background:#ECEDF1;border-radius:5px;padding:0 6px 1px;color:var(--ink)}
.no .de i{border-bottom:2px dashed #8c9097}
.btn{position:relative;display:flex;align-items:center;justify-content:center;min-height:66px;padding-bottom:5px;border-radius:8px;color:#fff;font:600 17px/1.2 Jost;letter-spacing:.1em;text-transform:uppercase;background:linear-gradient(#FF8D9E 0,#F24962 26%,#DD1F3B 62%,#CC1732 92%,#8C0C1F 92.1%)}
.box{background:#fff;border-radius:8px;padding:16px 18px;color:var(--ink);box-shadow:0 14px 24px -18px rgba(40,50,70,.5)}
.tip{display:flex;gap:14px;align-items:center;font-size:15.5px;line-height:1.42;margin-top:12px;padding:12px 16px}
.key{border-radius:8px;padding:14px 4px 15px;text-align:center;color:#fff;font:600 27px/1 Jost;flex:1}
.k1{background:linear-gradient(#F24962,#D7263D);border-bottom:6px solid #8C0C1F}.k2{background:linear-gradient(#4a4e58,#2B2F37);border-bottom:6px solid #15171c}.k3{background:linear-gradient(#fff,#ececf0);border-bottom:6px solid #b9bcc4;color:var(--ink)}.k4{background:#fff;border:2px dashed #b9bcc4;border-bottom-width:6px;color:var(--mute);font-size:19px;padding-top:18px}
.key small{display:block;font:500 14px/1.2 Mulish;margin-top:8px}
.toc a{display:flex;gap:8px;align-items:center;background:#fff;border-radius:8px;padding:9px 10px;color:var(--ink);font-weight:600;border-bottom:2px solid #dfe1e6}.toc a span{margin-left:auto;color:var(--bt);font:600 16px Jost}
.tl li{display:flex;gap:11px;align-items:center;color:var(--ink);line-height:1.35;padding:6px 0}.tl .i{color:var(--red);font-size:21px}
.num{background:linear-gradient(#fff,#efeff2);border-radius:8px;border-bottom:4px solid #c6c8ce;text-align:center;padding:12px 6px;color:var(--mute);font-size:15px;line-height:1.25}.num b{display:block;font:500 29px/1.15 Jost;color:var(--ink)}
.q{display:grid;grid-template-columns:44px 1fr 86px;gap:12px;align-items:center;background:#fff;border-radius:8px;padding:11px 12px;border-bottom:3px solid #dfe1e6;color:var(--ink);line-height:1.35}.q>b:first-child{font:500 40px/1 Jost;color:#C9CBD2;text-align:center}.q em{font-style:normal;display:block;font-size:15px;color:var(--mute);margin-top:3px}.q .key{padding:12px 2px 11px;font-size:22px}.q .k4{font-size:16px}
.dn{text-align:center;font:600 15px/1 Jost;color:#6C7179;letter-spacing:.04em}
.er{background:#fff;border-radius:8px;padding:9px 14px;display:grid;grid-template-columns:1fr 44px;gap:0 10px;align-items:center;border-bottom:3px solid var(--red)}.er s{color:#7a7e86;text-decoration-color:var(--red);text-decoration-thickness:2px;font-size:16px}.er b{display:block;color:var(--ink);font-size:18px;line-height:1.3}
.cp{padding:5px 0;width:36px;text-align:center;border-radius:6px;border:1.5px solid;font:600 15px/1.25 Jost}
.bb{border-radius:16px 16px 16px 4px;background:#fff;padding:11px 15px;color:var(--ink);box-shadow:0 12px 20px -16px rgba(40,50,70,.6);max-width:268px}.bb.me{border-radius:16px 16px 4px 16px;margin-left:auto;background:#FBE3E7}.bb i{font-style:normal;font-weight:700;color:var(--bt)}.bb b{font-weight:600;font-size:17.5px;line-height:1.35;display:block}.bb u{text-decoration:none;background:#ECEDF1;border-radius:5px;padding:0 5px;font-weight:700}
.au{display:flex;gap:14px;align-items:center;padding:12px 14px;line-height:1.35;font-size:15.5px;border-bottom:4px solid var(--red)}.au img{width:78px;height:78px;flex:none;border-radius:50%}.au b{display:block;font:600 25px/1.15 Jost;color:var(--bt)}
`;
let n = 0; const pages = [], raw = (cls, inner, id = '') => { n++; pages.push(`<section class="pg ${cls}" ${id && `id="${id}"`}>${inner}</section>`); };
const pg = (inner, cls = '', id = '') => raw(cls, inner + `<div class="pf"><a class="lg" href="${URL}">${A('assets/logo.webp')}<b>DIAS ENGLISH</b></a><span>${n + 1}</span></div>`, id);
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
const li = (...x) => `<ul class="tl">${x.map(t => `<li>${I('check', 'bold')}${t}</li>`).join('')}</ul>`;
const pic = (p, w, css) => `<div class="abs" style="width:${w}px;${css}">${A('assets/props/' + p + '.webp', 'width:100%')}</div>`;
const head = (tag, cls, h, p) => `<span class="tag ${cls}">${tag}</span><h2>${h}</h2><p style="margin:7px 0 12px">${p}</p>`;
const row = (cls, en, ru, e, size = 46) => `<div class="row ${cls}"><div><span class="de">${en}</span><span class="ru">${ru}</span></div>${E(e, size)}</div>`;
const rule = (cls, t, en, ru, e) => `<div class="row ${cls}" style="padding:7px 13px">${E(e, 46)}<div><span class="ru" style="font-size:14.5px;line-height:1.25">${t}</span><span class="de">${en}</span><span class="ru">${ru}</span></div></div>`;
const tip = (e, t) => `<div class="box tip">${E(e, 46)}<span>${t}</span></div>`;

// 1. Обложка
raw('gr', `<a class="lg" href="${URL}" style="justify-content:center">${A('assets/logo.webp', 'width:40px')}<b style="font:600 20px Jost;letter-spacing:.08em;color:var(--ink)">DIAS ENGLISH</b></a>
<h1 class="c low" style="font-size:56px;line-height:1.1;margin-top:34px"><span style="color:var(--red)">a</span> <span>an</span> <span style="color:#7d828b">the</span></h1>
<h2 class="c" style="margin-top:4px;font-size:27px">или ничего</h2>
<p class="c" style="font-size:18px;margin:12px auto 0;max-width:300px;text-wrap:balance;color:var(--ink)">Артикли без зубрёжки: схема, примеры и тренировка. Читай с телефона</p>
${pic('cubes', 372, 'left:16px;top:318px')}
${pic('pencil', 170, 'right:-52px;top:246px;rotate:14deg')}
<div style="margin-top:auto" class="box c"><b>Четыре вопроса по порядку,</b> и артикль выбирается сам</div>`);

// 2. Кубики и содержание
pg(`${head('Зачем это', '', 'Четыре кубика на все слова', 'В русском артиклей нет. В английском они показывают, о чём речь: о любом предмете или о том самом.')}
<div style="display:flex;gap:7px">${[['k1', 'a', 'любой,<br>один'], ['k2', 'an', 'то же, но<br>перед гласной'], ['k3', 'the', 'тот<br>самый'], ['k4', 'ничего', 'вообще<br>все']].map(([k, a, t]) => `<div class="key ${k}">${a}<small>${t}</small></div>`).join('')}</div>
<div class="rows" style="margin:14px 0">${row('ca', 'I want <i>a</i> dog.', 'Хочу собаку. Любую', '🐶')}${row('the', '<i>The</i> dog is hungry.', 'Собака голодная. Вот эта', '🐕')}</div>
<div class="toc fill" style="gap:8px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));font-size:14px;line-height:1.2">${[['🧭', 'Схема выбора', 'p3'], ['👂', 'a или an', 'p4'], ['1️⃣', 'Когда a и an', 'p5'], ['👉', 'Когда the', 'p6'], ['🍃', 'Когда ничего', 'p8'], ['🗺️', 'Страны и города', 'p10'], ['⚠️', 'Частые ошибки', 'p13'], ['🎯', 'Тренировка', 'p14']].map(([e, t, h]) => `<a href="#${h}">${E(e, 28)}${t}<span>${h.slice(1)}</span></a>`).join('')}</div>`);

// 3. Схема
const q = (k, t, d, key) => `<div class="q"><b>${k}</b><div><b>${t}</b><em>${d}</em></div>${key}</div>`;
pg(`${head('Схема', 'd', 'Четыре вопроса', 'Иди сверху вниз. Ответ "да"? Остановись, артикль найден.')}
<div class="fill">${q(1, 'Место уже занято?', 'my book, this book, Tom’s book, two books', '<div class="key k4">ничего</div>')}<div class="dn">нет, идём дальше</div>
${q(2, 'Понятно, какой именно?', 'Close the door. Дверь тут одна', '<div class="key k3">the</div>')}<div class="dn">нет, идём дальше</div>
${q(3, 'Он один, и его можно посчитать?', 'a dog, an apple', '<div class="key k1">a / an</div>')}<div class="dn">нет, идём дальше</div>
${q(4, 'Их много или это не считают?', 'dogs, apples, water, music', '<div class="key k4">ничего</div>')}</div>
${tip('💡', 'Имена, страны и готовые сочетания: смотри страницы 9, 10 и 12.')}`, '', 'p3');

// 4. a или an
pg(`${head('a или an', '', 'Слушай первый звук', 'Дальше гласный звук: ставь an. Согласный: ставь a. На букву не смотри.')}
<div class="fill">${[['ca', '<i>a</i> cat', '[э кэт] кошка', '🐈'], ['can', '<i>an</i> apple', '[эн эпл] яблоко', '🍎'], ['can', '<i>an</i> umbrella', '[эн амбрэла] зонт', '☂️'], ['can', '<i>an</i> hour', '[эн ауэ] час, буква h молчит', '⏰'], ['can', '<i>an</i> honest answer', '[эн онист ансэ] честный ответ', '🤝'], ['ca', '<i>a</i> university', '[э юнивёсити] первый звук [й]', '🎓'], ['ca', '<i>a</i> one-way ticket', '[э уан уэй тикит] билет в один конец', '🎫']].map(r => row(...r)).join('')}</div>`, '', 'p4');

// 5. a / an
pg(`${head('a и an', '', 'Один из многих', 'Говоришь о предмете впервые, и он может быть любым.')}
<div class="fill">${[['ca', 'Упоминаем впервые', 'I see <i>a</i> dog.', 'Я вижу собаку', '🐕'], ['ca', 'Профессия', 'She is <i>a</i> doctor.', 'Она врач', '👩‍⚕️'], ['ca', 'Один, одна штука', '<i>A</i> coffee, please.', 'Один кофе, пожалуйста', '☕'], ['ca', 'Какой он', 'It is <i>a</i> good idea.', 'Это хорошая идея', '💡'], ['ca', 'Что болит', 'I have <i>a</i> headache.', 'У меня болит голова', '🤕'], ['ca', 'Сколько раз', 'twice <i>a</i> week', 'два раза в неделю', '📅'], ['ca', 'Восторг', 'What <i>a</i> nice day!', 'Какой хороший день!', '🌤️']].map(r => rule(...r)).join('')}</div>`, '', 'p5');

// 6. the
pg(`${head('the', 'w', 'Тот самый', 'Ты и собеседник понимаете, о чём речь.')}
<div class="fill">${[['the', 'Уже говорили о нём', 'I have a cat. <i>The</i> cat is black.', 'У меня есть кошка. Кошка чёрная', '🐈‍⬛'], ['the', 'Видно из ситуации', 'Close <i>the</i> door, please.', 'Закрой дверь, пожалуйста', '🚪'], ['the', 'Такой один на всех', '<i>The</i> sun is hot.', 'Солнце горячее', '☀️'], ['the', 'Самый-самый', '<i>the</i> best film', 'лучший фильм', '🏆'], ['the', 'По счёту', '<i>the</i> first lesson', 'первый урок', '🥇'], ['the', 'С уточнением', '<i>the</i> book on the table', 'книга, которая на столе', '📖'], ['the', 'Тот же', '<i>the</i> same day', 'тот же день', '📆']].map(r => rule(...r)).join('')}</div>`, '', 'p6');

// 7. Реклама 1
pg(`<h2 class="c">Одна тема,<br>и так по порядку</h2><p class="c" style="margin:10px 0 0">В Dias English грамматика идёт по темам, а карта подсказывает, что открыть сегодня. С телефона тоже удобно.</p>
<div style="flex:1;position:relative"><div class="abs" style="left:50%;top:22px;width:330px;height:330px;border-radius:50%;translate:-50%;background:linear-gradient(#F98A9A,#D7263D)"></div><div class="abs" style="left:50%;top:10px;translate:-50%;width:206px">${A('assets/mockups/iphone-a2b1.webp', 'width:100%')}</div>${pic('cards', 178, 'left:-26px;bottom:58px')}${pic('headphones', 164, 'right:-30px;bottom:62px')}</div>
<div>${btn('Посмотреть экраны', DEMO)}</div>`, 'gr');

// 8. Ничего
pg(`${head('Ничего', 'w', 'Вообще и в целом', 'Говоришь обо всех сразу или о том, что не считают.')}
<div class="fill">${[['no', 'Все такие', '<i>Cats</i> are funny.', 'Кошки смешные. Любые', '😹'], ['no', 'Не считаем', 'I drink <i>water</i>.', 'Я пью воду', '💧'], ['no', 'Музыка, спорт, еда вообще', 'I like <i>music</i>.', 'Я люблю музыку', '🎵'], ['no', 'Языки', 'I speak <i>English</i>.', 'Я говорю по-английски', '🗣️'], ['no', 'Игры', 'We play <i>football</i>.', 'Мы играем в футбол', '⚽'], ['no', 'Завтрак, обед, ужин', 'Let’s have <i>lunch</i>.', 'Давай пообедаем', '🥗'], ['no', 'Дни и месяцы', 'on <i>Monday</i>, in <i>May</i>', 'в понедельник, в мае', '🗓️']].map(r => rule(...r)).join('')}</div>`, '', 'p8');

// 9. Места без артикля
const grid = (rows, cls = 'no') => `<div class="wg">${rows.map(([w, r, e, c]) => `<div class="wc ${c || cls}" style="border-bottom:3px solid var(--c);padding:8px 10px">${E(e, 44)}<div style="min-width:0"><span class="de" style="font-size:16.5px;line-height:1.2">${w}</span><span class="ru">${r}</span></div></div>`).join('')}</div>`;
pg(`${head('Ничего', 'w', 'Дом, работа, дорога', 'Эти сочетания учи целиком. Артикля внутри нет.')}
${grid([['at home', 'дома', '🏠'], ['go home', 'идти домой', '🚶'], ['at work', 'на работе', '💼'], ['go to work', 'идти на работу', '🏢'], ['at school', 'в школе, на уроках', '🏫'], ['go to bed', 'ложиться спать', '🛏️'], ['by bus', 'на автобусе', '🚌'], ['by train', 'на поезде', '🚆'], ['on foot', 'пешком', '👟'], ['at night', 'ночью', '🌙']])}
${tip('🏫', '<b>go to school</b>: ходить на учёбу. <b>go to the school</b>: прийти в само здание, например за ребёнком.')}`);

// 10. География
const geo = (cls, t, rows) => `<div class="box ${cls}" style="padding:12px 14px;border-bottom:3px solid var(--c)"><b style="font:600 18px Jost">${t}</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:9px 10px;margin-top:9px">${rows.map(([e, a, b]) => `<div style="display:flex;gap:9px;align-items:center;line-height:1.2">${E(e, 34)}<span><b style="display:block;font-size:16px">${a}</b><span style="font-size:14px;color:var(--mute)">${b}</span></span></div>`).join('')}</div></div>`;
pg(`${head('Карта', 'd', 'Страны, города, моря', 'Обычно имя на карте идёт без артикля. Но есть группы с the.')}
<div class="fill">${geo('no', 'Без артикля', [['🇮🇹', 'Italy', 'страны'], ['🏙️', 'London', 'города'], ['🌍', 'Europe', 'части света'], ['🏔️', 'Mount Everest', 'одна гора'], ['🏞️', 'Lake Como', 'озёра'], ['🛣️', 'Oxford Street', 'улицы']])}
${geo('the', 'С the', [['🇺🇸', 'the USA', 'штаты'], ['🇬🇧', 'the UK', 'королевство'], ['🌊', 'the Black Sea', 'моря'], ['🚣', 'the Thames', 'реки'], ['⛰️', 'the Alps', 'горы цепью'], ['🇳🇱', 'the Netherlands', 'мн. число']])}</div>
${tip('🔎', 'Видишь в названии страны States, Kingdom или Republic? Ставь <b>the</b>.')}`, '', 'p10');

// 11. Диалог
pg(`${head('В кафе', '', 'Сначала a, потом the', 'Предмет появился: a. Говорим о нём дальше: the.')}
<div class="fill" style="justify-content:space-evenly"><div class="bb me"><b>Can I have <i>a</i> coffee and <i>a</i> sandwich?</b><span>Можно кофе и сэндвич?</span></div>
<div class="bb"><b>Sure. <u>The</u> coffee is very hot.</b><span>Конечно. Кофе очень горячий</span></div>
<div class="bb me"><b>Thanks. <u>The</u> sandwich looks great!</b><span>Спасибо. Сэндвич выглядит отлично!</span></div>
<div class="bb"><b>Do you want <i>a</i> bag?</b><span>Вам нужен пакет?</span></div>
<div class="bb me"><b>No, thanks. Can I have <u>the</u> bill?</b><span>Нет, спасибо. Можно счёт?</span></div></div>
${tip('🧾', '<b>the bill</b>: счёт за твой заказ, он один. Поэтому the сразу, с первого раза.')}`);

// 12. Готовые сочетания
pg(`${head('Наизусть', 'd', 'Готовые сочетания', 'Встречаются каждый день. Учи вместе с артиклем или без него.')}
${grid([['in <i>the</i> morning', 'утром', '🌅', 'the'], ['in <i>the</i> evening', 'вечером', '🌆', 'the'], ['go to <i>the</i> cinema', 'идти в кино', '🍿', 'the'], ['play <i>the</i> guitar', 'играть на гитаре', '🎸', 'the'], ['all <i>the</i> time', 'всё время', '🔁', 'the'], ['at <i>the</i> weekend', 'на выходных', '🏖️', 'the'], ['watch TV', 'смотреть телевизор', '📺'], ['next week', 'на следующей неделе', '⏭️'], ['last year', 'в прошлом году', '⏮️'], ['on holiday', 'в отпуске', '🧳']])}
${tip('🇬🇧', '<b>at the weekend</b> скажут в Британии. В Америке говорят <b>on the weekend</b>.')}`);

// 13. Ошибки
pg(`${head('Осторожно', '', 'Семь частых ошибок', 'Узнаёшь свою? Скажи правильный вариант вслух.')}
<div class="fill">${[['I am student.', 'I am <i>a</i> student.', '🧑‍🎓'], ['She has long nose.', 'She has <i>a</i> long nose.', '👃'], ['I study at an university.', 'I study at <i>a</i> university.', '🎓'], ['Sun is very bright.', '<i>The</i> sun is very bright.', '🌞'], ['I go to the home.', 'I go home.', '🏡'], ['The Italy is beautiful.', 'Italy is beautiful.', '🍕'], ['I have the breakfast at 8.', 'I have breakfast at 8.', '🥐']].map(([a, b, e]) => `<div class="er"><div><s>${a}</s><b class="de">${b}</b></div>${E(e, 42)}</div>`).join('')}</div>`, '', 'p13');

// 14-15. Тренировка
const Q = [['I have _ idea.', 'У меня есть идея', '💡', 'an', 'звук [ай]'], ['_ moon is beautiful tonight.', 'Луна сегодня красивая', '🌕', 'the', 'она одна'], ['My sister is _ teacher.', 'Моя сестра учительница', '👩‍🏫', 'a', 'профессия'], ['We speak _ English at work.', 'На работе говорим по-английски', '🗣️', 'нет', 'язык'], ['There is _ cat in the garden.', 'В саду какая-то кошка', '🐈', 'a', 'впервые'], ['I want _ orange.', 'Хочу апельсин', '🍊', 'an', 'звук [о]'], ['It is _ biggest room in the house.', 'Это самая большая комната в доме', '🛋️', 'the', 'самая'], ['He goes to work by _ car.', 'Он ездит на работу на машине', '🚗', 'нет', 'транспорт'], ['Open _ window, please.', 'Открой окно, оно тут одно', '🪟', 'the', 'ясно, какое'], ['I run twice _ week.', 'Бегаю два раза в неделю', '🏃', 'a', 'сколько раз']];
const chip = (a, k) => `<span class="cp" style="border-color:${['#D7263D', '#2B2F37', '#8c9097', '#c6c8ce'][k]};color:${['#BF142D', '#15171c', '#3B3D41', '#565A61'][k]}">${a}</span>`;
pg(`${head('Тренировка', '', 'a, an, the или нет?', 'Вставь кубик вместо пропуска. "Нет" значит, что артикль не нужен.')}<div class="fill" style="gap:6px">${Q.map(x => `<div class="row" style="border-bottom-width:2px;--c:#c6c8ce;padding:4px 10px;gap:9px">${E(x[2], 34)}<div style="line-height:1.18"><span class="de" style="font-size:16px;line-height:1.2">${x[0].replace('_', '<span style="display:inline-block;width:26px;border-bottom:2px solid #8c9097"></span>')}</span><span class="ru" style="font-size:14px;line-height:1.25">${x[1]}</span></div></div>`).join('')}</div>
<div style="display:flex;gap:8px;justify-content:center;align-items:center;margin-top:9px;font-size:15px">Выбирай из: ${['a', 'an', 'the', 'нет'].map(chip).join('')}</div>`, '', 'p14');
pg(`${head('Ответы', 'd', 'Проверь себя', 'Не сошлось? Вернись к схеме на странице 3 и пройди вопросы ещё раз.')}<div class="fill" style="gap:6px">${Q.map(x => `<div class="row ${{ a: 'ca', an: 'can', the: 'the', нет: 'no' }[x[3]]}" style="padding:5px 10px;gap:9px">${E(x[2], 34)}<div><span class="de" style="font-size:16px;line-height:1.2">${x[3] === 'нет' ? x[0].replace('_ ', '') : x[0].replace('_', `<i>${x[0][0] === '_' ? 'The' : x[3]}</i>`)}</span></div><span style="font-size:14.5px;line-height:1.15;font-weight:600;color:var(--ct);width:84px;text-align:right">${x[4]}</span></div>`).join('')}</div>`);

// 16. Реклама 2
pg(`<h2 class="c">Артикли: одна тема.<br>Гайдов внутри 210+</h2>
<div class="box au" style="margin-top:12px">${A('assets/photo/dias-face.webp')}<span><b>IELTS 7.5</b>Это результат Диаса, автора курса. Он учится в Риме, вся учёба на английском</span></div>
<div style="position:relative;height:234px;margin:6px -20px 0"><div class="abs" style="left:14px;top:8px;width:362px">${A('assets/mockups/mac-b2c1.webp', 'width:100%')}</div></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px"><div class="num"><b>210+</b>гайдов по грамматике</div><div class="num"><b>170+</b>гайдов по лексике<br>с озвучкой</div><div class="num"><b>700+</b>книг, фильмов,<br>аудио, экзаменов</div><div class="num"><b>A0-C1</b>три дорожные карты<br>по порядку</div></div>
<div style="margin-top:auto">${btn('Получить доступ', BUY)}</div>`, 'gr');

// 17. Цена
pg(`<h2 class="c">Одна цена<br>и доступ навсегда</h2>
<div class="box" style="margin-top:16px;padding:20px;border-bottom:4px solid var(--red)"><h2 style="font-size:28px" class="c">Dias English</h2><p class="c" style="margin:2px 0 12px">Весь путь от A0 до C1</p><div style="border-top:1px solid #e6e7ea;padding-top:10px">${li('210+ гайдов по грамматике', '170+ гайдов по лексике с озвучкой', 'Архив: 700+ книг, фильмов и аудио', 'Ситуации для разговора с Gemini', 'Тест, трекер и карты по неделям')}</div>
<p style="margin-top:10px;color:var(--ink);display:flex;align-items:baseline;gap:12px"><span style="font:500 50px/1 Jost">30 €</span> один раз</p></div>
<div style="display:flex;gap:8px;margin:14px 0">${[['A0-A1', 'с нуля'], ['A2-B1', 'с базой'], ['B2-C1', 'уверенно']].map(([a, b]) => `<div class="num" style="flex:1"><b style="font-size:21px">${a}</b>${b}</div>`).join('')}</div>
<p class="c" style="font-size:15.5px">Все три ступени открываются сразу.<br>Хватает бесплатного Notion</p>
<div style="margin-top:auto">${btn('Перейти к оплате', BUY)}<p class="c" style="margin-top:11px;font-size:15px">Один платёж, подписки нет</p></div>`);

// 18. Финал
raw('dk', `<div style="margin-top:10px" class="c"><h2 style="font-size:30px">Начни английский<br>сегодня</h2><p style="font-size:17px;margin:10px 0 16px">Назови пять предметов рядом с собой.<br>К каждому подбери a, an или the.</p></div>
<div class="rows">${[['https://www.instagram.com/dias.english/', '📸', '@dias.english', 'Диас в Инстаграме'], [DEMO, '📱', 'Экраны платформы', 'Посмотри, как всё устроено'], ['https://wa.me/message/IX7YNJVXVIL4I1', '💬', 'Спросить Диаса', 'WhatsApp, если есть вопрос']].map(([h, e, t, d]) => `<a class="row" href="${h}">${E(e, 42)}<div><span class="de">${t}</span><span class="ru">${d}</span></div></a>`).join('')}</div>
<div style="margin-top:16px">${btn('Получить доступ', BUY)}</div>
${pic('cubes', 278, 'left:56px;bottom:20px')}`);
export default { title: 'a, an, the или ничего: артикли без зубрёжки', html: doc('a, an, the или ничего: артикли без зубрёжки. Dias English', css, pages), pages: n };
