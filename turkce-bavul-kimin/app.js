/* Логика страницы. Работает и без анимации: anim.js только добавляет движение через window.FX */
(()=>{
if(location.hash)history.replaceState(null,'',location.pathname+location.search);
if('scrollRestoration'in history)history.scrollRestoration='manual';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fx=(n,...a)=>window.FX&&window.FX[n]?(window.FX[n](...a),true):false;
const SAY='<svg><use href="#i-say"/></svg>';

/* суффиксы считаются по правилам, списков с готовыми формами нет */
const V='aâıoueiöü',H4={a:'ı',â:'ı',ı:'ı',e:'i',i:'i',o:'u',u:'u',ö:'ü',ü:'ü'};
const lastV=w=>[...w].filter(c=>V.includes(c)).pop();
const sfx=(w,p)=>{const h=H4[lastV(w)],v=V.includes(w.at(-1)),k=v?'':h,b='ıu'.includes(h);
 return {ben:k+'m',sen:k+'n',o:(v?'s':'')+h,biz:k+'m'+h+'z',siz:k+'n'+h+'z',onlar:b?'ları':'leri'}[p]};
const P=['ben','sen','o','biz','siz','onlar'];
const RU={m:['мой','твой','его','наш','ваш','их'],f:['моя','твоя','его','наша','ваша','их']};
const GEN=['benim','senin','onun','bizim','sizin','onların'];

/* голос */
let voice=null;const syn=window.speechSynthesis;
const pick=()=>{if(!syn)return;const v=syn.getVoices();voice=v.find(x=>/^tr/i.test(x.lang))||null;document.body.classList.toggle('novoice',v.length>0&&!voice)};
if(syn){pick();syn.addEventListener&&syn.addEventListener('voiceschanged',pick)}else document.body.classList.add('novoice');
const speak=t=>{if(!syn||document.body.classList.contains('novoice'))return;syn.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';if(voice)u.voice=voice;u.rate=.86;syn.speak(u)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say)});

/* первый экран: багажная лента */
{const stage=$('#stage'),belt=$('#beltim'),box=$('#cases'),strips=$$('#strips i'),want=$('#want'),said=$('#said'),slots=$('#slots'),won=$('#won'),hatch=$('.hatch',stage);
const order=['o','ben','onlar','sen','siz','biz'],ask=['ben','o','sen','biz','onlar','siz'];
const hint=said.textContent,verb=$('.sgq span'),own={ben:'мой чемодан',sen:'твой чемодан',o:'его чемодан',biz:'наш чемодан',siz:'ваш чемодан',onlar:'их чемодан'};
let list=[],u=150,sw=200,S=190,L=1200,W=390,off=0,v=0,drag=null,moved=0,step=0,vis=true,hx=340,away=0;
const st=strips.map(()=>({a:0,w:0}));
const size=()=>{W=stage.clientWidth;u=parseFloat(getComputedStyle(belt).height)/.916;sw=u*1.356;S=Math.max(u*1.2,(W+sw)/6);L=S*6;hx=W-hatch.offsetWidth};
const build=()=>{box.innerHTML='';list=order.map((k,i)=>{const d=mk('div','case',`<div class="in"><img src="media/case.webp" width="720" height="945" alt="" draggable="false"><div class="tg"><div class="lbl" lang="tr"><b>bavul<i>${sfx('bavul',k)}</i></b></div></div></div><button lang="tr" aria-label="bavul${sfx('bavul',k)}"></button>`);
  box.append(d);return{k,i,el:d,tg:$('.tg',d),a:0,w:0,x:0}});step=0;tell()};
const tell=()=>{const k=ask[step];$$('li',slots).forEach(l=>{l.classList.toggle('on',ask.indexOf(l.dataset.o)<step)});if(k)want.textContent=own[k]};
const place=()=>{const m=((off%(u*.8))+u*.8)%(u*.8);belt.style.transform=`translate3d(${-m}px,0,0)`;
 for(const c of list){let x=(c.i*S+u*.02-off)%L;if(x<-sw)x+=L;if(x>L-sw)x-=L;c.x=x;c.el.style.transform=`translate3d(${x}px,0,0)`;c.el.style.visibility=x<W+10?'visible':'hidden'}};
let t0=0;
const tick=t=>{const dt=Math.min(.04,(t-t0)/1000||0);t0=t;
 if(vis&&!document.hidden){const need=list.find(c=>c.k===ask[step]),near=!need||(need.x>-sw*.3&&need.x<hx-sw*.5);away=near?0:away+dt;const base=calm?0:u*(!near&&away>1.8?1.7:.34); /* нужного долго нет: лента сама его подвозит */const pv=v;
  if(!drag)v+=(base-v)*Math.min(1,dt*(Math.abs(v)>Math.abs(base)?2.2:1.8));
  if(!drag)off+=v*dt;place();
  const acc=(v-pv)/(dt||.016)/u;
  for(const c of list){const aim=Math.max(-26,Math.min(26,acc*4+(v/u-.34)*7));c.w+=((aim-c.a)*70-c.w*5)*dt;c.a+=c.w*dt;c.tg.style.transform=`rotate(${c.a.toFixed(2)}deg)`}
  const sx=u*.093,aim=st.map((s,i)=>{const px=hx+6-(st.length-i)*sx+sx/2;let hit=0;for(const c of list){const l=c.x+sw*.2,r=c.x+sw*.8;if(px>l&&px<r)hit=1}return hit?15:0});
  for(let i=st.length-2;i>=0;i--)aim[i]=Math.max(aim[i],aim[i+1]-3);for(let i=1;i<st.length;i++)aim[i]=Math.max(aim[i],aim[i-1]-7);
  st.forEach((s,i)=>{s.w+=((aim[i]-s.a)*90-s.w*9)*dt;s.a+=s.w*dt;strips[i].style.transform=`rotate(${s.a.toFixed(2)}deg)`})}
 requestAnimationFrame(tick)};
/* ленту можно тянуть пальцем */
stage.addEventListener('pointerdown',e=>{if(e.button)return;drag={x:e.clientX,o:off,t:performance.now(),lx:e.clientX};moved=0});
addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-drag.x;moved=Math.max(moved,Math.abs(d));if(moved<7)return;stage.classList.add('drag');const n=performance.now(),dt=Math.max(8,n-drag.t)/1000;v=v*.6+(-(e.clientX-drag.lx)/dt)*.4;drag.t=n;drag.lx=e.clientX;off=drag.o-d});
const drop=()=>{if(!drag)return;if(moved<7)v=calm?0:u*.34;else if(performance.now()-drag.t>90)v=0;v=Math.max(-u*9,Math.min(u*9,v));drag=null;stage.classList.remove('drag')};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||moved>=7)return;const c=list.find(x=>x.el===b.parentElement);if(!c||step>5)return;const w='bavul'+sfx('bavul',c.k);speak(w);
 const show=`<b lang="tr">${w}</b> `;
 if(c.k!==ask[step]){said.innerHTML=show+own[c.k]+', едет дальше';c.w-=160;if(!fx('miss',c.el.querySelector('.in')))c.w-=120;return}
 list.splice(list.indexOf(c),1);step++;said.innerHTML=show+own[c.k]+', снят';
 const slot=$(`[data-o=${c.k}]`,slots),end=()=>{c.el.remove();tell();if(step>5)finish()};
 b.disabled=true;if(!fx('take',c.el,slot,end))end()});
