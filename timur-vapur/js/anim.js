/* анимация на GSAP. Без неё страница остаётся полной: всё видно и работает */
(()=>{
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);if(window.SplitText)gsap.registerPlugin(SplitText);
ScrollTrigger.config({ignoreMobileResize:true});
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)],V=window.V;
const once=(t,start='top 84%')=>({trigger:t,start,once:true});

gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
/* море движется, пока его видно */
qa('.wv').forEach((w,i)=>{const back=i%2;gsap.fromTo(w,{x:back?-160:0},{x:back?0:-160,duration:gsap.utils.random(5.5,9),ease:'none',repeat:-1,scrollTrigger:{trigger:w.parentElement,start:'top bottom',end:'bottom top',toggleActions:'play pause resume pause'}})});
qa('.ship .rock').forEach(r=>{const st={trigger:r,start:'top bottom',end:'bottom top',toggleActions:'play pause resume pause'};
 gsap.fromTo(r,{rotation:-1.3},{rotation:1.5,duration:2.700,ease:'sine.inOut',repeat:-1,yoyo:true,scrollTrigger:st});gsap.fromTo(r,{y:-4},{y:6,duration:1.900,ease:'sine.inOut',repeat:-1,yoyo:true,scrollTrigger:st})});
gsap.to('.gull.g1',{x:-60,y:26,duration:4.200,ease:'sine.inOut',repeat:-1,yoyo:true});gsap.to('.gull.g2',{x:46,y:-18,duration:3.300,ease:'sine.inOut',repeat:-1,yoyo:true});

/* первый экран: паром приходит, фраза набирается, гудок */
const hero=q('.hero'),ship=q('.ship',hero),toot=q('.toot'),slot=q('#slot'),bub=q('#bub');
const rings=()=>{qa('.ring',ship).forEach((r,i)=>gsap.fromTo(r,{scale:.4,opacity:.95},{scale:11,opacity:0,duration:1.300,delay:i*.17,ease:'power2.out',overwrite:true}));
 qa('.puff',ship).forEach((r,i)=>gsap.fromTo(r,{x:0,y:0,scale:.5,opacity:.95},{x:60+i*34,y:-70-i*26,scale:2.600+i*.6,opacity:0,duration:1.700,delay:i*.16,ease:'power2.out',overwrite:true}))};
let tb=null;const h1s=window.SplitText?new SplitText('.hero h1',{type:'chars,words',wordDelimiter:' '}):null,gl=h1s?h1s.words[h1s.words.length-1]:null,glc=gl?h1s.chars.slice(-6):[];
/* гудок вылетает из трубы и садится на слово "глагол" */
const blast=()=>{rings();if(tb)tb.kill();const ch=window.SplitText?(toot.sp||(toot.sp=new SplitText(toot,{type:'chars'}))).chars:[toot],H=hero.getBoundingClientRect(),K=q('.ring',ship).getBoundingClientRect(),G=(gl||q('.hero h1')).getBoundingClientRect();
 const X=G.left-H.left+(gl?-G.width*.02:0),Y=G.top-H.top+(gl?G.height*.03:0);gsap.set(ch,{clearProps:'transform'});gsap.set(glc,{autoAlpha:1,scale:1,y:0});
 tb=gsap.timeline().set(toot,{visibility:'visible',opacity:1,left:X,top:Y}).fromTo(toot,{scale:.06,x:K.left+K.width/2-H.left-X-toot.offsetWidth*.3,y:K.top+K.height/2-H.top-Y-toot.offsetHeight,rotation:-50},{scale:1,x:0,y:0,rotation:-5,duration:.5,ease:'back.out(1.300)'})
  .to(glc,{autoAlpha:0,scale:.3,y:30,duration:.16,stagger:.02,ease:'power2.in'},.2).fromTo(ch,{x:0},{keyframes:{x:[0,-6,7,-6,5,0],y:[0,7,-7,6,-4,0]},duration:.5,stagger:.02},.34)
  .to(toot,{opacity:0,scale:1.250,duration:.3,ease:'power2.in'},1.250).set(toot,{visibility:'hidden'}).fromTo(glc,{y:-90,scale:1,rotation:()=>gsap.utils.random(-30,30)},{y:0,rotation:0,autoAlpha:1,duration:.65,stagger:.05,ease:'bounce.out'},1.350);
 gsap.fromTo(ship,{x:-6},{x:0,duration:.9,ease:'elastic.out(1.600,.16)',overwrite:'auto'});gsap.fromTo('.hero .city',{y:3},{y:0,duration:.7,ease:'elastic.out(1.400,.2)'})};
