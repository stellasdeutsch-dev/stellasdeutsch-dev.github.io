import { E, I, img, doc, LIVE, ROOT } from '../lib.mjs';
// Alterna: 28 дней турецкого дома
const S = 'timur-28-dney', NAME = 'Alterna', TITLE = '28 дней турецкого дома', LANG = 'турецк';
const COL = { ink: '#101414', card: '#EAF5F5', soft: '#E4F1F1', acc: '#D9242D', hi: '#FF8286', sec: '#176B6B', hand: '#1F8A8A', line: '#C6DEDE', edge: '#A3141D', btn: 'linear-gradient(90deg,#D31F29,#EA3239 42%,#EF4146 62%,#D31F29)' };
const LOGO = 'assets/img/logo.svg', LINKS = [['https://t.me/timur_turkish', '📣', 'Канал Тимура в Telegram', 'Турецкий каждый день'], ['DEMO', '📱', 'Что внутри платформы', 'Настоящие страницы Alterna'], ['https://wa.me/message/RCHLEOGGLZ5OC1', '💬', 'Задать вопрос', 'Напиши Тимуру в WhatsApp']];
const COVER = { sub: 'Кухня, ванная, гостиная, улица. 15&nbsp;минут в день, одна&nbsp;фраза&nbsp;вслух', name: 'турецкого дома', props: [['cay', 176, 'left:22px;bottom:22px'], ['simit', 206, 'right:4px;bottom:26px;rotate:-6deg']] };
const HOWH = 'полон турецкого';
// неделя: комната, подпись, картинка, семь заданий [задание, фраза, перевод, картинка, чтение]
const W = [
  ['Кухня', 'Называешь и просишь', '🍳', [['Назови всё, что стоит на столе', 'Bu bir fincan.', 'Это чашка', '☕', 'бу бир финджан'], ['Расскажи, что делаешь утром', 'Kahve yapıyorum.', 'Я варю кофе', '🌅', 'кахвэ япыйорум'], ['Напиши список покупок', 'Süt ve ekmek lazım.', 'Нужны молоко и хлеб', '📝', 'сют вэ экмэк лязым'], ['Готовь и комментируй', 'Soğan doğruyorum.', 'Я режу лук', '🧅', 'соан дооруйорум'], ['Назови пять любимых блюд', 'Çorbayı çok seviyorum.', 'Я очень люблю суп', '🍲', 'чорбайы чок сэвийорум'], ['Открой холодильник и назови', 'Buzdolabında peynir var.', 'В холодильнике есть сыр', '🧀', 'буздолабында пэйнир вар'], ['Повтори шесть фраз за посудой', 'Bulaşık yıkıyorum.', 'Я мою посуду', '🍽️', 'булашык йыкыйорум']]],
  ['Ванная и спальня', 'Рассказываешь о своём дне', '🛁', [['Скажи, во сколько встаёшь', 'Yedide kalkıyorum.', 'Я встаю в семь', '⏰', 'йэдидэ калкыйорум'], ['Скажи, пока чистишь зубы', 'Dişlerimi fırçalıyorum.', 'Я чищу зубы', '🪥', 'дишлэрими фырчалыйорум'], ['Опиши свой вечер', 'Akşam duş alıyorum.', 'Вечером я принимаю душ', '🚿', 'акшам душ алыйорум'], ['Опиши, что на тебе надето', 'Mavi pantolon giydim.', 'Я надел(а) синие брюки', '👖', 'мави пантолон гийдим'], ['Назови своё настроение', 'Bugün yorgunum.', 'Сегодня я устал(а)', '🥱', 'бугюн йоргунум'], ['Подпиши пять вещей', 'Yatak çok yumuşak.', 'Кровать очень мягкая', '🛏️', 'ятак чок йумушак'], ['Три фразы перед сном', 'İyi geceler!', 'Спокойной ночи!', '🌙', 'ийи гэджэлэр']]],
  ['Гостиная', 'Слушаешь, читаешь, звонишь', '🛋️', [['10 минут турецкого сериала', 'Dizi izliyorum.', 'Я смотрю сериал', '📺', 'дизи излийорум'], ['Одна песня, выпиши пять слов', 'Müzik dinliyorum.', 'Я слушаю музыку', '🎧', 'мюзик динлийорум'], ['Прочитай страницу вслух', 'Kitap okuyorum.', 'Я читаю книгу', '📖', 'китап окуйорум'], ['Скажи, где лежат пять вещей', 'Kitap masanın üstünde.', 'Книга лежит на столе', '📚', 'китап масанын юстюндэ'], ['Позвони другу на минуту', 'Arkadaşımı arıyorum.', 'Я звоню другу', '📞', 'аркадашымы арыйорум'], ['Убирай и называй действия', 'Odayı topluyorum.', 'Я убираю комнату', '🧹', 'одайы топлуйорум'], ['Расскажи о людях на фото', 'Bu benim kız kardeşim.', 'Это моя сестра', '🖼️', 'бу бэним кыз кардэшим']]],
  ['За дверью', 'Говоришь с людьми', '🔑', [['Собирайся вслух', 'Anahtarım nerede?', 'Где мой ключ?', '🔑', 'анахтарым нэрэдэ'], ['Опиши погоду из окна', 'Bugün yağmur yağıyor.', 'Сегодня идёт дождь', '🌧️', 'бугюн яамур яыйор'], ['Попрощайся, выходя из дома', 'İyi günler!', 'Хорошего дня!', '👋', 'ийи гюнлэр'], ['Спроси, где лежит сахар', 'Şeker nerede?', 'Где сахар?', '🛒', 'шэкэр нэрэдэ'], ['Расскажи, как едешь', 'Otobüsle gidiyorum.', 'Я еду на автобусе', '🚌', 'отобюслэ гидийорум'], ['Закажи напиток', 'Bir çay, lütfen.', 'Один чай, пожалуйста', '🍵', 'бир чай, лютфэн'], ['Запиши голосовое на минуту', 'Dört haftadır Türkçe öğreniyorum.', 'Я учу турецкий четыре недели', '🎙️', 'дёрт хафтадыр тюркчэ ёёрэнийорум']]],
];
// слова: [артикль, слово, перевод, картинка, чтение]
const V = [
  [['', 'fincan', 'чашка', '☕', 'финджан'], ['', 'tabak', 'тарелка', '🍽️', 'табак'], ['', 'bıçak', 'нож', '🔪', 'бычак'], ['', 'kaşık', 'ложка', '🥄', 'кашык'], ['', 'tava', 'сковорода', '🍳', 'тава'], ['', 'tencere', 'кастрюля', '🍲', 'тэнджэрэ'], ['', 'tuz', 'соль', '🧂', 'туз'], ['', 'yumurta', 'яйцо', '🥚', 'йумурта']],
  [['', 'sabun', 'мыло', '🧼', 'сабун'], ['', 'diş fırçası', 'зубная щётка', '🪥', 'диш фырчасы'], ['', 'küvet', 'ванна', '🛁', 'кювэт'], ['', 'ayna', 'зеркало', '🪞', 'айна'], ['', 'yatak', 'кровать', '🛏️', 'ятак'], ['', 'çalar saat', 'будильник', '⏰', 'чалар саат'], ['', 'duş', 'душ', '🚿', 'душ'], ['', 'tuvalet kâğıdı', 'туалетная бумага', '🧻', 'тувалэт кяыды']],
  [['', 'kanepe', 'диван', '🛋️', 'канэпэ'], ['', 'televizyon', 'телевизор', '📺', 'тэлэвизйон'], ['', 'tablo', 'картина', '🖼️', 'табло'], ['', 'ampul', 'лампочка', '💡', 'ампуль'], ['', 'bitki', 'растение', '🪴', 'битки'], ['', 'mum', 'свеча', '🕯️', 'мум'], ['', 'kitap', 'книга', '📖', 'китап'], ['', 'radyo', 'радио', '📻', 'радйо']],
  [['', 'anahtar', 'ключ', '🔑', 'анахтар'], ['', 'kapı', 'дверь', '🚪', 'капы'], ['', 'sırt çantası', 'рюкзак', '🎒', 'сырт чантасы'], ['', 'şemsiye', 'зонт', '☂️', 'шэмсийэ'], ['', 'mont', 'куртка', '🧥', 'монт'], ['', 'asansör', 'лифт', '🛗', 'асансёр'], ['', 'alışveriş arabası', 'тележка в магазине', '🛒', 'алышвэриш арабасы'], ['', 'gözlük', 'очки', '👓', 'гёзлюк']],
];
const VN = ['Дотронься до предмета и скажи: Bu bir tabak. Рода и артикля "the" в турецком нет.', 'Дотронься до предмета и назови его. Потом целиком: Bu bir ayna.', 'Много предметов? Добавь -lar или -ler: kitaplar, bitkiler.', 'Мой, моя, моё показывает окончание -m: anahtarım, gözlüğüm, şemsiyem.'];
const RULE = p => p(`<span class="lab">Прежде чем начать</span><h2 style="margin:4px 0 6px">Как это читать</h2><p style="margin-bottom:10px">Почти все буквы звучат как пишутся. Запомни восемь.</p><div class="lt">${[['c', 'дж', 'fincan', 'финджан', '☕'], ['ç', 'ч', 'çay', 'чай', '🍵'], ['ş', 'ш', 'duş', 'душ', '🚿'], ['ğ', 'тянет гласную', 'yağmur', 'яамур', '🌧️'], ['ı', 'ы', 'kapı', 'капы', '🚪'], ['ö', 'ё как в "мёд"', 'gözlük', 'гёзлюк', '👓'], ['ü', 'ю как в "тюль"', 'süt', 'сют', '🥛'], ['y', 'й', 'ayna', 'айна', '🪞']].map(([a, b, c, d, e]) => `<div><b class="big">${a}</b><span>${b}</span>${E(e, 34)}<span><b>${c}</b> ${d}</span></div>`).join('')}</div>
<p style="font-size:14.5px;margin:10px 0 12px">Буквы ё и ю в подсказках всегда значат ö и ü: губы трубочкой, без "й" в начале. Ударение чаще всего падает на последний слог.</p>
<div class="pn" style="margin-top:auto"><span class="lab">Окончание вместо предлога</span><div class="tri3" style="margin-top:8px"><span><b>ev</b>дом</span><span><b>evde</b>дома</span><span><b>evden</b>из дома</span></div><div class="tri3" style="margin-top:8px"><span><b>oda</b>комната</span><span><b>odada</b>в комнате</span><span><b>odadan</b>из комнаты</span></div><p style="font-size:14.5px;margin-top:10px">Смотри на последнюю гласную: после e, i, ö, ü идёт <b>e</b>, после a, ı, o, u идёт <b>a</b>.</p></div>`);
const EX = { a: ['Выбери окончание: -de или -da', ['ev___ (дома)', 'masa___ (на столе)', 'saat yedi___ (в семь часов)', 'oda___ (в комнате)', 'buzdolabın___ (в холодильнике)']], b: ['Скажи по-турецки', [['☕', 'Я варю кофе'], ['🥱', 'Сегодня я устал(а)'], ['🔑', 'Где мой ключ?'], ['🚌', 'Я еду на автобусе'], ['🍵', 'Один чай, пожалуйста']]] };
const ANS = [['ev<i>de</i>', 'e: значит -de', 0], ['masa<i>da</i>', 'a: значит -da', 0], ['saat yedi<i>de</i>', 'i: значит -de', 8], ['oda<i>da</i>', 'a: значит -da', 0], ['buzdolabın<i>da</i>', 'ı: значит -da', 6], ['Kahve yapıyorum.', 'Я варю кофе', 2], ['Bugün yorgunum.', 'Сегодня я устал(а)', 12], ['Anahtarım nerede?', 'Где мой ключ?', 22], ['Otobüsle gidiyorum.', 'Я еду на автобусе', 26], ['Bir çay, lütfen.', 'Один чай, пожалуйста', 27]];
const PRIZE = [['img:simit', 'Симит с чаем или любой десерт'], ['🎬', 'Серия турецкого сериала с субтитрами'], ['🎉', 'Расскажи о себе по-турецки за минуту']];
const P1 = { h: 'Не хочешь каждый день придумывать, что учить?', p: 'В Alterna маршрут уже собран по модулям: гайд, слова, тренажёр. Открыл карту и начал.', chip: ['Тимур, автор', 'турецкий C1'] };
const P2 = { p: 'В Alterna дорога продолжается до C1: сначала A0-A2, потом B1-C1. Темп выбираешь сам.', big: ['Врач, аптека, касса', 'ситуации из жизни в Турции с готовыми фразами, переводом и чтением кириллицей'], st: [['128', 'гайдов по грамматике'], ['131', 'блок лексики по темам'], ['109', 'интерактивных тренажёров'], ['1716', 'фильмов, книг и подкастов']], mac: 'assets/screens/mac-situations.webp' };
const PR = { li: ['Обе части: A0-A2 и B1-C1', '128 гайдов и 109 тренажёров', '131 блок лексики с чтением', '32 блока к экзаменам'], c: [['Начать с нуля', 'A0-A2', 'Старт с алфавита'], ['Дойти до C1', 'B1-C1', '70 гайдов по грамматике']] };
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
