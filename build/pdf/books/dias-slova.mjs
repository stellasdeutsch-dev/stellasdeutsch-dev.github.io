import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
const S = 'dias-slova', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo';
const WA = 'https://wa.me/message/IX7YNJVXVIL4I1', IG = 'https://www.instagram.com/dias.english/';
const F = n => `url(file://${ROOT}/${S}/assets/fonts/montserrat-${n}-wght-normal.woff2)`;
const css = `
@font-face{font-family:M;src:${F('cyrillic')};font-weight:100 900;unicode-range:U+0301,U+0400-045F}
@font-face{font-family:M;src:${F('latin')};font-weight:100 900;unicode-range:U+0000-00FF,U+2000-206F,U+20AC}
:root{--ink:#15171c;--mute:#535a65;--card:#fff;--r:10px 10px 26px 10px;--a:#d7263d;--link:#b51c32}
body{font:500 16px/1.5 M;color:#535a65}
.pg{background:linear-gradient(180deg,#d5e2ef,#e8eef5 36%,#f7f9fc)}
.g{background:#f4f5f7}
h2{font-weight:300;font-size:30px;line-height:1.22;color:var(--ink)}h2 b,h1 b{font-weight:600}
.pf{color:var(--mute);font-size:14px}.lg{display:flex;align-items:center;gap:9px;color:var(--ink)}.lg img{width:24px}.lg b{font-weight:700}
.hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.hd small{display:block;font-size:14px;font-weight:600;color:var(--link)}
.wc{display:flex;gap:0;flex-direction:column;justify-content:center;align-items:flex-start;padding:9px 12px 8px;box-shadow:0 10px 18px -14px rgba(40,60,90,.5)}
.wt{display:flex;align-items:center;gap:10px}.wt .ru{font-size:14px;line-height:1.2;margin-top:4px;letter-spacing:-.01em}
.wc .de{font-size:18px;line-height:1.25;margin-top:4px}.rd{display:block;font-size:14px;line-height:1.25;color:var(--mute)}
.rd b,.sheet .s{color:var(--link);font-weight:700}
.ar{display:inline-block;font-weight:600;font-size:14px;line-height:20px;padding:0 9px;border-radius:99px;color:#fff;white-space:nowrap}
.a{background:#15171c}.an{background:#d7263d}.the{background:#2f6db3}.no{background:#e1e5eb;color:#15171c}
.btn{display:flex;align-items:center;justify-content:center;min-height:62px;border-radius:99px;color:#fff;font-weight:600;font-size:18px;background:linear-gradient(104deg,#cf2139,#d7263d 40%,#de4457 63%,#d7263d 76%,#c01d34);border:2px solid #e8697a}
.tick{width:26px;height:26px;border-radius:50%;background:#15171c;color:#fff;display:grid;place-items:center;font-size:15px;flex:none}
.tl{display:flex;flex-direction:column;gap:11px}.tl li{display:flex;gap:11px;align-items:center;color:var(--ink);font-size:16px;line-height:1.35}
.sheet{background:#fff;border-radius:12px 12px 44px 12px;padding:22px 20px}
.toc{display:grid;gap:8px;flex:1}.toc a{display:flex;align-items:center;gap:13px;background:#fff;border-radius:10px 10px 24px 10px;padding:4px 18px 4px 12px;color:var(--ink);line-height:1.2}.toc b{font-size:17px;display:block}.toc span span{font-size:14px;color:var(--mute)}.toc i{margin-left:auto;font-style:normal;font-weight:600;color:var(--link)}
.rul{display:grid;grid-template-columns:1fr 1fr;gap:9px}.rul div{background:#fff;border-radius:12px 12px 24px 12px;padding:11px 13px;font-size:14px;line-height:1.35;color:var(--ink)}.rul .ar{font-size:18px;line-height:28px;padding:0 13px;margin-bottom:6px}
.ball{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;align-content:center;color:#fff;font-size:25px;font-weight:600;line-height:1.1;text-align:center}.ball small{font-size:14px;font-weight:500;line-height:1.15}
.b1{background:radial-gradient(circle at 34% 24%,#4b5261,#262a33 50%,#15171c)}.b2{background:radial-gradient(circle at 34% 24%,#ee5468,#d7263d 52%,#bb1c33)}
.fl{background:#fff;border-radius:12px;padding:11px 16px 11px 11px;display:flex;gap:10px;align-items:center;color:var(--ink);line-height:1.25;box-shadow:0 14px 24px -12px rgba(30,45,70,.55)}.fl .tick{width:38px;height:38px;font-size:20px}.fl span span{font-size:14px}
.au{display:flex;align-items:center;gap:13px;margin-top:14px;background:#fff;border-radius:12px 12px 28px 12px;padding:10px 14px 10px 10px;color:var(--ink);font-size:14px;line-height:1.3}.au b{display:block;font-size:22px;line-height:1.15;color:#cf2139}
`;
// [артикль, слово, перевод, чтение, картинка]; пустой артикль: слово без a / an
const T = [
  ['Дом', '🏠', 'Home', [['a', 'house', 'дом', 'ха́ус', '🏠'], ['a', 'door', 'дверь', 'до:', '🚪'], ['a', 'window', 'окно', 'уи́ндоу', '🪟'], ['a', 'bed', 'кровать', 'бэд', '🛏️'], ['a', 'chair', 'стул', 'чэ:', '🪑'], ['a', 'sofa', 'диван', 'со́уфэ', '🛋️'], ['a', 'light bulb', 'лампочка', 'лайт балб', '💡'], ['a', 'mirror', 'зеркало', 'ми́рэ', '🪞'], ['a', 'shower', 'душ', 'ша́уэ', '🚿'], ['a', 'key', 'ключ', 'ки:', '🔑']]],
  ['Еда', '🍞', 'Food', [['', 'bread', 'хлеб', 'брэд', '🍞'], ['', 'cheese', 'сыр', 'чи:з', '🧀'], ['an', 'egg', 'яйцо', 'эг', '🥚'], ['', 'butter', 'масло', 'ба́тэ', '🧈'], ['', 'rice', 'рис', 'райс', '🍚'], ['', 'meat', 'мясо', 'ми:т', '🥩'], ['', 'fish', 'рыба', 'фиш', '🐟'], ['', 'soup', 'суп', 'су:п', '🍲'], ['a', 'salad', 'салат', 'сэ́лэд', '🥗'], ['an', 'ice cream', 'мороженое', 'айс кри:м', '🍦']]],
  ['Фрукты и овощи', '🍎', 'Fruit and vegetables', [['an', 'apple', 'яблоко', 'эпл', '🍎'], ['an', 'orange', 'апельсин', 'о́риндж', '🍊'], ['a', 'banana', 'банан', 'бэна́:нэ', '🍌'], ['a', 'strawberry', 'клубника', 'стро́:бэри', '🍓'], ['', 'grapes', 'виноград', 'грэйпс', '🍇'], ['a', 'tomato', 'помидор', 'тэма́:тоу', '🍅'], ['a', 'potato', 'картофель', 'пэтэ́йтоу', '🥔'], ['a', 'carrot', 'морковь', 'кэ́рэт', '🥕'], ['an', 'onion', 'лук', 'а́ньэн', '🧅'], ['a', 'mushroom', 'гриб', 'ма́шрум', '🍄']]],
  ['Напитки и посуда', '☕', 'Drinks and dishes', [['', 'water', 'вода', 'уо́:тэ', '💧'], ['', 'coffee', 'кофе', 'ко́фи', '☕'], ['', 'tea', 'чай', 'ти:', '🍵'], ['', 'juice', 'сок', 'джу:с', '🧃'], ['', 'milk', 'молоко', 'милк', '🥛'], ['a', 'teapot', 'заварочный чайник', 'ти́:пот', '🫖'], ['a', 'spoon', 'ложка', 'спу:н', '🥄'], ['a', 'knife', 'нож', 'найф', '🔪'], ['a', 'plate', 'тарелка', 'плэйт', '🍽️'], ['a', 'bowl', 'миска', 'бо́ул', '🥣']]],
  ['Город', '🚌', 'The city', [['a', 'car', 'машина', 'ка:', '🚗'], ['a', 'bus', 'автобус', 'бас', '🚌'], ['a', 'train', 'поезд', 'трэйн', '🚆'], ['the', 'underground', 'метро', 'а́ндэграунд', '🚇'], ['a', 'bike', 'велосипед', 'байк', '🚲'], ['a', 'plane', 'самолёт', 'плэйн', '✈️'], ['a', 'ship', 'корабль', 'шип', '🚢'], ['a', 'traffic light', 'светофор', 'трэ́фик лайт', '🚦'], ['a', 'bridge', 'мост', 'бридж', '🌉'], ['a', 'station', 'вокзал', 'стэйшн', '🚉']]],
  ['Одежда', '👕', 'Clothes', [['a', 'T-shirt', 'футболка', 'ти́:шё:т', '👕'], ['', 'jeans', 'джинсы', 'джи:нз', '👖'], ['a', 'dress', 'платье', 'дрэс', '👗'], ['a', 'coat', 'пальто', 'ко́ут', '🧥'], ['a', 'shoe', 'ботинок', 'шу:', '👞'], ['a', 'boot', 'сапог', 'бу:т', '👢'], ['a', 'sock', 'носок', 'сок', '🧦'], ['a', 'scarf', 'шарф', 'ска:ф', '🧣'], ['', 'glasses', 'очки', 'гла́:сиз', '👓'], ['an', 'umbrella', 'зонт', 'амбрэ́лэ', '☂️']]],
  ['Тело и здоровье', '❤️', 'Body and health', [['a', 'hand', 'рука, кисть', 'хэнд', '✋'], ['an', 'eye', 'глаз', 'ай', '👁️'], ['an', 'ear', 'ухо', 'иэ', '👂'], ['a', 'nose', 'нос', 'но́уз', '👃'], ['a', 'tongue', 'язык', 'танг', '👅'], ['a', 'bone', 'кость', 'бо́ун', '🦴'], ['a', 'foot', 'ступня', 'фут', '🦶'], ['a', 'heart', 'сердце', 'ха:т', '❤️'], ['a', 'pill', 'таблетка', 'пил', '💊'], ['a', 'fever', 'жар', 'фи́:вэ', '🤒']]],
  ['Работа', '💻', 'Work', [['a', 'laptop', 'ноутбук', 'лэ́птоп', '💻'], ['a', 'phone', 'телефон', 'фо́ун', '📱'], ['an', 'office', 'офис', 'о́фис', '🏢'], ['a', 'pencil', 'карандаш', 'пэ́нсл', '✏️'], ['a', 'book', 'книга', 'бук', '📖'], ['a', 'letter', 'письмо', 'лэ́тэ', '✉️'], ['a', 'calendar', 'календарь', 'кэ́линдэ', '📅'], ['a', 'watch', 'наручные часы', 'уо́тч', '⌚'], ['', 'money', 'деньги', 'ма́ни', '💶'], ['a', 'bank card', 'банковская карта', 'бэнк ка:д', '💳']]],
  ['Природа', '🌳', 'Nature', [['the', 'sun', 'солнце', 'сан', '☀️'], ['the', 'moon', 'луна', 'му:н', '🌙'], ['a', 'cloud', 'облако', 'кла́уд', '☁️'], ['', 'rain', 'дождь', 'рэйн', '🌧️'], ['', 'snow', 'снег', 'сно́у', '🌨️'], ['a', 'rainbow', 'радуга', 'рэ́йнбоу', '🌈'], ['a', 'tree', 'дерево', 'три:', '🌳'], ['a', 'flower', 'цветок', 'фла́уэ', '🌸'], ['a', 'mountain', 'гора', 'ма́унтин', '⛰️'], ['the', 'sea', 'море', 'си:', '🌊']]],
  ['Животные', '🐕', 'Animals', [['a', 'dog', 'собака', 'дог', '🐕'], ['a', 'cat', 'кошка', 'кэт', '🐈'], ['a', 'bird', 'птица', 'бё:д', '🐦'], ['a', 'horse', 'лошадь', 'хо:с', '🐎'], ['a', 'cow', 'корова', 'ка́у', '🐄'], ['a', 'pig', 'свинья', 'пиг', '🐖'], ['a', 'chicken', 'курица', 'чи́кин', '🐔'], ['a', 'mouse', 'мышь', 'ма́ус', '🐭'], ['an', 'elephant', 'слон', 'э́лифэнт', '🐘'], ['a', 'rabbit', 'кролик', 'рэ́бит', '🐇']]],
];
let n = 0; const pages = [];
const logo = `<a class="lg" href="${URL}">${A('assets/img/logo.webp')}<span><b>Dias</b> English</span></a>`;
const pg = (inner, cls = '', id = '') => { n++; pages.push(`<section class="pg ${cls}" ${id ? `id="${id}"` : ''}>${inner}<div class="pf">${logo}<span>${n}</span></div></section>`); };
const tick = `<span class="tick">${I('check', 'bold')}</span>`;
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
// ударная гласная в чтении выделена цветом
const st = z => z.replace(/(.)\u0301/g, '<b>$1</b>');
const ar = a => `<span class="ar ${a || 'no'}">${a || 'без a'}</span>`;
const at = (s, im, w) => `<div class="abs" style="${s}">${A('assets/img/' + im + '.webp', 'width:' + (w || '100%'))}</div>`;
const cloud = `<div class="bg">${A('assets/img/clouds.webp', 'position:absolute;width:760px;left:-190px;top:-20px;max-width:none;opacity:.9')}</div>`;
// обложка
n++; pages.push(`<section class="pg">${cloud}
${at('left:-96px;bottom:74px;width:270px', 'eye')}${at('right:-96px;bottom:92px;width:300px', 'stpauls')}${at('right:18px;bottom:-40px;width:78px', 'bigben')}
${at('left:-70px;bottom:-40px;width:440px', 'bridge')}${at('left:18px;bottom:16px;width:150px', 'bus')}
${at('right:-84px;top:-58px;width:230px;rotate:20deg', 'leaves-a')}
<a class="lg" href="${URL}" style="font-size:20px;gap:12px">${A('assets/img/logo.webp', 'width:44px')}<span><b>Dias</b> English</span></a>
<h1 style="font-weight:200;font-size:46px;line-height:1.1;color:var(--ink);margin-top:36px"><b style="font-size:90px;line-height:.95;display:block;letter-spacing:-.03em">100 слов</b>в картинках</h1>
<p style="font-size:18px;margin-top:14px;color:var(--ink);max-width:310px;line-height:1.42">Английский с нуля: 10 тем, артикль, перевод, чтение и рисунок к каждому слову</p>
<div style="display:flex;gap:9px;margin-top:22px">${['🏠', '🍞', '🚌', '👕', '🌳'].map((e, i) => `<div style="width:62px;height:62px;background:#fff;border-radius:14px 14px 22px 14px;display:grid;place-items:center;translate:0 ${i % 2 * 12}px">${E(e, 42)}</div>`).join('')}</div>
</section>`);
// как учить
pg(`<h2>Как учить <b>по&nbsp;этой книжке</b></h2>
<div class="rows" style="margin:16px 0">
<div class="row">${E('👀', 48)}<div><span class="de">Посмотри на рисунок</span><span class="ru">Назови предмет вслух вместе с артиклем</span></div></div>
<div class="row">${E('🎨', 48)}<div><span class="de">Запомни цвет</span><span class="ru">У каждого артикля свой цвет</span></div></div>
<div class="row">${E('🔁', 48)}<div><span class="de">Одна тема в день</span><span class="ru">Утром новая, вечером вчерашняя ещё раз</span></div></div></div>
<div class="rul">
<div>${ar('a')}<br>один предмет, слово начинается с согласного звука: <b>a&nbsp;dog</b></div>
<div>${ar('an')}<br>один предмет, слово начинается с гласного звука: <b>an&nbsp;egg</b></div>
<div>${ar('the')}<br>все понимают, о чём речь: <b>the&nbsp;sun</b></div>
<div>${ar('')}<br>не считаем поштучно или уже много: <b>water, jeans</b></div></div>
<div class="sheet" style="margin-top:auto;padding:14px 16px;font-size:15px;line-height:1.42;color:var(--ink)"><b>Чтение</b> дано по-британски. Двоеточие значит, что звук тянется: key [ки:]. Красная буква показывает ударение: window [у<b class="s">и</b>ндоу]</div>`);
// содержание
pg(`<h2 style="margin-bottom:14px"><b>10 тем</b> по 10 слов</h2>
<div class="toc">${T.map((t, i) => `<a href="#t${i}">${E(t[1], 42)}<span><b>${t[0]}</b><span>${t[2]}</span></span><i>${i + 4 + (i > 4 ? 1 : 0)}</i></a>`).join('')}</div>`, 'g');
const topic = (t, i) => pg(`<div class="hd"><div><small>Тема ${i + 1} из 10</small><h2><b>${t[0]}</b></h2><span style="font-size:16px">${t[2]}</span></div>${E(t[1], 72)}</div>
<div class="wg">${t[3].map(([a, w, r, z, e]) => `<div class="wc"><div class="wt">${E(e, 50)}<div>${ar(a)}<span class="ru">${r}</span></div></div><span class="de">${w}</span><span class="rd">[${st(z)}]</span></div>`).join('')}</div>`, i % 2 ? 'g' : '', 't' + i);
T.slice(0, 5).forEach(topic);
// платформа, первая страница
pg(`${cloud}<h2>Эти слова можно <b>ещё и услышать</b></h2>
<p style="margin-top:10px;color:var(--ink)">В Dias English 170+ гайдов по лексике с озвучкой. Темы с фото: рабочий день, покупки, профессии, погода.</p>
<div class="au">${A('assets/img/dias-face.webp', 'width:62px;border-radius:50%')}<span>Курс ведёт Диас<b>IELTS 7.5</b>Учится в Риме на английском</span></div>
<div style="position:relative;flex:1;margin:16px 0 0"><div class="abs" style="left:50%;top:0;width:236px;translate:-50%">${A('assets/img/phone-lexika.webp', 'width:100%')}</div>
<div class="abs fl" style="left:0;top:130px"><span class="tick" style="background:var(--a)">${I('speaker-high', 'fill')}</span><span><b>a ticket</b><br><span>билет</span></span></div>
<div class="abs fl" style="right:0;top:215px"><span class="tick">${I('cards', 'fill')}</span><span><b>200 главных слов</b><br><span>на старте</span></span></div>
<div class="abs" style="left:-20px;right:-20px;bottom:-60px;height:210px;background:linear-gradient(rgba(244,247,250,0),#f4f7fa 46%)"></div>
<div class="abs" style="left:0;right:0;bottom:8px;z-index:3">${btn('Что внутри платформы', DEMO)}</div></div>`);
T.slice(5).forEach((t, i) => topic(t, i + 5));
// практика
const by = w => T.flatMap(t => t[3]).find(q => q[1] === w);
const Q = ['apple', 'house', 'sun', 'bread', 'umbrella', 'dog', 'water', 'elephant', 'money', 'plane', 'moon', 'office'].map(by);
const cell = (q, top) => `<div class="wc" style="display:flex;flex-direction:column;justify-content:center;text-align:center;gap:6px;padding:8px 4px">${E(q[4], top ? 66 : 50)}${top ? '' : ar(q[0])}<span style="font-size:15px;line-height:1.3;color:var(--ink)">${top ? '<b style="color:var(--link)">___</b> ' : ''}<b>${q[1]}</b></span></div>`;
pg(`<h2>Какой <b>артикль?</b></h2><p style="margin:8px 0 14px;color:var(--ink)">a, an, the или слово без a? Скажи вслух, потом листай к ответам.</p>
<div class="wg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${Q.map(q => cell(q, 1)).join('')}</div>`, 'g');
pg(`<h2><b>Ответы</b></h2><p style="margin:8px 0 14px;color:var(--ink)">Больше девяти верных? Отлично. Меньше? Пройди темы ещё раз завтра.</p>
<div class="wg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${Q.map(q => cell(q, 0)).join('')}</div>`);
// платформа, вторая страница
pg(`<h2>100 слов есть. <b>Что&nbsp;дальше?</b></h2><p style="margin-top:10px;color:var(--ink)">Дальше нужен порядок: какая тема сегодня и какая завтра. В Dias English он расписан от A0 до C1.</p>
<div style="margin:10px auto 8px;width:322px">${A("assets/img/mac.webp", "width:100%")}</div>
<div style="display:flex;justify-content:space-between;margin-bottom:16px"><div class="ball b1">210+<small>гайдов по<br>грамматике</small></div><div class="ball b2">170+<small>гайдов по<br>лексике</small></div><div class="ball b1">700+<small>материалов<br>в архиве</small></div></div>
<div class="sheet"><ul class="tl"><li>${tick}Дорожная карта: темы по неделям</li><li>${tick}Гайды по-русски с таблицами</li><li>${tick}Ситуации для разговора с Gemini</li></ul></div>
<div style="margin-top:auto">${btn('Получить доступ', BUY)}</div>`, 'g');
// цена
pg(`${cloud}<h2 class="c">Один платёж,<br><b>доступ навсегда</b></h2>
<div class="sheet" style="margin-top:20px;padding-bottom:26px"><p style="font-size:68px;font-weight:200;line-height:1;color:var(--ink)">30 €</p><p style="margin:6px 0 18px">Все три ступени, от A0 до C1</p>
<ul class="tl"><li>${tick}210+ гайдов по грамматике</li><li>${tick}170+ гайдов по лексике с озвучкой</li><li>${tick}Карты A0-A1, A2-B1, B2-C1</li><li>${tick}Ситуации для разговора с Gemini</li><li>${tick}Тест на уровень и трекер привычек</li><li>${tick}700+ книг, фильмов, аудио, экзаменов</li></ul></div>
<p class="c" style="margin:18px 0;font-size:16px;color:var(--ink)">Подписки нет. Курс в Notion, открывается на&nbsp;телефоне и ноутбуке</p>
<div style="margin-top:auto">${btn('Перейти к оплате', BUY)}<p class="c" style="font-size:15px;margin-top:12px">Вопросы до покупки: <a href="${WA}" style="color:var(--link);text-decoration:underline">WhatsApp</a></p></div>`);
// финал
n++; pages.push(`<section class="pg">${cloud}
${at('left:-120px;bottom:40px;width:300px', 'eye')}${at('right:2px;bottom:-70px;width:78px', 'bigben')}${at('left:-60px;bottom:-46px;width:460px', 'bridge')}${at('left:14px;bottom:12px;width:158px', 'bus')}
<h2 style="margin-top:36px;font-size:36px">Начни сегодня <b>с&nbsp;первой темы</b></h2>
<p style="font-size:18px;color:var(--ink);margin:14px 0 24px">Открой тему "Дом" и назови 10 предметов вокруг себя. Это и есть первый урок.</p>
<div class="rows"><a class="row" href="${IG}">${E('📸', 46)}<div><span class="de">Инстаграм Диаса</span><span class="ru">@dias.english</span></div></a>
<a class="row" href="${DEMO}">${E('📱', 46)}<div><span class="de">Что внутри платформы</span><span class="ru">Настоящие экраны курса</span></div></a>
<a class="row" href="${BUY}">${E('🎓', 46)}<div><span class="de">Полный путь A0-C1</span><span class="ru">Карта, грамматика, слова и разговор</span></div></a></div></section>`);
export default { title: '100 слов в картинках', html: doc('100 английских слов в картинках. Dias English', css, pages), pages: n };
