(()=>{
/* сайт всегда открывается с первого экрана */
if(location.hash){history.replaceState(null,'',location.pathname+location.search)}
if('scrollRestoration'in history)history.scrollRestoration='manual';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const V=window.V={}; /* сюда anim.js кладёт анимации; без них страница работает так же */
const A=(k,...a)=>V[k]?V[k](...a):undefined;
const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);

/* порядковое числительное по частям: число, гласная, хвост */
const VW='aıoueiöü',HR={a:'ı',ı:'ı',e:'i',i:'i',o:'u',u:'u',ö:'ü',ü:'ü'},ONE=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz','on'];
const parts=w=>{const h=HR[[...w].filter(c=>VW.includes(c)).pop()];return[w==='dört'?'dörd':w,VW.includes(w[w.length-1])?'':h,'nc'+h]};
const ord=w=>parts(w).join(''),ordh=w=>{const[r,e,t]=parts(w);return`<span class="ord">${r}${e?`<i>${e}</i>`:''}<u>${t}</u></span>`};

/* звук: колокольчик лифта и голос браузера */
let loud=true,voice=null,ac=null;const syn=window.speechSynthesis;
const pick=()=>{if(!syn)return;const v=syn.getVoices();voice=v.find(x=>/^tr/i.test(x.lang))||null;document.body.classList.toggle('novoice',v.length>0&&!voice)};
if(syn){pick();syn.addEventListener&&syn.addEventListener('voiceschanged',pick)}else document.body.classList.add('novoice');
const speak=t=>{if(!syn||document.body.classList.contains('novoice'))return;syn.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';if(voice)u.voice=voice;u.rate=.86;syn.speak(u)};
const actx=()=>{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();return ac};
const ding=()=>{if(!loud)return;try{const c=actx(),t=c.currentTime;[[1318,0],[1046,.2]].forEach(([f,d])=>[1,2.01,3.02].forEach((k,i)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f*k;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime([.13,.045,.02][i],t+d+.006);g.gain.exponentialRampToValueAtTime(.0004,t+d+1.1/(i+1));o.connect(g);g.connect(c.destination);o.start(t+d);o.stop(t+d+1.2)}))}catch{}};
V.ding=ding;V.click=()=>{if(!loud)return;try{const c=actx(),t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(70,t+.05);g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0004,t+.07);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.08)}catch{}};
const sb=$('#snd');sb.onclick=()=>{loud=!loud;sb.setAttribute('aria-pressed',loud);if(!loud&&syn)syn.cancel()};
const talk=(t,ms=0)=>{if(loud)setTimeout(()=>speak(t),ms)};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-say]');if(b)speak(b.dataset.say)});

/* створки: красный лак и латунные лучи, рисуются под размер */
const deco=(w,h,big)=>{const cx=w/2,cy=big?h*.83:h*.98,R=big?Math.min(h*.37,w*.62):Math.min(h*.74,w*.56),r0=R*.3,P=[],F=[];const n=big?17:13;
 for(let i=0;i<n;i++){const a=Math.PI*(i+.5)/n,r=R*(i%2?.82:1),k=i%2?1.6:2.6,c=Math.cos(a),s=Math.sin(a),x1=cx+c*r0*1.16,y1=cy-s*r0*1.16,x2=cx+c*r,y2=cy-s*r;P.push(`M${x1} ${y1}L${x2+s*k} ${y2+c*k}L${x2+c*k*2.4} ${y2-s*k*2.4}L${x2-s*k} ${y2-c*k}Z`)}
 [r0,r0*.84].forEach((r,i)=>F.push(`<path d="M${cx-r} ${cy}A${r} ${r} 0 0 1 ${cx+r} ${cy}" stroke-width="${i?1.5:3}"/>`));F.push(`<path d="M${cx-R*1.12} ${cy}H${cx+R*1.12}" stroke-width="3"/><path d="M${cx-R*1.12} ${cy+7}H${cx+R*1.12}" stroke-width="1.3"/>`);
 const m=big?14:9;[[0,2.4],[6,1]].forEach(([d,sw])=>{const q=m+d;F.push(`<rect x="${q}" y="${q}" width="${w/2-2*q}" height="${h-2*q}" rx="${9-d*.6}" stroke-width="${sw}"/><rect x="${w/2+q}" y="${q}" width="${w/2-2*q}" height="${h-2*q}" rx="${9-d*.6}" stroke-width="${sw}"/>`)});
 const art=`<g fill="none">${F.join('')}</g><path d="${P.join('')}" stroke="none"/>`;
 const s=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B7263C"/><stop offset=".5" stop-color="#9A1A2F"/><stop offset="1" stop-color="#6B0D20"/></linearGradient><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${w*.3}" y2="${h}"><stop offset="0" stop-color="#FFE9B8"/><stop offset=".3" stop-color="#E0A23A"/><stop offset=".55" stop-color="#FFE2A0"/><stop offset=".8" stop-color="#C4872A"/><stop offset="1" stop-color="#F6D084"/></linearGradient><linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".13"/><stop offset=".62" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#l)"/><rect x="0" width="${w/2}" height="${h}" fill="url(#s)"/><rect x="${w/2}" width="${w/2}" height="${h}" fill="url(#s)"/><g transform="translate(0 2)" fill="#3D0713" stroke="#3D0713" opacity=".7">${art}</g><g fill="url(#g)" stroke="url(#g)">${art}</g></svg>`;
 return`url("data:image/svg+xml,${encodeURIComponent(s)}")`};
