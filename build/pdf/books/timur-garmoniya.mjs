import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
const S = 'timur-garmoniya', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo';
const f = n => `url(file://${ROOT}/${S}/assets/fonts/${n}-wght-normal.woff2)`;
const cy = 'unicode-range:U+0301,U+0400-045F,U+0490-0491,U+2116', la = 'unicode-range:U+0000-00FF,U+0131,U+2000-206F,U+20AC', lx = 'unicode-range:U+0100-0130,U+0132-0151,U+0154-024F';
const css = `
@font-face{font-family:Jost;src:${f('jost-cyrillic')};font-weight:100 900;${cy}}@font-face{font-family:Jost;src:${f('jost-latin')};font-weight:100 900;${la}}@font-face{font-family:Jost;src:${f('jost-latin-ext')};font-weight:100 900;${lx}}
@font-face{font-family:Mulish;src:${f('mulish-cyrillic')};font-weight:200 1000;${cy}}@font-face{font-family:Mulish;src:${f('mulish-latin')};font-weight:200 1000;${la}}@font-face{font-family:Mulish;src:${f('mulish-latin-ext')};font-weight:200 1000;${lx}}
:root{--ink:#3B3D41;--mute:#565A61;--card:#fff;--r:8px;--red:#1F8A8A;--bt:#0F7272}
body{font:400 16px/1.5 Mulish;color:#565A61}b{font-weight:700}
.pg{background:repeating-linear-gradient(90deg,transparent 0 77px,#EFEFF2 77px 78px),linear-gradient(#fff,#F6F6F8)}
.gr{background:linear-gradient(#F0EFF2,#E7E6EB)}.dk{background:radial-gradient(120% 60% at 50% 70%,#3a3e47,#23262d 55%,#15171c);color:#e2e3e6}
h1,h2{font-family:Jost;font-weight:500;text-transform:uppercase;letter-spacing:.018em;color:var(--ink)}
h2{font-size:27px;line-height:1.26}.dk h2{color:#fff}.low{text-transform:none}
.pf{color:#6C7179;font-family:Jost;letter-spacing:.06em}.pf b{font-weight:600;color:var(--ink);letter-spacing:.08em}.lg{display:flex;gap:8px;align-items:center}
.tag{align-self:flex-start;padding:5px 13px 7px;font:600 14px/1.3 Jost;letter-spacing:.1em;text-transform:uppercase;color:#fff;border-radius:4px;background:linear-gradient(#2FA0A0,#1A7B7B 80%);border-bottom:3px solid #0E4E4E;margin-bottom:12px}
.tag.d{background:linear-gradient(#F56A6C,#E0373D 80%);border-color:#A31D22}.tag.w{background:linear-gradient(#8d9097,#5d6067 80%);border-color:#3b3d41}
.row{border-bottom:3px solid var(--c,#1F8A8A);box-shadow:0 10px 18px -14px rgba(40,50,70,.4);padding:8px 13px}
.ca{--c:#1F8A8A;--ct:#0F7272}.can{--c:#EF4146;--ct:#C4252B}.no{--c:#c6c8ce;--ct:#5d6067}
.de i{font-style:normal;color:var(--ct,#0F7272)}.t{color:#0F7272}.r{color:#C4252B}
.btn{position:relative;display:flex;align-items:center;justify-content:center;min-height:66px;padding-bottom:5px;border-radius:8px;color:#fff;font:600 17px/1.2 Jost;letter-spacing:.1em;text-transform:uppercase;background:linear-gradient(#8FD3D3 0,#2FA0A0 26%,#1F8A8A 62%,#1A7B7B 92%,#0E4E4E 92.1%)}
.box{background:#fff;border-radius:8px;padding:16px 18px;color:var(--ink);box-shadow:0 14px 24px -18px rgba(40,50,70,.5)}
.tip{display:flex;gap:14px;align-items:center;font-size:15.5px;line-height:1.42;margin-top:12px;padding:12px 16px}
.key{border-radius:8px;padding:14px 4px 15px;text-align:center;color:#fff;font:600 27px/1 Jost;flex:1}
.k1{background:linear-gradient(#2FA0A0,#1F8A8A);border-bottom:6px solid #0E4E4E}.k2{background:linear-gradient(#F56A6C,#E63840);border-bottom:6px solid #A31D22}.k3{background:linear-gradient(#fff,#ececf0);border-bottom:6px solid #b9bcc4;color:var(--ink)}.k4{background:#fff;border:2px dashed #b9bcc4;border-bottom-width:6px;color:var(--mute);font-size:19px;padding-top:18px}
.key small{display:block;font:500 14px/1.2 Mulish;margin-top:8px}
.toc a{display:flex;gap:8px;align-items:center;background:#fff;border-radius:8px;padding:9px 10px;color:var(--ink);font-weight:600;border-bottom:2px solid #dfe1e6}.toc a span{margin-left:auto;color:var(--bt);font:600 16px Jost}
.tl li{display:flex;gap:11px;align-items:center;color:var(--ink);line-height:1.35;padding:6px 0}.tl .i{color:var(--red);font-size:21px}
.num{background:linear-gradient(#fff,#efeff2);border-radius:8px;border-bottom:4px solid #c6c8ce;text-align:center;padding:12px 6px;color:var(--mute);font-size:15px;line-height:1.25}.num b{display:block;font:500 29px/1.15 Jost;color:var(--ink)}
.cp{padding:5px 0;width:36px;text-align:center;border-radius:6px;border:1.5px solid;font:600 15px/1.25 Jost}
.sm{background:#fff;border-radius:8px;padding:9px 13px;border-bottom:3px solid var(--red);color:var(--ink);line-height:1.3}.sm b{font:600 21px/1.25 Jost;letter-spacing:.01em}.sm .ru{font-size:15px}
.tb{background:#fff;border-radius:8px;overflow:hidden}.tb th{background:#3B3D41;color:#fff;font:600 16px Jost;letter-spacing:.05em}.tb td{border-top:1px solid #e6e7ea;font-size:17.5px;font-weight:700;padding:7px 8px;line-height:1.22}.tb td:first-child{font-weight:500;font-size:14.5px;color:var(--mute)}
.lt{display:inline-grid;place-items:center;width:34px;height:36px;border-radius:7px;font:600 21px/1 Jost;color:#fff;padding-bottom:3px}.lt.k1,.lt.k2{border-bottom-width:4px}
`;
let n = 0; const pages = [], raw = (cls, inner, id = '') => { n++; pages.push(`<section class="pg ${cls}" ${id && `id="${id}"`}>${inner}</section>`); };
const pg = (inner, cls = '', id = '') => raw(cls, inner + `<div class="pf"><a class="lg" href="${URL}">${LOGO(24)}<b>ALTERNA</b></a><span>${n + 1}</span></div>`, id);
const LOGO = w => `<img src="file://${ROOT}/${S}/assets/favicon.svg" style="width:${w}px" alt="">`;
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
const li = (...x) => `<ul class="tl">${x.map(t => `<li>${I('check', 'bold')}${t}</li>`).join('')}</ul>`;
const pic = (p, w, css) => `<div class="abs" style="width:${w}px;${css}">${A('assets/props/' + p + '.webp', 'width:100%')}</div>`;
const head = (tag, cls, h, p) => `<span class="tag ${cls}">${tag}</span><h2>${h}</h2><p style="margin:7px 0 12px">${p}</p>`;
const row = (cls, en, ru, e, size = 46) => `<div class="row ${cls}"><div><span class="de">${en}</span><span class="ru">${ru}</span></div>${E(e, size)}</div>`;
const rule = (cls, t, en, ru, e) => `<div class="row ${cls}" style="padding:7px 13px">${E(e, 46)}<div><span class="ru" style="font-size:14.5px;line-height:1.25">${t}</span><span class="de">${en}</span><span class="ru">${ru}</span></div></div>`;
const tip = (e, t) => `<div class="box tip">${E(e, 46)}<span>${t}</span></div>`;

