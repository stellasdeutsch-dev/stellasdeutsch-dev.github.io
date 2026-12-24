import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
const S = 'stellas', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo';
const css = `
@font-face{font-family:SS;src:url(file://${ROOT}/${S}/assets/fonts/stellas-sans.woff2);font-weight:200 700}
:root{--ink:#39434d;--mute:#5e6971;--card:#fff;--r:10px 10px 26px 10px;--sky:#e7f3ff;--b:#79c6e8;--link:#1f6f96}
body{font:500 16px/1.5 SS;color:#5c6973}
.pg{background:linear-gradient(180deg,#dfeffe,#e7f3ff 34%,#f6fbff)}
.g{background:#f6f6f6}
h2{font-weight:300;font-size:30px;line-height:1.22;color:var(--ink)}h2 b,h1 b{font-weight:600}
.pf{color:var(--mute)}.lg{display:flex;align-items:center;gap:7px}.lg img{width:26px}.lg b{color:var(--ink);font-weight:600}
.no{font-weight:600;color:var(--link)}
.hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.hd small{display:block;font-size:14px;font-weight:600;color:var(--link)}
.wc{box-shadow:0 10px 18px -14px rgba(60,110,150,.45)}
.ar{display:inline-block;font-weight:600;font-size:13px;line-height:20px;padding:0 9px;border-radius:99px;color:var(--ink)}
.der{background:#8dd7f0}.die{background:#f4d387}.das{background:#cfe88a}
.btn{display:flex;align-items:center;justify-content:center;min-height:62px;border-radius:99px;color:#5f4410;font-weight:600;font-size:18px;background:linear-gradient(104deg,#f4d387,#f4d691 40%,#f7e6bd 63%,#f4d691 76%,#f1c871);border:2px solid #fbe9bf}
.tick{width:26px;height:26px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center;font-size:15px;flex:none}
.tl{display:flex;flex-direction:column;gap:11px}.tl li{display:flex;gap:11px;align-items:center;color:var(--ink);font-size:16px;line-height:1.35}
.sheet{background:#fff;border-radius:12px 12px 44px 12px;padding:22px 20px}
.toc a{display:flex;align-items:center;gap:12px;background:#fff;border-radius:10px 10px 20px 10px;padding:5px 14px 5px 10px;color:var(--ink);font-size:16px;font-weight:600}.toc a span{margin-left:auto;color:var(--link);font-size:14px}
.ball{width:104px;height:104px;border-radius:50%;display:grid;place-items:center;align-content:center;color:var(--ink);font-size:24px;font-weight:600;line-height:1.1}.ball small{font-size:12px;font-weight:500;line-height:1.2}
.b1{background:linear-gradient(140deg,#a0ddf1,#75ceed)}.b2{background:linear-gradient(140deg,#f7e6bd,#f1c871)}
`;
const T = [
  ['Дом', '🏠', 'die Wohnung', [['das', 'Haus', 'дом', '🏠'], ['die', 'Tür', 'дверь', '🚪'], ['das', 'Fenster', 'окно', '🪟'], ['das', 'Bett', 'кровать', '🛏️'], ['der', 'Stuhl', 'стул', '🪑'], ['das', 'Sofa', 'диван', '🛋️'], ['die', 'Lampe', 'лампа', '💡'], ['der', 'Spiegel', 'зеркало', '🪞'], ['die', 'Dusche', 'душ', '🚿'], ['der', 'Schlüssel', 'ключ', '🔑']]],
  ['Еда', '🍞', 'das Essen', [['das', 'Brot', 'хлеб', '🍞'], ['der', 'Käse', 'сыр', '🧀'], ['das', 'Ei', 'яйцо', '🥚'], ['die', 'Butter', 'масло', '🧈'], ['der', 'Reis', 'рис', '🍚'], ['das', 'Fleisch', 'мясо', '🥩'], ['der', 'Fisch', 'рыба', '🐟'], ['die', 'Suppe', 'суп', '🍲'], ['der', 'Salat', 'салат', '🥗'], ['das', 'Eis', 'мороженое', '🍦']]],
  ['Фрукты и овощи', '🍎', 'Obst und Gemüse', [['der', 'Apfel', 'яблоко', '🍎'], ['die', 'Banane', 'банан', '🍌'], ['die', 'Erdbeere', 'клубника', '🍓'], ['die', 'Traube', 'виноград', '🍇'], ['die', 'Zitrone', 'лимон', '🍋'], ['die', 'Tomate', 'помидор', '🍅'], ['die', 'Kartoffel', 'картофель', '🥔'], ['die', 'Karotte', 'морковь', '🥕'], ['der', 'Pilz', 'гриб', '🍄'], ['der', 'Mais', 'кукуруза', '🌽']]],
  ['Напитки и посуда', '☕', 'Getränke und Geschirr', [['das', 'Wasser', 'вода', '💧'], ['der', 'Kaffee', 'кофе', '☕'], ['der', 'Tee', 'чай', '🍵'], ['der', 'Saft', 'сок', '🧃'], ['die', 'Milch', 'молоко', '🥛'], ['das', 'Bier', 'пиво', '🍺'], ['der', 'Wein', 'вино', '🍷'], ['der', 'Löffel', 'ложка', '🥄'], ['das', 'Messer', 'нож', '🔪'], ['der', 'Teller', 'тарелка', '🍽️']]],
  ['Город', '🚌', 'die Stadt', [['das', 'Auto', 'машина', '🚗'], ['der', 'Bus', 'автобус', '🚌'], ['der', 'Zug', 'поезд', '🚆'], ['die', 'U-Bahn', 'метро', '🚇'], ['das', 'Fahrrad', 'велосипед', '🚲'], ['das', 'Flugzeug', 'самолет', '✈️'], ['das', 'Schiff', 'корабль', '🚢'], ['die', 'Ampel', 'светофор', '🚦'], ['die', 'Brücke', 'мост', '🌉'], ['der', 'Bahnhof', 'вокзал', '🚉']]],
  ['Одежда', '👕', 'die Kleidung', [['das', 'T-Shirt', 'футболка', '👕'], ['die', 'Hose', 'брюки', '👖'], ['das', 'Kleid', 'платье', '👗'], ['der', 'Mantel', 'пальто', '🧥'], ['der', 'Schuh', 'ботинок', '👞'], ['der', 'Stiefel', 'сапог', '👢'], ['die', 'Socke', 'носок', '🧦'], ['der', 'Schal', 'шарф', '🧣'], ['die', 'Brille', 'очки', '👓'], ['die', 'Tasche', 'сумка', '👜']]],
  ['Тело и здоровье', '❤️', 'der Körper', [['die', 'Hand', 'рука', '✋'], ['das', 'Auge', 'глаз', '👁️'], ['das', 'Ohr', 'ухо', '👂'], ['die', 'Nase', 'нос', '👃'], ['der', 'Mund', 'рот', '👄'], ['der', 'Zahn', 'зуб', '🦷'], ['der', 'Fuß', 'ступня', '🦶'], ['das', 'Herz', 'сердце', '❤️'], ['die', 'Tablette', 'таблетка', '💊'], ['das', 'Fieber', 'жар', '🤒']]],
  ['Работа', '💻', 'die Arbeit', [['der', 'Laptop', 'ноутбук', '💻'], ['das', 'Handy', 'мобильный', '📱'], ['das', 'Büro', 'офис', '🏢'], ['der', 'Bleistift', 'карандаш', '✏️'], ['das', 'Buch', 'книга', '📖'], ['der', 'Brief', 'письмо', '✉️'], ['der', 'Kalender', 'календарь', '📅'], ['die', 'Uhr', 'часы', '⌚'], ['das', 'Geld', 'деньги', '💶'], ['die', 'Karte', 'карта', '💳']]],
  ['Природа', '🌳', 'die Natur', [['die', 'Sonne', 'солнце', '☀️'], ['der', 'Mond', 'луна', '🌙'], ['die', 'Wolke', 'облако', '☁️'], ['der', 'Regen', 'дождь', '🌧️'], ['der', 'Schnee', 'снег', '🌨️'], ['der', 'Regenbogen', 'радуга', '🌈'], ['der', 'Baum', 'дерево', '🌳'], ['die', 'Blume', 'цветок', '🌸'], ['der', 'Berg', 'гора', '⛰️'], ['das', 'Meer', 'море', '🌊']]],
  ['Животные', '🐕', 'die Tiere', [['der', 'Hund', 'собака', '🐕'], ['die', 'Katze', 'кошка', '🐈'], ['der', 'Vogel', 'птица', '🐦'], ['das', 'Pferd', 'лошадь', '🐎'], ['die', 'Kuh', 'корова', '🐄'], ['das', 'Schwein', 'свинья', '🐖'], ['das', 'Huhn', 'курица', '🐔'], ['die', 'Maus', 'мышь', '🐭'], ['der', 'Bär', 'медведь', '🐻'], ['das', 'Kaninchen', 'кролик', '🐇']]],
];
let n = 0; const pages = [];
const logo = `<a class="lg" href="${URL}">${A('assets/img/logo-mark.webp')}<span><b>stellas</b>deutsch</span></a>`;
const pg = (inner, cls = '', id = '') => { n++; pages.push(`<section class="pg ${cls}" ${id ? `id="${id}"` : ''}>${inner}<div class="pf">${logo}<span>${n}</span></div></section>`); };
const tick = `<span class="tick">${I('check', 'bold')}</span>`;
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
const cloud = `<div class="bg">${A('assets/img/clouds.webp', 'position:absolute;width:760px;left:-190px;top:-20px;max-width:none;opacity:.9')}</div>`;
// обложка
n++; pages.push(`<section class="pg">${cloud}
<div class="abs" style="left:-70px;bottom:62px;width:250px">${A('assets/img/castle.webp', 'width:100%')}</div>
<div class="abs" style="right:-70px;bottom:52px;width:260px">${A('assets/img/berliner-dom.webp', 'width:100%')}</div>
<div class="abs" style="left:36px;bottom:-26px;width:318px">${A('assets/img/brandenburg-gate.webp', 'width:100%')}</div>
<div class="abs" style="right:-74px;top:-46px;width:230px;rotate:20deg">${A('assets/img/leaves-a.webp', 'width:100%')}</div>
<a class="lg" href="${URL}" style="font-size:19px">${A('assets/img/logo-mark.webp', 'width:44px')}<span><b>stellas</b>deutsch</span></a>
<h1 style="font-weight:200;font-size:46px;line-height:1.1;color:var(--ink);margin-top:46px"><b style="font-size:92px;line-height:.95;display:block;letter-spacing:-.03em">100 слов</b>в картинках</h1>
<p style="font-size:18px;margin-top:16px;color:var(--ink);max-width:300px;line-height:1.42">Немецкий с нуля: 10 тем, артикль, перевод и рисунок к каждому слову</p>
<div style="display:flex;gap:9px;margin-top:26px">${['🏠', '🍞', '🚌', '👕', '🌳'].map((e, i) => `<div style="width:62px;height:62px;background:#fff;border-radius:14px 14px 22px 14px;display:grid;place-items:center;translate:0 ${i % 2 * 12}px">${E(e, 42)}</div>`).join('')}</div>
</section>`);
// как учить
pg(`<h2>Как учить <b>по&nbsp;этой книжке</b></h2>
<div class="rows" style="margin-top:18px">
<div class="row">${E('👀', 50)}<div><span class="de">Посмотрите на рисунок</span><span class="ru">Назовите предмет вслух вместе с артиклем</span></div></div>
<div class="row">${E('🎨', 50)}<div><span class="de">Запомните цвет</span><span class="ru">У каждого артикля свой цвет, он подскажет род</span></div></div>
<div class="row">${E('🔁', 50)}<div><span class="de">Одна тема в день</span><span class="ru">Утром новая, вечером вчерашняя еще раз</span></div></div></div>
<div style="display:flex;gap:9px;margin:18px 0">${[['der', 'мужской'], ['die', 'женский'], ['das', 'средний']].map(([a, t]) => `<div class="${a}" style="flex:1;border-radius:12px 12px 24px 12px;padding:12px;color:var(--ink)"><b style="font-size:26px;line-height:1.1;display:block">${a}</b><span style="font-size:15px">${t}</span></div>`).join('')}</div>
<div class="toc fill" style="gap:6px;display:grid;grid-template-columns:1fr 1fr">${T.map((t, i) => `<a href="#t${i}" style="font-size:${t[0].length > 14 ? 14 : 15}px;line-height:1.2">${E(t[1], 32)}${t[0]}</a>`).join('')}</div>`);
const topic = (t, i) => pg(`<div class="hd"><div><small>Тема ${i + 1} из 10</small><h2><b>${t[0]}</b></h2><span style="font-size:16px">${t[2]}</span></div>${E(t[1], 74)}</div>
<div class="wg">${t[3].map(([a, w, r, e]) => `<div class="wc">${E(e, 58)}<div><span class="ar ${a}">${a}</span><span class="de" style="${w.length > 9 ? 'font-size:15px' : ''}">${w}</span><span class="ru">${r}</span></div></div>`).join('')}</div>`, i % 2 ? 'g' : '', 't' + i);
T.slice(0, 5).forEach(topic);
// реклама 1
pg(`${cloud}<h2>Эти слова можно <b>еще и услышать</b></h2>
<p style="margin-top:12px;color:var(--ink)">В платформе Stellas 7500+ слов и фраз по темам: жилье, врач, работа. У каждого слова озвучка и транскрипция.</p>
<div style="position:relative;flex:1;margin:18px 0 0"><div class="abs" style="left:50%;top:0;width:250px;translate:-50%">${A('assets/img/phone-home.webp', 'width:100%')}</div>
<div class="abs" style="left:0;top:210px;background:#fff;border-radius:12px;padding:11px 16px 11px 11px;display:flex;gap:10px;align-items:center;color:var(--ink);line-height:1.25;box-shadow:0 14px 24px -12px rgba(50,90,130,.5)"><span class="tick" style="width:38px;height:38px;font-size:20px">${I('speaker-high', 'fill')}</span><span><b>die Wohnung</b><br><span style="font-size:14px">квартира</span></span></div>
<div class="abs" style="right:0;top:300px;background:#fff;border-radius:12px;padding:11px 14px;display:flex;gap:10px;align-items:center;color:var(--ink);line-height:1.25;box-shadow:0 14px 24px -12px rgba(50,90,130,.5)"><span class="tick" style="background:#f1c871;width:38px;height:38px;font-size:20px">${I('cards', 'fill')}</span><span><b>Карточки</b><br><span style="font-size:14px">сами повторяют</span></span></div>
<div class="abs" style="left:-20px;right:-20px;bottom:-60px;height:240px;background:linear-gradient(rgba(240,248,255,0),#f2f9ff 46%)"></div>
<div class="abs" style="left:0;right:0;bottom:8px;z-index:3">${btn('Открыть демо платформы', DEMO)}</div></div>`);
T.slice(5).forEach((t, i) => topic(t, i + 5));
// практика
const Q = [T[1][3][1], T[0][3][6], T[4][3][4], T[9][3][0], T[3][3][4], T[7][3][4], T[8][3][6], T[5][3][8], T[6][3][1], T[2][3][1], T[7][3][5], T[4][3][0]];
pg(`<h2>Угадайте <b>артикль</b></h2><p style="margin:8px 0 14px;color:var(--ink)">der, die или das? Скажите вслух, потом листайте к ответам.</p>
<div class="wg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${Q.map(q => `<div class="wc" style="flex-direction:column;justify-content:center;text-align:center;gap:6px;padding:8px 4px">${E(q[3], 66)}<span style="font-size:15px;color:var(--ink)"><b style="color:var(--link)">___</b> <b>${q[1]}</b></span></div>`).join('')}</div>`, 'g');
pg(`<h2><b>Ответы</b></h2><p style="margin:8px 0 14px;color:var(--ink)">Больше девяти верных? Отлично. Меньше? Пройдите темы еще раз завтра.</p>
<div class="wg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${Q.map(q => `<div class="wc" style="flex-direction:column;justify-content:center;text-align:center;gap:5px;padding:8px 4px">${E(q[3], 50)}<span class="ar ${q[0]}" style="font-size:15px;line-height:24px">${q[0]}</span><span style="font-size:15px;color:var(--ink)"><b>${q[1]}</b></span></div>`).join('')}</div>`);
// реклама 2
pg(`<h2>100 слов есть. <b>Что&nbsp;дальше?</b></h2><p style="margin-top:10px;color:var(--ink)">Дальше нужен порядок: какая тема сегодня и какая завтра. В Stellas он уже расписан от A0 до C1.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;justify-items:center;margin:20px 0 18px"><div class="ball b1">340+<small>гайдов</small></div><div class="ball b2">7 500+<small>слов<br>с озвучкой</small></div><div class="ball b1">152<small>пробных<br>экзамена</small></div><div class="ball b2">1 295<small>записей<br>для Hören</small></div></div>
<div class="sheet fill" style="flex:none;gap:0"><ul class="tl"><li>${tick}Дорожная карта: темы по неделям</li><li>${tick}Гайды по-русски с видео и упражнениями</li><li>${tick}Ответы с разбором ошибок</li><li>${tick}Goethe, telc, ÖSD и TestDaF</li></ul></div>
<div style="margin-top:auto">${btn('Получить доступ', BUY)}</div>`, 'g');
// цена
pg(`${cloud}<h2 class="c">Один платеж, <b>доступ навсегда</b></h2>
<div class="sheet" style="margin-top:20px;padding-bottom:26px"><div style="display:flex;align-items:baseline;gap:14px;color:var(--ink)"><span style="font-size:68px;font-weight:200;line-height:1">30 €</span><s style="font-size:22px;color:var(--mute)">40 €</s></div><p style="margin:6px 0 18px">Обе платформы, A0-A2 и B1-C1</p>
<ul class="tl"><li>${tick}340+ гайдов от A0 до C1</li><li>${tick}7500+ слов и фраз с озвучкой</li><li>${tick}152 пробника к четырем экзаменам</li><li>${tick}Дорожная карта, трекер и карточки</li><li>${tick}Фильмы, книги и подкасты по уровням</li><li>${tick}Обновления бесплатно</li></ul></div>
<p class="c" style="margin:16px 0;font-size:15px">Нужен один уровень? A0-A2 или B1-C1 по&nbsp;20&nbsp;€</p>
<div style="margin-top:auto">${btn('Перейти к оплате', BUY)}<p class="c" style="font-size:15px;margin-top:12px">Вопросы до покупки: <a href="https://t.me/stellasdeutsch" style="color:var(--link);text-decoration:underline">Telegram</a></p></div>`);
// финал
n++; pages.push(`<section class="pg">${cloud}
<div class="abs" style="left:-40px;bottom:-10px;width:470px">${A('assets/img/brandenburg-gate.webp', 'width:100%')}</div>
<div class="abs" style="left:-90px;bottom:170px;width:210px;rotate:-20deg">${A('assets/img/leaves-b.webp', 'width:100%')}</div>
<h2 style="margin-top:44px;font-size:36px">Начните сегодня <b>с&nbsp;первой темы</b></h2>
<p style="font-size:18px;color:var(--ink);margin:14px 0 26px">Откройте тему "Дом", назовите 10 предметов вокруг себя. Это и есть первый урок.</p>
<div class="rows"><a class="row" href="https://t.me/stellas_d">${E('📣', 46)}<div><span class="de">Канал Stellas в Telegram</span><span class="ru">Бесплатные материалы каждый день</span></div></a>
<a class="row" href="${DEMO}">${E('📱', 46)}<div><span class="de">Демо платформы</span><span class="ru">Посмотрите, как все устроено внутри</span></div></a>
<a class="row" href="${BUY}">${E('🎓', 46)}<div><span class="de">Полный путь A0-C1</span><span class="ru">План, слова, грамматика и экзамены</span></div></a></div></section>`);
export default { title: '100 слов в картинках', html: doc('100 немецких слов в картинках. Stellas Deutsch', css, pages), pages: n };
