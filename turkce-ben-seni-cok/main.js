(()=>{
if(location.hash){history.replaceState(null,'',location.pathname+location.search)}
if('scrollRestoration'in history)history.scrollRestoration='manual';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* анимация на GSAP. Без неё страница остаётся полной: всё видно и работает */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const G=!!(window.gsap&&window.ScrollTrigger&&window.Flip&&window.SplitText&&window.MotionPathPlugin)&&!calm;
if(G){gsap.registerPlugin(ScrollTrigger,Flip,SplitText,MotionPathPlugin);document.documentElement.classList.add('gs')}
const rnd=(a,b)=>a+Math.random()*(b-a);

/* голос */
let voice=null;const syn=window.speechSynthesis;
const pick=()=>{if(!syn)return;const v=syn.getVoices();voice=v.find(x=>/^tr/i.test(x.lang))||null;document.body.classList.toggle('novoice',v.length>0&&!voice)};
if(syn){pick();syn.addEventListener&&syn.addEventListener('voiceschanged',pick)}else document.body.classList.add('novoice');
const speak=t=>{if(!syn||document.body.classList.contains('novoice'))return;syn.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';if(voice)u.voice=voice;u.rate=.88;syn.speak(u)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say)});

const press=(box,b)=>$$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));
const mod=(w,k,key)=>{const e=document.createElement('span');e.className='m '+k;e.lang='tr';if(key)e.dataset.k=key;e.innerHTML='<b>'+w+'</b>'+(k==='v'?'<i class="shaft"></i><i class="prop"></i>':'');return e};

/* паром подбирает размер под экран. Единица это 1em */
const room=f=>{const s=f.closest('.sail'),c=getComputedStyle(s);return s.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)-8};
const ruler=document.createElement('div');ruler.className='ferry';ruler.setAttribute('aria-hidden','true');ruler.style.cssText='position:absolute;left:0;top:0;visibility:hidden;font-size:20px';
/* data-ref: самая длинная фраза, по ней размер постоянный, и паром правда растёт */
const size=f=>{let w;ruler.innerHTML='';if(f.dataset.ref){const a=f.dataset.ref.split('|');a.forEach((x,i)=>ruler.append(mod(x,i===a.length-1?'v':'w')))}else $$('.m',f).forEach(m=>{const c=m.cloneNode(true);c.removeAttribute('style');ruler.append(c)});
 document.body.append(ruler);w=ruler.offsetWidth;ruler.remove();let u=Math.min(+f.dataset.max||60,20*room(f)/w);if(f.dataset.vh)u=Math.min(u,innerHeight*f.dataset.vh);return u};
const fit=f=>{f.style.fontSize=size(f).toFixed(2)+'px'};
const all=()=>$$('.ferry').forEach(f=>f!==ruler&&fit(f));

/* пар из трубы и брызги за кормой */
const puff=(v,n=6)=>{if(!G||!v)return;const u=parseFloat(getComputedStyle(v).fontSize);for(let i=0;i<n;i++){const p=document.createElement('i');p.className='puff';v.append(p);const s=rnd(.35,.7)*u;
 gsap.set(p,{width:s,height:s,right:-.15*u,top:-.2*u,scale:.3,transformOrigin:'50% 50%'});
 gsap.timeline({delay:i*.13,onComplete:()=>p.remove()}).to(p,{x:rnd(.6,2.200)*u,y:-rnd(1.200,2.600)*u,scale:rnd(1,1.700),duration:1.300,ease:'power2.out'}).to(p,{autoAlpha:0,duration:.5,ease:'none'},.8)}};
const splash=(v,n=9)=>{if(!G||!v)return;const u=parseFloat(getComputedStyle(v).fontSize),sail=v.closest('.sail'),S=sail.getBoundingClientRect(),R=v.getBoundingClientRect();for(let i=0;i<n;i++){const d=document.createElement('i');d.className='drop';sail.append(d);const s=rnd(.14,.34)*u,x=R.right-S.left+rnd(.2,1.100)*u,y=R.bottom-S.top-.7*u;
 gsap.set(d,{width:s,height:s,left:x,top:y});gsap.timeline({onComplete:()=>d.remove()}).to(d,{x:rnd(.2,2)*u,duration:.8,ease:'none'},0).to(d,{keyframes:{y:[0,-rnd(1,2.400)*u,.5*u]},duration:.8,ease:'power1.inOut'},0).to(d,{autoAlpha:0,duration:.15},.68)}};
