(()=>{
if(location.hash)history.replaceState(null,'',location.pathname+location.search);
if('scrollRestoration'in history)history.scrollRestoration='manual';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const FX=window.FX={},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const V='aıoueiöü',BACK='aıou',H4={a:'ı','ı':'ı',e:'i',i:'i',o:'u',u:'u','ö':'ü','ü':'ü'};
const lastV=w=>[...w].filter(c=>V.includes(c)).pop();
/* бирка хозяина: 0 мой, 1 твой, 2 его, 3 наш, 4 ваш, 5 их */
const poss=(w,p)=>{const v=lastV(w),h=H4[v],op=V.includes([...w].pop());return p===5?(BACK.includes(v)?'ları':'leri'):[(op?'':h)+'m',(op?'':h)+'n',(op?'s':'')+h,(op?'':h)+'m'+h+'z',(op?'':h)+'n'+h+'z'][p]};
const cap=s=>s.charAt(0).toLocaleUpperCase('tr')+s.slice(1);
const T=(w,t)=>`<span class="w" lang="tr">${w}<i class="t">${t}</i></span>`;
const SPK=t=>`<button class="spk" data-say="${t}" aria-label="Послушать: ${t}"><svg><use href="#spk"/></svg></button>`;
const press=(box,b)=>$$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));
const chips=(box,list,html,on,start=0)=>{box.innerHTML=list.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===start}">${html(x)}</button>`).join('');box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;press(box,b);on(+b.dataset.i,true)})};

