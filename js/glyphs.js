/* 每個關卡的小圖。地圖上的標記、列表和戰鬥畫像都用同一張。 */
(function(){
'use strict';
const D={
  panda:()=>'<rect x="6" y="4" width="7" height="56" rx="3" fill="#2f8a3a"/><rect x="16" y="8" width="7" height="52" rx="3" fill="#3e9a46"/><ellipse cx="9" cy="14" rx="8" ry="4" fill="#7dcc6a"/><ellipse cx="19" cy="22" rx="8" ry="4" fill="#7dcc6a"/><ellipse cx="10" cy="34" rx="7" ry="3" fill="#7dcc6a"/><circle cx="44" cy="38" r="14" fill="#fff" stroke="#1c1c1c" stroke-width="3"/><circle cx="34" cy="26" r="6" fill="#1c1c1c"/><circle cx="54" cy="26" r="6" fill="#1c1c1c"/><ellipse cx="39" cy="38" rx="4" ry="5" fill="#1c1c1c"/><ellipse cx="49" cy="38" rx="4" ry="5" fill="#1c1c1c"/><ellipse cx="44" cy="45" rx="3" ry="2" fill="#1c1c1c"/>',
  tower:c=>'<rect x="28" y="8" width="8" height="48" fill="'+c+'"/><polygon points="26,14 32,4 38,14" fill="'+c+'"/><rect x="18" y="28" width="28" height="6" rx="1" fill="'+c+'"/><rect x="22" y="44" width="20" height="12" fill="#c4b49a"/>',
  towers:c=>'<rect x="16" y="16" width="10" height="40" fill="'+c+'"/><rect x="38" y="10" width="10" height="46" fill="'+c+'"/><polygon points="14,20 21,8 28,20" fill="'+c+'"/><polygon points="36,14 43,4 50,14" fill="'+c+'"/>',
  castle:c=>'<rect x="12" y="28" width="40" height="28" fill="'+c+'"/><rect x="10" y="16" width="12" height="40" fill="'+c+'"/><rect x="42" y="16" width="12" height="40" fill="'+c+'"/><path d="M10 16 h4 v-6 h4 v6 h4 M42 16 h4 v-6 h4 v6 h4" fill="'+c+'"/><rect x="28" y="40" width="10" height="16" fill="#5c3b22"/>',
  house:c=>'<polygon points="8,32 32,12 56,32" fill="'+c+'"/><rect x="16" y="32" width="32" height="24" fill="#f3e6cf"/><rect x="28" y="40" width="10" height="16" fill="#6b4423"/>',
  palace:c=>'<rect x="8" y="30" width="48" height="26" fill="'+c+'"/><polygon points="6,30 32,12 58,30" fill="#a33b32"/><rect x="18" y="36" width="8" height="12" fill="#f4e2b0"/><rect x="38" y="36" width="8" height="12" fill="#f4e2b0"/><rect x="28" y="40" width="8" height="16" fill="#5c3b22"/>',
  harbor:c=>'<path d="M6 40 Q32 28 58 40 L58 48 L6 48Z" fill="'+c+'"/><path d="M14 40 L22 18 L30 40" fill="#f4efe4"/><rect x="34" y="26" width="16" height="14" fill="#c47b4a"/><rect x="8" y="46" width="48" height="6" fill="#8d6a45"/>',
  building:c=>'<rect x="14" y="12" width="36" height="44" fill="'+c+'"/><rect x="20" y="18" width="6" height="6" fill="#f4e7c2"/><rect x="30" y="18" width="6" height="6" fill="#f4e7c2"/><rect x="40" y="18" width="6" height="6" fill="#f4e7c2"/><rect x="20" y="30" width="6" height="6" fill="#f4e7c2"/><rect x="30" y="30" width="6" height="6" fill="#f4e7c2"/><rect x="40" y="30" width="6" height="6" fill="#f4e7c2"/>',
  river:c=>'<path d="M8 8 C20 20 12 28 24 36 C36 44 28 52 44 58" fill="none" stroke="'+c+'" stroke-width="8" stroke-linecap="round"/><path d="M18 14 C28 22 22 30 34 40" fill="none" stroke="#b7e6f5" stroke-width="3" stroke-linecap="round"/>',
  wall:c=>'<path d="M4 40 L20 28 L36 38 L58 22 L58 36 L36 50 L20 42 L4 52Z" fill="'+c+'"/><rect x="16" y="22" width="6" height="10" fill="'+c+'"/><rect x="32" y="30" width="6" height="10" fill="'+c+'"/><rect x="48" y="16" width="6" height="10" fill="'+c+'"/>',
  yurt:c=>'<path d="M8 40 Q32 8 56 40Z" fill="'+c+'"/><rect x="10" y="40" width="44" height="12" fill="#c4a574"/><path d="M32 16 V40" stroke="#f4efe4" stroke-width="2"/>',
  gate:c=>'<rect x="10" y="18" width="10" height="38" fill="'+c+'"/><rect x="44" y="18" width="10" height="38" fill="'+c+'"/><path d="M10 28 Q32 4 54 28" fill="none" stroke="'+c+'" stroke-width="8"/>',
  dome:c=>'<rect x="10" y="36" width="44" height="20" fill="#f4efe4"/><path d="M12 36 Q32 8 52 36Z" fill="'+c+'"/><rect x="29" y="22" width="6" height="14" fill="'+c+'"/><circle cx="32" cy="18" r="3" fill="#f4e2b0"/>',
  umbrella:c=>'<path d="M8 30 Q32 6 56 30Z" fill="'+c+'"/><path d="M8 30 Q20 24 32 30 Q44 24 56 30" fill="none" stroke="#f4efe4" stroke-width="2"/><rect x="30" y="30" width="4" height="24" fill="#6b4423"/>',
  lake:c=>'<ellipse cx="32" cy="36" rx="24" ry="14" fill="'+c+'"/><ellipse cx="28" cy="34" rx="10" ry="5" fill="#d7f3ff" opacity=".7"/>',
  lion:c=>'<circle cx="34" cy="34" r="12" fill="'+c+'"/><path d="M22 28 Q10 18 18 40" fill="none" stroke="'+c+'" stroke-width="4"/><path d="M46 26 Q58 14 54 36" fill="none" stroke="'+c+'" stroke-width="4"/><circle cx="30" cy="32" r="2" fill="#1c1c1c"/><circle cx="38" cy="32" r="2" fill="#1c1c1c"/>',
  wreath:c=>'<circle cx="32" cy="32" r="16" fill="none" stroke="'+c+'" stroke-width="8"/><circle cx="32" cy="14" r="4" fill="#e24c4c"/><circle cx="46" cy="24" r="3" fill="#f4e2b0"/>',
  bay:c=>'<path d="M4 20 L24 20 L28 48 L8 48Z" fill="#8fc56a"/><path d="M24 18 Q40 36 58 22 L58 52 L28 52Z" fill="'+c+'"/>',
  mountain:c=>'<polygon points="6,54 24,16 34,36 44,8 60,54" fill="'+c+'"/><polygon points="44,8 50,22 38,22" fill="#f7fbff"/>',
  temple:c=>'<rect x="14" y="34" width="36" height="22" fill="'+c+'"/><polygon points="8,34 32,16 56,34" fill="#a33b32"/><rect x="28" y="40" width="8" height="16" fill="#3d2a1a"/><rect x="18" y="40" width="6" height="10" fill="#1c1c1c"/>',
  gulf:c=>'<path d="M6 16 L28 16 L24 54 L8 54Z" fill="#c2a36b"/><path d="M24 14 Q48 32 36 56 L58 50 L58 18Z" fill="'+c+'"/>',
  strait:c=>'<rect x="6" y="8" width="18" height="48" fill="#8fc56a"/><rect x="40" y="8" width="18" height="48" fill="#8fc56a"/><rect x="24" y="8" width="16" height="48" fill="'+c+'"/>',
  clock:c=>'<rect x="26" y="8" width="12" height="48" fill="'+c+'"/><circle cx="32" cy="22" r="8" fill="#f7fbff"/><path d="M32 22 L32 16 M32 22 L36 24" stroke="#1c1c1c" stroke-width="2"/>',
  museum:c=>'<polygon points="6,28 32,10 58,28" fill="'+c+'"/><rect x="10" y="28" width="6" height="26" fill="'+c+'"/><rect x="22" y="28" width="6" height="26" fill="'+c+'"/><rect x="36" y="28" width="6" height="26" fill="'+c+'"/><rect x="48" y="28" width="6" height="26" fill="'+c+'"/>',
  arena:c=>'<ellipse cx="32" cy="40" rx="22" ry="12" fill="'+c+'"/><path d="M10 40 Q10 16 32 16 Q54 16 54 40" fill="none" stroke="'+c+'" stroke-width="6"/><ellipse cx="32" cy="40" rx="10" ry="5" fill="#e7c48a"/>',
  canal:c=>'<path d="M8 8 C18 24 14 36 28 48 C40 58 36 58 48 48" fill="none" stroke="'+c+'" stroke-width="10" stroke-linecap="round"/><rect x="20" y="24" width="18" height="6" fill="#c4b49a"/>',
  spires:c=>'<polygon points="18,54 22,16 26,54" fill="'+c+'"/><polygon points="30,54 34,8 38,54" fill="'+c+'"/><polygon points="42,54 46,20 50,54" fill="'+c+'"/>',
  ship:c=>'<path d="M8 40 L56 40 L48 52 L16 52Z" fill="'+c+'"/><rect x="30" y="12" width="3" height="28" fill="#6b4423"/><polygon points="33,14 50,28 33,32" fill="#f7fbff"/>',
  anchor:c=>'<circle cx="32" cy="14" r="6" fill="none" stroke="'+c+'" stroke-width="4"/><rect x="29" y="18" width="6" height="28" fill="'+c+'"/><path d="M14 34 H50" stroke="'+c+'" stroke-width="5"/><path d="M16 46 Q32 58 48 46" fill="none" stroke="'+c+'" stroke-width="5"/>',
  windmill:c=>'<polygon points="28,54 32,24 36,54" fill="'+c+'"/><rect x="14" y="20" width="36" height="6" transform="rotate(-30 32 24)" fill="#f4efe4"/><rect x="14" y="20" width="36" height="6" transform="rotate(60 32 24)" fill="#d9c7a2"/>',
  square:c=>'<rect x="10" y="16" width="44" height="36" fill="none" stroke="'+c+'" stroke-width="4"/><rect x="24" y="28" width="16" height="12" fill="'+c+'"/>',
  music:c=>'<ellipse cx="22" cy="46" rx="8" ry="6" fill="'+c+'"/><rect x="28" y="14" width="4" height="32" fill="'+c+'"/><rect x="28" y="12" width="22" height="4" fill="'+c+'"/>',
  fjord:c=>'<polygon points="4,8 22,8 16,56 4,56" fill="#8fc56a"/><polygon points="42,8 60,8 60,56 36,56" fill="#8fc56a"/><polygon points="16,8 42,8 36,56 16,56" fill="'+c+'"/>',
  islands:c=>'<ellipse cx="18" cy="40" rx="10" ry="6" fill="#8fc56a"/><ellipse cx="40" cy="28" rx="12" ry="7" fill="#8fc56a"/><ellipse cx="48" cy="46" rx="8" ry="5" fill="#8fc56a"/><path d="M4 50 H60" stroke="'+c+'" stroke-width="3"/>',
  rock:c=>'<polygon points="10,50 18,22 32,34 44,14 58,50" fill="'+c+'"/>',
  bridge:c=>'<path d="M6 36 Q20 16 32 36 Q44 16 58 36" fill="none" stroke="'+c+'" stroke-width="5"/><rect x="8" y="36" width="4" height="16" fill="'+c+'"/><rect x="30" y="36" width="4" height="16" fill="'+c+'"/><rect x="52" y="36" width="4" height="16" fill="'+c+'"/>',
  statue:c=>'<circle cx="32" cy="16" r="6" fill="'+c+'"/><path d="M24 24 H40 L36 48 H28Z" fill="'+c+'"/><rect x="20" y="48" width="24" height="6" fill="#c4b49a"/>',
  lighthouse:c=>'<rect x="28" y="16" width="8" height="36" fill="'+c+'"/><polygon points="26,16 32,6 38,16" fill="#e24c4c"/><rect x="28" y="24" width="8" height="4" fill="#f7fbff"/><path d="M36 22 L52 16 L52 28Z" fill="#f4e2b0" opacity=".8"/>',
  cape:c=>'<path d="M8 16 L40 20 L28 56 L8 52Z" fill="#8fc56a"/><path d="M28 20 Q50 30 36 56 L58 48 L58 16Z" fill="'+c+'"/>',
  gold:c=>'<polygon points="32,8 40,24 58,26 44,38 48,56 32,46 16,56 20,38 6,26 24,24" fill="'+c+'"/>',
  tree:c=>'<rect x="29" y="36" width="6" height="18" fill="#6b4423"/><circle cx="32" cy="26" r="14" fill="'+c+'"/><circle cx="22" cy="30" r="8" fill="'+c+'"/>',
  giraffe:c=>'<rect x="28" y="20" width="6" height="28" fill="'+c+'"/><circle cx="36" cy="16" r="8" fill="'+c+'"/><rect x="22" y="46" width="4" height="10" fill="'+c+'"/><rect x="34" y="46" width="4" height="10" fill="'+c+'"/><circle cx="30" cy="28" r="2" fill="#6b4423"/>',
  fort:c=>'<rect x="12" y="26" width="40" height="28" fill="'+c+'"/><path d="M12 26 h6 v-8 h6 v8 h6 v-8 h6 v8 h6 v-8 h6 v8" fill="'+c+'"/><rect x="28" y="38" width="8" height="16" fill="#2c2416"/>',
  lantern:c=>'<rect x="24" y="16" width="16" height="28" rx="4" fill="'+c+'"/><rect x="30" y="8" width="4" height="8" fill="#6b4423"/><rect x="28" y="24" width="8" height="10" fill="#f4e2b0"/>',
  hills:c=>'<path d="M4 48 Q16 24 28 48 Q40 20 56 48Z" fill="'+c+'"/>',
  lemur:c=>'<ellipse cx="30" cy="40" rx="12" ry="14" fill="'+c+'"/><circle cx="42" cy="24" r="8" fill="'+c+'"/><circle cx="46" cy="22" r="3" fill="#f7fbff"/><path d="M48 20 Q58 10 54 28" fill="'+c+'"/>',
  columns:c=>'<rect x="12" y="16" width="6" height="36" fill="'+c+'"/><rect x="29" y="12" width="6" height="40" fill="'+c+'"/><rect x="46" y="16" width="6" height="36" fill="'+c+'"/><rect x="8" y="12" width="48" height="6" fill="'+c+'"/>',
  hall:c=>'<ellipse cx="32" cy="36" rx="20" ry="16" fill="'+c+'"/><rect x="22" y="28" width="20" height="20" fill="#f4efe4"/><polygon points="18,28 32,12 46,28" fill="#a33b32"/>',
  alley:c=>'<polygon points="8,54 24,12 28,12 20,54" fill="'+c+'"/><polygon points="56,54 40,12 36,12 44,54" fill="#a89880"/><rect x="26" y="28" width="8" height="10" fill="#f4e2b0"/>',
  wave:c=>'<path d="M4 28 Q16 16 28 28 T52 28" fill="none" stroke="'+c+'" stroke-width="6" stroke-linecap="round"/><path d="M4 44 Q16 32 28 44 T52 44" fill="none" stroke="'+c+'" stroke-width="6" stroke-linecap="round"/>',
  capitol:c=>'<rect x="8" y="32" width="48" height="22" fill="'+c+'"/><path d="M18 32 Q32 10 46 32Z" fill="'+c+'"/><rect x="28" y="40" width="8" height="14" fill="#f4efe4"/>',
  whitehouse:c=>'<rect x="8" y="28" width="48" height="26" fill="'+c+'"/><rect x="20" y="16" width="24" height="12" fill="'+c+'"/><rect x="28" y="38" width="8" height="16" fill="#1d4e89"/>',
  sign:c=>'<rect x="8" y="22" width="48" height="16" rx="2" fill="'+c+'"/><rect x="14" y="38" width="4" height="16" fill="#6b4423"/><rect x="46" y="38" width="4" height="16" fill="#6b4423"/>',
  pyramid:c=>'<polygon points="8,52 32,12 56,52" fill="'+c+'"/><polygon points="32,12 56,52 40,52" fill="#c4a15a"/>',
  plant:c=>'<path d="M32 54 V20" stroke="'+c+'" stroke-width="4"/><ellipse cx="22" cy="24" rx="10" ry="5" fill="'+c+'" transform="rotate(-30 22 24)"/><ellipse cx="44" cy="22" rx="10" ry="5" fill="'+c+'" transform="rotate(30 44 22)"/>',
  houses:c=>'<polygon points="6,36 18,22 30,36" fill="#e24c4c"/><rect x="8" y="36" width="20" height="16" fill="#f3e6cf"/><polygon points="28,32 44,18 58,32" fill="#2a6f97"/><rect x="32" y="32" width="22" height="20" fill="#f7e7a1"/>',
  glacier:c=>'<polygon points="6,50 20,18 34,50" fill="'+c+'"/><polygon points="28,50 44,12 60,50" fill="#d7eaf8"/><path d="M16 50 H48" stroke="#7ec8e3" stroke-width="4"/>',
  mask:c=>'<ellipse cx="32" cy="34" rx="16" ry="18" fill="'+c+'"/><ellipse cx="26" cy="32" rx="4" ry="6" fill="#1c1c1c"/><ellipse cx="40" cy="32" rx="4" ry="6" fill="#1c1c1c"/><path d="M26 44 Q32 48 38 44" stroke="#1c1c1c" stroke-width="2" fill="none"/>',
  skyline:c=>'<rect x="8" y="28" width="10" height="26" fill="'+c+'"/><rect x="22" y="16" width="12" height="38" fill="'+c+'"/><rect x="38" y="24" width="16" height="30" fill="#8aa0b0"/>',
  shoe:c=>'<path d="M10 36 Q24 20 40 28 L54 34 L54 44 L10 44Z" fill="'+c+'"/>',
  ruins:c=>'<rect x="12" y="20" width="8" height="32" fill="'+c+'"/><rect x="28" y="28" width="8" height="24" fill="'+c+'"/><rect x="44" y="16" width="8" height="36" fill="'+c+'"/><polygon points="8,52 56,52 50,44 14,44" fill="#a89880"/>',
  monument:c=>'<rect x="28" y="10" width="8" height="36" fill="'+c+'"/><rect x="16" y="46" width="32" height="8" fill="#c4b49a"/><circle cx="32" cy="10" r="4" fill="#e24c4c"/>',
  stairs:c=>'<rect x="8" y="44" width="48" height="8" fill="'+c+'"/><rect x="14" y="34" width="36" height="8" fill="'+c+'"/><rect x="20" y="24" width="24" height="8" fill="'+c+'"/><rect x="26" y="14" width="12" height="8" fill="'+c+'"/>',
  port:c=>'<rect x="6" y="40" width="52" height="8" fill="#8d6a45"/><rect x="14" y="22" width="14" height="18" fill="'+c+'"/><path d="M36 40 L44 16 L52 40" fill="#f4efe4"/>',
  tram:c=>'<rect x="8" y="24" width="48" height="22" rx="4" fill="'+c+'"/><rect x="14" y="28" width="10" height="8" fill="#d7f3ff"/><rect x="28" y="28" width="10" height="8" fill="#d7f3ff"/><circle cx="18" cy="48" r="4" fill="#1c1c1c"/><circle cx="46" cy="48" r="4" fill="#1c1c1c"/>',
  coral:c=>'<path d="M32 54 C28 40 18 36 16 24 C22 28 26 24 24 14 C30 22 34 18 36 8 C38 20 44 22 48 14 C44 28 40 32 36 40Z" fill="'+c+'"/>',
  cable:c=>'<path d="M6 40 Q32 8 58 40" fill="none" stroke="'+c+'" stroke-width="3"/><rect x="26" y="22" width="12" height="8" rx="2" fill="#e24c4c"/><rect x="8" y="36" width="4" height="16" fill="#6b4423"/><rect x="52" y="36" width="4" height="16" fill="#6b4423"/>',
  volcano:c=>'<polygon points="8,54 26,20 32,32 40,16 56,54" fill="'+c+'"/><polygon points="28,24 32,12 36,24" fill="#e24c4c"/><circle cx="30" cy="10" r="3" fill="#f4e2b0"/>',
  reef:c=>'<ellipse cx="20" cy="40" rx="12" ry="8" fill="'+c+'"/><ellipse cx="40" cy="32" rx="14" ry="8" fill="#7dcc6a"/><ellipse cx="46" cy="46" rx="10" ry="6" fill="'+c+'"/>',
  market:c=>'<polygon points="8,28 32,12 56,28" fill="'+c+'"/><rect x="14" y="28" width="36" height="22" fill="#f3e6cf"/><rect x="18" y="34" width="8" height="8" fill="#e24c4c"/><rect x="30" y="34" width="8" height="8" fill="#2f8a3a"/><rect x="42" y="34" width="6" height="8" fill="#e2c16a"/>',
  beach:c=>'<path d="M4 36 Q16 28 28 36 T52 36 V44 H4Z" fill="'+c+'"/><path d="M4 46 H60 V54 H4Z" fill="#e7d3a1"/>',
  eiffel:c=>'<path d="M32 6 L38 54 H26Z" fill="'+c+'"/><path d="M14 54 L32 6 L50 54" fill="none" stroke="'+c+'" stroke-width="4"/><path d="M18 32 H46" stroke="'+c+'" stroke-width="3"/>',
  torch:c=>'<rect x="29" y="28" width="6" height="24" fill="'+c+'"/><path d="M24 28 Q32 6 40 28Z" fill="#e24c4c"/><path d="M28 20 Q32 10 36 20" fill="#f4e2b0"/>',
  sails:c=>'<path d="M8 50 Q20 16 32 50 Q44 12 58 50Z" fill="'+c+'"/>',
  greatwall:c=>'<path d="M4 44 C16 20 28 48 40 24 C50 8 58 28 60 20 L60 36 C50 44 42 28 32 46 C20 58 12 36 4 52Z" fill="'+c+'"/>'
};
const HOOK={
  '貓熊':['panda'],
  '台北101':['tower','#1d4e89'],'晴空塔':['tower','#c23b4a'],'哈利法塔':['tower','#c9a227'],'電視塔':['tower','#3d6b8a'],'燈塔石':['lighthouse','#f4efe4'],
  '雙峰塔':['towers','#c9a227'],
  '大阪城':['castle','#d7d3cc'],'安平古堡':['castle','#c4b49a'],'愛丁堡城堡':['castle','#6d6257'],'安卡拉城堡':['castle','#b08968'],
  '町屋':['house','#8d3b3b'],'彩色老屋':['houses'],'白色現代建築':['building','#f7fbff'],'外灘大樓':['building','#d7c4a3'],
  '景福宮':['palace','#c23b4a'],'故宮':['palace','#a33b32'],'羅浮宮':['museum','#d7cfc2'],'王宮':['palace','#c4a574'],'白宮':['whitehouse','#f7fbff'],'國會山莊':['capitol','#f4efe4'],'圓形大會堂':['hall','#d7cfc2'],
  '釜山港':['harbor','#3d7ea6'],'馬賽港':['harbor','#3d7ea6'],'雅加達港':['harbor','#c47b4a'],'拉哥斯港':['harbor','#2a6f97'],'河港':['port','#c47b4a'],'港口市場':['market','#c23b4a'],
  '珠江':['river','#3d8ec4'],'昭披耶河':['river','#3d8ec4'],'西貢河':['river','#3d8ec4'],'利菲河':['river','#3d8ec4'],'維斯瓦河':['river','#3d8ec4'],'多瑙河':['river','#3d8ec4'],'尼羅河':['river','#3d8ec4'],'湄公河':['river','#3d8ec4'],
  '西安城牆':['wall','#8d6a45'],'紅場城牆':['wall','#a33b32'],'萬里長城':['greatwall','#8d6a45'],
  '蒙古包':['yurt','#f4efe4'],
  '紅堡':['fort','#a33b32'],'海濱堡壘':['fort','#c4b49a'],
  '印度門':['gate','#c4a574'],'布蘭登堡門':['gate','#d7cfc2'],
  '泰姬瑪哈陵':['dome','#f7fbff'],
  '紙傘':['umbrella','#e24c4c'],
  '還劍湖':['lake','#3d8ec4'],'密西根湖':['lake','#3d8ec4'],'圓形人工湖':['lake','#7ec8e3'],
  '魚尾獅':['lion','#f4efe4'],
  '花環':['wreath','#2f8a3a'],
  '馬尼拉灣':['bay','#3d8ec4'],'幾內亞灣':['gulf','#3d8ec4'],'波斯灣':['gulf','#3d8ec4'],
  '喜馬拉雅山':['mountain','#8aa0b0'],'阿爾卑斯山':['mountain','#8aa0b0'],'安地斯山':['mountain','#8d7a62'],'乞力馬扎羅山':['mountain','#6d6257'],'高原山丘':['hills','#8d9a6a'],
  '吳哥窟':['temple','#c4a574'],'帕特農神廟':['temple','#e7d7b8'],'聖家堂':['spires','#c4b49a'],
  '博斯普魯斯海峽':['strait','#3d8ec4'],
  '大笨鐘':['clock','#c4a574'],'市政廳鐘樓':['clock','#6d6257'],
  '競技場':['arena','#c4a574'],
  '威尼斯運河':['canal','#3d8ec4'],
  '老帆船':['ship','#6b4423'],'港邊船錨':['anchor','#5c6b73'],
  '風車':['windmill','#c4a574'],
  '大廣場':['square','#c4b49a'],
  '樂譜':['music','#1c1c1c'],
  '峽灣':['fjord','#3d8ec4'],
  '群島海水':['islands','#3d8ec4'],
  '火山岩':['rock','#5c4638'],'巨岩':['rock','#a33b32'],'高原石':['rock','#8d7a62'],
  '查理大橋':['bridge','#8d6a45'],'布魯克林橋':['bridge','#6d6257'],'海港大橋':['bridge','#5c6b73'],
  '港灣雕像':['statue','#6d9a4a'],'港灣火炬':['torch','#c9a227'],
  '好望角':['cape','#3d8ec4'],'太平洋岸':['cape','#3d8ec4'],
  '金礦石':['gold','#e2b33a'],
  '藍花楹':['tree','#7a5af0'],
  '長頸鹿':['giraffe','#e2b33a'],'狐猴':['lemur','#6d6257'],
  '市集燈籠':['lantern','#e24c4c'],
  '古城石柱':['columns','#e7d7b8'],
  '老城巷道':['alley','#c4b49a'],
  '西岸海浪':['wave','#3d8ec4'],'太平洋浪':['wave','#3d8ec4'],'海灘浪潮':['beach','#3d8ec4'],
  '好萊塢招牌':['sign','#f4efe4'],
  '太陽金字塔':['pyramid','#e2c16a'],'金字塔':['pyramid','#e2c16a'],
  '龍舌蘭':['plant','#2f8a3a'],
  '冰河':['glacier','#e7f2fa'],
  '嘉年華面具':['mask','#e24c4c'],
  '城市高樓':['skyline','#5c6b73'],
  '探戈舞鞋':['shoe','#1c1c1c'],
  '馬丘比丘':['ruins','#8d7a62'],
  '赤道紀念碑':['monument','#c4a574'],
  '山城石階':['stairs','#c4b49a'],
  '市區電車':['tram','#2f8a3a'],
  '珊瑚':['coral','#e24c4c'],'珊瑚礁':['reef','#e28b6a'],
  '登山纜車':['cable','#5c6b73'],
  '火山錐':['volcano','#6d6257'],
  '艾菲爾鐵塔':['eiffel','#6d6257'],
  '歌劇院白帆':['sails','#f7fbff']
};
function inner(hook){
  const spec=HOOK[hook]||['rock','#8d7a62'];
  const fn=D[spec[0]]||D.rock;
  return fn(spec[1]||'#8d7a62');
}
function mark(hook,boss){
  const crown=boss?'<path d="M18 8 L22 2 L26 8 L32 1 L38 8 L42 2 L46 8Z" fill="#ffd34d"/>':'';
  return '<span class="mark'+(boss?' boss':'')+'" aria-hidden="true"><svg viewBox="0 0 64 64">'+inner(hook)+crown+'</svg></span>';
}
const SCENE_FOR={
  panda:'bamboo',tree:'forest',plant:'forest',wreath:'forest',lemur:'forest',giraffe:'savanna',
  mountain:'peaks',hills:'hills',volcano:'volcano',rock:'rocks',glacier:'ice',stairs:'town',ruins:'ruins',cable:'peaks',
  river:'river',lake:'lake',canal:'canal',bridge:'river',
  harbor:'harbor',port:'harbor',ship:'sea',anchor:'harbor',bay:'sea',gulf:'sea',cape:'sea',wave:'sea',beach:'beach',strait:'sea',fjord:'fjord',islands:'islands',statue:'harbor',lighthouse:'sea',sails:'harbor',torch:'harbor',lion:'harbor',
  coral:'reef',reef:'reef',
  pyramid:'desert',gold:'desert',
  yurt:'steppe',umbrella:'town',
  castle:'castle',palace:'palace',fort:'castle',wall:'wall',greatwall:'wall',gate:'gate',dome:'dome',temple:'temple',spires:'temple',
  tower:'city',towers:'city',building:'city',skyline:'city',clock:'city',whitehouse:'city',capitol:'city',hall:'city',museum:'city',columns:'ruins',eiffel:'city',sign:'city',tram:'city',
  house:'town',houses:'town',alley:'town',market:'market',lantern:'festival',music:'town',square:'town',shoe:'town',monument:'town',arena:'town',windmill:'fields',mask:'festival'
};
function sceneKey(hook){
  const spec=HOOK[hook]||['tree'];
  return SCENE_FOR[spec[0]]||'forest';
}
function sky(a,b,c){
  return '<rect width="200" height="200" fill="'+a+'"/><circle cx="168" cy="36" r="16" fill="#fff6d0"/><path d="M0 86 Q52 62 104 84 T200 74 V200 H0Z" fill="'+b+'"/><path d="M0 124 Q70 102 128 126 T200 112 V200 H0Z" fill="'+c+'"/>';
}
function stalks(xs,base){
  return xs.map((x,i)=>{
    const h=78+(i%3)*16,y=(base||168)-h,col=i%2?'#2c7a34':'#3e9a46';
    return '<rect x="'+x+'" y="'+y+'" width="8" height="'+(h+8)+'" rx="4" fill="'+col+'"/><ellipse cx="'+(x+2)+'" cy="'+(y+16)+'" rx="16" ry="5" fill="#9adf88" transform="rotate(-22 '+(x+2)+' '+(y+16)+')"/><ellipse cx="'+(x+8)+'" cy="'+(y+38)+'" rx="14" ry="4" fill="#c6efb0" transform="rotate(18 '+(x+8)+' '+(y+38)+')"/>';
  }).join('');
}
function pines(xs){
  return xs.map((x,i)=>{
    const y=150-(i%2)*8;
    return '<polygon points="'+x+','+(y-52)+' '+(x-16)+','+(y-16)+' '+(x+16)+','+(y-16)+'" fill="#1d6b32"/><polygon points="'+x+','+(y-34)+' '+(x-20)+','+y+' '+(x+20)+','+y+'" fill="#2f8a3a"/><rect x="'+(x-3)+'" y="'+y+'" width="6" height="16" fill="#6b4423"/>';
  }).join('');
}
function roofs(list){
  return list.map(([x,y,col])=>'<polygon points="'+(x-16)+','+y+' '+x+','+(y-14)+' '+(x+16)+','+y+'" fill="'+col+'"/><rect x="'+(x-13)+'" y="'+y+'" width="26" height="16" fill="#f6ecd8"/><rect x="'+(x-3)+'" y="'+(y+6)+'" width="7" height="10" fill="#6b4423"/>').join('');
}
const SC={
  bamboo:()=>sky('#d9f3c4','#8fc56a','#4f9442')+stalks([6,22,38,148,166,184])+stalks([14,30,156,174],150)+'<ellipse cx="100" cy="176" rx="42" ry="8" fill="#2f6b32" opacity=".25"/>',
  forest:()=>sky('#cfe8c0','#3d8a4c','#1d5c30')+pines([18,40,160,182])+'<circle cx="28" cy="168" r="5" fill="#f4e2b0"/><circle cx="172" cy="164" r="4" fill="#e24c4c"/>',
  savanna:()=>sky('#f6e7b2','#d2b15a','#b8903e')+'<rect x="16" y="132" width="5" height="36" fill="#6b4423"/><ellipse cx="18" cy="128" rx="28" ry="8" fill="#6a8f3a"/><circle cx="168" cy="150" r="10" fill="#c4a574"/><path d="M150 168 Q168 150 186 168" fill="none" stroke="#8d6a45" stroke-width="4"/>',
  peaks:()=>sky('#d5e6f4','#8aa0b0','#6d7c62')+'<polygon points="8,150 36,78 64,150" fill="#9aa8b4"/><polygon points="36,78 46,98 26,98" fill="#f7fbff"/><polygon points="136,156 168,70 198,156" fill="#7d8b98"/><polygon points="168,70 178,92 158,92" fill="#f7fbff"/>'+pines([78,112]),
  hills:()=>sky('#e4f0d4','#9aaf72','#7d9458')+'<path d="M0 150 Q40 120 80 148 T160 136 T200 150 V200 H0Z" fill="#8ea56a"/>'+pines([24,170]),
  volcano:()=>sky('#f6d7c4','#8d6a52','#6d5344')+'<polygon points="18,168 70,78 118,168" fill="#6d5344"/><polygon points="70,78 86,108 54,108" fill="#e24c4c"/><circle cx="62" cy="70" r="6" fill="#f4e2b0" opacity=".8"/><circle cx="168" cy="150" r="14" fill="#5c4638"/>',
  rocks:()=>sky('#e7e0d4','#b3a898','#8d7a62')+'<polygon points="10,168 28,118 52,168" fill="#8d7a62"/><polygon points="140,172 162,112 190,172" fill="#6d6257"/><circle cx="78" cy="160" r="12" fill="#a89880"/>',
  ice:()=>sky('#eef6fb','#d5e6f2','#f7fbff')+'<polygon points="16,168 40,96 64,168" fill="#f7fbff" stroke="#b7d4ea"/><polygon points="140,170 168,88 196,170" fill="#e7f2fa" stroke="#9ec4de"/><circle cx="30" cy="40" r="3" fill="#fff"/><circle cx="80" cy="28" r="2" fill="#fff"/><circle cx="120" cy="48" r="2.5" fill="#fff"/>',
  ruins:()=>sky('#f0e6d4','#c4b49a','#a89880')+'<rect x="12" y="108" width="10" height="60" fill="#d7cfc2"/><rect x="30" y="124" width="8" height="44" fill="#c4b49a"/><rect x="156" y="100" width="12" height="68" fill="#d7cfc2"/><rect x="176" y="120" width="8" height="48" fill="#b7aa96"/>',
  river:()=>sky('#d4eed0','#7eb87a','#5fa06a')+'<path d="M70 86 C90 120 78 150 100 200" fill="none" stroke="#3d8ec4" stroke-width="22" stroke-linecap="round"/><path d="M78 100 C92 128 84 156 102 196" fill="none" stroke="#d7f3ff" stroke-width="6" stroke-linecap="round"/>'+pines([18,176]),
  lake:()=>sky('#d7efd4','#6aaa72','#4f9460')+'<ellipse cx="100" cy="148" rx="62" ry="28" fill="#3d8ec4"/><ellipse cx="86" cy="140" rx="24" ry="10" fill="#d7f3ff" opacity=".7"/>'+pines([16,176]),
  canal:()=>sky('#d5e6f2','#8eb0c4','#6a94a8')+'<rect x="78" y="90" width="44" height="110" fill="#3d8ec4"/><rect x="92" y="90" width="8" height="110" fill="#d7f3ff" opacity=".7"/>'+roofs([[36,150,'#a33b32'],[164,146,'#c47b4a']]),
  harbor:()=>sky('#cfe6f6','#7eb6d4','#5a9ec4')+'<path d="M0 150 H200 V200 H0Z" fill="#2f6f9a"/><rect x="8" y="142" width="70" height="10" fill="#8d6a45"/><path d="M120 150 L150 112 L176 150Z" fill="#f7fbff"/><rect x="146" y="112" width="4" height="38" fill="#6b4423"/><rect x="24" y="124" width="22" height="18" fill="#c47b4a"/>',
  sea:()=>sky('#d4ecfa','#5aa0d0','#2f6f9a')+'<path d="M0 150 Q25 140 50 150 T100 150 T150 150 T200 150 V168 H0Z" fill="#3d8ec4"/><path d="M0 168 Q25 158 50 168 T100 168 T150 168 T200 168 V186 H0Z" fill="#2a6f97"/><path d="M150 150 L168 118 L186 150Z" fill="#f7fbff"/>',
  beach:()=>sky('#d4ecfa','#f0d7a0','#e2c48a')+'<path d="M0 132 Q30 122 60 132 T120 132 T180 132 T220 132 V150 H0Z" fill="#3d8ec4"/><circle cx="36" cy="118" r="16" fill="#2f8a3a"/><rect x="33" y="118" width="5" height="28" fill="#6b4423"/>',
  fjord:()=>sky('#d5e6f2','#7f97a8','#5c7384')+'<polygon points="0,70 42,70 28,200 0,200" fill="#6d7c62"/><polygon points="200,64 156,64 170,200 200,200" fill="#5c6b5a"/><path d="M28 90 H170 V200 H28Z" fill="#3d8ec4"/>',
  islands:()=>sky('#cfeaf8','#4ea3d4','#2a6f97')+'<ellipse cx="36" cy="150" rx="24" ry="12" fill="#8fc56a"/><ellipse cx="150" cy="132" rx="28" ry="12" fill="#6aaa72"/><ellipse cx="168" cy="168" rx="18" ry="8" fill="#c4b49a"/><circle cx="150" cy="112" r="12" fill="#2f8a3a"/>',
  reef:()=>sky('#b7e6ea','#3d9aa8','#2a7a88')+'<ellipse cx="40" cy="150" rx="22" ry="12" fill="#e28b6a"/><ellipse cx="150" cy="140" rx="26" ry="14" fill="#e24c4c"/><ellipse cx="120" cy="170" rx="16" ry="8" fill="#7dcc6a"/><circle cx="48" cy="138" r="5" fill="#f4e2b0"/>',
  desert:()=>sky('#f8e7b8','#e2c16a','#c9a15a')+'<ellipse cx="46" cy="150" rx="40" ry="14" fill="#d7b56a"/><ellipse cx="150" cy="162" rx="48" ry="16" fill="#c49a48"/><polygon points="150,100 176,162 124,162" fill="#e2c16a"/><polygon points="150,100 176,162 158,162" fill="#c4a15a"/><rect x="28" y="120" width="4" height="22" fill="#6b4423"/><circle cx="30" cy="116" r="12" fill="#2f8a3a"/>',
  steppe:()=>sky('#f3efd4','#d5d09a','#b7b56e')+'<path d="M20 168 Q48 112 76 168Z" fill="#f4efe4"/><rect x="44" y="150" width="12" height="18" fill="#6b4423"/><path d="M120 170 Q150 140 180 170" fill="none" stroke="#8d9a6a" stroke-width="6"/>',
  castle:()=>sky('#e4e8ef','#b7c0cc','#8d97a6')+'<rect x="8" y="118" width="18" height="52" fill="#d7d3cc"/><rect x="40" y="104" width="16" height="66" fill="#c9c3ba"/><path d="M8 118 h6 v-10 h6 v10 h6 M40 104 h5 v-10 h6 v10" fill="#d7d3cc"/><rect x="156" y="112" width="28" height="56" fill="#b7b1a8"/>',
  palace:()=>sky('#f8e4d8','#e7b8a8','#c47b6a')+'<rect x="6" y="124" width="52" height="44" fill="#f4e2c8"/><polygon points="4,124 32,96 60,124" fill="#a33b32"/><rect x="148" y="118" width="40" height="50" fill="#f6ecd8"/><polygon points="146,118 168,94 190,118" fill="#c23b4a"/>',
  wall:()=>sky('#f0e6d2','#c4a574','#8d6a45')+'<path d="M0 150 L30 124 L60 146 L100 112 L140 140 L200 118 V168 H0Z" fill="#a8845c"/><rect x="24" y="112" width="8" height="16" fill="#8d6a45"/><rect x="92" y="100" width="8" height="16" fill="#8d6a45"/><rect x="150" y="112" width="8" height="16" fill="#8d6a45"/>',
  gate:()=>sky('#e7e2d8','#c4b49a','#a89880')+'<rect x="18" y="96" width="16" height="74" fill="#d7cfc2"/><rect x="166" y="96" width="16" height="74" fill="#d7cfc2"/><path d="M18 118 Q100 40 182 118" fill="none" stroke="#c4b49a" stroke-width="12"/>',
  dome:()=>sky('#e7f2ea','#d5e6dc','#b7d0c4')+'<rect x="18" y="132" width="50" height="36" fill="#f7fbff"/><path d="M18 132 Q43 86 68 132Z" fill="#e7f6ea"/><rect x="146" y="128" width="40" height="40" fill="#f4efe4"/><path d="M146 128 Q166 96 186 128Z" fill="#d7efe4"/>',
  temple:()=>sky('#f8ecd8','#e2c4a0','#c4a574')+'<polygon points="8,150 36,112 64,150" fill="#a33b32"/><rect x="16" y="150" width="40" height="22" fill="#e7d3b0"/><polygon points="136,156 168,104 200,156" fill="#8d3b3b"/><rect x="148" y="156" width="40" height="16" fill="#f0e0c4"/>',
  city:()=>sky('#d5e4f4','#8aa4bc','#6a849c')+'<rect x="8" y="108" width="18" height="60" fill="#5c6b73"/><rect x="30" y="86" width="16" height="82" fill="#3d4e5c"/><rect x="148" y="96" width="20" height="72" fill="#6d7c88"/><rect x="172" y="118" width="16" height="50" fill="#8aa0b0"/><rect x="14" y="118" width="5" height="5" fill="#f4e2b0"/><rect x="34" y="98" width="5" height="5" fill="#f4e2b0"/><rect x="154" y="110" width="5" height="5" fill="#f4e2b0"/>',
  town:()=>sky('#e7f0d8','#b7c98a','#8fb56a')+roofs([[28,140,'#a33b32'],[168,134,'#c47b4a'],[154,156,'#2a6f97']])+pines([78]),
  market:()=>sky('#f8e6c8','#e2c48a','#c9a56a')+'<polygon points="8,140 40,112 72,140" fill="#c23b4a"/><rect x="16" y="140" width="48" height="24" fill="#f6ecd8"/><polygon points="132,146 164,116 196,146" fill="#2f8a3a"/><rect x="140" y="146" width="48" height="20" fill="#f3e6cf"/>',
  festival:()=>sky('#f8d0e0','#e7a0c0','#c47a9a')+'<rect x="16" y="100" width="14" height="18" rx="3" fill="#e24c4c"/><rect x="40" y="112" width="14" height="18" rx="3" fill="#f4e2b0"/><rect x="150" y="96" width="14" height="18" rx="3" fill="#e24c4c"/><rect x="172" y="114" width="14" height="18" rx="3" fill="#7dcc6a"/><path d="M20 100 V168 M44 112 V168 M154 96 V168 M176 114 V168" stroke="#6b4423" stroke-width="3"/>',
  fields:()=>sky('#e7f3c8','#b7d27a','#8fb85a')+'<rect x="12" y="150" width="8" height="22" fill="#6b4423"/><rect x="4" y="146" width="28" height="6" transform="rotate(-40 18 149)" fill="#f4efe4"/><rect x="4" y="146" width="28" height="6" transform="rotate(50 18 149)" fill="#e2d2a8"/><path d="M130 170 Q150 140 176 168" fill="#7dae45"/>'+roofs([[168,148,'#a33b32']]),
  grass:()=>sky('#d7f0c8','#8fc56a','#5fa64a')+pines([20,174])
};
function scene(hook){
  const key=sceneKey(hook);
  const fn=SC[key]||SC.forest;
  return fn();
}
window.SXGlyphs={mark,scene,sceneKey,hooks:Object.keys(HOOK)};
})();
