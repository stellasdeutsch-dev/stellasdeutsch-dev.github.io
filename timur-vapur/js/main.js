(()=>{
/* сайт всегда открывается с первого экрана */
if(location.hash){history.replaceState(null,'',location.pathname+location.search)}
if('scrollRestoration'in history)history.scrollRestoration='manual';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1),low=s=>/^İstanbul|^Türkçe/.test(s)?s:s[0].toLocaleLowerCase('tr')+s.slice(1);
const V=window.V={}; /* сюда anim.js кладёт анимации; без них страница работает так же */
const A=(k,...a)=>V[k]?V[k](...a):undefined;

/* звук: гудок собран из осцилляторов, речь читает браузер */
let loud=true,voice=null,ac=null;const syn=window.speechSynthesis;
const pick=()=>{if(!syn)return;const v=syn.getVoices();voice=v.find(x=>/^tr/i.test(x.lang))||null;document.body.classList.toggle('novoice',v.length>0&&!voice)};
if(syn){pick();syn.addEventListener&&syn.addEventListener('voiceschanged',pick)}else document.body.classList.add('novoice');
const speak=t=>{if(!syn||document.body.classList.contains('novoice'))return;syn.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';if(voice)u.voice=voice;u.rate=.86;syn.speak(u)};
const horn=(d=1)=>{if(!loud)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();const t=ac.currentTime,g=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(260,t);f.frequency.linearRampToValueAtTime(720,t+.16);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.17,t+.09);g.gain.setValueAtTime(.17,t+d*.62);g.gain.exponentialRampToValueAtTime(.0008,t+d+.25);f.connect(g);g.connect(ac.destination);
 [98,98.7,146.8,49].forEach((h,i)=>{const o=ac.createOscillator(),k=ac.createGain();o.type=i===3?'sine':'sawtooth';o.frequency.setValueAtTime(h*.94,t);o.frequency.linearRampToValueAtTime(h,t+.12);k.gain.value=i===3?.9:.42;o.connect(k);k.connect(f);o.start(t);o.stop(t+d+.3)})}catch{}};
const sb=$('#snd');sb.onclick=()=>{loud=!loud;sb.setAttribute('aria-pressed',loud);if(!loud&&syn)syn.cancel()};
const talk=(t,ms=0)=>{if(loud)setTimeout(()=>speak(t),ms)};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-say]');if(b)speak(b.dataset.say)});

/* первый экран: шесть концовок */
{const E=[['seviyorum','люблю'],['bekliyorum','жду'],['arıyorum','ищу'],['anlamıyorum','не понимаю'],['unuttum','забыл'],['engelledim','заблокировал']];
let i=-1;const slot=$('#slot'),bru=$('#bru'),b=$('#horn'),c=$('#cnt');
const next=()=>{i=(i+1)%E.length;const [v,r]=E[i];horn(.8);
 const put=()=>{slot.innerHTML=`<span class="w v">${v}</span>`;bru.innerHTML=`Я тебя <b>${r}</b>`};
 V.toot?V.toot(put):put();talk('Ben seni '+v,900);
 if(b.dataset.n!=='all'){c.textContent=`Концовка ${i+1} из 6`;b.textContent='А если иначе?'}
 if(i===5){b.dataset.n='all';b.textContent='Ещё гудок';c.textContent='Разгадка внизу, в последнем рейсе'}};
b.onclick=next;const s=$('#shipbtn');if(s)s.onclick=next}

/* длинная фраза */
{const box=$('#sw'),phr=$('#lphr'),ws=$$('.w',phr),on=[1,1,1,1],TR=['dün','ben','okulda','kitap'],RU=['вчера','я','в школе','книгу'];
const N=['Одно слово, а фраза полная: -um на конце значит “я”.','Два слова, глагол замыкает.','Три слова, глагол замыкает.','Четыре слова, глагол замыкает.','Пять слов, глагол замыкает.'];
const upd=()=>{const t=[...TR.filter((_,i)=>on[i]),'okudum'];ws.forEach((w,i)=>w.hidden=i<4&&!on[i]);
 const vis=ws.filter(w=>!w.hidden);vis.forEach((w,i)=>w.textContent=i?t[i]:cap(t[i]));
 const r=[on[0]&&RU[0],on[1]&&RU[1],'читал',on[3]&&RU[3],on[2]&&RU[2]].filter(Boolean).join(' ')+'.';$('#lru').textContent=cap(r);
 const n=on.reduce((a,b)=>a+b,0);$('#lnote').textContent=n&&!on[1]?'Ben убрали, а -um в okudum всё равно говорит: я.':N[n];$('#lsay').dataset.say=cap(t.join(' '))+'.'};
$$('button[data-i]',box).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;on[i]=on[i]?0:1;b.setAttribute('aria-pressed',!!on[i]);if(V.flip)V.flip(ws,upd,on[i]?ws[i]:null);else upd()});
$('#fix').onclick=()=>{$('#lnote').textContent='Глагол отключить нельзя. Без него паром не уйдёт.';A('nope',ws[4]);A('nope',$('#fix'))}}