const card = (cls, tr, ru, e) => `<div class="wc ${cls}" style="border-bottom:3px solid var(--c);padding:8px 10px">${E(e, 42)}<div style="min-width:0"><span class="de" style="font-size:16.5px;line-height:1.25">${tr}</span><span class="ru">${ru}</span></div></div>`;
const T = 'ca', R = 'can';

// 1. Обложка
raw('gr', `<a class="lg" href="${URL}" style="justify-content:center">${LOGO(40)}<b style="font:600 20px Jost;letter-spacing:.09em;color:var(--ink)">ALTERNA</b></a>
<h1 class="c" style="font-size:41px;line-height:1.16;margin-top:32px">Гармония<br>гласных</h1>
<p class="c" style="font-size:19px;margin:12px auto 0;max-width:310px;line-height:1.4;color:var(--ink)">Какой суффикс выбрать: <b>две схемы</b>, примеры и тренировка</p>
${pic('ea', 330, 'left:34px;top:302px')}
${pic('four', 356, 'left:20px;top:516px')}
<div style="margin-top:auto" class="box c">Смотришь на <b>последнюю гласную</b> слова и сразу знаешь, что идёт дальше</div>`);

// 2. Зачем и содержание
pg(`${head('Зачем это', '', 'Суффикс подстраивается', 'В турецком к слову прикрепляют суффиксы. Гласная внутри них меняется, чтобы слово легко произносилось.')}
<div style="display:flex;gap:9px"><div class="key k1">ev<b style="font-weight:600">ler</b><small>дома</small></div><div class="key k2">okul<b style="font-weight:600">lar</b><small>школы</small></div></div>
<div class="box tip" style="margin:12px 0">${E('💡', 46)}<span>Смысл у <b>-ler</b> и <b>-lar</b> один: "много". Выбор решает последняя гласная: <b>e</b> или <b>u</b>.</span></div>
<div class="toc fill" style="gap:8px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));font-size:14px;line-height:1.2">${[['🔤', 'Восемь гласных', 'p3'], ['2️⃣', 'Схема e или a', 'p4'], ['🔇', 'Когда d стала t', 'p6'], ['4️⃣', 'Схема i, ı, u, ü', 'p9'], ['🔗', 'Буквы y, n, s', 'p11'], ['❓', 'Вопрос с mi', 'p12'], ['⚠️', 'Исключения', 'p14'], ['🎯', 'Тренировка', 'p15']].map(([e, t, h]) => `<a href="#${h}">${E(e, 28)}${t}<span>${h.slice(1)}</span></a>`).join('')}</div>`);

