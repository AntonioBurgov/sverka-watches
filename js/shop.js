import {MAX,parse,price,eur,describe,title,watch} from './data.js';
import {live,calm} from './clock.js';
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.remove('nojs');
const ico=(d,s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const KEY='sverka-cart';let cart=[];
const read=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'[]'),seen=new Set;cart=Array.isArray(a)?a.filter(x=>x&&typeof x.id==='string'&&parse(x.id)&&x.q>0&&!seen.has(x.id)&&seen.add(x.id)).map(x=>({id:x.id,q:Math.min(MAX,Math.floor(x.q)||1)})):[]}catch{cart=[]}};read();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart))}catch{}draw();document.dispatchEvent(new Event('cart'))};
export const items=()=>cart.map(x=>({...x,price:price(x.id),title:title(x.id),sub:describe(x.id)}));
export const total=()=>items().reduce((a,x)=>a+x.price*x.q,0);
export const clear=()=>{cart=[];save()};
export const put=id=>{const x=cart.find(x=>x.id===id);if(x)x.q=Math.min(MAX,x.q+1);else cart.push({id,q:1});save()};
const set=(id,q)=>{cart=q<=0?cart.filter(x=>x.id!==id):cart.map(x=>x.id===id?{...x,q:Math.min(MAX,q)}:x);save()};
export const once=b=>b._busy?false:(b._busy=true,setTimeout(()=>b._busy=false,900),true);
addEventListener('storage',e=>{if(e.key===KEY){read();draw();document.dispatchEvent(new Event('cart'))}});
export const thumb=id=>`<span class="th">${watch(id,{still:true})}</span>`;
const dlg=$('#cart');
function draw(){const n=cart.reduce((a,x)=>a+x.q,0);$$('.cn').forEach(e=>e.textContent=n);$$('.bag').forEach(b=>b.setAttribute('aria-label',`Количка, ${n} ${n===1?'часовник':'часовника'}`));if(!dlg)return;
  $('.items',dlg).innerHTML=n?items().map(x=>`<li data-id="${x.id}">${thumb(x.id)}<div class="tx"><b>${x.title}</b><small>${x.sub}</small>${x.q>=MAX?`<small class="mx">Най-много ${MAX} в една поръчка</small>`:''}</div><span class="pr">${eur(x.price*x.q)}</span><div class="st"><button data-d="-1" aria-label="По-малко: ${x.title}">${ico('M6 12h12')}</button><output>${x.q}</output><button data-d="1" aria-label="Повече: ${x.title}" ${x.q>=MAX?'disabled':''}>${ico('M6 12h12M12 6v12')}</button></div><button class="rm" data-rm>Махни</button></li>`).join(''):`<li class="empty"><b>Количката е празна.</b><p>Избери модел или сглоби свой часовник.</p><a class="btn" href="index.html#sglobi" data-close>Сглоби свой</a></li>`;
  $('footer',dlg).hidden=!n;$('.sub',dlg).textContent=eur(total())}
export const openCart=()=>{if(dlg&&!dlg.open)dlg.showModal()};
dlg?.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))return dlg.close();const li=e.target.closest('[data-id]'),b=e.target.closest('button');if(!li||!b)return;const id=li.dataset.id,x=cart.find(x=>x.id===id),d=b.dataset.d;if(!x)return;set(id,d?x.q+ +d:0);
  const s=$(`[data-id="${id}"] ${d?`[data-d="${d}"]`:'[data-rm]'}`,dlg);(s&&!s.disabled?s:$('.x',dlg)).focus({preventScroll:true})});
$$('.bag').forEach(b=>b.addEventListener('click',openCart));
const menu=$('#menu');$('.burger')?.addEventListener('click',()=>menu.showModal());menu?.addEventListener('click',e=>{if(e.target===menu||e.target.closest('a,[data-close]'))menu.close()});
export const add=id=>{put(id);$('#live').textContent='';requestAnimationFrame(()=>$('#live').textContent=`${title(id)}: добавен в количката.`);openCart()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b&&once(b))add(b.dataset.add)});
draw();live(document);
const tz=$$('[data-now]');if(tz.length){const f=()=>{const d=new Date;tz.forEach(e=>{const t=d.toLocaleTimeString('bg-BG',{hour:'2-digit',minute:'2-digit',hour12:false}).replace(/ ?ч\.?$/,'');if(e.textContent!==t)e.textContent=t});setTimeout(f,1000-d.getMilliseconds())};f()}
