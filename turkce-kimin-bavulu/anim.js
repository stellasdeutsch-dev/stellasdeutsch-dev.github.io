/* анимация на GSAP. Без неё страница остаётся полной: всё видно и работает */
(()=>{
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);if(window.SplitText)gsap.registerPlugin(SplitText);
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)],FX=window.FX,rnd=gsap.utils.random;
const once=(t,start='top 80%')=>({trigger:t,start,once:true});
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;

/* перекидное табло: каждая ячейка листает пару букв и останавливается */
const {paint,setC}=window.FLAP,ABC='abcçdefgğhıijklmnoöprsştuüvyz';
FX.flip=(c,ch,y,delay)=>{c.tl&&c.tl.kill();const [a,z,fa,fz]=c.children,seq=[ABC[rnd(0,28,1)],ch];if(Math.random()<.5)seq.unshift(ABC[rnd(0,28,1)]);
 let cur=c.ch||'',cy=!!c.y;const tl=c.tl=gsap.timeline({delay});
 gsap.set([fa,fz],{visibility:'hidden'});paint(z,cur,cy);paint(a,cur,cy);
 seq.forEach((n,i)=>{const ny=i===seq.length-1?y:cy,p=cur,py=cy;cur=n;cy=ny;
  tl.add(()=>{paint(a,n,ny);paint(fa,p,py);paint(fz,n,ny)}).set(fa,{visibility:'visible',rotationX:0}).to(fa,{rotationX:-90,duration:.075,ease:'power1.in'}).set(fa,{visibility:'hidden'}).set(fz,{visibility:'visible',rotationX:90}).to(fz,{rotationX:0,duration:.095,ease:'power1.out'}).add(()=>paint(z,n,ny)).set(fz,{visibility:'hidden'})});
 tl.add(()=>setC(c,ch,y))};
const board=q('#board');qa('.c',board).forEach(c=>setC(c,'',false));ScrollTrigger.create({...once(board,'top 78%'),onEnter:()=>FX.board()});
qa('#dep li').forEach(li=>{qa('.c',li).forEach(c=>setC(c,'',false));ScrollTrigger.create({...once(li,'top 84%'),onEnter:()=>FX.dep(li)})});

/* бирки на ленте качаются от движения */
const tags=qa('#belt .tag'),to=tags.map(t=>gsap.quickTo(t,'rotation',{duration:.7,ease:'back.out(3)'}));let sw=0,n=0;
FX.swing=v=>{sw+=.045;if(n++%3)return;to.forEach((f,i)=>f(gsap.utils.clamp(-26,26,v*.045)+Math.sin(sw+i*1.700)*2.200))};

/* первый экран */
if(window.SplitText)document.fonts.ready.then(()=>{const s=new SplitText('.hero h1',{type:'words,chars',wordsClass:'wd'});
 gsap.from(s.chars,{yPercent:-130,rotation:()=>rnd(-28,28),duration:.9,ease:'bounce.out',stagger:{each:.05,from:'random'}})});
gsap.from('#ask',{rotation:-16,transformOrigin:'30px 30px',duration:1.500,ease:'elastic.out(1,.4)'});
gsap.from('#belt .bag img,#belt .tag',{y:-70,duration:.8,ease:'bounce.out',stagger:.03});

/* чемодан прыгает с ленты, трясётся и распахивается */
let fly=null;
FX.open=(b,stage,show)=>{if(fly){fly.progress(1);fly=null}
 const im=q('img',b),A=im.getBoundingClientRect(),old=stage.firstElementChild,S=stage.getBoundingClientRect(),cs=getComputedStyle(stage),w=Math.min(300,S.width*.8);
 const k=im.cloneNode();k.className='flycase';k.style.position='absolute';document.body.append(k);
 const x0=A.left+scrollX,y0=A.top+scrollY,x1=S.left+scrollX+parseFloat(cs.paddingLeft)+20,y1=S.top+scrollY+40;
 gsap.set(k,{x:x0,y:y0,width:A.width});gsap.fromTo(b,{y:0},{keyframes:{'50%':{autoAlpha:.25},'100%':{autoAlpha:1}},duration:1});
 fly=gsap.timeline({onComplete:()=>{fly=null}});
 fly.to(old,{autoAlpha:0,y:-20,duration:.18},0).to(k,{x:x1,width:w,duration:.5,ease:'power1.inOut'},0).to(k,{keyframes:{y:[y0,Math.min(y0,y1)-90,y1]},ease:'power1.inOut',duration:.5},0)
  .to(k,{keyframes:{rotation:[0,-7,6,-5,3,0]},duration:.34,ease:'none'})
  .add(()=>{k.remove();show();
   gsap.from(q('.gi img',stage),{scale:.62,rotation:-5,transformOrigin:'50% 80%',duration:.95,ease:'elastic.out(1.100,.45)'});
   gsap.from(q('.got .t',stage),{x:60,rotation:24,autoAlpha:0,duration:.55,delay:.12,ease:'back.out(2.400)'});
   const l=qa('.cnt i.on',stage).pop();l&&gsap.from(l,{scale:0,duration:.4,delay:.3,ease:'back.out(4)'})})};