V.toot=put=>{blast();gsap.to(slot,{scaleY:0,duration:.13,ease:'power2.in',onComplete:()=>{gsap.delayedCall(.42,()=>{put();gsap.fromTo(slot,{scaleY:0,rotation:-7},{scaleY:1,rotation:0,duration:.55,ease:'back.out(2.600)'});gsap.fromTo('#bru b',{y:14,autoAlpha:0},{y:0,autoAlpha:1,duration:.35,ease:'power3.out'})})}})};
{const tl=gsap.timeline();
 if(h1s)tl.fromTo(h1s.chars,{yPercent:26,rotation:7},{yPercent:0,rotation:0,duration:.7,stagger:.022,ease:'back.out(2.400)'},0);
 tl.fromTo(ship,{xPercent:34},{xPercent:0,duration:1.700,ease:'power3.out'},0).fromTo('.hero .city',{x:46},{x:0,duration:1.900,ease:'power3.out'},0)
  .fromTo(bub,{scale:0,rotation:7},{scale:1,rotation:0,duration:.6,ease:'back.out(1.900)'},.75).add(blast,1.450).fromTo(slot,{scale:1.500,rotation:-12},{scale:1,rotation:0,duration:.6,ease:'elastic.out(1,.4)'},1.550);
 gsap.to('.hero .city',{xPercent:-3,yPercent:14,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}})}

/* заголовки качаются, как вывеска на волне */
if(window.SplitText)qa('main h2,.end h2').forEach(h=>{const s=new SplitText(h,{type:'words',wordDelimiter:' '});gsap.from(s.words,{y:54,rotation:6,autoAlpha:0,duration:.75,ease:'back.out(1.600)',stagger:.055,scrollTrigger:once(h,'top 90%')})});

/* страницы PDF раскрываются веером */
{const p=qa('.pages img');gsap.timeline({scrollTrigger:{trigger:'.pages',start:'top 96%',end:'top 40%',scrub:.5}}).fromTo(p[0],{xPercent:0,rotation:0},{xPercent:-52,rotation:-9,ease:'none'},0).fromTo(p[2],{xPercent:0,rotation:0},{xPercent:52,rotation:9,ease:'none'},0).fromTo(p[1],{y:60},{y:0,ease:'none'},0)}

