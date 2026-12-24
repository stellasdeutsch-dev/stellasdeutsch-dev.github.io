import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
const S = 'dias-chtenie', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo';
const WA = 'https://wa.me/message/IX7YNJVXVIL4I1', IG = 'https://www.instagram.com/dias.english/';
const face = n => `@font-face{font-family:GE;src:url(file://${ROOT}/${S}/assets/fonts/geologica-${n}.woff2);font-weight:100 900;unicode-range:${n === 'cyrillic' ? 'U+0301,U+0400-045F,U+2116' : 'U+0000-00FF,U+0131,U+2000-206F,U+20AC'}}`;
const css = `
${face('cyrillic')}${face('latin')}
:root{--g:#2447F9;--gd:#1B38CC;--ink:#15171C;--mute:#5b606d;--card:#fff;--r:18px}
body{font:300 16.5px/1.48 GE;color:#5b606d}b{font-weight:600;color:var(--ink)}
.pg{background:#F5F6FA}.nt{background:#15171C;color:#c5c9d3;--ink:#fff;--mute:#adb2bf;--card:#22252D}.gn{background:#2447F9;color:#eef1ff;--ink:#fff;--mute:#e3e8ff}
h1,h2{font-weight:600;color:var(--ink);letter-spacing:-.012em}h2{font-size:29px;line-height:1.14}h2+p{margin:9px 0 14px}
.pf{color:var(--mute)}.gn .pf{color:#e3e8ff}
.logo{display:flex;align-items:center;gap:8px;font-weight:600;color:var(--ink);font-size:14.5px;letter-spacing:-.01em}.logo i{font-style:normal;font-weight:700;display:grid;place-items:center;width:24px;height:24px;border-radius:7px;background:#15171C;color:#fff;font-size:14px}.nt .logo i,.gn .logo i{background:#fff;color:#15171C}
.logo.big{font-size:20px;gap:11px}.logo.big i{width:38px;height:38px;border-radius:11px;font-size:22px}
.sound{font-weight:600;font-size:23px;line-height:1;min-width:66px;padding:12px 8px;border-radius:12px;background:var(--g);color:#fff;text-align:center;flex:none}
.sound.k{background:#15171C}.nt .sound.k{background:#fff;color:#15171C}
.row{padding:10px 13px}.de b{color:var(--g)}.nt .de b,.nt .g{color:#8FA3FF}
.say{color:var(--gd);font-weight:500}.nt .say{color:#8FA3FF}.gn .g{color:#fff}
.btn{display:flex;align-items:center;justify-content:center;min-height:60px;border-radius:10px;background:var(--g);color:#fff;font-weight:600;font-size:18px}.gn .btn{background:#15171C}
.card{background:var(--card);border-radius:22px;padding:16px 18px;color:var(--mute)}.sm{font-size:15.5px;line-height:1.42;display:block;margin-top:5px}
.al{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;flex:1}.al div{background:#fff;border-radius:13px;display:grid;place-content:center;text-align:center;line-height:1.1}.al b{font-size:24px;font-weight:600}.al span{font-size:14px;margin-top:3px}.al .u{background:var(--g)}.al .u b,.al .u span{color:#fff}
.ic{width:44px;height:44px;border-radius:12px;background:var(--g);color:#fff;display:grid;place-items:center;font-size:24px;flex:none}
.tl li{display:flex;gap:12px;align-items:center;color:var(--ink);font-weight:400;line-height:1.3;padding:6px 0}.tl .t{width:26px;height:26px;border-radius:7px;background:var(--g);color:#fff;display:grid;place-items:center;font-size:15px;flex:none}
.toc a{display:flex;align-items:center;background:#22252D;border-radius:14px;color:#fff;font-weight:500;font-size:14.5px;line-height:1.2;gap:9px;padding:6px 10px 6px 7px}.toc .ic{width:42px;height:38px;font-size:18px;font-weight:600;border-radius:10px}.toc span:last-child{margin-left:auto;color:#8FA3FF}
.tri{display:flex;gap:10px;margin-top:9px}.tri>div{flex:1;text-align:center;font-size:15px;line-height:1.3}.tri img{margin:0 auto 3px}.tri b{font-size:17px}
.st{font-size:19px;margin-top:5px;color:var(--ink);font-weight:400}.st b{color:var(--gd)}
.score{background:#fff;color:#5b606d;border-radius:18px;padding:11px 18px 11px 11px;display:flex;align-items:center;gap:13px;line-height:1.2;box-shadow:0 14px 34px rgba(8,16,70,.35)}.score img{border-radius:50%;object-fit:cover}.score b{display:block;font-size:26px;color:#15171C;letter-spacing:-.02em;line-height:1.1}
`;
let n = 0; const pages = [], raw = (cls, inner) => { n++; pages.push(`<section class="pg ${cls}" id="p${n}">${inner}</section>`); };
const logo = (big = '') => `<a class="logo ${big}" href="${URL}"><i>D</i><span>Dias English</span></a>`;
const pg = (inner, cls = '') => raw(cls, inner + `<div class="pf">${logo()}<span>${n + 1}</span></div>`);
const coin = (c, w, st) => `<div class="abs" style="width:${w}px;${st}">${A(`assets/img/coin-${c}.webp`, 'width:100%')}</div>`;
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
const li = (...x) => `<ul class="tl">${x.map(t => `<li><span class="t">${I('check', 'bold')}</span><span>${t}</span></li>`).join('')}</ul>`;
const hl = w => w.replace(/\[(.+?)\]/g, '<b>$1</b>');
// строка: сочетание, слово с выделением в [скобках], чтение, перевод, картинка
const row = (s, w, say, ru, e, k = '') => `<div class="row"><span class="sound ${k}">${s}</span><div><span class="de">${hl(w)}</span><span class="ru"><span class="say">${say}</span>, ${ru}</span></div>${e ? E(e, 46) : ''}</div>`;
const tri = x => `<div class="tri">${x.map(([w, e, r, t]) => `<div>${E(e, 48)}<b>${w}</b><br><span class="say">${r}</span>${t ? `<br>${t}` : ''}</div>`).join('')}</div>`;
const arcs = `<svg class="bg" viewBox="0 0 390 844" fill="none" stroke="#4B68FF" stroke-opacity=".16" stroke-width="20">${[70, 130, 190, 250, 310].map(r => `<circle cx="350" cy="120" r="${r}" stroke-dasharray="${r * 3} ${r}"/>`).join('')}</svg>`;

