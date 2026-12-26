/* 主角配件目錄，以及依裝備組合出來的地圖勇者與頭像。 */
(function(){
'use strict';
const SLOTS=[
  {id:'hair',name:'髮型'},
  {id:'head',name:'頭飾'},
  {id:'clothes',name:'衣服'},
  {id:'cloak',name:'披風'},
  {id:'mount',name:'座騎'}
];
const ITEMS=[
  {id:'hair-pony',slot:'hair',name:'棕色馬尾',price:0,level:1,hp:0,color:'#6a4536'},
  {id:'hair-gold',slot:'hair',name:'金黃短髮',price:24,level:1,hp:0,color:'#f0d48a'},
  {id:'hair-black',slot:'hair',name:'烏黑短髮',price:24,level:1,hp:0,color:'#2c2434'},
  {id:'hair-brown',slot:'hair',name:'棕色短髮',price:24,level:1,hp:0,color:'#8a5432'},
  {id:'hair-twin',slot:'hair',name:'雙馬尾',price:48,level:1,hp:0,color:'#7a8fe8'},
  {id:'hair-curl',slot:'hair',name:'小捲髮',price:56,level:1,hp:0,color:'#e08962'},
  {id:'head-none',slot:'head',name:'不戴頭飾',price:0,level:1,hp:0},
  {id:'head-bow',slot:'head',name:'粉蝴蝶結',price:0,level:1,hp:0,color:'#f4a7c4'},
  {id:'head-cap',slot:'head',name:'探險帽',price:36,level:1,hp:0,color:'#e2b56a'},
  {id:'head-star',slot:'head',name:'星星髮夾',price:32,level:1,hp:0,color:'#ffe08a'},
  {id:'head-crown',slot:'head',name:'小皇冠',price:80,level:1,hp:0,color:'#ffd34d'},
  {id:'cloth-teal',slot:'clothes',name:'薄荷綠探險服',price:0,level:1,hp:0,color:'#86d4c4'},
  {id:'cloth-red',slot:'clothes',name:'紅外套',price:28,level:1,hp:0,color:'#f0718a'},
  {id:'cloth-blue',slot:'clothes',name:'藍探險服',price:40,level:1,hp:0,color:'#7aa4e8'},
  {id:'cloth-purple',slot:'clothes',name:'紫袍',price:64,level:1,hp:0,color:'#b89ae8'},
  {id:'cloak-none',slot:'cloak',name:'不穿披風',price:0,level:1,hp:0},
  {id:'cloak-short',slot:'cloak',name:'短披風',price:36,level:1,hp:0,color:'#f0a08a'},
  {id:'cloak-star',slot:'cloak',name:'星光披風',price:110,level:3,hp:6,color:'#8ea0ff'},
  {id:'cloak-galaxy',slot:'cloak',name:'銀河披風',price:160,level:6,hp:8,color:'#b48cff'},
  {id:'mount-unicorn',slot:'mount',name:'白色獨角獸',price:0,level:1,hp:0,body:'#fff8ee',mane:'#f4b6d0',horn:'#f0d36a'},
  {id:'mount-pony',slot:'mount',name:'棕色小馬',price:40,level:1,hp:0,body:'#d4a06a',mane:'#8a5432',horn:''},
  {id:'mount-camel',slot:'mount',name:'沙漠駱駝',price:70,level:1,hp:0,body:'#e0b56e',mane:'#c4924e',horn:''},
  {id:'mount-gold',slot:'mount',name:'金角獨角獸',price:130,level:4,hp:8,body:'#fff6d8',mane:'#f0c14a',horn:'#ffe08a'},
  {id:'mount-pegasus',slot:'mount',name:'星羽飛馬',price:160,level:7,hp:10,body:'#eef6ff',mane:'#b7d4ff',horn:''}
];
const START={hair:'hair-pony',head:'head-bow',clothes:'cloth-teal',cloak:'cloak-none',mount:'mount-unicorn'};
const byId={};ITEMS.forEach(it=>{byId[it.id]=it;});
function item(id){return byId[id]||null;}
function starterOwned(){return ITEMS.filter(it=>it.price===0).map(it=>it.id);}
function starterEquip(){return Object.assign({},START);}
function shade(hex,amt){
  const n=parseInt(String(hex||'#6a4536').slice(1),16);
  const ch=v=>Math.max(0,Math.min(255,v+amt));
  return '#'+[ch(n>>16),ch((n>>8)&255),ch(n&255)].map(v=>v.toString(16).padStart(2,'0')).join('');
}

function hairSvg(it){
  const c=it.color||'#6a4536',d=shade(c,-26),hi=shade(c,36);
  if(it.id==='hair-pony')return '<path d="M56 12 C42 0 28 10 34 24 C26 28 28 42 40 44 C34 52 46 58 54 48 C46 40 48 28 56 22 Z" fill="'+d+'"/>'+
    '<path d="M58 14 C46 4 36 12 40 24 C34 30 38 42 48 42 C42 34 48 24 56 20 Z" fill="'+c+'"/>'+
    '<path d="M48 26 C46 12 58 6 68 12 C78 4 88 12 82 26 C74 18 56 18 50 28 Z" fill="'+c+'"/>'+
    '<path d="M50 28 C46 36 48 44 54 42 C52 36 52 32 54 28 Z" fill="'+c+'"/>'+
    '<path d="M80 26 C84 34 82 42 76 42 C80 36 80 30 78 26 Z" fill="'+c+'"/>'+
    '<path d="M52 22 C58 16 66 20 68 24 C72 17 80 18 82 24 C74 20 60 20 52 26 Z" fill="'+d+'"/>'+
    '<path d="M54 14 C60 9 70 10 74 16" fill="none" stroke="'+hi+'" stroke-width="1.4" stroke-linecap="round"/>';
  if(it.id==='hair-twin')return '<path d="M48 28 C46 12 60 6 68 14 C76 6 88 14 82 28 C74 18 58 18 50 32 Z" fill="'+c+'"/>'+
    '<path d="M48 26 C34 34 32 54 48 50 C40 42 42 32 50 28 Z" fill="'+c+'"/>'+
    '<path d="M82 24 C98 32 100 54 84 50 C92 42 90 32 80 28 Z" fill="'+c+'"/>'+
    '<circle cx="46" cy="28" r="2.5" fill="#f4a7c4"/><circle cx="84" cy="28" r="2.5" fill="#f4a7c4"/>';
  if(it.id==='hair-curl')return '<circle cx="52" cy="18" r="7.2" fill="'+c+'"/><circle cx="66" cy="12" r="8.2" fill="'+c+'"/><circle cx="80" cy="18" r="7.2" fill="'+c+'"/>'+
    '<path d="M48 28 C46 12 62 6 78 16 C86 24 74 32 50 30 Z" fill="'+c+'"/>'+
    '<path d="M48 28 C44 38 48 46 56 42" fill="'+c+'"/>';
  return '<path d="M47 30 C45 12 60 5 70 14 C80 5 90 14 84 28 C76 18 56 18 48 34 Z" fill="'+c+'"/>'+
    '<path d="M48 30 C44 36 46 42 52 40 C50 36 50 32 52 28 Z" fill="'+c+'"/>'+
    '<path d="M82 28 C86 34 84 40 78 40 C82 36 82 32 80 28 Z" fill="'+c+'"/>'+
    '<path d="M52 22 C58 16 70 16 78 22 C70 20 60 20 54 26 Z" fill="'+d+'"/>'+
    '<path d="M54 16 C62 11 72 13 76 18" fill="none" stroke="'+hi+'" stroke-width="1.3" stroke-linecap="round"/>';
}
function headSvg(it){
  if(!it||it.id==='head-none')return '';
  if(it.id==='head-bow')return '<path d="M58 10 C46 0 42 12 54 16 Z" fill="'+it.color+'"/><path d="M62 9 C76 -2 80 12 66 16 Z" fill="'+it.color+'"/><circle cx="60" cy="13" r="2.8" fill="#ffe4ee"/>';
  if(it.id==='head-cap')return '<path d="M48 24 Q66 4 84 24 Z" fill="'+it.color+'"/><rect x="46" y="22" width="40" height="3.6" rx="1.8" fill="#c48a4a"/>';
  if(it.id==='head-star')return '<path d="M78 6 L80.6 12 L87 12 L82 15.6 L83.8 21.6 L78 18 L72.2 21.6 L74 15.6 L69 12 L75.4 12 Z" fill="'+it.color+'"/>';
  if(it.id==='head-crown')return '<path d="M50 22 L56 10 L62 18 L67 6 L72 18 L78 10 L84 22 Z" fill="'+it.color+'" stroke="#d4a017" stroke-width=".7"/>';
  return '';
}
function cloakSvg(it){
  if(!it||it.id==='cloak-none')return '';
  const c=it.color||'#f0a08a';
  if(it.id==='cloak-short')return '<path d="M48 50 C36 64 40 80 56 76 C52 64 58 52 64 48 Z" fill="'+c+'"/>';
  return '<path d="M46 48 C28 64 32 90 54 86 C48 68 54 52 66 46 Z" fill="'+c+'"/><path d="M48 54 C38 68 42 82 52 78" fill="none" stroke="#fff8" stroke-width="1.3"/>';
}
function mountSvg(it){
  const body=it.body||'#fff8ee',mane=it.mane||'#f4b6d0';
  const tip=it.id==='mount-unicorn'?'#f7e2a0':(it.id==='mount-gold'?'#ffe7a0':shade(mane,18));
  const leg=it.id==='mount-camel'?'#c4924e':(it.id==='mount-pony'?'#b07a48':'#efe4ea');
  const hump=it.id==='mount-camel'?'<ellipse cx="78" cy="62" rx="18" ry="12" fill="'+body+'"/>':'';
  const wing=it.id==='mount-pegasus'?'<path d="M62 58 C38 32 34 62 56 66 Z" fill="#dcecff"/><path d="M90 54 C116 26 128 60 98 66 Z" fill="#cfe3ff"/>':'';
  const horn=it.horn?'<path d="M132 16 C136 4 142 -2 146 2 C142 8 138 16 136 22 Z" fill="'+it.horn+'"/><path d="M136 12 C140 4 143 1 145 3" fill="none" stroke="#fff9" stroke-width="1.2"/>':'';
  const ear=it.horn?'<path d="M128 20 L124 8 L134 16 Z" fill="'+body+'"/><path d="M129 18 L127 11 L132 16 Z" fill="#f7c6d8"/>':'<path d="M128 18 L126 8 L134 16 Z" fill="'+body+'"/>';
  const tail=it.id==='mount-camel'
    ?'<path d="M28 68 C12 62 14 82 30 80" fill="none" stroke="'+mane+'" stroke-width="3.4" stroke-linecap="round"/>'
    :'<path d="M30 66 C8 48 0 78 18 90 C2 100 28 112 40 92 C28 86 26 74 34 68 Z" fill="'+mane+'"/>'+
     '<path d="M28 72 C14 60 12 84 26 92 C16 100 34 104 40 90 C32 84 30 76 34 72 Z" fill="'+tip+'"/>'+
     '<path d="M32 70 C22 62 22 80 32 86" fill="none" stroke="#fff8" stroke-width="1.4"/>';
  return '<ellipse class="shadow" cx="82" cy="108" rx="48" ry="4.6" fill="rgba(186,110,150,.22)"/>'+tail+
    '<g class="leg leg-l"><path d="M48 80 L40 104" stroke="'+leg+'" stroke-width="7.2" stroke-linecap="round"/><path d="M64 82 L60 104" stroke="'+leg+'" stroke-width="7.2" stroke-linecap="round"/><ellipse cx="40" cy="105" rx="5.6" ry="2.6" fill="#e8c4a4"/><ellipse cx="60" cy="105" rx="5.6" ry="2.6" fill="#e8c4a4"/></g>'+
    hump+'<path d="M40 76 C52 54 100 52 116 72 C108 94 52 98 40 76 Z" fill="'+body+'"/>'+
    '<path d="M52 78 C70 70 96 70 108 80" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>'+wing+
    '<g class="leg leg-r"><path d="M100 78 L106 104" stroke="'+leg+'" stroke-width="7.2" stroke-linecap="round"/><path d="M114 72 L124 104" stroke="'+leg+'" stroke-width="7.2" stroke-linecap="round"/><ellipse cx="106" cy="105" rx="5.6" ry="2.6" fill="#e8c4a4"/><ellipse cx="124" cy="105" rx="5.6" ry="2.6" fill="#e8c4a4"/></g>'+
    '<path d="M104 68 C120 58 130 42 136 30 L124 36 C116 50 108 60 96 70 Z" fill="'+body+'"/>'+
    ear+'<ellipse cx="140" cy="32" rx="15" ry="12" fill="'+body+'"/><ellipse cx="151" cy="37" rx="8" ry="5" fill="'+body+'"/>'+horn+
    '<ellipse cx="143.2" cy="29.4" rx="2.8" ry="3.3" fill="#6b4030"/><circle cx="144.2" cy="28.3" r="1" fill="#fff"/>'+
    '<path d="M140 26.2 Q143.2 24.4 146.4 26.4" stroke="#6b4030" stroke-width=".75" fill="none"/>'+
    '<path d="M149 39 Q152 41 154.5 38.5" stroke="#d7a0b0" stroke-width="1" fill="none" stroke-linecap="round"/>'+
    '<circle cx="148.2" cy="34.6" r="1.7" fill="#f7b7d4" opacity=".9"/>'+
    '<path d="M132 20 C118 4 100 8 98 28 C96 46 108 52 118 44 C108 36 112 24 124 22 C128 28 134 26 136 22 Z" fill="'+mane+'"/>'+
    '<path d="M124 24 C112 12 102 18 104 32 C110 24 118 26 124 32 Z" fill="'+tip+'"/>'+
    '<path d="M120 18 C126 10 134 14 132 22" fill="none" stroke="#fff8" stroke-width="1.3"/>';
}
function riderSvg(eq){
  const cloth=item(eq.clothes)||item(START.clothes);
  const hair=item(eq.hair)||item(START.hair);
  const head=item(eq.head)||item(START.head);
  const c=cloth.color||'#86d4c4',dark=shade(c,-18);
  const bag=cloth.id==='cloth-teal'?'<path d="M46 46 C40 48 39 62 48 64 L56 58 C52 54 52 48 54 46 Z" fill="#f3a4be"/><path d="M44 54 h10 v7 h-10 z" fill="#e889aa"/><circle cx="49" cy="57.5" r="1.1" fill="#f6d36a"/>':'';
  return cloakSvg(item(eq.cloak))+
    '<path d="M54 54 h26 v7 h-26 z" fill="'+dark+'"/>'+
    '<path d="M58 58 C70 56 82 60 86 66 L78 70 C74 64 66 62 58 64 Z" fill="#f7d3be"/>'+
    '<path d="M80 64 C84 70 82 76 76 78 L72 72 C76 70 78 66 78 62 Z" fill="#f7d3be"/>'+
    '<path d="M74 72 h10 v5 h-10 z" fill="#fff"/>'+
    '<path d="M73 76 h13 v5 a2 2 0 0 1-2 2 h-9 a2 2 0 0 1-2-2 z" fill="#f4a0b8"/>'+
    '<path d="M50 46 C46 38 58 32 66 38 C78 30 90 40 82 50 L78 62 C70 66 56 64 50 56 Z" fill="'+c+'"/>'+
    '<path d="M58 38 L66 45 L76 38 L74 42 L66 48 L60 42 Z" fill="#fff"/>'+
    '<path d="M52 44 L46 54 L54 56 L58 46 Z" fill="'+c+'"/><path d="M80 44 L88 52 L80 56 L76 46 Z" fill="'+c+'"/>'+
    '<path d="M46 53 h9 v2.6 h-9 z" fill="#fff"/><path d="M79 53 h9 v2.6 h-9 z" fill="#fff"/>'+
    '<circle cx="66" cy="50" r="1.6" fill="#f0d36a"/>'+
    bag+
    '<path d="M74 48 C80 50 84 46 82 42" fill="none" stroke="#f7d3be" stroke-width="3.2" stroke-linecap="round"/>'+
    '<circle cx="66" cy="28" r="14" fill="#f8d2bc"/>'+hairSvg(hair)+
    '<ellipse cx="59.6" cy="29.4" rx="2.7" ry="3.5" fill="#d4924a"/><ellipse cx="72.2" cy="29.3" rx="2.7" ry="3.5" fill="#d4924a"/>'+
    '<circle cx="59.7" cy="29.7" r="1.45" fill="#5a3428"/><circle cx="72.3" cy="29.6" r="1.45" fill="#5a3428"/>'+
    '<circle cx="60.6" cy="28.3" r=".9" fill="#fff"/><circle cx="73.2" cy="28.2" r=".9" fill="#fff"/>'+
    '<path d="M56.4 25.2 Q59.6 23.4 62.8 25.4" stroke="#5a3428" stroke-width=".85" fill="none"/><path d="M69 25.1 Q72.2 23.3 75.4 25.3" stroke="#5a3428" stroke-width=".85" fill="none"/>'+
    '<circle cx="55.8" cy="34" r="2.2" fill="#f4a0b4" opacity=".8"/><circle cx="76" cy="33.8" r="2.2" fill="#f4a0b4" opacity=".8"/>'+
    '<path d="M62.2 36.2 Q66 39.4 69.8 36.1" stroke="#e08a8a" stroke-width="1.35" fill="none" stroke-linecap="round"/>'+
    headSvg(head);
}
function svg(equip){
  const eq=Object.assign(starterEquip(),equip||{});
  const mount=item(eq.mount)||item(START.mount);
  return '<svg viewBox="0 0 164 116" aria-hidden="true">'+mountSvg(mount)+riderSvg(eq)+'</svg>';
}
function faceHair(hair){
  const c=hair.color||'#6a4536',d=shade(c,-24);
  if(hair.id==='hair-pony')return '<path d="M46 12 C60 2 72 14 64 28 C58 20 52 20 48 24 Z" fill="'+c+'"/>'+
    '<path d="M52 14 C68 8 76 24 66 40 C62 28 56 24 50 24 Z" fill="'+d+'"/>'+
    '<path d="M18 40 Q20 12 40 14 Q60 12 62 40 Q54 26 40 28 Q26 26 18 40" fill="'+c+'"/>'+
    '<path d="M22 34 Q28 26 36 32 Q32 28 24 36 Z" fill="'+d+'"/>'+
    '<path d="M22 42 Q16 54 26 52" fill="'+c+'"/>';
  if(hair.id==='hair-twin')return '<path d="M18 40 Q20 12 40 14 Q60 12 62 40 Q54 26 40 28 Q26 26 18 40" fill="'+c+'"/>'+
    '<path d="M20 42 Q8 68 28 62" fill="'+c+'"/><path d="M60 42 Q72 68 52 62" fill="'+c+'"/>'+
    '<circle cx="22" cy="40" r="2.6" fill="#f4a7c4"/><circle cx="58" cy="40" r="2.6" fill="#f4a7c4"/>';
  if(hair.id==='hair-curl')return '<circle cx="24" cy="28" r="7" fill="'+c+'"/><circle cx="40" cy="18" r="8" fill="'+c+'"/><circle cx="56" cy="28" r="7" fill="'+c+'"/>'+
    '<path d="M18 42 Q22 16 40 18 Q58 16 62 42 Q54 28 40 30 Q26 28 18 42" fill="'+c+'"/>';
  return '<path d="M18 42 Q20 12 40 14 Q60 12 62 42 Q54 26 40 28 Q26 26 18 42" fill="'+c+'"/>'+
    '<path d="M20 40 Q16 56 26 54" fill="'+c+'"/><path d="M60 40 Q64 56 54 54" fill="'+c+'"/>';
}
function face(equip){
  const eq=Object.assign(starterEquip(),equip||{});
  const hair=item(eq.hair)||item(START.hair);
  const head=item(eq.head)||item(START.head);
  const cloth=item(eq.clothes)||item(START.clothes);
  const bow=head.id==='head-bow';
  return '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="40" fill="#fff6ea"/>'+
    '<path d="M14 80 Q40 54 66 80" fill="'+(cloth.color||'#86d4c4')+'"/>'+
    '<path d="M30 62 L40 70 L50 62" fill="#fff"/>'+
    '<circle cx="40" cy="42" r="19" fill="#f8d2bc"/>'+
    faceHair(hair)+
    '<ellipse cx="32.4" cy="43" rx="3.1" ry="3.8" fill="#c9843e"/><ellipse cx="47.6" cy="43" rx="3.1" ry="3.8" fill="#c9843e"/>'+
    '<circle cx="32.4" cy="43.3" r="1.6" fill="#5a3428"/><circle cx="47.6" cy="43.3" r="1.6" fill="#5a3428"/>'+
    '<circle cx="33.4" cy="41.8" r="1.05" fill="#fff"/><circle cx="48.6" cy="41.8" r="1.05" fill="#fff"/>'+
    '<path d="M28.6 38.2 Q32.4 36.2 36.2 38.4" stroke="#5a3428" stroke-width=".9" fill="none"/><path d="M43.8 38.2 Q47.6 36.2 51.4 38.4" stroke="#5a3428" stroke-width=".9" fill="none"/>'+
    '<circle cx="27.4" cy="48.4" r="2.5" fill="#f4a0b4" opacity=".82"/><circle cx="52.6" cy="48.4" r="2.5" fill="#f4a0b4" opacity=".82"/>'+
    '<path d="M34.6 51.4 Q40 55.6 45.4 51.4" stroke="#e08a8a" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+
    (bow?'<path d="M48 14 C38 4 34 16 46 20 Z" fill="#f4a7c4"/><path d="M52 13 C66 2 68 16 54 20 Z" fill="#f4a7c4"/><circle cx="50" cy="17" r="2.5" fill="#ffe0ea"/>':'')+
    (head.id==='head-cap'?'<path d="M22 32 Q40 12 58 32 Z" fill="#e2b56a"/><rect x="21" y="30" width="38" height="3.4" rx="1.6" fill="#c48a4a"/>':'')+
    (head.id==='head-star'?'<path d="M50 18 L52.2 23.4 L58 23.4 L53.4 26.8 L55.2 32.2 L50 28.8 L44.8 32.2 L46.6 26.8 L42 23.4 L47.8 23.4 Z" fill="#ffe08a"/>':'')+
    (head.id==='head-crown'?'<path d="M26 30 L30 18 L35 26 L40 14 L45 26 L50 18 L54 30 Z" fill="#ffd34d" stroke="#d4a017" stroke-width=".6"/>':'')+
    '</svg>';
}

window.SXLook={SLOTS,ITEMS,START,item,starterOwned,starterEquip,svg,face};
})();
