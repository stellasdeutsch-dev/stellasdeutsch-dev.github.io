import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
const S = 'timur-chtenie', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo';
const WA = 'https://wa.me/message/RCHLEOGGLZ5OC1', TG = 'https://t.me/timur_turkish';
const UR = { cyrillic: 'U+0301,U+0400-045F,U+2116', latin: 'U+0000-00FF,U+0131,U+2000-206F,U+20AC', 'latin-ext': 'U+0100-0130,U+0132-0151,U+0154-024F' };
const face = n => `@font-face{font-family:GE;src:url(file://${ROOT}/${S}/assets/fonts/geologica-${n}.woff2);font-weight:100 900;unicode-range:${UR[n]}}`;
const css = `
${Object.keys(UR).map(face).join('')}
:root{--g:#EF4146;--gd:#187575;--rd:#D12E35;--ink:#1D2427;--mute:#5d666a;--card:#fff;--r:18px}
body{font:300 16.5px/1.48 GE;color:#5d666a}b{font-weight:600;color:var(--ink)}
.pg{background:#FAF7F5}.nt{background:#0F2527;color:#c3d0d1;--ink:#fff;--mute:#b0c0c1;--card:#1A373A}.gn{background:#187575;color:#e9f7f6;--ink:#fff;--mute:#dcefee}
h1,h2{font-weight:600;color:var(--ink);letter-spacing:-.012em}h2{font-size:29px;line-height:1.14}h2+p{margin:9px 0 14px}
.pf{color:var(--mute)}
.logo{display:flex;align-items:center;gap:8px;font-weight:600;color:var(--ink);font-size:14px;letter-spacing:.05em}.logo i{font-style:normal;font-weight:700;letter-spacing:0;display:grid;place-items:center;width:24px;height:24px;border-radius:7px;background:#EF4146;color:#fff;font-size:14px}
.logo.big{font-size:20px;gap:11px}.logo.big i{width:38px;height:38px;border-radius:11px;font-size:22px}
.sound{font-weight:600;font-size:25px;line-height:1;min-width:62px;padding:11px 8px 13px;border-radius:12px;background:var(--g);color:#fff;text-align:center;flex:none}
.sound.k{background:#187575}.nt .sound.k{background:#fff;color:#187575}
.row{padding:10px 13px}.de b{color:var(--rd)}.nt .de b,.nt .g{color:#FF8082}
.say{color:var(--gd);font-weight:500}.nt .say{color:#63D0CC}
.btn{display:flex;align-items:center;justify-content:center;min-height:60px;border-radius:10px;background:var(--g);color:#fff;font-weight:600;font-size:18px}
.card{background:var(--card);border-radius:22px;padding:15px 18px;color:var(--mute)}.sm{font-size:15.5px;line-height:1.42;display:block;margin-top:5px}
.al{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;flex:1}.al div{background:#fff;border-radius:13px;display:grid;place-content:center;text-align:center;line-height:1.1}.al b{font-size:24px;font-weight:600}.al span{font-size:14px;margin-top:3px}.al .u{background:var(--g)}.al .u b,.al .u span{color:#fff}.al .z{background:#187575}.al .z b,.al .z span{color:#fff}.al .z b{font-size:17px}
.ic{width:44px;height:44px;border-radius:12px;background:var(--g);color:#fff;display:grid;place-items:center;font-size:24px;flex:none}
.tl li{display:flex;gap:12px;align-items:center;color:var(--ink);font-weight:400;line-height:1.3;padding:6px 0}.tl .t{width:26px;height:26px;border-radius:7px;background:#1F8A8A;color:#fff;display:grid;place-items:center;font-size:15px;flex:none}
.toc a{display:flex;align-items:center;background:#1A373A;border-radius:14px;color:#fff;font-weight:500;font-size:14.5px;line-height:1.2;gap:9px;padding:6px 10px 6px 7px}.toc .ic{width:42px;height:38px;font-size:18px;font-weight:600;border-radius:10px;padding-bottom:2px}.toc span:last-child{margin-left:auto;color:#63D0CC}
.st{font-size:19px;margin-top:5px;color:var(--ink);font-weight:400}.st b{color:var(--rd)}.nt .st b{color:#FF8082}
.pr td{padding:6px 0;line-height:1.2;width:50%}.pr b{font-size:17px}.pr .say{font-size:15px}.pr .m{color:var(--mute);font-size:15px}
`;
let n = 0; const pages = [], raw = (cls, inner) => { n++; pages.push(`<section class="pg ${cls}" id="p${n}">${inner}</section>`); };
const logo = (big = '') => `<a class="logo ${big}" href="${URL}"><i>A</i><span>ALTERNA</span></a>`;
const pg = (inner, cls = '') => raw(cls, inner + `<div class="pf">${logo()}<span>${n + 1}</span></div>`);
const coin = (c, w, st) => `<div class="abs" style="width:${w}px;${st}">${A(`assets/img/coin-${c}.webp`, 'width:100%')}</div>`;
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
const li = (...x) => `<ul class="tl">${x.map(t => `<li><span class="t">${I('check', 'bold')}</span><span>${t}</span></li>`).join('')}</ul>`;
const hl = w => w.replace(/\[(.+?)\]/g, '<b>$1</b>');
const row = (s, w, say, ru, e, k = '') => `<div class="row"><span class="sound ${k}">${s}</span><div><span class="de">${hl(w)}</span><span class="ru"><span class="say">${say}</span>, ${ru}</span></div>${e ? E(e, 46) : ''}</div>`;
// пары слов, где одна буква меняет смысл
const pairs = x => `<table class="tb pr" style="margin-top:3px;font-size:16px">${x.map(r => `<tr>${[0, 3].map(i => `<td><b${i ? ' class="g"' : ''}>${r[i]}</b> <span class="say">${r[i + 1]}</span><br><span class="m">${r[i + 2]}</span></td>`).join('')}</tr>`).join('')}</table>`;
const arcs = `<svg class="bg" viewBox="0 0 390 844" fill="none" stroke="#2A9A99" stroke-opacity=".17" stroke-width="20">${[70, 130, 190, 250, 310].map(r => `<circle cx="350" cy="120" r="${r}" stroke-dasharray="${r * 3} ${r}"/>`).join('')}</svg>`;