const go=v=>{puff(v);splash(v)};
const land=(e,from=-1)=>{if(!G)return;const u=parseFloat(getComputedStyle(e).fontSize);gsap.fromTo(e,{y:from*5.500*u,rotation:rnd(-9,9),autoAlpha:0},{y:0,rotation:0,autoAlpha:1,duration:.75,ease:'bounce.out',clearProps:'transform,opacity,visibility'})};
const nudge=f=>{if(G)gsap.fromTo(f,{y:9},{y:0,duration:1.200,ease:'elastic.out(1,.35)',delay:.3,clearProps:'transform'})};
/* перестановка слов: каждое перепрыгивает на своё место */
const shuffle=(f,change)=>{if(!G){change();fit(f);return}const M=$$('.m',f);gsap.killTweensOf(M);gsap.set(M,{clearProps:'transform,opacity,visibility'});const st=Flip.getState(M);change();fit(f);
 Flip.from(st,{targets:$$('.m',f),duration:.8,ease:'power3.inOut',scale:true,onEnter:e=>e.forEach(x=>land(x))})};

/* первый экран: поставь глагол */
{const f=$('#hf'),slot=$('#slot'),bub=$('#bub>span'),box=$('#vb');
box.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b||b.getAttribute('aria-pressed')==='true')return;press(box,b);
 const old=$('.m.v',f),v=mod(b.dataset.v,'v');if(old)old.remove();else slot.remove();f.insertBefore(v,$('.emre',f));f.classList.add('on');bub.textContent=b.dataset.r;fit(f);
 land(v);if(G){gsap.delayedCall(.45,go,[v]);gsap.fromTo('#bub',{scale:.7,transformOrigin:'100% 100%'},{scale:1,duration:.6,ease:'back.out(2.500)'});gsap.fromTo('.emre',{y:0},{keyframes:{y:[0,-16,0,-7,0]},duration:.8,delay:.45,ease:'power1.inOut'})}
 nudge(f);speak('Ben seni çok '+b.dataset.v)})}

/* длинный паром */
{const f=$('#lf'),box=$('#adds'),on={},ORD=['t','s','p','o'],W={t:['Dün','w','вчера'],s:['ben','s','я'],p:['okulda','w','в школе'],o:['kitap','o','книгу']};
const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1),capr=s=>s[0].toUpperCase()+s.slice(1),N=['Одно слово, и это уже предложение','Два слова, глагол последний','Три слова, глагол последний','Четыре слова, глагол последний','Пять слов, а глагол всё равно последний'];
box.addEventListener('click',e=>{const b=e.target.closest('.add');if(!b)return;const k=b.dataset.k,v=$('.m.v',f);on[k]=!on[k];b.setAttribute('aria-pressed',on[k]);
 shuffle(f,()=>{const cur=$(`.m[data-k=${k}]`,f);if(!on[k])cur&&cur.remove();else{const e=mod(W[k][0],W[k][1],k);const nx=ORD.slice(ORD.indexOf(k)+1).map(x=>$(`.m[data-k=${x}]`,f)).find(Boolean)||v;f.insertBefore(e,nx)}
  $$('.m',f).forEach((m,i)=>{const t=$('b',m),w=m.dataset.k==='v'?'okudum':W[m.dataset.k][0].toLocaleLowerCase('tr');t.textContent=i?w:cap(w)})});
 if(G)gsap.delayedCall(.5,go,[v]);
 const ks=ORD.filter(x=>on[x]),tr=cap([...ks.map(x=>W[x][0].toLocaleLowerCase('tr')),'okudum'].join(' '));
 const ru=capr([on.t&&'вчера',on.s&&'я',on.p&&'в школе','читал',on.o&&'книгу'].filter(Boolean).join(' '));
 $('#lres').innerHTML=ru+'<small>'+N[ks.length]+'</small>';$('#lsay').dataset.say=tr;speak(tr)})}

/* прожектор: важное слово у мотора */
{const f=$('#ff'),box=$('#pick'),beam=$('#beam'),T=[['Завтра еду в Стамбул','Спокойный порядок, ни на что не давим'],['Завтра в Стамбул еду именно я','Ben придвинули к глаголу. Сосед остаётся дома'],['Еду в Стамбул именно завтра','Yarın придвинули к глаголу. Сегодня и в пятницу паром без тебя']];
const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1),low={s:'ben',t:'yarın',p:"İstanbul'a"};
const aim=(m,jump)=>{const s=$('#fsea').getBoundingClientRect(),r=m.getBoundingClientRect(),x=r.left-s.left+r.width/2;beam.style.height=(s.bottom-r.bottom+parseFloat(getComputedStyle(m).fontSize)*1.200)+'px';if(G&&!jump)gsap.to(beam,{x,autoAlpha:1,duration:.7,ease:'power3.out'});else{beam.style.transform=`translateX(${x}px)`;beam.style.visibility='visible'}};
let lit=null;
box.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;press(box,b);const i=$$('.chip',box).indexOf(b),o=b.dataset.o.split(' '),v=$('.m.v',f);lit=null;
 shuffle(f,()=>{o.forEach((k,n)=>{const m=$(`.m[data-k=${k}]`,f);m.classList.remove('lit');$('b',m).textContent=n?low[k]:cap(low[k]);f.insertBefore(m,v)});v.classList.add('lit')});
 const L=b.dataset.lit;f.classList.toggle('dim',!!L);if(L){lit=$(`.m[data-k=${L}]`,f);lit.classList.add('lit');setTimeout(()=>lit&&aim(lit),G?820:0)}else if(G)gsap.to(beam,{autoAlpha:0,duration:.3});else beam.style.visibility='hidden';
 const tr=[...o.map((k,n)=>n?low[k]:cap(low[k])),'gidiyorum'].join(' ');$('#fres').innerHTML=T[i][0]+'<small>'+T[i][1]+'</small>';$('#fsay').dataset.say=tr;speak(tr)});
