// Всичко за марката на едно място: ползват го и страниците (build.mjs), и магазинът. Цените са в стотинки евро.
export const BRAND={name:'Сверка',code:'СВ',demo:true,credit:'Примерен проект на Elunex',url:'https://antonioburgov.github.io/sverka-watches/'};
export const BASE=28900,MAX=5;
export const CASE={steel:{n:'Стомана',p:0,c:'#c3c7cb'},gold:{n:'Розово злато',p:4000,c:'#d59d7d'},dark:{n:'Черен',p:3000,c:'#34373b'}};
export const DIAL={sinio:{n:'Син',c:'#12466f'},cherno:{n:'Черен',c:'#17181a'},zeleno:{n:'Зелен',c:'#14553c'},byalo:{n:'Бял',c:'#ebe9e3'}};
export const STRAP={veriga:{n:'Стоманена верижка',p:5000,c:'#aab0b6'},cherna:{n:'Черна кожа',p:0,c:'#1d1d20'},zelena:{n:'Зелена кожа',p:0,c:'#1d4635'},konyak:{n:'Кожа коняк',p:0,c:'#87481f'},pyasak:{n:'Светла кожа',p:0,c:'#cfc8ba'}};
export const TINT={sinio:'#8fb0c6',cherno:'#c2937a',zeleno:'#6b9f85',byalo:'#cfd3d6'};
export const MODELS=[
 {id:'kaliakra',n:'Калиакра',l:'Стомана и море',cfg:'steel-sinio-veriga',t:'Дълбоко синьо, което изсветлява към средата. На стоманена верижка, за всеки ден.'},
 {id:'perperikon',n:'Перперикон',l:'Нощ върху скала',cfg:'gold-cherno-cherna',t:'Черен циферблат в топъл корпус. Върви с костюм, но не го чака.'},
 {id:'strandzha',n:'Странджа',l:'Дъбова сянка',cfg:'gold-zeleno-zelena',t:'Зелено върху зелено. Кожата омеква след първите седмици и остава по мярка.'},
 {id:'pirin',n:'Пирин',l:'Първи сняг',cfg:'dark-byalo-pyasak',t:'Бял циферблат с тъмни знаци. Най-лесният за четене от четирите.'}];
export const parse=id=>{const p=String(id).split('-');return p.length===3&&Object.hasOwn(CASE,p[0])&&Object.hasOwn(DIAL,p[1])&&Object.hasOwn(STRAP,p[2])?{c:p[0],d:p[1],s:p[2]}:null};
export const model=id=>MODELS.find(m=>m.cfg===id);
export const price=id=>{const p=parse(id);return BASE+CASE[p.c].p+STRAP[p.s].p};
export const eur=c=>(c/100).toFixed(2).replace('.',',')+' €';
export const describe=id=>{const p=parse(id);return `${CASE[p.c].n} корпус, ${DIAL[p.d].n.toLowerCase()} циферблат, ${STRAP[p.s].n.toLowerCase()}`.replace('Стомана корпус','Стоманен корпус').replace('Розово злато корпус','Корпус розово злато')};
export const title=id=>model(id)?.n||'Твоята Сверка';
// знаците и стрелките вървят с корпуса; върху черен корпус с тъмен циферблат са стоманени, за да се четат
const mark=p=>p.c==='dark'&&p.d!=='byalo'?'steel':p.c;
export const layers=id=>{const p=parse(id),m=mark(p);return{strap:'strap-'+p.s,dial:'dial-'+p.d,marks:'marks-'+m,h:'h-'+m,m:'m-'+m,s:'s',case:'case-'+p.c}};
const i=(n,k,o='')=>`<img class="${k}" src="assets/w/${n}.webp" alt="" ${/^h|^m$|^s$/.test(k.split(' ')[0])?'width="820" height="820"':'width="1100" height="2024"'} draggable="false" ${o}>`;
export const watch=(id,{cls='',alt='',lazy=false,still=false}={})=>{const L=layers(id),o=lazy?'loading="lazy"':'';
 return `<div class="watch ${cls}" data-w="${id}"${still?' data-still':''} ${alt?`role="img" aria-label="${alt}"`:'aria-hidden="true"'}>${i(L.strap,'strap',o)}${i(L.dial,'dial',o)}${i(L.marks,'marks',o)}<span class="sh">${i(L.h,'h',o)}${i(L.m,'m',o)}${i(L.s,'s',o)}</span>${i(L.h,'h',o)}${i(L.m,'m',o)}${i(L.s,'s',o)}${i(L.case,'case',o)}<span class="gl"></span></div>`};