/* громкое место */
{const D=['ben','yarın',"İstanbul'a"],R={x:'Я завтра еду в Стамбул. Обычный порядок, без нажима.',0:'Завтра в Стамбул еду именно я. Остальные машут с берега.',1:'В Стамбул я еду именно завтра. Сегодня ещё успею на чай.',2:'Я завтра еду именно в Стамбул. Анкара подождёт.'};
const box=$('#aphr'),bs=D.map((w,i)=>{const b=document.createElement('button');b.innerHTML=`<span class="w">${w}</span>`;b.dataset.i=i;return b}),v=document.createElement('span');v.innerHTML='<span class="w v">gidiyorum</span>';
const br=document.createElement('i');br.className='br';const set=k=>{br.remove();const o=[0,1,2].filter(i=>i!==k);if(k>=0)o.push(k);o.forEach((i,n)=>{box.append(bs[i]);$('.w',bs[i]).textContent=n?D[i]:cap(D[i]);bs[i].classList.toggle('on',i===k)});if(k>=0)bs[k].before(br);box.append(v);
 $('#aru').textContent=R[k<0?'x':k];$('#asay').dataset.say=o.map((i,n)=>n?D[i]:cap(D[i])).join(' ')+' gidiyorum.'};
set(-1);box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.i;if(V.flip)V.flip([...bs,v],()=>set(k),null,b);else set(k);talk($('#asay').dataset.say,350)})}

/* ben за борт */
$$('#ov li').forEach(li=>{const [f,...rest]=$$('.phr>.w',li),b=$('.psh',li),n0=b.textContent,t0=rest[0].firstChild.textContent;let out=false;
 b.onclick=()=>{out=!out;const apply=()=>{f.hidden=out;rest[0].firstChild.textContent=out?cap(t0):t0};
  b.textContent=out?'Вернуть на борт':n0;if(V.over)V.over(li,f,rest,out,apply);else apply();talk(out?li.dataset.say:f.textContent+' '+li.dataset.say.toLocaleLowerCase('tr'),out?500:200)}});

/* ошибки */
$$('#er button').forEach(b=>{const p=$('.phr',b),nrm=s=>s.toLocaleLowerCase('tr').replace(/[?*]/g,'');
 b.onclick=()=>{if(b.classList.contains('on')){speak(b.dataset.snd);return}
  const ws=$$('.w',p),good=b.dataset.good.split(' ').map(x=>x.replace('*',''));
  const mut=()=>{good.forEach(g=>{const w=ws.find(x=>nrm(x.textContent)===nrm(g));w.textContent=g;p.append(w)});b.classList.add('on');b.setAttribute('aria-expanded','true')};
  if(V.fix)V.fix(p,ws,mut);else mut();talk(b.dataset.snd,500)}});