raw('nt', `${arcs}${logo('big')}
<h1 style="font-size:45px;line-height:1.06;margin-top:34px">Читаем<br>по-турецки<br><span class="g">с первого дня</span></h1>
<p style="font-size:18px;margin-top:16px;max-width:330px">Главные правила чтения: 29 букв, мягкая ğ, ударение, слитная речь и скороговорки</p>
${coin('oe', 214, 'left:-28px;top:404px')}${coin('ue', 222, 'right:-34px;top:366px')}${coin('gh', 244, 'left:82px;top:572px')}${coin('c', 112, 'right:-8px;top:640px')}`);

pg(`${arcs}<h2>Одна буква, один звук</h2><p>Турецкий читается почти так, как пишется. Разберись с десятком новых букв, и прочитаешь любую вывеску.</p>
<div class="card" style="display:flex;gap:14px;align-items:center;margin-bottom:14px;padding:13px 16px">${E('💬', 46)}<span style="font-size:15px;line-height:1.4">Русские буквы здесь для старта, точный звук даст озвучка. Две гласные подряд: тяни, <span class="say">даа</span>.</span></div>
<div class="toc fill" style="gap:8px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr))">${[['Aa', 'Алфавит', 3], ['ı i', 'Две разные i', 4], ['ö ü', 'Губы трубочкой', 5], ['ğ', 'Мягкая ğ', 6], ['ç ş', 'C, ç, ş, j', 7], ['h', 'H, y и r', 8], ['â', 'Долгие гласные', 9], ['!', 'Ударение', 10], ['nn', 'Двойные согласные', 13], ['‿', 'Слитное чтение', 14], ['1-10', 'Тренировка', 15], ['Bir', 'Скоро&shy;говорки', 17]].map(([a, t, p]) => `<a href="#p${p}"><span class="ic"${a.length > 3 ? ' style="font-size:14px"' : ''}>${a === '‿' ? I('link-simple', 'bold') : a}</span>${t}<span>${p}</span></a>`).join('')}</div>`, 'nt');

