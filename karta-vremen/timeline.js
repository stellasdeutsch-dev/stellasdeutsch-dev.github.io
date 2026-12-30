/* Линия времени: одна схема на каждую форму */
(function(root){
const INK='#17223B',MUT='#5A6680',COL={mis:'#D96B00',di:'#C8102E',yor:'#007F90',ar:'#243F8F',acak:'#9C2F8C'};
const Y=128,NOW=360;
const txt=(x,y,s,o={})=>`<text class="${o.k||'lab'}" x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||19}" font-weight="${o.w||600}" fill="${o.c||INK}">${s}</text>`;
const dot=(x,c,o={})=>`<circle class="${o.k||'pop'}" cx="${x}" cy="${Y}" r="${o.r||13}" fill="${o.h?'#fff':c}" stroke="${c}" stroke-width="5" ${o.d?'stroke-dasharray="6 5"':''}/>`;
const seg=(a,b,c)=>`<line class="draw" x1="${a}" y1="${Y}" x2="${b}" y2="${Y}" stroke="${c}" stroke-width="20" stroke-linecap="round" pathLength="1"/>`;
const arc=(a,b,c,o={})=>{const m=(a+b)/2,h=Y-(o.h||58);return `<path class="${o.d?'fade':'draw'}" d="M${a},${Y-18} Q${m},${h} ${b},${Y-20}" fill="none" stroke="${c}" stroke-width="4" ${o.d?'stroke-dasharray="4 9" stroke-linecap="round"':'pathLength="1"'}/><path class="fade" d="M${b-9},${Y-32} L${b+1},${Y-18} L${b-15},${Y-19}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;};
const bubble=(x,y,s,c)=>{const w=s.length*10.5+30;return `<g class="fade bub"><path d="M${x-w/2+10},${y-34} h${w-20} a10,10 0 0 1 10,10 v14 a10,10 0 0 1 -10,10 h${-(w/2-18)} l-8,12 l-8,-12 h${-(w/2-14)} a10,10 0 0 1 -10,-10 v-14 a10,10 0 0 1 10,-10 z" fill="${c}"/>${txt(x,y-11,s,{c:'#fff',w:700})}</g>`;};
function figure(k){const b=k.split('_')[0],c=COL[b]||INK;let g='';
 switch(k){
 case 'yor': return seg(292,428,c)+txt(NOW,Y-28,'идёт прямо сейчас',{c,w:750});
 case 'makta': return seg(292,428,COL.yor)+txt(NOW,Y-28,'идёт, официальным тоном',{c:COL.yor,w:750});
 case 'ar': for(let x=60;x<=660;x+=60)g+=dot(x,c,{r:10});return g+txt(NOW,Y-34,'повторяется, верно всегда',{c,w:750});
 case 'di': return dot(170,c,{r:15})+txt(170,Y-32,'я видел, я уверен',{c,w:750});
 case 'mis': return dot(150,c,{r:15,h:1,d:1})+arc(168,NOW-6,c,{d:1})+txt(128,Y-46,'случилось без меня',{c,w:750})+bubble(NOW,Y-40,'узнал сейчас',c);
 case 'acak': return dot(560,c,{r:15})+arc(NOW+8,544,c)+txt(578,Y-46,'ещё впереди',{c,w:750});
 case 'yor_di': return seg(105,255,c)+`<line class="fade" x1="180" y1="${Y-38}" x2="180" y2="${Y+18}" stroke="${INK}" stroke-width="4"/>`+txt(180,Y-48,'вчера в восемь процесс шёл',{c,w:750});
 case 'ar_di': for(let x=50;x<=270;x+=44)g+=dot(x,c,{r:10});return g+`<line class="fade" x1="302" y1="${Y-20}" x2="302" y2="${Y+20}" stroke="${INK}" stroke-width="5"/>`+txt(160,Y-34,'раньше повторялось',{c,w:750})+txt(302,Y-32,'всё',{w:750});
 case 'mis_di': return dot(95,c,{r:15})+dot(262,INK,{r:11})+arc(110,250,c)+txt(84,Y-42,'сначала',{c,w:750})+txt(274,Y-42,'потом',{w:750});
 case 'acak_di': return dot(110,c,{r:12})+arc(122,262,c,{d:1})+dot(272,c,{r:14,h:1,d:1})+`<path class="fade" d="M262,${Y-10} l20,20 M282,${Y-10} l-20,20" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`+txt(96,Y-42,'план',{c,w:750})+txt(296,Y-46,'вышло иначе',{w:750});
 case 'di_di': return dot(90,c,{r:15})+txt(110,Y-34,'было дело, давно',{c,w:750});
 case 'yor_mis': return seg(292,428,c)+bubble(NOW,Y-38,'говорят, сейчас идёт',c);
 case 'ar_mis': for(let x=60;x<=660;x+=60)g+=dot(x,c,{r:10,h:1});return g+bubble(NOW,Y-38,'говорят, обычно так',c);
 case 'mis_mis': return dot(150,c,{r:15,h:1,d:1})+arc(168,NOW-6,c,{d:1})+bubble(NOW,Y-40,'якобы, не верится',c);
 case 'acak_mis': return dot(560,c,{r:15,h:1,d:1})+arc(NOW+8,544,c,{d:1})+bubble(NOW-90,Y-46,'говорят, будет',c);
 case 'yor_sa': return seg(292,428,c)+arc(440,590,INK)+dot(600,INK,{r:11})+txt(NOW,Y-28,'если сейчас идёт',{c,w:750})+txt(632,Y-42,'тогда',{w:750});
 case 'ar_sa': return dot(470,c,{r:15,h:1})+arc(486,600,INK)+dot(612,INK,{r:11})+txt(452,Y-42,'если',{c,w:750})+txt(636,Y-42,'тогда',{w:750});
 case 'di_sa': return dot(170,c,{r:15,h:1})+arc(186,NOW+40,INK)+dot(NOW+52,INK,{r:11})+txt(150,Y-46,'если случилось',{c,w:750})+txt(NOW+76,Y-42,'тогда',{w:750});
 case 'mis_sa': return dot(170,c,{r:15,h:1,d:1})+arc(186,NOW+40,INK)+dot(NOW+52,INK,{r:11})+txt(140,Y-46,'если уже случилось',{c,w:750})+txt(NOW+76,Y-42,'тогда',{w:750});
 case 'acak_sa': return dot(520,c,{r:15,h:1})+arc(504,NOW+8,INK)+dot(NOW,INK,{r:11})+txt(580,Y-42,'если собираешься',{c,w:750})+txt(NOW-40,Y-46,'решай сейчас',{w:750});
 case 'olacak': return dot(470,COL.mis,{r:15})+dot(620,INK,{r:11})+arc(486,608,COL.mis)+txt(448,Y-44,'уже готово',{c:COL.mis,w:750})+txt(640,Y-42,'к сроку',{w:750});
 } return '';}
function timeline(k,o={}){return `<svg class="tl" viewBox="0 0 720 196" role="img" aria-label="Линия времени" ${o.attr||''}>
<path d="M334,0 C326,40 338,80 330,120 S338,170 332,196 L388,196 C394,160 382,120 390,86 S384,30 388,0 Z" fill="#D9EEF4"/>
<line x1="24" y1="${Y}" x2="690" y2="${Y}" stroke="${INK}" stroke-width="4"/><path d="M682,${Y-10} L698,${Y} L682,${Y+10}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<line x1="${NOW}" y1="${Y-12}" x2="${NOW}" y2="${Y+12}" stroke="${INK}" stroke-width="4"/>
${figure(k)}
${txt(26,Y+48,'прошлое',{a:'start',c:MUT,k:'ax'})}${txt(NOW,Y+48,'сейчас',{c:MUT,k:'ax'})}${txt(694,Y+48,'будущее',{a:'end',c:MUT,k:'ax'})}</svg>`;}
root.TL={timeline,COL,INK};
if(typeof module!=='undefined')module.exports=root.TL;
})(typeof window!=='undefined'?window:globalThis);
