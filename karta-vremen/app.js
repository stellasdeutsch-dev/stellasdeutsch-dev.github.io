(()=>{
const {VERBS,P,RP,BASES,LAYERS,build,word,tr,exists}=TR,{timeline,COL}=TL,$=s=>document.querySelector(s);
const q=new URLSearchParams(location.search);
const INFO={
 yor:['Şimdiki zaman','Настоящее сейчас. Действие идёт в эту минуту или в эти дни.','Şu an ders çalışıyorum.','Я сейчас занимаюсь.','идёт сейчас'],
 ar:['Geniş zaman','Широкое время. Привычки, факты, просьбы и обещания.','Her sabah çay içerim.','Каждое утро я пью чай.','обычно, всегда'],
 di:['Görülen geçmiş zaman','Прошедшее, в котором ты уверен: видел сам или знаешь точно.','Dün film izledim.','Вчера я посмотрел фильм.','точно было'],
 mis:['Öğrenilen geçmiş zaman','Прошедшее, о котором ты узнал потом: рассказали, понял по следам, удивился.','Gece kar yağmış.','Ночью, оказывается, шёл снег.','говорят, было'],
 acak:['Gelecek zaman','Будущее. Планы, решения и прогнозы.','Yarın geleceğim.','Завтра я приду.','будет'],
 yor_di:['Şimdiki zamanın hikâyesi','Процесс шёл в конкретный момент прошлого.','Dün bu saatte uyuyordum.','Вчера в это время я спал.','шло в тот момент'],
 ar_di:['Geniş zamanın hikâyesi','Раньше так бывало постоянно, теперь иначе. Ещё это мягкое "я бы".','Eskiden burada otururduk.','Раньше мы жили здесь.','раньше бывало'],
 mis_di:['Öğrenilen geçmiş zamanın hikâyesi','К тому моменту всё уже случилось. Прошлое до другого прошлого.','Geldiğimde film başlamıştı.','Когда я пришёл, фильм уже начался.','уже было к тому моменту'],
 acak_di:['Gelecek zamanın hikâyesi','Собирался, но вышло иначе.','Seni arayacaktım.','Я собирался тебе позвонить.','собирался'],
 di_di:['Görülen geçmiş zamanın hikâyesi','Было дело. Редкая форма, живёт в разговоре.','Söylediydim ya!','Я же говорил!','было дело, редко'],
 yor_mis:['Şimdiki zamanın rivayeti','Сейчас, но с чужих слов.','Ali şu an çalışıyormuş.','Говорят, Али сейчас работает.','говорят, идёт'],
 ar_mis:['Geniş zamanın rivayeti','Привычка, о которой тебе рассказали.','Dedem çok okurmuş.','Говорят, дед много читал.','говорят, бывает'],
 mis_mis:['Öğrenilen geçmiş zamanın rivayeti','Якобы так было. Редко, часто с недоверием.','Her şeyi bitirmişmiş.','Он якобы всё закончил.','якобы было, редко'],
 acak_mis:['Gelecek zamanın rivayeti','Будущее с чужих слов.','Yarın kar yağacakmış.','Говорят, завтра будет снег.','говорят, будет'],
 yor_sa:['Şimdiki zamanın şartı','Если это происходит сейчас.','Uyuyorsan sonra ararım.','Если ты спишь, позвоню позже.','если идёт сейчас'],
 ar_sa:['Geniş zamanın şartı','Обычное если: условие на будущее или вообще.','Yarın gelirsen haber ver.','Если завтра придёшь, дай знать.','если будет'],
 di_sa:['Görülen geçmiş zamanın şartı','Если это уже случилось.','Bitirdiysen çıkalım.','Если ты закончил, пойдём.','если было'],
 mis_sa:['Öğrenilen geçmiş zamanın şartı','Если это, возможно, уже случилось.','Uyumuşsa uyandırma.','Если он уже уснул, не буди.','если уже было'],
 acak_sa:['Gelecek zamanın şartı','Если собираешься это сделать.','Gideceksen hemen çık.','Если собираешься идти, выходи сразу.','если собирается']};
const SETS={rivayet:['yor_mis','ar_mis','acak_mis','mis_mis'],sart:['ar_sa','yor_sa','di_sa','mis_sa','acak_sa']},m=q.get('mini'),group=SETS[m];
let key=group?group[0]:INFO[m]?m:INFO[q.get('t')]?q.get('t'):'yor', mini=!!m, only=group?null:INFO[m]?m:null;
let v=VERBS.find(x=>x.inf===q.get('v'))||VERBS[0], p=0, mode=0;
if(mini)document.documentElement.classList.add('mini');
const split=k=>[k.split('_')[0],k.split('_')[1]||''];
const esc=s=>s;
/* глаголы */
const sel=$('#verb');sel.innerHTML=VERBS.map(x=>`<option value="${x.inf}">${x.inf}: ${x.ru}</option>`).join('');sel.value=v.inf;
sel.onchange=()=>{v=VERBS.find(x=>x.inf===sel.value);drawMap();draw();};
$('#rnd').onclick=()=>{let n;do n=VERBS[Math.random()*VERBS.length|0];while(n===v);v=n;sel.value=v.inf;drawMap();draw();};
/* карта */
const RL=[['Время','пять линий'],['+ dı','сдвиг в прошлое'],['+ mış','чужие слова'],['+ sa','если']],BD={mis:'mış',di:'dı',yor:'yor',ar:'ar',acak:'acak'};
function drawMap(){ if(mini)return; const el=$('#map'),W=el.clientWidth,sm=W<590;
 const G=sm?0:Math.max(108,W*.15),pad=sm?12:16,CW=(W-G)/5,X=i=>G+pad+i*CW,ry=sm?44:62,Y0=sm?150:190,RH=sm?96:(CW<150?128:116),Y=r=>Y0+r*RH+(r&&sm?18:0),H=Y(3)+(sm?66:92),w=sm?9:12;
 el.style.height=H+'px';const cx=X(2);let s=`<svg class="net" viewBox="0 0 ${W} ${H}"><path d="M${cx-pad-4},0 C${cx-pad-14},${H*.2} ${cx-pad+8},${H*.35} ${cx-pad-6},${H*.55} S${cx-pad+6},${H*.85} ${cx-pad-4},${H} L${cx+CW-pad-6},${H} C${cx+CW-pad+6},${H*.8} ${cx+CW-pad-16},${H*.6} ${cx+CW-pad-4},${H*.4} S${cx+CW-pad-14},${H*.15} ${cx+CW-pad-6},0 Z" fill="#D9EEF4"/>`;
 [1,2,3].forEach(r=>s+=`<line x1="${sm?4:G-14}" x2="${X(4)}" y1="${Y(r)}" y2="${Y(r)}" stroke="#17223B" stroke-width="3"/>`);
 BASES.forEach((b,i)=>{const x=X(i),d=Math.sign(x-cx),y=ry+((i===0||i===4)?-w/2-.5:w/2+.5),R=20;s+=`<path d="${d?`M${cx},${y} H${x-d*R} Q${x},${y} ${x},${y+R} V${H-14}`:`M${cx},${ry} V${H-14}`}" fill="none" stroke="${COL[b]}" stroke-width="${w}"/><path d="M${x-w},${H-15} h${2*w} l${-w},13 z" fill="${COL[b]}"/>`;});
 let h=s+'</svg>';const rw=sm?64:92,rh=sm?44:56;
 h+=`<div class="root" lang="tr" style="left:${cx}px;top:${ry-rh/2}px;min-width:${rw}px;padding-inline:10px;height:${rh}px">${v.s}</div>`;
 if(!sm)h+=`<div class="zn" style="left:${X(0)}px;top:${ry-40}px">Прошлое</div><div class="zn" style="right:0;top:${ry-40}px">Будущее</div>`;
 BASES.forEach((b,i)=>h+=`<div class="bd" lang="tr" style="left:${X(i)+(sm?9:16)}px;top:${ry+(sm?34:46)}px;background:${COL[b]}">${BD[b]}</div>`);
 RL.forEach((r,i)=>h+=`<div class="rl r${i}" style="left:0;top:${sm?Y(i)-42:Y(i)-18}px;${sm?(i?'':'display:none'):`width:${G-18}px`}"><strong>${r[0]}</strong>${sm?'':`<span>${r[1]}</span>`}</div>`);
 LAYERS.forEach((l,r)=>BASES.forEach((b,i)=>{const k=b+(l?'_'+l:''),x=X(i)+(sm?(r?11:17):(r?18:22)),y=Y(r)+(r?(sm?8:9):(sm?-10:-15)),g=build(v,b,l,2,0,0);
  if(!g){h+=`<div class="st none" style="left:${x}px;top:${y}px;width:${CW-24}px"><em>${sm?'':'станции нет'}</em></div>`;return;}
  const parts=g.map(z=>z[0]==='root'?(sm?'':`<i>${z[1]}</i>`):z[0]==='tense'?`<span style="color:${COL[b]}">${z[1]}</span>`:z[1]).join('');
  const rad=sm?13:16,cr=(k==='di_di'||k==='mis_mis');
  h+=`<button type="button" class="st t${r} ${cr?'rare':''}" data-k="${k}" aria-pressed="${k===key}" aria-label="${INFO[k][0]}: ${word(g)}" style="--c:${COL[b]};--dx:${X(i)-x-rad+(sm?0:0)}px;--dy:${Y(r)-y-rad}px;left:${x}px;top:${y}px;width:${CW-(sm?14:22)}px"><b lang="tr">${parts}</b><em>${INFO[k][4]}</em></button>`;}));
 el.innerHTML=h;
 const bs=[...el.querySelectorAll('.st b')],lim=CW-(sm?19:35);el.style.removeProperty('--fs');const f0=parseFloat(getComputedStyle(bs[0]).fontSize),mx=Math.max(...bs.map(b=>{const z=document.createRange();z.selectNodeContents(b);return z.getBoundingClientRect().width;}));if(mx>lim)el.style.setProperty('--fs',Math.max(11,Math.floor(f0*lim/mx*10)/10)+'px');
}
$('#map').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;key=b.dataset.k;const [t,l]=split(key);if(mode===2&&!exists(t,l,true))mode=0;
 document.querySelectorAll('.st[data-k]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw();
 const r=$('#panel').getBoundingClientRect();if(r.top>innerHeight*.72)$('#panel').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});};