const finish=()=>{verb.textContent='На ленте';want.textContent='пусто';said.textContent='Все при багаже, можно выходить';won.hidden=false;fx('won',won);setTimeout(()=>won.scrollIntoView({block:'nearest'}),60)};
$('#again').addEventListener('click',()=>{won.hidden=true;verb.textContent='Сними с ленты';build();said.textContent=hint;$('#top').scrollIntoView()});
new ResizeObserver(()=>{size();place()}).observe(stage);
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting}).observe(stage);
size();build();place();requestAnimationFrame(tick);window.belt={kick:()=>{v=u*3.4}}}

/* табло */
const flap=(el,ch,cls,i)=>{el.className='cl1'+(cls?' '+cls:'');const s=el.firstChild;if(s.textContent===ch)return;if(!fx('flap',s,ch,i))s.textContent=ch};
{const T=[['ev','дом','m'],['araba','машина','f'],['telefon','телефон','m'],['gül','роза','f'],['anahtar','ключ','m'],['kedi','кот','m']],FILE={gül:'gul'};
const trays=$('#trays'),rows=$('#rows'),sw=$('#press');let cur=0,loud=false;
T.forEach(([w,ru],i)=>{const b=mk('button','tray',`<img src="media/t-${FILE[w]||w}.webp" width="560" height="403" loading="lazy" alt="${ru} в лотке досмотра"><span lang="tr">${w}</span>`);b.onclick=()=>set(i,1);trays.append(b)});
const R=P.map((p,r)=>{const b=mk('button','brow',`<span class="who"><span></span></span><span class="cells" lang="tr">${'<span class="cl1 e"><span></span></span>'.repeat(11)}</span>${SAY}`);rows.append(b);return{b,who:b.firstChild.firstChild,c:$$('.cl1',b)}});
const paint=who=>{const [w,ru,g]=T[cur];$('#bword').textContent=ru;
 R.forEach((r,j)=>{const s=sfx(w,P[j]),full=w+s,label=loud?GEN[j]:RU[g][j];r.b.dataset.say=(loud?GEN[j]+' ':'')+full;r.b.setAttribute('aria-label',`${RU[g][j]} ${ru}: ${loud?GEN[j]+' ':''}${full}`);
  if(r.who.textContent!==label&&!fx('flap',r.who,label,j))r.who.textContent=label;r.who.lang=loud?'tr':'ru';
  if(who)r.c.forEach((c,i)=>flap(c,full[i]||'',i<w.length?'':i<full.length?'s':'e',i+j*2))});
 const f=w+sfx(w,'ben'),my=RU[g][0];
 $('#presst').innerHTML=loud?`Хозяин назван дважды: <b lang="tr">benim ${f}</b>. Двойная страховка, когда важно, что ${ru} именно ${my}.`:`Хватает одного слова: <b lang="tr">${f}</b>, ${my} ${ru}.`};
const set=(i,s)=>{cur=i;$$('.tray',trays).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));paint(1);if(s){const [w]=T[i];speak(w+sfx(w,'ben'));fx('tray',trays.children[i].firstChild)}};
sw.onclick=()=>{loud=!loud;sw.setAttribute('aria-checked',loud);paint(0);speak((loud?'benim ':'')+T[cur][0]+sfx(T[cur][0],'ben'))};
set(0)}

