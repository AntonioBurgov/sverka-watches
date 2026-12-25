// Печатът върху циферблата (име, минутна скала) като картинка за Blender: node tools/print.mjs -> render/print.png
import {writeFileSync,mkdirSync} from 'node:fs';import {join} from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';import {chrome,wait} from './chrome.mjs';
const R=join(fileURLToPath(import.meta.url),'../..');mkdirSync(R+'/render',{recursive:true});
const S=2400,c=S/2,k=c;let t='';
for(let i=0;i<240;i++){const a=i*1.5*Math.PI/180,m=i%4===0,r1=k*.955,r0=k*(m?.92:.938);if(i%20===0)continue;t+=`<path d="M${c+r0*Math.sin(a)} ${c-r0*Math.cos(a)}L${c+r1*Math.sin(a)} ${c-r1*Math.cos(a)}" stroke="#fff" stroke-width="${m?5:3}"/>`}
const html=`<!doctype html><meta charset="utf-8"><style>@font-face{font-family:O;src:url(../assets/fonts/oranienbaum-cyrillic-400-normal.woff2)}@font-face{font-family:S;font-weight:1 1000;src:url(../assets/fonts/sofia-sans-cyrillic-wght-normal.woff2)}body{margin:0;background:#000}</style>
<svg width="${S}" height="${S}" xmlns="http://www.w3.org/2000/svg" fill="#fff" text-anchor="middle"><rect width="${S}" height="${S}" fill="#000"/>${t}
<text x="${c}" y="${c-k*.36}" font-family="O" font-size="170" letter-spacing="16">СВЕРКА</text>
<text x="${c}" y="${c+k*.46}" font-family="S" font-weight="500" font-size="54" letter-spacing="14">АВТОМАТИК</text>
<text x="${c}" y="${c+k*.53}" font-family="S" font-weight="500" font-size="44" letter-spacing="8">50 М</text></svg>`;
writeFileSync(R+'/render/print.html',html);
const b=await chrome(),g=await b.newPage();await g.setViewport({width:S,height:S});await g.goto(pathToFileURL(R+'/render/print.html').href);await g.evaluate(()=>document.fonts.ready);await wait(300);await g.screenshot({path:R+'/render/print.png'});await b.close();console.log('render/print.png');
