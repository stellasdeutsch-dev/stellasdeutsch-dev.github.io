import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
// Dias English: 28 дней английского дома
const S = 'dias-28-dney', NAME = 'Dias English', TITLE = '28 дней английского дома', LANG = 'английск';
const COL = { ink: '#15171C', card: '#EDF1FD', soft: '#E9EDFB', acc: '#2447F9', hi: '#8EA1FF', sec: '#4A5574', hand: '#7E89A8', line: '#CFD8F3', edge: '#1329A6', btn: 'linear-gradient(90deg,#1C3BE6,#2F52FB 42%,#3F60FF 62%,#1C3BE6)' };
const LOGO = 'assets/img/logo.webp', LINKS = [['https://www.instagram.com/dias.english/', '📷', 'Инстаграм Диаса', 'dias.english'], ['DEMO', '📱', 'Что внутри платформы', 'Настоящие страницы курса'], ['https://wa.me/message/IX7YNJVXVIL4I1', '💬', 'Задать вопрос', 'Напиши Диасу в WhatsApp']];
const COVER = { sub: 'Кухня, ванная, гостиная, улица. 15&nbsp;минут в день, одна&nbsp;фраза&nbsp;вслух', name: 'английского дома', props: [['mug', 192, 'left:18px;bottom:28px'], ['cookie', 176, 'right:12px;bottom:24px;rotate:6deg']] };
const HOWH = 'полон английского';
// неделя: комната, подпись, картинка, семь заданий [задание, фраза, перевод, картинка, чтение]
const W = [
  ['Кухня', 'Называешь и просишь', '🍳', [['Назови всё, что стоит на столе', 'This is a cup.', 'Это чашка', '☕'], ['Расскажи, что делаешь утром', 'I’m making coffee.', 'Я варю кофе', '🌅'], ['Напиши список покупок', 'We need milk and bread.', 'Нам нужны молоко и хлеб', '📝'], ['Готовь и комментируй', 'I’m cutting the onion.', 'Я режу лук', '🧅'], ['Назови пять любимых блюд', 'I love soup.', 'Я очень люблю суп', '🍲'], ['Открой холодильник и назови', 'There’s cheese in the fridge.', 'В холодильнике есть сыр', '🧀'], ['Повтори шесть фраз за посудой', 'I’m washing the dishes.', 'Я мою посуду', '🍽️']]],
  ['Ванная и спальня', 'Рассказываешь о своём дне', '🛁', [['Скажи, во сколько встаёшь', 'I get up at seven.', 'Я встаю в семь', '⏰'], ['Скажи, пока чистишь зубы', 'I’m brushing my teeth.', 'Я чищу зубы', '🪥'], ['Опиши свой вечер', 'I have a shower in the evening.', 'Вечером я принимаю душ', '🚿'], ['Опиши, что на тебе надето', 'I’m wearing blue jeans.', 'На мне синие джинсы', '👖'], ['Назови своё настроение', 'I’m tired today.', 'Сегодня я устал(а)', '🥱'], ['Подпиши пять вещей', 'The bed is soft.', 'Кровать мягкая', '🛏️'], ['Три фразы о дне перед сном', 'Good night, see you tomorrow!', 'Спокойной ночи, до завтра!', '🌙']]],
  ['Гостиная', 'Слушаешь, читаешь, звонишь', '🛋️', [['10 минут сериала с субтитрами', 'I’m watching a series.', 'Я смотрю сериал', '📺'], ['Одна песня, выпиши пять слов', 'I’m listening to music.', 'Я слушаю музыку', '🎧'], ['Прочитай страницу вслух', 'I’m reading a book.', 'Я читаю книгу', '📖'], ['Скажи, где лежат пять вещей', 'The book is on the table.', 'Книга лежит на столе', '📚'], ['Позвони другу на минуту', 'I’m calling my friend.', 'Я звоню другу', '📞'], ['Убирай и называй действия', 'I’m tidying the room.', 'Я убираю комнату', '🧹'], ['Расскажи о людях на фото', 'This is my sister.', 'Это моя сестра', '🖼️']]],
  ['За дверью', 'Говоришь с людьми', '🔑', [['Собирайся вслух', 'Where are my keys?', 'Где мои ключи?', '🔑'], ['Опиши погоду из окна', 'It’s raining today.', 'Сегодня идёт дождь', '🌧️'], ['Попрощайся, выходя из дома', 'Have a nice day!', 'Хорошего дня!', '👋'], ['Спроси, где лежит сахар', 'Where can I find the sugar?', 'Где найти сахар?', '🛒'], ['Расскажи, как едешь', 'I’m taking the bus.', 'Я еду на автобусе', '🚌'], ['Закажи чай в кафе', 'Can I have a tea, please?', 'Можно мне чай, пожалуйста?', '🍵'], ['Запиши голосовое на минуту', 'I’ve been learning English for four weeks.', 'Я учу английский четыре недели', '🎙️']]],
];
// слова: [артикль, слово, перевод, картинка, чтение]
const V = [
  [['a', 'cup', 'чашка', '☕', 'кап'], ['a', 'plate', 'тарелка', '🍽️', 'плэйт'], ['a', 'knife', 'нож', '🔪', 'найф'], ['a', 'spoon', 'ложка', '🥄', 'спун'], ['a', 'frying pan', 'сковорода', '🍳', 'ФРАЙ-инг пэн'], ['a', 'pot', 'кастрюля', '🍲', 'пот'], ['', 'salt', 'соль', '🧂', 'солт'], ['an', 'egg', 'яйцо', '🥚', 'эг']],
  [['', 'soap', 'мыло', '🧼', 'соуп'], ['a', 'toothbrush', 'зубная щётка', '🪥', 'ТУС-браш'], ['a', 'bath', 'ванна', '🛁', 'баас'], ['a', 'mirror', 'зеркало', '🪞', 'МИ-рэ'], ['a', 'bed', 'кровать', '🛏️', 'бэд'], ['an', 'alarm clock', 'будильник', '⏰', 'э-ЛААМ клок'], ['a', 'shower', 'душ', '🚿', 'ША-уэ'], ['', 'toilet paper', 'туалетная бумага', '🧻', 'ТОЙ-лэт ПЭЙ-пэ']],
  [['a', 'sofa', 'диван', '🛋️', 'СОУ-фэ'], ['a', 'TV', 'телевизор', '📺', 'ти-ВИ'], ['a', 'picture', 'картина', '🖼️', 'ПИК-чэ'], ['a', 'light bulb', 'лампочка', '💡', 'ЛАЙТ балб'], ['a', 'plant', 'растение', '🪴', 'плаант'], ['a', 'candle', 'свеча', '🕯️', 'КЭН-дл'], ['a', 'book', 'книга', '📖', 'бук'], ['a', 'radio', 'радио', '📻', 'РЭЙ-ди-оу']],
  [['a', 'key', 'ключ', '🔑', 'кии'], ['a', 'door', 'дверь', '🚪', 'доо'], ['a', 'backpack', 'рюкзак', '🎒', 'БЭК-пэк'], ['an', 'umbrella', 'зонт', '☂️', 'ам-БРЭ-лэ'], ['a', 'coat', 'пальто', '🧥', 'коут'], ['a', 'lift', 'лифт', '🛗', 'лифт'], ['a', 'trolley', 'тележка', '🛒', 'ТРО-ли'], ['', 'glasses', 'очки', '👓', 'ГЛАА-сиз']],
];
const VN = ['Дотронься до предмета и назови его. Заглавные буквы в чтении показывают ударение.', 'Звук th в bath и toothbrush: кончик языка между зубами. Буква "с" тут условная.', 'Скажи целиком: This is a sofa. Без a идут soap и salt: их не считают поштучно.', 'Glasses всегда во множественном числе: My glasses are on the table.'];
const RULE = p => p(`<span class="lab">Пригодится каждый день</span><h2 style="margin:4px 0 6px">Пять заготовок</h2><p style="margin-bottom:12px">Меняй выделенное слово, и готова новая фраза.</p><div class="fill" style="gap:8px">${[['👉', 'This is a <i>cup</i>.', 'Это чашка. Показываешь на предмет'], ['🏃', 'I’m <i>cooking</i>.', 'Я готовлю. Прямо сейчас: добавь&nbsp;-ing'], ['📦', 'There’s <i>milk</i> in the fridge.', 'В холодильнике есть молоко'], ['🔎', 'Where’s my <i>phone</i>?', 'Где мой телефон?'], ['🙏', 'Can I have <i>some water</i>, please?', 'Можно мне воды, пожалуйста?']].map(([e, a, b]) => `<div class="row">${E(e, 42)}<div><span class="de sl">${a}</span><span class="ru">${b}</span></div></div>`).join('')}</div>
<div class="pn" style="margin-top:12px"><span class="lab">Глагол be</span><div class="tri3" style="margin-top:8px"><span><b>am</b>I am home</span><span><b>is</b>she is home</span><span><b>are</b>we are home</span></div><p style="font-size:14.5px;margin-top:10px">По-русски "я дома", без глагола. По-английски без am, is или are фраза не складывается.</p></div>`);
const EX = { a: ['Вставь am, is или are', ['I ___ tired today.', 'The book ___ on the table.', 'Where ___ my keys?', 'I ___ making coffee.', 'This ___ my sister.']], b: ['Скажи по-английски', [['⏰', 'Я встаю в семь'], ['👖', 'На мне синие джинсы'], ['🌧️', 'Сегодня идёт дождь'], ['🛒', 'Где найти сахар?'], ['🍵', 'Можно мне чай, пожалуйста?']]] };
const ANS = [['I <i>am</i> tired today.', 'Сегодня я устал(а)', 12], ['The book <i>is</i> on the table.', 'Книга лежит на столе', 18], ['Where <i>are</i> my keys?', 'Где мои ключи?', 22], ['I <i>am</i> making coffee.', 'Я варю кофе', 2], ['This <i>is</i> my sister.', 'Это моя сестра', 21], ['I get up at seven.', 'Я встаю в семь', 8], ['I’m wearing blue jeans.', 'На мне синие джинсы', 11], ['It’s raining today.', 'Сегодня идёт дождь', 23], ['Where can I find the sugar?', 'Где найти сахар?', 25], ['Can I have a tea, please?', 'Можно мне чай, пожалуйста?', 27]];
const PRIZE = [['🍪', 'Чай с печеньем или любой десерт'], ['🎬', 'Фильм на английском с субтитрами'], ['🎉', 'Расскажи о себе по-английски за минуту']];
const P1 = { h: 'Не хочешь каждый день придумывать, что учить?', p: 'В Dias English план уже готов: тема, слова и практика по неделям. Открыл карту и начал.', chip: ['Диас, автор курса', 'IELTS 7.5'] };
const P2 = { p: 'Курс Диаса ведёт до C1. База A0 по карте занимает 6 недель, A1 примерно 16, по 45-60 минут в день.', big: ['IELTS 7.5', 'балл Диаса, автора курса. Учится в Риме, в Sapienza, и каждый день говорит по-английски'], st: [['210+', 'гайдов по грамматике'], ['170+', 'гайдов по лексике с озвучкой'], ['700+', 'книг, фильмов, аудио и экзаменов'], ['3', 'дорожные карты от A0 до C1']], mac: 'assets/screens/mac-words.webp' };
const PR = { li: ['Три карты: A0-A1, A2-B1, B2-C1', '210+ гайдов по грамматике', '170+ гайдов по лексике', 'Архив и разговор с Gemini'], c: [['Начать с нуля', 'A0-A1', 'База A0 за 6 недель'], ['Идти дальше', 'A2-C1', 'Ещё две карты']] };
const FIN = [['balloon_one', 142, 'left:-4px;bottom:26px'], ['balloon_three', 142, 'right:-6px;bottom:22px'], ['balloon_two', 158, 'left:116px;bottom:34px']];