/* главный кадр */
{const pin=q('#pin'),ru=qa('#ru1 .w'),dk=qa('#deck1 .w'),boat=q('#boat1'),cp=qa('#cap p');q('.board').classList.add('live');
 const xy=e=>{let x=0,y=0;for(let n=e;n&&n!==pin;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop}return{x,y,w:e.offsetWidth,h:e.offsetHeight}};
 const vw=()=>innerWidth,dx=(a,b)=>()=>xy(b).x-xy(a).x,dy=(a,b)=>()=>xy(b).y-xy(a).y,sc=(a,b)=>()=>b.offsetHeight/a.offsetHeight;
 const [R1,RV,R3]=ru,[D1,D2,DV]=dk;
 gsap.set(ru,{transformOrigin:'0 0'});
 const t=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:pin,start:'top top',end:()=>'+='+Math.round(innerHeight*2.6),pin:true,scrub:.7,invalidateOnRefresh:true,anticipatePin:1}});
 t.fromTo(boat,{x:()=>vw()*.95},{x:0,duration:1.300,ease:'power2.out'},0)
  .set(dk,{autoAlpha:0},0).set(cp.slice(1),{autoAlpha:0},0)
  .to(cp[0],{autoAlpha:0,y:-14,duration:.2},1.100).fromTo(cp[1],{autoAlpha:0,y:16},{autoAlpha:1,y:0,duration:.25},1.250)
  .to(RV,{x:()=>xy(R3).x+xy(R3).w-xy(RV).x-xy(RV).w,duration:.8,ease:'power1.inOut'},1.200).to(RV,{keyframes:{y:[0,-74,0]},rotation:360,transformOrigin:'50% 50%',duration:.8,ease:'power1.inOut'},1.200)
  .to(R3,{x:()=>xy(RV).x-xy(R3).x,duration:.6,ease:'power1.inOut'},1.350)
  .to(cp[1],{autoAlpha:0,y:-14,duration:.2},2.400).fromTo(cp[2],{autoAlpha:0,y:16},{autoAlpha:1,y:0,duration:.25},2.550);
 [[R1,D1],[R3,D2],[RV,DV]].forEach(([a,b],i)=>{const s=2.500+i*.62;
  t.to(a,{x:dx(a,b),duration:.55,ease:'power1.inOut'},s).to(a,{y:dy(a,b),scale:sc(a,b),transformOrigin:'0 0',duration:.55,ease:'power2.in'},s).set(a,{autoAlpha:0},s+.55).set(b,{autoAlpha:1},s+.55)
   .fromTo(b,{scaleY:.55,transformOrigin:'50% 100%'},{scaleY:1,duration:.35,ease:'back.out(3)'},s+.55).to(boat,{keyframes:{y:[0,i===2?13:8,0],rotation:[0,i===2?1.500:.4,0]},duration:.4,ease:'power1.inOut'},s+.53)});
 t.fromTo('#deck1 .role',{autoAlpha:0,y:-8},{autoAlpha:1,y:0,duration:.3,stagger:.12},4.350)
  .fromTo('#toot2',{autoAlpha:0,scale:.1,xPercent:-22,y:()=>innerHeight*.3,rotation:-40},{autoAlpha:1,scale:1,xPercent:0,y:0,rotation:-6,duration:.5,ease:'back.out(1.500)'},4.700)
  .to(boat,{x:()=>-vw()*(vw()<760?.05:.09),duration:.9,ease:'power1.in'},4.900).to({},{duration:.35});
 t.fromTo('.dockwrap .kule',{x:0},{x:()=>vw()*(vw()<760?.6:.05),duration:2.200},.3)}

/* красный край: глаголы подтягиваются справа */
qa('.ex li').forEach(l=>{const v=q('.w.v',l);gsap.from(l,{y:44,autoAlpha:0,duration:.55,ease:'power3.out',scrollTrigger:once(l,'top 92%')});gsap.from(v,{x:()=>-l.clientWidth*.42,duration:.8,delay:.18,ease:'back.out(1.500)',scrollTrigger:once(l,'top 92%')})});

/* слова переставляются с прыжком */
V.flip=(els,mut,fresh,hop)=>{const vis=els.filter(e=>!e.hidden&&e.isConnected),a=new Map(vis.map(e=>[e,e.getBoundingClientRect()]));gsap.killTweensOf(els);gsap.set(els,{clearProps:'transform'});mut();
 els.forEach(e=>{if(e.hidden)return;const b=e.getBoundingClientRect(),o=a.get(e);if(!o||e===fresh){gsap.fromTo(e,{y:-70,rotation:-9,autoAlpha:0},{y:0,rotation:0,autoAlpha:1,duration:.6,ease:'bounce.out',clearProps:'all'});return}
  const dx=o.left-b.left,dy=o.top-b.top;if(Math.abs(dx)+Math.abs(dy)<1)return;gsap.fromTo(e,{x:dx},{x:0,duration:.55,ease:'power2.inOut'});if(e===hop)gsap.fromTo(e,{y:dy},{keyframes:{y:[dy,Math.min(dy,0)-64,0]},duration:.55,ease:'power1.inOut'});else gsap.fromTo(e,{y:dy},{y:0,duration:.55,ease:'power2.inOut'})})};
V.nope=e=>gsap.fromTo(e,{x:-9},{x:0,duration:.6,ease:'elastic.out(1.600,.22)',clearProps:'transform'});