addEventListener('resize',()=>{if(lit)setTimeout(()=>aim(lit,1),200)})}

/* капитан сходит на берег */
{const f=$('#cf'),box=$('#ctabs'),btn=$('#cbtn'),D=[
 {s:'Ben',m:[],v:['geliyor','um'],V:'Geliyor',ru:'Иду',n:'Окончание -um сказало за ben: это я',f:'Я иду. Слово ben и окончание -um говорят одно и то же'},
 {s:'Sen',m:[['ne','o']],v:['yapıyor','sun?'],ru:'Что делаешь?',n:'Окончание -sun сказало за sen: это ты',f:'Что ты делаешь? Слово sen и окончание -sun говорят одно и то же'},
 {s:'Biz',m:[],v:['evde','yiz'],V:'Evde',ru:'Мы дома',n:'Окончание -yiz сказало за biz: это мы. Глагола тут нет, но место в конце занято',f:'Мы дома. Слово biz и окончание -yiz говорят одно и то же'}];
let i=0,off=false;
const text=()=>{const d=D[i],tr=(off?[...(d.m.map(x=>x[0])),d.v.join('')]:[d.s,...d.m.map(x=>x[0]),d.v.join('')]).join(' ');const T=tr[0].toLocaleUpperCase('tr')+tr.slice(1);
 $('#cres').innerHTML=off?d.ru+'<small>'+d.n+'</small>':d.f.split('. ')[0].replace(/\?.*/,'?')+'<small>'+d.f.replace(/^[^.?]*[.?] /,'')+'</small>';$('#csay').dataset.say=T;btn.textContent=off?'Вернуть '+d.s.toLowerCase():'Высадить '+d.s.toLowerCase();return T};
const verb=d=>`${off&&!d.m.length?d.V:d.v[0]}<u>${d.v[1]}</u>`;
const build=()=>{const d=D[i];$$('.m',f).forEach(x=>x.remove());f.append(mod(d.s,'s','s'),...d.m.map(x=>mod(x[0],x[1],'m')),mod(`<span>${verb(d)}</span>`,'v','v'));fit(f)};
const set=()=>{const d=D[i];const v=$('.m.v',f);$('b span',v).innerHTML=verb(d);const m=$('.m[data-k=m] b',f);if(m)m.textContent=off?'Ne':'ne'};
box.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;press(box,b);i=$$('.chip',box).indexOf(b);off=false;build();const t=text();if(G)$$('.m',f).forEach((x,n)=>gsap.delayedCall(n*.08,land,[x]));speak(t)});
btn.addEventListener('click',()=>{const s=$('.m.s',f);off=!off;const T=text();
 if(off&&s){const out=()=>shuffle(f,()=>{s.remove();set()});if(G){const u=parseFloat(getComputedStyle(s).fontSize);gsap.to(s,{y:4*u,rotation:-16,autoAlpha:0,duration:.5,ease:'power2.in',onComplete:out});const v=$('.m.v',f);gsap.delayedCall(1.200,go,[v]);gsap.delayedCall(1.300,()=>{const u2=$('u',v);if(u2)gsap.fromTo(u2,{y:-12},{y:0,duration:.7,ease:'bounce.out',display:'inline-block'})})}else out()}
 else shuffle(f,()=>{f.insertBefore(mod(D[i].s,'s','s'),f.children[1]);set()});speak(T)});
build();text()}