/* тренировка */
{const Q=[
 {r:'Я читаю книгу',w:['ben','kitap','okuyorum']},{r:'Он пьёт чай',w:['o','çay','içiyor']},{r:'Ты учишь турецкий',w:['sen','Türkçe','öğreniyorsun']},{r:'Мы смотрим фильм',w:['biz','film','izliyoruz']},{r:'Вы пьёте кофе',w:['siz','kahve','içiyorsunuz']},
 {r:'Я завтра еду в Стамбул',w:['ben','yarın',"İstanbul'a",'gidiyorum'],ok:['012','102']},{r:'Вчера я читал книгу в школе',w:['dün','ben','okulda','kitap','okudum'],ok:['0123','1023','0213']},
 {r:'Гудок стих. Он повторяет, что говорил. Собери',w:['ben','seni','duymuyorum'],end:'Я тебя не слышу. Гудок же.'}];
const sec=$('#trenirovka'),deck=$('#deck2'),bank=$('#bank'),fb=$('#fb'),nx=$('#tnext'),boat=$('#boat2'),dots=$('#tdots');
let q=0,ok=0,miss=false,put=[];
dots.innerHTML='<i></i>'.repeat(8);
const mix=n=>{const a=[...Array(n).keys()];do{for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}while(a[0]===0||a[0]===n-1&&n===3&&Math.random()<.5);return a};
const ask=()=>{const c=Q[q];miss=false;put=[];deck.innerHTML='';deck.classList.toggle('five',c.w.length>3);nx.hidden=true;$('#tq').textContent=c.r;$('#tn').textContent=`Рейс ${q+1} из 8`;$('#tok').textContent='Верно: '+ok;
 fb.textContent=q?'Кто заходит первым?':'Нажми слово, которое турок скажет первым';
 bank.innerHTML=mix(c.w.length).map(i=>`<button data-i="${i}"><span class="w${i===c.w.length-1?' v':''}">${c.w[i]}</span></button>`).join('')};
const bad=(b,t,lean)=>{miss=true;fb.textContent=t;A('nope',b);if(lean)A('lean',boat)};
bank.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=Q[q],n=c.w.length,i=+b.dataset.i;
 if(i===n-1&&put.length<n-1){bad(b,'Глагол зашёл рано, паром накренился. Сначала все остальные.',1);return}
 const pre=put.join('')+i,okk=c.ok||[[...Array(n-1).keys()].join('')];
 if(i<n-1&&!okk.some(o=>o.startsWith(pre))){bad(b,n>3?'Так скажут, когда на чём-то нажимают. Спокойный порядок: когда, кто, где, что.':'Так скажут, когда важно, кто именно. Спокойный порядок: сначала кто, потом что.');return}
 const s=document.createElement('span');s.className='w'+(i===n-1?' v':'');s.textContent=put.length?c.w[i]:cap(c.w[i]);const from=$('.w',b).getBoundingClientRect();deck.append(s);b.hidden=true;put.push(i);A('land',s,from,boat);
 if(put.length<n){fb.textContent=put.length===n-1?'Остался последний пассажир':'Дальше?';return}
 const full=put.map((k,z)=>z?c.w[k]:cap(c.w[k])).join(' ')+'.';if(!miss)ok++;$$('i',dots)[q].className=miss?'no':'ok';$('#tok').textContent='Верно: '+ok;
 fb.innerHTML=c.end?`<b>${c.end}</b>`:(miss?'Теперь всё на местах, паром отчаливает.':'Верно, паром отчаливает.');horn(.7);talk(full,800);nx.textContent=q===7?'Узнать результат':'Следующий рейс';nx.hidden=false;A('sail',boat)});
nx.onclick=()=>{q++;if(q<8){const go=()=>ask();V.dock?V.dock(boat,go):go();return}
 const t=ok===8?['Капитан. 8 из 8','Порядок слов твой. Он сказал “Я тебя не слышу”, и теперь ты слышишь его до самого конца.']:ok>=5?[`Старпом. ${ok} из 8`,'Глагол почти всегда на месте. Он сказал “Я тебя не слышу”, если что.']:[`Пассажир. ${ok} из 8`,'Вернись к парому наверху, там видно, кто за кем заходит. А он сказал “Я тебя не слышу”.'];
 $('#rh').textContent=t[0];$('#rp').textContent=t[1];sec.classList.add('fin');A('final',$('#res'));$('#res').scrollIntoView({block:'center'})};
$('#again').onclick=()=>{q=ok=0;$$('i',dots).forEach(x=>x.className='');sec.classList.remove('fin');ask();A('refresh');sec.scrollIntoView()};
$('#copy').onclick=async e=>{const s=`Посадил на паром ${ok} фраз из 8. Гудок съел глагол: ${location.origin+location.pathname}`;try{await navigator.clipboard.writeText(s)}catch{const a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();document.execCommand('copy');a.remove()}e.target.textContent='Скопировано'};
ask()}