/* голос */
let voice=null;const syn=window.speechSynthesis;
const pick=()=>{const v=syn.getVoices();voice=v.find(x=>/^tr/i.test(x.lang))||null;document.body.classList.toggle('novoice',v.length>0&&!voice)};
if(syn){pick();syn.addEventListener&&syn.addEventListener('voiceschanged',pick)}else document.body.classList.add('novoice');
const speak=t=>{if(!syn||document.body.classList.contains('novoice'))return;syn.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';if(voice)u.voice=voice;u.rate=.88;syn.speak(u)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say)});

/* лента с чемоданами */
const CASES=[
 {t:'un',img:'bavulun',ru:'твой чемодан',x:'Так ты скажешь соседу. У соседа шесть пар тапок на три дня.'},
 {t:'umuz',img:'bavulumuz',ru:'наш чемодан',x:'Арбуз, мяч и круг. Сразу видно, летели семьёй.'},
 {t:'um',img:'bavulum',ru:'мой чемодан',x:'Вот он! Ласты, полотенце и словарь, который ты ни разу не открыл.',me:1},
 {t:'u',img:'bavulu',ru:'его или её чемодан',x:'Четыре головки сыра. Одну уже начали. Мужской род или женский, в турецком не видно.'},
 {t:'ları',img:'bavullari',ru:'их чемодан',x:'Внутри кот. Билета у кота нет, он из <a href="../turkce-kedi-nerede/">другого гайда</a>.'},
 {t:'unuz',img:'bavulunuz',ru:'ваш чемодан',x:'Лукум в подарок всему отделу. Так говорят и компании, и одному человеку на вы.'}];
const belt=$('#belt'),rail=$('#rail'),stage=$('#stage'),opened=new Set();
const bags=CASES.map((c,i)=>{const b=document.createElement('button');b.className='bag';b.setAttribute('aria-label','Открыть чемодан с биркой bavul'+c.t);b.innerHTML=`<img src="media/case.webp" width="900" height="684" alt=""><i class="tag"><b lang="tr">bavul<em>${c.t}</em></b><u class="code"></u></i>`;belt.append(b);b.addEventListener('click',()=>{if(moved>6)return;open(i,b)});return b});
let off=0,vel=0,W=0,G=0,L=0,U=0,hold=0,moved=0,vis=true;const BASE=calm?0:-46;
const size=()=>{W=bags[0].offsetWidth;U=parseFloat(getComputedStyle(rail).backgroundSize);const vw=belt.clientWidth;G=Math.max(W*1.04,(vw+W)/6);L=G*6;if(!off)off=vw<700?-G*.12-G*0:G*.06;place()};
const place=()=>{bags.forEach((b,i)=>{let x=(i*G+off)%L;if(x<-W)x+=L;if(x>L-W)x-=L;b.style.transform=`translate3d(${x}px,0,0)`});rail.style.backgroundPositionX=(off%U)+'px'};
new ResizeObserver(size).observe(belt);
let last=performance.now(),drag=null,hover=false;
const step=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;if(!vis||document.hidden)return;if(drag===null){const goal=hold||hover?0:BASE;vel+=(goal-vel)*Math.min(1,dt*(Math.abs(vel)>90?1.6:4));off+=vel*dt;if(Math.abs(vel)>.3)place()}FX.swing&&FX.swing(vel)};
const loop=()=>{step(performance.now());requestAnimationFrame(loop)};requestAnimationFrame(loop);
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting}).observe(belt);
belt.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,o:off,t:performance.now(),lx:e.clientX};moved=0});
addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-drag.x;moved=Math.max(moved,Math.abs(d));if(moved>6){belt.classList.add('drag');off=drag.o+d;const n=performance.now();vel=vel*.6+(e.clientX-drag.lx)/Math.max(1,n-drag.t)*1000*.4;drag.t=n;drag.lx=e.clientX;place()}});
const drop=()=>{if(!drag)return;drag=null;belt.classList.remove('drag');vel=Math.max(-1500,Math.min(1500,vel))};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
belt.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')hover=!!e.target.closest('.bag')});belt.addEventListener('pointerleave',()=>{hover=false});
belt.addEventListener('focusin',e=>{const b=e.target.closest('.bag');if(!b||!b.matches(':focus-visible'))return;hold=1;const r=b.getBoundingClientRect();if(r.left<10||r.right>innerWidth-10){off+=innerWidth/2-r.width/2-r.left;place()}});
belt.addEventListener('focusout',()=>{hold=0});
const got=(c)=>{const n=opened.size,all=n===6;stage.innerHTML=`<div class="got"><div class="gi"><img src="media/o-${c.img}.webp" width="1000" height="860" alt="Открытый чемодан"></div><div class="gw"><p class="big">${T('bavul',c.t)}</p>${SPK('bavul'+c.t)}</div><p class="gr">${cap(c.ru)}</p><p>${c.x}</p><p class="cnt" aria-label="Открыто ${n} из 6">${CASES.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}<span>${all?'Все шесть!':n+' из 6'}</span></p>${all?'<a class="btn" href="#birki">Как это устроено</a>':''}</div>`};
const open=(i,b)=>{const c=CASES[i];opened.add(i);const show=()=>got(c);
 b.classList.add('open');if(!$('small',b))$('b',$('.tag',b)).insertAdjacentHTML('afterend',`<small>${c.ru.replace(' чемодан','')}</small>`);
 const r=stage.getBoundingClientRect();if(innerWidth<960&&r.top+430>innerHeight)scrollTo({top:scrollY+belt.getBoundingClientRect().top-16,behavior:calm?'auto':'smooth'});
 speak('bavul'+c.t);FX.open?FX.open(b,stage,show):show()};
const warm=()=>CASES.forEach(c=>{new Image().src=`media/o-${c.img}.webp`});addEventListener('load',()=>setTimeout(warm,900));

/* перекидные ячейки */
const CELL='<i class="c"><b class="a"><s></s></b><b class="z"><s></s></b><b class="fa"><s></s></b><b class="fz"><s></s></b></i>';
const paint=(h,ch,y)=>{h.firstChild.textContent=ch;h.classList.toggle('y',y)};
const setC=(c,ch,y)=>{c.ch=ch;c.y=y;paint(c.children[0],ch,y);paint(c.children[1],ch,y)};
const flaps=(row,word,from,delay=0)=>{const cs=$$('.c',row),l=[...word];cs.forEach((c,i)=>{const ch=l[i]||'',y=!!ch&&i>=from;if(c.goal===ch+y)return;c.goal=ch+y;FX.flip?FX.flip(c,ch,y,delay+i*.045):setC(c,ch,y)})};
window.FLAP={paint,setC};