/* шесть фраз, шесть делений связи */
{const Q=[['Я читаю книгу',['Ben','kitap','okuyorum']],['Он пьёт чай',['O','çay','içiyor']],['Мы смотрим фильм',['Biz','film','izliyoruz']],['Ты учишь турецкий',['Sen','Türkçe','öğreniyorsun']],['Они едят еду',['Onlar','yemek','yiyorlar']],['Вы пьёте кофе',['Siz','kahve','içiyorsunuz']]],MIX=[[1,0,2],[2,1,0],[2,0,1],[1,2,0],[0,2,1],[2,1,0]];
const f=$('#gf'),pool=$('#pool'),fb=$('#gfb'),nx=$('#gnext'),bars=$$('#sig i');let q=0,k=0,bad=0;
const HINT=['Сначала кто. Найди человека','Мотор пока рано. Сначала что','Остался мотор'];
const ask=()=>{k=0;$$('.m',f).forEach(x=>x.remove());f.classList.remove('on');$('#task').innerHTML=`<small>Фраза ${q+1} из 6</small>${Q[q][0]}`;pool.innerHTML=MIX[q].map(i=>`<button class="chip" data-i="${i}">${Q[q][1][i]}</button>`).join('');fb.textContent='Нажимай слова по порядку: кто, что, сделал';nx.classList.remove('on');f.dataset.ref=Q[q][1].join('|');fit(f);
 if(G){gsap.fromTo(f,{x:innerWidth*.7},{x:0,duration:1,ease:'power3.out',clearProps:'transform'});gsap.from($$('.chip',pool),{y:26,autoAlpha:0,duration:.5,stagger:.08,ease:'back.out(2)',clearProps:'all'})}};
pool.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b||b.disabled)return;const i=+b.dataset.i;
 if(i!==k){bad++;fb.textContent=HINT[k];if(G)gsap.fromTo(b,{x:-8},{x:0,duration:.5,ease:'elastic.out(1.500,.25)',clearProps:'transform'});return}
 b.disabled=true;const v=mod(Q[q][1][i],'sov'[i]);shuffle(f,()=>f.append(v));k++;
 if(k<3){fb.textContent=k===1?'Есть кто. Теперь что':'Остался мотор';return}
 const t=Q[q][1].join(' ');speak(t);f.classList.add('on');bars[q].classList.add('on');$('#sig').setAttribute('aria-label',`Связь: ${q+1} из 6`);if(G){gsap.delayedCall(.6,go,[v]);gsap.fromTo(bars[q],{scaleY:.2,transformOrigin:'50% 100%'},{scaleY:1,duration:.8,ease:'elastic.out(1,.4)'})}
 fb.innerHTML=`<b lang="tr">${t}.</b> Глагол на корме, ${q<5?'связь растёт':'связь полная'}.`;pool.innerHTML='';nx.textContent=q<5?'Следующая фраза':'Прочитать сообщение';nx.classList.add('on')});
nx.addEventListener('click',()=>{if(q===5){done();$('#fin').scrollIntoView();return}
 q++;if(G)gsap.to(f,{x:-innerWidth,duration:.8,ease:'power2.in',onComplete:ask});else ask()});
const done=()=>{const w=$('#fin');if(!w.classList.contains('hid'))return;w.classList.remove('hid');$('#peek').remove();$('#finh').textContent='Связь есть. Глагол дошёл';
 if(G){gsap.from('.v0',{y:-40,scale:.4,display:'inline-block',autoAlpha:0,duration:.8,ease:'bounce.out',delay:.35});gsap.from('.chat .msg.late',{y:36,scale:.8,autoAlpha:0,transformOrigin:i=>i?'100% 100%':'0% 100%',duration:.6,stagger:.8,delay:1.300,ease:'back.out(1.800)'});gsap.to('.al',{keyframes:{y:[0,-26,0,-12,0]},duration:.9,delay:3,ease:'power1.inOut'});ScrollTrigger.refresh()}
 speak('Ben seni çok bekledim. Vapur kalktı.')};
$('#peek').onclick=done;ask()}