raw('nt', `${arcs}${logo('big')}
<h1 style="font-size:43px;line-height:1.06;margin-top:34px">Читаем<br>по-английски<br><span class="g">с первого дня</span></h1>
<p style="font-size:18px;margin-top:16px;max-width:330px">Главные правила чтения: алфавит, сочетания букв, немые буквы, ударение и скороговорки</p>
${coin('oo', 214, 'left:-28px;top:404px')}${coin('ph', 222, 'right:-34px;top:366px')}${coin('th', 244, 'left:82px;top:572px')}${coin('kn', 112, 'right:-8px;top:640px')}`);

pg(`${arcs}<h2>Правил немного, слов тысячи</h2><p>Английские буквы ведут себя хитро, но у них есть привычки. Выучи привычки, и новое слово прочитаешь без словаря.</p>
<div class="card" style="display:flex;gap:14px;align-items:center;margin-bottom:14px;padding:13px 16px">${E('💬', 46)}<span style="font-size:15px;line-height:1.4">Русские буквы здесь для старта, точный звук даст озвучка. Две гласные подряд: тяни, <span class="say">трии</span>. Произношение британское.</span></div>
<div class="toc fill" style="gap:8px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr))">${[['Aa', 'Алфавит', 3], ['-e', 'Слоги и немая e', 4], ['th', 'Два звука th', 5], ['sh', 'Sh, ch, ph, ng', 6], ['ea', 'Oo, ee, ea', 7], ['wh', 'Igh, w, wh', 8], ['kn', 'Немые буквы', 9], ['-ed', 'Окончания -tion и -ed', 11], ['!', 'Ударение', 13], ['ough', 'Слова-обманки', 14], ['1-10', 'Тренировка', 15], ['She', 'Скоро&shy;говорки', 17]].map(([a, t, p]) => `<a href="#p${p}"><span class="ic"${a.length > 3 ? ' style="font-size:14px"' : ''}>${a}</span>${t}<span>${p}</span></a>`).join('')}</div>`, 'nt');