/* табло: шесть хозяев */
const M=['мой','твой','его, её','наш','ваш','их'],F=['моя','твоя','его, её','наша','ваша','их'],B=['benim','senin','onun','bizim','sizin','onların'];
const TH=[['bavul','чемодан'],['ev','дом'],['telefon','телефон'],['gül','роза',1],['kız','дочка',1],['araba','машина',1],['oda','комната',1]];
const board=$('#board');board.innerHTML=B.map((b,i)=>`<li><p class="who"><b lang="tr">${b}</b><span>${M[i]}</span></p><button class="flaps" aria-label="">${CELL.repeat(11)}</button><span class="tr"></span></li>`).join('');
let th=0;
const drawBoard=()=>{const [w,ru,f]=TH[th],v=lastV(w),op=V.includes([...w].pop());$$('li',board).forEach((li,i)=>{const s=poss(w,i),r=$('.flaps',li);$('.who span',li).textContent=(f?F:M)[i];$('.tr',li).textContent=(f?F:M)[i]+' '+ru;r.dataset.say=w+s;r.setAttribute('aria-label',w+s+', '+(f?F:M)[i]+' '+ru);flaps(r,w+s,w.length,i*.09)});
 $('#bnote').innerHTML=op?`<b lang="tr">${w}</b> кончается на гласную, поэтому бирки короче: просто m и n. У третьей строки появилась s, про неё ниже.`:`Последняя гласная в <b lang="tr">${w}</b> это ${v}, поэтому в бирках стоит <b>${H4[v]}</b>. У onların своя бирка: <span class="w">-ları</span> или <span class="w">-leri</span>.`};
FX.board=()=>{$$('.c',board).forEach(c=>{c.goal=null});drawBoard()};
chips($('#bchips'),TH,x=>`<span lang="tr">${x[0]}</span><small>${x[1]}</small>`,i=>{th=i;drawBoard()});drawBoard();

/* рентген */
const X=[
 {w:'telefon',ru:'мой телефон',k:'telefon',b:[10.9,18.2,25.6,33.9],n:'Телефон'},
 {w:'gözlük',s:'gözlüğ',ru:'мои очки',k:'gozluk',b:[36.2,25.6,26.2,25.3],n:'Очки',e:'Буква k на выходе стала ğ. Почему, покажет рамка ниже.'},
 {w:'kitap',s:'kitab',ru:'моя книга',k:'kitap',b:[62.8,17.8,27,35.7],n:'Книга',e:'Буква p на выходе стала b. Почему, покажет рамка ниже.'},
 {w:'kamera',ru:'моя камера',k:'kamera',b:[38,49,25.4,26.9],n:'Камера',e:'Слово само кончается на гласную. Вторая лишняя, хватит одной m.'},
 {w:'terlik',s:'terliğ',ru:'мои тапки',k:'terlik',b:[65,51.5,24.4,32.2],n:'Тапки',e:'И здесь k стала ğ.'},
 {w:'kemer',ru:'мой ремень',k:'kemer',b:[10.6,51.6,22.6,29.9],n:'Ремень'},
 {w:'anahtar',ru:'мой ключ',k:'anahtar',b:[31.5,68.5,26,17.2],n:'Ключ'},
 {w:'şemsiye',ru:'мой зонт',k:'semsiye',b:[34.5,13.3,34,16.7],n:'Зонт',e:'Слово кончается на гласную, поэтому хватит одной m.'}];