$$('.lift,.gt,.er button').forEach(b=>{const l=$('.dl',b),r=$('.dr',b);if(!l)return;let k='';const big=b.id==='hl'||b.id==='gt';const paint=()=>{const w=Math.round(b.clientWidth),h=Math.round(b.clientHeight);if(!w||!h||k===w+'x'+h)return;k=w+'x'+h;const u=deco(w,h,big);[[l,'left'],[r,'right']].forEach(([d,p])=>{d.style.backgroundImage=u;d.style.backgroundSize=w+'px '+h+'px';d.style.backgroundPosition=p+' top'})};paint();new ResizeObserver(paint).observe(b)});

/* лифт: закрыть, доехать, открыть */
const pre={},src=k=>'media/'+(k==='dam'?'krysha':'kat'+k)+'.webp',load=k=>{if(!pre[k]){pre[k]=new Image();pre[k].src=src(k)}return pre[k]};
const lift=(box,led,cur,txt)=>{const o={box,led,cur,img:$('.fl',box),txt:txt||(k=>k==='dam'?'▲':k===0?'Z':k),open:box.id!=='hl'};
 o.go=(k,cb)=>{load(k);const mid=()=>{o.img.src=src(k)},end=()=>{o.cur=k;ding();cb&&cb()};if(V.ride)V.ride(o,k,mid,end);else{mid();led.textContent=o.txt(k);box.classList.add('open');end()}};return o};

/* первый экран */
{const D={2:['Hoş geldin kızım! Aç mısın?','Добро пожаловать, дочка! Голодная?','Не тот этаж. Фатма-тейзе уже достала долму. Попробуй другое окончание.'],10:['Miyav.','Тут живёт кот, он никого не ждал','Не тот этаж. Гласная ближе, но хвост тянет не туда. Ещё раз?'],3:['Hoş geldin! Çay hazır.','Добро пожаловать! Чай готов','Приехали! В слове üç последняя гласная ü, она и встала в хвост: üçüncü.']};
const L=lift($('#hl'),$('#hled'),0,k=>k+'. kat'),bub=$('#hbub'),ask=$('#hask'),bs=$$('#hopts button');let busy=false;
bs.forEach(b=>b.onclick=()=>{if(busy)return;busy=true;A('click');const k=+b.dataset.k,[t,r,q]=D[k];bs.forEach(x=>x.classList.toggle('lit',x===b));bub.hidden=true;$('.hero').classList.remove('seen');ask.textContent='Лифт едет...';talk(b.textContent+' kat');
 L.go(k,()=>{busy=false;setTimeout(()=>$('.hero').classList.add('seen'),V.ride?420:0);b.classList.remove('lit');b.classList.add(k===3?'good':'dud');bub.innerHTML=`<b lang="tr">${t}</b>${r}`;bub.hidden=false;A('pop',bub);ask.textContent=q;talk(t,600)})});
addEventListener('load',()=>setTimeout(()=>[2,3,10].forEach(load),900))}