const A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo';
const f = n => `url(file://${ROOT}/${S}/assets/fonts/${n}-home.woff2)`, im = n => `url(file://${ROOT}/${S}/assets/img/${n}.webp)`;
const css = `
@font-face{font-family:R;src:${f('raleway')};font-weight:300 900}@font-face{font-family:N;src:${f('inter')};font-weight:400 700}@font-face{font-family:GV;src:${f('greatvibes')}}
:root{--ink:${COL.ink};--mute:#494D57;--card:${COL.card};--r:14px;--acc:${COL.acc};--sec:${COL.sec}}
body{font:400 16px/1.46 N;color:#494D57}b{font-weight:700;color:var(--ink)}i{font-style:normal}
.pg{background:${COL.soft} ${im('bokeh-soft')} center/cover;padding:26px 24px 58px}
.sheet{inset:12px 10px 48px;background:#fff;border-radius:30px}
.rd{background:var(--acc) ${im('bokeh-main')} center/cover;color:#fff;--ink:#fff}.bk{background:radial-gradient(90% 50% at 50% 60%,#383b42,#141518 70%);color:#c9ccd2;--ink:#fff}
h1,h2{font-family:R;font-weight:800;text-transform:uppercase;color:var(--ink);line-height:1.14;text-wrap:balance}h2{font-size:28px}p,.ru{text-wrap:pretty}h2 .l{font-weight:300}
.hand{font:400 40px/1 GV;color:${COL.hand};text-transform:none;display:block}.rd .hand{color:#fff}
.lab{font:700 13.5px/1.3 R;letter-spacing:.14em;text-transform:uppercase;color:var(--sec)}
.pf{left:26px;right:26px;bottom:17px;color:#494D57}.lg{display:flex;align-items:center;gap:8px;font:800 14px R;color:var(--ink)}.lg img{width:22px;height:22px;border-radius:6px}.rd .pf,.bk .pf{color:#eee}.rd .lg img,.bk .lg img{box-shadow:0 0 0 1.5px rgba(255,255,255,.55)}
.day{display:flex;align-items:center;gap:11px;background:var(--card);border-radius:14px;padding:7px 12px 7px 7px}
.day .d{width:42px;align-self:stretch;border-radius:10px;background:#fff;color:var(--acc);font:800 21px/1 R;display:grid;place-items:center;flex:none}
.day div{flex:1;min-width:0}.day .t{font-size:14px;line-height:1.26;display:block}.day .de{font-size:16.5px;line-height:1.25;color:var(--ink)}.day .ru{font-size:14px;line-height:1.25}
.wc{flex-direction:column;justify-content:center;text-align:center;gap:5px;padding:8px 8px}.wc .de{font-size:18px;line-height:1.2}.wc .ru{font-size:14px;line-height:1.28}.a{color:var(--acc)}.rdn{color:var(--sec);font-size:14px;line-height:1.28;display:block}
.btn{display:flex;align-items:center;justify-content:center;gap:10px;min-height:66px;border-radius:9px/50%;background:${COL.btn};border-bottom:5px solid ${COL.edge};color:#fff;font:700 15.5px/1 R;letter-spacing:.12em;text-transform:uppercase}.btn .i{font-size:22px}
.btn.w{background:linear-gradient(#fff,#eef1f8);border-color:#c6cad6;color:#15171C}
.dots li{position:relative;padding:5px 0 5px 18px;line-height:1.36;color:var(--ink)}.dots li::before{content:"";position:absolute;left:0;top:13px;width:6px;height:6px;background:var(--acc)}
.pn{background:var(--card);border-radius:18px;padding:14px 16px}.num{font:800 34px/1.05 R;color:var(--ink)}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:7px}.cal i{font:700 16px/1 R;aspect-ratio:1/1.22;border-radius:50% 50% 48% 48%/46% 46% 54% 54%;display:grid;place-items:center;background:#fff;border:2px solid ${COL.line};color:#494D57}.cal i.f{background:${COL.btn};border-color:transparent;color:#fff}
.toc a{display:flex;align-items:center;gap:14px;background:var(--card);border-radius:18px;padding:10px 16px;color:var(--ink)}.toc a>span{margin-left:auto;color:var(--acc);font:800 18px R}
.sl i,.an i{color:var(--acc);font-style:normal}
.tri3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.tri3 span{background:#fff;border-radius:12px;padding:8px 6px;text-align:center;font-size:14px;line-height:1.25}.tri3 b{display:block;color:var(--acc);font:800 19px/1.2 R}
.lt{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;flex:1}.lt>div{display:grid;grid-template-columns:26px minmax(0,1fr) 34px;gap:1px 7px;align-content:center;align-items:center;background:var(--card);border-radius:13px;padding:7px 9px;font-size:14px;line-height:1.24}.lt .big{font:800 27px/1 R;color:var(--acc);grid-row:1/3;text-align:center}.lt img{grid-column:3;grid-row:1/3}.lt>div>span:last-child{color:var(--sec);grid-column:2;grid-row:2}.lt>div>span b{color:var(--ink)}
.q{display:flex;align-items:center;gap:12px;background:var(--card);border-radius:13px;padding:0 14px;min-height:50px;color:var(--ink);font-weight:600;font-size:16.5px;line-height:1.25}.q>span:first-child{color:var(--acc);font:800 18px R;width:22px;flex:none}
.an{display:flex;align-items:center;gap:12px;background:var(--card);border-radius:13px;padding:7px 12px 7px 14px}.an>span:first-child{color:var(--acc);font:800 18px R;width:24px;flex:none}.an>div{flex:1;min-width:0}.an .de{font-size:16.5px}.an .ru{font-size:14px}.an .g{font:700 14px R;color:var(--sec);white-space:nowrap}
.chip{white-space:nowrap;display:inline-flex;align-items:center;gap:10px;background:#fff;color:#15171C;border-radius:40px;padding:6px 7px 6px 6px;font:600 14px/1.2 R}.chip img{width:36px;height:36px;border-radius:50%}.chip b{background:var(--acc);color:#fff;border-radius:30px;padding:9px 12px;font:800 15.5px/1 R}
`;
let n = 0; const pages = [], raw = (cls, inner, id = '') => { n++; pages.push(`<section class="pg ${cls}" ${id && `id="${id}"`}>${inner}</section>`); };
const foot = () => `<div class="pf"><a class="lg" href="${URL}">${A(LOGO)}${NAME}</a><span>${n + 1}</span></div>`;
const pg = (inner, id = '') => raw('', `<div class="bg sheet"></div>${inner}${foot()}`, id);
const btn = (t, h, w = '') => `<a class="btn ${w}" href="${h}">${t}${I('star')}</a>`;
const obj = (p, w, st) => `<div class="abs" style="width:${w}px;${st}">${A('assets/img/' + p + '.webp', 'width:100%')}</div>`;
const li = (...x) => `<ul class="dots">${x.map(t => `<li>${t}</li>`).join('')}</ul>`;
const start = [4, 6, 9, 11];

