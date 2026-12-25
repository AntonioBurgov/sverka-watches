// Стрелките: сверяват се с часа на посетителя и после вървят сами (без работа за процесора: само завъртане).
export const calm=matchMedia('(prefers-reduced-motion:reduce)');
const P={h:43200,m:3600,s:60},DEMO={h:304,m:50,s:175};
export const now=()=>{const d=new Date;return d.getHours()*3600+d.getMinutes()*60+d.getSeconds()+d.getMilliseconds()/1000};
const kind=e=>e.classList.contains('h')?'h':e.classList.contains('m')?'m':'s';
const hands=w=>[...w.querySelectorAll('.h,.m,.s')];
const run=e=>{const k=kind(e);e._a?.cancel();const a=e._a=e.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:P[k]*1000,iterations:Infinity,easing:k==='s'?`steps(${calm.matches?60:480})`:'linear'});a.startTime=document.timeline.currentTime-now()*1000};
export const start=w=>hands(w).forEach(run);
const stop=w=>hands(w).forEach(e=>{e._a?.cancel();e._a=null});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.target._hold)return;x.isIntersecting?start(x.target):stop(x.target)}),{rootMargin:'20%'});
export const live=root=>root.querySelectorAll('[data-w]:not([data-still])').forEach(w=>io.observe(w));
// „сверяване": от 10:08 до истинския час
export function sync(w,ms=1700){if(calm.matches)return start(w);w._hold=true;const t=now()+ms/1000;
  Promise.all(hands(w).map(e=>{const k=kind(e);let to=(t%P[k])/P[k]*360,from=DEMO[k];while(to<from)to+=360;if(k==='m')to+=360;return e.animate([{transform:`rotate(${from}deg)`},{transform:`rotate(${to}deg)`}],{duration:ms,easing:'cubic-bezier(.6,0,.15,1)',fill:'forwards'})}).map(a=>a.finished.then(()=>a))).then(as=>{w._hold=false;start(w);as.forEach(a=>a.cancel())}).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)document.querySelectorAll('[data-w]').forEach(w=>{if(w.querySelector('.s')?._a)start(w)})});
