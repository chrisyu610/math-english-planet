/* 怪物資料與外觀（自己畫的 SVG）。每一關從一般怪物抽 2 隻，再加 1 隻頭目。 */
(function(){
'use strict';
const NORMAL=[
  {name:'果凍史萊姆',body:'#7ee8a2',belly:'#c9f7d6',shape:'slime',eyes:2,horn:'none',atk:15,hp:60},
  {name:'迷糊小蝙蝠',body:'#9d7bff',belly:'#d6c8ff',shape:'round',eyes:2,horn:'wing',atk:15,hp:60},
  {name:'橘子刺刺球',body:'#ffa24c',belly:'#ffd6a8',shape:'spiky',eyes:1,horn:'none',atk:15,hp:60},
  {name:'泡泡水母',body:'#6cc8ff',belly:'#c4ebff',shape:'jelly',eyes:2,horn:'none',atk:15,hp:60},
  {name:'糖果小惡魔',body:'#ff7eb6',belly:'#ffd0e5',shape:'round',eyes:2,horn:'devil',atk:15,hp:60},
  {name:'石頭怪',body:'#a8a29e',belly:'#d6d3d1',shape:'rock',eyes:2,horn:'none',atk:15,hp:60},
  {name:'香菇精靈',body:'#f1e3c8',belly:'#fff6e6',shape:'mush',eyes:2,horn:'none',atk:15,hp:60},
  {name:'獨眼雲朵',body:'#e2e8f0',belly:'#ffffff',shape:'cloud',eyes:1,horn:'none',atk:15,hp:60}
];
const BOSS=[
  {name:'算錯大魔王',body:'#e2483d',belly:'#ffb3a8',shape:'round',eyes:2,horn:'devil',atk:25,hp:120,boss:true},
  {name:'忘記單字龍',body:'#3fb37f',belly:'#b9f0d4',shape:'dragon',eyes:2,horn:'dragon',atk:25,hp:120,boss:true},
  {name:'粗心巨石王',body:'#78716c',belly:'#c7c2be',shape:'rock',eyes:3,horn:'crown',atk:25,hp:120,boss:true},
  {name:'暗影幽靈王',body:'#5b4bb7',belly:'#a99cf0',shape:'jelly',eyes:2,horn:'crown',atk:25,hp:120,boss:true}
];

function bodyPath(s){switch(s){
  case 'slime':return 'M20 150 C20 90 45 40 100 40 C155 40 180 90 180 150 C180 165 165 170 150 165 C135 172 120 165 100 170 C80 165 65 172 50 165 C35 170 20 165 20 150Z';
  case 'spiky':return 'M100 25 L118 55 L150 40 L148 75 L182 85 L160 110 L182 135 L148 140 L150 172 L118 158 L100 185 L82 158 L50 172 L52 140 L18 135 L40 110 L18 85 L52 75 L50 40 L82 55Z';
  case 'jelly':return 'M30 110 C30 55 60 30 100 30 C140 30 170 55 170 110 L170 150 C160 140 155 170 142 150 C132 172 122 145 110 165 C100 145 90 172 80 150 C70 172 58 140 50 160 C42 140 34 160 30 150Z';
  case 'rock':return 'M40 160 L25 110 L45 60 L90 35 L140 45 L175 85 L172 140 L150 168 L95 175Z';
  case 'mush':return 'M20 95 C20 45 60 25 100 25 C140 25 180 45 180 95 C180 105 165 108 150 106 L150 160 C150 172 140 178 100 178 C60 178 50 172 50 160 L50 106 C35 108 20 105 20 95Z';
  case 'cloud':return 'M45 150 C20 150 15 115 38 105 C30 75 60 55 85 68 C95 40 140 38 150 70 C175 65 190 95 172 112 C190 128 175 155 150 150Z';
  case 'dragon':return 'M30 160 C25 110 40 60 80 45 C70 30 80 22 92 34 C100 28 110 28 118 34 C130 22 140 30 130 45 C170 60 180 110 172 160 C150 175 50 175 30 160Z';
  default:return 'M100 30 C150 30 180 70 180 110 C180 150 150 175 100 175 C50 175 20 150 20 110 C20 70 50 30 100 30Z';}}
function horn(h,c){switch(h){
  case 'devil':return '<path d="M55 55 L40 15 L78 45Z M145 55 L160 15 L122 45Z" fill="#3b1730"/>';
  case 'dragon':return '<path d="M70 45 L55 5 L88 38Z M130 45 L145 5 L112 38Z" fill="#f5d76e"/>';
  case 'crown':return '<path d="M62 42 L68 10 L84 30 L100 5 L116 30 L132 10 L138 42Z" fill="#ffd34d" stroke="#b8860b" stroke-width="3"/>';
  case 'wing':return '<path d="M30 90 C0 60 5 30 10 25 C25 50 40 55 45 70Z M170 90 C200 60 195 30 190 25 C175 50 160 55 155 70Z" fill="'+c+'" opacity=".85"/>';
  default:return '';}}
function eyes(n,boss){const y=boss?95:100,col=boss?'#ffe14d':'#fff',pupil='#1d1438';
  const one=(x,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/><circle cx="'+(x+2)+'" cy="'+(y+2)+'" r="'+(r*.5)+'" fill="'+pupil+'"/><circle cx="'+(x+4)+'" cy="'+(y-3)+'" r="'+(r*.18)+'" fill="#fff"/>';
  if(n===1)return one(100,22);if(n===3)return one(68,12)+one(100,14)+one(132,12);return one(75,15)+one(125,15);}
function parts(m){
  const brow=m.boss?'<path d="M55 78 L92 88 M145 78 L108 88" stroke="#1d1438" stroke-width="6" stroke-linecap="round"/>':'';
  const mouth=m.boss?'<path d="M70 130 Q100 150 130 130 Z" fill="#3b0d1e"/><path d="M78 131 L84 140 L90 133 M110 133 L116 140 L122 131" fill="#fff"/>'
    :'<path d="M82 132 Q100 145 118 132" stroke="#1d1438" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="62" cy="122" r="7" fill="#ff8fb1" opacity=".6"/><circle cx="138" cy="122" r="7" fill="#ff8fb1" opacity=".6"/>';
  const extra=m.shape==='mush'?'<circle cx="65" cy="60" r="12" fill="#e24c4c"/><circle cx="130" cy="50" r="15" fill="#e24c4c"/><circle cx="100" cy="35" r="8" fill="#e24c4c"/>':'';
  return horn(m.horn,m.body)+
    '<path d="'+bodyPath(m.shape)+'" fill="'+m.body+'" stroke="rgba(0,0,0,.25)" stroke-width="4" stroke-linejoin="round"/>'+
    '<ellipse cx="100" cy="140" rx="45" ry="24" fill="'+m.belly+'" opacity=".55"/>'+extra+brow+eyes(m.eyes,m.boss)+mouth;
}
function svg(m,box){
  const body=parts(m);
  if(!(m.hook&&window.SXGlyphs&&SXGlyphs.scene))return '<svg viewBox="0 0 200 200" role="img" aria-label="'+m.name+'">'+body+'</svg>';
  const crown=m.boss&&m.horn!=='crown'?'<path d="M76 76 L86 50 L98 70 L110 44 L122 70 L134 50 L146 76Z" fill="#ffd34d" stroke="#b8860b" stroke-width="3"/>':'';
  return '<svg viewBox="'+(box||'0 0 200 200')+'" role="img" aria-label="'+m.name+'"><defs><clipPath id="mx"><rect width="200" height="200" rx="28"/></clipPath></defs><g clip-path="url(#mx)">'+SXGlyphs.scene(m.hook)+
    '<g transform="translate(24,34) scale(0.76)">'+body+'</g>'+crown+'</g></svg>';
}
function token(kind,hook,boss){
  const base=window.SXStory&&SXStory.look?SXStory.look(kind):{shape:'round',horn:'none',body:'#7ee8a2',belly:'#d8ffe8',eyes:2};
  const m=Object.assign({},base,{name:hook||'怪物',hook:hook,boss:!!boss});
  return '<span class="mark creature'+(boss?' boss':'')+'">'+svg(m,'32 40 136 148')+'</span>';
}

/* 年級越高，怪物血量越多一點，維持大約相同的題數 */
function stage(grade){const pick=SXBank.shuffle(NORMAL.slice()).slice(0,2),boss=BOSS[Math.random()*BOSS.length|0];
  const k=1+(grade-1)*.04;return pick.concat([boss]).map(m=>Object.assign({},m,{hp:Math.round(m.hp*k)}));}

const SKILLS=[['🔥','火球術'],['⚡','閃電擊'],['❄️','冰霜箭'],['🌪️','旋風斬'],['⭐','流星拳'],['💧','水砲'],['🌈','彩虹光束'],['🗡️','勇者之劍']];
window.SXMonsters={stage,svg,token,SKILLS};
})();