const AB = [['A', 'а'], ['B', 'бэ'], ['C', 'джэ'], ['Ç', 'чэ'], ['D', 'дэ'], ['E', 'э'], ['F', 'фэ'], ['G', 'гэ'], ['Ğ', 'мягкая'], ['H', 'хэ'], ['I ı', 'ы'], ['İ i', 'и'], ['J', 'жэ'], ['K', 'кэ'], ['L', 'лэ'], ['M', 'мэ'], ['N', 'нэ'], ['O', 'о'], ['Ö', 'о + э'], ['P', 'пэ'], ['R', 'рэ'], ['S', 'сэ'], ['Ş', 'шэ'], ['T', 'тэ'], ['U', 'у'], ['Ü', 'у + и'], ['V', 'вэ'], ['Y', 'йэ'], ['Z', 'зэ'], ['Q W X', 'их нет']];
const NEW = 'C Ç Ğ I İ J Ö Ş Ü'.split(' ');
pg(`<h2>Алфавит</h2><p>29 букв. Красным те, на которых новички спотыкаются. Ğ называют <span class="say">юмушак гэ</span>, мягкая г.</p>
<div class="al">${AB.map(([a, r], i) => `<div class="${i === 29 ? 'z' : NEW.includes(a[0]) ? 'u' : ''}"><b>${a}</b><span>${r}</span></div>`).join('')}</div>
<div class="card" style="margin-top:12px;padding:12px 16px;font-size:15.5px;line-height:1.4"><b>Nasıl yazılıyor?</b> <span class="say">насыл языл<wbr>ыёр</span><br>Как это пишется? Пригодится, когда просишь продиктовать имя или адрес.</div>`);

pg(`${arcs}<h2>Две разные i</h2><p>Без точки "ы", с точкой "и". У больших букв то же самое: I это "ы", İ это "и".</p><div class="fill">
${row('ı', '[ı]ş[ı]k', 'ышык', 'свет', '💡')}${row('ı', 'bal[ı]k', 'балык', 'рыба', '🐟')}${row('i', 'd[i]ş', 'диш', 'зуб', '🦷', 'k')}${row('i', 'ked[i]', 'кэди', 'кошка', '🐈', 'k')}
<div class="card" style="padding:14px 18px"><b>Одна точка, и слово другое</b>${pairs([['kır', 'кыр', 'поле', 'kir', 'кир', 'грязь'], ['sınır', 'сыныр', 'граница', 'sinir', 'синир', 'нерв'], ['ılık', 'ылык', 'тёплый', 'ilik', 'илик', 'костный мозг']])}</div>
<div class="card" style="position:relative;padding-right:118px"><b>Большие буквы</b><span class="sm">Isparta <span class="say">ыспарта</span>, город роз. İzmir <span class="say">измир</span>, город у моря.</span><div class="abs" style="right:8px;top:2px;width:102px">${A('assets/img/coin-ii.webp', 'width:100%')}</div></div></div>`, 'nt');

pg(`<h2>Ö и ü: губы трубочкой</h2><p>Для ö сложи губы как для "о" и скажи "э". Для ü губы как для "у", а говоришь "и".</p><div class="fill">
${row('ö', 'g[ö]z', 'гёз', 'глаз', '👁️')}${row('ö', 'k[ö]pek', 'кёпэк', 'собака', '🐕')}${row('ü', 's[ü]t', 'сют', 'молоко', '🥛', 'k')}${row('ü', 'g[ü]l', 'гюль', 'роза', '🌹', 'k')}${row('ü', '[ü]z[ü]m', 'üзюм, без "й"', 'виноград', '🍇', 'k')}
<div class="card" style="padding:14px 18px"><b>Без точек выйдет другое слово</b>${pairs([['on', 'он', 'десять', 'ön', 'öн', 'перёд'], ['kul', 'кул', 'раб', 'kül', 'кюль', 'пепел'], ['gol', 'гол', 'гол', 'göl', 'гёль', 'озеро']])}</div></div>`);

pg(`${arcs}<h2>Мягкая ğ</h2><p>Своего звука у неё нет. Она тянет гласную перед собой, а слово с неё никогда не начинается.</p><div class="fill">
${row('ğ', 'da[ğ]', 'даа', 'гора', '⛰️')}${row('ğ', 'ya[ğ]mur', 'яамур', 'дождь', '🌧️')}${row('ğ', 'a[ğ]aç', 'а-ач', 'дерево', '🌳', 'k')}${row('ğ', 'so[ğ]an', 'со-ан', 'лук', '🧅', 'k')}${row('ğ', 'i[ğ]ne', 'иинэ', 'игла', '🪡')}
<div class="card" style="position:relative;padding-right:112px"><b>Три случая</b><span class="sm">Перед согласной и в конце слова: тянем. Между a, ı, o, u: почти не слышно. Между e и i: лёгкое "й", değil <span class="say">дэйиль</span>.</span><div class="abs" style="right:4px;top:22px;width:102px">${A('assets/img/coin-gh.webp', 'width:100%')}</div></div></div>`, 'nt');

