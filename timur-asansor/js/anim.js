/* анимация на GSAP. Без неё страница остаётся полной: всё видно и работает */
(()=>{
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);if(window.SplitText)gsap.registerPlugin(SplitText);
ScrollTrigger.config({ignoreMobileResize:true});
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)],V=window.V;
const once=(t,start='top 84%')=>({trigger:t,start,once:true});

gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
/* поездка: створки, счётчик на табло, лёгкая тряска, звонок */
const num=k=>k==='dam'?11:+k;
V.ride=(o,k,mid,end)=>{const l=q('.dl',o.box),r=q('.dr',o.box),img=o.img,led=o.led,from=num(o.cur),to=num(k),steps=Math.abs(to-from)||1,st={v:0},up=to>=from;if(o.tl)o.tl.kill();
 const t=o.tl=gsap.timeline();if(o.open)t.to(l,{x:0,xPercent:0,duration:.42,ease:'power2.in'},0).to(r,{x:0,xPercent:0,duration:.42,ease:'power2.in'},0).fromTo(o.box,{x:-3},{x:0,duration:.4,ease:'elastic.out(1.500,.3)'},.42);
 t.add(mid,'>').add('go').to(st,{v:steps,duration:.45+steps*.13,ease:'power1.inOut',onUpdate:()=>{const n=Math.round(from+(to-from)*st.v/steps);led.textContent=(up?'▲ ':'▼ ')+(n===0?'Z':n===11?'▲':n)}},'go')
  .fromTo(o.box,{y:0},{keyframes:{y:[0,up?3:-3,-1,1,0]},duration:.5+steps*.12,ease:'none'},'go')
  .add(()=>{led.textContent=o.txt(k);end();o.open=true}).fromTo(led,{scale:1.16},{scale:1,duration:.5,ease:'elastic.out(1.200,.4)'},'<')
  .to(l,{x:0,xPercent:-101,duration:.85,ease:'power3.inOut'},'<.12').to(r,{x:0,xPercent:101,duration:.85,ease:'power3.inOut'},'<').fromTo(img,{scale:1.140},{scale:1,duration:1.150,ease:'power2.out'},'<')};
V.pop=b=>gsap.fromTo(b,{scale:.2,rotation:-6,transformOrigin:'55% 110%'},{scale:1,rotation:0,duration:.6,delay:.12,ease:'back.out(2)'});

/* открытие страницы: створки съезжаются и собирают заголовок */
{const l=q('#hl .dl'),r=q('#hl .dr'),t=gsap.timeline();gsap.set(q('#hbub'),{xPercent:-50,x:0});
 t.fromTo(l,{xPercent:-101},{xPercent:0,duration:1.150,ease:'power3.inOut'},.35).fromTo(r,{xPercent:101},{xPercent:0,duration:1.150,ease:'power3.inOut'},.35)
  .fromTo('#hl',{x:0},{keyframes:{x:[0,-4,3,-1,0]},duration:.4,ease:'none'},1.470)
  .fromTo('#hled',{autoAlpha:.25},{keyframes:{autoAlpha:[.25,1,.3,1,.6,1]},duration:.7,ease:'none'},1.450)
  .from('.ask',{y:220,duration:.8,ease:'back.out(1.200)'},1.250).fromTo('#hopts button',{scale:0},{scale:1,duration:.5,stagger:.09,ease:'back.out(2)'},1.750);
 const wob=gsap.timeline({repeat:-1,repeatDelay:4,delay:5}).to('#hopts button:not(.dud):not(.good)',{y:-5,duration:.16,stagger:.08,ease:'power2.out'}).to('#hopts button:not(.dud):not(.good)',{y:0,duration:.4,stagger:.08,ease:'bounce.out'},.16);q('#hopts').addEventListener('click',()=>{wob.kill();gsap.set('#hopts button',{y:0})},{once:true})}