// 3. Гласные
const vow = (k, t, d, rows) => `<div class="box" style="padding:12px 14px;border-bottom:4px solid ${k === 'k1' ? '#1F8A8A' : '#EF4146'}"><b style="font:600 18px Jost">${t}</b><span class="ru">${d}</span><div style="display:grid;grid-template-columns:1fr 1fr;gap:9px 12px;margin-top:10px">${rows.map(([l, r]) => `<div style="display:flex;gap:10px;align-items:center;font-size:15px;line-height:1.25"><span class="lt ${k}">${l}</span><span>${r}</span></div>`).join('')}</div></div>`;
pg(`${head('Основа', '', 'Две команды гласных', 'Их всего восемь, по четыре в каждой команде.')}
<div class="fill">${vow('k1', 'Передние', 'Язык впереди, звук мягкий', [['e', 'как э'], ['i', 'как и'], ['ö', 'как ё в слове мёд'], ['ü', 'как ю в слове люк']])}
${vow('k2', 'Задние', 'Язык сзади, звук твёрдый', [['a', 'как а'], ['ı', 'как ы, без точки'], ['o', 'как о'], ['u', 'как у']])}
<div class="box" style="padding:12px 14px"><b style="font:600 18px Jost">Ищем последнюю гласную</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;margin-top:6px;font-size:18px;font-weight:600"><span>kit<span class="r">a</span>p</span><span>telef<span class="r">o</span>n</span><span>ot<span class="t">e</span>l</span><span>otob<span class="t">ü</span>s</span></div></div></div>
${tip('👀', 'i с точкой и ı без точки это разные буквы. Большие пишутся так: <b>İ</b> и <b>I</b>.')}`, '', 'p3');