/* ноутбук: экраны платформы */
{const HM=[0.40084,0.003113,0.29958,0,0.503707,0.09867,0,0.006226,1],SW=1000,SH=625,D=[
 ['home','Главная','План, грамматика, слова и подборки на одной странице'],
 ['karta','Дорожная карта','Модули по неделям и контрольная точка в конце уровня'],
 ['temy','Слова по темам','Еда, ресторан, семья, транспорт, дом. Всего 131 блок'],
 ['saat','Гайд про время','Который час по-турецки, история у часовой башни'],
 ['dela','Турецкий для дел','Врач, аптека, касса, возврат товара'],
 ['chisla','Гайд про числа','Числа, возраст и цены в картинках'],
 ['treker','Трекер занятий','Видно, сколько ты читаешь, слушаешь и говоришь']];
const lap=$('#lap'),scr=$('#scr'),box=scr.parentElement,dots=$('#ldots'),cp=$('#lcap'),n=D.length;
let c=0,used=false,seen=false,hover=false,tm=0;
const im=D.map(([k,t,d])=>{const i=new Image();i.alt=t+'. '+d;i.draggable=false;i.dataset.s='media/s-'+k+'.webp';i.pos=null;scr.append(i);return i});
D.forEach(([,t],i)=>{const b=document.createElement('button');b.setAttribute('aria-label',t);b.onclick=()=>{stop();go(i)};dots.append(b)});
const off=i=>{let o=(i-c)%n;if(o<0)o+=n;return o>n/2?o-n:o};
const draw=dx=>im.forEach((x,i)=>{const o=off(i);x.classList.toggle('jump',x.pos===null||Math.abs(o-x.pos)>1);x.pos=o;x.style.transform='translateX('+(o*100+dx)+'%)';x.setAttribute('aria-hidden',o!==0);if(seen&&Math.abs(o)<2&&!x.src)x.src=x.dataset.s});
const go=i=>{c=(i+n)%n;draw(0);const [,t,d]=D[c];cp.innerHTML='<b>'+t+'</b>'+d;$$('button',dots).forEach((b,k)=>b.setAttribute('aria-current',k===c))};
const fit=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;const m=(r,q)=>HM[r*3+q]*[w,h,1][r]*[1/SW,1/SH,1][q];
 scr.style.transform='matrix3d('+[m(0,0),m(1,0),0,m(2,0),m(0,1),m(1,1),0,m(2,1),0,0,1,0,m(0,2),m(1,2),0,m(2,2)].join(',')+')';scr.classList.add('on')};
new ResizeObserver(fit).observe(box);fit();
const stop=()=>{used=true;clearInterval(tm);cp.setAttribute('aria-live','polite')};
const auto=on=>{clearInterval(tm);if(on&&!used&&!calm)tm=setInterval(()=>{if(!hover&&!document.hidden)go(c+1)},3200)};
new IntersectionObserver(e=>{if(!seen&&e.some(x=>x.isIntersecting)){seen=true;draw(0)}},{rootMargin:'700px'}).observe(lap);
new IntersectionObserver(e=>auto(e[e.length-1].isIntersecting),{threshold:.4}).observe(scr);
$('#lprev').onclick=()=>{stop();go(c-1)};$('#lnext').onclick=()=>{stop();go(c+1)};
lap.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stop();go(c+(e.key==='ArrowRight'?1:-1))}});
box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});box.addEventListener('pointerleave',()=>{hover=false});
let x0=null,dx=0,t0=0;
scr.addEventListener('pointerdown',e=>{if(e.button)return;x0=e.clientX;dx=0;t0=performance.now();stop();try{scr.setPointerCapture(e.pointerId)}catch{}});
scr.addEventListener('pointermove',e=>{if(x0===null)return;dx=(e.clientX-x0)/scr.getBoundingClientRect().width*100;if(Math.abs(dx)>1){scr.classList.add('drag');draw(dx)}});
const up=e=>{if(x0===null)return;x0=null;scr.classList.remove('drag');void scr.offsetWidth;const fast=Math.abs(dx)>4&&performance.now()-t0<260;
 if(e.type==='pointercancel')go(c);else if(Math.abs(dx)<1)go(c+1);else go(Math.abs(dx)>18||fast?c+(dx<0?1:-1):c)};
scr.addEventListener('pointerup',up);scr.addEventListener('pointercancel',up);
go(0)}

