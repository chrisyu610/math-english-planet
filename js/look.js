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
  {id:'hair-gold',slot:'hair',name:'金黃短髮',price:0,level:1,hp:0,color:'#f6e7a0'},
  {id:'hair-black',slot:'hair',name:'烏黑短髮',price:24,level:1,hp:0,color:'#2a2438'},
  {id:'hair-brown',slot:'hair',name:'棕色短髮',price:24,level:1,hp:0,color:'#8a5432'},
  {id:'hair-twin',slot:'hair',name:'雙馬尾',price:48,level:1,hp:0,color:'#3d6fd6'},
  {id:'hair-curl',slot:'hair',name:'小捲髮',price:56,level:1,hp:0,color:'#d9783a'},
  {id:'head-none',slot:'head',name:'不戴頭飾',price:0,level:1,hp:0},
  {id:'head-bow',slot:'head',name:'紅蝴蝶結',price:20,level:1,hp:0,color:'#e24b6a'},
  {id:'head-cap',slot:'head',name:'探險帽',price:36,level:1,hp:0,color:'#c4a15a'},
  {id:'head-star',slot:'head',name:'星星髮夾',price:32,level:1,hp:0,color:'#ffe08a'},
  {id:'head-crown',slot:'head',name:'小皇冠',price:80,level:1,hp:0,color:'#ffd34d'},
  {id:'cloth-teal',slot:'clothes',name:'青綠上衣',price:0,level:1,hp:0,color:'#5ec8bc'},
  {id:'cloth-red',slot:'clothes',name:'紅外套',price:28,level:1,hp:0,color:'#e25b4c'},
  {id:'cloth-blue',slot:'clothes',name:'藍探險服',price:40,level:1,hp:0,color:'#3d7ad6'},
  {id:'cloth-purple',slot:'clothes',name:'紫袍',price:64,level:1,hp:0,color:'#8b6ad6'},
  {id:'cloak-none',slot:'cloak',name:'不穿披風',price:0,level:1,hp:0},
  {id:'cloak-short',slot:'cloak',name:'短披風',price:36,level:1,hp:0,color:'#d96b4c'},
  {id:'cloak-star',slot:'cloak',name:'星光披風',price:110,level:3,hp:6,color:'#6d7dff'},
  {id:'cloak-galaxy',slot:'cloak',name:'銀河披風',price:160,level:6,hp:8,color:'#7a4dff'},
  {id:'mount-unicorn',slot:'mount',name:'白色獨角獸',price:0,level:1,hp:0,body:'#fbf8ff',mane:'#f3b6d8',horn:'#f2d56b'},
  {id:'mount-pony',slot:'mount',name:'棕色小馬',price:40,level:1,hp:0,body:'#c4844a',mane:'#6b3f24',horn:''},
  {id:'mount-camel',slot:'mount',name:'沙漠駱駝',price:70,level:1,hp:0,body:'#d2a15c',mane:'#a8743a',horn:''},
  {id:'mount-gold',slot:'mount',name:'金角獨角獸',price:130,level:4,hp:8,body:'#fff6d8',mane:'#f0c14a',horn:'#ffe08a'},
  {id:'mount-pegasus',slot:'mount',name:'星羽飛馬',price:160,level:7,hp:10,body:'#e7f3ff',mane:'#9ec7ff',horn:''}
];
const START={hair:'hair-gold',head:'head-none',clothes:'cloth-teal',cloak:'cloak-none',mount:'mount-unicorn'};
const byId={};ITEMS.forEach(it=>{byId[it.id]=it;});
function item(id){return byId[id]||null;}
function starterOwned(){return ITEMS.filter(it=>it.price===0).map(it=>it.id);}
function starterEquip(){return Object.assign({},START);}