const AB = [['A', 'эй'], ['B', 'би'], ['C', 'си'], ['D', 'ди'], ['E', 'и'], ['F', 'эф'], ['G', 'джи'], ['H', 'эйч'], ['I', 'ай'], ['J', 'джей'], ['K', 'кей'], ['L', 'эл'], ['M', 'эм'], ['N', 'эн'], ['O', 'оу'], ['P', 'пи'], ['Q', 'кью'], ['R', 'аа'], ['S', 'эс'], ['T', 'ти'], ['U', 'ю'], ['V', 'ви'], ['W', 'дабл-ю'], ['X', 'экс'], ['Y', 'уай'], ['Z', 'зед'], ['@', 'эт'], ['.', 'дот'], ['-', 'дэш'], ['_', 'андэ-<br>скоо']];
pg(`<h2>Алфавит</h2><p>26 букв. Так их называют, когда диктуют имя. Синим знаки, без которых не продиктовать почту.</p>
<div class="al">${AB.map(([a, r], i) => `<div class="${i > 25 ? 'u' : ''}"><b>${a}</b><span>${r}</span></div>`).join('')}</div>
<div class="card" style="margin-top:12px;padding:12px 16px;font-size:15.5px;line-height:1.4"><b>How do you spell that?</b><br><span class="say">хау ду ю спэл thэт</span>, как это пишется? В США Z называют <span class="say">зи</span>, а R звучит как <span class="say">ар</span>.</div>`);

pg(`${arcs}<h2>Слоги и немая e</h2><p>Гласная читается коротко или так, как её зовут в алфавите.</p><div class="fill" style="gap:10px">
<div class="card" style="padding:14px 16px"><table class="tb" style="font-size:15.5px;table-layout:fixed"><tr><th style="padding:0 0 6px;width:30px"></th><th style="padding:0 0 6px">Закрытый</th><th style="padding:0 0 6px">Открытый</th><th style="padding:0 0 6px">С немой e</th></tr>${[['A', 'cat', 'кэт', 'paper', 'пэйпэ', 'cake', 'кэйк'], ['E', 'pen', 'пэн', 'me', 'мии', 'these', 'thииз'], ['I', 'sit', 'сит', 'hi', 'хай', 'bike', 'байк'], ['O', 'hot', 'хот', 'go', 'гоу', 'home', 'хоум'], ['U', 'cup', 'кап', 'music', 'мьюзик', 'cute', 'кьют']].map(r => `<tr><td style="padding:5px 0"><b class="g">${r[0]}</b></td>${[1, 3, 5].map(i => `<td style="padding:5px 0;line-height:1.2"><b>${r[i]}</b><br><span class="say">${r[i + 1]}</span></td>`).join('')}</tr>`).join('')}</table></div>
<div class="card" style="padding:14px 16px"><b>Как отличить</b><span class="sm">Слог кончается на согласную: гласная короткая. На гласную: звучит её имя. Если в конце стоит e, сама она молчит, а гласная перед ней называет своё имя.</span></div>
<div class="card" style="padding:12px 16px"><b>Одна буква, и слово другое</b><div class="tri">${[['cap', '🧢', 'кэп', 'cape', '🦸', 'кэйп'], ['kit', '🧰', 'кит', 'kite', '🪁', 'кайт'], ['cub', '🐻', 'каб', 'cube', '🧊', 'кьюб']].map(([a, e, r, b, f, q]) => `<div><div style="display:flex;justify-content:center;gap:6px">${E(e, 34).replace('<img', '<img style="margin:0"')}${E(f, 34).replace('<img', '<img style="margin:0"')}</div><b>${a}</b> <span class="say">${r}</span><br><b class="g">${b}</b> <span class="say">${q}</span></div>`).join('')}</div></div></div>`, 'nt');