// 4. Схема 1
const sch = (k, l, to, ex) => `<div class="box" style="padding:14px 16px;display:grid;grid-template-columns:1fr auto 62px;gap:12px;align-items:center;border-bottom:4px solid ${k === 'k1' ? '#1F8A8A' : '#EF4146'}"><div><div style="display:flex;gap:6px;flex-wrap:wrap">${l.map(x => `<span class="lt ${k}">${x}</span>`).join('')}</div></div><span style="color:#8c9097;font-size:24px">${I('arrow-right', 'bold')}</span><span class="key ${k}" style="padding:14px 0 12px;font-size:32px">${to}</span><span style="grid-column:1/-1;font-size:17px;font-weight:600;line-height:1.35">${ex}</span></div>`;
pg(`${head('Схема 1', '', 'Две гласные: <span class="low">e</span> или <span class="low">a</span>', 'После передней ставь e, после задней ставь a. Больше вариантов нет.')}
<div class="fill">${sch('k1', ['e', 'i', 'ö', 'ü'], 'e', 'ev, evl<span class="t">e</span>r &nbsp; göz, gözl<span class="t">e</span>r')}
${sch('k2', ['a', 'ı', 'o', 'u'], 'a', 'kız, kızl<span class="r">a</span>r &nbsp; okul, okull<span class="r">a</span>r')}
<div class="box" style="padding:12px 16px"><b style="font:600 18px Jost">Кто живёт по этой схеме</b><div style="display:grid;grid-template-columns:auto 1fr;gap:5px 16px;margin-top:7px;font-size:16px;line-height:1.35"><b>-ler / -lar</b><span>много</span><b>-de / -da</b><span>где</span><b>-den / -dan</b><span>откуда</span><b>-e / -a</b><span>куда</span></div></div></div>
${tip('🧲', 'Запомни пару: <b>ev-ler</b> и <b>at-lar</b>, дома и лошади. Забыл правило, вспомни их.')}`, '', 'p4');

// 5. Множественное число
pg(`${head('Схема 1', '', '<span class="low">-ler</span> и <span class="low">-lar</span>: когда много', 'Слева дом передних гласных, справа дом задних.')}
<div class="wg">${[[T, 'evl<i>e</i>r', 'дома', '🏠'], [R, 'kitapl<i>a</i>r', 'книги', '📚'], [T, 'kedil<i>e</i>r', 'кошки', '🐈'], [R, 'kızl<i>a</i>r', 'девочки', '👧'], [T, 'gözl<i>e</i>r', 'глаза', '👀'], [R, 'yoll<i>a</i>r', 'дороги', '🛣️'], [T, 'günl<i>e</i>r', 'дни', '📅'], [R, 'okull<i>a</i>r', 'школы', '🏫'], [T, 'çiçekl<i>e</i>r', 'цветы', '🌸'], [R, 'çocukl<i>a</i>r', 'дети', '👶']].map(x => card(...x)).join('')}</div>
${tip('🔢', 'После числа суффикс не нужен: <b>iki kedi</b>, две кошки.')}`);

// 6. d и t
pg(`${head('Соседи', 'd', 'Когда <span class="low">d</span> превращается в <span class="low">t</span>', 'После глухой согласной звонкой d неудобно. Она становится t.')}
<div class="box c" style="padding:14px 12px"><b style="font:600 18px Jost">Глухие согласные</b><div style="display:flex;gap:5px;justify-content:center;margin:10px 0 12px">${['f', 's', 't', 'k', 'ç', 'ş', 'h', 'p'].map(x => `<span class="lt k2">${x}</span>`).join('')}</div><b style="font:600 23px Jost">F<span style="font-weight:400">ı</span>st<span style="font-weight:400">ı</span>kç<span style="font-weight:400">ı</span> Ş<span style="font-weight:400">a</span>h<span style="font-weight:400">a</span>p</b><span class="ru">[фыстыкчы шахап] фисташковый Шахап.<br>Все восемь букв в двух словах</span></div>
<div class="rows" style="margin-top:12px;flex:1;justify-content:space-between">${[[R, 'sokak<i>ta</i>', 'на улице: k глухая, значит t', '🏙️'], [R, 'kitap<i>ta</i>', 'в книге: p глухая', '📖'], [T, 'iş<i>te</i>', 'на работе: ş глухая', '💼'], [T, 'ev<i>de</i>', 'дома: v звонкая, d на месте', '🏠'], [R, 'okul<i>da</i>', 'в школе: l звонкая, d на месте', '🏫']].map(([c, a, b, e]) => row(c, a, b, e, 42)).join('')}</div>`, '', 'p6');

