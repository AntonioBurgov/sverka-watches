import {steps} from './steps.js';
import {$,$$,add,once} from './shop.js';
import {MODELS,CASE,DIAL,STRAP,TINT,parse,price,eur,title,layers} from './data.js';
import {sync,calm} from './clock.js';
/* --- първи екран --- */
const hero=$('.hero'),W=$$('.ring .watch',hero),T=$$('.say',hero),N=W.length;let cur=0,busy=false;
const place=(quiet)=>W.forEach((w,i)=>{const p=(i-cur+N)%N,old=w.dataset.p,far=(old==='3'&&p===2)||(old==='2'&&p===3);if(quiet||far)w.classList.add('jump');w.dataset.p=p;if(quiet||far){void w.offsetWidth;w.classList.remove('jump')}});
function go(to){to=(to+N)%N;if(to===cur||busy)return;busy=true;setTimeout(()=>busy=false,calm.matches?50:650);const back=(cur-to+N)%N===1;cur=to;hero.classList.toggle('back',back);
  hero.style.setProperty('--c',TINT[parse(MODELS[cur].cfg).d]);place();T.forEach((t,i)=>{t.classList.toggle('on',i===cur);t.inert=i!==cur});
  $('.cta',hero).dataset.add=MODELS[cur].cfg;$('.ct b',hero).textContent=cur+1;$('.next',hero).setAttribute('aria-label',`Следващ: ${MODELS[(cur+1)%N].n}`);$('#live').textContent=`${MODELS[cur].n}, ${eur(price(MODELS[cur].cfg))}`}
place(true);T.forEach((t,i)=>t.inert=i!==0);
$$('[data-go]',hero).forEach(b=>b.addEventListener('click',()=>go(cur+ +b.dataset.go)));
hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
let sx=null,sy;hero.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY});addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;if(Math.abs(d)>50&&Math.abs(d)>1.5*Math.abs(e.clientY-sy))go(cur+(d<0?1:-1));sx=null});addEventListener('pointercancel',()=>sx=null);
const first=W[0];Promise.all($$('img',first).map(i=>i.decode().catch(()=>{}))).then(()=>{hero.classList.add('in');sync(first)});
/* --- отвътре: кадрите се движат със скрола --- */
const X=$('.inside'),cv=$('canvas',X),cx=cv.getContext('2d'),NF=60,fr=Array(NF),parts=$$('.parts li',X);let shown=-1,want=0,asked=false;
const load=i=>new Promise(ok=>{const im=new Image;im.onload=()=>{fr[i]=im;ok();paint()};im.onerror=ok;im.src=`assets/x/${String(i).padStart(2,'0')}.webp`});
const paint=()=>{let i=want;while(i>0&&!fr[i])i--;if(!fr[i]||i===shown)return;shown=i;cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(fr[i],0,0,cv.width,cv.height)};
async function all(){if(asked)return;asked=true;if(calm.matches)return load(NF-1);await load(0);for(const st of [8,4,2,1]){const q=[];for(let i=0;i<NF;i+=st)if(!fr[i])q.push(i);for(let k=0;k<q.length;k+=6)await Promise.all(q.slice(k,k+6).map(load))}}
new IntersectionObserver(([e])=>e.isIntersecting&&all(),{rootMargin:'120%'}).observe(X);
function onX(){const b=X.getBoundingClientRect(),t=calm.matches?1:Math.max(0,Math.min(1,-b.top/(b.height-innerHeight)));want=calm.matches?NF-1:Math.round(Math.min(1,t/.9)*(NF-1));paint();parts.forEach((p,i)=>p.classList.toggle('on',t>.1+i*.13))}
addEventListener('scroll',onX,{passive:true});addEventListener('resize',onX);onX();if(calm.matches)parts.forEach(p=>p.classList.add('on'));
/* --- сглоби свой --- */
const F=$('#build'),V=$('.own .watch');
const load1=(im,n)=>{const src=`assets/w/${n}.webp`;if(im.getAttribute('src')===src)return;const t=new Image;t.src=src;im._w=src;(t.decode?t.decode():Promise.resolve()).catch(()=>{}).then(()=>{if(im._w!==src)return;im.src=src;if(!calm.matches&&!/^[hms](-|$)/.test(n))im.animate([{opacity:.0},{opacity:1}],{duration:260,easing:'ease-out'})})};
const upd=()=>{const g=n=>F.elements[n].value,id=`${g('c')}-${g('d')}-${g('s')}`,L=layers(id);for(const k of ['strap','dial','marks','h','m','s','case'])$$('.'+k,V).forEach(im=>load1(im,L[k]));
  $('.own').style.setProperty('--c',TINT[g('d')]);$('.own .nm').textContent=title(id);$('.own .cost').textContent=eur(price(id));$('.own [data-add]').dataset.add=id;
  for(const [n,o] of [['c',CASE],['d',DIAL],['s',STRAP]])$(`[data-v=${n}]`,F).textContent=o[g(n)].n;V.dataset.w=id};
const q=parse(new URLSearchParams(location.search).get('c')||'');if(q){F.elements.c.value=q.c;F.elements.d.value=q.d;F.elements.s.value=q.s}
F.addEventListener('change',upd);F.addEventListener('submit',e=>e.preventDefault());upd();
/* --- показва секциите веднъж --- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.25});$$('.lines').forEach(e=>io.observe(e));
// един скрол, цялата анимация
steps(X,{ms:2500});