pg(`<h2>Th: два звука</h2><p>Кончик языка между зубами. Один звук глухой, другой с голосом. В подсказках th остаётся латиницей.</p><div class="fill">
${row('th', '[th]ree', 'thрии', 'три', '3️⃣')}${row('th', 'too[th]', 'тууth', 'зуб', '🦷')}${row('th', 'ba[th]', 'бааth', 'ванна', '🛁')}${row('th', 'mo[th]er', 'маthэ, с голосом', 'мама', '👩', 'k')}${row('th', 'wea[th]er', 'уэthэ, с голосом', 'погода', '⛅', 'k')}
<div class="card" style="position:relative;padding-right:118px"><b>Не заменяй на "с"</b><span class="sm"><b>think</b> думать, <b>sink</b> раковина. <b>Mouth</b> рот, <b>mouse</b> мышь.</span><div class="abs" style="right:8px;top:4px;width:104px">${A('assets/img/coin-th.webp', 'width:100%')}</div></div>
<div class="card" style="padding:13px 18px"><b>Где голос нужен</b><span class="sm" style="margin-top:3px">В коротких частых словах: the, this, that, they, there, then.</span></div></div>`);

pg(`${arcs}<h2>Sh, ch, ph и ng</h2><p>Две буквы читаются как один звук.</p><div class="fill">
${row('sh', '[sh]ip', 'шип', 'корабль', '🚢')}${row('ch', '[ch]eese', 'чииз', 'сыр', '🧀')}${row('tch', 'wa[tch]', 'уоч', 'часы на руке', '⌚', 'k')}${row('ph', 'ele[ph]ant', 'элифэнт', 'слон', '🐘')}${row('ng', 'ri[ng]', 'рин, "н" в нос, без "г"', 'кольцо', '💍')}${row('nk', 'dri[nk]', 'дринк, "н" в нос', 'напиток', '🥤', 'k')}
<div class="card" style="padding:13px 18px"><b>У ch есть запасные чтения</b><span class="sm" style="margin-top:3px"><b>school</b> <span class="say">скуул</span>, школа. <b>Chef</b> <span class="say">шэф</span>, повар.</span></div></div>`, 'nt');

pg(`<h2>Oo, ee и ea</h2><p>Две гласные вместе чаще дают один звук.</p><div class="fill">
${row('oo', 'm[oo]n', 'муун, тянем', 'луна', '🌙')}${row('oo', 'b[oo]k', 'бук, коротко', 'книга', '📖', 'k')}${row('ee', 'tr[ee]', 'трии', 'дерево', '🌳')}${row('ea', 't[ea]', 'тии', 'чай', '🍵')}${row('ea', 'br[ea]d', 'брэд', 'хлеб', '🍞', 'k')}
<div class="card" style="position:relative;padding-right:116px"><b>Как запомнить oo</b><span class="sm">Перед k звук короткий: look, cook, book. В остальных словах чаще длинный: food, school.</span><div class="abs" style="right:6px;top:16px;width:104px">${A('assets/img/coin-oo.webp', 'width:100%')}</div></div>
<div class="card" style="padding:13px 18px"><b>Длина меняет слово</b><span class="sm" style="margin-top:3px"><b>sheep</b> <span class="say">шиип</span>, овца. <b>Ship</b> <span class="say">шип</span>, корабль.</span></div></div>`);

pg(`${arcs}<h2>Igh, w и wh</h2><p>Igh почти всегда "ай". Для w сложи губы трубочкой, будто хочешь сказать "у".</p><div class="fill">
${row('igh', 'n[igh]t', 'найт', 'ночь', '🌃')}${row('igh', 'l[igh]t', 'лайт', 'свет', '💡')}${row('w', '[w]indow', 'уиндоу', 'окно', '🪟')}${row('w', '[w]inter', 'уинтэ', 'зима', '❄️')}${row('wh', '[wh]ale', 'уэйл', 'кит', '🐋')}
<div class="card" style="padding:13px 18px"><b>Wh перед o читается как "х"</b><span class="sm" style="margin-top:3px"><b>who</b> <span class="say">хуу</span>, кто. <b>Whole</b> <span class="say">хоул</span>, целый.</span></div>
<div class="card" style="padding:13px 18px"><b>W и v путать нельзя</b><span class="sm" style="margin-top:3px"><b>west</b> <span class="say">уэст</span>, запад. <b>Vest</b> <span class="say">вэст</span>, майка. Для v верхние зубы касаются губы.</span></div></div>`, 'nt');