/* заголовки падают вниз, как пластины табло */
if(window.SplitText)document.fonts.ready.then(()=>qa('main h2,.s-end h2').forEach(h=>{const s=new SplitText(h,{type:'words'});gsap.from(s.words,{rotationX:-92,transformPerspective:700,transformOrigin:'50% 0%',autoAlpha:0,duration:.55,ease:'back.out(1.400)',stagger:.055,scrollTrigger:once(h,'top 88%')})}));

/* рентген */
const xb=q('#xbox'),beam=q('#beam'),xi=qa('.xi',xb);
const sweep=d=>gsap.timeline().set(beam,{autoAlpha:1,left:'-26%'}).to(beam,{left:'100%',duration:d,ease:'power1.inOut'}).set(beam,{autoAlpha:0});
xb.classList.remove('sel');
const xt=gsap.timeline({scrollTrigger:once(xb,'top 72%'),onComplete:()=>xb.classList.add('sel')});
xt.fromTo(xi,{x:()=>xb.clientWidth*.9,autoAlpha:0},{x:0,autoAlpha:1,duration:.9,ease:'power2.out',stagger:.07,clearProps:'transform,opacity,visibility'}).add(sweep(1.100),'-=.35');
FX.scan=b=>{if(xt.progress()<1){return}sweep(.6);gsap.fromTo(b,{scale:1},{keyframes:{scale:[1,1.120,1]},duration:.6,ease:'power2.inOut'});
 gsap.from('#xout .lv',{yPercent:-45,duration:.6,ease:'bounce.out',display:'inline-block'});gsap.from('#xout .t',{x:50,rotation:22,autoAlpha:0,duration:.5,delay:.25,ease:'back.out(2.200)'})};

/* две гласные сталкиваются, между ними падает подушка */
FX.pillow=()=>{const box=q('#pil'),a=q('#pstem'),t=q('#ptail'),c=q('.cush'),w=c.offsetWidth;gsap.killTweensOf([a,t,c]);
 gsap.timeline().set(c,{y:-box.offsetHeight*1.300,rotation:-60,autoAlpha:0}).fromTo(a,{x:-w*.7},{x:w*.42,duration:.4,ease:'power3.in'},0).fromTo(t,{x:w*1.500},{x:-w*.42,duration:.4,ease:'power3.in'},0)
 .to(a,{x:-w*.25,rotation:-5,duration:.28,ease:'power2.out'},.4).to(t,{x:w*.35,rotation:14,duration:.28,ease:'power2.out'},.4)
 .set(c,{autoAlpha:1},.55).to(c,{y:0,rotation:0,duration:.55,ease:'bounce.out'},.55).to([a,t],{x:0,rotation:0,duration:.6,ease:'elastic.out(1,.5)'},.95).to(c,{keyframes:{scaleX:[1,.8,1.060,1],scaleY:[1,1.140,.96,1]},duration:.5},.98)};
ScrollTrigger.create({...once('#pil','top 66%'),onEnter:FX.pillow});