/* ben прыгает за борт */
V.over=(li,f,rest,out,apply)=>{const u=q('u',li);if(out){const a=rest.map(e=>e.getBoundingClientRect().left);
  gsap.timeline().to(f,{keyframes:{y:[0,-58,li.clientHeight+40]},x:-26,rotation:-190,duration:.75,ease:'power1.inOut'}).add(()=>{gsap.set(f,{clearProps:'all'});apply();rest.forEach((e,i)=>gsap.fromTo(e,{x:a[i]-e.getBoundingClientRect().left},{x:0,duration:.5,ease:'back.out(1.500)',clearProps:'transform'}));gsap.fromTo(u,{color:'#fff'},{color:'#FFCE3A',duration:.3,repeat:3,yoyo:true,clearProps:'color'})})}
 else{const a=rest.map(e=>e.getBoundingClientRect().left);apply();rest.forEach((e,i)=>gsap.fromTo(e,{x:a[i]-e.getBoundingClientRect().left},{x:0,duration:.4,ease:'power2.out',clearProps:'transform'}));gsap.fromTo(f,{y:90,rotation:40,autoAlpha:0},{y:0,rotation:0,autoAlpha:1,duration:.6,ease:'back.out(1.800)',clearProps:'all'})}};
gsap.from('.ov li',{y:60,rotation:i=>i%2?3:-3,autoAlpha:0,duration:.6,stagger:.1,ease:'back.out(1.500)',clearProps:'all',scrollTrigger:once('#ov')});
{const st={trigger:'.swim',start:'top bottom',end:'bottom top',toggleActions:'play pause resume pause'};gsap.fromTo('.swim .bq',{rotation:-9},{rotation:8,duration:2.200,ease:'sine.inOut',repeat:-1,yoyo:true,scrollTrigger:st});gsap.fromTo('.swim .bq',{y:-6},{y:12,duration:1.600,ease:'sine.inOut',repeat:-1,yoyo:true,scrollTrigger:st})}

/* ошибки кренятся и выпрямляются */
qa('#er .phr').forEach((p,i)=>gsap.set(p,{rotation:i%2?2.500:-2.500,transformOrigin:i%2?'100% 100%':'0% 100%'}));
gsap.from('#er button',{y:50,autoAlpha:0,duration:.6,ease:'back.out(1.400)',stagger:.09,clearProps:'transform,opacity,visibility',scrollTrigger:once('#er')});
V.fix=(p,ws,mut)=>{const v=ws.find(w=>w.classList.contains('v'));gsap.set(p,{rotation:0});V.flip(ws,mut,null,v);gsap.fromTo(p,{rotation:-3},{rotation:0,duration:1.200,ease:'elastic.out(1.200,.35)'})};

/* тренировка */
V.lean=b=>gsap.timeline({overwrite:true}).to(b,{rotation:6.500,y:16,duration:.3,ease:'power2.out'}).to(b,{rotation:0,y:0,duration:1.500,ease:'elastic.out(1.100,.28)'});
V.land=(s,from,b)=>{const to=s.getBoundingClientRect(),k=from.height/to.height;gsap.fromTo(s,{x:from.left-to.left,y:from.top-to.top,scale:k,transformOrigin:'0 0'},{x:0,scale:1,duration:.5,ease:'power2.inOut'});gsap.to(s,{keyframes:{y:[from.top-to.top,-54,0]},duration:.5,ease:'power1.in',clearProps:'transform'});
 gsap.fromTo(b,{y:0},{keyframes:{y:[0,9,0]},duration:.45,delay:.46,ease:'power1.inOut'})};
V.sail=b=>gsap.fromTo(b,{rotation:0},{keyframes:{rotation:[0,-1.400,.8,0]},duration:1.300,delay:.6,ease:'sine.inOut'});
V.dock=(b,go)=>gsap.timeline().to(b,{x:()=>-innerWidth*1.200,duration:.75,ease:'power2.in'}).add(go).fromTo(b,{x:()=>innerWidth*1.100},{x:0,duration:1,ease:'power3.out',immediateRender:false}).from('#bank button',{y:40,autoAlpha:0,duration:.4,stagger:.07,ease:'back.out(1.800)',clearProps:'all'},'<.35');
V.final=r=>{ScrollTrigger.refresh();gsap.from(q('.bub',r),{scale:0,rotation:-9,duration:.8,ease:'back.out(1.800)'});gsap.from(q('.rv',r),{x:()=>innerWidth*.8,duration:1.300,ease:'power3.out'});gsap.from(qa('h2,.lead,.btn',r),{y:34,autoAlpha:0,duration:.5,stagger:.08,delay:.25,ease:'power3.out',clearProps:'all'})};
V.refresh=()=>ScrollTrigger.refresh();
gsap.from('#boat2',{x:()=>innerWidth,duration:1.500,ease:'power3.out',scrollTrigger:once('#boat2','top 92%')});