pg(`<h2>Буквы, которые молчат</h2><p>Пишем все, а читаем не все.</p><div class="fill">
${row('kn', '[k]nife', 'найф', 'нож', '🔪')}${row('kn', '[k]nee', 'нии', 'колено', '🦵')}${row('wr', '[w]rite', 'райт', 'писать', '✍️')}${row('mb', 'thum[b]', 'thам', 'большой палец', '👍')}${row('mb', 'lam[b]', 'лэм', 'ягнёнок', '🐑')}${row('st', 'cas[t]le', 'каасл', 'замок', '🏰', 'k')}${row('isl', 'i[s]land', 'айлэнд', 'остров', '🏝️', 'k')}
<div class="card" style="padding:12px 18px;font-size:15.5px;line-height:1.4">Синим выделена буква, которую не произносим. K молчит перед n, w молчит перед r, b молчит после m в конце слова.</div></div>`);

// реклама 1: гайды о чтении и балл Диаса
pg(`<h2>А теперь то&nbsp;же самое по&nbsp;порядку</h2><p>Первые гайды в Dias English тоже о чтении: алфавит, немые буквы, дифтонги и ударения.</p>
<div style="flex:1;position:relative"><div class="abs" style="left:-62px;top:0;width:500px">${A('assets/img/mac-grammar.webp', 'width:100%')}</div>${coin('sh', 112, 'right:-30px;bottom:0')}
<div class="abs score" style="left:0;bottom:16px">${A('assets/img/dias-face.webp', 'width:66px;height:66px')}<div><b>IELTS 7.5</b><span style="font-size:15px">балл Диаса, автора курса</span></div></div></div>
<div style="display:flex;gap:10px;margin-bottom:12px">${[['210+', 'гайдов по грамматике'], ['170+', 'гайдов по лексике с озвучкой']].map(([a, b]) => `<div style="flex:1;background:#15171C;border-radius:16px;padding:10px 14px;line-height:1.25;font-size:14.5px"><b style="font-size:26px;color:#fff;display:block">${a}</b>${b}</div>`).join('')}</div>${btn('Посмотреть, что внутри', DEMO)}`, 'gn');

pg(`${arcs}<h2>-tion и его соседи</h2><p>Эти окончания не читают по буквам, их запоминают целиком.</p><div class="fill">
${row('-tion', 'sta[tion]', 'стэйшн', 'станция', '🚉')}${row('-stion', 'que[stion]', 'куэсчн', 'вопрос', '❓', 'k')}${row('-sion', 'televi[sion]', 'тэливижн', 'телевизор', '📺')}${row('-cian', 'musi[cian]', 'мьюзишн', 'музыкант', '🎻')}${row('-ture', 'pic[ture]', 'пикчэ', 'картина', '🖼️')}${row('-ous', 'fam[ous]', 'фэймэс', 'знаменитый', '🌟', 'k')}
<div class="card" style="padding:13px 18px"><b>Ударение рядом</b><span class="sm" style="margin-top:3px">Перед -tion и -cian стоит ударный слог: <b>sta</b>tion, mu<b>si</b>cian. А вот <b>te</b>levision с ударением в начале.</span></div></div>`.replace(/class="sound( k)?">(-\w+)/g, 'class="sound$1" style="font-size:18px;min-width:74px">$2'), 'nt');

pg(`<h2>-ed: три чтения</h2><p>Окончание прошедшего времени. Смотри на звук перед ним.</p><div class="fill">
<div class="card"><b>После глухих звуков: "т"</b><span class="sm" style="margin-top:2px">p, k, f, s, sh, ch</span>${tri([['watched', '📺', 'уочт', 'смотрел'], ['cooked', '🍳', 'кукт', 'готовил'], ['helped', '🤝', 'хэлпт', 'помог']])}</div>
<div class="card"><b>После звонких и гласных: "д"</b><span class="sm" style="margin-top:2px">b, g, l, m, n, r, v, z и любая гласная</span>${tri([['played', '⚽', 'плэйд', 'играл'], ['opened', '🚪', 'оупэнд', 'открыл'], ['called', '📞', 'коолд', 'позвонил']])}</div>
<div class="card"><b>После t и d: "ид"</b><span class="sm" style="margin-top:2px">Только здесь появляется лишний слог</span>${tri([['wanted', '🎁', 'уонтид', 'хотел'], ['started', '🏁', 'стаатид', 'начал'], ['needed', '🆘', 'ниидид', 'нуждался']])}</div></div>`);