// 1. обложка
raw('', `<div class="abs" style="left:0;right:0;bottom:0;height:330px;background:linear-gradient(rgba(255,255,255,0),#fff 60%)"></div>
<a class="lg" href="${URL}" style="justify-content:center;font-size:19px">${A(LOGO, 'width:36px;height:36px;border-radius:9px')}${NAME}</a>
<div class="c" style="margin-top:20px"><span class="hand" style="font-size:44px">Без репетитора</span><h1 style="font-size:78px;line-height:.98;margin-top:4px">28 дней</h1><h1 style="font-size:31px">${COVER.name}</h1>
<p style="font-size:17.5px;margin:12px auto 0;max-width:310px;color:${COL.ink}">${COVER.sub}</p></div>
${obj('balloon_second', 180, 'left:-34px;top:372px')}${obj('balloon_pearl', 180, 'right:-36px;top:378px')}${obj('balloon_hero', 210, 'left:90px;top:326px')}
${COVER.props.map(([p, w, s]) => obj(p, w, s)).join('')}`);
// 2. как пользоваться и оглавление
pg(`<span class="lab">Как это работает</span><h2 style="margin:4px 0 10px"><span class="l">Дом уже</span><br>${HOWH}</h2>
<div class="rows" style="gap:7px">${[['⏱️', '15 минут в день', 'Поставь таймер. Прозвенел, значит, на сегодня всё'], ['💬', 'Одна фраза вслух', 'Произнеси её три раза, пока делаешь дело'], ['🎈', 'Отметь день', 'Закрась шарик в трекере на странице 16']].map(([e, a, b], k) => `<${k == 2 ? 'a href="#track"' : 'div'} class="row" style="padding:9px 14px">${E(e, 42)}<div><b>${a}</b><span class="ru">${b}</span></div></${k == 2 ? 'a' : 'div'}>`).join('')}</div>
<span class="lab" style="margin:14px 0 8px">Четыре недели</span><div class="toc fill" style="gap:7px">${W.map((w, i) => `<a href="#w${i}">${E(w[2], 42)}<div><b>${w[0]}</b><span class="ru">${w[1]}</span></div><span>${start[i]}</span></a>`).join('')}<a href="#test">${E('🎯', 42)}<div><b>Проверка и ответы</b><span class="ru">Десять заданий в конце</span></div><span>14</span></a></div>`);
// 3. правило
RULE(pg);
// недели
const week = i => { const w = W[i];
  pg(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span class="lab" style="color:var(--acc)">Неделя ${i + 1}</span><h2 style="font-size:${w[0].length > 12 ? 24 : 32}px">${w[0]}</h2></div>${E(w[2], 62)}</div>
<div class="fill" style="gap:7px">${w[3].map(([t, d, r, e, rd], k) => `<div class="day"><span class="d">${i * 7 + k + 1}</span><div><span class="t">${t}</span><span class="de">${d}</span>${rd ? `<span class="rdn">${rd}</span>` : ''}<span class="ru">${r}</span></div>${E(e, 38)}</div>`).join('')}</div>`, 'w' + i);
  pg(`<span class="lab" style="color:var(--acc)">Неделя ${i + 1}, слова</span><h2 style="margin:2px 0 4px">${i == 3 ? 'Найди по пути' : 'Найди дома'}</h2><p style="margin-bottom:12px;font-size:15px">${VN[i]}</p><div class="wg">${V[i].map(([a, d, r, e, rd]) => `<div class="wc">${E(e, 56)}<div><span class="de" style="${d.length > 11 ? 'font-size:16.5px' : ''}">${a ? `<span class="a">${a}</span> ` : ''}${d}</span><span class="rdn">${rd}</span><span class="ru">${r}</span></div></div>`).join('')}</div>`); };
week(0); week(1);
// 8. платформа
raw('rd', `${obj('ribbon', 520, 'left:-60px;top:-30px;opacity:.5')}<div class="c" style="margin-top:14px"><span class="hand">Две недели позади</span><h2 style="font-size:28px;margin-top:4px">${P1.h}</h2><p style="font-size:16.5px;margin:10px 0 14px">${P1.p}</p><span class="chip">${A('assets/img/face.webp')}${P1.chip[0]}<b>${P1.chip[1]}</b></span></div>
<div style="flex:1;position:relative;overflow:hidden;margin:0 -24px;">${obj('balloon_pearl', 130, 'left:-4px;top:34px')}${obj('balloon_second', 122, 'right:-2px;top:60px')}<div class="abs" style="left:50%;translate:-50%;top:16px;width:240px">${A('assets/img/phone_cta.webp', 'width:100%')}</div></div>
<div style="z-index:3;margin-top:-14px">${btn('Посмотреть внутри', DEMO, 'w')}</div>${foot()}`);
week(2); week(3);
// 13. пропуск
pg(`<span class="lab">Если пропустил день</span><h2 style="margin:4px 0 6px">Ничего<br>не сломалось</h2><p style="margin-bottom:12px">Один пропуск ничего не решает. Важно, что ты сделаешь завтра.</p><div class="fill">${[['🌧️', 'Выпал один день', 'Просто делай следующий. Долги не копим'], ['🐌', 'Нет сил на 15 минут', 'Скажи одну фразу дня вслух. Тоже считается'], ['📉', 'Выпала целая неделя', 'Вернись на два дня назад и иди дальше'], ['🥱', 'Стало скучно', 'Поменяй комнату: слова для неё уже есть'], ['🤐', 'Стесняешься говорить', 'Говори с котом, чайником или диктофоном'], ['👯', 'Трудно в одиночку', 'Позови друга и присылайте друг другу голосовые']].map(([e, a, b]) => `<div class="row">${E(e, 46)}<div><b>${a}</b><span class="ru">${b}</span></div></div>`).join('')}</div>`);
// 14. проверка
pg(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span class="lab">Тренировка</span><h2>Проверь себя</h2></div>${E('🎯', 58)}</div>
<b style="margin-bottom:8px">${EX.a[0]}</b><div class="rows" style="gap:7px">${EX.a[1].map((t, k) => `<div class="q"><span>${k + 1}</span><span>${t}</span></div>`).join('')}</div>
<b style="margin:14px 0 8px">${EX.b[0]}</b><div class="rows" style="gap:7px">${EX.b[1].map(([e, t], k) => `<div class="q"><span>${k + 6}</span><span style="flex:1">${t}</span>${E(e, 34)}</div>`).join('')}</div>
<a href="#ans" style="margin-top:auto;min-height:44px;display:flex;align-items:center;justify-content:center;color:var(--acc);font-weight:700">Ответы на следующей странице</a>`, 'test');
// 15. ответы
pg(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><div><span class="lab">Тренировка</span><h2>Ответы</h2></div>${E('✅', 54)}</div><p style="margin-bottom:10px;font-size:15px">Справа день, где была фраза. Нажми, и откроется нужная неделя.</p>
<div class="fill" style="gap:6px">${ANS.map(([a, r, d], k) => { const T = d ? 'a' : 'div'; return `<${T} class="an" ${d ? `href="#w${Math.floor((d - 1) / 7)}"` : ''}><span>${k + 1}</span><div><span class="de">${a}</span><span class="ru">${r}</span></div>${d ? `<span class="g">день ${d}</span>` : ''}</${T}>`; }).join('')}</div>`, 'ans');
// 16. трекер
pg(`<span class="lab">Трекер</span><h2 style="margin:4px 0 6px">28 шариков</h2><p style="margin-bottom:12px">Сделай скриншот и закрашивай по одному в день. Прямо в галерее телефона.</p>
<div style="background:var(--card);border-radius:20px;padding:16px 14px"><div class="cal">${Array.from({ length: 28 }, (_, i) => `<i class="${i == 0 ? 'f' : ''}">${i + 1}</i>`).join('')}</div></div>
<span class="lab" style="margin:16px 0 8px">Награды</span><div class="fill" style="gap:9px">${PRIZE.map(([e, t], k) => `<div class="row" style="padding:13px 16px;flex:1">${e.startsWith('img:') ? A(`assets/img/${e.slice(4)}-m.webp`, 'width:54px') : E(e, 48)}<div><b>${[7, 14, 28][k]} дней</b><span class="ru">${t}</span></div></div>`).join('')}</div>`, 'track');
// 17. платформа, цифры
raw('bk', `<div class="c"><h2 style="font-size:28px;margin-top:6px">28 дней прошли.<br>Куда дальше?</h2><p style="margin:9px 0 12px;font-size:16.5px">${P2.p}</p></div>
<div style="background:var(--acc);border-radius:18px;padding:13px 16px;color:#fff;font-size:14.5px;line-height:1.34"><span class="num" style="display:block;font-size:${P2.big[0].length > 12 ? 25 : 40}px;margin-bottom:5px">${P2.big[0]}</span>${P2.big[1]}</div>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:9px">${P2.st.map(([a, b]) => `<div style="background:#27292f;border-radius:16px;padding:11px 14px;font-size:14.5px;line-height:1.28"><span class="num" style="color:${COL.hi};font-size:30px">${a}</span><br>${b}</div>`).join('')}</div>
<div style="flex:1;display:grid;place-items:center;min-height:0">${A(P2.mac, 'width:292px')}</div>${btn('Забрать доступ', BUY)}${foot()}`);
// 18. цена
raw('rd', `<div class="c"><h2 style="margin-top:4px"><span class="l">Одна оплата,</span><br>доступ навсегда</h2></div>
<div style="background:#fff;border-radius:22px;padding:18px 20px;margin-top:18px;color:#494D57;--ink:${COL.ink}"><span class="hand" style="color:${COL.hand};font-size:36px">Всё сразу</span><h2 style="font-size:38px">A0-C1</h2><div style="margin:8px 0 6px">${li(...PR.li)}</div><div style="display:flex;align-items:baseline;gap:12px"><span class="num" style="font-size:56px;color:var(--acc)">30 €</span><b>один раз</b></div></div>
<div style="display:flex;gap:10px;margin-top:12px">${PR.c.map(([a, b, c]) => `<div style="flex:1;background:#fff;border-radius:18px;padding:12px 14px;color:#494D57;font-size:14.5px;line-height:1.35;--ink:${COL.ink}"><span class="lab" style="font-size:12.5px;letter-spacing:.06em">${a}</span><br><span class="num" style="font-size:27px">${b}</span><br>${c}</div>`).join('')}</div>
${obj('balloon_pearl', 118, 'right:-14px;top:84px;z-index:2')}
<div style="flex:1;display:grid;place-items:center;text-align:center;font-size:16px;line-height:1.45"><p>Подписки нет. Открывается в Notion<br>на телефоне и ноутбуке.</p></div>
<div>${btn('Перейти к оплате', BUY, 'w')}<p class="c" style="font-size:14.5px;margin-top:12px">Рубли, СБП, евро, Apple Pay, PayPal</p></div>${foot()}`);
// 19. финал
raw('', `<div class="c" style="margin-top:12px"><span class="hand" style="font-size:46px">Начни сегодня</span><h2 style="font-size:28px;margin-top:2px">Встань, иди на кухню и назови пять вещей</h2><p style="font-size:17px;margin:10px 0 16px">Поздравляю, день 1 почти сделан.</p></div>
<div class="rows" style="--card:#fff">${LINKS.map(([h, e, t, d]) => `<a class="row" href="${h == 'DEMO' ? DEMO : h}">${E(e, 44)}<div><b>${t}</b><span class="ru">${d}</span></div></a>`).join('')}</div>
${FIN.map(([p, w, s]) => obj(p, w, s)).join('')}${foot()}`);
export default { title: TITLE, html: doc(TITLE + '. ' + NAME, css, pages), pages: n };