/* десять кнопок */
{const W=['','На первом мальчик с мячом. Мяч слышно до десятого.','Фатма-тейзе и её долма. Отказаться не выйдет.','Айше. Чай всегда горячий, двери всегда открыты.','Студент Эмре. Один аккорд знает, второй учит.','Близнецы. Сегодня у них день рождения. Вчера тоже был.','Нурджан-ханым. Собирается с утра, выходит вечером.','Мехмет-уста печёт пахлаву. На этом этаже лифт задерживается сам.','Исмаил-деде. Помнит дом, когда он был ещё чертежом.','Джем и барабан. Теперь понятно, кто это был вчера ночью.','Кот. Квартира записана на него.'],RU=['','первый','второй','третий','четвёртый','пятый','шестой','седьмой','восьмой','девятый','десятый'];
const L=lift($('#pl'),$('#plled'),1),ks=$$('#keys .key');let q=null,run=false;
const show=k=>{$('#pword').innerHTML=ordh(ONE[k]);$('#psay').dataset.say=cap(ord(ONE[k]))+' kat';$('#pwho').innerHTML=`<b>${cap(RU[k])} этаж</b>${W[k]}`;ks.forEach(x=>x.classList.toggle('lit',+x.dataset.k===k))};
const ride=k=>{run=true;show(k);A('word',$('#pword .ord'));talk(ord(ONE[k])+' kat',80);L.go(k,()=>{run=false;if(q!==null){const n=q;q=null;if(n!==k)ride(n)}})};
ks.forEach(b=>b.onclick=()=>{A('click');const k=+b.dataset.k;if(run){q=k;ks.forEach(x=>x.classList.toggle('lit',x===b))}else ride(k)});show(1);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();for(let i=2;i<11;i++)setTimeout(load,i*120,i)}},{rootMargin:'300px'}).observe($('#pl'))}

/* двери прижали букву */
$$('#jm button').forEach(b=>{const s=$('s',b);if(!V.jam&&(calm||!window.gsap)){if(s.classList.contains('t'))s.textContent='d';else s.hidden=true}b.addEventListener('click',()=>A('jam',b))});

/* дом */
if(calm||!window.gsap)$$('#bld .fr').forEach(f=>f.classList.add('on'));

/* точка разворачивается в хвост */
$$('#sg button').forEach(b=>b.onclick=()=>{const a=$('.a',b);if(b.getAttribute('aria-expanded')==='false'){const f=b.dataset.full.split(' '),l=f.pop();const mut=()=>{a.innerHTML=`<em>${f.join(' ')}</em> ${l}`;b.setAttribute('aria-expanded',true);const s=$('small',b);s.textContent=s.textContent.split('.')[0]};V.dot?V.dot(a,mut):mut()}talk(b.dataset.full,250)});

/* барабаны */
{const T=[['on',10,''],['yirmi',20,'двадцать'],['otuz',30,'тридцать'],['kırk',40,'сорок'],['elli',50,'пятьдесят'],['altmış',60,'шестьдесят'],['yetmiş',70,'семьдесят'],['seksen',80,'восемьдесят'],['doksan',90,'девяносто'],['yüz',100,'сто']],U=['','первый','второй','третий','четвёртый','пятый','шестой','седьмой','восьмой','девятый'],TN=['','одиннадцатый','двенадцатый','тринадцатый','четырнадцатый','пятнадцатый','шестнадцатый','семнадцатый','восемнадцатый','девятнадцатый'];
let t=1,u=1;const e1=$('#rt1'),e2=$('#rt2');
const res=()=>{const[w,n,r]=T[t];$('#rnum').textContent=n+u+'.';$('#rru').textContent=t?r+' '+U[u]:TN[u];$('#rsay').dataset.say=w+' '+ord(ONE[u])};
const spin=(el,d,m,q)=>{const mut=()=>{m();res()};if(!q)A('click');V.spin?V.spin(el,d,mut):mut()};
const ten=(d,q)=>spin(e1,d,()=>{t=(t+d+10)%10;e1.textContent=T[t][0]},q),one=(d,q)=>spin(e2,d,()=>{u=(u-1+d+9)%9+1;e2.innerHTML=ordh(ONE[u])},q);
V.reel=()=>{one(1,1);setTimeout(()=>ten(1,1),340);setTimeout(()=>one(1,1),700)};
$('#a1').onclick=()=>ten(1);$('#a0').onclick=()=>ten(-1);$('#b1').onclick=()=>one(1);$('#b0').onclick=()=>one(-1)}