const xbox=$('#xbox'),xout=$('#xout');
X.forEach((x,i)=>{const b=document.createElement('button');b.className='xi';b.style.cssText=`left:${x.b[0]}%;top:${x.b[1]}%;width:${x.b[2]}%;height:${x.b[3]}%`;b.setAttribute('aria-label',x.n);b.setAttribute('aria-pressed','false');b.innerHTML=`<img data-s="media/x-${x.k}.webp" alt="">`;b.onclick=()=>scan(i,b);xbox.append(b)});
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){$$('[data-s]',xbox).forEach(m=>{m.src=m.dataset.s});o.disconnect()}},{rootMargin:'900px'}).observe(xbox);
const mark=w=>{const a=[...w];let k=-1;a.forEach((c,i)=>{if(V.includes(c))k=i});return a.map((c,i)=>i===k?`<span class="lv">${c}</span>`:c).join('')};
const scan=(i,b)=>{const x=X[i],s=x.s||x.w,t=poss(s,0),v=lastV(x.w),full=s+t;xbox.classList.add('sel');$$('.xi',xbox).forEach(q=>q.setAttribute('aria-pressed',q===b));
 $$('#rule li').forEach(l=>l.classList.toggle('on',l.dataset.v===H4[v]));
 xout.innerHTML=`<div class="xr"><p class="big"><span class="w" lang="tr">${mark(s)}<i class="t">${t}</i></span></p>${SPK(full)}</div><p class="ru">${cap(x.ru)}</p><p>Последняя гласная ${v}${V.includes([...x.w].pop())?'.':`, в бирке ${H4[v]}.`} ${x.e||''}</p>`;
 if(FX.scan)FX.scan(b);if(b.dataset.quiet)delete b.dataset.quiet;else speak(full)};
{const b=$$('.xi',xbox)[0];b.dataset.quiet=1;scan(0,b)}

/* подушка s */
const PL=[['araba','его машина'],['oda','её комната'],['kedi','его кошка'],['çanta','её сумка'],['anne','его мама']];
const pil=(i,go)=>{const [w,ru]=PL[i],h=H4[lastV(w)],full=w+'s'+h;$('#pstem').textContent=w;$('#ptail').textContent=h;$('#pout').innerHTML=`<span><b lang="tr">${full}</b>, ${ru}</span>${SPK(full)}`;if(go){FX.pillow&&FX.pillow();speak(full)}};
chips($('#pchips'),PL,x=>`<span lang="tr">${x[0]}</span>`,pil);pil(0);

/* рамка */
const GT=[['kitap','b','моя книга'],['köpek','ğ','моя собака'],['ağaç','c','моё дерево'],['yoğurt','d','мой йогурт'],['süt','','моё молоко']];
const gate=(i,go)=>{const [w,c,ru]=GT[i],a=[...w],l=a.pop(),n=c||l,t=poss(w,0),full=a.join('')+n+t;const end=()=>{$('#gword').innerHTML=`${a.join('')}<span class="gl ${c?'good':''}">${n}</span><i class="t">${t}</i>`;$('#gru').textContent=cap(ru)};
 if(go&&FX.gate){$('#gword').innerHTML=`${a.join('')}<span class="gl">${l}</span>`;$('#gru').textContent='';FX.gate(!!c,end)}else end();if(go)speak(full)};
FX.gate0=()=>gate(0,true);
chips($('#gchips'),GT,x=>`<span lang="tr">${x[0]}</span>`,gate);gate(0);

/* спор за чемодан */
{const me=$('#bme'),he=$('#bhe'),say=(e,t,r)=>{e.innerHTML=`<span lang="tr">${t}</span>${r}`};
$('#tg1').onclick=()=>{say(me,'Bavulum.','Мой чемодан.');say(he,'Hayır, benim bavulum!','Нет, мой чемодан!');speak('Bavulum.');FX.tug&&FX.tug(0)};
$('#tg2').onclick=()=>{say(me,'Benim bavulum!','МОЙ чемодан!');say(he,'Pardon, karıştırdım.','Простите, перепутал.');speak('Benim bavulum!');FX.tug&&FX.tug(1)}}