function hairSvg(it){
  const c=it.color||'#f6e7a0';
  if(it.id==='hair-twin')return '<path d="M50 16 C44 4 58 2 64 12 C72 2 80 12 72 20 C66 14 56 14 50 22 Z" fill="'+c+'"/><path d="M48 18 C40 28 42 40 50 36" fill="'+c+'"/><path d="M70 16 C80 26 78 40 70 34" fill="'+c+'"/>';
  if(it.id==='hair-curl')return '<circle cx="52" cy="16" r="6" fill="'+c+'"/><circle cx="60" cy="12" r="7" fill="'+c+'"/><circle cx="69" cy="15" r="6" fill="'+c+'"/><path d="M50 18 C46 8 62 4 72 14 C76 20 68 24 50 22 Z" fill="'+c+'"/>';
  return '<path d="M50 18 C46 4 60 2 66 12 C74 2 80 14 72 20 C66 14 56 14 50 22 Z" fill="'+c+'"/>';
}
function headSvg(it){
  if(!it||it.id==='head-none')return '';
  if(it.id==='head-bow')return '<path d="M54 12 L48 6 L56 10 Z" fill="'+it.color+'"/><path d="M62 12 L70 6 L60 10 Z" fill="'+it.color+'"/><circle cx="58" cy="12" r="2.2" fill="#ffd0dc"/>';
  if(it.id==='head-cap')return '<path d="M48 16 Q60 4 74 16 Z" fill="'+it.color+'"/><rect x="46" y="15" width="30" height="3" rx="1.5" fill="#8a6a32"/>';
  if(it.id==='head-star')return '<path d="M68 8 L70 13 L75 13 L71 16 L73 21 L68 18 L63 21 L65 16 L61 13 L66 13 Z" fill="'+it.color+'"/>';
  if(it.id==='head-crown')return '<path d="M50 16 L53 8 L58 14 L62 6 L66 14 L71 8 L74 16 Z" fill="'+it.color+'" stroke="#b8860b" stroke-width=".6"/>';
  return '';
}
function cloakSvg(it){
  if(!it||it.id==='cloak-none')return '';
  const c=it.color||'#d96b4c';
  if(it.id==='cloak-short')return '<path d="M46 40 C40 52 42 64 52 62 C50 50 54 42 60 40 Z" fill="'+c+'"/>';
  return '<path d="M44 38 C32 50 34 72 50 70 C46 54 52 42 62 38 Z" fill="'+c+'"/><path d="M46 42 C40 54 42 66 50 64" fill="none" stroke="#fff6" stroke-width="1"/>';
}
function mountSvg(it){
  const body=it.body||'#fbf8ff',mane=it.mane||'#f3b6d8',leg=it.id==='mount-camel'?'#c4924e':(it.id==='mount-pony'?'#a86a38':'#f7f2fb');
  const hump=it.id==='mount-camel'?'<ellipse cx="70" cy="46" rx="16" ry="10" fill="'+body+'"/>':'';
  const wing=it.id==='mount-pegasus'?'<path d="M58 44 C40 28 36 48 52 52 Z" fill="#d5e8ff"/><path d="M78 42 C96 24 104 46 84 52 Z" fill="#c5ddff"/>':'';
  const horn=it.horn?'<path d="M108 16 L116 0 L120 18 Z" fill="'+it.horn+'"/>':'';
  const tail=it.id==='mount-camel'?'<path d="M28 52 C16 48 18 64 30 62" fill="none" stroke="'+mane+'" stroke-width="3" stroke-linecap="round"/>':'<path d="M26 50 C8 40 6 66 22 70 C10 80 30 82 36 66 Z" fill="'+mane+'"/>';
  return '<ellipse class="shadow" cx="64" cy="82" rx="38" ry="4" fill="rgba(0,0,0,.28)"/>'+tail+
    '<g class="leg leg-l"><path d="M40 60 L34 78" stroke="'+leg+'" stroke-width="6" stroke-linecap="round"/><path d="M52 62 L50 78" stroke="'+leg+'" stroke-width="6" stroke-linecap="round"/><ellipse cx="34" cy="79" rx="5" ry="2.4" fill="#e7c56a"/><ellipse cx="50" cy="79" rx="5" ry="2.4" fill="#e7c56a"/></g>'+
    hump+'<path d="M36 58 C48 40 86 40 98 56 C90 74 48 76 36 58 Z" fill="'+body+'"/>'+wing+
    '<g class="leg leg-r"><path d="M86 58 L90 78" stroke="'+leg+'" stroke-width="6" stroke-linecap="round"/><path d="M98 54 L106 78" stroke="'+leg+'" stroke-width="6" stroke-linecap="round"/><ellipse cx="90" cy="79" rx="5" ry="2.4" fill="#e7c56a"/><ellipse cx="106" cy="79" rx="5" ry="2.4" fill="#e7c56a"/></g>'+
    '<path d="M90 52 C104 46 112 34 116 24 L106 30 C100 42 92 48 82 54 Z" fill="'+body+'"/>'+
    '<ellipse cx="120" cy="24" rx="12" ry="9" fill="'+body+'"/><ellipse cx="128" cy="28" rx="6" ry="4" fill="'+body+'"/>'+horn+
    '<circle cx="124" cy="22" r="1.7" fill="#3a2a44"/>'+
    '<path d="M112 16 L100 8 L104 22 Z" fill="'+mane+'"/><path d="M104 22 L94 14 L98 30 Z" fill="'+mane+'"/><path d="M96 32 L88 22 L90 38 Z" fill="'+mane+'"/>';
}
function riderSvg(eq){
  const cloth=item(eq.clothes)||item(START.clothes);
  const hair=item(eq.hair)||item(START.hair);
  const head=item(eq.head)||item(START.head);
  return cloakSvg(item(eq.cloak))+
    '<path d="M48 46 C42 30 58 24 62 38 C70 28 76 38 66 48 Z" fill="'+(cloth.color||'#5ec8bc')+'"/>'+
    '<circle cx="58" cy="20" r="9" fill="#f6c7aa"/>'+hairSvg(hair)+
    '<path d="M50 16 L32 12 L52 24 Z" fill="#f6c7aa"/><path d="M48 18 L36 14 L50 22 Z" fill="#f3b0c4"/>'+
    '<circle cx="63" cy="19" r="1.4" fill="#2a2140"/><path d="M60 24 Q64 26 67 23" stroke="#c98478" stroke-width="1.2" fill="none" stroke-linecap="round"/>'+
    headSvg(head);
}
function svg(equip){
  const eq=Object.assign(starterEquip(),equip||{});
  const mount=item(eq.mount)||item(START.mount);
  return '<svg viewBox="0 0 132 88" aria-hidden="true">'+mountSvg(mount)+riderSvg(eq)+'</svg>';
}
function face(equip){
  const eq=Object.assign(starterEquip(),equip||{});
  const hair=item(eq.hair)||item(START.hair);
  const head=item(eq.head)||item(START.head);
  const cloth=item(eq.clothes)||item(START.clothes);
  return '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="40" fill="#fff6e8"/>'+
    '<path d="M18 78 Q40 58 62 78" fill="'+(cloth.color||'#5ec8bc')+'"/>'+
    '<circle cx="40" cy="40" r="18" fill="#f6c7aa"/>'+
    '<path d="M24 36 Q40 16 56 36 Q48 28 40 30 Q32 28 24 36" fill="'+(hair.color||'#f6e7a0')+'"/>'+
    (hair.id==='hair-twin'?'<path d="M22 40 Q16 58 26 54" fill="'+(hair.color)+'"/><path d="M58 40 Q64 58 54 54" fill="'+(hair.color)+'"/>':'')+
    '<circle cx="34" cy="42" r="2" fill="#2a2140"/><circle cx="46" cy="42" r="2" fill="#2a2140"/>'+
    '<path d="M35 50 Q40 54 45 50" stroke="#c98478" stroke-width="1.4" fill="none" stroke-linecap="round"/>'+
    (head.id==='head-bow'?'<path d="M34 24 L28 18 L36 22 Z M46 24 L52 18 L44 22 Z" fill="#e24b6a"/>':'')+
    (head.id==='head-cap'?'<path d="M24 32 Q40 16 56 32 Z" fill="#c4a15a"/>':'')+
    (head.id==='head-star'?'<path d="M50 22 L52 27 L57 27 L53 30 L55 35 L50 32 L45 35 L47 30 L43 27 L48 27 Z" fill="#ffe08a"/>':'')+
    (head.id==='head-crown'?'<path d="M28 30 L31 20 L36 27 L40 16 L44 27 L49 20 L52 30 Z" fill="#ffd34d"/>':'')+
    '</svg>';
}

window.SXLook={SLOTS,ITEMS,START,item,starterOwned,starterEquip,svg,face};
})();