const up = t => t.replace(/\[(.+?)\]/g, '<b>$1</b>');
pg(`${arcs}<h2>Куда падает ударение</h2><p>Общего правила нет, зато есть подсказки, которые работают чаще всего.</p><div class="fill">
<div class="card"><b>Предмет из двух слогов: первый</b><div class="st">${up('[TA]ble, [WIN]dow, [DOC]tor')}</div></div>
<div class="card"><b>Глагол из двух слогов: часто второй</b><div class="st">${up('be[GIN], for[GET], de[CIDE]')}</div></div>
<div class="card"><b>Слово из двух слов: первая часть</b><div class="st">${up('[TOOTH]brush, [NOTE]book')}</div></div>
<div class="card"><b>Слог перед -tion, -ic и -ity</b><div class="st">${up('infor[MA]tion, dra[MA]tic, a[BI]lity')}</div></div>
<div class="card" style="padding:14px 18px"><b>Ударение меняет слово</b><table class="tb" style="margin-top:3px;font-size:16px">${[['[REC]ord', 'запись', 're[CORD]', 'записать'], ['[PRE]sent', 'подарок', 'pre[SENT]', 'представить']].map(r => `<tr><td style="padding:5px 0;font-weight:400" class="st1">${up(r[0])}<br><span style="color:var(--mute);font-size:15px;font-weight:300">${r[1]}</span></td><td style="padding:5px 0;font-weight:400" class="st1">${up(r[2])}<br><span style="color:var(--mute);font-size:15px;font-weight:300">${r[3]}</span></td></tr>`).join('')}</table></div></div><style>.nt .st b,.nt .st1 b{color:#8FA3FF}</style>`, 'nt');

pg(`<h2>Слова-обманки</h2><p>Одно и то же ough каждый раз звучит иначе. Правила нет, учим списком.</p><div class="fill">
<div class="card" style="padding:12px 18px"><table class="tb" style="font-size:16px">${[['though', 'thоу, с голосом', 'хотя'], ['through', 'thруу', 'через'], ['tough', 'таф', 'трудный'], ['cough', 'коф', 'кашель'], ['thought', 'thоот', 'мысль'], ['bough', 'бау', 'ветка']].map(r => `<tr><td style="padding:6px 0;width:98px"><b>${r[0]}</b></td><td style="padding:6px 0" class="say">${r[1]}</td><td style="padding:6px 0;text-align:right;color:var(--mute)">${r[2]}</td></tr>`).join('')}</table></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">${[['one', '1️⃣', 'уан', 'один'], ['women', '👭', 'уимин', 'женщины'], ['busy', '🐝', 'бизи', 'занятый'], ['iron', '👕', 'айэн', 'утюг'], ['blood', '🩸', 'блад', 'кровь'], ['heart', '❤️', 'хаат', 'сердце']].map(([w, e, r, t]) => `<div class="wc">${E(e, 40)}<div style="line-height:1.25"><span class="de">${w}</span><span class="ru"><span class="say">${r}</span><br>${t}</span></div></div>`).join('')}</div>
<div class="card" style="padding:13px 18px;font-size:15.5px;line-height:1.42;background:var(--g);color:#fff">Запомни фразу целиком: <b style="color:#fff">It was tough, though I got through.</b> Было трудно, но у меня получилось.</div></div>`);