addEventListener('resize',()=>{clearTimeout(drawMap.t);drawMap.t=setTimeout(drawMap,120)});
/* панель */
const ROLE={root:'основа',neg:'отрицание',tense:'время',lay:'второй суффикс',per:'лицо',q:'вопрос'};
$('#mode').innerHTML=['Утверждение','Отрицание','Вопрос'].map((m,i)=>`<button type="button" data-i="${i}">${m}</button>`).join('');
$('#pers').innerHTML=P.map((x,i)=>`<button type="button" data-i="${i}"><span lang="tr">${x}</span><small>${RP[i]}</small></button>`).join('');
$('#mode').onclick=e=>{const b=e.target.closest('button');if(b){mode=+b.dataset.i;draw(1);}};
$('#pers').onclick=e=>{const b=e.target.closest('button');if(b){p=+b.dataset.i;draw(1);}};
const hl=(g)=>g.map(z=>z[0]==='root'||z[0]==='sp'?z[1]:`<b>${z[1]}</b>`).join('');
function draw(same){const [t,l]=split(key),neg=mode===1,qu=mode===2,g=build(v,t,l,p,neg,qu);if(!g){mode=0;return draw();}
 document.documentElement.style.setProperty('--c',COL[t]);
 $('#tname').textContent=INFO[key][0];$('#tname').lang='tr';$('#tru').textContent=INFO[key][1];
 let i=0;$('#train').innerHTML=g.filter(z=>z[0]!=='sp').map(z=>`<span class="wag ${z[0]==='root'?'root2':z[0]}" style="--i:${i++}" lang="tr">${z[1]}<small lang="ru">${neg&&t==='ar'&&z[0]==='neg'?'не + время':ROLE[z[0]]}</small></span>`).join('');
 $('#word').textContent=word(g)+(qu?'?':'');$('#trans').textContent=tr(v,t,l,p,neg,qu);
 document.querySelectorAll('#mode button').forEach((b,j)=>{b.setAttribute('aria-pressed',j===mode);b.disabled=j===2&&!exists(t,l,true);});
 document.querySelectorAll('#pers button').forEach((b,j)=>b.setAttribute('aria-pressed',j===p));
 if(!same||!$('#line').firstChild)$('#line').innerHTML=timeline(key);
 $('#cap').innerHTML=`<b lang="tr">${INFO[key][2]}</b> ${INFO[key][3]}`;
 const Q=exists(t,l,true);
 $('#table').innerHTML=`<table><tr><th></th><th>Да</th><th>Нет</th>${Q?'<th>Вопрос</th>':''}</tr>`+P.map((x,j)=>`<tr><td lang="tr">${x}</td>${[[0,0],[1,0],[0,1]].slice(0,Q?3:2).map(([n,u])=>`<td lang="tr">${hl(build(v,t,l,j,n,u))}${u?'?':''}</td>`).join('')}</tr>`).join('')+'</table>';
}
/* звук */
let voice=null;const sy=window.speechSynthesis;
function vs(){voice=sy&&sy.getVoices().find(x=>/^tr/i.test(x.lang));$('#say').hidden=!voice;}
if(sy){vs();sy.addEventListener&&sy.addEventListener('voiceschanged',vs);}
$('#say').onclick=()=>{sy.cancel();const u=new SpeechSynthesisUtterance($('#word').textContent);u.lang='tr-TR';u.voice=voice;u.rate=.85;sy.speak(u);};
/* тренажёр */
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;},pick=a=>a[Math.random()*a.length|0];
const KEYS=Object.keys(INFO).filter(k=>!['di_di','mis_mis'].includes(k));
function gen(k){const vv=pick(VERBS),pp=Math.random()*6|0,[t,l]=split(k),n=Math.random()<.3?1:0,g=build(vv,t,l,pp,n,0),ru=tr(vv,t,l,pp,n,0);
 if(Math.random()<.5){return {type:'build',ctx:`${ru}. Глагол ${vv.inf}.`,parts:g.map(z=>z[1]),why:`${word(g)}: ${ru.toLowerCase()}.`};}
 const near=sh(KEYS.filter(x=>x!==k&&(split(x)[0]===t||split(x)[1]===l))).slice(0,3).map(x=>{const[a,b]=split(x);return word(build(vv,a,b,pp,n,0));});
 return {type:'pick',ctx:`Как сказать? Глагол ${vv.inf}.`,ph:ru+'.',ok:word(g),opts:sh([word(g),...near]),why:`${INFO[k][0]}: ${INFO[k][1]}`};}
