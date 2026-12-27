/* Анимация на GSAP. Без неё страница остаётся полной: всё видно и работает */
(()=>{
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);if(window.SplitText)gsap.registerPlugin(SplitText);if(window.MotionPathPlugin)gsap.registerPlugin(MotionPathPlugin);
ScrollTrigger.config({ignoreMobileResize:true});
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const once=(t,start='top 82%')=>({trigger:t,start,once:true});
const AB='abcçdefgğhıijklmnoöprsştuüvyz',DG='0123456789';

gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
/* бирка цепляется к слову */
const tag=(el,d=0)=>el&&gsap.fromTo(el,{x:46,y:-26,rotation:24,autoAlpha:0},{x:0,y:0,rotation:0,autoAlpha:1,duration:.7,delay:d,ease:'back.out(2.4)',overwrite:true,clearProps:'transform,opacity,visibility'});

window.FX={
/* перекидное табло: буква щёлкает через случайные и встаёт на место */
flap(s,to,i){const pool=/\d/.test(to)?DG:AB,n=to.length>1?1:3+i%3,tl=gsap.timeline({delay:i*.022,overwrite:true});if(s.tl)s.tl.kill();s.tl=tl;
 for(let k=0;k<=n;k++)tl.add(()=>{s.textContent=k===n?to:(to===''||to.length>1)?'':pool[Math.random()*pool.length|0]}).fromTo(s,{scaleY:.06},{scaleY:1,duration:.075,ease:'power1.out'});
 tl.set(s,{clearProps:'transform'})},
miss(el){gsap.fromTo(el,{x:-9},{x:0,duration:.6,ease:'elastic.out(1.6,.24)',overwrite:true})},
shake(el){gsap.fromTo(el,{x:-8},{x:0,duration:.5,ease:'elastic.out(1.6,.24)',overwrite:true,clearProps:'transform'})},
/* чемодан снимают с ленты, он летит на свою наклейку */
take(el,slot,done){const inn=q('.in',el),r=inn.getBoundingClientRect(),s=slot.getBoundingClientRect(),dx=s.left+s.width/2-(r.left+r.width/2),dy=s.top+s.height/2-(r.top+r.height/2);
 el.style.zIndex=5;gsap.timeline({onComplete:done}).to(inn,{y:-34,scale:1.07,rotation:-4,duration:.28,ease:'back.out(2)'}).to(q('.tg',inn),{rotation:18,duration:.2,yoyo:true,repeat:1},'<')
 .to(inn,{motionPath:{path:[{x:dx*.4,y:-60},{x:dx,y:dy}],curviness:1.3},scale:.1,rotation:14,duration:.62,ease:'power2.in'},'>.22')
 .set(slot,{className:'on'}).fromTo(slot,{scale:1.35,rotation:-5},{scale:1,rotation:0,duration:.6,ease:'elastic.out(1.1,.4)',clearProps:'transform'},'<').set(inn,{autoAlpha:0},'<')},
won(el){gsap.from(el.querySelectorAll('.wonh,.lead,.btn'),{y:44,autoAlpha:0,duration:.6,stagger:.08,ease:'back.out(1.6)',clearProps:'all'});gsap.fromTo('#slots li',{y:0},{y:-12,duration:.18,yoyo:true,repeat:1,stagger:.06,ease:'power2.out',clearProps:'transform'})},
tray(im){gsap.fromTo(im,{y:-20,rotation:-5},{y:0,rotation:0,duration:.7,ease:'bounce.out',overwrite:true,clearProps:'transform'})},
word(el){gsap.from(el,{xPercent:-30,autoAlpha:0,duration:.45,ease:'power3.out',clearProps:'all'})},
/* двери выхода открываются, слово уходит на посадку */
gate(g,big,next){const d=qa('.gd i',g),G=g.getBoundingClientRect(),B=big.getBoundingClientRect(),sf=q('.sfx',big);tag(sf);
 gsap.timeline({onComplete:()=>{gsap.set(big,{clearProps:'all'});gsap.to(d,{xPercent:0,duration:.3,ease:'power2.inOut'});next()}})
 .to(d[0],{xPercent:-101,duration:.45,ease:'power3.inOut'},.25).to(d[1],{xPercent:101,duration:.45,ease:'power3.inOut'},'<').fromTo(q('.gd>b',g),{scale:.8},{scale:1.12,duration:.5,ease:'back.out(3)'},'<.1')
 .to(big,{x:G.left+G.width/2-(B.left+big.scrollWidth*.4),y:G.top+G.height*.55-(B.top+B.height/2),scale:.12,autoAlpha:.2,transformOrigin:'40% 50%',duration:.55,ease:'power3.in'},1.5)
 .set(q('.gd>b',g),{clearProps:'transform'})},
/* две гласные сталкиваются, между ними падает подушка */
crash(){const l=q('#cl'),r=q('#cr'),p=q('#cp'),w=p.offsetWidth;gsap.killTweensOf([l,r,p]);
 gsap.timeline().set(p,{y:-260,autoAlpha:0,rotation:-18}).set([l,r],{clearProps:'transform'})
 .fromTo(l,{x:-60},{x:w*.44,duration:.36,ease:'power3.in'},0).fromTo(r,{x:90},{x:-w*.44,duration:.36,ease:'power3.in'},0)
 .to([l,r],{scaleX:.84,duration:.07,yoyo:true,repeat:1}).to(l,{x:-34,rotation:-5,duration:.32,ease:'power3.out'}).to(r,{x:34,rotation:16,duration:.32,ease:'power3.out'},'<')
 .to(p,{y:0,autoAlpha:1,rotation:0,duration:.55,ease:'bounce.out'},'>-.05').to([l,r],{x:0,rotation:0,duration:.35,ease:'power2.in'},'<.3')
 .to(p,{scaleX:.88,scaleY:1.06,duration:.1,yoyo:true,repeat:1}).add(()=>tag(q('#cw .sfx')),'<').set([l,r,p],{clearProps:'transform,opacity,visibility'})},
raystop(){if(window.ray.tw)window.ray.tw.kill()},
twin(b,first){gsap.fromTo(q('.lbl',b),{rotation:-20},{rotation:0,duration:1.3,ease:'elastic.out(1.2,.25)',transformOrigin:'50% 0%',overwrite:true});if(first)gsap.from(q('.tx',b),{x:36,autoAlpha:0,duration:.45,ease:'power3.out',clearProps:'all'})},
ask(z){gsap.from(z.children,{y:18,autoAlpha:0,duration:.35,stagger:.05,ease:'power2.out',clearProps:'all'})},
stamp(e,v){const r=gsap.getProperty(e,'rotation');gsap.fromTo(e,{scale:3.4,autoAlpha:0,rotation:r+26},{scale:1,autoAlpha:1,rotation:r,duration:.3,ease:'power4.in'});gsap.fromTo(v,{y:0},{y:5,duration:.06,delay:.29,yoyo:true,repeat:1,clearProps:'transform'})}
};

/* первый экран: буквы выезжают, как багаж из окна, лента разгоняется */
document.fonts.ready.then(()=>{if(window.SplitText){const s=new SplitText('h1',{type:'words,chars'});gsap.from(s.chars,{x:()=>innerWidth*.6,rotation:()=>gsap.utils.random(-14,20),autoAlpha:0,duration:.9,ease:'back.out(1.15)',stagger:.035,onComplete:()=>s.revert()})}});
gsap.from('.sign',{y:-30,rotationX:-80,transformOrigin:'50% 0%',transformPerspective:700,autoAlpha:0,duration:1,delay:.45,ease:'elastic.out(1,.55)',clearProps:'all'});
window.belt&&belt.kick();

/* заголовки разделов въезжают строками */
document.fonts.ready.then(()=>{if(!window.SplitText)return;qa('main h2, .s-end h2').forEach(h=>{if(h.getBoundingClientRect().top<innerHeight)return;
 ScrollTrigger.create({...once(h,'top 88%'),onEnter:()=>{const s=new SplitText(h,{type:'lines',mask:'lines'});gsap.from(s.lines,{yPercent:105,duration:.75,stagger:.09,ease:'power4.out',onComplete:()=>s.revert()})}})})});

/* мой улетает из начала фразы и становится биркой в хвосте */
qa('.trio li').forEach((r,i)=>{const pre=q('.pre',r),sf=q('.sfx',r);gsap.set(sf,{autoAlpha:0});
 ScrollTrigger.create({...once(r,'top 76%'),onEnter:()=>{const R=r.getBoundingClientRect(),A=pre.getBoundingClientRect(),B=sf.getBoundingClientRect(),f=document.createElement('span');f.className='fl';f.textContent=pre.textContent;r.append(f);
  gsap.set(f,{left:A.left-R.left-8,top:A.top-R.top});
  gsap.timeline({delay:.3+i*.16}).fromTo(f,{scale:0},{scale:1,duration:.25,ease:'back.out(3)'}).to(pre,{autoAlpha:.25,duration:.2},'<')
   .to(f,{motionPath:{path:[{x:(B.left-A.left)*.6+30,y:-46},{x:B.left-A.left+12,y:B.top-A.top+B.height*.3}],curviness:1.4},rotation:360,duration:.75,ease:'power2.inOut'},'>.12')
   .add(()=>{f.remove();tag(sf)}).to(pre,{autoAlpha:1,duration:.4},'>.2')}})});

/* лотки выезжают на ленте досмотра, табло щёлкает */
gsap.from('#trays .tray img',{x:()=>innerWidth*.7,duration:1.1,ease:'power3.out',stagger:.09,clearProps:'transform',scrollTrigger:once('#trays','top 86%')});
ScrollTrigger.create({...once('#board','top 70%'),onEnter:()=>qa('#rows .cl1>span').forEach((s,i)=>FX.flap(s,s.textContent,(i%11)+Math.floor(i/11)*3))});

gsap.from('#gates .gate',{yPercent:60,autoAlpha:0,duration:.6,ease:'back.out(1.4)',stagger:.08,clearProps:'transform,opacity,visibility',scrollTrigger:once('#gates','top 92%')});
ScrollTrigger.create({...once('#crash','top 70%'),onEnter:FX.crash});

/* рамка рентгена сама проезжает по чемодану, пока её не взяли в руки */
{const o={p:104};window.ray.set(100);ScrollTrigger.create({...once('#ray','top 66%'),onEnter:()=>{if(window.ray.used)return;window.ray.tw=gsap.timeline().to(o,{p:4,duration:2.6,ease:'sine.inOut',onUpdate:()=>ray.set(o.p)}).to(o,{p:48,duration:1.3,ease:'power2.inOut',onUpdate:()=>ray.set(o.p)},'>.7')}})}

qa('.twin').forEach((t,i)=>gsap.from(q('img',t),{x:i?120:-120,rotation:i?9:-9,duration:.9,ease:'back.out(1.5)',scrollTrigger:once(t,'top 84%'),onComplete:()=>FX.twin(t,false)}));
gsap.from('.shimg',{rotation:-16,y:130,duration:1.1,ease:'back.out(1.3)',scrollTrigger:once('.sheet','top 70%')});

/* перевес: проблемы падают на весы, цифры растут */
{const li=qa('#kg li'),led=q('#led'),o={v:0};led.textContent='0,0';const put=()=>{led.textContent=o.v.toFixed(1).replace('.',',')};
gsap.from(li,{y:-90,rotation:i=>i%2?5:-5,autoAlpha:0,duration:.75,ease:'bounce.out',stagger:.13,clearProps:'all',scrollTrigger:once('#kg','top 74%')});
ScrollTrigger.create({...once('.scale','top 86%'),onEnter:()=>{const tl=gsap.timeline();[6.2,11.8,17.1,24.6,31.4].forEach(v=>tl.to(o,{v,duration:.32,ease:'back.out(2.6)',onUpdate:put},'>.06').fromTo('.led',{y:0},{y:6,duration:.06,yoyo:true,repeat:1},'<'))}})}

/* ноутбук в лотке едет на досмотр вместе с прокруткой */
gsap.from('.lapimg',{x:()=>Math.min(innerWidth*.55,560),ease:'none',scrollTrigger:{trigger:'.lap',start:'top 100%',end:'top 42%',scrub:.6}});

/* рейс */
if(window.flight){const w={p:0};window.flight(0);gsap.to(w,{p:1,ease:'none',onUpdate:()=>window.flight(w.p),scrollTrigger:{trigger:'#way',start:'top 62%',end:'bottom 66%',scrub:.6}})}
qa('.way li').forEach(l=>gsap.from(l,{x:56,duration:.6,ease:'back.out(1.5)',clearProps:'transform',scrollTrigger:once(l,'top 92%')}));

gsap.from('.tph',{scale:.9,rotation:-5,duration:.9,ease:'back.out(1.5)',scrollTrigger:once('.tpic')});
gsap.from('.cert',{x:120,rotation:26,autoAlpha:0,duration:.9,delay:.25,ease:'back.out(1.4)',scrollTrigger:once('.tpic','top 60%')});
gsap.from('.revs li',{x:200,duration:.8,ease:'power3.out',stagger:.08,clearProps:'transform',scrollTrigger:once('.revs','top 88%')});

/* билет: корешок отрывается, цена впечатывается */
{const wide=matchMedia('(min-width:760px)').matches;gsap.timeline({scrollTrigger:once('#tick','top 74%')}).from('.tk1',{y:wide?0:-60,x:wide?-90:0,autoAlpha:0,duration:.6,ease:'power3.out'}).from('.tk2',{rotation:wide?9:-5,y:wide?-20:40,autoAlpha:0,duration:.8,ease:'elastic.out(1,.6)'},'-.15').from('.sum',{scale:1.8,autoAlpha:0,transformOrigin:'0% 60%',duration:.35,ease:'power4.in'},'-.5').from('.tkr path',{strokeDashoffset:120,x:-24,autoAlpha:0,duration:.6,stagger:.12,ease:'power2.out'},'<').from('.tk1 li svg',{scale:0,transformOrigin:'50% 50%',duration:.4,stagger:.07,ease:'back.out(3)'},'<')}

/* тележка с котом закатывается */
gsap.from('.cart',{x:()=>innerWidth*.7,duration:1.5,ease:'power3.out',scrollTrigger:once('.cart','top 92%')});
});

let rt=0,hh=document.body.offsetHeight;new ResizeObserver(()=>{const h=document.body.offsetHeight;if(Math.abs(h-hh)<2)return;hh=h;clearTimeout(rt);rt=setTimeout(()=>ScrollTrigger.refresh(),180)}).observe(document.body);
addEventListener('load',()=>ScrollTrigger.refresh());
})();