pg(`<h2>C, ç, ş и j</h2><p>Хвостик внизу меняет звук. А буква c читается совсем не как "с".</p><div class="fill">
${row('c', '[c]eket', 'джэкэт', 'пиджак', '🧥')}${row('c ç', '[ç]o[c]uk', 'чоджук', 'ребёнок', '🧒')}${row('ç', '[ç]i[ç]ek', 'чичэк', 'цветок', '🌸')}${row('ş', '[ş]emsiye', 'шэмсийе', 'зонт', '☂️', 'k')}${row('ş', '[ş]eker', 'шэкэр', 'сахар, конфета', '🍬', 'k')}${row('j', '[j]ilet', 'жилет', 'бритва', '🪒')}
<div class="card" style="padding:13px 18px"><b>Хвостик решает</b>${pairs([['acı', 'аджы', 'боль', 'açı', 'ачы', 'угол'], ['kas', 'кас', 'мышца', 'kaş', 'каш', 'бровь']])}</div></div>`);

pg(`${arcs}<h2>H, y и r</h2><p>Знакомые буквы, но у каждой есть своя привычка.</p><div class="fill">
${row('h', '[h]ava', 'хава', 'погода, воздух', '🌤️')}${row('h', 'saba[h]', 'сабах, слышно в конце', 'утро', '🌅')}${row('y', '[y]ıldız', 'йылдыз', 'звезда', '⭐', 'k')}${row('y', '[y]umurta', 'юмурта', 'яйцо', '🥚', 'k')}${row('r', 'bi[r]', 'бир, в конце "р" чуть шипит', 'один', '1️⃣')}
<div class="card" style="padding:13px 18px"><b>H не пропускай</b><span class="sm" style="margin-top:3px">Merhaba: <span class="say">мэрхаба</span>. Выдохни h легко, мягче русского "х".</span></div>
<div class="card" style="padding:13px 18px"><b>Y перед гласной</b><span class="sm" style="margin-top:3px">ya, yo, yu похожи на наши я, ё, ю: yol <span class="say">ёл</span>, дорога. А yı и yi звучат как "йы" и "йи".</span></div></div>`, 'nt');

pg(`<h2>Долгие гласные</h2><p>Обычно турецкие гласные короткие. Тянем в трёх случаях.</p><div class="fill">
<div class="card"><b>1. После гласной стоит ğ</b><span class="sm">dağ <span class="say">даа</span>, гора. Çığ <span class="say">чыы</span>, лавина.</span></div>
<div class="card" style="padding:13px 16px"><b>2. Две гласные подряд</b><div style="display:flex;gap:10px;margin-top:7px">${[['saat', '🕐', 'саат', 'час, часы'], ['maaş', '💵', 'мааш', 'зарплата']].map(([w, e, r, t]) => `<div style="flex:1;display:flex;gap:11px;align-items:center;font-size:15px;line-height:1.25">${E(e, 46)}<span><b style="font-size:17px">${w}</b><br><span class="say">${r}</span><br>${t}</span></div>`).join('')}</div></div>
<div class="card" style="padding:13px 16px"><b>3. Над гласной стоит крышечка ^</b><span class="sm" style="margin-top:2px">После k, g и l она ещё и смягчает согласную: кя, гя, ля.</span><div style="display:flex;gap:10px;margin-top:9px">${[['kâğıt', '📄', 'кя-ыт', 'бумага'], ['rüzgâr', '🌬️', 'рюзгяр', 'ветер']].map(([w, e, r, t]) => `<div style="flex:1;display:flex;gap:11px;align-items:center;font-size:15px;line-height:1.25">${E(e, 46)}<span><b style="font-size:17px">${w}</b><br><span class="say">${r}</span><br>${t}</span></div>`).join('')}</div></div>
<div class="card" style="padding:14px 18px"><b>Крышечка меняет смысл</b>${pairs([['kar', 'кар', 'снег', 'kâr', 'кяр', 'прибыль'], ['hala', 'хала', 'сестра отца', 'hâlâ', 'хааляа', 'всё ещё']])}</div>
<div class="card" style="padding:12px 18px;font-size:15px;line-height:1.4">В сообщениях крышечку часто не ставят. Тогда выручает смысл фразы.</div></div>`);