/* var и yok */
const WH=[['bavul','чемодан','чемодана'],['para','деньги','денег'],['telefon','телефон','телефона'],['kedi','кошка','кошки'],['sorun','проблема','проблемы'],['araba','машина','машины']],RW=['У меня','У тебя','У него, у неё','У нас','У вас','У них'];
let fw=0,ft=0,fv=0;
const form=go=>{const w=WH[ft],s=poss(w[0],fw),q=fv?'var':'yok',full=cap(w[0]+s)+' '+q+'.';$('#fbig').innerHTML=`${T(cap(w[0]),s)} ${q}`;$('#fru').textContent=`${RW[fw]} ${fv?'есть '+w[1]:'нет '+w[2]}.`;$('#fvar').setAttribute('aria-pressed',!!fv);$('#fyok').setAttribute('aria-pressed',!fv);if(go){speak(full);FX.stamp&&FX.stamp($('#fbig'))}};
chips($('#fwho'),B,(x)=>['моё','твоё','его, её','наше','ваше','их'][B.indexOf(x)],i=>{fw=i;form(1)});
chips($('#fwhat'),WH,x=>x[1],i=>{ft=i;form(1)});
$('#fvar').onclick=()=>{fv=1;form(1)};$('#fyok').onclick=()=>{fv=0;form(1)};form();

$$('.twin').forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-expanded','true');FX.twin&&FX.twin(b)}));

/* брак */
$('#errs').innerHTML=[
 ['benim bavul','мой чемодан','benim bavulum','Без бирки чемодан ничей. Среди своих так иногда говорят, на экзамене вешай бирку.'],
 ['arabaım','моя машина','arabam','После гласной хватает одной m.'],
 ['evsi','его дом','evi','Подушка s ложится только между гласными. Ev кончается на согласную.'],
 ['kitapım','моя книга','kitabım','Рамка звенит: перед гласной p становится b.'],
 ['telefonım','мой телефон','telefonum','Последняя гласная o просит u.'],
 ['Ben var kedi','у меня есть кошка','Kedim var','Хозяин уже на бирке, var стоит в конце.']
].map(e=>`<li><button class="err" aria-expanded="false" data-say="${e[2]}"><span class="bad" lang="tr">${e[0]}</span><small>${e[1]}</small><span class="fix"><b lang="tr">${e[2]}</b><span>${e[3]}</span></span></button></li>`).join('');
$$('.err').forEach(b=>b.addEventListener('click',()=>{if(b.getAttribute('aria-expanded')==='true')return;b.setAttribute('aria-expanded','true');FX.err&&FX.err(b)}));

/* проверка */
const Q=[
 {ru:'мой телефон',w:'telefon…',o:['-ım','-um','-im','-üm'],a:1,f:'telefonum',y:'Последняя гласная o, в бирке u.'},
 {ru:'твоя комната',o:['odaın','odası','odan','odam'],a:2,y:'После гласной хватает одной n.'},
 {ru:'его машина',o:['arabası','arabaı','arabayı','araban'],a:0,y:'Между двумя гласными лежит подушка s.'},
 {ru:'наш дом',o:['eviniz','evim','evleri','evimiz'],a:3,y:'Наш это -imiz. Eviniz значит ваш дом.'},
 {ru:'моя книга',o:['kitapım','kitabım','kitapm','kitabı'],a:1,y:'Перед гласной p становится b.'},
 {ru:'ваш чемодан',o:['bavulunuz','bavulumuz','bavulun','bavulları'],a:0,y:'Ваш это -unuz. С буквой m вышло бы наш.'},
 {q:'У меня нет денег.',o:['Ben yok para','Param var','Param yok','Paran yok'],a:2,y:'Бирка на вещи, yok в конце.'},
 {q:'Прохожий тебе: <b lang="tr">Köpeğin çok tatlı!</b><br>Чью собаку он хвалит?',o:['Свою','Твою','Нашу','Их'],a:1,tx:1,s:'Köpeğin çok tatlı!',y:'Köpeğin, твоя собака. Çok tatlı, очень милая.'},
 {q:'<b lang="tr">Evi görüyorum.</b><br>Что ты видишь?',o:['Дом','Его окно','Мой дом','Чужой чемодан'],a:0,tx:1,s:'Evi görüyorum.',y:'Стоит вопрос “что вижу”, значит, это винительный падеж.'},
 {q:'Чей это чемодан?',o:['Bu kim bavul?','Bu ne bavul?','Bu kimin bavulu?','Bavul nerede?'],a:2,y:'Kimin, чей. И на чемодане всё равно висит бирка.'}];
