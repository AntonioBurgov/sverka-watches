/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:sverka-watches', ANCHORS = [["header.hd > .bag", "before"]], NAME = 'сверка', AT = [];
const D = {
"Основно меню":"Main menu",
"Меню":"Menu",
"Затвори количката":"Close the cart",
"Затвори менюто":"Close the menu",
"Към съдържанието":"Skip to content",
"Въпроси":"Questions",
"Количка":"Cart",
"Кога пристига?":"When does it arrive?",
"Доставка и връщане":"Delivery and returns",
"Общо":"Total",
"Към поръчката":"Go to checkout",
"Доставка":"Delivery",
"Примерен проект на Elunex. Условията са примерни.":"A sample project by Elunex. The terms are examples.",
"Плащане":"Payment",
"Плащаш на куриера при получаване, в брой или с карта. Онлайн плащане няма.":"You pay the courier on delivery, in cash or by card. There is no online payment.",
"Връщане":"Returns",
"Завърши поръчката си.":"Complete your order.",
"Поръчка":"Order",
"Това е демонстрация. Нищо не се изпраща и не се плаща, а данните остават само в тази страница.":"This is a demo. Nothing is sent and nothing is paid, and your details stay on this page only.",
"За кого е":"Who is it for",
"Име и фамилия":"Full name",
"Телефон":"Phone",
"Куриерът звъни на него.":"The courier will call this number.",
"Къде да пристигне":"Where should it go",
"До офис на куриер":"To a courier office",
"До адрес":"To an address",
"Град или село":"Town or village",
"Офис на куриера":"Courier office",
"Бележка към поръчката (по желание)":"Note for the order (optional)",
"Твоята поръчка":"Your order",
"Поръчай":"Place order",
"С ДДС. Плащаш на куриера, в брой или с карта.":"VAT included. You pay the courier, in cash or by card.",
"Количката е празна.":"Your cart is empty.",
"· {} бр.":"· {} pcs",
"безплатна":"free",
"Напиши име и фамилия.":"Enter your full name.",
"Провери номера: 0888 123 456 или +359…":"Check the number: 0888 123 456 or +359…",
"Напиши телефон за куриера.":"Enter a phone number for the courier.",
"Напиши град или село.":"Enter a town or village.",
"Напиши улица и номер.":"Enter a street and number.",
"Напиши кой офис на куриера.":"Enter the courier office.",
"Улица, номер, вход, етаж":"Street, number, entrance, floor",
"Записваме…":"Saving…",
"Номер":"Number",
"Плащаш на куриера":"You pay the courier",
"Демонстрация: истинска поръчка няма и никой няма да ти звънне.":"This is a demo: there is no real order and nobody will call you.",
"Към началото":"Back to the start",
"{}, поръчката ти е записана.":"{}, your order is in.",
"Примерен проект на Elunex":"A sample project by Elunex",
"Количка, {} {}":"Cart, {} {}",
"По-малко: {}":"Fewer: {}",
"Повече: {}":"More: {}",
"Махни":"Remove",
"Най-много {} в една поръчка":"{} at most in one order",
"Добави в количката":"Add to cart",
"Как се плаща?":"How do I pay?",
"При доставка, на куриера: в брой или с карта.":"On delivery, to the courier: in cash or by card.",
"Модели":"Models",
"Отвътре":"Inside",
"Вода":"Water",
"Гаранция":"Warranty",
"Четири автоматични часовника и още десетки, които сглобяваш сам: корпус, циферблат и каишка.":"Four automatic watches and dozens more that you put together yourself: case, dial and strap.",
"Сверка: автоматични часовници":"Sverka: automatic watches",
"Сверка, начало":"Sverka, home",
"Следващ: Перперикон":"Next: Perperikon",
"Следващ часовник":"Next watch",
"Предишен часовник":"Previous watch",
"Часовникът, разглобен на части: стъкло, стрелки, циферблат, механизъм и корпус":"The watch taken apart: glass, hands, dial, movement and case",
"Стомана":"Steel",
"Розово злато":"Rose gold",
"Черен":"Black",
"Син":"Blue",
"Зелен":"Green",
"Бял":"White",
"Стоманена верижка":"Steel bracelet",
"Черна кожа":"Black leather",
"Зелена кожа":"Green leather",
"Кожа коняк":"Cognac leather",
"Светла кожа":"Light leather",
"Добави Калиакра в количката":"Add Kaliakra to the cart",
"Добави Перперикон в количката":"Add Perperikon to the cart",
"Добави Странджа в количката":"Add Strandzha to the cart",
"Добави Пирин в количката":"Add Pirin to the cart",
"Сглоби свой":"Build your own",
"Часовници":"Watches",
"Калиакра":"Kaliakra",
"Стомана и море":"Steel and sea",
"Перперикон":"Perperikon",
"Нощ върху скала":"Night over rock",
"Странджа":"Strandzha",
"Дъбова сянка":"Oak shade",
"Пирин":"Pirin",
"Първи сняг":"First snow",
"Виж отвътре":"See inside",
"Тиктака, защото се движиш.":"It ticks because you move.",
"Стъкло":"Glass",
"Сапфир. Ключовете в джоба не го драскат.":"Sapphire. The keys in your pocket won’t scratch it.",
"Стрелки":"Hands",
"Часът и минутите с ръб по средата, секундите в жълто.":"Hours and minutes with a ridge down the middle, seconds in yellow.",
"Циферблат":"Dial",
"Знаците са отделни метални пластини, не боя.":"The markers are separate metal plates, not paint.",
"Механизъм":"Movement",
"Навива се от движението на ръката. Батерия няма.":"It winds from the motion of your arm. There is no battery.",
"Корпус":"Case",
"41 мм, дебел 11 мм. Издържа плуване.":"41 mm, 11 mm thick. Fine for swimming.",
"Розово злато, плюс 40,00 €":"Rose gold, plus €40.00",
"Черен, плюс 30,00 €":"Black, plus €30.00",
"Каишка":"Strap",
"Стоманена верижка, плюс 50,00 €":"Steel bracelet, plus €50.00",
"Твоята Сверка":"Your Sverka",
"Четирите модела":"The four models",
"Дълбоко синьо, което изсветлява към средата. На стоманена верижка, за всеки ден.":"Deep blue that lightens towards the centre. On a steel bracelet, for every day.",
"Черен циферблат в топъл корпус. Върви с костюм, но не го чака.":"A black dial in a warm case. It goes with a suit, but doesn’t wait for one.",
"Зелено върху зелено. Кожата омеква след първите седмици и остава по мярка.":"Green on green. The leather softens after the first weeks and takes your shape.",
"Бял циферблат с тъмни знаци. Най-лесният за четене от четирите.":"A white dial with dark markers. The easiest of the four to read.",
"Преди да го сложиш":"Before you put it on",
"Поръчките до обяд тръгват същия ден. Часовник, който си сглобил сам, тръгва до три работни дни.":"Orders placed before noon leave the same day. A watch you put together yourself leaves within three working days.",
"Спира ли, ако не го нося?":"Does it stop if I don’t wear it?",
"Да, след около 40 часа. Навиваш го с двайсетина завъртания на коронката, сверяваш го и продължава.":"Yes, after about 40 hours. Wind it with some twenty turns of the crown, set the time and it goes on.",
"Мога ли да сменя каишката?":"Can I change the strap?",
"Да. Освобождава се с пръсти, без инструмент.":"Yes. It comes off with your fingers, no tools.",
"А ако не ми хареса?":"What if I don’t like it?",
"Имаш 14 дни да го върнеш, без да обясняваш защо.":"You have 14 days to return it without giving a reason.",
"Точно е":"The time is",
"Всички часовници на тази страница показват твоя час.":"All the watches on this page show your time.",
"© 2026 Сверка":"© 2026 Sverka",
"Примерен проект на Elunex. Марката, цените и характеристиките са измислени.":"A sample project by Elunex. The brand, the prices and the specifications are made up.",
"С ДДС. Доставката е безплатна.":"VAT included. Delivery is free.",
"Срокове за доставка, връщане и гаранция.":"Delivery times, returns and warranty.",
"Доставка и връщане: Сверка":"Delivery and returns: Sverka",
"Безплатна е за цялата страна, до офис на куриер или до адрес. Поръчките до обяд тръгват същия ден, а сглобените от теб часовници до три работни дни.":"Free across the country, to a courier office or an address. Orders placed before noon leave the same day, and watches you put together leave within three working days.",
"Имаш 14 дни да върнеш часовника, без да обясняваш защо. Връщаме цената до 14 дни, след като го получим.":"You have 14 days to return the watch without giving a reason. We refund the price within 14 days of receiving it.",
"Две години за механизма и корпуса. Каишката и драскотините от носене не влизат в нея.":"Two years for the movement and the case. The strap and scratches from wear are not covered.",
"Дълбоко синьо, което изсветлява към средата. На стоманена верижка, за всеки ден. 339,00 €.":"Deep blue that lightens towards the centre. On a steel bracelet, for every day. €339.00.",
"Калиакра: Сверка":"Kaliakra: Sverka",
"Калиакра: Стоманен корпус, син циферблат, стоманена верижка":"Kaliakra: steel case, blue dial, steel bracelet",
"Калиакра отпред, показва часа в момента":"Kaliakra from the front, showing the time now",
"Смени каишката или корпуса":"Change the strap or the case",
"С ДДС и безплатна доставка. Плащаш на куриера.":"VAT and delivery included. You pay the courier.",
"Какво носиш на ръката си":"What’s on your wrist",
"Стомана, 41 мм":"Steel, 41 mm",
"Дебелина":"Thickness",
"11 мм":"11 mm",
"Сапфирено":"Sapphire",
"Автоматичен, запас 40 часа":"Automatic, 40-hour reserve",
"50 м, става за плуване":"50 m, fine for swimming",
"2 години":"2 years",
"Другите три":"The other three",
"Черен циферблат в топъл корпус. Върви с костюм, но не го чака. 329,00 €.":"A black dial in a warm case. It goes with a suit, but doesn’t wait for one. €329.00.",
"Перперикон: Сверка":"Perperikon: Sverka",
"Перперикон: Корпус розово злато, черен циферблат, черна кожа":"Perperikon: rose gold case, black dial, black leather",
"Перперикон отпред, показва часа в момента":"Perperikon from the front, showing the time now",
"Розово злато, 41 мм":"Rose gold, 41 mm",
"Бял циферблат с тъмни знаци. Най-лесният за четене от четирите. 319,00 €.":"A white dial with dark markers. The easiest of the four to read. €319.00.",
"Пирин: Сверка":"Pirin: Sverka",
"Пирин: Черен корпус, бял циферблат, светла кожа":"Pirin: black case, white dial, light leather",
"Пирин отпред, показва часа в момента":"Pirin from the front, showing the time now",
"Черен, 41 мм":"Black, 41 mm",
"Поръчка: Сверка":"Order: Sverka",
"Зелено върху зелено. Кожата омеква след първите седмици и остава по мярка. 329,00 €.":"Green on green. The leather softens after the first weeks and takes your shape. €329.00.",
"Странджа: Сверка":"Strandzha: Sverka",
"Странджа: Корпус розово злато, зелен циферблат, зелена кожа":"Strandzha: rose gold case, green dial, green leather",
"Странджа отпред, показва часа в момента":"Strandzha from the front, showing the time now",
"Няма какво да поръчаш още.":"There’s nothing to order yet.",
"Избери модел или сглоби свой часовник.":"Choose a model or put together your own watch.",
"Виж часовниците":"See the watches",
"Сверено.":"All set.",
"Сверка":"Sverka",
"СВ":"SV",
"{} корпус, {} циферблат, {}":"{} case, {} dial, {}",
"Стомана корпус":"Steel case",
"Стоманен корпус":"Steel case",
"Розово злато корпус":"Rose gold case",
"Корпус розово злато":"Rose gold case",
"Следващ: {}":"Next: {}",
"часовник":"watch",
"часовника":"watches",
"{}: добавен в количката.":"{}: added to the cart.",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
", поръчката ти е записана.":", your order is in.",
"По-малко:":"Fewer:",
"Повече:":"More:",
"Следващ:":"Next:",
": добавен в количката.":": added to the cart."
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
@media (max-width:374px){header.hd{gap:10px}:root button.lang-sw.lang-sw{margin-inline:-4px}}`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();