const up = t => t.replace(/\[(.+?)\]/g, '<b>$1</b>');
pg(`${arcs}<h2>Ударение почти всегда в&nbsp;конце</h2><p>Обычное турецкое слово ударяем на последний слог.</p><div class="fill">
<div class="card" style="padding:14px 16px"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${[['ki[TAP]', '📕', 'книга'], ['ara[BA]', '🚗', 'машина'], ['o[KUL]', '🏫', 'школа']].map(([w, e, t]) => `<div style="text-align:center;font-size:15px">${E(e, 50).replace('<img', '<img style="margin:0 auto 4px"')}<span class="st" style="font-size:18px">${up(w)}</span><br>${t}</div>`).join('')}</div></div>
<div class="card"><b>Слово растёт, ударение едет в конец</b><div class="st" style="line-height:1.62;margin-top:7px">${up('ki[TAP]')} <span class="ru" style="display:inline">книга</span><br>${up('kitap[LAR]')} <span class="ru" style="display:inline">книги</span><br>${up('kitapla[RIM]')} <span class="ru" style="display:inline">мои книги</span><br>${up('kitaplarım[DA]')} <span class="ru" style="display:inline">в моих книгах</span></div></div>
<div class="card"><b>Как поймать ритм</b><span class="sm">Читай ровно, как считаешь шаги, и чуть поднимай голос на последнем слоге. Глотать гласные, как в русском, нельзя: каждая звучит полностью.</span></div>
<div class="card" style="background:var(--g);color:#fff;font-size:16px;line-height:1.4">Хлопни в ладоши на последнем слоге: ara<b style="color:#fff">BA</b>, ki<b style="color:#fff">TAP</b>, o<b style="color:#fff">KUL</b>.</div></div>`, 'nt');

// реклама 1
pg(`<h2>А теперь то&nbsp;же самое по&nbsp;порядку</h2><p>Грамматика в Alterna тоже начинается с чтения: алфавит, гласные и согласные, ударение в словах.</p>
<div style="flex:1;position:relative"><div class="abs" style="left:24px;top:2px;width:302px">${A('assets/img/ipad-grammar.webp', 'width:100%')}</div>${coin('sh', 128, 'left:-38px;bottom:20px')}${coin('oe', 112, 'right:-30px;top:92px')}</div>
<div style="display:flex;gap:10px;margin:0 0 12px">${[['128', 'гайдов по грамматике'], ['131', 'блок лексики с чтением кириллицей']].map(([a, b]) => `<div style="flex:1;background:#0F2527;border-radius:16px;padding:10px 14px;line-height:1.25;font-size:14.5px"><b style="font-size:26px;color:#fff;display:block">${a}</b>${b}</div>`).join('')}</div>${btn('Посмотреть, что внутри', DEMO)}`, 'gn');

pg(`<h2>Когда ударение уходит вперёд</h2><p>Исключений немного, и все они на слуху.</p><div class="fill">
<div class="card"><b>Города и страны</b><div class="st">${up('İs[TAN]bul')}, ${up('[AN]kara')}, ${up('[İZ]mir')}, ${up('An[TAL]ya')}, ${up('[TÜR]kiye')}</div></div>
<div class="card"><b>Отрицание -ma и -me</b><span class="sm" style="margin-top:2px">Ударяем слог перед ним</span><div class="st">${up('[GEL]me')} <span class="ru" style="display:inline">не приходи</span><br>${up('[YAP]ma')} <span class="ru" style="display:inline">не делай</span><br>${up('[GEL]medi')} <span class="ru" style="display:inline">он не пришёл</span></div></div>
<div class="card"><b>Вопрос с mı, mi, mu, mü</b><span class="sm" style="margin-top:2px">Частица всегда без ударения</span><div class="st">${up('gel[Dİ] mi?')} <span class="ru" style="display:inline">он пришёл?</span></div></div>
<div class="card"><b>Частые слова, которые стоит запомнить</b><div class="st">${up('[ŞİM]di')} <span class="ru" style="display:inline">сейчас</span>, ${up('[BEL]ki')} <span class="ru" style="display:inline">может быть</span>, ${up('[NA]sıl')} <span class="ru" style="display:inline">как</span>, ${up('lo[KAN]ta')} <span class="ru" style="display:inline">столовая</span></div></div>
<div class="card" style="background:#187575;color:#e9f7f6;font-size:16px;line-height:1.4">Сравни: <b style="color:#fff">YAP</b>ma не делай, yap<b style="color:#fff">MA</b> çiçek искусственный цветок.</div></div>`);