/* выходы на посадку */
{const W=[['pasaport','мой паспорт'],['bilet','мой билет'],['kart','моя карта'],['şoför','мой водитель'],['arkadaş','мой друг'],['uçuş','мой рейс'],['müdür','мой начальник'],['otel','мой отель']];
const fly=$('#fly'),gates=$('#gates');let i=0,lock=false;
const mark=w=>{const k=w.lastIndexOf(lastV(w));return w.slice(0,k)+`<u>${w[k]}</u>`+w.slice(k+1)};
const show=()=>{const [w,ru]=W[i];fly.innerHTML=`<p>${ru}, ${i+1} из ${W.length}</p><div class="big" lang="tr">${w}</div>`;fx('word',fly.lastChild)};
const next=()=>{lock=false;$$('.gate',gates).forEach(g=>g.classList.remove('open','bad'));i++;if(i<W.length)return show();
 fly.innerHTML='<p>Все восемь улетели</p>';const b=mk('button','btn','Отправить ещё раз');b.style.width='max-content';b.onclick=()=>{i=0;show()};fly.append(b)};
gates.addEventListener('click',e=>{const g=e.target.closest('.gate');if(!g||lock||i>=W.length)return;const [w,ru]=W[i],h=H4[lastV(w)],p=fly.firstChild,big=fly.lastChild;
 if(g.dataset.g!==h){p.innerHTML=`Не тот выход. Последняя гласная тут <b lang="tr">${lastV(w)}</b>`;big.innerHTML=mark(w);g.classList.add('bad');setTimeout(()=>g.classList.remove('bad'),700);fx('shake',g);return}
 lock=true;const f=w+sfx(w,'ben');p.textContent=ru;big.innerHTML=mark(w)+`<i class="sfx">${sfx(w,'ben')}</i>`;speak(f);g.classList.add('open');if(!fx('gate',g,big,next))setTimeout(next,1500)});
show()}

