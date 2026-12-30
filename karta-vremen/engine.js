/* Движок турецкого спряжения: собирает форму по частям и переводит её */
(function(root){
const BACK='aıou', V='aıoueiöü', HARD='fstkçşhp';
const lastV=s=>[...s].reverse().find(c=>V.includes(c));
const I4=s=>({a:'ı','ı':'ı',o:'u',u:'u',e:'i',i:'i','ö':'ü','ü':'ü'})[lastV(s)];
const A2=s=>BACK.includes(lastV(s))?'a':'e';
const endsV=s=>V.includes(s[s.length-1]);
const D=s=>HARD.includes(s[s.length-1])?'t':'d';
const VERBS=[
 {inf:'gelmek',s:'gel',a:'ir',ru:'приходить',now:['иду сюда','идёшь сюда','идёт сюда','идём сюда','идёте сюда','идут сюда'],hab:['прихожу','приходишь','приходит','приходим','приходите','приходят'],proc:['шёл сюда','шли сюда'],ph:['приходил','приходили'],pf:['пришёл','пришли'],fut:['приду','придёшь','придёт','придём','придёте','придут'],ip:'прийти',ii:'приходить'},
 {inf:'gitmek',s:'git',soft:'gid',a:'er',ru:'уходить, идти',now:['иду туда','идёшь туда','идёт туда','идём туда','идёте туда','идут туда'],hab:['хожу туда','ходишь туда','ходит туда','ходим туда','ходите туда','ходят туда'],proc:['шёл туда','шли туда'],ph:['ходил туда','ходили туда'],pf:['ушёл','ушли'],fut:['пойду','пойдёшь','пойдёт','пойдём','пойдёте','пойдут'],ip:'пойти',ii:'идти'},
 {inf:'yapmak',s:'yap',a:'ar',ru:'делать',now:'дела',c:1,pf:['сделал','сделали'],fut:['сделаю','сделаешь','сделает','сделаем','сделаете','сделают'],ip:'сделать',ii:'делать'},
 {inf:'okumak',s:'oku',a:'r',ru:'читать',now:'чита',c:1,pf:['прочитал','прочитали'],fut:['прочитаю','прочитаешь','прочитает','прочитаем','прочитаете','прочитают'],ip:'прочитать',ii:'читать'},
 {inf:'yazmak',s:'yaz',a:'ar',ru:'писать',now:['пишу','пишешь','пишет','пишем','пишете','пишут'],proc:['писал','писали'],pf:['написал','написали'],fut:['напишу','напишешь','напишет','напишем','напишете','напишут'],ip:'написать',ii:'писать'},
 {inf:'içmek',s:'iç',a:'er',ru:'пить',now:['пью','пьёшь','пьёт','пьём','пьёте','пьют'],proc:['пил','пили'],pf:['выпил','выпили'],fut:['выпью','выпьешь','выпьет','выпьем','выпьете','выпьют'],ip:'выпить',ii:'пить'},
 {inf:'yemek',s:'ye',a:'r',futS:'yi',ru:'есть, кушать',now:['ем','ешь','ест','едим','едите','едят'],proc:['ел','ели'],pf:['съел','съели'],fut:['съем','съешь','съест','съедим','съедите','съедят'],ip:'съесть',ii:'есть'},
 {inf:'görmek',s:'gör',a:'ür',ru:'видеть',now:['вижу','видишь','видит','видим','видите','видят'],proc:['видел','видели'],pf:['увидел','увидели'],fut:['увижу','увидишь','увидит','увидим','увидите','увидят'],ip:'увидеть',ii:'видеть'},
 {inf:'almak',s:'al',a:'ır',ru:'брать, покупать',now:['беру','берёшь','берёт','берём','берёте','берут'],proc:['брал','брали'],pf:['взял','взяли'],fut:['возьму','возьмёшь','возьмёт','возьмём','возьмёте','возьмут'],ip:'взять',ii:'брать'},
 {inf:'çalışmak',s:'çalış',a:'ır',ru:'работать',now:'работа',c:1,pf:['поработал','поработали'],fut:['поработаю','поработаешь','поработает','поработаем','поработаете','поработают'],ip:'поработать',ii:'работать'},
 {inf:'beklemek',s:'bekle',a:'r',ru:'ждать',now:['жду','ждёшь','ждёт','ждём','ждёте','ждут'],proc:['ждал','ждали'],pf:['подождал','подождали'],fut:['подожду','подождёшь','подождёт','подождём','подождёте','подождут'],ip:'подождать',ii:'ждать'},
 {inf:'konuşmak',s:'konuş',a:'ur',ru:'говорить',now:['говорю','говоришь','говорит','говорим','говорите','говорят'],proc:['говорил','говорили'],pf:['поговорил','поговорили'],fut:['поговорю','поговоришь','поговорит','поговорим','поговорите','поговорят'],ip:'поговорить',ii:'говорить'},
 {inf:'uyumak',s:'uyu',a:'r',ru:'спать',now:['сплю','спишь','спит','спим','спите','спят'],proc:['спал','спали'],pf:['поспал','поспали'],fut:['посплю','поспишь','поспит','поспим','поспите','поспят'],ip:'поспать',ii:'спать'},
 {inf:'aramak',s:'ara',a:'r',ru:'звонить, искать',now:['звоню','звонишь','звонит','звоним','звоните','звонят'],proc:['звонил','звонили'],pf:['позвонил','позвонили'],fut:['позвоню','позвонишь','позвонит','позвоним','позвоните','позвонят'],ip:'позвонить',ii:'звонить'},
 {inf:'izlemek',s:'izle',a:'r',ru:'смотреть',now:['смотрю','смотришь','смотрит','смотрим','смотрите','смотрят'],proc:['смотрел','смотрели'],pf:['посмотрел','посмотрели'],fut:['посмотрю','посмотришь','посмотрит','посмотрим','посмотрите','посмотрят'],ip:'посмотреть',ii:'смотреть'},
 {inf:'öğrenmek',s:'öğren',a:'ir',ru:'учить, узнавать',now:['учу','учишь','учит','учим','учите','учат'],proc:['учил','учили'],pf:['выучил','выучили'],fut:['выучу','выучишь','выучит','выучим','выучите','выучат'],ip:'выучить',ii:'учить'}
];
VERBS.forEach(v=>{ if(v.c){const r=v.now;v.now=['ю','ешь','ет','ем','ете','ют'].map(e=>r+e);v.proc=[r+'л',r+'ли'];} v.hab=v.hab||v.now; v.ph=v.ph||v.proc; });
const P=['ben','sen','o','biz','siz','onlar'], RP=['я','ты','он','мы','вы','они'];
/* базовые времена и второй слой */
const BASES=['mis','di','yor','ar','acak'], LAYERS=['','di','mis','sa'];
function base(v,t,neg){const s=v.s,seg=[];const soft=v.soft||s;
 if(neg){ if(t==='yor') return [['root',s],['neg','m'+I4(s)],['tense','yor']];
  if(t==='ar') return [['root',s],['neg','m'+A2(s)+'z']];
  const n='m'+A2(s); seg.push(['root',s],['neg',n]); const w=s+n;
  if(t==='di') seg.push(['tense','d'+I4(w)]); if(t==='mis') seg.push(['tense','m'+I4(w)+'ş']); if(t==='acak') seg.push(['tense','y'+A2(w)+'c'+A2(w)+'k']); return seg; }
 if(t==='yor'){ if(endsV(s)){const l=s[s.length-1]; if('ae'.includes(l)){const r=s.slice(0,-1);const h=lastV(r)?I4(r):I4(s);return [['root',r],['tense',h+'yor']];} return [['root',s],['tense','yor']];} return [['root',soft],['tense',I4(s)+'yor']]; }
 if(t==='di') return [['root',s],['tense',D(s)+I4(s)]];
 if(t==='mis') return [['root',s],['tense','m'+I4(s)+'ş']];
 if(t==='acak'){const r=v.futS||soft;return [['root',r],['tense',(endsV(s)?'y':'')+A2(s)+'c'+A2(s)+'k']];}
 if(t==='ar') return [['root',endsV(s)?s:soft],['tense',v.a]];
}
const word=g=>g.map(x=>x[1]).join('');
function kEnd(w,p){return ['m','n','','k','n'+I4(w)+'z','l'+A2(w)+'r'][p];}
function zEnd(w,p){return [I4(w)+'m','s'+I4(w)+'n','',I4(w)+'z','s'+I4(w)+'n'+I4(w)+'z','l'+A2(w)+'r'][p];}
function exists(t,l,q){ if(t==='di'&&l==='mis')return false; if(q&&l==='sa')return false; if(q&&t==='di'&&l==='di')return false; return true;}
function build(v,t,l,p,neg,q){ if(!exists(t,l,q))return null;
 let g=base(v,t,neg); const w0=word(g);
 const addL=(w)=> l==='di'?(endsV(w)?'y':'')+(endsV(w)?'d':D(w))+I4(w): l==='mis'?(endsV(w)?'y':'')+'m'+I4(w)+'ş': (endsV(w)?'y':'')+'s'+A2(w);
 const softK=(gg)=>{const x=gg[gg.length-1]; if(/[ae]k$/.test(x[1])&&x[0]==='tense'&&t==='acak') x[1]=x[1].slice(0,-1)+'ğ'; };
 if(q){ const pl=p===5; if(pl) g.push(['per','l'+A2(w0)+'r']); const w=word(g);
  if(t==='di'&&!l){ if(!pl){const e=kEnd(w,p); if(e)g.push(['per',e]);} g.push(['sp',' '],['q','m'+I4(word(g))]); return g; }
  const m='m'+I4(w); g.push(['sp',' '],['q',m]);
  if(!l){ if(!pl){const e=[`y${I4(w)}m`,'s'+I4(w)+'n','','y'+I4(w)+'z','s'+I4(w)+'n'+I4(w)+'z'][p]; if(e)g.push(['per',e]);} return g; }
  const ls=l==='di'?'yd'+I4(m):'ym'+I4(m)+'ş'; g.push(['lay',ls]); if(!pl){const e=(l==='di'?kEnd:zEnd)(ls,p); if(e)g.push(['per',e]);} return g; }
 if(!l){ if(t==='ar'&&neg){ const a=A2(w0); g=g.map(x=>[...x]); if(p===0){g[1][1]=g[1][1].slice(0,-1);g.push(['per','m']);} else if(p===3){g[1][1]=g[1][1].slice(0,-1);g.push(['per','y'+I4(w0)+'z']);} else {const e=['','s'+I4(w0)+'n','','','s'+I4(w0)+'n'+I4(w0)+'z','l'+a+'r'][p]; if(e)g.push(['per',e]);} return g; }
  const e=(t==='di'?kEnd:zEnd)(w0,p); if(e){ if((p===0||p===3)) softK(g); g.push(['per',e]); } return g; }
 if(p===5){ g.push(['per','l'+A2(w0)+'r']); g.push(['lay',addL(word(g))]); return g; }
 g.push(['lay',addL(w0)]); const w=word(g); const e=(l==='mis'?zEnd:kEnd)(w,p); if(e)g.push(['per',e]); return g;
}
function tr(v,t,l,p,neg,q){ const pr=RP[p], n=neg?'не ':'', i=p>2?1:0; const k=t+(l?'_'+l:'');
 const so=['собираюсь','собираешься','собирается','собираемся','собираетесь','собираются'][p], sol=i?'собирались':'собирался';
 const inf=neg?v.ii:v.ip; let s;
 switch(k){
  case 'yor': s=`${pr} сейчас ${n}${v.now[p]}`;break;
  case 'ar': s=`${pr} обычно ${n}${v.hab[p]}`;break;
  case 'di': s=`${pr} ${n}${v.pf[i]}`;break;
  case 'mis': s=q?`${pr}, говорят, ${n}${v.pf[i]}`:`оказывается, ${pr} ${n}${v.pf[i]}`;break;
  case 'acak': s=`${pr} ${n}${v.fut[p]}`;break;
  case 'yor_di': s=`${pr} в тот момент ${n}${v.proc[i]}`;break;
  case 'ar_di': s=`${pr} раньше ${n}${v.ph[i]}`;break;
  case 'mis_di': s=neg?`${pr} к тому моменту ещё не ${v.pf[i]}`:`${pr} к тому моменту уже ${v.pf[i]}`;break;
  case 'acak_di': s=`${pr} ${n}${sol} ${inf}`;break;
  case 'di_di': s=`${pr} тогда ${n}${v.pf[i]}`;break;
  case 'yor_mis': s=`говорят, ${pr} сейчас ${n}${v.now[p]}`;break;
  case 'ar_mis': s=`говорят, ${pr} обычно ${n}${v.hab[p]}`;break;
  case 'mis_mis': s=`${pr} будто бы ${n}${v.pf[i]}`;break;
  case 'acak_mis': s=`говорят, ${pr} ${n}${v.fut[p]}`;break;
  case 'yor_sa': s=`если ${pr} сейчас ${n}${v.now[p]}`;break;
  case 'ar_sa': s=`если ${pr} ${n}${v.fut[p]}`;break;
  case 'di_sa': s=`если ${pr} ${n}${v.pf[i]}`;break;
  case 'mis_sa': s=neg?`если ${pr} ещё не ${v.pf[i]}`:`если ${pr} уже ${v.pf[i]}`;break;
  case 'acak_sa': s=`если ${pr} ${n}${so} ${inf}`;break; }
 s=s[0].toUpperCase()+s.slice(1); return s+(q?'?':'');
}
root.TR={VERBS,P,RP,BASES,LAYERS,build,word,tr,exists,I4,A2};
if(typeof module!=='undefined')module.exports=root.TR;
})(typeof window!=='undefined'?window:globalThis);
