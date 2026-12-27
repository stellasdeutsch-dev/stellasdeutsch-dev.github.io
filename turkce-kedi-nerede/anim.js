/* анимация на GSAP. Без неё страница остаётся полной: всё видно и работает */
(()=>{
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);if(window.SplitText)gsap.registerPlugin(SplitText);
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const PAW='<svg viewBox="0 0 26 26" fill="currentColor"><ellipse cx="13" cy="17.500" rx="6.500" ry="5.500"/><ellipse cx="5" cy="11" rx="2.600" ry="3.400"/><ellipse cx="10" cy="6" rx="2.600" ry="3.600"/><ellipse cx="16" cy="6" rx="2.600" ry="3.600"/><ellipse cx="21" cy="11" rx="2.600" ry="3.400"/></svg>';
const once=(t,start='top 82%')=>({trigger:t,start,once:true});

gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
/* хвост прыгает и цепляется к слову */
const snap=el=>{if(!el)return;const t=qa('.tail',el),c=qa('.cop',el);
 if(t.length)gsap.fromTo(t,{x:34,y:-16,rotation:26,transformOrigin:'0% 100%'},{x:0,y:0,rotation:0,duration:.6,ease:'back.out(2.600)',overwrite:true,clearProps:'transform'});
 if(c.length)gsap.fromTo(c,{x:44,autoAlpha:0},{x:0,autoAlpha:1,duration:.5,delay:.2,ease:'back.out(2)',overwrite:true,clearProps:'all'})};
const paws=(box,x,y,n,far)=>{for(let i=0;i<n;i++){const p=document.createElement('span');p.className='paw';p.innerHTML=PAW;box.append(p);const a=Math.PI*2*i/n+gsap.utils.random(-.3,.3),r=gsap.utils.random(far*.6,far);
 gsap.fromTo(p,{left:x,top:y,xPercent:-50,yPercent:-50,scale:0,rotation:a*57+90},{x:Math.cos(a)*r,y:Math.sin(a)*r,scale:gsap.utils.random(.7,1.200),duration:.7,ease:'power3.out'});
 gsap.to(p,{autoAlpha:0,duration:.3,delay:.6,onComplete:()=>p.remove()})}};
window.kedi={snap,
 found:(x,y)=>{const h=q('#house');paws(h,x,y,7,h.clientWidth*.17);snap(q('#ans'));const y2=q('.house .yes');if(y2)snap(y2)},
 win:()=>{const h=q('#house'),w=h.clientWidth;gsap.fromTo(h,{scaleY:.96,scaleX:1.020,transformOrigin:'50% 100%'},{scaleY:1,scaleX:1,duration:1.100,ease:'elastic.out(1,.35)',clearProps:'transform'});for(let i=0;i<5;i++)gsap.delayedCall(i*.13,()=>paws(h,w*gsap.utils.random(.2,.8),h.clientHeight*gsap.utils.random(.25,.8),7,w*.2))},
 miss:b=>gsap.fromTo(b,{x:-7},{x:0,duration:.5,ease:'elastic.out(1.500,.25)',clearProps:'transform'})};

/* первый экран: дом пружинит, буквы подпрыгивают волной */
gsap.fromTo('#house',{y:46,scaleY:.94,transformOrigin:'50% 100%'},{y:0,scaleY:1,duration:1.200,ease:'elastic.out(1,.5)',clearProps:'transform'});
gsap.fromTo('.chat .msg',{scale:.82,transformOrigin:i=>i?'100% 100%':'0% 100%'},{scale:1,duration:.7,stagger:.18,delay:.1,ease:'back.out(2.200)',clearProps:'transform'});
if(window.SplitText){
 const h1=new SplitText('.hero h1',{type:'chars'});
 gsap.to(h1.chars,{keyframes:{y:[0,-22,0],rotation:[0,-5,0]},duration:.6,stagger:.055,ease:'power2.inOut'});
 /* заголовки: слова запрыгивают на строку */
 qa('main h2,.s-end h2').forEach(h=>{const s=new SplitText(h,{type:'words',wordDelimiter:' '});gsap.from(s.words,{y:46,rotation:5,autoAlpha:0,duration:.65,ease:'back.out(1.700)',stagger:.045,scrollTrigger:once(h,'top 88%')})});
}

/* предлог улетает назад и становится хвостом */
qa('.rows .row').forEach((r,i)=>{const prep=q('.prep',r),tail=q('.tail',r),img=q('img',r);if(!prep||!tail)return;
 gsap.set(tail,{autoAlpha:0});gsap.from(img,{scale:.7,rotation:-7,duration:.7,ease:'back.out(1.800)',scrollTrigger:once(r)});
 ScrollTrigger.create({...once(r,'top 78%'),onEnter:()=>{r.style.position='relative';const R=r.getBoundingClientRect(),A=prep.getBoundingClientRect(),B=tail.getBoundingClientRect();
  const f=document.createElement('span');f.className='fly';f.textContent=prep.textContent;r.append(f);gsap.set(f,{left:A.left-R.left-9,top:A.top-R.top-2});
  const dx=B.left-A.left+8,dy=B.top-A.top+6;
  gsap.timeline({delay:.25+i*.1}).fromTo(f,{scale:0},{scale:1,duration:.25,ease:'back.out(3)'}).to(f,{x:dx,duration:.6,ease:'none'},'>.15').to(f,{keyframes:{y:[0,-52,dy]},rotation:200,duration:.6,ease:'power1.inOut'},'<')
   .add(()=>{f.remove();gsap.set(tail,{autoAlpha:1});snap(r)})}})});

/* картинки с котом */
gsap.from('#grid .card',{scale:.72,rotation:()=>gsap.utils.random(-9,9),autoAlpha:0,duration:.6,ease:'back.out(1.700)',stagger:.07,clearProps:'transform,opacity,visibility',scrollTrigger:once('#grid','top 78%')});

/* тележка выкатывается, буквы сыплются как фисташки */
gsap.from('.sah',{xPercent:-75,duration:1.300,ease:'power3.out',scrollTrigger:once('.sah','top 80%')});
gsap.from('#ltrs button',{y:-230,rotation:()=>gsap.utils.random(-160,160),autoAlpha:0,duration:1.100,ease:'bounce.out',stagger:{each:.08,from:'random'},clearProps:'all',scrollTrigger:once('#ltrs','top 90%')});

/* окно соседки */
gsap.fromTo('.picw .pic',{scale:1.220,yPercent:-4},{scale:1.020,yPercent:3,ease:'none',scrollTrigger:{trigger:'.picw',start:'top bottom',end:'bottom top',scrub:true}});

/* три хвоста и телефоны */
qa('.three li').forEach((l,i)=>ScrollTrigger.create({...once(l,'top 86%'),onEnter:()=>gsap.delayedCall(i*.15,snap,[l])}));
const ph=qa('.phones img');
gsap.timeline({scrollTrigger:{trigger:'.phones',start:'top 95%',end:'top 35%',scrub:.6}}).fromTo(ph[1],{yPercent:22},{yPercent:0,ease:'none'},0).fromTo(ph[0],{xPercent:85,yPercent:14,rotation:0},{xPercent:12,yPercent:6,rotation:-5,ease:'none'},0).fromTo(ph[2],{xPercent:-85,yPercent:14,rotation:0},{xPercent:-12,yPercent:6,rotation:5,ease:'none'},0);

gsap.from('#errs .err',{rotation:i=>i%2?4:-4,y:50,autoAlpha:0,duration:.6,ease:'back.out(1.500)',stagger:.1,clearProps:'all',scrollTrigger:once('#errs')});
gsap.from('.sheet a>img',{rotation:-14,y:120,duration:1.100,ease:'back.out(1.300)',scrollTrigger:once('.sheet a[aria-label]','top 88%')});

/* реклама */
qa('.prob li').forEach(l=>gsap.fromTo(l,{autoAlpha:.18,x:-26},{autoAlpha:1,x:0,ease:'none',scrollTrigger:{trigger:l,start:'top 94%',end:'top 66%',scrub:true}}));
gsap.to('.sackrow img',{keyframes:{rotation:[0,-7,6,-5,3,0],y:[0,-14,0,-8,0,0]},transformOrigin:'50% 100%',duration:1.200,ease:'power1.inOut',scrollTrigger:once('.sackrow img','top 72%')});
gsap.from('.lapimg',{y:90,scale:.88,transformOrigin:'50% 100%',ease:'none',scrollTrigger:{trigger:'.lap',start:'top 98%',end:'top 48%',scrub:.5}});
qa('.nums b').forEach(b=>{const n=+b.dataset.n,o={v:0};b.textContent='0';ScrollTrigger.create({...once(b,'top 90%'),onEnter:()=>gsap.to(o,{v:n,duration:1.300,ease:'power3.out',onUpdate:()=>{b.textContent=Math.round(o.v)}})})});
if(window.kediWay){const w={p:0};window.kediWay(0);gsap.to(w,{p:1,ease:'none',onUpdate:()=>window.kediWay(w.p),scrollTrigger:{trigger:'#way ol',start:'top 72%',end:'bottom 72%',scrub:.5}});
 gsap.from('.kot',{y:60,scale:.6,transformOrigin:'50% 100%',duration:.8,ease:'back.out(2)',scrollTrigger:once('#way','top 85%')})}
qa('.way li').forEach(l=>gsap.from(l,{x:60,rotation:2,duration:.6,ease:'back.out(1.500)',clearProps:'transform',scrollTrigger:once(l,'top 90%')}));
gsap.from('.tph',{rotation:-7,scale:.88,duration:.9,ease:'back.out(1.500)',scrollTrigger:once('.tpic')});
gsap.from('.tpic .cert',{x:120,rotation:24,autoAlpha:0,duration:.9,delay:.25,ease:'back.out(1.400)',scrollTrigger:once('.tpic','top 60%')});
gsap.from('.revs li',{x:180,rotation:7,duration:.8,ease:'back.out(1.300)',stagger:.1,clearProps:'transform',scrollTrigger:once('.revs','top 86%')});
gsap.from('.price .sum',{scale:.45,rotation:-8,duration:1.200,ease:'elastic.out(1,.45)',scrollTrigger:once('.price','top 72%')});
gsap.from('.price li svg',{scale:0,transformOrigin:'50% 50%',duration:.4,ease:'back.out(3)',stagger:.09,scrollTrigger:once('.price ul','top 85%')});
gsap.from('.endcat img',{yPercent:100,duration:1,ease:'back.out(1.500)',scrollTrigger:once('.endcat','top 78%')});
});

let rt=0,hh=document.body.offsetHeight;new ResizeObserver(()=>{const h=document.body.offsetHeight;if(Math.abs(h-hh)<2)return;hh=h;clearTimeout(rt);rt=setTimeout(()=>ScrollTrigger.refresh(),180)}).observe(document.body);
addEventListener('load',()=>ScrollTrigger.refresh());
})();