/* заголовки: выезжают из-за порога, как кабина */
if(window.SplitText)qa('main h2,.end h2').forEach(h=>{if(h.closest('.gt'))return;const s=new SplitText(h,{type:'lines',mask:'lines',linesClass:'ln',autoSplit:true,onSplit:x=>gsap.from(x.lines,{yPercent:112,duration:.95,ease:'power4.out',stagger:.11,scrollTrigger:once(h,'top 90%')})})});
qa('main .pl').forEach(p=>{if(p.closest('.gt'))return;const b=q('b',p),n=+b.textContent,o={v:Math.max(0,n-1)};gsap.from(p,{x:-46,autoAlpha:0,duration:.6,ease:'back.out(1.600)',scrollTrigger:once(p,'top 94%')});ScrollTrigger.create({...once(p,'top 90%'),onEnter:()=>{b.textContent=n-1||'Z';gsap.delayedCall(.55,()=>{b.textContent=n;gsap.fromTo(b,{scale:1.350},{scale:1,duration:.5,ease:'elastic.out(1.200,.4)'})})}})});

/* PDF веером */
{const p=qa('.pages img');gsap.timeline({scrollTrigger:{trigger:'.pages',start:'top 96%',end:'top 40%',scrub:.5}}).fromTo(p[0],{xPercent:0,rotation:0},{xPercent:-52,rotation:-9,ease:'none'},0).fromTo(p[2],{xPercent:0,rotation:0},{xPercent:52,rotation:9,ease:'none'},0).fromTo(p[1],{y:60},{y:0,ease:'none'},0)}

/* десять кнопок */
V.word=w=>{const i=q('i',w),u=q('u',w);gsap.fromTo(u,{x:56,rotation:14,autoAlpha:0},{x:0,rotation:0,autoAlpha:1,duration:.55,ease:'back.out(1.900)'});if(i)gsap.fromTo(i,{y:-46,autoAlpha:0},{y:0,autoAlpha:1,duration:.5,delay:.3,ease:'bounce.out'})};
gsap.fromTo('#keys .key',{scale:0,rotation:-40},{scale:1,rotation:0,duration:.55,stagger:{each:.05,from:'start'},ease:'back.out(1.900)',scrollTrigger:once('#keys')});

/* кабины едут вверх по шахтам */
qa('#shafts .sh').forEach((s,i)=>{const c=qa('.cab',s);gsap.from(c,{y:()=>s.clientHeight,duration:1.500,stagger:{each:.16,from:'start'},delay:i*.12,ease:'power3.out',scrollTrigger:once('#shafts','top 72%')});
 gsap.fromTo(c.map(x=>x.querySelectorAll('u')),{autoAlpha:0},{autoAlpha:1,duration:.3,stagger:.12,delay:1.250+i*.12,scrollTrigger:once('#shafts','top 72%')})});

/* двери прижали букву */
V.jam=b=>{const e=q('.eq',b),s=q('s',b);gsap.killTweensOf([e,s]);if(s.classList.contains('t')){s.textContent='t';gsap.timeline().set(s,{color:'#2A0A14',scale:1}).to(e,{scaleX:.86,duration:.28,ease:'power2.in'},.35).to(s,{scaleX:.3,scaleY:1.300,duration:.14},.5).add(()=>{s.textContent='d'}).to(s,{scaleX:1,scaleY:1,color:'#9C1B30',duration:.7,ease:'elastic.out(1.200,.35)'}).to(e,{scaleX:1,duration:.7,ease:'elastic.out(1.200,.4)'},'<')}
 else{s.hidden=false;gsap.set(s,{clearProps:'all'});const w=s.offsetWidth;gsap.timeline().to(e,{scaleX:.88,duration:.28,ease:'power2.in'},.45).to(s,{keyframes:{y:[0,-70,210]},x:34,rotation:210,duration:.85,ease:'power1.in'},.7).to(s,{marginRight:-w,duration:.3,ease:'power2.inOut'},.8).to(e,{scaleX:1,duration:.7,ease:'elastic.out(1.200,.4)'},.8).add(()=>{s.hidden=true;gsap.set(s,{clearProps:'all'})})}};