/* подушка s */
{const W=[['araba','его машина'],['kedi','его кот'],['kutu','его коробка'],['ütü','его утюг']],ch=$('#cch');
const set=(i,s)=>{const [w,ru]=W[i],h=H4[lastV(w)];$('#cl').textContent=w;$('#cr').textContent=h;$('#cw').innerHTML=w+`<i class="sfx">s${h}</i>`;$('#cru').textContent=ru;$('#csay').dataset.say=w+'s'+h;
 $$('button',ch).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));if(s){speak(w+'s'+h);fx('crash')}};
W.forEach(([w],i)=>{const b=mk('button','chip',w);b.lang='tr';b.onclick=()=>set(i,1);ch.append(b)});set(0)}

/* рентген */
{const ray=$('#ray'),pins=$$('.pin',ray),rows=$$('#soft li');let p=60;
const set=x=>{p=Math.max(0,Math.min(100,x));ray.style.setProperty('--p',p+'%');ray.setAttribute('aria-valuenow',Math.round(p));
 pins.forEach(n=>{const on=parseFloat(n.style.left)>p+5;n.classList.toggle('on',on);rows.find(r=>r.dataset.k===n.dataset.k).classList.toggle('off',!on)})};
window.ray={set,get:()=>p,used:false};let d=null;
const at=e=>{const r=ray.getBoundingClientRect();return(e.clientX-r.left)/r.width*100};
ray.addEventListener('pointerdown',e=>{if(e.button)return;d=e.clientX;window.ray.used=true;fx('raystop');if(e.pointerType==='mouse'){set(at(e));ray.setPointerCapture(e.pointerId)}});
ray.addEventListener('pointermove',e=>{if(d!==null)set(at(e))});
const up=e=>{if(d!==null&&e.type==='pointerup')set(at(e));d=null};ray.addEventListener('pointerup',up);ray.addEventListener('pointercancel',up);
ray.addEventListener('keydown',e=>{const k={ArrowLeft:-6,ArrowRight:6,ArrowDown:-6,ArrowUp:6}[e.key];if(k){e.preventDefault();window.ray.used=true;fx('raystop');set(p+k)}});
set(p)}

