import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
const S = 'timur-vremena', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo';
const f = n => `url(file://${ROOT}/${S}/assets/fonts/${n}.woff2)`;
const cy = 'unicode-range:U+0301,U+0400-045F,U+2116', la = 'unicode-range:U+0000-00FF,U+0131,U+2000-206F,U+20AC', xt = 'unicode-range:U+011E-011F,U+0130,U+015E-015F,U+20BA';
// восьмиконечная звезда, как на сельджукской плитке
const star = (x, y, r) => 'M' + Array.from({ length: 16 }, (_, k) => { const a = Math.PI * k / 8, q = k % 2 ? r * .765 : r; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'z';
const tile = (a, b) => { let o = ''; for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) o += `<path d="${star(x * 130, y * 130, 61)}" fill="${a}"/><path d="${star(x * 130, y * 130, 38)}" fill="none" stroke="${b}"/><path d="${star(x * 130 + 65, y * 130 + 65, 27)}" fill="none" stroke="${b}"/>`; return `<svg class="bg" viewBox="0 0 390 844" width="390" height="844">${o}</svg>`; };
const DK = tile('rgba(216,255,251,.022)', 'rgba(216,255,251,.05)'), LT = tile('rgba(11,59,59,.016)', 'rgba(11,59,59,.04)');
const BT = 'linear-gradient(102deg,#cb262d,#d42d34 30%,#e4434a 55%,#d42d34 76%,#cb262d)';
const css = `
${[['RS', 'raleway'], ['IS', 'inter']].map(([n, k]) => [['cyr', cy], ['lat', la], ['ext', xt]].map(([p, u]) => `@font-face{font-family:${n};src:${f(k + '-' + p)};font-weight:300 700;${u}}`).join('')).join('')}
:root{--ink:#0d2626;--mute:#4c6262;--card:#fff;--r:18px;--gt:#c8242a;--dash:#c3d3d2}
body{font:400 16px/1.48 IS;color:#384c4c}
.pg{background:#f2f7f6}.dk{background:radial-gradient(110% 60% at 50% 30%,#164141,#081c1c 75%);color:#c3d3d2;--ink:#fff;--mute:#b3c6c5;--card:#0f3030;--gt:#ff9497;--dash:#33595a}
h1,h2{font-family:RS;font-weight:300;text-transform:uppercase;color:var(--ink);letter-spacing:.01em;font-feature-settings:"lnum"}h1 b,h2 b{font-weight:700}h2{font-size:28px;line-height:1.18;text-align:center;text-wrap:balance}h2+p{text-align:center;margin:8px 0 14px;text-wrap:balance}
.pf{color:var(--mute)}.lg{display:flex;align-items:center;gap:8px;font-weight:700;letter-spacing:.03em;color:var(--ink)}.lg img{width:22px}
.row,.card{position:relative;background:var(--card);border-radius:18px}.row{padding:11px 16px}.card{padding:14px 18px}
.row::after,.card::after{content:"";position:absolute;inset:4px;border:1px dashed var(--dash);border-radius:14px;pointer-events:none}
.coin{width:46px;height:46px;border-radius:50%;background:linear-gradient(140deg,#1f8a8a,#0d3a3a);color:#fff;display:grid;place-items:center;font-size:23px;flex:none;border:2px solid #cfe3e2;font-feature-settings:"lnum"}.red{background:${BT};border-color:#ffc4c5}
.num{width:38px;height:38px;font:700 17px RS;font-feature-settings:"lnum"}
.chip{display:table;margin:0 auto 10px;border:1.5px dashed #6f9291;border-radius:99px;padding:6px 18px;font-weight:600;font-size:14.5px;color:var(--ink)}
.de i,.g,.tb i{font-style:normal;color:var(--gt)}
.de,.ru,.sm,.tl span{text-wrap:pretty}
.btn{display:flex;align-items:center;justify-content:center;min-height:64px;border-radius:99px;border-bottom:5px solid #861a20;background:${BT};color:#fff;font-weight:700;font-size:15.5px;letter-spacing:.12em;text-transform:uppercase}
.tb{background:var(--card);border-radius:18px;overflow:hidden;color:var(--ink)}.tb th{background:#0f3a3a;color:#d9f1ef;font-size:14.5px;padding:8px 6px}.tb td{border-top:1px dashed var(--dash);font-size:16.5px;font-weight:600;padding:5px 6px;line-height:1.22}.tb td:first-child,.tb th:first-child{padding-left:16px}.dk .tb th{background:#1b5555}.tb .r{font-weight:400;font-size:14.5px;color:var(--mute)}.tb u{text-decoration:none;font-weight:400;font-size:14px;color:var(--mute);display:block}
.one td{padding:6.5px 6px}
.tl li{display:flex;gap:11px;align-items:center;color:var(--ink);padding:6px 0;line-height:1.35}.tl .i{color:var(--gt);font-size:20px}
.time{display:flex;align-items:center;height:30px;margin:2px 0 10px;position:relative}.time::before{content:"";position:absolute;left:8px;right:8px;top:14px;height:2px;background:#86a3a2}.time s{flex:1;display:grid;place-items:center;text-decoration:none;position:relative}.time s::before{content:"";width:10px;height:10px;border-radius:50%;background:#86a3a2}.time s.on::before{width:24px;height:24px;background:${BT};border:2px solid #ffc4c5;z-index:1}
.time.all::after{content:"";position:absolute;left:30px;right:30px;top:11px;height:8px;border-radius:9px;background:#e4545a}
.plate{position:relative;border:1px solid #3f6a6a;border-radius:14px;padding:12px 10px;text-align:center;background:linear-gradient(150deg,#164141,#0a2222)}.plate b{display:block;font:300 34px/1.05 RS;font-feature-settings:"lnum";color:#fff}.plate::before,.plate::after{content:"";position:absolute;top:7px;width:7px;height:7px;border-radius:50%;background:#8fb0af}.plate::before{left:7px}.plate::after{right:7px}
.sm{font-size:15.5px;line-height:1.42;padding:12px 18px}
.lk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.lk a{border-radius:13px;background:var(--card);border:1px dashed var(--dash);min-height:44px;display:grid;place-items:center;font-weight:600;font-size:14.5px;color:var(--ink)}
`;
let n = 0; const pages = [], raw = (cls, inner, id = '') => { n++; pages.push(`<section class="pg ${cls}" ${id && `id="${id}"`}>${cls ? DK : LT}${inner}</section>`); };
// суффиксы не отрываем от дефиса
const T = t => `<span lang="tr">${t.replace(/-[a-zçğıöşü]+/g, m => `<span class="nb">${m}</span>`)}</span>`;
const logo = (w = 22, s = 14) => `<a class="lg" href="${URL}" style="font-size:${s}px">${A('assets/brand/favicon.svg', `width:${w}px`)}ALTERNA</a>`;
const pg = (inner, cls = '', id = '') => raw(cls, inner + `<div class="pf">${logo()}<span>${n + 1}</span></div>`, id);
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
const li = (...x) => `<ul class="tl">${x.map(t => `<li>${I('check', 'bold')}<span>${t}</span></li>`).join('')}</ul>`;
const hl = t => t.replace(/\[(.+?)\]/g, '<i>$1</i>');
const ex = (e, d, r) => `<div class="row">${E(e, 44)}<div><span class="de" lang="tr">${hl(d)}</span><span class="ru">${r}</span></div></div>`;
const line = k => `<div class="time ${k == 'all' ? 'all' : ''}">${[0, 1, 2, 3, 4].map(i => `<s class="${i == k ? 'on' : ''}"></s>`).join('')}</div>`;
// чтение кириллицей
export const read = w => w.replace(/ğ/g, '').replace(/ya/g, 'я').replace(/ye/g, 'е').replace(/yo/g, 'йо').replace(/yu/g, 'ю').replace(/yi/g, 'йи').replace(/yı/g, 'йы').replace(/l(?=[dmt])/g, 'ль').replace(/c/g, 'дж').replace(/./g, c => ({ a: 'а', b: 'б', d: 'д', e: 'е', g: 'г', i: 'и', ı: 'ы', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', r: 'р', s: 'с', ş: 'ш', t: 'т', u: 'у', ü: 'ю', ö: 'ё', v: 'в', z: 'з', ç: 'ч', y: 'й', h: 'х' })[c] ?? c);
const WHO = [['ben', 'я'], ['sen', 'ты'], ['o', 'он, она'], ['biz', 'мы'], ['siz', 'вы'], ['onlar', 'они']];
// две колонки глаголов, под каждой формой чтение
const conj = (h, cols, rd = 1) => `<table class="tb ${rd ? '' : 'one'}"><tr><th></th>${h.map(x => `<th lang="tr">${x}</th>`).join('')}</tr>${WHO.map(([p, r], i) => `<tr><td class="r" style="width:92px"><b lang="tr" style="color:var(--ink)">${p}</b> ${r}</td>${cols.map(c => `<td lang="tr">${hl(c[i])}${rd ? `<u lang="ru">${read(c[i].replace(/[[\]]/g, ''))}</u>` : ''}</td>`).join('')}</tr>`).join('')}</table>`;
const rule = t => `<div class="card c" style="padding:11px;margin-bottom:10px"><span style="font:700 20px/1.3 RS;color:var(--ink)">${t}</span></div>`;

raw('dk', `${logo(40, 18)}<h1 style="font-size:43px;line-height:1.08;margin-top:36px">Пять<br>турецких времён <b>на&nbsp;одной<br>линии</b></h1><p style="font-size:18px;margin-top:14px;max-width:320px">Что было, что есть и что будет. Таблицы, чтение кириллицей, 24&nbsp;глагола</p>
<svg class="abs" style="left:0;top:418px" width="390" height="400" viewBox="0 0 390 400" fill="none"><defs><linearGradient id="gd"><stop stop-color="#e4434a"/><stop offset=".55" stop-color="#ffb3b5"/><stop offset="1" stop-color="#e4434a"/></linearGradient></defs><path d="M-10 60H270a62 62 0 0 1 0 124H120a62 62 0 0 0 0 124h290" stroke="url(#gd)" stroke-width="3"/>${[[62, 60], [230, 60], [226, 184], [62, 232], [210, 308]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i == 2 ? 19 : 13}" fill="${i == 2 ? '#e4434a' : '#0c2a2a'}" stroke="url(#gd)" stroke-width="3"/>`).join('')}</svg>
${[['-miş', 'говорят, было', 44, 498], ['-di', 'было', 218, 498], ['-iyor', 'сейчас', 196, 632], ['-ir, -ar', 'обычно', 88, 640], ['-ecek', 'будет', 188, 750]].map(([t, r, x, y], i) => `<div class="abs" style="left:${x}px;top:${y}px;font:700 ${i == 2 ? 23 : 19}px/1.15 RS;color:${i == 2 ? '#ff9497' : '#fff'}">${T(t)}<div style="font:400 14.5px/1.2 IS;color:#c3d3d2">${r}</div></div>`).join('')}
<div class="abs" style="right:6px;bottom:6px;width:96px">${A('assets/brand/cay.webp', 'width:100%')}</div>`);

pg(`<h2>Вся линия <b>сразу</b></h2><p style="margin-bottom:10px">Глагол ${T('gelmek')}, приходить. Нажми на время, чтобы перейти к нему.</p><div class="fill" style="position:relative">
${[['-miş', 'говорят, было', 'gelmiş', 'он, говорят, пришёл', 'p11'], ['-di', 'было, точно знаю', 'geldi', 'он пришёл', 'p10'], ['-iyor', 'сейчас', 'geliyor', 'он идёт сюда, приходит', 'p5'], ['-ir, -ar', 'обычно', 'gelir', 'он обычно приходит', 'p6'], ['-ecek', 'будет', 'gelecek', 'он придёт', 'p8']].map(([t, w, d, r, h], i) => `<a class="row" href="#${h}" style="padding:10px 16px"><span class="coin ${i == 2 ? 'red' : ''}" style="font:700 19px RS;font-feature-settings:'lnum'">${i + 1}</span><div><span class="g" style="font-weight:600;font-size:14.5px"><span lang="tr">${t}</span>: ${w}</span><span class="de" lang="tr" style="display:flex;gap:8px;align-items:baseline">${d}<span class="ru" lang="ru">${read(d)}</span></span><span class="ru">${r}</span></div></a>`).join('')}
<div class="lk">${[['Собрать слово', 'p3'], ['Окончания лица', 'p4'], ['Не и ли', 'p12'], ['Особые глаголы', 'p13'], ['24 глагола', 'p14'], ['Тренировка', 'p16']].map(([t, h]) => `<a href="#${h}">${t}</a>`).join('')}</div></div>`, 'dk');

pg(`<h2>Глагол <b>как конструктор</b></h2><p style="margin-bottom:4px">Корень, потом детали. Порядок всегда один.</p>
<div style="display:grid;place-items:center">${A('assets/brand/cubes.webp', 'width:176px')}</div>
<div class="card c" style="padding:12px 10px;margin-top:4px"><span class="de" lang="tr" style="font-size:19px">gel + me + yeceğ + im</span><span class="ru">приходить + не + будущее + я</span><span class="de" lang="tr" style="margin-top:4px"><i>gelmeyeceğim</i></span><span class="ru">я не приду</span></div>
<div class="fill" style="margin-top:12px"><table class="tb one"><tr><th>В корне</th><th>Дальше</th><th>Примеры</th></tr>${[['a, ı', 'ı, a', 'yap[ı]yor, yap[a]c[a]k'], ['e, i', 'i, e', 'gel[i]yor, gel[e]c[e]k'], ['o, u', 'u, a', 'sor[u]yor, sor[a]c[a]k'], ['ö, ü', 'ü, e', 'gör[ü]yor, gör[e]c[e]k']].map(([a, b, c]) => `<tr lang="tr"><td>${a}</td><td><i>${b}</i></td><td style="font-size:15.5px">${hl(c)}</td></tr>`).join('')}</table>
<div class="card sm"><b class="g">Гармония гласных:</b> окончание подстраивается под последнюю гласную корня.</div>
<div class="card sm" style="line-height:1.55"><b class="g">Читаем:</b> ${T('<b>c</b>')} дж, ${T('<b>ç</b>')} ч, ${T('<b>ş</b>')} ш, ${T('<b>ı</b>')} ы, ${T('<b>y</b>')} й, ${T('<b>ö</b>')} как в "мёд", ${T('<b>ü</b>')} как в "люк". ${T('<b>ğ</b>')} не звучит, тянет гласную.</div></div>`, '', 'p3');

pg(`<h2>Кто делает: <b>два набора</b></h2><p>Окончание лица стоит в самом конце. Наборов всего два.</p>
<table class="tb one"><tr><th></th><th>Набор 1</th><th>Набор 2</th></tr>${WHO.map(([p, r], i) => `<tr><td class="r" style="width:92px"><b lang="tr" style="color:var(--ink)">${p}</b> ${r}</td><td lang="tr">${hl(['geliyor[um]', 'geliyor[sun]', 'geliyor', 'geliyor[uz]', 'geliyor[sunuz]', 'geliyor[lar]'][i])}</td><td lang="tr">${hl(['geldi[m]', 'geldi[n]', 'geldi', 'geldi[k]', 'geldi[niz]', 'geldi[ler]'][i])}</td></tr>`).join('')}</table>
<div class="fill" style="margin-top:12px"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="card" style="padding:12px 16px">${E('1️⃣', 34)}<b class="g" style="display:block;margin-top:5px">Набор 1</b><span style="font-size:15px;line-height:1.35;display:block">после ${T('-iyor, -ir, -ecek, -miş')}</span></div><div class="card" style="padding:12px 16px">${E('2️⃣', 34)}<b class="g" style="display:block;margin-top:5px">Набор 2</b><span style="font-size:15px;line-height:1.35;display:block">только после ${T('-di')}</span></div></div>
${ex('🙋', 'Türkçe öğreniyor[um].', 'Я учу турецкий')}${ex('🏖️', 'Denize gitti[k].', 'Мы ходили на море')}
<div class="card sm">Слова ${T('<b>ben, sen, biz</b>')} обычно не говорят: лицо уже видно по окончанию.</div></div>`, 'dk', 'p4');

pg(`<h2><b>${T('-iyor')}</b>: сейчас</h2><p style="margin:4px 0 8px">${T('Şimdiki zaman')}. Идёт прямо сейчас или в эти дни</p>${line(2)}
${conj(['gelmek', 'yapmak'], [['gel[iyor]um', 'gel[iyor]sun', 'gel[iyor]', 'gel[iyor]uz', 'gel[iyor]sunuz', 'gel[iyor]lar'], ['yap[ıyor]um', 'yap[ıyor]sun', 'yap[ıyor]', 'yap[ıyor]uz', 'yap[ıyor]sunuz', 'yap[ıyor]lar']])}
<div class="fill" style="margin-top:12px">${ex('🍵', 'Şimdi çay [içiyorum].', 'Сейчас я пью чай')}${ex('🚌', 'Yarın İzmir’e [gidiyoruz].', 'Завтра едем в Измир, решено')}
<div class="card sm">Корень на ${T('<b>a, e</b>')} теряет эту гласную: ${T('anla, <b class="g">anlıyor</b>; bekle, <b class="g">bekliyor</b>')}.</div>
<div class="card sm">Слова рядом: ${T('<b>şimdi, şu an, bugün</b>')}</div></div>`, '', 'p5');

pg(`<h2><b>${T('-ir, -ar')}</b>: обычно</h2><p style="margin:4px 0 6px">${T('Geniş zaman')}. Привычки, факты, просьбы</p>${line('all')}
${conj(['gelmek', 'yapmak'], [['gel[ir]im', 'gel[ir]sin', 'gel[ir]', 'gel[ir]iz', 'gel[ir]siniz', 'gel[ir]ler'], ['yap[ar]ım', 'yap[ar]sın', 'yap[ar]', 'yap[ar]ız', 'yap[ar]sınız', 'yap[ar]lar']], 0)}
<div class="fill" style="margin-top:10px"><div class="card sm" style="padding:11px 18px">${[['После гласной', '-r', 'oku[r]'], ['Один слог', '-ar, -er', 'yap[ar], iç[er]'], ['Больше слогов', '-ır, -ir, -ur, -ür', 'çalış[ır]']].map(([a, b, c]) => `<div style="display:flex;justify-content:space-between;gap:6px;color:var(--ink);padding:1px 0"><span>${a}</span><b class="g" lang="tr">${b}</b><span class="de" lang="tr" style="font-size:15.5px">${hl(c)}</span></div>`).join('')}</div>
<div class="card" style="padding:11px 18px"><b class="g">13 односложных исключений</b><span class="de" lang="tr" style="font-size:15.5px;line-height:1.45;margin-top:3px">alır, bilir, bulur, durur, gelir, görür, kalır, olur, ölür, sanır, varır, verir, vurur</span></div>
${ex('☕', 'Her sabah kahve [içerim].', 'Каждое утро я пью кофе')}${ex('🫖', 'Çay [içer misiniz]?', 'Чай будете? Вежливо')}</div>`, 'dk', 'p6');

pg(`<h2>Времена <b>в&nbsp;платформе</b></h2><p>В Alterna 128 гайдов по грамматике. Каждое время отдельно, на русском и с примерами.</p>
<div style="flex:1;position:relative"><div class="abs" style="left:50%;translate:-50%;top:2px;width:330px;height:330px;border:9px solid #0d2626;border-radius:24px;overflow:hidden;background:#fff">${A('assets/screens/verbs.webp', 'width:100%')}</div><div class="abs" style="left:-36px;bottom:12px;width:270px">${A('assets/cards/card-4.webp', 'width:100%')}</div><div class="abs" style="right:-40px;bottom:8px;width:262px">${A('assets/cards/card-6.webp', 'width:100%')}</div></div>${btn('Что внутри', DEMO)}`, '');

pg(`<h2><b>${T('-ecek, -acak')}</b>: будет</h2><p style="margin:4px 0 8px">${T('Gelecek zaman')}. Планы и прогнозы</p>${line(4)}
${conj(['gelmek', 'yapmak'], [['gel[eceğ]im', 'gel[ecek]sin', 'gel[ecek]', 'gel[eceğ]iz', 'gel[ecek]siniz', 'gel[ecek]ler'], ['yap[acağ]ım', 'yap[acak]sın', 'yap[acak]', 'yap[acağ]ız', 'yap[acak]sınız', 'yap[acak]lar']])}
<div class="fill" style="margin-top:12px">${ex('📞', 'Yarın seni [arayacağım].', 'Завтра я тебе позвоню')}${ex('🌇', 'Akşam ne [yapacaksın]?', 'Что будешь делать вечером?')}
<div class="card sm">В формах "я" и "мы" буква ${T('<b>k</b>')} меняется на ${T('<b class="g">ğ</b>')}. После гласной добавь ${T('<b class="g">y</b>')}: ${T('oku<b>y</b>acak, bekle<b>y</b>ecek')}.</div>
<div class="card sm">Слова рядом: ${T('<b>yarın, birazdan, gelecek hafta</b>')} (на следующей неделе)</div></div>`, 'dk', 'p8');

pg(`<h2><b>${T('-di')}</b>: точно было</h2><p style="margin:4px 0 8px">${T('Görülen geçmiş zaman')}. Обычное прошедшее</p>${line(1)}
${conj(['gelmek', 'yapmak'], [['gel[di]m', 'gel[di]n', 'gel[di]', 'gel[di]k', 'gel[di]niz', 'gel[di]ler'], ['yap[tı]m', 'yap[tı]n', 'yap[tı]', 'yap[tı]k', 'yap[tı]nız', 'yap[tı]lar']])}
<div class="fill" style="margin-top:12px">${ex('🏖️', 'Dün denize [gittik].', 'Вчера мы ходили на море')}${ex('👍', '[Anladım], teşekkürler.', 'Понятно, спасибо. Дословно: я понял(а)')}
<div class="card sm">После глухих ${T('<b>f, s, t, k, ç, ş, h, p</b>')} вместо d стоит ${T('<b class="g">t</b>')}: ${T('iç<b>ti</b>, yap<b>tı</b>, git<b>ti</b>')}.</div>
<div class="card sm">Слова рядом: ${T('<b>dün, az önce, geçen hafta</b>')}</div></div>`, '', 'p10');

pg(`<h2><b>${T('-miş')}</b>: оказывается</h2><p style="margin:4px 0 8px">${T('Duyulan geçmiş zaman')}. Слышал от других или вижу след</p>${line(0)}
${conj(['gelmek', 'yapmak'], [['gel[miş]im', 'gel[miş]sin', 'gel[miş]', 'gel[miş]iz', 'gel[miş]siniz', 'gel[miş]ler'], ['yap[mış]ım', 'yap[mış]sın', 'yap[mış]', 'yap[mış]ız', 'yap[mış]sınız', 'yap[mış]lar']], 0)}
<div class="fill" style="margin-top:10px"><div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">${[['👀', 'Ali geldi.', 'Али пришёл, я видел(а)'], ['👂', 'Ali gelmiş.', 'Али, говорят, пришёл']].map(([e, a, b]) => `<div class="card" style="padding:11px 14px">${E(e, 34)}<span class="de" lang="tr" style="margin-top:4px">${a}</span><span class="ru" style="font-size:14.5px">${b}</span></div>`).join('')}</div>
${ex('❄️', 'Kar [yağmış]!', 'Оказывается, выпал снег!')}${ex('📖', 'Bir [varmış], bir [yokmuş].', 'Жили-были, начало сказки')}
<div class="card sm">Слова рядом: ${T('<b>galiba</b>')} кажется, ${T('<b>meğer</b>')} оказывается</div></div>`, 'dk', 'p11');

pg(`<h2><b>Не</b> и <b>ли</b></h2><p style="margin:4px 0 10px">Отрицание сидит внутри слова, вопрос стоит отдельно.</p>
<table class="tb one"><tr><th></th><th>Я не...</th><th>Ты...?</th></tr>${[['-iyor', 'gel[mi]yorum', 'geliyor [musun]?'], ['-ir', 'gel[me]m', 'gelir [misin]?'], ['-ecek', 'gel[me]yeceğim', 'gelecek [misin]?'], ['-di', 'gel[me]dim', 'geldin [mi]?'], ['-miş', 'gel[me]mişim', 'gelmiş [misin]?']].map(([a, b, c]) => `<tr lang="tr"><td class="r">${a}</td><td>${hl(b)}</td><td>${hl(c)}</td></tr>`).join('')}</table>
<div class="fill" style="margin-top:12px"><div class="card" style="padding:12px 18px"><b class="g">У ${T('-ir')} своё отрицание</b><span class="de" lang="tr" style="font-size:16px;line-height:1.45;margin-top:3px">gelmem, gelmezsin, gelmez, gelmeyiz, gelmezsiniz, gelmezler</span></div>
<div class="card sm"><b class="g">${T('mi, mı, mu, mü')}</b> пишем отдельно. Лицо уходит к частице. На глаголе оно остаётся у ${T('-di')} и у ${T('onlar')}: ${T('geldin mi? geliyorlar mı?')}</div>
<div class="card sm"><b class="g">Ударение</b> падает на слог перед ${T('-me')}: ${T('<b>GEL</b>medim, <b>YAP</b>madım')}. У ${T('-ir')} иначе: ${T('gel<b>MEM</b>')}.</div>
${ex('🥩', 'Et [yemem].', 'Я не ем мясо')}${ex('🤔', '[Anladın mı]?', 'Ты понял(а)?')}</div>`, '', 'p12');

pg(`<h2>Четыре <b>особых глагола</b></h2><p>Они звучат каждый день, поэтому учим их готовыми.</p>
<table class="tb one"><tr><th></th>${[['yemek', 'есть'], ['demek', 'сказать'], ['gitmek', 'идти'], ['etmek', 'делать']].map(([a, b]) => `<th><span lang="tr">${a}</span><br><span style="font-weight:400;font-size:14px">${b}</span></th>`).join('')}</tr>${[['-iyor', 'yiyor', 'diyor', 'gidiyor', 'ediyor'], ['-ir', 'yer', 'der', 'gider', 'eder'], ['-ecek', 'yiyecek', 'diyecek', 'gidecek', 'edecek'], ['-di', 'yedi', 'dedi', 'gitti', 'etti'], ['-miş', 'yemiş', 'demiş', 'gitmiş', 'etmiş']].map(([a, ...c]) => `<tr lang="tr"><td class="r" style="padding-left:12px">${a}</td>${c.map(x => `<td style="font-size:15.5px;padding:7px 3px">${x}</td>`).join('')}</tr>`).join('')}</table>
<div class="fill" style="margin-top:12px"><div class="card sm">Перед гласной ${T('<b>t</b>')} становится ${T('<b class="g">d</b>')}: ${T('git, gi<b>d</b>iyor')}. А ${T('ye, de')} меняют гласную: ${T('y<b>i</b>yor, d<b>i</b>yor')}.</div>
${ex('🙏', 'Teşekkür [ederim].', 'Спасибо')}${ex('🍽️', 'Ne [yiyorsun]?', 'Что ты ешь?')}${ex('👂', 'Ne [dedin]?', 'Что ты сказал(а)?')}
<div class="card sm">${T('Etmek')} живёт в связках: ${T('<b>yardım etmek</b>')} помогать, ${T('<b>telefon etmek</b>')} звонить</div></div>`, 'dk', 'p13');

const V = [['gelmek', 'geliyor', 'gelir', 'geldi', 'приходить'], ['gitmek', 'gidiyor', 'gider', 'gitti', 'идти, ехать'], ['yapmak', 'yapıyor', 'yapar', 'yaptı', 'делать'], ['almak', 'alıyor', 'alır', 'aldı', 'брать'], ['vermek', 'veriyor', 'verir', 'verdi', 'давать'], ['görmek', 'görüyor', 'görür', 'gördü', 'видеть'], ['bilmek', 'biliyor', 'bilir', 'bildi', 'знать'], ['istemek', 'istiyor', 'ister', 'istedi', 'хотеть'], ['söylemek', 'söylüyor', 'söyler', 'söyledi', 'сказать'], ['konuşmak', 'konuşuyor', 'konuşur', 'konuştu', 'разговаривать'], ['anlamak', 'anlıyor', 'anlar', 'anladı', 'понимать'], ['sormak', 'soruyor', 'sorar', 'sordu', 'спрашивать'],
['yemek', 'yiyor', 'yer', 'yedi', 'есть'], ['içmek', 'içiyor', 'içer', 'içti', 'пить'], ['okumak', 'okuyor', 'okur', 'okudu', 'читать'], ['yazmak', 'yazıyor', 'yazar', 'yazdı', 'писать'], ['dinlemek', 'dinliyor', 'dinler', 'dinledi', 'слушать'], ['izlemek', 'izliyor', 'izler', 'izledi', 'смотреть'], ['çalışmak', 'çalışıyor', 'çalışır', 'çalıştı', 'работать'], ['öğrenmek', 'öğreniyor', 'öğrenir', 'öğrendi', 'учить, узнавать'], ['beklemek', 'bekliyor', 'bekler', 'bekledi', 'ждать'], ['açmak', 'açıyor', 'açar', 'açtı', 'открывать'], ['uyumak', 'uyuyor', 'uyur', 'uyudu', 'спать'], ['oturmak', 'oturuyor', 'oturur', 'oturdu', 'сидеть, жить']];
const vt = (a, k) => pg(`<h2>24 глагола, <b>часть ${k}</b></h2><p style="margin:5px 0 12px">${k == 1 ? 'Формы для "он, она". Добавь лицо, и фраза готова.' : `Например: <span class="nb">${T('okuyor + um = okuyorum')},</span> я читаю.`}</p><table class="tb" style="flex:1"><tr><th>Глагол</th><th>сейчас</th><th>обычно</th><th>было</th></tr>${a.map(([i, p, g, d, r]) => `<tr lang="tr"><td style="padding:4px 3px 4px 16px;line-height:1.15">${i}<br><span class="r" lang="ru">${r}</span></td>${[p, g, d].map(x => `<td style="padding:4px 3px;font-size:15px">${x}</td>`).join('')}</tr>`).join('')}</table>`, k == 2 ? 'dk' : '', k == 1 ? 'p14' : '');
vt(V.slice(0, 12), 1); vt(V.slice(12), 2);

const Q = [['Şimdi kitap ___ .', 'okumak, я', 'okuyorum', 'Сейчас читаю книгу: -iyor', '📖'], ['Her gün işe ___ .', 'gitmek, она', 'gider', 'Каждый день ездит на работу: -er', '🚌'], ['Yarın seni ___ .', 'aramak, я', 'arayacağım', 'Завтра позвоню: -acak', '📞'], ['Dün çay ___ .', 'içmek, мы', 'içtik', 'Вчера пили чай: -ti', '🍵'], ['Ayşe ___ .', 'evlenmek, так говорят', 'evlenmiş', 'Говорят, вышла замуж: -miş', '💍'], ['Et ___ .', 'yemek, я не ем', 'yemem', 'Отрицание у -ir', '🥩'], ['Türkçe ___ ?', 'bilmek, ты сейчас', 'biliyor musun', 'Ты знаешь турецкий?', '🇹🇷']];
const gap = '<span style="display:inline-block;width:56px;border-bottom:2.5px solid #d42d34"></span>';
const sfx = t => t.replace(/(-[a-zçğıöşü]+)/g, '<span lang="tr">$1</span>');
pg(`<h2><b>Тренировка</b></h2><p>Поставь глагол в нужную форму и скажи фразу вслух.</p><div class="fill">${Q.map(([q, h, , , e], i) => `<div class="row"><span class="coin num">${i + 1}</span><div><span class="de" lang="tr" style="font-size:17px">${q.replace('___', gap)}</span><span class="ru">${h}</span></div>${E(e, 36)}</div>`).join('')}</div>`, '', 'p16');
pg(`<h2><b>Ответы</b></h2><p>Пять верных и больше? Линия времени работает.</p><div class="fill">${Q.map(([q, , a, y, e], i) => `<div class="row"><span class="coin red num">${i + 1}</span><div><span class="de" lang="tr" style="font-size:17px">${q.replace('___', `<i>${a}</i>`).replace(/<\/i> ([.?])/, '</i>$1')}</span><span class="ru">${sfx(y)}</span></div>${E(e, 36)}</div>`).join('')}</div>`, 'dk');

pg(`<h2>Времена ясны. <b>Что учить дальше?</b></h2><p>В Alterna темы стоят по порядку: видно, что уже пройдено и что идёт следом.</p>
<div style="position:relative;height:222px;margin:0 -20px"><div class="abs" style="left:4px;top:0;width:382px">${A('assets/mockups/mac-home.webp', 'width:100%')}</div></div>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:10px;color:#c3d3d2;font-size:14.5px;line-height:1.3">${[['131', 'блок лексики по темам'], ['109', 'интерактивных тренажёров']].map(([a, b]) => `<div class="plate"><b>${a}</b>${b}</div>`).join('')}</div>
<div class="row" style="margin-top:12px;padding:14px 16px;gap:16px">${A('assets/brand/timur.webp', 'width:96px;height:104px;object-fit:cover;object-position:50% 42%;border-radius:14px')}<div><span style="font-size:15px;line-height:1.3;display:block">Объясняет Тимур</span><b class="g" style="font:700 26px/1.2 RS;font-feature-settings:'lnum';display:block">с нуля до C1</b><span style="font-size:15px;line-height:1.35;display:block">Живёт и учится в Анталье</span></div></div>
<div style="margin-top:auto">${btn('Получить доступ', BUY)}</div>`);

pg(`<h2>Одна цена <b>за&nbsp;все&nbsp;уровни</b></h2><span class="chip" style="margin-top:12px">платишь один раз</span>
<div class="card" style="padding:18px 24px;margin-top:4px"><h2 style="text-align:left;font-size:30px"><b>A0-C1</b></h2><p style="margin:2px 0 6px;text-align:left">Обе части целиком</p><div style="display:flex;align-items:center;gap:14px;margin-bottom:8px"><span style="font:300 58px/1 RS;font-feature-settings:'lnum';color:#fff">30 €</span><span style="font-size:15px;line-height:1.3">один раз,<br>доступ навсегда</span></div>${li('128 гайдов по грамматике', '131 блок лексики по темам', '109 интерактивных тренажёров', '32 блока к экзаменам A1-C1', '36 гайдов для работы', '1716 фильмов, книг и подкастов')}</div>
<div style="display:flex;gap:10px;margin-top:12px">${[['A0-A2', 'с алфавита и звуков'], ['B1-C1', 'работа и экзамены']].map(([a, b]) => `<div class="card" style="flex:1;padding:12px 14px;font-size:14.5px;line-height:1.3;text-align:center"><b style="font-size:19px;color:#fff">${a}</b><br>${b}</div>`).join('')}</div>
<div style="margin-top:auto">${btn('Перейти к оплате', BUY)}<p class="c" style="font-size:14.5px;margin-top:11px">Подписки нет. Оплата на lava.top</p></div>`, 'dk');

raw('dk', `${logo(36, 17)}<h2 style="font-size:42px;margin-top:26px">Начни<br>турецкий <b class="g">сегодня</b></h2><p style="font-size:17px">Расскажи вслух, что было вчера. Пять фраз на ${T('-di')}, и первый шаг сделан.</p>
<div class="rows">${[['https://t.me/timur_turkish', 'telegram-logo', 'Канал в Telegram', 'Разборы турецкого'], [DEMO, 'device-mobile', 'Экраны платформы', 'Посмотри до покупки'], ['https://wa.me/message/RCHLEOGGLZ5OC1', 'whatsapp-logo', 'Написать в WhatsApp', 'Если остались вопросы']].map(([h, i, t, d]) => `<a class="row" href="${h}"><span class="coin red">${I(i, 'fill')}</span><div><span class="de">${t}</span><span class="ru">${d}</span></div></a>`).join('')}</div>
<div style="margin-top:20px">${btn('Получить доступ', BUY)}</div>
<div class="abs" style="left:-20px;bottom:-24px;width:250px">${A('assets/cards/card-1.webp', 'width:100%')}</div><div class="abs" style="right:-34px;bottom:-6px;width:240px">${A('assets/cards/card-6.webp', 'width:100%')}</div>`);
export default { title: 'Пять турецких времён на одной линии', html: doc('Пять турецких времён на одной линии. Alterna', css, pages), pages: n };