// 7. Где и откуда
pg(`${head('Схема 1', '', 'Где и откуда', '-de, -da, -te, -ta отвечают на вопрос "где?". Добавь n, и получится "откуда?".')}
<table class="tb"><tr><th>слово</th><th>где?</th><th>откуда?</th></tr>${[['ev<br>дом', 'ev<span class="t">de</span>', 'ev<span class="t">den</span>'], ['iş<br>работа', 'iş<span class="t">te</span>', 'iş<span class="t">ten</span>'], ['deniz<br>море', 'deniz<span class="t">de</span>', 'deniz<span class="t">den</span>'], ['okul<br>школа', 'okul<span class="r">da</span>', 'okul<span class="r">dan</span>'], ['sokak<br>улица', 'sokak<span class="r">ta</span>', 'sokak<span class="r">tan</span>'], ['oda<br>комната', 'oda<span class="r">da</span>', 'oda<span class="r">dan</span>']].map(r => `<tr>${r.map((x, i) => `<td>${i ? x : x.replace(/^([^<]+)<br>(.*)$/, '<b style="font-size:17px;color:var(--ink)">$1</b><br>$2')}</td>`).join('')}</tr>`).join('')}</table>
<div class="fill" style="margin-top:12px">${row(R, "İstanbul'<i>da</i> yaşıyorum.", 'Я живу в Стамбуле', '🌉', 42)}${row(T, "İzmir'<i>den</i> geliyorum.", 'Я еду из Измира', '🚌', 42)}</div>
${tip('✏️', 'В именах городов и людей перед суффиксом ставят апостроф.')}`, '', 'p7');

// 8. Реклама 1
pg(`<h2 class="c">Суффиксы проще<br>учить по порядку</h2><p class="c" style="margin:10px 0 0">В Alterna грамматика разложена по темам: алфавит, падежи, суффиксы, времена. Всё на русском и с примерами.</p>
<div style="flex:1;position:relative"><div class="abs" style="left:50%;top:22px;width:330px;height:330px;border-radius:50%;translate:-50%;background:linear-gradient(#8FD3D3,#1F8A8A)"></div><div class="abs" style="left:50%;top:10px;translate:-50%;width:206px">${A('assets/mockups/phone-start.webp', 'width:100%')}</div>${pic('cubes', 220, 'left:-42px;bottom:56px')}${pic('cay', 150, 'right:-24px;bottom:54px')}</div>
<div>${btn('Посмотреть экраны', DEMO)}</div>`, 'gr');

// 9. Схема 2
const four = (k, l, to, w, r) => `<div class="box" style="padding:11px 14px;display:grid;grid-template-columns:78px 24px 58px 1fr;gap:12px;align-items:center;border-bottom:4px solid ${k === 'k1' ? '#1F8A8A' : '#EF4146'}"><div style="display:flex;gap:6px">${l.map(x => `<span class="lt ${k}">${x}</span>`).join('')}</div><span style="color:#8c9097;font-size:22px">${I('arrow-right', 'bold')}</span><span class="key ${k}" style="padding:11px 0 10px;font-size:29px">${to}</span><span style="line-height:1.25"><b style="font:600 20px Jost">${w}</b><span class="ru">${r}</span></span></div>`;
pg(`${head('Схема 2', 'd', 'Четыре гласные', 'Суффикс почти повторяет последнюю гласную слова.')}
<div class="fill">${four('k1', ['e', 'i'], 'i', 'ev<span class="t">i</span>m', 'мой дом')}${four('k2', ['a', 'ı'], 'ı', 'kız<span class="r">ı</span>m', 'моя дочь')}${four('k2', ['o', 'u'], 'u', 'okul<span class="r">u</span>m', 'моя школа')}${four('k1', ['ö', 'ü'], 'ü', 'göz<span class="t">ü</span>m', 'мой глаз')}
<div class="box" style="padding:12px 16px"><b style="font:600 18px Jost">Кто живёт по этой схеме</b><div style="display:grid;grid-template-columns:auto 1fr;gap:5px 14px;margin-top:7px;font-size:15.5px;line-height:1.35"><b>-im, -ım, -um, -üm</b><span>мой</span><b>-in, -ın, -un, -ün</b><span>твой</span><b>-li, -lı, -lu, -lü</b><span>с чем-то</span><b>mi, mı, mu, mü</b><span>вопрос</span></div></div></div>
${tip('👄', 'Губы круглые на o, u, ö, ü? Они останутся круглыми и в суффиксе: <b>u</b> или <b>ü</b>.')}`, '', 'p9');