/* ноутбук: экраны платформы */
{const D=[
 ['home','Главная','План, грамматика, слова и подборки на одной странице'],
 ['chisla','Гайд про числа','Числа, возраст и цены в картинках'],
 ['temy','Слова по темам','Еда, ресторан, семья, транспорт, дом. Всего 131 блок'],
 ['saat','Гайд про время','Который час по-турецки, история у часовой башни'],
 ['dela','Турецкий для дел','Врач, аптека, касса, возврат товара'],
 ['firin','Гайд про множественное число','Урок в пекарне в Кадыкёе'],
 ['treker','Трекер занятий','Видно, сколько ты читаешь, слушаешь и говоришь']];
const lap=$('#lap'),scr=$('#scr'),box=scr.parentElement,dots=$('#ldots'),cp=$('#lcap'),n=D.length;
let c=0,used=false,seen=false,hover=false,tm=0;
const im=D.map(([k,t,d])=>{const i=new Image();i.alt=t+'. '+d;i.draggable=false;i.dataset.s='media/s-'+k+'.webp';i.pos=null;scr.append(i);return i});
D.forEach(([,t],i)=>{const b=document.createElement('button');b.setAttribute('aria-label',t);b.onclick=()=>{stop();show(i)};dots.append(b)});
const off=i=>{let o=(i-c)%n;if(o<0)o+=n;return o>n/2?o-n:o};
const draw=dx=>im.forEach((x,i)=>{const o=off(i);x.classList.toggle('jump',x.pos===null||Math.abs(o-x.pos)>1);x.pos=o;x.style.transform='translateX('+(o*100+dx)+'%)';x.setAttribute('aria-hidden',o!==0);if(seen&&Math.abs(o)<2&&!x.src)x.src=x.dataset.s});
const show=i=>{c=(i+n)%n;draw(0);const [,t,d]=D[c];cp.innerHTML='<b>'+t+'</b>'+d;$$('button',dots).forEach((b,k)=>b.setAttribute('aria-current',k===c))};
const stop=()=>{used=true;clearInterval(tm);cp.setAttribute('aria-live','polite')};
const auto=on=>{clearInterval(tm);if(on&&!used&&!calm)tm=setInterval(()=>{if(!hover&&!document.hidden)show(c+1)},3200)};
new IntersectionObserver(e=>{if(!seen&&e.some(x=>x.isIntersecting)){seen=true;draw(0)}},{rootMargin:'700px'}).observe(lap);
new IntersectionObserver(e=>auto(e[e.length-1].isIntersecting),{threshold:.45}).observe(box);
$('#lprev').onclick=()=>{stop();show(c-1)};$('#lnext').onclick=()=>{stop();show(c+1)};
lap.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stop();show(c+(e.key==='ArrowRight'?1:-1))}});
box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});box.addEventListener('pointerleave',()=>{hover=false});
let x0=null,dx=0,t0=0;
scr.addEventListener('pointerdown',e=>{if(e.button)return;x0=e.clientX;dx=0;t0=performance.now();stop();try{scr.setPointerCapture(e.pointerId)}catch{}});
scr.addEventListener('pointermove',e=>{if(x0===null)return;dx=(e.clientX-x0)/scr.clientWidth*100;if(Math.abs(dx)>1){scr.classList.add('drag');draw(dx)}});
const up=e=>{if(x0===null)return;x0=null;scr.classList.remove('drag');void scr.offsetWidth;const fast=Math.abs(dx)>4&&performance.now()-t0<260;
 if(e.type==='pointercancel')show(c);else if(Math.abs(dx)<1)show(c+1);else show(Math.abs(dx)>18||fast?c+(dx<0?1:-1):c)};
scr.addEventListener('pointerup',up);scr.addEventListener('pointercancel',up);
show(0)}

/* отзывы: скриншоты листаются, по нажатию открываются крупно */
{const tr=$('#revs'),it=$$('li',tr),pv=$('#rprev'),nx=$('#rnext'),dt=$('#rdots');
const pad=()=>parseFloat(getComputedStyle(tr).scrollPaddingLeft)||20,max=()=>tr.scrollWidth-tr.clientWidth,pos=i=>Math.min(max(),Math.max(0,it[i].offsetLeft-tr.offsetLeft-pad()));
it.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Отзывы, часть '+(i+1)+' из '+it.length);b.onclick=()=>to(i);dt.append(b)});
const cur=()=>{const s=tr.scrollLeft;if(s>=max()-4)return it.length-1;let k=0,m=1e9;it.forEach((_,i)=>{const d=Math.abs(pos(i)-s);if(d<m-1){m=d;k=i}});return k};
const to=i=>tr.scrollTo({left:pos(i),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const upd=()=>{const k=cur();$$('button',dt).forEach((b,i)=>b.setAttribute('aria-current',i===k));pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft>=max()-4};
const step=d=>{const s=tr.scrollLeft;let i;if(d>0){i=it.findIndex((_,k)=>pos(k)>s+6);if(i<0)i=it.length-1}else{i=0;it.forEach((_,k)=>{if(pos(k)<s-6)i=k})}to(i)};
pv.onclick=()=>step(-1);nx.onclick=()=>step(1);
let q=0;tr.addEventListener('scroll',()=>{cancelAnimationFrame(q);q=requestAnimationFrame(upd)},{passive:true});new ResizeObserver(upd).observe(tr);upd();
tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
/* мышкой можно тянуть */
let x0=null,s0=0,mv=0;
tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;x0=e.clientX;s0=tr.scrollLeft;mv=0});
addEventListener('pointermove',e=>{if(x0===null)return;const d=e.clientX-x0;mv=Math.max(mv,Math.abs(d));if(mv>5){tr.classList.add('drag');tr.scrollLeft=s0-d}});
addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(mv<=5)return;const s=tr.scrollLeft;let k=cur();if(Math.abs(d)>50){if(d<0){const n=it.findIndex((_,i)=>pos(i)>=s-1);k=n<0?it.length-1:n}else{k=0;it.forEach((_,i)=>{if(pos(i)<=s+1)k=i})}}to(k);setTimeout(()=>tr.classList.remove('drag'),420)});
/* крупно */
const z=$('#rz'),zi=$('#rzi'),bs=$$('button.shot',tr);let zk=0;
const put=i=>{zk=(i+bs.length)%bs.length;const m=$('img',bs[zk]);zi.src=m.src;zi.alt=m.alt;zi.style.aspectRatio=m.getAttribute('width')+'/'+m.getAttribute('height');zi.classList.remove('big');zi.parentElement.scrollTo(0,0);$('#rzn').textContent=(zk+1)+' из '+bs.length};
bs.forEach((b,i)=>b.addEventListener('click',()=>{if(mv>5){mv=0;return}put(i);z.showModal();history.pushState({rz:1},'')}));
$('#rzx').onclick=()=>z.close();zi.onclick=()=>zi.classList.toggle('big');$('#rzp').onclick=()=>put(zk-1);$('#rzr').onclick=()=>put(zk+1);
z.addEventListener('click',e=>{if(e.target===z||e.target.classList.contains('rzs'))z.close()});
z.addEventListener('keydown',e=>{if(e.key==='ArrowRight')put(zk+1);if(e.key==='ArrowLeft')put(zk-1)});
z.addEventListener('close',()=>{if(history.state&&history.state.rz)history.back()});addEventListener('popstate',()=>{if(z.open)z.close()})}