qa('#jm button').forEach((b,i)=>{ScrollTrigger.create({...once(b,'top 74%'),onEnter:()=>gsap.delayedCall(.25+i*.35,V.jam,[b])})});

/* дом: свет включается снизу вверх */
{const f=qa('#bld .fr').reverse();ScrollTrigger.create({...once('#bld','top 55%'),onEnter:()=>f.forEach((x,i)=>gsap.delayedCall(.25+i*.5,()=>{x.classList.add('on');gsap.from(q('img',x),{scale:1.180,duration:.8,ease:'power2.out'});gsap.from(x.querySelectorAll('span b'),{yPercent:60,autoAlpha:0,duration:.45,stagger:.08,ease:'back.out(2)'})}))})}

/* точка вытягивается в хвост */
V.dot=(a,m)=>{const e=q('em',a);gsap.to(e,{scaleX:.6,duration:.14,ease:'power2.in',transformOrigin:'100% 60%',onComplete:()=>{m();gsap.fromTo(q('em',a),{scaleX:.12,transformOrigin:'0 60%'},{scaleX:1,duration:.7,ease:'elastic.out(1,.55)'})}})};
gsap.from('#sg button',{y:44,autoAlpha:0,duration:.6,stagger:.09,ease:'power3.out',clearProps:'all',scrollTrigger:once('#sg')});

/* барабаны */
V.spin=(el,d,m)=>{gsap.killTweensOf(el);gsap.timeline().to(el,{yPercent:-130*d,duration:.13,ease:'power1.in'}).add(m).fromTo(el,{yPercent:130*d},{yPercent:0,duration:.5,ease:'back.out(1.700)'})};
ScrollTrigger.create({...once('.rl','top 72%'),onEnter:()=>gsap.delayedCall(.2,V.reel)});

/* чай */
V.glass=l=>gsap.from(q('img',l),{y:-120,rotation:26,autoAlpha:0,duration:.75,ease:'bounce.out'});

/* ошибки: двери хлопают */
V.slam=(b,m)=>{const l=q('.dl',b),r=q('.dr',b);gsap.timeline().fromTo(l,{x:0,xPercent:-101},{xPercent:0,duration:.3,ease:'power2.in'}).fromTo(r,{x:0,xPercent:101},{xPercent:0,duration:.3,ease:'power2.in'},0).add(()=>{m();V.ding()}).fromTo(b,{x:-5},{x:0,duration:.4,ease:'elastic.out(1.500,.3)'}).to(l,{xPercent:-101,duration:.65,ease:'power3.inOut'},'<.12').to(r,{xPercent:101,duration:.65,ease:'power3.inOut'},'<')};
gsap.from('#er button',{y:50,autoAlpha:0,duration:.6,stagger:.08,ease:'power3.out',clearProps:'transform,opacity,visibility',scrollTrigger:once('#er')});
V.ask=(...e)=>gsap.from(e,{x:46,autoAlpha:0,duration:.45,stagger:.07,ease:'power3.out',clearProps:'all'});

/* табло набирает строки */
qa('#brd li').forEach(l=>{const t=l.textContent,n={v:0},C='abcçdefgğhıijklmnoöprsştuüvyz';ScrollTrigger.create({...once(l,'top 90%'),onEnter:()=>gsap.to(n,{v:t.length,duration:.9,ease:'none',onUpdate:()=>{const k=Math.floor(n.v);l.textContent=t.slice(0,k)+[...t.slice(k,k+3)].map(c=>c===' '?c:C[Math.floor(Math.random()*C.length)]).join('')+'\u200b'},onComplete:()=>{l.textContent=t}})})});