// 10. Мой
pg(`${head('Схема 2', 'd', 'Мой, моя, моё', 'Рода в турецком нет, поэтому хватает одного суффикса в четырёх видах.')}
<div class="wg">${[[T, 'diş<i>im</i>', 'мой зуб', '🦷'], [T, 'el<i>im</i>', 'моя рука', '✋'], [R, 'baş<i>ım</i>', 'моя голова', '🙂'], [R, 'arkadaş<i>ım</i>', 'мой друг', '🤝'], [R, 'telefon<i>um</i>', 'мой телефон', '📱'], [R, 'okul<i>um</i>', 'моя школа', '🏫'], [T, 'göz<i>üm</i>', 'мой глаз', '👁️'], [T, 'gül<i>üm</i>', 'моя роза', '🌹']].map(x => card(...x)).join('')}</div>
<div class="box" style="margin-top:12px;padding:12px 16px"><b style="font:600 18px Jost">Слово кончается на гласную? Хватит одной m</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;margin-top:6px;font-size:15px"><span><b>anne<span class="t">m</span></b> моя мама</span><span><b>baba<span class="r">m</span></b> мой папа</span><span><b>kedi<span class="t">m</span></b> моя кошка</span><span><b>araba<span class="r">m</span></b> моя машина</span></div></div>`);

// 11. y n s
const br = (l, w, ru, c, t) => `<div class="sm"><div style="display:flex;gap:13px;align-items:center"><span class="lt k3" style="width:44px;height:48px;font-size:27px;color:var(--ink);border-bottom-width:5px">${l}</span><div style="flex:1"><b>${w}</b><span class="ru">${ru}</span></div></div><span class="ru" style="margin-top:6px;color:var(--ink)">${t}</span></div>`;
pg(`${head('Мостик', '', 'Две гласные рядом не стоят', 'Слово кончается на гласную, и суффикс с неё начинается? Между ними встаёт буква-мостик.')}
<div class="fill">${br('y', 'araba<span class="r">ya</span>', 'к машине, в машину', '', '<b style="font:700 15.5px Mulish">куда и кого:</b> kedi<b style="font:700 15.5px Mulish" class="t">yi</b> gördüm, я увидел кошку')}
${br('s', 'araba<span class="r">sı</span>', 'его или её машина', '', '<b style="font:700 15.5px Mulish">чей он:</b> anne<b style="font:700 15.5px Mulish" class="t">si</b>, его мама')}
${br('n', 'araba<span class="r">nın</span> rengi', 'цвет машины', '', '<b style="font:700 15.5px Mulish">кого, чего:</b> kedi<b style="font:700 15.5px Mulish" class="t">nin</b> adı, имя кошки')}
${br('n', 'evi<span class="t">nde</span>', 'в его доме', '', 'После "его, её, их" перед падежом тоже ставь n')}</div>
${tip('🌉', 'Гласная после мостика идёт по схеме: araba<b>ya</b>, но kedi<b>ye</b>.')}`, '', 'p11');

// 12. mi
pg(`${head('Вопрос', 'd', 'Частица <span class="low">mi</span>', 'Делает из фразы вопрос. Пишется отдельно, но гласную берёт у слова перед собой.')}
<div class="wg">${[[T, 'Güzel <i>mi</i>?', 'Красиво?', '😍'], [T, 'İyi <i>mi</i>sin?', 'Ты в порядке?', '🙋'], [R, 'Hazır <i>mı</i>?', 'Готово?', '✅'], [R, 'Çay var <i>mı</i>?', 'Чай есть?', '🍵'], [R, 'Doğru <i>mu</i>?', 'Верно?', '🎯'], [R, 'Geliyor <i>mu</i>?', 'Он идёт?', '🚶'], [T, 'Bugün <i>mü</i>?', 'Сегодня?', '📆'], [T, 'Üzgün <i>mü</i>?', 'Он грустный?', '😢']].map(x => card(...x)).join('')}</div>
${tip('🗣️', 'Есть слово-вопрос? Частица не нужна: <b>Nerede?</b> где, <b>Ne zaman?</b> когда.')}`, '', 'p12');

