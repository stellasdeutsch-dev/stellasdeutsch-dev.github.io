(()=>{const $=s=>document.querySelector(s),L=[...document.querySelectorAll('.pk')],box=$('.hs'),mot=!matchMedia('(prefers-reduced-motion:reduce)').matches;const st=STAGE.mount($('.stage'),'#17223B');let cur=-1,hold=0;
const go=i=>{if(i===cur)return;cur=i;const a=L[i];L.forEach(x=>x.classList.toggle('on',x===a));const c=a.style.getPropertyValue('--c');box.style.setProperty('--ac',c);$('.stage').style.setProperty('--ac',c);$('#hp').innerHTML=a.dataset.ph;$('#hr').textContent=a.dataset.pr;st.play(a.dataset.k);if(mot)gsap.from('#hp',{y:12,opacity:0,duration:.35});};
go(0);L.forEach((a,i)=>{a.addEventListener('mouseenter',()=>{hold=Date.now();go(i);});a.addEventListener('focus',()=>{hold=Date.now();go(i);});});
if(mot)setInterval(()=>{if(document.hidden||Date.now()-hold<9000)return;go((cur+1)%L.length);},7000);
if(window.top===window.self)document.querySelectorAll('[data-top]').forEach(e=>e.hidden=false);})();