/* близнецы */
$$('.twin').forEach((b,i)=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')==='true';if(!o)b.setAttribute('aria-expanded','true');speak(['Onun evi büyük.','Evi görüyorum.'][i]);fx('twin',b,!o)}));

/* зелёный коридор */
{const Q=[
 {r:'мой паспорт',w:'pasaport',o:['-ım','-um','-m','-üm'],a:1,f:'pasaportum',y:'Последняя гласная o, она просит u.'},
 {r:'твой телефон',w:'telefon',o:['-un','-ün','-n','-in'],a:0,f:'telefonun',y:'Твой всегда с n, а гласная после o будет u.'},
 {r:'его кот',o:['kedii','kedin','kedisi'],a:2,f:'kedisi',y:'Две гласные рядом, между ними подушка s.'},
 {r:'моя книга',o:['kitapım','kitabım','kitabum'],a:1,f:'kitabım',y:'Перед гласной p смягчилась до b.'},
 {r:'наша машина',o:['arabamız','arabaımız','arabanız'],a:0,f:'arabamız',y:'После гласной бирка короткая: -mız.'},
 {r:'ваш дом',o:['evimiz','evleri','eviniz'],a:2,f:'eviniz',y:'У ваш внутри n, у наш внутри m.'},
 {q:'<b lang="tr">Köpeğin nerede?</b><br>Про чью собаку спросили?',o:['про мою','про твою','про его'],a:1,f:'Köpeğin nerede?',ru:1,y:'-in на конце: твоя. А k смягчилась до ğ.'},
 {r:'их ключ',o:['anahtarları','anahtarımız','anahtarı'],a:0,f:'anahtarları',y:'Их: -ları после твёрдых гласных, -leri после мягких.'},
 {q:'Где сказано “его дом”?',o:['Evi görüyorum','Onun evi büyük'],a:1,f:'Onun evi büyük',y:'Рядом стоит onun, хозяин на месте.'},
 {q:'Ты у ленты, кто-то взял твой чемодан. Что скажешь?',o:['Bu senin bavulun','Bavul ben','Bu benim bavulum'],a:2,f:'Bu benim bavulum',y:'Тут нажим нужен: benim и -um вместе.'}];
const quiz=$('#quiz'),visa=$('#visa'),C=['#13508F','#B3261E','#176B3A','#5B2F8C'];let i=0,ok=0;
const slots=()=>{visa.innerHTML='';Q.forEach((_,k)=>visa.append(mk('div','st',k+1)))};
const ask=()=>{const q=Q[i];quiz.innerHTML=`<div class="qtop"><span>Вопрос ${i+1} из ${Q.length}</span><span>Штампов: ${ok}</span></div><div class="q">${q.q?`<p>${q.q}</p>`:`<p>${q.r}</p>${q.w?`<div class="big" lang="tr">${q.w}…</div>`:''}`}</div><div class="opts${q.w?' four':''}">${q.o.map((o,k)=>`<button class="opt"${q.ru?'':' lang="tr"'} data-i="${k}">${o}</button>`).join('')}</div><p class="fb" aria-live="polite"></p><button class="btn qnext">${i===Q.length-1?'Узнать результат':'Следующий вопрос'}</button>`;fx('ask',quiz)};
const stamp=(k,good)=>{const s=visa.children[k];s.classList.add(good?'ok':'no');if(!good){s.innerHTML='<span style="color:#B3261E">×</span>';return}
 const e=mk('span','stm',`<span>TAMAM<small>${String(k+1).padStart(2,'0')}.İST</small></span>`);e.style.setProperty('--sc',C[k%4]);e.style.setProperty('--rot',[-11,7,-5,12,-8][k%5]+'deg');e.style.setProperty('--sr',k%3===1?'8px':'50%');s.append(e);fx('stamp',e,visa)};
const fin=()=>{const t=ok===10?['Проходи, декларировать нечего','Все бирки на месте. Мой, твой и его теперь твои.']:ok>=7?['Почти зелёный коридор','Посмотри ещё раз на подушку s и мягкие буквы, и проходи.']:['Чемодан попросили открыть','Вернись к табло и выходам, там всё видно. Потом пройди ещё раз.'];
 quiz.innerHTML=`<div class="res"><div class="qtop"><span>Результат</span></div><p class="sum10">${ok} из 10</p><h3>${t[0]}</h3><p>${t[1]}</p><div class="btns"><button class="btn" id="copy">Скопировать для комментария</button><button class="btn l" id="re">Пройти ещё раз</button></div></div>`;fx('ask',quiz);
 $('#re').onclick=()=>{i=ok=0;slots();ask()};
 $('#copy').onclick=async e=>{const s=`Bavul kimin? ${ok} штампов из 10. ${location.origin+location.pathname}`;try{await navigator.clipboard.writeText(s)}catch{const a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();document.execCommand('copy');a.remove()}e.target.textContent='Скопировано'}};
quiz.addEventListener('click',e=>{const b=e.target.closest('.opt');if(b&&!b.disabled){const q=Q[i],k=+b.dataset.i,os=$$('.opt',quiz),good=k===q.a;os.forEach(x=>x.disabled=true);os[q.a].classList.add('ok');if(good)ok++;else b.classList.add('bad');
  $('.fb',quiz).innerHTML=`<b>${good?'Штамп.':'Мимо.'} <span lang="tr">${q.f}${/[?.]$/.test(q.f)?'':'.'}</span></b> ${q.y}`;$('.qtop span:last-child',quiz).textContent='Штампов: '+ok;$('.qnext',quiz).classList.add('on');stamp(i,good);speak(q.f);return}
 if(e.target.closest('.qnext')){i++;i<Q.length?ask():fin()}});
slots();ask()}

/* цифры платформы на табло */
$$('#nums b').forEach(b=>{const n=b.dataset.n;b.innerHTML=[...n].map(()=>'<span class="cl1"><span></span></span>').join('');b.setAttribute('role','text');b.setAttribute('aria-label',n);b.roll=()=>[...n].forEach((d,i)=>flap(b.children[i],d,'',i*2));if(calm||!window.IntersectionObserver)b.roll();else new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();b.roll()}},{threshold:.6}).observe(b)});

