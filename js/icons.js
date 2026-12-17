// Original inline SVG product illustrations — grounded on a shelf shadow,
// with printed labels, highlights and texture so products read as real goods.
const S = (inner) => `<svg class="picon" viewBox="0 0 120 96" role="img" aria-hidden="true">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/>
<stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>
<ellipse cx="60" cy="88" rx="34" ry="5" fill="#7c2d12" opacity=".18"/>
<rect x="14" y="86" width="92" height="4" rx="2" fill="#d6a05a"/>${inner}</svg>`;
const label = (x,y,w,h,fill,text,sub="") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}"/>
<text x="${x+w/2}" y="${y+h/2-1}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff" font-family="system-ui">${text}</text>
${sub?`<text x="${x+w/2}" y="${y+h/2+9}" text-anchor="middle" font-size="6.5" fill="#fff" opacity=".9" font-family="system-ui">${sub}</text>`:""}`;
const bottle = (body,labelFill,text,sub,cap="#b91c1c") => S(`
<rect x="52" y="8" width="16" height="10" rx="2" fill="${cap}"/>
<path d="M50 18h20l4 10v52a6 6 0 0 1-6 6H52a6 6 0 0 1-6-6V28z" fill="${body}"/>
<path d="M50 18h20l4 10v52a6 6 0 0 1-6 6H52a6 6 0 0 1-6-6V28z" fill="url(#g)"/>
<rect x="51" y="30" width="5" height="46" rx="2.5" fill="#fff" opacity=".35"/>
${label(46,44,28,26,labelFill,text,sub)}`);
const pack = (body,band,text,sub) => S(`
<path d="M34 16h52l4 8v56a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V24z" fill="${body}"/>
<path d="M34 16h52l4 8v56a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V24z" fill="url(#g)"/>
<rect x="30" y="16" width="60" height="7" fill="#000" opacity=".12"/>
<rect x="30" y="76" width="60" height="6" fill="#000" opacity=".1"/>
${label(38,38,44,28,band,text,sub)}`);
const box = (body,band,text,sub) => S(`
<path d="M36 22l8-8h44l-8 8z" fill="#000" opacity=".14"/>
<rect x="36" y="22" width="44" height="64" rx="3" fill="${body}"/>
<path d="M80 22l8-8v64l-8 8z" fill="#000" opacity=".16"/>
<rect x="36" y="22" width="44" height="64" rx="3" fill="url(#g)"/>
${label(40,42,36,28,band,text,sub)}`);
const sack = (body,band,text,sub) => S(`
<path d="M42 14h36l6 12c4 18 4 38 0 54a8 8 0 0 1-8 6H44a8 8 0 0 1-8-6c-4-16-4-36 0-54z" fill="${body}"/>
<path d="M42 14h36l6 12c4 18 4 38 0 54a8 8 0 0 1-8 6H44a8 8 0 0 1-8-6c-4-16-4-36 0-54z" fill="url(#g)"/>
<path d="M42 14h36l3 7H39z" fill="#000" opacity=".15"/>
${label(40,42,40,28,band,text,sub)}`);

const ICONS = {
  "beras-5kg": sack("#f5e6c8","#15803d","BERAS","PREMIUM 5kg"),
  "minyak-2l": bottle("#f59e0b","#b45309","MINYAK","2 L","#92400e"),
  "gula-1kg": pack("#ffffff","#db2777","GULA","PASIR 1kg"),
  "mie-5": pack("#facc15","#dc2626","MIE","GORENG ×5"),
  "telur-1kg": S(`<path d="M28 62h64l-6 22H34z" fill="#b45309"/><path d="M28 62h64l-2 8H30z" fill="#92400e"/>
    ${[42,60,78].map(x=>`<ellipse cx="${x}" cy="52" rx="13" ry="17" fill="#fde68a"/><ellipse cx="${x-4}" cy="45" rx="4" ry="7" fill="#fff" opacity=".6"/>`).join("")}
    ${label(44,68,32,14,"#78350f","TELUR","")}`),
  // Kecap manis: near-black sweet soy sauce in a dark brown glass bottle.
  "kecap-600ml": bottle("#2a1206","#7c2d12","KECAP","MANIS","#facc15"),
  "roti": S(`<path d="M30 42c-8-14 6-26 30-26s38 12 30 26v38a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6z" fill="#d97706"/>
    <path d="M38 34c4-8 14-12 22-12" stroke="#fde68a" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${label(40,52,40,24,"#92400e","ROTI","TAWAR")}`),
  "gula-merah": S(`${[0,1,2].map(i=>`<ellipse cx="${44+i*16}" cy="${66-i*12}" rx="17" ry="11" fill="${i%2?"#92400e":"#b45309"}"/><ellipse cx="${38+i*16}" cy="${62-i*12}" rx="6" ry="3" fill="#f59e0b" opacity=".7"/>`).join("")}
    ${label(42,74,36,14,"#78350f","GULA MERAH","")}`),
  "tepung-1kg": pack("#fff7ed","#0369a1","TEPUNG","TERIGU 1kg"),
  "santan": box("#ecfdf5","#059669","SANTAN","200 ml"),
  "kopi-165g": pack("#451a03","#b45309","KOPI","TUBRUK"),
  "teh-25": box("#fef3c7","#15803d","TEH","25 pcs"),
  "susu-1l": box("#eff6ff","#2563eb","SUSU","UHT 1 L"),
  "air-19l": S(`<rect x="52" y="8" width="16" height="8" rx="2" fill="#0369a1"/>
    <path d="M48 16h24l8 14v48a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8V30z" fill="#7dd3fc"/>
    <path d="M40 44h40v34a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8z" fill="#0284c7" opacity=".55"/>
    <rect x="46" y="28" width="6" height="48" rx="3" fill="#fff" opacity=".5"/>
    ${label(44,52,32,20,"#075985","GALON","19 L")}`),
  "sirup": bottle("#dc2626","#7f1d1d","SIRUP","COCO"),
  "sabun-mandi": S(`${[0,1].map(i=>`<rect x="${34+i*10}" y="${30+i*22}" width="52" height="26" rx="4" fill="${i?"#f9a8d4":"#f472b6"}"/><rect x="${34+i*10}" y="${30+i*22}" width="52" height="26" rx="4" fill="url(#g)"/>`).join("")}
    ${label(46,58,36,16,"#9d174d","SABUN","")}`),
  "deterjen-800g": pack("#dbeafe","#1d4ed8","DETERJEN","800 g"),
  "sampo": S(`${[0,1,2].map(i=>`<rect x="${36+i*16}" y="20" width="14" height="62" rx="3" fill="${["#38bdf8","#818cf8","#e879f9"][i]}"/><rect x="${36+i*16}" y="20" width="14" height="8" fill="#000" opacity=".15"/>`).join("")}
    ${label(40,48,40,18,"#1e3a8a","SAMPO","")}`),
  "pasta-gigi": S(`<path d="M44 18h32v14l-6 48a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6l-6-48z" fill="#f8fafc"/>
    <rect x="44" y="18" width="32" height="10" fill="#dc2626"/>
    ${label(44,44,32,26,"#0284c7","PASTA","GIGI")}`),
  "tisu": pack("#f0fdf4","#16a34a","TISU","250 lbr"),
  "lampu-led": S(`<circle cx="60" cy="44" r="26" fill="#fef9c3"/><circle cx="60" cy="44" r="26" fill="url(#g)"/>
    <path d="M48 34a16 16 0 0 1 10-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="50" y="68" width="20" height="6" fill="#a8a29e"/><rect x="52" y="76" width="16" height="5" fill="#78716c"/>
    ${label(46,42,28,16,"#ca8a04","LED 9W","")}`),
  "baterai-aa": S(`${[0,1].map(i=>`<rect x="${42+i*22}" y="22" width="18" height="60" rx="4" fill="#292524"/><rect x="${42+i*22}" y="22" width="18" height="18" fill="#f59e0b"/><rect x="${47+i*22}" y="16" width="8" height="6" fill="#a8a29e"/><text x="${51+i*22}" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="system-ui">AA</text>`).join("")}`),
  "gas-3kg": S(`<rect x="50" y="12" width="20" height="10" rx="3" fill="#166534"/>
    <path d="M38 34c0-8 10-14 22-14s22 6 22 14v38a12 12 0 0 1-12 12H50a12 12 0 0 1-12-12z" fill="#22c55e"/>
    <path d="M38 34c0-8 10-14 22-14s22 6 22 14v38a12 12 0 0 1-12 12H50a12 12 0 0 1-12-12z" fill="url(#g)"/>
    <rect x="44" y="34" width="6" height="40" rx="3" fill="#fff" opacity=".4"/>
    ${label(42,50,36,24,"#14532d","LPG","3 kg")}`),
  "kerupuk": pack("#fff7ed","#ea580c","KERUPUK","UDANG"),
};
export const productIcon = (id) => ICONS[id] || pack("#e7e5e4","#57534e","ITEM","");
