/* 主線：真實地理先登場，時空錯亂之後再修正。怪物名字由城市素材組成。 */
(function(){
'use strict';
const LOOK={
  landmark:{shape:'rock',horn:'none',body:'#d4a574',belly:'#f3e0c8',eyes:2},
  animal:{shape:'round',horn:'wing',body:'#7ee8a2',belly:'#d8ffe8',eyes:2},
  building:{shape:'rock',horn:'none',body:'#a8a29e',belly:'#e7e5e4',eyes:2},
  craft:{shape:'mush',horn:'none',body:'#ffb347',belly:'#ffe3b8',eyes:2},
  festival:{shape:'round',horn:'devil',body:'#ff7eb6',belly:'#ffd0e5',eyes:2},
  scene:{shape:'cloud',horn:'dragon',body:'#9d7bff',belly:'#e4d9ff',eyes:2},
  water:{shape:'jelly',horn:'none',body:'#6cc8ff',belly:'#d7f3ff',eyes:2},
  mountain:{shape:'spiky',horn:'none',body:'#94a3b8',belly:'#e2e8f0',eyes:2},
  ice:{shape:'cloud',horn:'none',body:'#dbeafe',belly:'#ffffff',eyes:2}
};
const MINION={
  landmark:h=>'跑掉的'+h+'碎片',
  animal:h=>'受驚的'+h,
  building:h=>'鬆脫的'+h+'磚瓦',
  craft:h=>'散落的'+h,
  festival:h=>'走錯季節的'+h,
  scene:h=>'錯位的'+h,
  water:h=>'倒流的'+h,
  mountain:h=>'滑落的'+h+'石靈',
  ice:h=>'滑動的'+h
};
const BOSS={
  landmark:h=>h+'守護獸',
  animal:h=>h+'巨影',
  building:h=>'盤據'+h+'的守護獸',
  craft:h=>h+'匠靈',
  festival:h=>h+'亂序獸',
  scene:h=>h+'殘影王',
  water:h=>h+'漩渦獸',
  mountain:h=>h+'山靈王',
  ice:h=>h+'冰影'
};

const PROLOGUE=[
  '地球上有五大洲：亞洲、歐洲、非洲、美洲和大洋洲。每個大洲裡有許多國家，國家裡有城市，海上還有著名的島嶼。南極洲在地球最南邊，整片被冰雪蓋住。',
  '這些地方的地理、文化和歷史，都是真實世界的樣子。有的城市靠海，有的在高山裡；有的有古老的城牆和橋，有的有只有那裡才看得到的動物。',
  '有一天，時空不小心錯亂了。不同時代的場景疊到現在的城市上：船錨自己跑出來，橋上多了不該在的守護獸，節日的隊伍出現在錯誤的季節。',
  '你是勇者。你要把錯亂修正回來，讓每個地方恢復原來的樣子。五個大洲各有一片被錯亂打散的聖物碎片。一個大洲的城市全部修正完，才能挑戰那一洲的魔王、取回碎片。五片集齊，時空就會穩定下來。'
];
const ENDING=[
  '五個大洲的城市都恢復了原來的樣子。',
  '五片聖物碎片合在一起，時空穩定下來。各地的地理、文化和歷史，仍是這趟旅途裡認識的真實樣貌。'
];

let pending;
function load(){return pending||(pending=fetch('data/geo.json').then(r=>{if(!r.ok)throw new Error('地圖載入失敗');return r.json();}));}

function names(hook,kind){return {minion:(MINION[kind]||MINION.landmark)(hook),boss:(BOSS[kind]||BOSS.landmark)(hook)};}
function look(kind){return LOOK[kind]||LOOK.landmark;}

function monster(entry,role,grade){
  const kind=entry.kind||entry.bossKind;
  const hook=entry.hook||entry.bossHook;
  const called=names(hook,kind);
  const name=role==='continent'?(entry.bossName||called.boss):role==='boss'?called.boss:called.minion;
  const look=LOOK[kind]||LOOK.landmark;
  const boss=role!=='minion';
  const k=1+(Math.max(1,grade|0)-1)*.04;
  const hpBase=role==='continent'?140:role==='boss'?100:60;
  const atk=role==='continent'?25:role==='boss'?20:15;
  return Object.assign({},look,{name,hook,hp:Math.round(hpBase*k),atk,boss,horn:role==='continent'?'crown':look.horn,eyes:role==='continent'?3:look.eyes});
}

function continent(geo,id){return geo.continents.find(c=>c.id===id);}
function city(geo,id){return geo.cities.find(c=>c.id===id);}
function citiesOf(geo,id){return geo.cities.filter(c=>c.continent===id);}
function open(geo,id,story){const i=geo.order.indexOf(id);return i<=0||story.shards.indexOf(geo.order[i-1])>=0;}
function cleared(story,id){return story.cities[id]==='done';}
function minionDown(story,id){return story.cities[id]==='minion'||story.cities[id]==='done';}
function ready(geo,id,story){return citiesOf(geo,id).every(c=>cleared(story,c.id));}
function countries(list){const out=[],seen=new Map();
  list.forEach(c=>{if(!seen.has(c.country)){const g=[];seen.set(c.country,g);out.push({country:c.country,cities:g});}seen.get(c.country).push(c);});
  return out;}

/* 原創夥伴。對話像漫畫分鏡：頭像、氣泡、點一下繼續，偶爾要你選一句。 */
const CAST={
  juan:{name:'卷卷'},
  deng:{name:'燈燈'},
  shi:{name:'石爺'}
};
function face(mood){
  const smile=mood==='cheer'?'M32 54 Q40 62 48 54':mood==='worry'?'M34 56 Q40 52 46 56':'M34 54 Q40 58 46 54';
  const brow=mood==='worry'?'<path d="M30 40 L36 43 M50 40 L44 43" stroke="#24180f" stroke-width="1.4" stroke-linecap="round"/>':'';
  return '<ellipse cx="34" cy="46" rx="2.4" ry="3" fill="#5a3450"/><ellipse cx="46" cy="46" rx="2.4" ry="3" fill="#5a3450"/>'+
    '<circle cx="34.8" cy="45" r=".8" fill="#fff"/><circle cx="46.8" cy="45" r=".8" fill="#fff"/>'+
    '<circle cx="29" cy="52" r="2.4" fill="#f4a0b4" opacity=".85"/><circle cx="51" cy="52" r="2.4" fill="#f4a0b4" opacity=".85"/>'+
    '<path d="'+smile+'" stroke="#c46a7a" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+brow;
}
const DRAW={
  juan:mood=>'<path d="M16 46 Q40 16 64 46 L60 74 Q40 80 20 74Z" fill="#1aa6a0"/><circle cx="40" cy="44" r="18" fill="#f0c29a"/>'+
    '<path d="M24 38 Q40 26 56 38 Q48 32 40 33 Q32 32 24 38" fill="#24180f"/>'+
    '<circle cx="33" cy="46" r="6.2" fill="none" stroke="#2a2140" stroke-width="1.7"/><circle cx="47" cy="46" r="6.2" fill="none" stroke="#2a2140" stroke-width="1.7"/>'+
    face(mood)+'<rect x="52" y="60" width="16" height="11" rx="2" fill="#f4ead2" stroke="#c4a574" stroke-width="1"/>',
  deng:mood=>'<ellipse cx="40" cy="70" rx="16" ry="4" fill="#e7b15a"/><path d="M34 28 Q40 12 46 28Z" fill="#ffb347"/>'+
    '<rect x="28" y="30" width="24" height="34" rx="10" fill="#f6c453" stroke="#e09a2e" stroke-width="2"/>'+
    '<rect x="36" y="24" width="8" height="8" rx="2" fill="#e07a3d"/>'+face(mood)+
    '<rect x="18" y="46" width="8" height="6" rx="3" fill="#f0c29a"/><rect x="54" y="46" width="8" height="6" rx="3" fill="#f0c29a"/>',
  shi:mood=>'<path d="M18 50 Q40 36 62 50 L58 76 Q40 82 22 76Z" fill="#6d6257"/><circle cx="40" cy="44" r="17" fill="#f0c29a"/>'+
    '<path d="M26 34 H54 Q50 22 40 22 Q30 22 26 34" fill="#8d7a62"/><path d="M30 56 Q40 66 50 56 Q40 70 30 56" fill="#f4efe4"/>'+
    face(mood)
};
function bust(id,mood){
  const draw=DRAW[id]||DRAW.juan;
  return '<span class="bust" aria-hidden="true"><svg viewBox="0 0 80 80">'+draw(mood||'talk')+'</svg></span>';
}
const PROLOGUE_TALK=[
  [
    {who:'juan',text:'我是卷卷，出門都帶著地圖。你看，這顆就是地球。'},
    {who:'juan',text:'上面有五大洲：亞洲、歐洲、非洲、美洲和大洋洲。'},
    {who:'deng',mood:'worry',text:'我是燈燈。南極洲在最南邊，整片是冰。這趟我們先不去那裡挑戰。'}
  ],
  [
    {who:'shi',text:'我是石爺，在老橋邊看了很久。每個大洲裡有國家，國家裡有城市，海上還有著名的島嶼。'},
    {who:'juan',text:'有的城市靠海，有的在高山裡。有的有古老的城牆，有的有只有那裡才看得到的動物。'},
    {who:'shi',text:'這些地理、文化和歷史，都是真實世界的樣子。'}
  ],
  [
    {who:'deng',mood:'worry',text:'不好了。時空不小心錯亂，不同時代的場景疊到現在的城市上。'},
    {who:'juan',text:'船錨自己跑出來，節日的隊伍出現在錯誤的季節。我們不是要改寫那些歷史。'},
    {who:'shi',text:'是要把錯亂修正回去，讓每個地方恢復原來的樣子。'}
  ],
  [
    {who:'shi',text:'五個大洲各有一片聖物碎片。一個大洲的城市全部修正完，才能挑戰那一洲的魔王。'},
    {who:'juan',text:'五片集齊，時空就會穩定下來。你想先從哪裡出發？',choices:[
      {label:'從亞洲開始',ok:true,who:'juan',mood:'cheer',reply:'亞洲在東邊，也是面積最大的一洲。我們先去那裡。'},
      {label:'我想先看南極洲的冰',ok:false,who:'shi',mood:'talk',reply:'南極洲先記住位置就好，那裡沒有要挑戰的城市。這趟從亞洲出發。'}
    ]}
  ]
];
function prologueScript(page){return PROLOGUE_TALK[page]||PROLOGUE_TALK[0];}
function endingScript(){
  return [
    {who:'juan',mood:'cheer',text:'五個大洲的城市都恢復了原來的樣子。'},
    {who:'deng',mood:'cheer',text:'五片聖物碎片合在一起，我的燈也穩穩地亮著。'},
    {who:'shi',text:'各地的地理、文化和歷史，仍是這趟旅途裡認識的真實樣貌。'}
  ];
}
function continentScript(c){
  return [
    {who:'juan',text:c.intro},
    {who:'shi',text:'這一洲的魔王要等城市都修正完，才會出來。',choices:[
      {label:'先去看城市',ok:true,who:'juan',mood:'cheer',reply:'點地圖上的國家，我們跑過去。'},
      {label:'魔王是誰？',ok:true,who:'shi',mood:'talk',reply:c.bossName+'守在附近。'+c.bossFact}
    ]}
  ];
}
function terrainChoice(c){
  const right=c.terrain==='海岸'?'靠海的城市':c.terrain==='內陸'?'內陸城市':'海上的島嶼';
  const wrong=c.terrain==='海岸'?'深山裡的內陸城市':c.terrain==='內陸'?'靠海的港口':'一片內陸平原';
  const choices=[
    {label:right,ok:true,who:'juan',mood:'cheer',reply:'你看對了。'+c.fact},
    {label:wrong,ok:false,who:'juan',mood:'soft',reply:'再看一次。'+c.fact}
  ];
  if((c.id.length)%2)choices.reverse();
  return {who:'juan',text:c.city+'是什麼樣的地方？',choices};
}
function capitalChoice(c){
  const truth=c.capital?(c.city+'是'+c.country+'的首都。'):(c.city+'不是'+c.country+'的首都。');
  const choices=[
    {label:'是，它是首都',ok:!!c.capital,who:'shi',mood:c.capital?'cheer':'soft',reply:(c.capital?'你記得很準。':'這次不對。')+truth},
    {label:'不是首都',ok:!c.capital,who:'shi',mood:!c.capital?'cheer':'soft',reply:(!c.capital?'你記得很準。':'這次不對。')+truth}
  ];
  if((c.city.length)%2)choices.reverse();
  return {who:'shi',text:c.city+'是'+c.country+'的首都嗎？',choices};
}
function cityScript(c,done){
  if(done)return [
    {who:'deng',mood:'cheer',text:c.city+'已經安靜下來，恢復原來的樣子了。'},
    {who:'juan',text:c.fact}
  ];
  const ask=(c.id.charCodeAt(0)%2)?capitalChoice(c):terrainChoice(c);
  return [
    {who:'juan',text:c.fact},
    {who:'deng',mood:'worry',text:'可是時空亂了：'+c.glitch},
    ask
  ];
}
function bossScript(c,where){
  return [
    {who:'shi',text:c.bossFact},
    {who:'deng',mood:'worry',text:'時空錯亂了：'+c.bossGlitch},
    {who:'juan',text:'它鎮守在'+where+'。準備好了，我們就去修正。'}
  ];
}
const ASIDE={
  ready:[
    {who:'juan',mood:'talk',text:'題目來了，慢慢看。'},
    {who:'deng',mood:'talk',text:'我在旁邊照著，不急。'}
  ],
  hit:[
    {who:'deng',mood:'cheer',text:'打中了！'},
    {who:'juan',mood:'cheer',text:'這題算對了。'},
    {who:'shi',mood:'cheer',text:'好，繼續。'}
  ],
  hurt:[
    {who:'juan',mood:'soft',text:'沒關係，再看一次題目。'},
    {who:'deng',mood:'worry',text:'燈晃了一下，我們再試。'}
  ]
};
let asideN=0;
function aside(kind){
  const list=ASIDE[kind]||ASIDE.ready;
  const line=list[asideN++%list.length];
  return {who:line.who,mood:line.mood,name:CAST[line.who].name,text:line.text};
}
function resultLine(win,role){
  const line=!win?{who:'shi',mood:'soft',text:'先喘口氣。題目還在，可以再來。'}
    :role==='continent'?{who:'shi',mood:'cheer',text:'這片聖物碎片回到手裡了。'}
    :role==='boss'?{who:'juan',mood:'cheer',text:'這座城市回到原來的樣子了。'}
    :{who:'deng',mood:'cheer',text:'小兵退開了。城裡的魔王還在。'};
  return {who:line.who,mood:line.mood,name:CAST[line.who].name,text:line.text};
}
function partyLine(id){
  const lines={
    juan:{mood:'talk',text:'點大洲之前，先看看它在地圖的哪裡。真實的位置我畫在地圖上了。'},
    deng:{mood:'talk',text:'鎖住的大洲，要等上一片聖物碎片回來，燈才會帶路。'},
    shi:{mood:'talk',text:'南極洲在最南邊，先記住它被冰蓋住。這趟不在那裡挑戰。'}
  };
  const line=lines[id]||lines.juan;
  return {who:id,mood:line.mood,name:CAST[id].name,text:line.text};
}

window.SXStory={load,PROLOGUE,ENDING,names,look,monster,continent,city,citiesOf,open,cleared,minionDown,ready,countries,CAST,bust,prologueScript,endingScript,continentScript,cityScript,bossScript,aside,resultLine,partyLine};
})();