const TR = [['toothbrush', '🪥', 'туутhбраш', 'зубная щётка', 'oo, th, sh'], ['dolphin', '🐬', 'долфин', 'дельфин', 'ph'], ['queen', '👸', 'куиин', 'королева', 'qu, ee'], ['wheel', '🛞', 'уиил', 'колесо', 'wh, ee'], ['sunshine', '☀️', 'саншайн', 'солнечный свет', 'sh, немая e'], ['wrench', '🔧', 'рэнч', 'гаечный ключ', 'wr, ch'], ['mushroom', '🍄', 'машруум', 'гриб', 'sh, oo'], ['flashlight', '🔦', 'флэшлайт', 'фонарик', 'sh, igh'], ['knot', '🪢', 'нот', 'узел', 'kn'], ['cheesecake', '🍰', 'чиизкэйк', 'чизкейк', 'ch, ee, немая e']];
pg(`${arcs}<h2>Прочитай вслух</h2><p>Десять слов на всё, что ты уже знаешь. Ответы на следующей странице.</p><div class="wg" style="gap:9px">${TR.map(([w, e]) => `<div class="wc" style="flex-direction:column;justify-content:center;gap:5px;padding:6px">${E(e, 58)}<span class="de" style="font-size:18px">${w}</span></div>`).join('')}</div>`, 'nt');
pg(`<h2>Как это звучит</h2><p>Сверь с тем, что получилось. Справа правило, которое сработало.</p><div class="fill" style="gap:6px">${TR.map(([w, e, s, r, p]) => `<div class="row" style="padding:6px 14px">${E(e, 40)}<div style="line-height:1.25"><span class="de" style="font-size:17px">${w}</span><span class="ru"><span class="say">${s}</span>, ${r}</span></div><span style="font-size:14px;line-height:1.25;color:var(--gd);font-weight:500;text-align:right;max-width:84px">${p}</span></div>`).join('')}</div>`);
pg(`<h2>Скороговорки</h2><p>Сначала медленно, потом быстрее. Запиши себя на телефон и сравни через неделю.</p><div class="fill">
${[['🐚', 'She sells seashells by the seashore.', 'Она продаёт ракушки на берегу моря', 'sh и s'], ['🤔', 'Three thin thinkers think thick thoughts.', 'Три худых мыслителя думают густые мысли', 'глухой th'], ['🍦', 'I scream, you scream, we all scream for ice cream.', 'Я кричу, ты кричишь, все кричим: хотим мороженого', 'ea и слитная речь'], ['🌶️', 'Peter Piper picked a peck of pickled peppers.', 'Питер Пайпер набрал целую меру маринованных перцев', 'p и короткие гласные']].map(([e, d, r, t]) => `<div class="card" style="display:flex;gap:14px;align-items:center">${E(e, 58)}<div><span class="de" style="font-size:18px">${d}</span><span class="ru" style="margin-top:4px">${r}</span><span class="say" style="font-size:14px">Тренирует: ${t}</span></div></div>`).join('')}</div>`);

pg(`${arcs}<h2>Читать умеешь. Дальше нужна карта</h2><p>В Dias English путь от алфавита до C1 разложен по ступеням и неделям. Открываешь неделю, проходишь тему, ставишь галочку.</p>
<div style="position:relative;height:226px;margin:0 -20px"><div class="abs" style="left:14px;top:0;width:362px">${A('assets/img/mac-words.webp', 'width:100%')}</div></div>
<div class="fill" style="margin-top:8px">${[['map-trifold', 'Карта по неделям', '45-60 минут в день'], ['image', 'Слова по темам', 'Карточки с фото и озвучкой'], ['chats-circle', 'Разговор с Gemini', 'Кафе, документы, город']].map(([i, t, d]) => `<div class="row"><span class="ic">${I(i, 'fill')}</span><div><b>${t}</b><span class="ru">${d}</span></div></div>`).join('')}</div>
<div style="margin-top:12px">${btn('Получить доступ', BUY)}</div>`, 'nt');

raw('gn', `${logo('big')}
<h2 style="margin-top:20px;font-size:32px">Весь английский<br>за 30 €</h2><p style="margin:6px 0 14px">Один платёж, доступ навсегда, ступени A0-A1, A2-B1 и B2-C1</p>
<div class="card" style="--card:#fff;--ink:#15171C;--mute:#5b606d;padding:16px 20px"><b style="font-size:18px">Что входит</b>${li('Дорожные карты по неделям', '210+ гайдов по грамматике', '170+ гайдов по лексике', 'Разговор с Gemini по ситуациям', 'Чтение, слух, речь и письмо', 'Архив 700+ материалов')}</div>
<div style="margin-top:14px">${btn('Перейти к цене и оплате', BUY)}</div>
<div class="rows" style="margin-top:14px;--card:#3D5CFB"><a class="row" href="${WA}">${E('💬', 40)}<div><b>Задать вопрос Диасу</b><span class="ru">WhatsApp</span></div></a><a class="row" href="${IG}">${E('📸', 40)}<div><b>Инстаграм Диаса</b><span class="ru">dias.english</span></div></a></div>
${coin('ea', 150, 'left:-24px;bottom:-48px')}${coin('ph', 122, 'right:-12px;bottom:-34px')}`);
export default { title: 'Читаем по-английски с первого дня', html: doc('Читаем по-английски с первого дня. Dias English', css, pages), pages: n };
