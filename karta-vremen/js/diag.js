/* Линия времени для каждого смысла. Коротко: b полоса, d точка, h пунктирная точка, s ряд точек, a дуга, A пунктирная дуга, t отметка, x крест, z молния, l подпись, L подпись выше */
(function(w){
const K={
now:'b292,428;l360,идёт сейчас',period:'b190,530;l360,в эти дни',plan:'d540;a366,522;L552,по плану',feel:'b316,404;l360,чувствую сейчас',repeat:'s60,660,60;l360,снова и снова',always:'b44,676;l360,верно всегда',
ask:'h440;a366,424;L452,прошу об этом',offer:'h440;a366,424;L452,предлагаю',promise:'d540;a366,522;L552,обещаю',maybe:'h540;A366,522;L552,может быть',
point:'d170;l170,сделал сам',seen:'d170;l170,видел своими глазами',chain:'d90;d170;d250;a90,156;a170,236;L170,одно за другим',dated:'t120;d120;L120,1923',just:'d322;l300,только что',
heard:'h150;A166,350;L130,рассказали',trace:'h150;A166,350;L130,вижу следы',surprise:'h150;A166,350;L130,и вдруг узнал',unaware:'h200;A214,350;L170,сам не заметил',praise:'h250;A264,350;L230,вижу результат',tale:'h60;A76,350;L112,давным-давно',
forecast:'h520;A366,502;L540,к тому идёт',order:'d470;a366,452;L484,сделаешь',guess:'h360;l360,наверное',
barpast:'t180;b100,260;L180,вчера в восемь',interrupt:'b90,270;z190;L190,и тут звонок',two:'b90,270;B90,270;L180,два дела сразу',era:'b50,310;l180,те годы',about:'b250,346;a270,350;L270,как раз шёл к этому',
habitpast:'s50,290,48;t316;L170,раньше постоянно',stopped:'s50,240,48;x290;L150,было, но кончилось',wish:'h440;A366,424;L452,хотел бы',wishask:'h440;A366,424;L452,хотели бы?',unreal:'h460;x460;A366,444;L470,если бы',
before:'d90;D260;a90,244;L84,сначала;M270,потом',exp:'h90;h150;h210;D290;L130,ни разу до этого',told:'d150;a166,350;L140,я же говорил',remind:'d70;A86,350;L110,помните?',backstory:'d90;D260;a90,244;L84,ещё раньше;M270,рассказ',
broken:'d100;x270;A114,252;L96,план;M282,сорвалось',schedule:'t100;h270;A114,254;L110,по расписанию',polite:'h360;l360,можно спросить?',almost:'x300;A200,286;L262,чуть было',unreal2:'h250;x250;A100,234;L170,если бы тогда',
ar_sa:'h470;D620;a486,604;L460,если;M632,тогда',yor_sa:'b292,428;D600;a440,584;L350,если сейчас;M612,тогда',di_sa:'h150;D420;a166,404;L140,если уже было;M432,тогда',mis_sa:'h150;D420;A166,404;L140,если, может, уже;M432,тогда',acak_sa:'h540;D380;a524,396;L560,если соберёшься;M372,решай',
heardfuture:'h540;A366,522;L540,говорят, будет',heardhabit:'s60,660,60;l360,говорят, обычно так',doubt:'h360;l360,якобы'};
const Y=122,INK='#17223B';
function svg(k,c){let g='';const T=(x,s,y,col,an)=>`<text class="dl" x="${Math.max(12,Math.min(708,x))}" y="${y}" text-anchor="${x<130?'start':x>600?'end':'middle'}" ${x<130?`dx="-${Math.min(x-12,90)}"`:x>600?`dx="${Math.min(708-x,80)}"`:''} fill="${col}">${s}</text>`;
 for(const p of (K[k]||'').split(';')){const o=p[0],a=p.slice(1),n=a.split(',').map(Number);
  if(o==='b')g+=`<path class="dr" d="M${n[0]},${Y} H${n[1]}" stroke="${c}" stroke-width="26" stroke-linecap="round" pathLength="1"/>`;
  if(o==='B')g+=`<path class="dr" d="M${n[0]},${Y+34} H${n[1]}" stroke="${INK}" stroke-width="16" stroke-linecap="round" pathLength="1"/>`;
  if(o==='d')g+=`<circle class="po" cx="${n[0]}" cy="${Y}" r="17" fill="${c}"/>`;
  if(o==='D')g+=`<circle class="po" cx="${n[0]}" cy="${Y}" r="13" fill="${INK}"/>`;
  if(o==='h')g+=`<circle class="po" cx="${n[0]}" cy="${Y}" r="16" fill="#fff" stroke="${c}" stroke-width="5" stroke-dasharray="7 5.6"/>`;
  if(o==='s')for(let x=n[0];x<=n[1];x+=n[2])g+=`<circle class="po" cx="${x}" cy="${Y}" r="12" fill="${c}"/>`;
  if(o==='t')g+=`<path class="fa" d="M${n[0]},${Y-34} V${Y+26}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  if(o==='x')g+=`<path class="fa" d="M${n[0]-14},${Y-14} l28,28 m0,-28 l-28,28" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  if(o==='z')g+=`<path class="fa" d="M${n[0]+8},${Y-44} l-20,34 h16 l-12,34 l30,-42 h-17 l12,-26 z" fill="#FFC531" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  if(o==='a'||o==='A'){const[s,e]=n,m=(s+e)/2,d=e>s?1:-1;g+=`<path class="${o==='a'?'dr':'fa'}" d="M${s},${Y-22} Q${m},${Y-74} ${e},${Y-24}" fill="none" stroke="${o==='a'?INK:c}" stroke-width="4.5" stroke-linecap="round" ${o==='a'?'pathLength="1"':'stroke-dasharray="3 11"'}/><path class="fa" d="M${e-13*d},${Y-36} L${e},${Y-22} L${e-18*d},${Y-20}" fill="none" stroke="${o==='a'?INK:c}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;}
  if('lLM'.includes(o)){const i=a.indexOf(',');g+=T(+a.slice(0,i),a.slice(i+1),o==='l'?Y-38:Y-66,o==='M'?INK:c);}
 }
 return `<svg class="dg" viewBox="0 0 720 200" role="img" aria-label="Линия времени"><path class="ax" d="M20,${Y} H700" stroke="#B9C3D3" stroke-width="5" stroke-linecap="round"/><path d="M690,${Y-10} l12,10 l-12,10" fill="none" stroke="#B9C3D3" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M360,${Y-15} V${Y+15}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><g class="at"><text x="20" y="${Y+62}">прошлое</text><text x="360" y="${Y+62}" text-anchor="middle">сейчас</text><text x="700" y="${Y+62}" text-anchor="end">будущее</text></g>${g}</svg>`;}
function show(el,k,c){el.innerHTML=svg(k,c);if(!w.gsap||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const dr=el.querySelectorAll('.dr'),po=el.querySelectorAll('.po'),fa=el.querySelectorAll('.fa'),dl=el.querySelectorAll('.dl');
 const t=gsap.timeline({defaults:{ease:'power2.out'}});if(po.length)t.from(po,{scale:0,transformOrigin:'50% 50%',duration:.4,ease:'back.out(2.2)',stagger:.05});if(dr.length)t.fromTo(dr,{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:.6},po.length?'-=.15':0);if(fa.length)t.from(fa,{opacity:0,duration:.35,stagger:.06},'-=.2');if(dl.length)t.from(dl,{opacity:0,y:8,duration:.35},'-=.3');return t;}
w.DIAG={svg,show,K};
})(window);