/* рамка звенит */
FX.gate=(ring,end)=>{const w=q('#gword'),g=q('#gate'),l=q('#lamp'),wd=g.clientWidth;gsap.killTweensOf([w,l]);g.gt&&g.gt.kill();
 l.style.setProperty('--lc',ring?'#EF4B3A':'#34C27B');
 g.gt=gsap.timeline().fromTo(w,{x:-wd},{x:0,duration:.75,ease:'power2.out'});
 if(ring)g.gt.add(()=>{const x=q('.gl',w);x&&x.classList.add('bad')}).fromTo(l,{autoAlpha:0},{autoAlpha:.95,duration:.09,repeat:5,yoyo:true}).to(w,{keyframes:{x:[0,-6,6,-4,3,0]},duration:.4},'<').add(()=>{l.style.setProperty('--lc','#34C27B')});
 g.gt.add(()=>{end();const x=q('.gl',w);ring&&gsap.from(x,{rotationX:-180,duration:.5,ease:'back.out(1.600)'});gsap.from(q('.t',w),{x:70,rotation:24,autoAlpha:0,duration:.5,delay:.1,ease:'back.out(2.200)'});gsap.from('#gru',{autoAlpha:0,y:10,duration:.3,delay:.25})}).fromTo(l,{autoAlpha:0},{keyframes:{autoAlpha:[0,.9,0]},duration:.8})};
ScrollTrigger.create({...once('#gate','top 62%'),onEnter:FX.gate0});

/* спор */
const tc=q('#tcase');let tx=null;
const pull=()=>{tx&&tx.kill();tx=gsap.timeline({repeat:-1,yoyo:true}).to(tc,{x:-16,rotation:-2.500,duration:.32,ease:'sine.inOut'}).to(tc,{x:18,rotation:2.500,duration:.36,ease:'sine.inOut'})};
ScrollTrigger.create({trigger:'#tug',start:'top 85%',end:'bottom 10%',onToggle:s=>{if(!tx||tx.repeat()===-1)s.isActive?pull():tx&&tx.pause()}});
FX.tug=win=>{tx&&tx.kill();const d=q('#tug').clientWidth*.26;gsap.fromTo(['#bme','#bhe'],{scale:.8},{scale:1,duration:.45,stagger:win?.35:.2,ease:'back.out(2.500)'});
 tx=gsap.timeline();if(win)tx.to(tc,{x:18,rotation:4,duration:.16}).to(tc,{x:-d,rotation:-10,duration:.36,ease:'power3.in'}).to(tc,{rotation:0,duration:.8,ease:'elastic.out(1.200,.35)'});
 else tx.to(tc,{x:-26,rotation:-4,duration:.22,ease:'power2.out'}).to(tc,{x:d,rotation:9,duration:.4,ease:'power2.in'},'+=.15').to(tc,{rotation:0,duration:.7,ease:'elastic.out(1,.4)'}).add(pull,'+=.9')};

/* мелочи, которые отвечают на нажатие */
FX.stamp=el=>gsap.fromTo(el,{scale:1.350,rotation:-3},{scale:1,rotation:0,duration:.38,ease:'back.out(2)',transformOrigin:'0% 50%',overwrite:true});
FX.twin=b=>{const t=q('.tag',b);gsap.fromTo(t,{rotationY:0},{rotationY:360,transformPerspective:500,duration:.7,ease:'back.out(1.400)'});gsap.fromTo(q('img',b),{y:0},{keyframes:{y:[0,-26,0,-8,0]},duration:.7,ease:'power1.inOut'})};
FX.err=b=>gsap.fromTo(b,{rotation:-3},{rotation:0,transformOrigin:'29px 31px',duration:.9,ease:'elastic.out(1.500,.3)'});
FX.answer=(ok,bad)=>{gsap.fromTo(ok,{scale:.92},{scale:1,duration:.5,ease:'elastic.out(1.200,.4)'});bad&&gsap.fromTo(bad,{x:-8},{x:0,duration:.5,ease:'elastic.out(1.600,.25)'})};
gsap.from('#errs .err',{rotation:i=>i%2?11:-11,transformOrigin:'29px 31px',autoAlpha:0,duration:1.200,ease:'elastic.out(1,.4)',stagger:.08,clearProps:'transform,opacity,visibility',scrollTrigger:once('#errs')});
gsap.from('#talk .line',{scale:.7,autoAlpha:0,transformOrigin:i=>i%2?'0% 100%':'100% 100%',duration:.5,ease:'back.out(2)',stagger:.55,scrollTrigger:once('#talk','top 74%')});
gsap.from('.twin .tag',{rotation:i=>i?-24:24,duration:1.600,ease:'elastic.out(1,.25)',scrollTrigger:once('#twins','top 70%')});
gsap.from('.ph',{yPercent:34,ease:'none',scrollTrigger:{trigger:'.mg',start:'top 90%',end:'bottom 90%',scrub:.5}});
gsap.from('.sht',{rotation:-22,transformOrigin:'50% 0%',duration:1.800,ease:'elastic.out(1,.35)',scrollTrigger:once('.sht','top 82%')});