/* демо открывается окном, человек остаётся на странице */
{const dm=$('#dm'),f=$('#dmf');
$('#demo').onclick=()=>{if(!f.firstChild){const i=document.createElement('iframe');i.src='../demo-alterna/?s=turkce-ben-seni-cok&p=cena';i.title='Демо платформы Alterna';f.append(i)}dm.showModal();history.pushState({dm:1},'')};
let buy=false;
$('#dmx').onclick=()=>dm.close();dm.addEventListener('click',e=>{if(e.target===dm)dm.close()});
dm.addEventListener('close',()=>{if(history.state&&history.state.dm){if(buy)history.replaceState(null,'');else history.back()}if(buy){buy=false;requestAnimationFrame(()=>$('#cena').scrollIntoView())}});
addEventListener('popstate',()=>{if(dm.open)dm.close()});
addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.alternaDemo==='buy'&&dm.open){buy=true;dm.close()}})}


/* маршрут: линия через пристани, паром идёт по прокрутке */
let way=null;
{const w=$('#way'),p=$('#wpath'),boat=$('#boat'),li=$$('li',w);
const build=()=>{const R=w.getBoundingClientRect(),wide=innerWidth>=900,pt=[];
 if(wide){const mid=R.width/2;li.forEach((l,i)=>{const r=l.getBoundingClientRect();pt.push([mid+(i%2?46:-46),r.top-R.top+r.height/2])})}
 else li.forEach((l,i)=>{const r=l.getBoundingClientRect();pt.push([i%2?54:34,r.top-R.top+r.height/2])});
 pt.unshift([pt[0][0]+(wide?70:26),pt[0][1]-(wide?90:74)]);
 let d=`M${pt[0]}`;for(let i=1;i<pt.length;i++){const a=pt[i-1],b=pt[i],h=(b[1]-a[1])/2;d+=` C${a[0]} ${a[1]+h} ${b[0]} ${b[1]-h} ${b[0]} ${b[1]}`}
 p.setAttribute('d',d)};
const mark=()=>{const y=boat.getBoundingClientRect();li.forEach(l=>{const r=l.getBoundingClientRect();l.classList.toggle('on',y.top+y.height/2>=r.top+r.height/2-34)})};
const place=v=>{const L=p.getTotalLength(),q=p.getPointAtLength(L*v);boat.style.transform=`translate(${q.x-boat.offsetWidth/2}px,${q.y-boat.offsetHeight/2}px)`;mark()};
build();if(!G)place(1);new ResizeObserver(()=>{build();if(!G)place(1);else if(way)way.scrollTrigger.refresh()}).observe(w);
if(G)way=gsap.to(boat,{motionPath:{path:'#wpath',align:'#wpath',alignOrigin:[.5,.5]},ease:'none',scrollTrigger:{trigger:w,start:'top 62%',end:'bottom 70%',scrub:.6,invalidateOnRefresh:true}});if(G)ScrollTrigger.create({trigger:w,start:'top bottom',end:'bottom top',onToggle:e=>gsap.ticker[e.isActive?'add':'remove'](mark)})}

all();if(document.fonts)document.fonts.ready.then(()=>{all();G&&ScrollTrigger.refresh()});
{let w=innerWidth,t=0;addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;clearTimeout(t);t=setTimeout(()=>{all();G&&ScrollTrigger.refresh()},140)})}

