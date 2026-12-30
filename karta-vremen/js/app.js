(()=>{
const D=window.T,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],{VERBS,P,RP,build,word,tr,exists}=TR,mot=!matchMedia('(prefers-reduced-motion:reduce)').matches&&window.gsap;
if(window.gsap&&window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
const rnd=n=>Math.random()*n|0,sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;},pick=a=>a[rnd(a.length)];
/* звук */
let voice=null;const sy=window.speechSynthesis;const vs=()=>{voice=sy&&sy.getVoices().find(v=>/^tr/i.test(v.lang));$$('[data-sp]').forEach(b=>b.hidden=!voice);};if(sy){vs();sy.addEventListener&&sy.addEventListener('voiceschanged',vs);}
const say=t=>{if(!voice)return;sy.cancel();const u=new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g,''));u.lang='tr-TR';u.voice=voice;u.rate=.88;sy.speak(u);};
const ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
const spb=t=>`<button type="button" class="sp" data-sp="${t.replace(/<[^>]+>/g,'').replace(/"/g,'&quot;')}" aria-label="Послушать" ${voice?'':'hidden'}>${ic}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-sp]');if(b){e.stopPropagation();say(b.dataset.sp);}});
/* сцена */
const st=STAGE.mount($('.stage'),D.c);let opt=null;st.play(D.key);
$('#again').onclick=()=>st.play(D.key,opt);
$$('[data-opt]').forEach(b=>b.onclick=()=>{opt=b.dataset.opt;$$('[data-opt]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#ph').innerHTML=b.dataset.ph;$('#pr').textContent=b.dataset.pr;const s=$('.say [data-sp]');s.dataset.sp=$('#ph').textContent;st.play(D.key,opt);});
if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{st.tl&&(e.isIntersecting?st.tl.resume():st.tl.pause());}).observe($('.stage'));
const seen=(el,f)=>{if(!el)return;if(!('IntersectionObserver'in window))return f();const o=new IntersectionObserver(x=>{if(x[0].isIntersecting){o.disconnect();f();}},{threshold:.25});o.observe(el);};
/* применение */
const U=$('.uses');if(U){const bs=$$('.ul button',U),dg=$('.up .dgw',U),ex=$('.up .ex',U),rx=$('.up .rx',U);const set=(i,anim=true)=>{const u=D.uses[i];bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));ex.innerHTML=u[1]+spb(u[1]);rx.innerHTML=u[2];if(anim){DIAG.show(dg,D.d[i],D.c);if(mot)gsap.fromTo([ex,rx],{y:14,opacity:.2},{y:0,opacity:1,duration:.4,stagger:.08,ease:'power2.out'});}else dg.innerHTML=DIAG.svg(D.d[i],D.c);};
 bs.forEach((b,i)=>b.onclick=()=>set(i));set(0,false);seen(U,()=>set(0));}
$$('[data-dg]').forEach(e=>{e.innerHTML=DIAG.svg(e.dataset.dg,D.c);seen(e,()=>DIAG.show(e,e.dataset.dg,D.c));});
/* сборка формы */
const ROLE={root:'основа',neg:'отрицание',tense:'время',lay:'второй суффикс',per:'лицо',q:'вопрос',cut:'отрезаем'};
const tile=(z,c)=>`<span class="tl ${c||z[0]}" lang="tr">${z[1]}<small lang="ru">${ROLE[c||z[0]]}</small></span>`;
const F=$('.forge');if(F){const ty=$('.ty',F),fr=$('.fr',F),fs=$('.fs',F);let v=VERBS.find(x=>x.inf===D.verb)||VERBS[0],step=0,tm;
 const [t,l]=(D.eng||'').split('_');const steps=()=>{if(!D.eng){const g=[['root','gel'],['tense','mekte'],['lay','dir']];return [['Глагол из словаря',[['root','gel'],['cut','mek']],'gelmek','приходить'],['Основа',[g[0]],'gel','к ней крепится всё остальное'],['Официальное настоящее',g.slice(0,2),'gelmekte','он прибывает'],['Тон новостей',g,'gelmektedir','он прибывает, говорит диктор']];}
  const g=build(v,t,l||'',0,0,0),r=[['Глагол из словаря',[['root',v.s],['cut',v.inf.slice(v.s.length)]],v.inf,v.ru],['Основа',[['root',v.s]],v.s,'к ней крепится всё остальное']];const b=build(v,t,'',2,0,0);r.push(['Время',b,word(b),tr(v,t,'',2,0,0)]);if(l){const c=build(v,t,l,2,0,0);r.push(['Второй суффикс',c,word(c),tr(v,t,l,2,0,0)]);}r.push(['Лицо: я',g,word(g),tr(v,t,l||'',0,0,0)]);return r;};
 let S=steps();const go=(i,auto)=>{step=i;const [,g,w,r]=S[i],prev=ty.children.length;ty.innerHTML=g.map(z=>tile(z)).join('');fr.innerHTML=`<strong lang="tr">${w}</strong>${spb(w)}<span>${r}</span>`;$$('button[data-i]',fs).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));
  if(mot){const last=ty.lastElementChild;if(i===1)gsap.from(ty.children[0],{x:-10,duration:.3});else gsap.from(last,{x:120,y:i?0:0,rotation:i?7:0,opacity:0,duration:.55,ease:'back.out(1.5)'});gsap.from($('strong',fr),{y:12,opacity:0,duration:.35,delay:.2});if(i===0)gsap.to($('.cut',ty),{y:70,rotation:18,opacity:0,duration:.6,ease:'power2.in',delay:1});}
  clearTimeout(tm);if(auto&&i<S.length-1)tm=setTimeout(()=>go(i+1,1),1900);};
 const mk=()=>{fs.innerHTML=S.map((s,i)=>`<button type="button" data-i="${i}">${s[0]}</button>`).join('')+(D.eng?'<button type="button" data-n>Другой глагол</button>':'');};mk();go(S.length-1);
 fs.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('n'in b.dataset){let n;do n=pick(VERBS);while(n===v);v=n;S=steps();go(0,1);}else go(+b.dataset.i);};seen(F,()=>go(0,1));}
/* гармония: нажми гласную, строка таблицы загорится */
const VW=$('.vw');if(VW){const rows=$$('tr',VW.nextElementSibling).slice(1);$$('button',VW).forEach(b=>b.onclick=()=>{$$('button',VW).forEach(x=>x.setAttribute('aria-pressed',x===b));rows.forEach(r=>{const on=r.cells[0].textContent.split(',').map(x=>x.trim()).includes(b.textContent);r.classList.toggle('hit',on);if(on&&mot)gsap.fromTo(r.querySelectorAll('td'),{x:10},{x:0,duration:.4,ease:'back.out(2.5)',stagger:.04});});});}
/* спряжение */
const C=$('.conj');if(C){let v=VERBS.find(x=>x.inf===D.verb)||VERBS[0],p=0,mode=0,key=D.keys[0];const sel=$('select',C),six=$('.six',C),ty=$('.ty',C),fr=$('.fr',C),ms=$$('[data-m]',C),ks=$$('[data-k]',C);
 sel.innerHTML=VERBS.map(x=>`<option value="${x.inf}">${x.inf}: ${x.ru}</option>`).join('');sel.value=v.inf;
 const hl=g=>g.map(z=>z[0]==='root'||z[0]==='sp'?z[1]:`<b>${z[1]}</b>`).join('');
 const top=a=>{const [t,l]=key.split('_'),g=build(v,t,l||'',p,mode===1,mode===2),q=mode===2?'?':'';ty.innerHTML=g.filter(z=>z[0]!=='sp').map(z=>tile(z)).join('');fr.innerHTML=`<strong lang="tr">${word(g)+q}</strong>${spb(word(g)+q)}<span>${tr(v,t,l||'',p,mode===1,mode===2)}</span>`;$$('button',six).forEach((b,i)=>b.setAttribute('aria-pressed',i===p));if(a&&mot)gsap.from(ty.children,{y:26,opacity:0,duration:.35,stagger:.06,ease:'back.out(1.7)'});};
 const all=a=>{const [t,l]=key.split('_'),qk=exists(t,l||'',true);if(mode===2&&!qk)mode=0;ms.forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.m===mode);b.hidden=+b.dataset.m===2&&!qk;});ks.forEach(b=>{b.setAttribute('aria-pressed',b.dataset.k===key);const [x,y]=b.dataset.k.split('_');b.textContent=word(build(v,x,y||'',2,0,0));});six.innerHTML=P.map((x,i)=>`<button type="button" data-p="${i}"><small>${RP[i]}, ${x}</small><span lang="tr">${hl(build(v,t,l||'',i,mode===1,mode===2))}${mode===2?'?':''}</span></button>`).join('');top(a);if(a&&mot)gsap.from($$('span',six),{y:14,opacity:0,duration:.3,stagger:.04,ease:'power2.out'});};
 sel.onchange=()=>{v=VERBS.find(x=>x.inf===sel.value);all(1);};ms.forEach(b=>b.onclick=()=>{mode=+b.dataset.m;all(1);});ks.forEach(b=>b.onclick=()=>{key=b.dataset.k;all(1);});six.onclick=e=>{const b=e.target.closest('[data-p]');if(b){p=+b.dataset.p;top(1);}};all();}
/* ошибки */
$$('.er button').forEach(b=>b.onclick=()=>{const o=b.classList.toggle('open');b.setAttribute('aria-expanded',o);if(o&&mot)gsap.fromTo($('.y',b),{y:22,opacity:0,rotation:-3},{y:0,opacity:1,rotation:0,duration:.45,ease:'back.out(2)'});});
/* диалог */
const G=$('.ch');if(G&&$('#dplay')){$('#dplay').onclick=()=>{const it=$$('div',G);if(!mot)return;gsap.killTweensOf(it);const t=gsap.timeline();gsap.set(it,{autoAlpha:0});it.forEach((d,i)=>{t.fromTo(d,{autoAlpha:0,y:24,scale:.94,transformOrigin:d.classList.contains('r')?'100% 100%':'0% 100%'},{autoAlpha:1,y:0,scale:1,duration:.45,ease:'back.out(1.6)',onStart:()=>say($('p',d).textContent)},i?'+=1.5':0);});};}
/* упражнения */
const norm=s=>s.toLocaleLowerCase('tr').replace(/[.!?,"’']/g,'').replace(/\s+/g,' ').trim();let foc=null;$$('.qi input').forEach(i=>i.addEventListener('focus',()=>foc=i));
$$('.kb button').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const i=foc||$('.qi input');const a=i.selectionStart??i.value.length;i.setRangeText(b.textContent,a,i.selectionEnd??a,'end');i.focus();};});
$$('.qi form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const q=f.closest('.qi'),i=$('input',f),raw=q.dataset.a,alts=raw.replace(/[()]/g,'').split(/\s+или\s+/).map(norm),ok=alts.includes(norm(i.value));if(!i.value.trim()){i.focus();return;}q.classList.toggle('ok',ok);q.classList.toggle('no',!ok);$('.rs',q).innerHTML=ok?`Верно. <b>${raw}</b>`:`Пока нет. Попробуй ещё или <button type="button" class="bt" data-show>открой ответ</button>`;if(mot)gsap.fromTo(q,{x:ok?0:-8,scale:ok?.985:1},{x:0,scale:1,duration:.45,ease:ok?'back.out(3)':'elastic.out(1,.35)'});});
document.addEventListener('click',e=>{const b=e.target.closest('[data-show]');if(!b)return;const q=b.closest('.qi');$('.rs',q).innerHTML=`<b>${q.dataset.a}</b>`;q.classList.remove('no');});
/* тренажёр */
const Z=$('.quiz');if(Z){const KEYS=['yor','ar','di','mis','acak','yor_di','ar_di','mis_di','acak_di','yor_mis','ar_mis','acak_mis','yor_sa','ar_sa','di_sa','mis_sa','acak_sa'],sp=k=>[k.split('_')[0],k.split('_')[1]||''];
 const gen=k=>{const v=pick(VERBS),p=rnd(6),n=Math.random()<.3?1:0,[t,l]=sp(k),g=build(v,t,l,p,n,0),ru=tr(v,t,l,p,n,0);if(Math.random()<.5)return{b:1,ctx:`Собери: "${ru}". Глагол ${v.inf}.`,parts:g.map(z=>z[1]),why:`${word(g)}: ${ru.toLowerCase()}.`};const near=sh(KEYS.filter(x=>x!==k&&(sp(x)[0]===t||sp(x)[1]===l))).slice(0,3).map(x=>word(build(v,...sp(x),p,n,0)));return{ctx:`Как сказать? Глагол ${v.inf}.`,ph:ru+'.',ok:word(g),op:sh([word(g),...near]),why:`${D.tr}: ${D.ru.toLowerCase()}.`};};
 const mine=QS.filter(x=>D.qk.includes(x[0]));let R,ix,res;const start=()=>{const c=sh(mine).slice(0,5).map(x=>({ctx:x[1],ph:x[2],ok:x[3],op:sh([x[3],...x[4]]),why:x[5]}));const ge=D.keys&&D.keys.filter(k=>k!=='mis_mis');R=sh([...c,...(ge&&ge.length?Array.from({length:8-c.length},()=>gen(pick(ge))):[])]);ix=0;res=[];show();};
 const hd=()=>`<div class="pg" aria-hidden="true">${R.map((_,i)=>`<i class="${i<res.length?(res[i]?'g':'b'):i===ix?'n':''}"></i>`).join('')}</div>`;
 const done=(ok,c)=>{res.push(ok);ix++;$$('.pg i',Z)[ix-1].className=ok?'g':'b';$('.why',Z).textContent=(ok?'Верно. ':'Почти. ')+c.why;const b=document.createElement('button');b.type='button';b.className='go';b.textContent=ix<R.length?'Дальше':'Посмотреть итог';b.onclick=()=>show(1);Z.append(b);};
 const show=a=>{const c=R[ix];if(!c){const n=res.filter(Boolean).length;Z.innerHTML=hd()+`<p class="ph">${n} из ${R.length}</p><p class="ctx">${n===R.length?'Это время твоё.':n>=R.length*.7?'Хорошо. Ещё круг, и форма сядет.':'Посмотри формулу выше и попробуй ещё раз.'}</p><button type="button" class="go">Ещё раз</button>`;$('.go',Z).onclick=start;return;}
  if(!c.b){Z.innerHTML=hd()+`<p class="ctx">${c.ctx}</p><p class="ph">${c.ph.replace('___','<u>&nbsp;</u>')}</p><div class="op" lang="tr">${c.op.map(o=>`<button type="button">${o}</button>`).join('')}</div><p class="why" aria-live="polite"></p>`;$$('.op button',Z).forEach(b=>b.onclick=()=>{const ok=b.textContent===c.ok;$$('.op button',Z).forEach(x=>{x.disabled=true;if(x.textContent===c.ok)x.className='g';});if(!ok)b.className='b';const u=$('.ph u',Z);if(u){u.className='f';u.textContent=c.ok;}done(ok,c);});}
  else{Z.innerHTML=hd()+`<p class="ctx">${c.ctx}</p><div class="sl" lang="tr"></div><div class="cp" lang="tr">${sh(c.parts).map(x=>`<button type="button">${x}</button>`).join('')}</div><p class="why" aria-live="polite"></p>`;const got=[],sl=$('.sl',Z);$$('.cp button',Z).forEach(b=>b.onclick=()=>{got.push(b.textContent);b.disabled=true;sl.insertAdjacentHTML('beforeend',`<span>${b.textContent}</span>`);if(mot)gsap.from(sl.lastElementChild,{y:40,opacity:0,duration:.35,ease:'back.out(2)'});if(got.length===c.parts.length)done(got.join('')===c.parts.join(''),c);});}
  if(a&&mot)gsap.from(Z.querySelectorAll('.ph,.op button,.cp button'),{y:14,opacity:0,duration:.3,stagger:.04});};start();}
/* появление графики при прокрутке */
if(mot&&window.ScrollTrigger){$$('.cells,.wd,.du').forEach(b=>gsap.from(b.children,{y:26,scale:.97,duration:.5,stagger:.05,ease:'back.out(1.6)',scrollTrigger:{trigger:b,start:'top 88%',once:true}}));}
if(window.top===window.self)$$('[data-top]').forEach(e=>e.hidden=false);
})();