/* экраны платформы: сами листаются, можно и руками */
{const D=[
 ['s-home','Главная','План, грамматика, слова и подборки на одной странице'],
 ['s-sahip','Гайд про хозяина слова','Тот же суффикс, другая история: бюро находок в Кадыкёе'],
 ['s-temy','Слова по темам','Еда, ресторан, семья, транспорт, дом. Всего 131 блок'],
 ['s-chisla','Гайд про числа','Числа, возраст и цены в картинках'],
 ['s-dela','Турецкий для дел','Врач, аптека, касса, возврат товара'],
 ['s-saat','Гайд про время','Который час по-турецки, история у часовой башни'],
 ['s-treker','Трекер занятий','Видно, сколько ты читаешь, слушаешь и говоришь']];
const lap=$('#lap'),scr=$('#scr'),dots=$('#ldots'),cp=$('#lcap'),n=D.length;let c=0,used=false,seen=false,hover=false,tm=0;
const im=D.map(([f,t],i)=>{const e=new Image(1400,875);e.alt=t;e.draggable=false;scr.append(e);const b=mk('button');b.setAttribute('aria-label',t);b.onclick=()=>{stop();go(i)};dots.append(b);return e});
const draw=dx=>im.forEach((e,i)=>{let d=((i-c)%n+n)%n;if(d>n/2)d-=n;e.classList.toggle('jump',Math.abs(d)>1);e.style.transform=`translate3d(${d*100+dx}%,0,0)`;if(seen&&Math.abs(d)<2&&!e.src)e.src=`media/${D[i][0]}.webp`});
const go=i=>{c=(i+n)%n;draw(0);cp.innerHTML=`<b>${D[c][1]}</b>${D[c][2]}`;$$('button',dots).forEach((b,k)=>b.setAttribute('aria-current',k===c))};
const stop=()=>{used=true;clearInterval(tm);cp.setAttribute('aria-live','polite')};
const auto=on=>{clearInterval(tm);if(on&&!used&&!calm)tm=setInterval(()=>{if(!hover&&!document.hidden)go(c+1)},3200)};
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){seen=true;draw(0);o.disconnect()}},{rootMargin:'700px'}).observe(lap);
new IntersectionObserver(e=>auto(e[e.length-1].isIntersecting),{threshold:.45}).observe(scr);
$('#lprev').onclick=()=>{stop();go(c-1)};$('#lnext').onclick=()=>{stop();go(c+1)};
lap.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stop();go(c+(e.key==='ArrowRight'?1:-1))}});
scr.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});scr.addEventListener('pointerleave',()=>{hover=false});
let x0=null,dx=0,t0=0;
scr.addEventListener('pointerdown',e=>{if(e.button)return;x0=e.clientX;dx=0;t0=performance.now();stop();try{scr.setPointerCapture(e.pointerId)}catch{}});
scr.addEventListener('pointermove',e=>{if(x0===null)return;dx=(e.clientX-x0)/scr.clientWidth*100;if(Math.abs(dx)>1){scr.classList.add('drag');draw(dx)}});
const up=e=>{if(x0===null)return;x0=null;scr.classList.remove('drag');void scr.offsetWidth;const fast=Math.abs(dx)>4&&performance.now()-t0<260;
 if(e.type==='pointercancel')go(c);else if(Math.abs(dx)<1)go(c+1);else go(Math.abs(dx)>18||fast?c+(dx<0?1:-1):c)};
scr.addEventListener('pointerup',up);scr.addEventListener('pointercancel',up);go(0)}