if(!G)return;
const once=(t,start='top 82%')=>({trigger:t,start,once:true});

/* вода и качка: доски волн ходят в разные стороны, пока блок на экране */
$$('.sea').forEach(s=>{const tl=gsap.timeline({paused:true}),T=()=>parseFloat(getComputedStyle(s).getPropertyValue('--T'));
 $$('.wv',s).forEach(w=>{const c=w.classList,dir=c.contains('f')?-1:1;tl.fromTo(w,{x:0},{x:()=>dir*T(),duration:c.contains('b')?13:c.contains('f')?7:9,ease:'none',repeat:-1},0)});
 const f=$('.sail',s);if(f)tl.fromTo(f,{rotation:-.5,y:-2},{rotation:.5,y:3,duration:2.200,ease:'sine.inOut',repeat:-1,yoyo:true,transformOrigin:'50% 100%'},0);
 ScrollTrigger.create({trigger:s,start:'top bottom',end:'bottom top',onToggle:e=>e.isActive?tl.play():tl.pause()})});

/* первый экран */
{const s=new SplitText('.hero h1',{type:'words'});gsap.from(s.words,{yPercent:70,rotation:4,autoAlpha:0,duration:.8,stagger:.09,ease:'back.out(1.700)'});
gsap.from('#hf',{x:()=>innerWidth*.9,duration:2,ease:'power3.out'});
gsap.from('#bub',{scale:0,transformOrigin:'100% 100%',duration:.7,delay:1.700,ease:'back.out(2.200)'});
gsap.to('.emre',{rotation:3,duration:1.300,ease:'sine.inOut',repeat:-1,yoyo:true});
$$('.hero .cl').forEach((c,i)=>gsap.to(c,{x:i?-46:60,duration:i?17:23,ease:'sine.inOut',repeat:-1,yoyo:true}));
gsap.to('.hero .gull',{keyframes:{y:[0,-26,8,-14,0]},duration:6,ease:'sine.inOut',repeat:-1});
gsap.from('.hero .gull',{x:()=>innerWidth*.5,duration:3,ease:'power2.out'});
gsap.from('#vb .chip',{y:40,autoAlpha:0,duration:.6,stagger:.09,delay:.9,ease:'back.out(1.800)',clearProps:'all'});
const st={trigger:'.hero',start:'top top',end:'bottom top',scrub:true};
gsap.to('.city',{y:50,ease:'none',scrollTrigger:st});gsap.to('.towr',{y:44,ease:'none',scrollTrigger:st})}

/* заголовки: слова причаливают справа, как паром */
$$('main h2,.s-end h2').forEach(h=>{const s=new SplitText(h,{type:'words'});gsap.from(s.words,{x:70,autoAlpha:0,duration:.7,ease:'power3.out',stagger:.055,scrollTrigger:once(h,'top 88%')})});

/* страницы гайда раскрываются веером */
gsap.timeline({scrollTrigger:{trigger:'#fan',start:'top 92%',end:'top 30%',scrub:.6}}).from('#fan img:nth-child(1)',{xPercent:0,rotation:0,ease:'none'},0).from('#fan img:nth-child(2)',{xPercent:0,rotation:0,ease:'none'},0).from('#fan img:nth-child(3)',{yPercent:34,ease:'none'},0);

/* мотор снимают с середины и везут на корму */
{const f=$('#sf'),[s,o,v]=$$('.m',f),ps=$$('#cap3 p'),w=e=>e.offsetWidth,u=()=>parseFloat(f.style.fontSize);
const ru=$$('.ru',f),tr=$$('.tr',f),tail=$$('.shaft,.prop',v);
gsap.set(tr,{autoAlpha:0});
const tl=gsap.timeline({defaults:{ease:'power1.inOut'},scrollTrigger:{trigger:'#sov',start:'top top',end:'+=170%',pin:true,refreshPriority:1,scrub:.7,invalidateOnRefresh:true,anticipatePin:1}});
tl.set(o,{x:()=>w(v)},0).set(v,{x:()=>-w(o)},0).set(tail,{autoAlpha:0},0)
 .fromTo(f,{rotation:0},{keyframes:{rotation:[0,-5,4,-4,0]},duration:1,transformOrigin:'50% 90%'},0)
 .to(ps[0],{autoAlpha:0,duration:.15},.95).fromTo(ps[1],{autoAlpha:0},{autoAlpha:1,duration:.15},1.1)
 .fromTo(v,{y:0},{y:()=>-3.400*u(),duration:.6},1).to(v,{x:0,duration:.8},1.5).to(o,{x:0,duration:.8},1.5).to(v,{y:0,duration:.5,ease:'bounce.out'},2.300)
 .to(tail,{autoAlpha:1,duration:.1},2.250)
 .to(ru,{autoAlpha:0,yPercent:-60,duration:.25,stagger:.08},2.800).fromTo(tr,{yPercent:60},{yPercent:0,duration:.25,stagger:.08},2.900).to(tr,{autoAlpha:1,duration:.2,stagger:.08},2.900)
 .to(ps[1],{autoAlpha:0,duration:.15},2.800).fromTo(ps[2],{autoAlpha:0},{autoAlpha:1,duration:.15},2.950)
 .to(f,{x:-14,duration:.5},3.100).add(()=>{tl.scrollTrigger&&tl.scrollTrigger.direction>0&&go(v)},3.050).to({},{duration:.35})}