// 13. Цепочка
const ch = (e, rows) => `<div class="box" style="padding:12px 16px;display:grid;grid-template-columns:56px 1fr;gap:14px;align-items:center;border-bottom:4px solid var(--red)">${E(e, 54)}<div style="display:grid;grid-template-columns:auto 1fr;gap:3px 12px;align-items:baseline;font-size:15px;line-height:1.35">${rows.map(([a, b]) => `<b style="font:600 18px/1.35 Jost">${a}</b><span style="color:var(--mute)">${b}</span>`).join('')}</div></div>`;
pg(`${head('Поезд', '', 'Суффиксы едут друг за другом', 'Каждый новый вагон смотрит на гласную прямо перед собой.')}
<div class="fill">${ch('🏠', [['ev', 'дом'], ['ev<span class="t">ler</span>', 'дома'], ['evler<span class="t">im</span>', 'мои дома'], ['evlerim<span class="t">de</span>', 'в моих домах']])}
${ch('📚', [['kitap', 'книга'], ['kitap<span class="r">lar</span>', 'книги'], ['kitaplar<span class="r">ım</span>', 'мои книги'], ['kitaplarım<span class="r">da</span>', 'в моих книгах']])}
${ch('🚗', [['yol', 'дорога'], ['yol<span class="r">lar</span>', 'дороги'], ['yollar<span class="r">ı</span>', 'дороги (кого? что?)'], ['yollar<span class="r">da</span>', 'на дорогах']])}</div>
${tip('🔍', 'yol с суффиксом "мой" даёт <b>yolum</b>, но yollar даёт <b>yollarım</b>: последней стала a.')}`);

// 14. Исключения
pg(`${head('Осторожно', 'd', 'Гости из других языков', 'В слове задняя гласная, а суффикс передний. Их немного, учи парами.')}
<div class="wg">${[['saatl<i>e</i>r', 'часы', '⏰'], ['goll<i>e</i>r', 'голы', '⚽'], ['roll<i>e</i>r', 'роли', '🎭'], ['alkoll<i>ü</i>', 'с алкоголем', '🍷'], ['kontroll<i>e</i>r', 'проверки', '🛂'], ['harfl<i>e</i>r', 'буквы', '🔤'], ['kalpl<i>e</i>r', 'сердца', '❤️'], ['festivall<i>e</i>r', 'фестивали', '🎪'], ['seyahatl<i>e</i>r', 'поездки', '🧳'], ['dikkatl<i>i</i>', 'внимательный', '🧐']].map(([a, b, c]) => card(T, a, b, c)).join('')}</div>
<div class="box" style="margin-top:12px;padding:12px 16px;font-size:15.5px;line-height:1.42"><b style="font:600 17px Jost">Эти суффиксы не меняются никогда</b><br><b>-yor</b>: geli<b>yor</b>, oku<b>yor</b> &nbsp; <b>-ken</b>: uyur<b>ken</b><br><b>-leyin</b>: sabah<b>leyin</b>, утром</div>`, '', 'p14');

// 15-16. Тренировка
const LR = ['ler', 'lar'], DE = ['de', 'da', 'te', 'ta'], DN = ['den', 'dan', 'ten', 'tan'], IM = ['im', 'ım', 'um', 'üm'], MI = ['mi', 'mı', 'mu', 'mü'];
const Q = [['kedi', 'кошки', '🐱', LR, 'ler', 'после i идёт e'], ['çocuk', 'дети', '🧒', LR, 'lar', 'после u идёт a'], ['köy', 'в деревне', '🏡', DE, 'de', 'ö и звонкая y'], ['park', 'в парке', '🌳', DE, 'ta', 'a и глухая k'], ['otobüs', 'из автобуса', '🚌', DN, 'ten', 'ü и глухая s'], ["İzmir'", 'из Измира', '🕰️', DN, 'den', 'i и звонкая r'], ['söz', 'моё слово', '💬', IM, 'üm', 'после ö идёт ü'], ['baş', 'моя голова', '🙂', IM, 'ım', 'после a идёт ı'], ['Kahve var ', 'Кофе есть?', '☕', MI, 'mı', 'после a идёт ı'], ['saat', 'часы', '⌚', LR, 'ler', 'слово-гость']];
const cp = x => `<span class="cp" style="width:auto;min-width:30px;padding:4px 5px 5px;color:${/[eiöü]/.test(x) ? '#0F7272' : '#C4252B'};border-color:${/[eiöü]/.test(x) ? '#1F8A8A' : '#EF4146'}">${x}</span>`;
const gap = '<span style="display:inline-block;width:24px;border-bottom:2px solid #8c9097"></span>';
pg(`${head('Тренировка', '', 'Подбери суффикс', 'Найди последнюю гласную, потом посмотри на согласную.')}<div class="fill" style="gap:7px">${Q.map(x => `<div class="row" style="border-bottom-width:2px;--c:#c6c8ce;padding:5px 9px;gap:9px">${E(x[2], 36)}<div style="line-height:1.2"><span class="de" style="font-size:16.5px;line-height:1.2">${x[0]}${gap}${x[3] === MI ? '?' : ''}</span><span class="ru" style="font-size:14.5px">${x[1]}</span></div><span style="display:flex;gap:4px">${x[3].map(cp).join('')}</span></div>`).join('')}</div>`, '', 'p15');
pg(`${head('Ответы', 'd', 'Проверь себя', 'Не сошлось? Вернись к схемам на страницах 4 и 9 и пройди слово ещё раз.')}<div class="fill" style="gap:7px">${Q.map(x => `<div class="row ${/[eiöü]/.test(x[4]) ? T : R}" style="padding:7px 11px;gap:10px">${E(x[2], 36)}<div style="line-height:1.2"><span class="de">${x[0]}<i>${x[4]}</i>${x[3] === MI ? '?' : ''}</span></div><span style="font-size:14.5px;font-weight:600;color:var(--ct)">${x[5]}</span></div>`).join('')}</div>`);