/* чай */
{const S=['Пока ноль. Ненадолго.','Первый. Это была разминка.','Второй. Сахар положили без вопроса.','Третий. Пришла соседка с шестого.','Четвёртый. Долма появилась сама.','Пятый. Тебе показывают фотографии внуков.','Шестой. У неё, оказывается, есть неженатый сын.','Седьмой. Кстати, ложечка поперёк стакана значит “хватит”. Теперь ты знаешь.','Восьмой. Ложечку она убрала.','Девятый. За окном вечер.','Десятый. Поздравляю, ты член семьи.'];
let c=0;const gl=$('#gl'),b=$('#pour');
b.onclick=()=>{if(c===10){c=0;gl.innerHTML='';$('#tcount').textContent='Sıfır çay';$('#tsay').textContent=S[0];$('#tb').textContent='Çay koyayım mı?';$('#tbr').textContent='Налить чаю?';b.textContent='Согласиться на чай';return}
 c++;const li=document.createElement('li');li.innerHTML=`<img src="media/cay.webp" width="150" height="150" alt=""><span lang="tr">${ord(ONE[c])}</span>`;gl.append(li);A('glass',li);$('#tcount').innerHTML=cap(ord(ONE[c]))+' çay';$('#tsay').textContent=S[c];
 const[x,y]=c===10?['Afiyet olsun!','На здоровье!']:c>4?['Daha var, iç kızım.','Ещё есть, пей, дочка']:['Bir tane daha?','Ещё один?'];$('#tb').textContent=x;$('#tbr').textContent=y;A('pop',$('.tph .bub'));talk(ord(ONE[c])+' çay');b.textContent=c===10?'Прийти завтра снова':c>5?'Не суметь отказаться':'Ещё один'}}

/* ошибки */
$$('#er button').forEach(b=>b.onclick=()=>{if(!b.classList.contains('on')){const m=()=>{b.classList.add('on');b.setAttribute('aria-expanded',true)};V.slam?V.slam(b,m):m();talk(b.dataset.snd,650)}else speak(b.dataset.snd)});