gsap.from('.abc li',{y:60,autoAlpha:0,duration:.6,stagger:.12,ease:'back.out(1.600)',clearProps:'all',scrollTrigger:once('.abc')});

/* четыре парома приходят к одному правому краю */
$$('.row').forEach(r=>{const f=$('.ferry',r);gsap.from(f,{x:()=>innerWidth,duration:1.500,ease:'power3.out',scrollTrigger:once(r,'top 88%'),onComplete:()=>splash($('.m.v',f),7)})});

/* пристань */
gsap.fromTo('.gone',{x:()=>innerWidth*.35},{x:()=>-innerWidth*.45,ease:'none',scrollTrigger:{trigger:'.pierw',start:'top bottom',end:'bottom top',scrub:.6}});
gsap.from('.rules li',{x:50,autoAlpha:0,duration:.6,stagger:.1,ease:'power3.out',scrollTrigger:once('.rules')});

/* реклама */
$$('.prob li').forEach(l=>gsap.fromTo(l,{autoAlpha:.2,x:-26},{autoAlpha:1,x:0,ease:'none',scrollTrigger:{trigger:l,start:'top 94%',end:'top 66%',scrub:true}}));
gsap.from('.lapimg',{y:90,scale:.88,transformOrigin:'50% 100%',ease:'none',scrollTrigger:{trigger:'.lap',start:'top 98%',end:'top 45%',scrub:.5}});
gsap.from('.lapimg .gull',{x:()=>innerWidth*.6,y:-140,ease:'none',scrollTrigger:{trigger:'.lap',start:'top 90%',end:'top 20%',scrub:.8}});
$$('.nums b').forEach(b=>{const n=+b.dataset.n,o={v:0};ScrollTrigger.create({...once(b,'top 92%'),onEnter:()=>gsap.to(o,{v:n,duration:1.200,ease:'power3.out',onUpdate:()=>{b.textContent=Math.round(o.v)}})})});
{const ph=$$('.phs img');gsap.timeline({scrollTrigger:{trigger:'.phs',start:'top 95%',end:'top 40%',scrub:.6}}).from(ph[1],{y:90,ease:'none'},0).from(ph[0],{xPercent:70,rotation:0,ease:'none'},0).from(ph[2],{xPercent:-70,rotation:0,ease:'none'},0)}
$$('.way li').forEach(l=>gsap.from(l,{y:46,autoAlpha:0,duration:.6,ease:'back.out(1.500)',clearProps:'transform,opacity,visibility',scrollTrigger:once(l,'top 92%')}));
gsap.from('.tph',{rotation:-5,scale:.9,duration:.9,ease:'back.out(1.500)',scrollTrigger:once('.tpic')});
gsap.from('.tpic .cert',{x:120,rotation:22,autoAlpha:0,duration:.9,delay:.25,ease:'back.out(1.400)',scrollTrigger:once('.tpic','top 60%')});
gsap.from('.revs li',{x:180,duration:.8,ease:'power3.out',stagger:.09,clearProps:'transform',scrollTrigger:once('.revs','top 88%')});
gsap.from('.price .sum',{scale:.45,rotation:-7,transformOrigin:'0% 100%',duration:1.200,ease:'elastic.out(1,.45)',scrollTrigger:once('.price','top 72%')});
gsap.from('.price li svg',{scale:0,transformOrigin:'50% 50%',duration:.4,ease:'back.out(3)',stagger:.09,scrollTrigger:once('.price ul','top 85%')});
gsap.from('#ef',{x:()=>innerWidth,duration:1.900,ease:'power3.out',scrollTrigger:once('.s-end .sea','top 85%'),onComplete:()=>go($('#ef .m.v'))});

{let rt=0,hh=document.body.offsetHeight;new ResizeObserver(()=>{const h=document.body.offsetHeight;if(Math.abs(h-hh)<2)return;hh=h;clearTimeout(rt);rt=setTimeout(()=>ScrollTrigger.refresh(),180)}).observe(document.body)}
/* закреплённый блок считается первым, иначе всё ниже него съезжает */
ScrollTrigger.sort();ScrollTrigger.refresh();
addEventListener('load',()=>ScrollTrigger.refresh());
})();