const quiz=$('#quiz');let qi=0,ok=0;
const ask=()=>{const q=Q[qi];quiz.innerHTML=`<div class="qtop"><span>Заявка ${qi+1} из 10</span><span>Верно: ${ok}</span></div><div class="bar"><i style="width:${qi*10}%"></i></div><div class="q">${q.q?`<p>${q.q}</p>`:`<p>${cap(q.ru)}</p>${q.w?`<span class="d" lang="tr">${q.w}</span>`:''}`}</div><div class="opts ${q.w?'':'o2'}">${q.o.map((o,i)=>`<button class="opt ${q.tx?'txt':''}" ${q.tx?'':'lang="tr"'} data-i="${i}">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><button class="btn qnext">${qi===9?'Узнать результат':'Следующая заявка'}</button>`};
const fin=()=>{const t=ok===10?['Весь багаж найден','Тебя можно ставить за стойку. Притяжательные бирки твои.']:ok>=7?['Почти всё доехало','Один или два чемодана застряли. Загляни ещё раз к подушке и рамке.']:['Часть багажа улетела дальше','Вернись к табло и рентгену, там всё видно. Потом закрой заявки ещё раз.'];
 quiz.innerHTML=`<div class="res"><div class="qtop"><span>Результат</span></div><p class="sc">${ok} из 10</p><h3>${t[0]}</h3><p style="margin-top:8px">${t[1]}</p><div class="btns"><button class="btn" id="copy">Скопировать для комментария</button><button class="btn l" id="re">Пройти ещё раз</button></div></div>`;FX.stamp&&FX.stamp($('.sc',quiz));
 $('#re').onclick=()=>{qi=ok=0;ask()};$('#copy').onclick=async e=>{const b=e.currentTarget,s=`Bu kimin bavulu? ${ok} из 10. ${location.origin+location.pathname}`;try{await navigator.clipboard.writeText(s)}catch{const a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();document.execCommand('copy');a.remove()}b.textContent='Скопировано'}};
quiz.addEventListener('click',e=>{const b=e.target.closest('.opt');if(b&&!b.disabled){const q=Q[qi],i=+b.dataset.i,os=$$('.opt',quiz),r=q.f||q.o[q.a];os.forEach(x=>x.disabled=true);os[q.a].classList.add('ok');if(i===q.a)ok++;else b.classList.add('bad');
  $('.fb',quiz).innerHTML=`<b>${i===q.a?'Верно.':`Правильно: <span ${q.tx?'':'lang="tr"'}>${r}</span>${/[.?!]$/.test(r)?'':'.'}`}</b> ${q.y}`;$('.qtop span:last-child',quiz).textContent='Верно: '+ok;$('.bar i',quiz).style.width=(qi+1)*10+'%';$('.qnext',quiz).classList.add('on');speak(q.s||r);FX.answer&&FX.answer(os[q.a],i===q.a?null:b);return}
 if(e.target.closest('.qnext')){qi++;qi<10?ask():fin()}});
ask();

/* табло рейсов */
$$('#dep li').forEach(li=>{li.insertAdjacentHTML('beforeend',`<div class="flaps" role="img" aria-label="Статус: ${li.dataset.s.toLowerCase()}">${CELL.repeat(8)}</div>`);flaps($('.flaps',li),li.dataset.s,0)});
FX.dep=li=>{$$('.c',li).forEach(c=>{c.goal=null});flaps($('.flaps',li),li.dataset.s,0)};

/* экраны на ноутбуке */
{const D=[['home','Главная','План, грамматика, слова и подборки на одной странице'],['temy','Слова по темам','Еда, ресторан, семья, транспорт, дом. Всего 131 блок'],['saat','Гайд про время','Который час по-турецки, история у часовой башни'],['dela','Турецкий для дел','Врач, аптека, касса, возврат товара'],['firin','Гайд про множественное число','Урок в пекарне в Кадыкёе'],['chisla','Гайд про числа','Числа, возраст и цены в картинках'],['treker','Трекер занятий','Видно, сколько ты читаешь, слушаешь и говоришь']];
const lap=$('#lap'),scr=$('#scr'),dots=$('#ldots'),cp=$('#lcap'),n=D.length;let c=0,used=false,seen=false,hv=false,tm=0;
const im=D.map(([k,t,d])=>{const i=new Image();i.alt=t+'. '+d;i.draggable=false;i.dataset.s='media/s-'+k+'.webp';i.pos=null;scr.append(i);return i});
D.forEach(([,t],i)=>{const b=document.createElement('button');b.setAttribute('aria-label',t);b.onclick=()=>{stop();go(i)};dots.append(b)});
const at=i=>{let o=(i-c)%n;if(o<0)o+=n;return o>n/2?o-n:o};
const draw=dx=>im.forEach((x,i)=>{const o=at(i);x.classList.toggle('jump',x.pos===null||Math.abs(o-x.pos)>1);x.pos=o;x.style.transform='translateX('+(o*100+dx)+'%)';x.setAttribute('aria-hidden',o!==0);if(seen&&Math.abs(o)<2&&!x.src)x.src=x.dataset.s});
const go=i=>{c=(i+n)%n;draw(0);const [,t,d]=D[c];cp.innerHTML='<b>'+t+'</b>'+d;$$('button',dots).forEach((b,k)=>b.setAttribute('aria-current',k===c))};
const stop=()=>{used=true;clearInterval(tm);cp.setAttribute('aria-live','polite')};
const auto=on=>{clearInterval(tm);if(on&&!used&&!calm)tm=setInterval(()=>{if(!hv&&!document.hidden)go(c+1)},3200)};
new IntersectionObserver(e=>{if(!seen&&e.some(x=>x.isIntersecting)){seen=true;draw(0)}},{rootMargin:'700px'}).observe(lap);
new IntersectionObserver(e=>auto(e[e.length-1].isIntersecting),{threshold:.45}).observe(scr);
$('#lprev').onclick=()=>{stop();go(c-1)};$('#lnext').onclick=()=>{stop();go(c+1)};
lap.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stop();go(c+(e.key==='ArrowRight'?1:-1))}});
scr.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hv=true});scr.addEventListener('pointerleave',()=>{hv=false});
let x0=null,dx=0,t0=0;
scr.addEventListener('pointerdown',e=>{if(e.button)return;x0=e.clientX;dx=0;t0=performance.now();stop();try{scr.setPointerCapture(e.pointerId)}catch{}});
scr.addEventListener('pointermove',e=>{if(x0===null)return;dx=(e.clientX-x0)/scr.clientWidth*100;if(Math.abs(dx)>1){scr.classList.add('drag');draw(dx)}});
const up=e=>{if(x0===null)return;x0=null;scr.classList.remove('drag');void scr.offsetWidth;const fast=Math.abs(dx)>4&&performance.now()-t0<260;if(e.type==='pointercancel')go(c);else if(Math.abs(dx)<1)go(c+1);else go(Math.abs(dx)>18||fast?c+(dx<0?1:-1):c)};
scr.addEventListener('pointerup',up);scr.addEventListener('pointercancel',up);go(0)}

/* отзывы: скриншоты листаются, по нажатию открываются крупно */
{const tr=$('#revs'),it=$$('li',tr),pv=$('#rprev'),nx=$('#rnext'),dt=$('#rdots');
const pad=()=>parseFloat(getComputedStyle(tr).scrollPaddingLeft)||20,max=()=>tr.scrollWidth-tr.clientWidth,pos=i=>Math.min(max(),Math.max(0,it[i].offsetLeft-tr.offsetLeft-pad()));
const to=i=>tr.scrollTo({left:pos(i),behavior:calm?'auto':'smooth'});
it.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Отзывы, часть '+(i+1)+' из '+it.length);b.onclick=()=>to(i);dt.append(b)});
const cur=()=>{const s=tr.scrollLeft;if(s>=max()-4)return it.length-1;let k=0,m=1e9;it.forEach((_,i)=>{const d=Math.abs(pos(i)-s);if(d<m-1){m=d;k=i}});return k};
const upd=()=>{const k=cur();$$('button',dt).forEach((b,i)=>b.setAttribute('aria-current',i===k));pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft>=max()-4};
const step=d=>{const s=tr.scrollLeft;let i;if(d>0){i=it.findIndex((_,k)=>pos(k)>s+6);if(i<0)i=it.length-1}else{i=0;it.forEach((_,k)=>{if(pos(k)<s-6)i=k})}to(i)};
pv.onclick=()=>step(-1);nx.onclick=()=>step(1);
let q=0;tr.addEventListener('scroll',()=>{cancelAnimationFrame(q);q=requestAnimationFrame(upd)},{passive:true});new ResizeObserver(upd).observe(tr);upd();
tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
let x0=null,s0=0,mv=0;
tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;x0=e.clientX;s0=tr.scrollLeft;mv=0});
addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;mv=Math.max(mv,Math.abs(d));if(mv>5){tr.classList.add('drag');tr.scrollLeft=s0-d}});
addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(mv<=5)return;const s=tr.scrollLeft;let k=cur();if(Math.abs(d)>50){if(d<0){const n=it.findIndex((_,i)=>pos(i)>=s-1);k=n<0?it.length-1:n}else{k=0;it.forEach((_,i)=>{if(pos(i)<=s+1)k=i})}}to(k);setTimeout(()=>tr.classList.remove('drag'),420)});
const z=$('#rz'),zi=$('#rzi'),bs=$$('button.shot',tr);let zk=0;
const put=i=>{zk=(i+bs.length)%bs.length;const m=$('img',bs[zk]);zi.src=m.src;zi.alt=m.alt;zi.style.aspectRatio=m.getAttribute('width')+'/'+m.getAttribute('height');zi.classList.remove('big');zi.parentElement.scrollTo(0,0);$('#rzn').textContent=(zk+1)+' из '+bs.length};
bs.forEach((b,i)=>b.addEventListener('click',()=>{if(mv>5){mv=0;return}put(i);z.showModal();history.pushState({rz:1},'')}));
$('#rzx').onclick=()=>z.close();zi.onclick=()=>zi.classList.toggle('big');$('#rzp').onclick=()=>put(zk-1);$('#rzr').onclick=()=>put(zk+1);
z.addEventListener('click',e=>{if(e.target===z||e.target.classList.contains('rzs'))z.close()});
z.addEventListener('keydown',e=>{if(e.key==='ArrowRight')put(zk+1);if(e.key==='ArrowLeft')put(zk-1)});
z.addEventListener('close',()=>{if(history.state&&history.state.rz)history.back()});addEventListener('popstate',()=>{if(z.open)z.close()})}

/* демо открывается окном, человек остаётся на странице */
{const dm=$('#dm'),f=$('#dmf');let buy=false;
$('#demo').onclick=()=>{if(!f.firstChild){const i=document.createElement('iframe');i.src='../demo-alterna/?s=turkce-kimin-bavulu&p=cena';i.title='Демо платформы Alterna';f.append(i)}dm.showModal();history.pushState({dm:1},'')};
$('#dmx').onclick=()=>dm.close();dm.addEventListener('click',e=>{if(e.target===dm)dm.close()});
dm.addEventListener('close',()=>{if(history.state&&history.state.dm){if(buy)history.replaceState(null,'');else history.back()}if(buy){buy=false;requestAnimationFrame(()=>$('#cena').scrollIntoView())}});
addEventListener('popstate',()=>{if(dm.open)dm.close()});
addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.alternaDemo==='buy'&&dm.open){buy=true;dm.close()}})}
})();