/* развези соседей */
{const N=['','мальчик с мячом','Фатма-тейзе','Айше','Эмре с гитарой','близнецы','Нурджан-ханым','Мехмет-уста с пахлавой','Исмаил-деде','барабанщик','кот'];
const Q=[{k:5,t:'Beşinci kat, lütfen.'},{k:2,o:['ikinci','ikiinci','ikincı']},{k:9,t:'Dokuzuncu kat, lütfen.'},{k:4,o:['dördüncü','dörtüncü','dördinci']},{k:7,t:'Yedinci kata çıkıyorum.'},{k:10,o:['onuncu','onıncı','onüncü']},{k:8,t:'Sekizinci kat, lütfen.'},{k:6,o:['altıncı','altııncı','altinci']},{k:1,r:'Гостю нужен второй этаж по-нашему. Какую кнопку нажмёшь в Турции?'},{k:'dam',n:'21.',o:['yirmi birinci','yirminci bir','yirminci birinci']}];
const L=lift($('#tl'),$('#tlled'),0),tq=$('#tq'),ta=$('#ta'),fb=$('#fb'),nx=$('#tnext'),bars=$('#tb10');let i=0,ok=0,done=false;bars.innerHTML='<i></i>'.repeat(10);
const mix=a=>{a=[...a];for(let n=a.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[a[n],a[j]]=[a[j],a[n]]}return a};
const ask=()=>{const c=Q[i];done=false;nx.hidden=true;fb.textContent='';$('#tn').textContent=`Поездка ${i+1} из 10`;$('#tok').textContent='Верно: '+ok;
 tq.innerHTML=c.o?`<small>На табло ${c.n||c.k+'.'} Как прочитаешь?</small>`+`<span>${c.n||c.k+'.'} ${c.n?'<span lang="tr">kat</span>':'<span lang="tr">kat</span>'}</span>`:c.r?`<small>Вопрос с подвохом</small><span style="font-size:.8em">${c.r}</span>`:`<small>Сосед говорит, ты жмёшь кнопку</small><span lang="tr">${c.t}</span>`;
 ta.innerHTML=c.o?`<div class="opts" lang="tr">${mix(c.o).map(o=>`<button data-o="${o}">${o}</button>`).join('')}</div>`:`<div class="keys">${ONE.slice(1).map((_,k)=>`<button class="key" data-k="${k+1}" aria-label="${k+1} этаж">${k+1}</button>`).join('')}</div>`;if(c.t)talk(c.t,300);[c.k].forEach(load)};
ta.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||done)return;done=true;A('click');const c=Q[i],right=c.o?b.dataset.o===c.o[0]:+b.dataset.k===c.k,to=c.o?c.k:+b.dataset.k,full=c.o?c.o[0]:ord(ONE[c.k]);if(right)ok++;
 if(c.o){$$('button',ta).forEach(x=>x.classList.add(x.dataset.o===c.o[0]?'good':x===b?'dud':'off'))}else b.classList.add('lit');fb.textContent='Едем...';
 L.go(to,()=>{$$('i',bars)[i].className=right?'ok':'no';$('#tok').textContent='Верно: '+ok;
  fb.innerHTML=c.k==='dam'?(right?'<b>Верно.</b> Хвост у последнего числа. Лифт привёз на крышу.':`<b>Правильно: <span lang="tr">${full}</span>.</b> Хвост один, у последнего числа. На крышу всё равно доехали.`):right?`<b>Приехали.</b> <span lang="tr">${cap(full)} kat</span>, ${N[c.k]}.`:c.o?`<b>Правильно: <span lang="tr">${full}</span>.</b> На этом этаже ${N[c.k]}.`:`<b>Не тот этаж.</b> Тут ${N[to]}. ${c.r?'В Турции наш второй это <span lang="tr">birinci kat</span>, кнопка 1.':`Просили <span lang="tr">${full}</span>, это ${c.k}.`}`;
  if(c.o)talk(full,500);nx.textContent=i===9?'Узнать результат':'Следующий сосед';nx.hidden=false})});
nx.onclick=()=>{i++;if(i<10){ask();A('ask',tq,ta);return}
 const t=ok===10?['Лифтёр года','Все дома, никто не заблудился. Хвост -ncı твой.']:ok>=7?['Свой в подъезде','Почти все доехали куда надо. Ещё раз взгляни на четыре шахты.']:['Застрял между этажами','Вернись к десяти кнопкам, там всё с картинками. Соседи подождут.'];
 $('#rh').textContent=ok+' из 10';$('#rt').textContent=t[0];$('#rp').textContent=t[1];$('#tbox').hidden=true;$('#res').hidden=false;A('ask',$('#res'));$('#tl').parentElement.scrollIntoView({block:'center'})};
$('#again').onclick=()=>{i=ok=0;$$('i',bars).forEach(x=>x.className='');$('#tbox').hidden=false;$('#res').hidden=true;ask()};
$('#copy').onclick=async e=>{const s=`Развёз ${ok} соседей из 10. Kaçıncı kat? ${location.origin+location.pathname}`;try{await navigator.clipboard.writeText(s)}catch{const a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();document.execCommand('copy');a.remove()}e.target.textContent='Скопировано'};
const tk=loud;loud=false;ask();loud=tk}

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
$('#demo').onclick=()=>{if(!f.firstChild){const i=document.createElement('iframe');i.src='../demo-alterna/?s=timur-asansor&p=cena&a=9c1b30&t=ffffff';i.title='Демо платформы Alterna';f.append(i)}dm.showModal();history.pushState({dm:1},'')};
$('#dmx').onclick=()=>dm.close();dm.addEventListener('click',e=>{if(e.target===dm)dm.close()});
dm.addEventListener('close',()=>{if(history.state&&history.state.dm){if(buy)history.replaceState(null,'');else history.back()}if(buy){buy=false;requestAnimationFrame(()=>$('#cena').scrollIntoView())}});
addEventListener('popstate',()=>{if(dm.open)dm.close()});
addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.alternaDemo==='buy'&&dm.open){buy=true;dm.close()}})}
})();