/* маршрут: паром идёт по уровням */
{const rt=$('#rt'),svg=$('#rsvg'),li=$$('li',rt),ship=$('#rship'),NS='http://www.w3.org/2000/svg';
const mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const a=mk('path',{fill:'none',stroke:'#fff','stroke-width':7,'stroke-linecap':'round','stroke-dasharray':'1 17'}),b=mk('path',{fill:'none',stroke:'#1C46C6','stroke-width':7,'stroke-linecap':'round'});svg.append(a,b);
const pts=li.map(()=>{const g=mk('circle',{r:12,fill:'#fff',stroke:'#1C46C6','stroke-width':6});svg.append(g);return g});
let len=1,p=0,Y=[];
const at=y=>{let lo=0,hi=len;for(let i=0;i<15;i++){const m=(lo+hi)/2;a.getPointAtLength(m).y<y?lo=m:hi=m}return lo};
const draw=v=>{p=v;const y=Y[0]+(Y[Y.length-1]-Y[0])*v,l=at(y),q=a.getPointAtLength(l),r=a.getPointAtLength(Math.min(len,l+6)),dx=r.x-q.x;b.setAttribute('stroke-dasharray',l+' '+len*2);
 if(Math.abs(dx)>.35)ship.dataset.d=dx>0?-1:1;ship.style.transform=`translate(${q.x}px,${q.y}px) scaleX(${ship.dataset.d||1}) rotate(${Math.max(-7,Math.min(7,-Math.abs(dx)))}deg)`;
 li.forEach((x,i)=>{const on=Y[i]<=y+8;x.classList.toggle('on',on);pts[i].setAttribute('fill',on?'#DE2D10':'#fff')})};
const build=()=>{const W=rt.clientWidth,H=rt.clientHeight,wide=innerWidth>=760;svg.setAttribute('height',H);svg.style.height=H+'px';const cx=wide?W/2:44,am=wide?W*.045:26;
 Y=li.map(x=>x.offsetTop+(wide?62:46));let d='';const X=i=>cx+(i%2?am:-am);
 li.forEach((x,i)=>{const px=X(i),y=Y[i];pts[i].setAttribute('cx',px);pts[i].setAttribute('cy',y);if(!i){d=`M${px} ${y}`;return}const y0=Y[i-1],x0=X(i-1),m=(y-y0)/2;d+=` C${x0-(i%2?1:-1)*am*.9} ${y0+m} ${px+(i%2?1:-1)*am*.9} ${y-m} ${px} ${y}`});
 a.setAttribute('d',d);b.setAttribute('d',d);len=a.getTotalLength();draw(p)};
new ResizeObserver(build).observe(rt);build();if(calm||!window.gsap)draw(1);window.vWay=draw}

/* отзывы: скриншоты листаются, по нажатию открываются крупно */
{const tr=$('#revs'),it=$$('li',tr),pv=$('#rprev'),nx=$('#rnext'),dt=$('#rdots');
const pad=()=>parseFloat(getComputedStyle(tr).scrollPaddingLeft)||20,max=()=>tr.scrollWidth-tr.clientWidth,pos=i=>Math.min(max(),Math.max(0,it[i].offsetLeft-tr.offsetLeft-pad()));
it.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Отзывы, часть '+(i+1)+' из '+it.length);b.onclick=()=>to(i);dt.append(b)});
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
const put=i=>{zk=(i+bs.length)%bs.length;const m=$('img',bs[zk]);zi.src=m.src;zi.alt=m.alt;zi.style.aspectRatio=m.getAttribute('width')+'/'+m.getAttribute('height');zi.classList.remove('big');zi.parentElement.scrollTo(0,0);$('#rzn').textContent=(zk+1)+' из '+bs.length};
bs.forEach((b,i)=>b.addEventListener('click',()=>{if(mv>5){mv=0;return}put(i);z.showModal();history.pushState({rz:1},'')}));
$('#rzx').onclick=()=>z.close();zi.onclick=()=>zi.classList.toggle('big');$('#rzp').onclick=()=>put(zk-1);$('#rzr').onclick=()=>put(zk+1);
z.addEventListener('click',e=>{if(e.target===z||e.target.classList.contains('rzs'))z.close()});
z.addEventListener('keydown',e=>{if(e.key==='ArrowRight')put(zk+1);if(e.key==='ArrowLeft')put(zk-1)});
z.addEventListener('close',()=>{if(history.state&&history.state.rz)history.back()});addEventListener('popstate',()=>{if(z.open)z.close()})}

/* демо открывается окном, человек остаётся на странице */
{const dm=$('#dm'),f=$('#dmf');let buy=false;
$('#demo').onclick=()=>{if(!f.firstChild){const i=document.createElement('iframe');i.src='../demo-alterna/?s=timur-vapur&p=cena&a=de2d10&t=ffffff';i.title='Демо платформы Alterna';f.append(i)}dm.showModal();history.pushState({dm:1},'')};
$('#dmx').onclick=()=>dm.close();dm.addEventListener('click',e=>{if(e.target===dm)dm.close()});
dm.addEventListener('close',()=>{if(history.state&&history.state.dm){if(buy)history.replaceState(null,'');else history.back()}if(buy){buy=false;requestAnimationFrame(()=>$('#cena').scrollIntoView())}});
addEventListener('popstate',()=>{if(dm.open)dm.close()});
addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.alternaDemo==='buy'&&dm.open){buy=true;dm.close()}})}
})();
