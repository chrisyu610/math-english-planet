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
  return Object.assign({},look,{name,hp:Math.round(hpBase*k),atk,boss,horn:role==='continent'?'crown':look.horn,eyes:role==='continent'?3:look.eyes});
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

window.SXStory={load,PROLOGUE,ENDING,names,monster,continent,city,citiesOf,open,cleared,minionDown,ready,countries};
})();