/* рейс: самолёт летит по остановкам */
{const way=$('#way'),pl=$('#plane'),base=$('#wbase'),dn=$('#wdone'),li=$$('li',way);let len=1,p=calm?1:0;
const draw=v=>{p=v;const l=len*v,q=base.getPointAtLength(l),a=base.getPointAtLength(Math.max(0,l-2)),b=base.getPointAtLength(Math.min(len,l+2)),r=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+90,h=pl.offsetWidth/2;
 pl.style.transform=`translate3d(${q.x-h}px,${q.y-h}px,0) rotate(${r}deg)`;dn.style.strokeDasharray=`${l} ${len+10}`;li.forEach(e=>e.classList.toggle('on',e.offsetTop+e.offsetHeight*.42<=q.y+2))};
const build=()=>{const big=way.clientWidth>700,cx=big?88:42,am=big?46:17,ys=li.map(e=>e.offsetTop+e.offsetHeight/2);let d=`M${cx} ${ys[0]-li[0].offsetHeight/2+4}`,x=cx,y=ys[0]-li[0].offsetHeight/2+4;
 ys.forEach((ny,i)=>{const nx=cx+(i%2?-am:am),m=(ny-y)*.5;d+=` C${x} ${y+m} ${nx} ${ny-m} ${nx} ${ny}`;x=nx;y=ny});
 const e=Math.max(y+12,y+li[5].offsetHeight/2-pl.offsetWidth*.42);d+=` C${x} ${y+(e-y)*.6} ${cx} ${e-10} ${cx} ${e}`;base.setAttribute('d',d);dn.setAttribute('d',d);len=base.getTotalLength();draw(p)};
new ResizeObserver(build).observe(way);build();window.flight=draw}

/* отзывы: скриншоты листаются, по нажатию открываются крупно */
{const tr=$('#revs'),it=$$('li',tr),pv=$('#rprev'),nx=$('#rnext'),dt=$('#rdots');
const pad=()=>parseFloat(getComputedStyle(tr).scrollPaddingLeft)||20,max=()=>tr.scrollWidth-tr.clientWidth,pos=i=>Math.min(max(),Math.max(0,it[i].offsetLeft-tr.offsetLeft-pad()));
it.forEach((_,i)=>{const b=mk('button');b.setAttribute('aria-label',`Отзывы, часть ${i+1} из ${it.length}`);b.onclick=()=>to(i);dt.append(b)});
const cur=()=>{const s=tr.scrollLeft;if(s>=max()-4)return it.length-1;let k=0,m=1e9;it.forEach((_,i)=>{const d=Math.abs(pos(i)-s);if(d<m-1){m=d;k=i}});return k};
const to=i=>tr.scrollTo({left:pos(i),behavior:calm?'auto':'smooth'});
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
const put=i=>{zk=(i+bs.length)%bs.length;const m=$('img',bs[zk]);zi.src=m.src;zi.alt=m.alt;zi.style.aspectRatio=m.getAttribute('width')+'/'+m.getAttribute('height');zi.classList.remove('zoom');zi.parentElement.scrollTo(0,0);$('#rzn').textContent=`${zk+1} из ${bs.length}`};
bs.forEach((b,i)=>b.addEventListener('click',()=>{if(mv>5){mv=0;return}put(i);z.showModal();history.pushState({rz:1},'')}));
$('#rzx').onclick=()=>z.close();zi.onclick=()=>zi.classList.toggle('zoom');$('#rzp').onclick=()=>put(zk-1);$('#rzr').onclick=()=>put(zk+1);
z.addEventListener('click',e=>{if(e.target===z||e.target.classList.contains('rzs'))z.close()});
z.addEventListener('keydown',e=>{if(e.key==='ArrowRight')put(zk+1);if(e.key==='ArrowLeft')put(zk-1)});
z.addEventListener('close',()=>{if(history.state&&history.state.rz)history.back()});addEventListener('popstate',()=>{if(z.open)z.close()})}

/* демо открывается окном, человек остаётся на странице */
{const dm=$('#dm'),f=$('#dmf');let buy=false;
$('#demo').onclick=()=>{if(!f.firstChild){const i=mk('iframe');i.src='../demo-alterna/?s=turkce-bavul-kimin&p=cena';i.title='Демо платформы Alterna';f.append(i)}dm.showModal();history.pushState({dm:1},'')};
$('#dmx').onclick=()=>dm.close();dm.addEventListener('click',e=>{if(e.target===dm)dm.close()});
dm.addEventListener('close',()=>{if(history.state&&history.state.dm){if(buy)history.replaceState(null,'');else history.back()}if(buy){buy=false;requestAnimationFrame(()=>$('#cena').scrollIntoView())}});
addEventListener('popstate',()=>{if(dm.open)dm.close()});
addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.alternaDemo==='buy'&&dm.open){buy=true;dm.close()}})}
})();