/* реклама */
{const ph=qa('.phones img');gsap.timeline({scrollTrigger:{trigger:'.phones',start:'top 95%',end:'top 35%',scrub:.6}}).fromTo(ph[1],{yPercent:22},{yPercent:0,ease:'none'},0).fromTo(ph[0],{xPercent:85,yPercent:14,rotation:0},{xPercent:13,yPercent:6,rotation:-6,ease:'none'},0).fromTo(ph[2],{xPercent:-85,yPercent:14,rotation:0},{xPercent:-13,yPercent:6,rotation:6,ease:'none'},0)}
qa('.prob li').forEach(l=>gsap.fromTo(l,{autoAlpha:.25,x:-26},{autoAlpha:1,x:0,ease:'none',scrollTrigger:{trigger:l,start:'top 95%',end:'top 68%',scrub:true}}));
gsap.from('.lapimg',{y:80,scale:.9,transformOrigin:'50% 80%',ease:'none',scrollTrigger:{trigger:'.lap',start:'top 98%',end:'top 50%',scrub:.5}});
/* табло перелистывает цифры */
qa('.flap').forEach((f,i)=>{const s=qa('span',f),d=s.map(x=>x.textContent);ScrollTrigger.create({...once(f,'top 92%'),onEnter:()=>s.forEach((x,k)=>{const n=7+k*3,o={v:0};let last=-1;gsap.to(o,{v:n,duration:.5+k*.22,delay:(i%2)*.1,ease:'none',onUpdate:()=>{const c=Math.floor(o.v);if(c===last)return;last=c;x.textContent=c>=n?d[k]:Math.floor(Math.random()*10);gsap.fromTo(x,{rotationX:-75,transformPerspective:260},{rotationX:0,duration:.09})},onComplete:()=>{x.textContent=d[k]}})})})});
if(window.vWay){const w={p:0};window.vWay(0);gsap.to(w,{p:1,ease:'none',onUpdate:()=>window.vWay(w.p),scrollTrigger:{trigger:'#rt',start:'top 62%',end:'bottom 72%',scrub:.6}})}
gsap.from('.tpic .ph',{rotation:-7,scale:.88,duration:.9,ease:'back.out(1.500)',scrollTrigger:once('.tpic')});
gsap.from('.tpic .ct',{x:120,rotation:24,autoAlpha:0,duration:.9,delay:.25,ease:'back.out(1.400)',scrollTrigger:once('.tpic','top 60%')});
gsap.from('.revs li',{x:170,rotation:5,duration:.8,ease:'back.out(1.300)',stagger:.1,clearProps:'transform',scrollTrigger:once('.revs','top 86%')});
gsap.from('.tk',{rotation:-3,y:90,duration:1,ease:'back.out(1.300)',clearProps:'transform',scrollTrigger:once('.tk')});
gsap.from('.tk .sum',{scale:.5,transformOrigin:'0 60%',duration:1.200,ease:'elastic.out(1,.45)',scrollTrigger:once('.tk','top 66%')});
gsap.fromTo('.tk .rt1 img',{x:46},{x:-46,ease:'none',scrollTrigger:{trigger:'.tk',start:'top 90%',end:'bottom 30%',scrub:.6}});
gsap.from('.tk .tick svg',{scale:0,transformOrigin:'50% 50%',duration:.4,ease:'back.out(3)',stagger:.09,scrollTrigger:once('.tk ul','top 86%')});
gsap.fromTo('.end .ship',{xPercent:46},{xPercent:-6,ease:'none',scrollTrigger:{trigger:'.end',start:'top 80%',end:'bottom bottom',scrub:.8}});
});

let rt=0,hh=document.body.offsetHeight;new ResizeObserver(()=>{const h=document.body.offsetHeight;if(Math.abs(h-hh)<2)return;hh=h;clearTimeout(rt);rt=setTimeout(()=>ScrollTrigger.refresh(),200)}).observe(document.body);
addEventListener('load',()=>ScrollTrigger.refresh());if(document.fonts)document.fonts.ready.then(()=>ScrollTrigger.refresh());
})();