/* двери открывают платформу */
{const g=q('.gate'),gt=q('#gt');g.classList.add('live');gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:gt,start:'top top',end:()=>'+='+Math.round(innerHeight*1.150),pin:true,scrub:.5,anticipatePin:1}}).to({},{duration:.18}).to('#gt .dl',{xPercent:-101,duration:1,ease:'power1.inOut'}).to('#gt .dr',{xPercent:101,duration:1,ease:'power1.inOut'},'<').fromTo('.lap',{scale:.88},{scale:1,duration:1,ease:'power1.out'},'<').to({},{duration:.12});
 gsap.from('#gt .gcap',{y:60,autoAlpha:0,duration:.8,ease:'power3.out',scrollTrigger:once(gt,'top 55%')})}

/* цифры загораются */
qa('#nb b').forEach((b,i)=>{const n=+b.dataset.n,o={v:0};b.textContent='0';ScrollTrigger.create({...once(b,'top 88%'),onEnter:()=>gsap.to(o,{v:n,duration:1.200,delay:(i%2)*.12,ease:'power3.out',onUpdate:()=>{b.textContent=Math.round(o.v)},onComplete:()=>{b.classList.add('lit');gsap.fromTo(b,{scale:.9},{scale:1,duration:.5,ease:'elastic.out(1.200,.4)'})}})})});

/* подъём A0-C1 */
{const w=q('.way'),li=qa('#wc li'),lv=qa('.rsh li'),car=q('#car');w.classList.add('live');let cur=-1;const set=i=>{if(i===cur)return;const up=i>cur;cur=i;li.forEach((x,k)=>x.classList.toggle('on',k===i));lv.forEach((x,k)=>x.classList.toggle('on',k===i));gsap.fromTo([...li[i].children],{y:up?46:-46,autoAlpha:0},{y:0,autoAlpha:1,duration:.45,stagger:.05,ease:'power3.out',overwrite:true})};set(0);
 const yOf=i=>{const a=lv[0],b=lv[i];return b.offsetTop-a.offsetTop};
 const t=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:'#wy',start:'top top',end:()=>'+='+Math.round(innerHeight*2.400),pin:true,scrub:.5,invalidateOnRefresh:true,anticipatePin:1,onUpdate:s=>set(Math.min(5,Math.max(0,Math.round(s.progress*5.300-.15))))}});
 for(let i=1;i<6;i++)t.to(car,{y:()=>yOf(i),duration:1},(i-1)*1.060+.06);t.to({},{duration:.2})}

gsap.from('.tpic .fm',{yPercent:12,scale:.9,duration:1,ease:'power3.out',scrollTrigger:once('.tpic')});
gsap.from('.tpic .ct',{x:110,rotation:22,autoAlpha:0,duration:.9,delay:.25,ease:'back.out(1.400)',scrollTrigger:once('.tpic','top 60%')});
gsap.from('.revs li',{x:160,duration:.8,ease:'power3.out',stagger:.1,clearProps:'transform',scrollTrigger:once('.revs','top 86%')});
/* ключ качается на гвозде */
gsap.fromTo('.key3',{rotation:-17},{rotation:0,duration:2.600,ease:'elastic.out(1.100,.22)',scrollTrigger:once('.key3','top 78%')});
gsap.from('.sum',{yPercent:40,autoAlpha:0,duration:.8,ease:'back.out(1.700)',scrollTrigger:once('.sum','top 88%')});
gsap.from('.kb .tick svg',{scale:0,transformOrigin:'50% 50%',duration:.4,ease:'back.out(3)',stagger:.08,scrollTrigger:once('.kb .tick','top 88%')});
gsap.fromTo('.dam img',{yPercent:16,scale:1.080},{yPercent:0,scale:1,ease:'none',scrollTrigger:{trigger:'.dam',start:'top 100%',end:'bottom 100%',scrub:.6}});
});

let rt=0,hh=document.body.offsetHeight;new ResizeObserver(()=>{const h=document.body.offsetHeight;if(Math.abs(h-hh)<2)return;hh=h;clearTimeout(rt);rt=setTimeout(()=>ScrollTrigger.refresh(),200)}).observe(document.body);
addEventListener('load',()=>ScrollTrigger.refresh());if(document.fonts)document.fonts.ready.then(()=>ScrollTrigger.refresh());
})();