pg(`${arcs}<h2>Двойные согласные</h2><p>Обе буквы звучат: чуть задержись на согласной, как в русском "ванна".</p><div class="fill">
${row('nn', 'a[nn]e', 'аннэ', 'мама', '👩')}${row('kk', 'di[kk]at', 'диккат', 'внимание', '⚠️')}${row('kk', 'ba[kk]al', 'баккал', 'продуктовая лавка', '🏪')}${row('kk', 'teşe[kk]ür', 'тэшэккюр', 'благодарность', '🙏')}${row('bb', 'muha[bb]et', 'мухаббэт', 'душевный разговор', '💬', 'k')}
<div class="card" style="padding:14px 18px"><b>Задержка меняет слово</b>${pairs([['eli', 'эли', 'его рука', 'elli', 'элли', 'пятьдесят'], ['beli', 'бэли', 'его поясница', 'belli', 'бэлли', 'ясно, видно']])}</div></div>`, 'nt');

pg(`<h2>Слитное чтение</h2><p>Если слово кончается на согласную, а следующее начинается с гласной, они склеиваются.</p><div class="fill">
${[['📕', 'Kita[p] [a]ldım.', 'китапалдым', 'Я купил книгу'], ['👍', 'Ço[k] [i]yi.', 'чокийи', 'Очень хорошо'], ['🌙', 'Akşa[m] [o]ldu.', 'акшамолду', 'Наступил вечер'], ['🏠', 'Be[n] [e]vdeyim.', 'бэнэвдэйим', 'Я дома']].map(([e, d, s, r]) => `<div class="card" style="display:flex;gap:14px;align-items:center;padding:13px 16px">${E(e, 50)}<div><span class="de" style="font-size:19px">${hl(d)}</span><span class="ru"><span class="say">${s}</span></span><span class="ru">${r}</span></div></div>`).join('')}
<div class="card" style="position:relative;padding-right:112px"><b>Где не склеиваем</b><span class="sm">На паузе и на запятой: Hayır, istemiyorum. Нет, не хочу.</span><div class="abs" style="right:6px;top:4px;width:98px">${A('assets/img/coin-ch.webp', 'width:100%')}</div></div>
<div class="card" style="padding:13px 18px;font-size:15.5px;line-height:1.42">Поэтому беглая речь кажется сплошной. Ищи глазами границу слов, а голосом её не делай.</div></div>`);