/* реклама */
gsap.from('.lapimg',{y:80,scale:.86,transformOrigin:'50% 100%',ease:'none',scrollTrigger:{trigger:'.lapimg',start:'top 98%',end:'top 45%',scrub:.5}});
gsap.from('.ltag',{rotation:46,duration:2.200,ease:'elastic.out(1,.22)',scrollTrigger:once('.lapimg','top 45%')});
qa('#inv b').forEach(b=>{const n=+b.dataset.n,o={v:0};b.textContent='0';ScrollTrigger.create({...once(b,'top 90%'),onEnter:()=>gsap.to(o,{v:n,duration:1.300,ease:'power3.out',onUpdate:()=>{b.textContent=Math.round(o.v)}})})});
const li=qa('#way li'),st=qa('#stk b'),pt=q('.path');gsap.set(st,{scale:0});
gsap.to('#pl',{y:()=>pt.offsetHeight-30,ease:'none',scrollTrigger:{trigger:pt,start:'top 60%',end:'bottom 60%',scrub:.4,invalidateOnRefresh:true}});
const stick=s=>gsap.fromTo(s,{scale:2.200,autoAlpha:0},{scale:1,autoAlpha:1,duration:.35,ease:'back.out(1.600)',overwrite:true});
gsap.matchMedia().add({wide:'(min-width:960px)',slim:'(max-width:959px)'},m=>{if(m.conditions.wide)li.forEach((l,i)=>ScrollTrigger.create({trigger:l,start:'top 62%',onEnter:()=>stick(st[i]),onLeaveBack:()=>gsap.to(st[i],{scale:0,duration:.2,overwrite:true})}));
 else ScrollTrigger.create({...once('#stk','top 66%'),onEnter:()=>st.forEach((s,i)=>gsap.delayedCall(i*.22,stick,[s]))})});
gsap.from('.tph',{scale:.9,rotation:-4,duration:.9,ease:'back.out(1.500)',scrollTrigger:once('.tpic')});
gsap.from('.cert',{x:110,rotation:20,autoAlpha:0,duration:.9,delay:.2,ease:'back.out(1.400)',scrollTrigger:once('.tpic','top 60%')});
gsap.from('.revs li',{x:200,duration:.8,ease:'power3.out',stagger:.08,clearProps:'transform',scrollTrigger:once('.revs','top 88%')});
gsap.fromTo('.codes svg',{left:'0%',xPercent:0},{left:'100%',xPercent:-100,ease:'none',scrollTrigger:{trigger:'.tick',start:'top 80%',end:'top 20%',scrub:.5}});
gsap.from('.ts',{rotation:7,transformOrigin:'0% 100%',duration:1.100,ease:'elastic.out(1,.45)',clearProps:'transform',scrollTrigger:once('.ts','top 78%')});
gsap.from('.tm li svg',{scale:0,transformOrigin:'50% 50%',duration:.4,ease:'back.out(3)',stagger:.09,scrollTrigger:once('.tm ul','top 86%')});

/* последний чемодан приезжает к тебе */
const b2=q('#belt2'),lb=q('#lastbag'),r2=q('.rail',b2),lt=q('.tag',lb);
const fx=()=>b2.clientWidth<700?(b2.clientWidth-lb.offsetWidth)/2:b2.clientWidth/2+60;
gsap.set(lb,{x:fx});
gsap.fromTo(lb,{x:()=>b2.clientWidth},{x:fx,ease:'none',onUpdate(){const x=+gsap.getProperty(lb,'x');r2.style.backgroundPositionX=x+'px'},scrollTrigger:{trigger:b2,start:'top bottom',end:'bottom bottom',scrub:.6,invalidateOnRefresh:true,onLeave:()=>{gsap.fromTo(lt,{rotation:-18},{rotation:0,duration:1.600,ease:'elastic.out(1,.25)'});gsap.fromTo(q('em',lt),{scale:1.700},{scale:1,display:'inline-block',duration:.7,ease:'elastic.out(1,.4)'})}}});

let rt=0,hh=document.body.offsetHeight;new ResizeObserver(()=>{const h=document.body.offsetHeight;if(Math.abs(h-hh)<2)return;hh=h;clearTimeout(rt);rt=setTimeout(()=>ScrollTrigger.refresh(),180)}).observe(document.body);
addEventListener('load',()=>ScrollTrigger.refresh());
})();
