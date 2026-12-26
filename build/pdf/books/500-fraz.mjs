// 500 фраз: тексты лежат в 500-fraz.txt (эмодзи|название|подзаголовок|коротко, затем немецкий|русский)
import fs from 'node:fs';
import { E, I, img, doc, LIVE, ROOT, HERE } from '../lib.mjs';
const S = '500-fraz', A = img(S), URL = `${LIVE}/${S}/`, BUY = URL + '#tarif', DEMO = URL + '#demo';
const SEC = fs.readFileSync(HERE + '/books/500-fraz.txt', 'utf8').trim().split(/^# /m).filter(Boolean).map(b => { const [h, ...l] = b.trim().split('\n'); const [e, t, s, k] = h.split('|'); return { e, t, s, k, p: l.map(x => x.split('|')) }; });
const total = SEC.reduce((a, s) => a + s.p.length, 0); if (total != 500 || SEC.length != 25) throw Error('фраз ' + total);
const f = n => `url(file://${ROOT}/${S}/assets/fonts/${n}.woff2)`;
const cy = 'unicode-range:U+0301,U+0400-045F,U+0490-0491,U+2116', la = 'unicode-range:U+0000-00FF,U+2000-206F,U+20AC';
const css = `
${[['Prata', 'prata', '400'], ['GV', 'greatvibes', '400'], ['Golos', 'golos', '400 900']].map(([n, x, w]) => `@font-face{font-family:${n};src:${f(x + '-cyrillic')};font-weight:${w};${cy}}@font-face{font-family:${n};src:${f(x + '-latin')};font-weight:${w};${la}}`).join('')}
:root{--ink:#2f2f2f;--mute:#5f5f5f;--card:#fff;--r:8px;--blue:#2F6FB0;--pink:#B21C92}
body{font:400 16px/1.52 Golos;color:#454545}
.pg{background:#F8F8F8 url(file://${ROOT}/${S}/assets/img/marble.webp) center/cover}
.sky{background:linear-gradient(160deg,#9DC3E8,#5098E1 60%,#4283C3);color:#fff}
.pf{color:#5f5f5f}.sky .pf{color:#fff}.lg{display:flex;align-items:center;gap:8px;font-weight:600}.lg img{width:22px;border-radius:5px}
.h{text-align:center;margin-bottom:6px;font-weight:400}.h .s{display:block;font:400 33px/1.18 Prata;color:#262626;letter-spacing:-.01em}.h .p{display:block;font:400 40px/1 GV;color:var(--pink);margin-top:-8px}
.sky .h .s{color:#fff}.sky .h .p{color:#FCE98C}
.sub{text-align:center;margin-bottom:14px}
.ic{width:52px;height:52px;border-radius:6px;background:linear-gradient(160deg,#8fbce8,#4283C3);color:#fff;display:grid;place-items:center;font-size:29px;flex:none}
.big{font:400 25px/1.1 Prata;color:#262626}
.row{padding:10px 14px}.de i{font-style:normal;color:var(--pink)}.pk{color:var(--pink);font-weight:600}
.mag{background:radial-gradient(120% 90% at 0 75%,#E79ACF,rgba(231,154,207,0) 60%),linear-gradient(160deg,#C468B1,#B52A97 55%,#D42BAC);color:#fff;border-radius:8px;padding:14px 18px}
.btn{display:flex;align-items:center;justify-content:center;min-height:68px;border-radius:5px;border-bottom:4px solid #C9B552;background:linear-gradient(168deg,#FDF6CC,#FBE98A 45%,#FAE35F);color:#5E4E00;font-weight:600;font-size:16px;letter-spacing:.12em;text-transform:uppercase}
.card{background:#fff;border-radius:8px;padding:15px 18px;color:#454545}
.dot li{position:relative;padding:5px 0 5px 26px;line-height:1.38;color:#333}.dot li::before{content:"";position:absolute;left:3px;top:11px;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#a9cdf0,#4283C3)}
.tb{background:#fff;border-radius:8px;overflow:hidden}.tb th{background:#5098E1;color:#fff;font-weight:600;font-size:15px}.tb td{border-top:1px solid #ececec;font-size:18px;font-weight:600}.tb td:first-child{font-weight:400;font-size:14.5px;color:#5f5f5f;line-height:1.3}
.pre{display:flex;align-items:baseline;gap:8px}.pre b{font:400 26px/1 Prata;color:var(--blue)}

.pf .toc{font-size:13.5px;font-weight:600;color:var(--blue);padding:8px 14px;margin:-8px 0;border-radius:99px;background:#fff}
.li{flex:1;display:flex;flex-direction:column;background:#fff;border-radius:10px;padding:2px 16px 2px 12px}
.q{flex:1 0 auto;display:flex;align-items:center;gap:10px;padding:5px 0;border-top:1px solid #e9ecef}.q:first-child{border-top:0}
.q>i{font:400 14px/1 Golos;color:var(--blue);width:27px;flex:none;text-align:right}
.q .de{font-size:18px;line-height:1.22;text-wrap:balance}.q .ru{font-size:15px;line-height:1.28;margin-top:2px;color:#5a5a5a}
.top{display:flex;align-items:center;gap:12px;margin-bottom:12px}.top b{display:block;font:400 25px/1.1 Prata;color:#262626}.top span span{display:block;font:400 25px/1 GV;color:var(--pink);margin-top:-1px}.top em{margin-left:auto;font-style:normal;font-size:14px;color:#5f5f5f;white-space:nowrap}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:6px 8px;flex:1;grid-auto-rows:1fr}.g2 a{display:flex;align-items:center;gap:8px;background:#fff;border-radius:8px;padding:0 9px;font-size:14.5px;font-weight:600;line-height:1.12;color:#2f2f2f}
.bub{position:absolute;background:#fff;color:#2f2f2f;font:400 22px/1 Prata;padding:15px 18px;border-radius:18px;white-space:nowrap}
.nm{font:400 46px/1 GV;color:var(--pink);width:40px;text-align:center;flex:none}
`;
let n = 0; const pages = [], raw = (cls, inner, id = '') => { n++; pages.push(`<section class="pg ${cls}" ${id && `id="${id}"`}>${inner}</section>`); };
const pg = (inner, cls = '', id = '', toc = 0) => raw(cls, inner + `<div class="pf"><a class="lg" href="${URL}">${A('assets/img/logo.webp')}Stellas</a>${toc ? '<a class="toc" href="#toc">Все ситуации</a>' : ''}<span>${n + 1}</span></div>`, id);
const H = (a, b) => `<h2 class="h"><span class="s">${a}</span><span class="p">${b}</span></h2>`;
const btn = (t, h) => `<a class="btn" href="${h}">${t}</a>`;
const li = (...x) => `<ul class="dot">${x.map(t => `<li>${t}</li>`).join('')}</ul>`;
const fern = (w, st) => `<div class="abs" style="width:${w}px;${st}">${A('assets/img/fern.webp', 'width:100%')}</div>`;
const hl = t => t.replace(/\[(.+?)\]/g, '<i>$1</i>');
const row = (e, d, r) => `<div class="row">${E(e, 48)}<div><span class="de">${hl(d)}</span><span class="ru">${r}</span></div></div>`;

const DEMOPAGE = () => pg(`${H('Слова', 'со звуком и карточками')}<p class="sub" style="color:#fff">В Stellas 7500+ слов с озвучкой по ситуациям, карточки для повторения и грамматика по-русски.</p>
<div style="flex:1;position:relative">${fern(150, 'left:-44px;top:200px;rotate:-20deg')}${fern(150, 'right:-44px;top:200px;rotate:20deg;scale:-1 1')}<div class="abs" style="left:-14px;width:378px;bottom:12px">${A('assets/img/podium.webp', 'width:100%')}</div><div class="abs" style="left:28px;top:4px;width:196px;rotate:-5deg">${A('assets/img/phone-grammar.webp', 'width:100%')}</div><div class="abs" style="right:20px;top:34px;width:186px;rotate:6deg">${A('assets/img/phone-cards.webp', 'width:100%')}</div></div>${btn('Открыть демо', DEMO)}`, 'sky');

raw('', `<a class="lg" href="${URL}" style="font-size:18px">${A('assets/img/logo.webp', 'width:36px;border-radius:9px')}Stellas</a>
<p class="c" style="margin-top:32px;font-size:14px;letter-spacing:.14em">НЕМЕЦКИЙ САМОСТОЯТЕЛЬНО</p>
<h1 class="h" style="margin-top:8px"><span class="s" style="font-size:68px;line-height:1.05">500 ФРАЗ</span><span class="p" style="font-size:66px;margin-top:-14px">на каждый день</span></h1>
<p class="c" style="font-size:18px;margin:16px auto 0;max-width:310px">25 ситуаций с переводом: кафе, врач, ведомства, работа, друзья</p>
<div class="abs" style="left:0;right:0;bottom:0;height:390px;background:linear-gradient(160deg,#9DC3E8,#5098E1 60%,#4283C3)"></div>
${fern(230, 'left:-44px;bottom:140px;rotate:-14deg')}${fern(230, 'right:-44px;bottom:140px;rotate:14deg;scale:-1 1')}
<div class="abs" style="left:-24px;width:438px;bottom:44px">${A('assets/img/podium.webp', 'width:100%')}</div>
<div class="bub abs" style="left:30px;bottom:352px;border-bottom-left-radius:3px">Wie geht es Ihnen?</div>
<div class="bub abs" style="right:30px;bottom:286px;border-bottom-right-radius:3px;background:#FAE35F">Danke, gut!</div>
<div class="bub abs" style="left:30px;bottom:220px;border-bottom-left-radius:3px;background:#B52A97;color:#fff">Einen Kaffee, bitte.</div>
<div class="bub abs" style="right:30px;bottom:154px;border-bottom-right-radius:3px;background:#2F6FB0;color:#fff">Kommt sofort!</div>`);
const first = i => 4 + i * 2 + (i >= 12 ? 1 : 0); // страница, с которой начинается ситуация
pg(`${H('Все ситуации', 'нажмите и откройте')}<div class="g2" style="margin-top:8px">${SEC.map((s, i) => `<a href="#s${i + 1}">${E(s.e, 27)}<span>${s.k}</span></a>`).join('')}<a href="#kak" style="background:#B52A97;color:#fff">${E('🚀', 27)}<span>Как учить</span></a></div>`, '', 'toc');
pg(`${H('Как учить', '20 фраз в день')}<p class="sub">Одна ситуация в день, и через 25 дней пройдены все 500.</p><div class="fill">
${[['👀', 'Прочитайте', 'Десять фраз на экране, сначала немецкий, потом перевод'], ['🗣️', 'Скажите вслух', 'Каждую фразу три раза'], ['🙈', 'Проверьте себя', 'Закройте немецкую строку и вспомните ее'], ['🔁', 'Вернитесь завтра', 'Вчерашние фразы повторите за две минуты'], ['📍', 'Скажите в жизни', 'Одну фразу в магазине, на работе или соседу']].map(([e, t, d]) => `<div class="row" style="padding:10px 14px">${E(e, 44)}<div><span class="de">${t}</span><span class="ru">${d}</span></div></div>`).join('')}
<div class="mag"><b>Sie или du</b><p style="margin-top:4px;line-height:1.42">Sie говорят незнакомым, врачам и чиновникам. Du говорят друзьям, семье и детям. На ты переходят по предложению.</p></div></div>`, '', 'kak', 1);
let k = 0;
SEC.forEach((s, i) => {
  if (i == 12) DEMOPAGE();
  if (n + 1 != first(i)) throw Error('страница ' + s.t);
  for (const h of [0, 1]) pg(`<div class="top">${E(s.e, 46)}<span><b>${s.t}</b><span>${s.s}</span></span><em>${h + 1} из 2</em></div><div class="li">${s.p.slice(h * 10, h * 10 + 10).map(([d, r]) => `<div class="q"><i>${++k}</i><div><span class="de" lang="de">${d}</span><span class="ru">${r}</span></div></div>`).join('')}</div>${s.e == '💊' && h ? '<div class="mag c" style="margin-top:10px;padding:10px 14px"><b>112</b> скорая и пожарные, <b>110</b> полиция</div>' : ''}`, '', h ? '' : 's' + (i + 1), 1);
});
pg(`${H('Дальше', 'по готовому плану')}<p class="sub">Фразы уже с вами. План ведет от нуля до C1, тема за темой.</p>
<div style="position:relative;height:222px;margin:0 -20px"><div class="abs" style="right:0;bottom:0;width:300px;height:150px;background:linear-gradient(160deg,#C468B1,#D42BAC);clip-path:polygon(30% 0,100% 0,100% 100%,0 100%)"></div><div class="abs" style="left:10px;top:0;width:370px">${A('assets/img/macbook-library.webp', 'width:100%')}</div></div>
<div class="fill" style="margin-top:12px">${[['map-trifold', 'Дорожная карта', '28 недель до A2 и 72 недели до C1'], ['cards-three', 'Слова по ситуациям', '7500+ слов: врач, банк, аренда'], ['certificate', 'Экзамены', '392 гайда: Goethe, telc, ÖSD, TestDaF'], ['film-slate', 'Библиотека', 'Фильмы, книги и подкасты по уровню']].map(([i, t, d]) => `<div class="row" style="padding:8px 12px"><span class="ic" style="width:44px;height:44px;font-size:25px">${I(i, 'fill')}</span><div><span class="de" style="font-size:17px">${t}</span><span class="ru">${d}</span></div></div>`).join('')}</div>
<div style="margin-top:12px">${btn('Получить доступ', BUY)}</div>`);
pg(`${H('Весь путь', 'от A0 до C1')}<div class="card" style="margin-top:12px;padding:18px 20px"><b style="font-size:18px">A0-A2 и B1-C1 вместе</b>${li('340+ гайдов: от алфавита до C1', '7500+ слов с озвучкой по темам', 'Карточки с интервальным повторением', 'Гайды: чтение, слушание, разговор, письмо', 'Контрольные точки на каждом уровне')}</div>
<div class="mag" style="margin-top:10px"><b style="letter-spacing:.08em">БОНУСЫ</b><p style="margin-top:4px;line-height:1.45">Подборка фильмов, книг и подкастов, гайды к экзаменам, материалы о мотивации</p></div>
<div class="c" style="margin:auto 0"><span style="font:400 60px/1 Prata;color:#262626">30 €</span><p>за весь путь A0-C1, один раз</p></div>${btn('Перейти к оплате', BUY)}`);
raw('sky', `<a class="lg" href="${URL}" style="font-size:17px">${A('assets/img/logo.webp', 'width:34px;border-radius:9px')}Stellas</a><div style="margin-top:28px">${H('Первый шаг', 'уже сегодня')}</div><p class="c" style="font-size:17.5px;margin:8px 0 20px">Выберите ситуацию, которая ждет вас на этой неделе, и скажите вслух ее первые десять фраз.</p>
<div class="rows">${[['https://t.me/stellas_d', '📣', 'Канал в Telegram', 'Бесплатные материалы'], [DEMO, '📱', 'Демо платформы', 'Посмотрите ее до покупки'], [BUY, '🎓', 'Весь путь A0-C1', 'План, слова и экзамены']].map(([h, e, t, d]) => `<a class="row" href="${h}">${E(e, 44)}<div><span class="de">${t}</span><span class="ru">${d}</span></div></a>`).join('')}</div>
${fern(200, 'left:-30px;bottom:96px;rotate:-12deg')}${fern(200, 'right:-30px;bottom:96px;rotate:12deg;scale:-1 1')}<div class="abs" style="left:-24px;width:438px;bottom:-14px">${A('assets/img/podium.webp', 'width:100%')}</div><div class="abs" style="left:113px;bottom:52px;width:164px">${A('assets/img/phone-home.webp', 'width:100%')}</div>`);
export default { title: '500 немецких фраз на каждый день', html: doc('500 немецких фраз на каждый день. Stellas', css, pages), pages: n };
