import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
const S = 'timur-slova', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#price', DEMO = URL + '#demo';
const WA = 'https://wa.me/message/RCHLEOGGLZ5OC1', TG = 'https://t.me/timur_turkish';
const F = n => `url(file://${ROOT}/${S}/assets/fonts/montserrat-${n}-wght-normal.woff2)`;
const css = `
@font-face{font-family:M;src:${F('cyrillic')};font-weight:100 900;unicode-range:U+0301,U+0400-045F}
@font-face{font-family:M;src:${F('latin')};font-weight:100 900;unicode-range:U+0000-00FF,U+0131,U+2000-206F,U+20AC}
@font-face{font-family:M;src:${F('turkish')};font-weight:100 900;unicode-range:U+011E-011F,U+0130,U+015E-015F}
:root{--ink:#173638;--mute:#4d6264;--card:#fff;--r:10px 10px 26px 10px;--a:#ef4146;--b:#1f8a8a;--link:#166a6b}
body{font:500 16px/1.5 M;color:#4d6264}
.pg{background:linear-gradient(180deg,#c9e8e8,#dff1f0 40%,#fbf7ec)}
.g{background:#f3f7f6}
h2{font-weight:300;font-size:30px;line-height:1.22;color:var(--ink)}h2 b,h1 b{font-weight:600}
.pf{color:var(--mute);font-size:14px}.lg{display:flex;align-items:center;gap:9px;color:var(--ink)}.lg img{width:24px}.lg b{font-weight:700}
.hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.hd small{display:block;font-size:14px;font-weight:600;color:#cf2930}
.wc{display:flex;gap:0;flex-direction:column;justify-content:center;align-items:flex-start;padding:9px 12px 9px;box-shadow:0 10px 18px -14px rgba(20,80,80,.5)}
.wt{display:flex;align-items:center;gap:10px}.wt .ru{font-size:14px;line-height:1.2;color:var(--ink)}.rd{display:block;font-size:14px;line-height:1.25;margin-top:3px;color:var(--mute);letter-spacing:-.02em}
.wc .de{font-size:18px;line-height:1.25;margin:3px 0 4px}
.ar{display:inline-block;font-weight:600;font-size:14px;line-height:21px;padding:0 9px;border-radius:99px;color:#fff;white-space:nowrap}
.lar{background:#187778}.ler{background:#d92f36}
.btn{display:flex;align-items:center;justify-content:center;min-height:62px;border-radius:99px;color:#fff;font-weight:600;font-size:18px;background:linear-gradient(104deg,#d92f36,#df343a 40%,#ef4f53 63%,#df343a 76%,#cf2930);border:2px solid #f2787c}
.tick{width:26px;height:26px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center;font-size:15px;flex:none}
.tl{display:flex;flex-direction:column;gap:11px}.tl li{display:flex;gap:11px;align-items:center;color:var(--ink);font-size:16px;line-height:1.35}
.sheet{background:#fff;border-radius:12px 12px 44px 12px;padding:22px 20px}
.toc{display:grid;gap:8px;flex:1}.toc a{display:flex;align-items:center;gap:13px;background:#fff;border-radius:10px 10px 24px 10px;padding:4px 18px 4px 12px;color:var(--ink);line-height:1.2}.toc b{font-size:17px;display:block}.toc span span{font-size:14px;color:var(--mute)}.toc i{margin-left:auto;font-style:normal;font-weight:600;color:#cf2930}
.rul{display:grid;grid-template-columns:1fr 1fr;gap:9px}.rul div{border-radius:12px 12px 26px 12px;padding:12px 14px;font-size:15px;line-height:1.35;color:#fff}.rul b{display:block;font-size:26px;line-height:1.15}
.lt{display:grid;grid-template-columns:repeat(2,1fr);gap:7px 6px;color:var(--ink);font-size:16px;line-height:1.3}.lt b{font-size:19px;color:#cf2930;font-weight:600}
.ball{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;align-content:center;color:#fff;font-size:25px;font-weight:600;line-height:1.1;text-align:center}.ball small{font-size:14px;font-weight:500;line-height:1.15}
.b1{background:radial-gradient(circle at 34% 24%,#3fa5a3,#1c8081 52%,#146769)}.b2{background:radial-gradient(circle at 34% 24%,#f56569,#df343a 52%,#c5262d)}
.fl{background:#fff;border-radius:12px;padding:11px 16px 11px 11px;display:flex;gap:10px;align-items:center;color:var(--ink);line-height:1.25;box-shadow:0 14px 24px -12px rgba(16,58,60,.55)}.fl .tick{width:38px;height:38px;font-size:20px}.fl span span{font-size:14px}
`;
// [слово, множественное число, перевод, чтение, картинка]
const T = [
  ['Дом', '🏠', 'Ev', [['ev', 'evler', 'дом', 'эв', '🏠'], ['kapı', 'kapılar', 'дверь', 'капы', '🚪'], ['pencere', 'pencereler', 'окно', 'пенджере', '🪟'], ['yatak', 'yataklar', 'кровать', 'ятак', '🛏️'], ['sandalye', 'sandalyeler', 'стул', 'сандалье', '🪑'], ['koltuk', 'koltuklar', 'диван, кресло', 'колтук', '🛋️'], ['ampul', 'ampuller', 'лампочка', 'ампуль', '💡'], ['ayna', 'aynalar', 'зеркало', 'айна', '🪞'], ['duş', 'duşlar', 'душ', 'душ', '🚿'], ['anahtar', 'anahtarlar', 'ключ', 'анахтар', '🔑']]],
  ['Еда', '🍞', 'Yemek', [['ekmek', 'ekmekler', 'хлеб', 'экмек', '🍞'], ['peynir', 'peynirler', 'сыр', 'пейнир', '🧀'], ['yumurta', 'yumurtalar', 'яйцо', 'юмурта', '🥚'], ['bal', 'ballar', 'мёд', 'бал', '🍯'], ['pilav', 'pilavlar', 'рис, плов', 'пилав', '🍚'], ['et', 'etler', 'мясо', 'эт', '🥩'], ['balık', 'balıklar', 'рыба', 'балык', '🐟'], ['çorba', 'çorbalar', 'суп', 'чорба', '🍲'], ['salata', 'salatalar', 'салат', 'салата', '🥗'], ['dondurma', 'dondurmalar', 'мороженое', 'дондурма', '🍦']]],
  ['Фрукты и овощи', '🍎', 'Meyve ve sebze', [['elma', 'elmalar', 'яблоко', 'элма', '🍎'], ['portakal', 'portakallar', 'апельсин', 'портакал', '🍊'], ['muz', 'muzlar', 'банан', 'муз', '🍌'], ['çilek', 'çilekler', 'клубника', 'чилек', '🍓'], ['üzüm', 'üzümler', 'виноград', 'юзюм', '🍇'], ['limon', 'limonlar', 'лимон', 'лимон', '🍋'], ['domates', 'domatesler', 'помидор', 'доматес', '🍅'], ['patates', 'patatesler', 'картофель', 'пататес', '🥔'], ['havuç', 'havuçlar', 'морковь', 'хавуч', '🥕'], ['soğan', 'soğanlar', 'лук', 'соан', '🧅']]],
  ['Напитки и посуда', '☕', 'İçecekler ve sofra', [['su', 'sular', 'вода', 'су', '💧'], ['kahve', 'kahveler', 'кофе', 'кахве', '☕'], ['çay', 'çaylar', 'чай', 'чай', '🍵'], ['meyve suyu', 'meyve suları', 'сок', 'мейве сую', '🧃'], ['süt', 'sütler', 'молоко', 'сют', '🥛'], ['çaydanlık', 'çaydanlıklar', 'чайник', 'чайданлык', '🫖'], ['kaşık', 'kaşıklar', 'ложка', 'кашык', '🥄'], ['bıçak', 'bıçaklar', 'нож', 'бычак', '🔪'], ['tabak', 'tabaklar', 'тарелка', 'табак', '🍽️'], ['kâse', 'kâseler', 'миска', 'кясе', '🥣']]],
  ['Город', '🚌', 'Şehir', [['araba', 'arabalar', 'машина', 'араба', '🚗'], ['otobüs', 'otobüsler', 'автобус', 'отобюс', '🚌'], ['tren', 'trenler', 'поезд', 'трен', '🚆'], ['metro', 'metrolar', 'метро', 'метро', '🚇'], ['bisiklet', 'bisikletler', 'велосипед', 'бисиклет', '🚲'], ['uçak', 'uçaklar', 'самолёт', 'учак', '✈️'], ['gemi', 'gemiler', 'корабль', 'геми', '🚢'], ['trafik ışığı', 'trafik ışıkları', 'светофор', 'трафик ышыы', '🚦'], ['köprü', 'köprüler', 'мост', 'кёпрю', '🌉'], ['istasyon', 'istasyonlar', 'станция', 'истасьон', '🚉']]],
  ['Одежда', '👕', 'Kıyafetler', [['tişört', 'tişörtler', 'футболка', 'тишёрт', '👕'], ['pantolon', 'pantolonlar', 'брюки', 'пантолон', '👖'], ['elbise', 'elbiseler', 'платье', 'элбисе', '👗'], ['palto', 'paltolar', 'пальто', 'палто', '🧥'], ['ayakkabı', 'ayakkabılar', 'ботинок', 'аяккабы', '👞'], ['çizme', 'çizmeler', 'сапог', 'чизме', '👢'], ['çorap', 'çoraplar', 'носок', 'чорап', '🧦'], ['atkı', 'atkılar', 'шарф', 'аткы', '🧣'], ['gözlük', 'gözlükler', 'очки', 'гёзлюк', '👓'], ['çanta', 'çantalar', 'сумка', 'чанта', '👜']]],
  ['Тело и здоровье', '❤️', 'Vücut ve sağlık', [['el', 'eller', 'рука, кисть', 'эл', '✋'], ['göz', 'gözler', 'глаз', 'гёз', '👁️'], ['kulak', 'kulaklar', 'ухо', 'кулак', '👂'], ['burun', 'burunlar', 'нос', 'бурун', '👃'], ['ağız', 'ağızlar', 'рот', 'аыз', '👄'], ['diş', 'dişler', 'зуб', 'диш', '🦷'], ['ayak', 'ayaklar', 'ступня, нога', 'аяк', '🦶'], ['kalp', 'kalpler', 'сердце', 'кальп', '❤️'], ['ilaç', 'ilaçlar', 'лекарство', 'илач', '💊'], ['ateş', 'ateşler', 'жар, огонь', 'атеш', '🤒']]],
  ['Работа', '💻', 'İş', [['bilgisayar', 'bilgisayarlar', 'компьютер', 'билгисаяр', '💻'], ['telefon', 'telefonlar', 'телефон', 'телефон', '📱'], ['ofis', 'ofisler', 'офис', 'офис', '🏢'], ['kalem', 'kalemler', 'ручка, карандаш', 'калем', '✏️'], ['kitap', 'kitaplar', 'книга', 'китап', '📖'], ['mektup', 'mektuplar', 'письмо', 'мектуп', '✉️'], ['takvim', 'takvimler', 'календарь', 'таквим', '📅'], ['saat', 'saatler', 'часы, час', 'саат', '⌚'], ['para', 'paralar', 'деньги', 'пара', '💶'], ['kart', 'kartlar', 'карта', 'карт', '💳']]],
  ['Природа', '🌳', 'Doğa', [['güneş', 'güneşler', 'солнце', 'гюнеш', '☀️'], ['ay', 'aylar', 'луна, месяц', 'ай', '🌙'], ['bulut', 'bulutlar', 'облако', 'булут', '☁️'], ['yağmur', 'yağmurlar', 'дождь', 'я:мур', '🌧️'], ['kar', 'karlar', 'снег', 'кар', '🌨️'], ['gökkuşağı', 'gökkuşakları', 'радуга', 'гёккушаы', '🌈'], ['ağaç', 'ağaçlar', 'дерево', 'аач', '🌳'], ['çiçek', 'çiçekler', 'цветок', 'чичек', '🌸'], ['dağ', 'dağlar', 'гора', 'да:', '⛰️'], ['deniz', 'denizler', 'море', 'дениз', '🌊']]],
  ['Животные', '🐕', 'Hayvanlar', [['köpek', 'köpekler', 'собака', 'кёпек', '🐕'], ['kedi', 'kediler', 'кошка', 'кеди', '🐈'], ['kuş', 'kuşlar', 'птица', 'куш', '🐦'], ['at', 'atlar', 'лошадь', 'ат', '🐎'], ['inek', 'inekler', 'корова', 'инек', '🐄'], ['koyun', 'koyunlar', 'овца', 'коюн', '🐑'], ['tavuk', 'tavuklar', 'курица', 'тавук', '🐔'], ['fare', 'fareler', 'мышь', 'фаре', '🐭'], ['ayı', 'ayılar', 'медведь', 'айы', '🐻'], ['tavşan', 'tavşanlar', 'кролик, заяц', 'тавшан', '🐇']]],
];
// контроль гармонии: последняя гласная решает, -lar или -ler; исключения перечислены явно
const EXC = ['ampul', 'saat', 'kalp'], IZAFET = ['meyve suyu', 'trafik ışığı', 'gökkuşağı'];
for (const [w, p] of T.flatMap(t => t[3])) {
  if (IZAFET.includes(w)) continue;
  const v = [...w].filter(c => 'aâıoueiöü'.includes(c)).pop(), want = EXC.includes(w) || 'eiöü'.includes(v) ? 'ler' : 'lar';
  if (p !== w + want) throw Error(`множественное число: ${w} / ${p}, ждали ${w + want}`);
}
let n = 0; const pages = [];
const mark = (s = '') => A('assets/img/favicon.svg', s), logo = `<a class="lg" href="${URL}">${mark()}<b>ALTERNA</b></a>`;
const pg = (inner, cls = '', id = '') => { n++; pages.push(`<section class="pg ${cls}" ${id ? `id="${id}"` : ''}>${inner}<div class="pf">${logo}<span>${n}</span></div></section>`); };
const tick = `<span class="tick">${I('check', 'bold')}</span>`;
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
const kind = p => /lar(ı)?$/.test(p) ? 'lar' : 'ler';
const pl = p => `<span class="ar ${kind(p)}" lang="tr">${p}</span>`;
const at = (s, im, w) => `<div class="abs" style="${s}">${A('assets/img/' + im + '.webp', 'max-width:none;width:' + (w || '100%'))}</div>`;
const cloud = `<div class="bg">${A('assets/img/clouds.webp', 'position:absolute;width:760px;left:-190px;top:-20px;max-width:none;opacity:.9')}</div>`;
// обложка
n++; pages.push(`<section class="pg">${cloud}
${at('left:-205px;bottom:-4px;width:1320px', 'pano-hero')}
${at('right:-98px;top:-64px;width:240px;rotate:-128deg', 'frond')}${at('left:244px;top:168px;width:44px', 'gull-1')}${at('left:312px;top:206px;width:28px', 'gull-2')}
<a class="lg" href="${URL}" style="font-size:20px;gap:12px">${mark('width:44px')}<b>ALTERNA</b></a>
<h1 style="font-weight:200;font-size:46px;line-height:1.1;color:var(--ink);margin-top:36px"><b style="font-size:90px;line-height:.95;display:block;letter-spacing:-.03em">100 слов</b>в картинках</h1>
<p style="font-size:18px;margin-top:14px;color:var(--ink);max-width:310px;line-height:1.42">Турецкий с нуля: 10 тем, перевод, чтение, множественное число и рисунок к каждому слову</p>
<div style="display:flex;gap:9px;margin-top:22px">${['🏠', '🍞', '🚌', '👕', '🌳'].map((e, i) => `<div style="width:62px;height:62px;background:#fff;border-radius:14px 14px 22px 14px;display:grid;place-items:center;translate:0 ${i % 2 * 12}px">${E(e, 42)}</div>`).join('')}</div>
</section>`);
// как учить
pg(`<h2>Как учить <b>по&nbsp;этой книжке</b></h2>
<div class="rows" style="margin:14px 0">
<div class="row">${E('👀', 46)}<div><span class="de">Посмотри на рисунок</span><span class="ru">Назови предмет вслух <span class="nb">по-турецки</span></span></div></div>
<div class="row">${E('🎨', 46)}<div><span class="de">Скажи, если их много</span><span class="ru">Цвет подскажет: -lar или -ler</span></div></div>
<div class="row">${E('🔁', 46)}<div><span class="de">Одна тема в день</span><span class="ru">Утром новая, вечером вчерашняя ещё раз</span></div></div></div>
<p style="color:var(--ink);font-size:15px;line-height:1.4;margin-bottom:9px"><b>Смотри на последнюю гласную слова</b></p>
<div class="rul"><div class="lar"><b>-lar</b>после a, ı, o, u<br>kapı, kapılar</div><div class="ler"><b>-ler</b>после e, i, ö, ü<br>köpek, köpekler</div></div>
<p style="font-size:14px;line-height:1.4;margin:9px 0 0">Три слова в книжке берут -ler вопреки правилу: saatler, kalpler, ampuller</p>
<div class="sheet" style="margin-top:auto;padding:14px 16px"><div class="lt"><span><b>ç</b> читай ч</span><span><b>ş</b> читай ш</span><span><b>c</b> читай дж</span><span><b>ı</b> читай ы</span><span><b>ö</b> как в "мёд"</span><span><b>ü</b> как в "люк"</span></div><p style="font-size:14px;line-height:1.4;margin-top:8px;color:var(--ink)"><b style="color:#cf2930">ğ</b> не читается и часто тянет гласную: dağ [да:]. Двоеточие показывает долгий звук</p></div>`);
// содержание
pg(`<h2 style="margin-bottom:14px"><b>10 тем</b> по 10 слов</h2>
<div class="toc">${T.map((t, i) => `<a href="#t${i}">${E(t[1], 42)}<span><b>${t[0]}</b><span lang="tr">${t[2]}</span></span><i>${i + 4 + (i > 4 ? 1 : 0)}</i></a>`).join('')}</div>`, 'g');
const topic = (t, i) => pg(`<div class="hd"><div><small>Тема ${i + 1} из 10</small><h2><b>${t[0]}</b></h2><span style="font-size:16px" lang="tr">${t[2]}</span></div>${E(t[1], 72)}</div>
<div class="wg">${t[3].map(([w, p, r, z, e]) => `<div class="wc"><div class="wt">${E(e, 46)}<div><span class="ru">${r}</span><span class="rd">[${z}]</span></div></div><span class="de" lang="tr">${w}</span>${pl(p)}</div>`).join('')}</div>`, i % 2 ? 'g' : '', 't' + i);
T.slice(0, 5).forEach(topic);
// платформа, первая страница
pg(`${cloud}<h2>Дальше слова <b>становятся фразами</b></h2>
<p style="margin-top:12px;color:var(--ink)">В Alterna 131 блок лексики по темам. У каждой фразы перевод и чтение кириллицей. Есть ситуации: врач, аптека, магазин.</p>
<div style="position:relative;flex:1;margin:18px 0 0"><div class="abs" style="left:50%;top:0;width:250px;translate:-50%">${A('assets/img/phone-pharm.webp', 'width:100%')}</div>
<div class="abs fl" style="left:0;top:180px"><span class="tick" style="background:var(--a)">${I('translate', 'fill')}</span><span lang="tr"><b>Merhaba!</b><br><span>Привет!</span></span></div>
<div class="abs fl" style="right:0;top:270px"><span class="tick">${I('cards', 'fill')}</span><span><b>109 тренажёров</b><br><span>слова и диалоги</span></span></div>
<div class="abs" style="left:-20px;right:-20px;bottom:-60px;height:240px;background:linear-gradient(rgba(246,246,237,0),#f6f6ed 46%)"></div>
<div class="abs" style="left:0;right:0;bottom:8px;z-index:3">${btn('Что внутри платформы', DEMO)}</div></div>`);
T.slice(5).forEach((t, i) => topic(t, i + 5));
// практика
const by = w => T.flatMap(t => t[3]).find(q => q[0] === w);
const Q = ['kitap', 'çiçek', 'araba', 'göz', 'elma', 'otobüs', 'uçak', 'kedi', 'kapı', 'deniz', 'muz', 'saat'].map(by);
const cell = (q, top) => `<div class="wc" style="display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:6px;padding:8px 4px">${E(q[4], top ? 66 : 54)}${top ? `<span style="font-size:15px;line-height:1.3;color:var(--ink)" lang="tr"><b>${q[0]}</b><b style="color:#cf2930">___</b></span>` : pl(q[1]) + `<span style="font-size:14px;line-height:1.2">${q[2].split(',')[0]}</span>`}</div>`;
pg(`<h2><b>-lar</b> или <b>-ler?</b></h2><p style="margin:8px 0 14px;color:var(--ink)">Скажи слово во множественном числе вслух, потом листай к ответам.</p>
<div class="wg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${Q.map(q => cell(q, 1)).join('')}</div>`, 'g');
pg(`<h2><b>Ответы</b></h2><p style="margin:8px 0 14px;color:var(--ink)">Больше девяти верных? Отлично. Меньше? Пройди темы ещё раз завтра. Помни про saat: это исключение.</p>
<div class="wg" style="grid-template-columns:repeat(3,minmax(0,1fr))">${Q.map(q => cell(q, 0)).join('')}</div>`);
// платформа, вторая страница
pg(`<h2>100 слов есть. <b>Что&nbsp;дальше?</b></h2><p style="margin-top:10px;color:var(--ink)">Дальше нужен порядок: какая тема сегодня и какая завтра. В Alterna он расписан от A0 до C1.</p>
<div style="margin:10px auto 8px;width:322px">${A("assets/img/mac.webp", "width:100%")}</div>
<div style="display:flex;justify-content:space-between;margin-bottom:16px"><div class="ball b1">128<small>гайдов по<br>грамматике</small></div><div class="ball b2">131<small>блок<br>лексики</small></div><div class="ball b1">1716<small>фильмов,<br>книг и<br>подкастов</small></div></div>
<div class="sheet"><ul class="tl"><li>${tick}Дорожные карты по модулям</li><li>${tick}Ситуации из жизни в Турции</li><li>${tick}32 блока к экзаменам A1-C1</li></ul></div>
<div style="margin-top:auto">${btn('Получить доступ', BUY)}</div>`, 'g');
// цена
pg(`${cloud}<h2 class="c">Один платёж,<br><b>доступ навсегда</b></h2>
<div class="sheet" style="margin-top:20px;padding-bottom:26px"><p style="font-size:68px;font-weight:200;line-height:1;color:var(--ink)">30 €</p><p style="margin:6px 0 18px">Обе части, A0-A2 и B1-C1</p>
<ul class="tl"><li>${tick}128 гайдов по грамматике</li><li>${tick}131 блок лексики с чтением</li><li>${tick}109 интерактивных тренажёров</li><li>${tick}32 блока к экзаменам A1-C1</li><li>${tick}36 гайдов для работы</li><li>${tick}1716 фильмов, книг и подкастов</li></ul></div>
<p class="c" style="margin:18px 0;font-size:16px;color:var(--ink)">Подписки нет. Платформа в Notion, открывается на&nbsp;телефоне и ноутбуке</p>
<div style="margin-top:auto">${btn('Перейти к оплате', BUY)}<p class="c" style="font-size:15px;margin-top:12px">Вопросы до покупки: <a href="${WA}" style="color:var(--link);text-decoration:underline">WhatsApp</a></p></div>`);
// финал
n++; pages.push(`<section class="pg">${cloud}
${at('left:-20px;bottom:-26px;width:760px', 'antalya')}
<h2 style="margin-top:20px;font-size:36px">Начни сегодня <b>с&nbsp;первой темы</b></h2>
<p style="font-size:18px;color:var(--ink);margin:12px 0 20px">Открой тему "Дом" и назови 10 предметов вокруг себя. Это и есть первый урок.</p>
<div class="rows"><a class="row" href="${TG}">${E('📣', 46)}<div><span class="de">Канал Тимура в Telegram</span><span class="ru">@timur_turkish</span></div></a>
<a class="row" href="${DEMO}">${E('📱', 46)}<div><span class="de">Что внутри платформы</span><span class="ru">Настоящие экраны Alterna</span></div></a>
<a class="row" href="${BUY}">${E('🎓', 46)}<div><span class="de">Полный путь A0-C1</span><span class="ru">Грамматика, слова, ситуации, экзамены</span></div></a></div></section>`);
export default { title: '100 слов в картинках', html: doc('100 турецких слов в картинках. Alterna', css, pages), pages: n };