function round(){let own=only?QS.filter(x=>x[0]===only):QS;const grp=group&&group.filter(k=>k!=='mis_mis');
 if(grp)own=QS.filter(x=>grp.includes(x[0]));
 const cur=sh(own).slice(0,only||grp?5:7).map(x=>({type:'pick',ctx:x[1],ph:x[2],ok:x[3],opts:sh([x[3],...x[4]]),why:x[5]}));
 const ks=grp?grp:only?[only]:KEYS;const n=(only||grp?8:10)-cur.length;const add=Array.from({length:n},()=>gen(pick(ks)));return sh([...cur,...add]);}
let R,ix,res;const Z=$('#quiz');
function start(){R=round();ix=0;res=[];show();}
const head=()=>`<h2>Тренажёр</h2><div class="prog" aria-hidden="true">${R.map((_,i)=>`<i class="${i<res.length?(res[i]?'g':'b'):i===ix?'n':''}"></i>`).join('')}</div>`;
function show(){const c=R[ix];if(!c){const ok=res.filter(Boolean).length;Z.innerHTML=head()+`<p class="ph">${ok} из ${R.length}</p><p class="ctx">${ok===R.length?'Все станции твои.':ok>=R.length*.7?'Хорошо. Ещё круг, и формы сядут.':'Вернись к карте, посмотри на линию времени и попробуй снова.'}</p><button type="button" class="go">Ещё раз</button>`;Z.querySelector('.go').onclick=start;return;}
 if(c.type==='pick'){Z.innerHTML=head()+`<p class="ctx">${c.ctx}</p><p class="ph">${c.ph.replace('___','<u>&nbsp;</u>')}</p><div class="opts" lang="tr">${c.opts.map(o=>`<button type="button">${o}</button>`).join('')}</div><p class="why" aria-live="polite"></p>`;
  Z.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const ok=b.textContent===c.ok;Z.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(x.textContent===c.ok)x.className='ok';});if(!ok)b.className='no';const u=Z.querySelector('.ph u');if(u){u.className='f';u.textContent=c.ok;}done(ok,c);});}
 else{Z.innerHTML=head()+`<p class="ctx">Собери форму из вагонов. ${c.ctx}</p><div class="slot" lang="tr"></div><div class="chips" lang="tr">${sh(c.parts.map((x,i)=>[x,i])).map(([x])=>`<button type="button">${x}</button>`).join('')}</div><p class="why" aria-live="polite"></p>`;
  const got=[],sl=Z.querySelector('.slot');Z.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{got.push(b.textContent);b.disabled=true;sl.insertAdjacentHTML('beforeend',`<span>${b.textContent}</span>`);if(got.length===c.parts.length)done(got.join('')===c.parts.join(''),c);});}
}
function done(ok,c){res.push(ok);ix++;Z.querySelectorAll('.prog i')[ix-1].className=ok?'g':'b';Z.querySelector('.why').textContent=(ok?'Верно. ':'Почти. ')+c.why;const b=document.createElement('button');b.type='button';b.className='go';b.textContent=ix<R.length?'Дальше':'Итог';b.onclick=show;Z.append(b);b.focus({preventScroll:true});}
if(mini){const a=document.createElement('a');a.className='allmap';a.href='./';a.target='_blank';a.rel='noopener';a.textContent='Открыть всю карту времён';$('#panel').append(a);}
if(group){const d=document.createElement('div');d.className='seg grp';d.setAttribute('role','group');d.setAttribute('aria-label','Форма');d.innerHTML=group.map(k=>`<button type="button" lang="tr" data-k="${k}"></button>`).join('');$('#panel').before(d);const lab=()=>d.querySelectorAll('button').forEach(b=>{b.textContent=word(build(v,...split(b.dataset.k),2,0,0));b.setAttribute('aria-pressed',b.dataset.k===key);});d.onclick=e=>{const b=e.target.closest('button');if(!b)return;key=b.dataset.k;const[t,l]=split(key);if(mode===2&&!exists(t,l,true))mode=0;draw();lab();};sel.addEventListener('change',lab);$('#rnd').addEventListener('click',lab);lab();}
if(window.top===window.self)$('#more').hidden=false;
drawMap();draw();start();document.fonts&&document.fonts.ready.then(drawMap);
})();