const TR = [['güneş', '🌞', 'гюнэш', 'солнце', 'ü, ş'], ['çilek', '🍓', 'чилек', 'клубника', 'ç'], ['uçak', '✈️', 'учак', 'самолёт', 'ç'], ['köprü', '🌉', 'кёпрю', 'мост', 'ö, ü'], ['kuğu', '🦢', 'ку-у', 'лебедь', 'ğ'], ['cüzdan', '👛', 'джюздан', 'кошелёк', 'c, ü'], ['ayakkabı', '👞', 'аяккабы', 'обувь', 'y, kk, ı'], ['öğrenci', '🎓', 'ööрэнджи', 'ученик', 'ö, ğ, c'], ['pencere', '🪟', 'пэнджэрэ', 'окно', 'c'], ['yıldırım', '⚡', 'йылдырым', 'молния', 'y, ı']];
pg(`${arcs}<h2>Прочитай вслух</h2><p>Десять слов на всё, что ты уже знаешь. Ответы на следующей странице.</p><div class="wg" style="gap:9px">${TR.map(([w, e]) => `<div class="wc" style="flex-direction:column;justify-content:center;gap:5px;padding:6px">${E(e, 58)}<span class="de" style="font-size:18px">${w}</span></div>`).join('')}</div>`, 'nt');
pg(`<h2>Как это звучит</h2><p>Сверь с тем, что получилось. Справа буквы, на которые стоило смотреть.</p><div class="fill" style="gap:6px">${TR.map(([w, e, s, r, p]) => `<div class="row" style="padding:6px 14px">${E(e, 40)}<div style="line-height:1.25"><span class="de" style="font-size:17px">${w}</span><span class="ru"><span class="say">${s}</span>, ${r}</span></div><span style="font-size:15px;line-height:1.25;color:var(--rd);font-weight:500;text-align:right">${p}</span></div>`).join('')}</div>`);
pg(`<h2>Скороговорки</h2><p>Сначала медленно, потом быстрее. Запиши себя на телефон и сравни через неделю.</p><div class="fill">
${[['💈', 'Bir berber bir berbere gel beraber bir berber dükkânı açalım demiş.', 'Один парикмахер сказал другому: давай вместе откроем парикмахерскую', 'b, r и â'], ['🏖️', 'Şu köşe yaz köşesi, şu köşe kış köşesi.', 'Вон тот угол летний, а вон тот угол зимний', 'ş, ö и ı'], ['🦅', 'Kartal kalkar, dal sarkar; dal sarkar, kartal kalkar.', 'Орёл взлетает, ветка свисает; ветка свисает, орёл взлетает', 'k, l и r']].map(([e, d, r, t]) => `<div class="card" style="display:flex;gap:14px;align-items:center;padding:18px">${E(e, 60)}<div><span class="de" style="font-size:18px">${d}</span><span class="ru" style="margin-top:5px">${r}</span><span class="say" style="font-size:14px">Тренирует: ${t}</span></div></div>`).join('')}
<div class="card" style="background:#187575;color:#e9f7f6;font-size:16px;line-height:1.42">Язык запнулся на середине? Вернись на два слова назад и пройди это место трижды, медленно.</div></div>`);

pg(`${arcs}<h2>Читать умеешь. Дальше нужна карта</h2><p>В Alterna путь от алфавита до C1 разложен по модулям. Открываешь модуль, проходишь тему, ставишь галочку.</p>
<div style="position:relative;height:228px;margin:0 -20px"><div class="abs" style="left:14px;top:0;width:362px">${A('assets/img/mac-talk.webp', 'width:100%')}</div></div>
<div class="fill" style="margin-top:8px">${[['map-trifold', 'Карты A0-A2 и B1-C1', 'Темы идут по порядку, модуль за модулем'], ['storefront', 'Ситуации из жизни', 'Врач, аптека, касса, возврат, страховая'], ['cards', '109 тренажёров', 'Карточки, проверка и пары для слов']].map(([i, t, d]) => `<div class="row"><span class="ic">${I(i, 'fill')}</span><div><b>${t}</b><span class="ru">${d}</span></div></div>`).join('')}</div>
<div style="margin-top:12px">${btn('Получить доступ', BUY)}</div>`, 'nt');

raw('gn', `${logo('big')}
<h2 style="margin-top:20px;font-size:32px">Весь турецкий<br>за 30 €</h2><p style="margin:6px 0 14px">Один платёж, доступ навсегда, обе части вместе: A0-A2 и B1-C1</p>
<div class="card" style="--card:#fff;--ink:#1D2427;--mute:#5d666a;padding:16px 20px"><b style="font-size:18px">Что входит</b>${li('Дорожные карты по модулям', '128 гайдов по грамматике', '131 блок лексики по темам', '109 интерактивных тренажёров', '32 блока к экзаменам A1-C1', '1716 фильмов, книг, подкастов')}</div>
<div style="margin-top:14px">${btn('Перейти к цене и оплате', BUY)}</div>
<div class="rows" style="margin-top:14px;--card:#268888"><a class="row" href="${TG}">${E('📣', 40)}<div><b>Канал Тимура</b><span class="ru">Telegram</span></div></a><a class="row" href="${WA}">${E('💬', 40)}<div><b>Задать вопрос Тимуру</b><span class="ru">WhatsApp</span></div></a></div>
${coin('ii', 150, 'left:-24px;bottom:-48px')}${coin('ue', 122, 'right:-12px;bottom:-34px')}`);
export default { title: 'Читаем по-турецки с первого дня', html: doc('Читаем по-турецки с первого дня. Alterna', css, pages), pages: n };