// 17. Реклама 2
pg(`<h2 class="c">Гармония: одна тема.<br>Гайдов внутри 128</h2><p class="c" style="margin:10px 0 0">Две дорожные карты ведут от алфавита до C1. Рядом лексика с чтением кириллицей и ситуации из жизни в Турции.</p>
<div style="position:relative;height:240px;margin:8px -20px 0"><div class="abs" style="left:8px;top:10px;width:374px">${A('assets/mockups/mac-words.webp', 'width:100%')}</div></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px"><div class="num"><b>128</b>гайдов по грамматике</div><div class="num"><b>131</b>блок лексики<br>по темам</div><div class="num"><b>109</b>интерактивных<br>тренажёров</div><div class="num"><b>1716</b>фильмов, книг<br>и подкастов</div></div>
<div style="margin-top:auto">${btn('Получить доступ', BUY)}</div>`, 'gr');

// 18. Цена
pg(`<h2 class="c">Одна цена<br>и доступ навсегда</h2>
<div class="box" style="margin-top:16px;padding:18px 20px;border-bottom:4px solid var(--red)"><h2 style="font-size:28px" class="c">Alterna</h2><p class="c" style="margin:2px 0 10px">Весь путь от A0 до C1</p><div style="border-top:1px solid #e6e7ea;padding-top:8px">${li('128 гайдов по грамматике', '131 блок лексики по темам', '109 интерактивных тренажёров', '32 блока к экзаменам A1-C1', '36 гайдов для работы', '1716 фильмов, книг и подкастов')}</div>
<p style="margin-top:8px;color:var(--ink);display:flex;align-items:baseline;gap:12px"><span style="font:500 50px/1 Jost">30 €</span> один раз</p></div>
<div style="display:flex;gap:10px;margin:14px 0">${[['A0-A2', 'алфавит и база'], ['B1-C1', 'свободная речь']].map(([a, b]) => `<div class="num" style="flex:1"><b style="font-size:23px">${a}</b>${b}</div>`).join('')}</div>
<p class="c" style="font-size:15.5px">Обе части открываются сразу, в Notion</p>
<div style="margin-top:auto">${btn('Перейти к оплате', BUY)}<p class="c" style="margin-top:11px;font-size:15px">Один платёж, подписки нет</p></div>`);

// 19. Финал
raw('dk', `<div style="margin-top:10px" class="c"><h2 style="font-size:30px">Начни турецкий<br>сегодня</h2><p style="font-size:17px;margin:10px 0 16px">Возьми пять слов, которые уже знаешь.<br>Добавь к каждому -ler или -lar.</p></div>
<div class="rows">${[['https://t.me/timur_turkish', '📣', '@timur_turkish', 'Канал Тимура в Telegram'], [DEMO, '📱', 'Экраны платформы', 'Посмотри, как всё устроено'], ['https://wa.me/message/RCHLEOGGLZ5OC1', '💬', 'Спросить Тимура', 'WhatsApp, если есть вопрос']].map(([h, e, t, d]) => `<a class="row" href="${h}">${E(e, 42)}<div><span class="de">${t}</span><span class="ru">${d}</span></div></a>`).join('')}</div>
<div style="margin-top:16px">${btn('Получить доступ', BUY)}</div>
${pic('books', 340, 'left:-30px;bottom:10px')}${pic('keys', 230, 'right:-38px;bottom:22px')}`);
export default { title: 'Гармония гласных: какой суффикс выбрать', html: doc('Гармония гласных: какой суффикс выбрать. Alterna', css, pages), pages: n };
