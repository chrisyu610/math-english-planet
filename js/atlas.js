/* 依真實經緯度畫的地圖，以及會在地圖上跑的勇者。 */
(function(){
'use strict';

const PLACE={
  taipei:[25.03,121.56],kaohsiung:[22.63,120.30],tainan:[22.99,120.21],
  tokyo:[35.68,139.69],osaka:[34.69,135.50],kyoto:[35.01,135.77],
  seoul:[37.57,126.98],busan:[35.18,129.08],
  beijing:[39.90,116.41],shanghai:[31.23,121.47],guangzhou:[23.13,113.26],chengdu:[30.57,104.07],xian:[34.34,108.94],
  ulaanbaatar:[47.89,106.91],
  delhi:[28.61,77.21],mumbai:[19.08,72.88],agra:[27.18,78.02],
  bangkok:[13.76,100.50],chiangmai:[18.79,98.98],
  hanoi:[21.03,105.85],hochiminh:[10.82,106.63],
  singapore:[1.35,103.82],kualalumpur:[3.14,101.69],
  jakarta:[-6.21,106.85],denpasar:[-8.67,115.21],
  manila:[14.60,120.98],kathmandu:[27.72,85.32],
  phnompenh:[11.56,104.93],siemreap:[13.36,103.86],
  abudhabi:[24.45,54.38],dubai:[25.20,55.27],
  ankara:[39.93,32.86],istanbul:[41.01,28.98],
  london:[51.51,-0.13],edinburgh:[55.95,-3.19],dublin:[53.35,-6.26],
  paris:[48.86,2.35],marseille:[43.30,5.37],
  berlin:[52.52,13.40],munich:[48.14,11.58],
  rome:[41.90,12.50],venice:[45.44,12.32],
  madrid:[40.42,-3.70],barcelona:[41.39,2.17],
  lisbon:[38.72,-9.14],amsterdam:[52.37,4.90],brussels:[50.85,4.35],
  bern:[46.95,7.45],vienna:[48.21,16.37],athens:[37.98,23.73],
  oslo:[59.91,10.75],stockholm:[59.33,18.07],reykjavik:[64.15,-21.94],
  moscow:[55.76,37.62],warsaw:[52.23,21.01],prague:[50.08,14.44],
  budapest:[47.50,19.04],copenhagen:[55.68,12.57],
  cairo:[30.04,31.24],alexandria:[31.20,29.92],
  capetown:[-33.92,18.42],johannesburg:[-26.20,28.05],pretoria:[-25.75,28.19],
  nairobi:[-1.29,36.82],abuja:[9.08,7.40],lagos:[6.52,3.38],
  rabat:[34.02,-6.83],marrakech:[31.63,-8.01],addis:[9.03,38.74],
  antananarivo:[-18.88,47.51],tunis:[36.81,10.18],accra:[5.60,-0.19],
  dodoma:[-6.16,35.75],arusha:[-3.39,36.68],algiers:[36.75,3.06],dakar:[14.72,-17.47],
  ottawa:[45.42,-75.70],toronto:[43.65,-79.38],vancouver:[49.28,-123.12],
  washington:[38.91,-77.04],newyork:[40.71,-74.01],losangeles:[34.05,-118.24],chicago:[41.88,-87.63],
  mexicocity:[19.43,-99.13],guadalajara:[20.66,-103.35],havana:[23.11,-82.37],nuuk:[64.18,-51.72],
  brasilia:[-15.79,-47.88],rio:[-22.91,-43.17],saopaulo:[-23.55,-46.63],
  buenosaires:[-34.60,-58.38],santiago:[-33.45,-70.67],lima:[-12.05,-77.04],cusco:[-13.53,-71.97],
  bogota:[4.71,-74.07],quito:[-0.18,-78.47],lapaz:[-16.50,-68.15],montevideo:[-34.90,-56.16],
  canberra:[-35.28,149.13],sydney:[-33.87,151.21],melbourne:[-37.81,144.96],cairns:[-16.92,145.78],
  wellington:[-41.29,174.78],auckland:[-36.85,174.76],suva:[-18.14,178.44],pom:[-9.44,147.18],
  honolulu:[21.31,-157.86]
};

/* 陸地輪廓在 js/land.js，由真實海岸線簡化而來。 */
const LAND=window.SXLand||[];

const HERO='<svg viewBox="0 0 132 88" aria-hidden="true"><ellipse class="shadow" cx="64" cy="82" rx="38" ry="4" fill="rgba(0,0,0,.28)"/><path d="M26 50 C8 40 6 66 22 70 C10 80 30 82 36 66 Z" fill="#f3b6d8"/><g class="leg leg-l"><path d="M40 60 L34 78" stroke="#f7f2fb" stroke-width="6" stroke-linecap="round"/><path d="M52 62 L50 78" stroke="#e7dcea" stroke-width="6" stroke-linecap="round"/><ellipse cx="34" cy="79" rx="5" ry="2.4" fill="#e7c56a"/><ellipse cx="50" cy="79" rx="5" ry="2.4" fill="#e7c56a"/></g><path d="M36 58 C48 40 86 40 98 56 C90 74 48 76 36 58 Z" fill="#fbf8ff"/><g class="leg leg-r"><path d="M86 58 L90 78" stroke="#f7f2fb" stroke-width="6" stroke-linecap="round"/><path d="M98 54 L106 78" stroke="#e7dcea" stroke-width="6" stroke-linecap="round"/><ellipse cx="90" cy="79" rx="5" ry="2.4" fill="#e7c56a"/><ellipse cx="106" cy="79" rx="5" ry="2.4" fill="#e7c56a"/></g><path d="M90 52 C104 46 112 34 116 24 L106 30 C100 42 92 48 82 54 Z" fill="#fbf8ff"/><ellipse cx="120" cy="24" rx="12" ry="9" fill="#fbf8ff"/><ellipse cx="128" cy="28" rx="6" ry="4" fill="#fbf8ff"/><path d="M108 16 L116 0 L120 18 Z" fill="#f2d56b"/><path d="M110 16 L100 4 L114 18 Z" fill="#f8d0e4"/><circle cx="124" cy="22" r="1.7" fill="#3a2a44"/><path d="M112 16 L100 8 L104 22 Z" fill="#e7a0d4"/><path d="M104 22 L94 14 L98 30 Z" fill="#f3b6d8"/><path d="M96 32 L88 22 L90 38 Z" fill="#e7a0d4"/><path d="M48 46 C42 30 58 24 62 38 C70 28 76 38 66 48 Z" fill="#5ec8bc"/><circle cx="58" cy="20" r="9" fill="#f6c7aa"/><path d="M50 18 C46 4 60 2 66 12 C74 2 80 14 72 20 C66 14 56 14 50 22 Z" fill="#f6e7a0"/><path d="M50 16 L32 12 L52 24 Z" fill="#f6c7aa"/><path d="M48 18 L36 14 L50 22 Z" fill="#f3b0c4"/><circle cx="63" cy="19" r="1.4" fill="#2a2140"/><path d="M60 24 Q64 26 67 23" stroke="#c98478" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>';

const nudged={};
function nearestCoast(lon,lat){
  let best=null;
  LAND.forEach(poly=>{
    const pts=poly.pts;
    for(let i=0;i<pts.length;i++){
      const a=pts[i],b=pts[(i+1)%pts.length];
      const dx=b[0]-a[0],dy=b[1]-a[1],len2=dx*dx+dy*dy||1e-9;
      const t=Math.max(0,Math.min(1,((lon-a[0])*dx+(lat-a[1])*dy)/len2));
      const q=[a[0]+dx*t,a[1]+dy*t];
      const d=Math.hypot(q[0]-lon,q[1]-lat);
      if(!best||d<best.d)best={d,lon:q[0],lat:q[1]};
    }
  });
  return best;
}
/* 海港城市貼著海岸時，標記會畫到海面上。往內陸挪一點，讓點落在陸地上。 */
function ll(id){
  if(nudged[id])return nudged[id];
  const p=PLACE[id];
  if(!p)return null;
  let lat=p[0],lon=p[1];
  const coast=nearestCoast(lon,lat);
  const margin=0.36;
  if(coast&&coast.d<margin){
    const on=inside(lon,lat);
    const ux=on?lon-coast.lon:coast.lon-lon;
    const uy=on?lat-coast.lat:coast.lat-lat;
    const len=Math.hypot(ux,uy)||1;
    const step=on?margin-coast.d:coast.d+margin;
    const nlon=lon+ux/len*step,nlat=lat+uy/len*step;
    if(inside(nlon,nlat)){lon=nlon;lat=nlat;}
  }
  nudged[id]={lat,lon};
  return nudged[id];
}
function pacificOf(lons){return Math.max.apply(null,lons)-Math.min.apply(null,lons)>180;}
function shift(lon,pacific){return pacific&&lon<0?lon+360:lon;}

function inside(lon,lat){
  return LAND.some(poly=>{
    const pts=poly.pts;let c=false;
    for(let i=0,j=pts.length-1;i<pts.length;j=i++){
      const yi=pts[i][1],yj=pts[j][1],xi=pts[i][0],xj=pts[j][0];
      if((yi>lat)!==(yj>lat)&&lon<(xj-xi)*(lat-yi)/(yj-yi+0.00001)+xi)c=!c;
    }
    return c;
  });
}

/* 從城市往外找到海岸，小地圖的起點靠海、魔王在內陸那一側。 */
function shore(lat,lon){
  const dirs=[[0,1],[0,-1],[1,0],[-1,0],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];
  let best=null;
  dirs.forEach(([dx,dy])=>{
    const len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
    for(let s=0.2;s<=6;s+=0.2){
      if(!inside(lon+ux*s,lat+uy*s)){
        if(!best||s<best.dist)best={dist:s,ux,uy};
        break;
      }
    }
  });
  if(!best)return {gate:{lat:lat-1.2,lon:lon},minion:{lat,lon},boss:{lat:lat+1.2,lon:lon+0.3}};
  const gap=1.2;
  const gate={lat:lat+best.uy*gap,lon:lon+best.ux*gap};
  let boss=null;
  for(let g=gap;g>=0.55;g-=0.15){
    const la=lat-best.uy*g,lo=lon-best.ux*g;
    if(inside(lo,la)){boss={lat:la,lon:lo};break;}
  }
  if(!boss){
    const px=-best.uy,py=best.ux;
    [1,-1].some(s=>{
      const la=lat+py*s*0.95,lo=lon+px*s*0.95;
      if(inside(lo,la)){boss={lat:la,lon:lo};return true;}
      return false;
    });
  }
  return {gate,minion:{lat,lon},boss:boss||{lat:lat-best.uy*0.7,lon:lon-best.ux*0.7}};
}

function frameOf(points,pad,full){
  if(full)return {minLon:-180,maxLon:180,minLat:-62,maxLat:84};
  let minLon=180,maxLon=-180,minLat=90,maxLat=-90;
  points.forEach(p=>{minLon=Math.min(minLon,p.lon);maxLon=Math.max(maxLon,p.lon);minLat=Math.min(minLat,p.lat);maxLat=Math.max(maxLat,p.lat);});
  minLon-=pad;maxLon+=pad;minLat-=pad*0.8;maxLat+=pad*0.8;
  let w=Math.max(6,maxLon-minLon),h=Math.max(4,maxLat-minLat);
  const cx=(minLon+maxLon)/2,cy=(minLat+maxLat)/2;
  if(w<h*1.35)w=h*1.35;
  if(h<w*0.62)h=w*0.62;
  return {minLon:cx-w/2,maxLon:cx+w/2,minLat:Math.max(-75,cy-h/2),maxLat:Math.min(86,cy+h/2)};
}
function pct(lat,lon,f){
  return {x:(lon-f.minLon)/(f.maxLon-f.minLon)*100,y:(f.maxLat-lat)/(f.maxLat-f.minLat)*100};
}
function xy(lon,lat,f){
  const p=pct(lat,lon,f);
  const w=f.maxLon-f.minLon,h=f.maxLat-f.minLat;
  return [(p.x/100)*w,(p.y/100)*h];
}

function biomeOf(poly){
  if(poly.ice)return 'ice';
  let minL=180,maxL=-180,minA=90,maxA=-90;
  poly.pts.forEach(p=>{minL=Math.min(minL,p[0]);maxL=Math.max(maxL,p[0]);minA=Math.min(minA,p[1]);maxA=Math.max(maxA,p[1]);});
  const lon=(minL+maxL)/2,lat=(minA+maxA)/2,wide=(maxL-minL)>50||(maxA-minA)>40;
  if(lat>66)return 'tundra';
  if(!wide){
    if(lat>14&&lat<33&&lon>-18&&lon<60)return 'desert';
    if(lat>36&&lat<50&&lon>85&&lon<122)return 'desert';
    if(lat<-18&&lat>-36&&lon>113&&lon<140)return 'desert';
    if(lat>27&&lat<40&&lon>72&&lon<102)return 'highland';
    if(lat>-40&&lat<8&&lon>-75&&lon<-66)return 'highland';
    if(lat>44&&lat<48&&lon>6&&lon<15)return 'highland';
  }
  if(Math.abs(lat)<14)return 'tropic';
  if(lat>50||lat<-40)return 'forest';
  return 'grass';
}
const RIVERS=[
  [[91,31],[100,30],[106,29],[112,31],[121,32]],
  [[103,35],[108,35],[114,36],[118,38]],
  [[102,22],[104,18],[105,14],[106,11]],
  [[31,31],[32,24],[32,15],[30,6]],
  [[-50,-1],[-60,-3],[-70,-4],[-74,-5]],
  [[-90,29],[-91,35],[-90,40],[-93,45]],
  [[12,48],[16,48],[20,47],[29,45]],
  [[78,30],[83,26],[88,25],[90,22]],
  [[77,33],[72,31],[70,28],[67,24]],
  [[26,2],[20,1],[16,-2],[12,-6]],
  [[36,57],[42,55],[47,49],[48,45]],
  [[7.6,47],[8.2,49],[6.8,51],[6,52]],
  [[147,-36],[144,-35],[141,-34]],
  [[8,11],[3,12],[0,14],[-4,13],[-6,12]]
];
const LAKES=[[-87.5,47.7,3.4,1.7],[-87,44,1.3,2.6],[-82.4,44.8,2,1.5],[-81.2,42.2,1.5,0.7],[108,53.5,1.1,2.8],[33,-1,2.4,1.7],[100.2,36.9,1.2,0.8],[104.3,12.9,1.3,0.55],[31.5,60.8,1.4,1],[137.3,-28.8,1.8,0.9],[-69.4,-15.8,1.3,0.55],[50.5,42,4,5],[6.5,46.4,0.7,0.35]];
const RANGES=[
  [[73,35],[80,32],[86.9,27.9],[92,28],[98,30]],
  [[6,46],[8.2,46.5],[10.5,46.8],[13,46.4]],
  [[-78,-8],[-74,-12],[-70,-16],[-68,-22],[-70,-32],[-71,-42]],
  [[-122,50],[-116,46],[-110,42],[-106,39],[-105,34]],
  [[-122,48],[-121,44],[-120,39]],
  [[138.7,35.4]],[[37.35,-3.07]],[[43.1,-13.3]],[[-151,63],[-145,62]]
];
function inFrame(x,y,w,h){return x>=-2&&y>=-2&&x<=w+2&&y<=h+2;}
function riversOf(f,w,h){
  return RIVERS.map(line=>{
    const pts=line.map(p=>xy(p[0],p[1],f));
    if(!pts.some(p=>inFrame(p[0],p[1],w,h)))return '';
    return '<polyline class="river" points="'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')+'"/>';
  }).join('');
}
let BOXES=null;
function boxes(){
  if(BOXES)return BOXES;
  BOXES=LAND.map(poly=>{
    let minL=180,maxL=-180,minA=90,maxA=-90;
    poly.pts.forEach(p=>{minL=Math.min(minL,p[0]);maxL=Math.max(maxL,p[0]);minA=Math.min(minA,p[1]);maxA=Math.max(maxA,p[1]);});
    return {poly:poly,minL:minL,maxL:maxL,minA:minA,maxA:maxA};
  });
  return BOXES;
}
function polyAt(lon,lat){
  const list=boxes();
  for(let i=0;i<list.length;i++){
    const b=list[i];
    if(lon<b.minL||lon>b.maxL||lat<b.minA||lat>b.maxA)continue;
    if(insideRing(b.poly.pts,lon,lat))return b.poly;
  }
  return null;
}
function hsh(i){
  let x=i|0;
  x=Math.imul(x^0x45d9f3b,0x45d9f3b);
  x=Math.imul(x^(x>>>16),0x45d9f3b);
  return ((x^(x>>>16))>>>0)/4294967296;
}
function n2(n){return n.toFixed(2);}
function bambooAt(x,y,s){
  const h=s*3.1,w=s*0.2;
  const leaf=(dy,dir,col)=>'<path d="M'+n2(x)+' '+n2(y-h*dy)+' C'+n2(x+dir*s*0.95)+' '+n2(y-h*dy-s*0.28)+' '+n2(x+dir*s*0.7)+' '+n2(y-h*dy+s*0.22)+' '+n2(x)+' '+n2(y-h*dy+s*0.08)+'Z" fill="'+col+'"/>';
  return '<g class="sprout"><rect x="'+n2(x-w/2)+'" y="'+n2(y-h)+'" width="'+n2(w)+'" height="'+n2(h)+'" rx="'+n2(w/2)+'" fill="#1f6b30"/>'+leaf(0.82,-1,'#67b85a')+leaf(0.58,1,'#8ed37a')+leaf(0.34,-1,'#3e9a46')+'</g>';
}
function treeAt(x,y,s,pine){
  if(pine)return '<polygon points="'+n2(x)+','+n2(y-s*2.2)+' '+n2(x-s*0.7)+','+n2(y-s*0.15)+' '+n2(x+s*0.7)+','+n2(y-s*0.15)+'" fill="#1d6b32"/><polygon points="'+n2(x)+','+n2(y-s*1.35)+' '+n2(x-s*0.9)+','+n2(y+s*0.15)+' '+n2(x+s*0.9)+','+n2(y+s*0.15)+'" fill="#2f8a3a"/><rect x="'+n2(x-s*0.1)+'" y="'+n2(y)+'" width="'+n2(s*0.2)+'" height="'+n2(s*0.4)+'" fill="#6b4423"/>';
  return '<rect x="'+n2(x-s*0.1)+'" y="'+n2(y)+'" width="'+n2(s*0.2)+'" height="'+n2(s*0.45)+'" fill="#6b4423"/><circle cx="'+n2(x)+'" cy="'+n2(y-s*0.1)+'" r="'+n2(s*0.7)+'" fill="#217a3c"/><circle cx="'+n2(x-s*0.32)+'" cy="'+n2(y+s*0.08)+'" r="'+n2(s*0.4)+'" fill="#3e9a46"/>';
}
function palmAt(x,y,s){
  return '<path d="M'+n2(x)+' '+n2(y+s*0.3)+' Q'+n2(x-s*0.3)+' '+n2(y-s*0.4)+' '+n2(x)+' '+n2(y-s*1.3)+'" fill="none" stroke="#6b4423" stroke-width="'+n2(s*0.16)+'"/><ellipse cx="'+n2(x-s*0.45)+'" cy="'+n2(y-s*1.15)+'" rx="'+n2(s*0.5)+'" ry="'+n2(s*0.16)+'" fill="#1f8a4a" transform="rotate(-30 '+n2(x)+' '+n2(y-s*1.2)+')"/><ellipse cx="'+n2(x+s*0.45)+'" cy="'+n2(y-s*1.15)+'" rx="'+n2(s*0.5)+'" ry="'+n2(s*0.16)+'" fill="#2f8a3a" transform="rotate(28 '+n2(x)+' '+n2(y-s*1.2)+')"/>';
}
function houseAt(x,y,s,roof){
  return '<polygon points="'+n2(x-s)+','+n2(y)+' '+n2(x)+','+n2(y-s*0.75)+' '+n2(x+s)+','+n2(y)+'" fill="'+roof+'"/><rect x="'+n2(x-s*0.72)+'" y="'+n2(y)+'" width="'+n2(s*1.44)+'" height="'+n2(s*0.8)+'" fill="#f4ead2"/><rect x="'+n2(x-s*0.16)+'" y="'+n2(y+s*0.32)+'" width="'+n2(s*0.32)+'" height="'+n2(s*0.48)+'" fill="#6b4423"/>';
}
function duneAt(x,y,s){return '<ellipse cx="'+n2(x)+'" cy="'+n2(y)+'" rx="'+n2(s*1.5)+'" ry="'+n2(s*0.48)+'" fill="#d2b15e" opacity=".9"/><ellipse cx="'+n2(x+s*0.4)+'" cy="'+n2(y+s*0.18)+'" rx="'+n2(s*0.9)+'" ry="'+n2(s*0.28)+'" fill="#c49a48"/>';}
function rockAt(x,y,s){return '<polygon points="'+n2(x-s*0.7)+','+n2(y+s*0.3)+' '+n2(x-s*0.2)+','+n2(y-s*0.7)+' '+n2(x+s*0.8)+','+n2(y+s*0.25)+'" fill="#8d7a62"/>';}
function flowerAt(x,y,s){return '<circle cx="'+n2(x)+'" cy="'+n2(y)+'" r="'+n2(s*0.16)+'" fill="#f4e2b0"/><circle cx="'+n2(x+s*0.28)+'" cy="'+n2(y+s*0.1)+'" r="'+n2(s*0.12)+'" fill="#f08a9a"/>';}
function waveAt(x,y,s){return '<path d="M'+n2(x-s)+' '+n2(y)+' Q'+n2(x-s*0.4)+' '+n2(y-s*0.35)+' '+n2(x)+' '+n2(y)+' T'+n2(x+s)+' '+n2(y)+'" fill="none" stroke="#d7f3ff" stroke-width="'+n2(s*0.12)+'" stroke-linecap="round"/>';}
function plantAt(theme,x,y,s,i){
  if(theme==='bamboo')return bambooAt(x,y,s);
  if(theme==='desert')return duneAt(x,y,s);
  if(theme==='ice')return '<ellipse cx="'+n2(x)+'" cy="'+n2(y)+'" rx="'+n2(s*0.7)+'" ry="'+n2(s*0.35)+'" fill="#f7fbff" opacity=".9"/>';
  if(theme==='steppe')return '<path d="M'+n2(x)+' '+n2(y+s*0.3)+' Q'+n2(x-s*0.2)+' '+n2(y-s*0.6)+' '+n2(x)+' '+n2(y-s*0.1)+'" fill="none" stroke="#7d9458" stroke-width="'+n2(s*0.12)+'"/>';
  if(theme==='peaks'||theme==='hills'||theme==='rocks'||theme==='volcano'||theme==='ruins')return i%2?treeAt(x,y,s,true):rockAt(x,y,s);
  if(theme==='tropic'||theme==='harbor'||theme==='sea'||theme==='beach'||theme==='reef'||theme==='islands'||theme==='fjord')return i%2?palmAt(x,y,s):treeAt(x,y,s,false);
  if(theme==='forest')return treeAt(x,y,s,i%2===0);
  return treeAt(x,y,s,false);
}
function themeOf(scene,biome){
  if(scene)return scene;
  if(biome==='desert')return 'desert';
  if(biome==='ice'||biome==='tundra')return 'ice';
  if(biome==='highland')return 'peaks';
  if(biome==='tropic')return 'tropic';
  if(biome==='forest')return 'forest';
  return 'grass';
}
const MEADOW={
  grass:['#6eae55','#9dce7c','#4f8f3e'],
  forest:['#1d5c30','#2f7a43','#163f22'],
  tropic:['#12824a','#1f9a5c','#0c6a3c'],
  desert:['#d7b56a','#e6cc86','#c49a48'],
  highland:['#8f8c5c','#b1ae7a','#6f6c48'],
  tundra:['#c5d6c4','#e4efe4','#a8bda8'],
  ice:['#e7f1f8','#f7fbff','#d5e6f2']
};
function lonlat(f,fx,fy){return [f.minLon+(f.maxLon-f.minLon)*fx,f.maxLat-(f.maxLat-f.minLat)*fy];}
function clearOf(x,y,pins,rad){return pins.every(p=>Math.hypot(p[0]-x,p[1]-y)>rad);}
function closeDress(theme,biome,f,w,h,pacific,focus,pins){
  const cols=MEADOW[biome]||MEADOW.grass;
  let out='';
  [[0.28,0.34,0.34],[0.72,0.58,0.3],[0.48,0.8,0.26]].forEach((b,i)=>{
    const ll=lonlat(f,b[0],b[1]),p=xy(shift(ll[0],pacific),ll[1],f);
    out+='<ellipse cx="'+n2(p[0])+'" cy="'+n2(p[1])+'" rx="'+n2(w*b[2])+'" ry="'+n2(h*b[2]*0.7)+'" fill="'+cols[i%3]+'" opacity=".45"/>';
  });
  const s=Math.min(w,h)*0.1,rad=Math.min(w,h)*0.16;
  [[0.14,0.3],[0.84,0.24],[0.12,0.74],[0.82,0.7]].forEach((sp,g)=>{
    const ll=lonlat(f,sp[0],sp[1]);
    const poly=polyAt(ll[0],ll[1]);
    if(!poly||(focus&&poly.id!==focus)||poly.ice&&theme!=='ice')return;
    const p=xy(shift(ll[0],pacific),ll[1],f);
    if(!clearOf(p[0],p[1],pins,rad))return;
    for(let i=0;i<4;i++){
      const ox=(i-1.5)*s*0.62,oy=(i%2)*s*0.28;
      out+=plantAt(theme,p[0]+ox,p[1]+oy,s*(0.82+(i%3)*0.16),g+i);
    }
    out+=flowerAt(p[0],p[1]+s*0.35,s);
  });
  const roofs=['#a33b32','#c47b4a','#2a6f97'];
  [[0.3,0.58],[0.42,0.64],[0.7,0.86]].forEach((sp,i)=>{
    const ll=lonlat(f,sp[0],sp[1]);
    const poly=polyAt(ll[0],ll[1]);
    if(!poly||(focus&&poly.id!==focus))return;
    const p=xy(shift(ll[0],pacific),ll[1],f);
    if(!clearOf(p[0],p[1],pins,rad))return;
    if(theme==='desert')out+=duneAt(p[0],p[1],s);
    else if(theme==='ice')out+='<ellipse cx="'+n2(p[0])+'" cy="'+n2(p[1])+'" rx="'+n2(s)+'" ry="'+n2(s*0.45)+'" fill="#f7fbff"/>';
    else if(theme==='steppe')out+='<path d="M'+n2(p[0]-s)+' '+n2(p[1])+' Q'+n2(p[0])+' '+n2(p[1]-s*1.4)+' '+n2(p[0]+s)+' '+n2(p[1])+'Z" fill="#f4efe4"/>';
    else out+=houseAt(p[0],p[1],s*0.85,roofs[i]);
  });
  [[0.2,0.48],[0.74,0.4],[0.4,0.78],[0.62,0.22]].forEach((sp,i)=>{
    const ll=lonlat(f,sp[0],sp[1]);
    const poly=polyAt(ll[0],ll[1]);
    if(!poly||(focus&&poly.id!==focus))return;
    const p=xy(shift(ll[0],pacific),ll[1],f);
    if(!clearOf(p[0],p[1],pins,rad*0.8))return;
    out+=i%2?flowerAt(p[0],p[1],s):rockAt(p[0],p[1],s*0.7);
  });
  const creek=[[0.0,0.16],[0.22,0.22],[0.48,0.14],[0.74,0.2],[1,0.15]].map(sp=>{
    const ll=lonlat(f,sp[0],sp[1]);return xy(shift(ll[0],pacific),ll[1],f);
  });
  let creekPath='M'+n2(creek[0][0])+' '+n2(creek[0][1])+' Q'+n2(creek[1][0])+' '+n2(creek[1][1])+' '+n2(creek[2][0])+' '+n2(creek[2][1]);
  for(let i=3;i<creek.length;i++)creekPath+=' T'+n2(creek[i][0])+' '+n2(creek[i][1]);
  out+='<path d="'+creekPath+'" fill="none" stroke="#6eb8d8" stroke-width="'+n2(Math.min(w,h)*0.022)+'" stroke-linecap="round"/>';
  return out;
}
function seaDress(f,w,h,pacific){
  const s=Math.min(w,h)*0.09;
  let out='';
  [[0.08,0.22],[0.18,0.12],[0.9,0.2],[0.82,0.42],[0.12,0.62],[0.92,0.7]].forEach((sp,i)=>{
    const ll=lonlat(f,sp[0],sp[1]);
    if(polyAt(ll[0],ll[1]))return;
    const p=xy(shift(ll[0],pacific),ll[1],f);
    out+=waveAt(p[0],p[1],s*(i%2?0.8:1.1));
  });
  return out;
}
function scatterDress(f,w,h,pacific,focus,pins){
  const step=w>140?16:w>60?7:3.2;
  const s=Math.min(w,h)*(w>140?0.045:w>60?0.042:0.05);
  const rad=Math.min(w,h)*0.05;
  let out='',n=0,cap=w>140?80:70;
  const cols=MEADOW;
  for(let lat=Math.ceil(f.minLat/step)*step;lat<=f.maxLat&&n<cap;lat+=step){
    for(let lon=Math.ceil(f.minLon/step)*step;lon<=f.maxLon&&n<cap;lon+=step){
      const jx=(hsh(Math.round(lon*4)+Math.round(lat)*13)-0.5)*step*0.7;
      const jy=(hsh(Math.round(lat*5)-Math.round(lon)*9)-0.5)*step*0.7;
      const lo=lon+jx,la=lat+jy;
      const poly=polyAt(lo,la);
      if(!poly||(focus&&poly.id!==focus))continue;
      const p=xy(shift(lo,pacific),la,f);
      if(!inFrame(p[0],p[1],w,h)||!clearOf(p[0],p[1],pins,rad))continue;
      const bio=biomeOf(poly);
      const tint=(cols[bio]||cols.grass)[n%3];
      if(w<=55)out+='<ellipse cx="'+n2(p[0])+'" cy="'+n2(p[1])+'" rx="'+n2(s*2.4)+'" ry="'+n2(s*1.5)+'" fill="'+tint+'" opacity=".4"/>';
      if(poly.ice||bio==='ice'||bio==='tundra')out+='<ellipse cx="'+n2(p[0])+'" cy="'+n2(p[1])+'" rx="'+n2(s*0.7)+'" ry="'+n2(s*0.35)+'" fill="#f7fbff" opacity=".85"/>';
      else if(bio==='desert')out+=duneAt(p[0],p[1],s);
      else if(bio==='highland')out+=n%2?rockAt(p[0],p[1],s):treeAt(p[0],p[1],s*0.8,true);
      else if(bio==='tropic')out+=n%3?palmAt(p[0],p[1],s*0.9):treeAt(p[0],p[1],s*0.75,false);
      else out+=treeAt(p[0],p[1],s*0.8,bio==='forest'||n%4===0);
      n++;
    }
  }
  return out;
}
function dress(spec,f,w,h,pacific){
  const focus=spec.focus||'';
  const pins=[];
  (spec.points||[]).forEach(p=>{if(p.lat!=null)pins.push(xy(shift(p.lon,pacific),p.lat,f));});
  if(spec.hero)pins.push(xy(shift(spec.hero.lon,pacific),spec.hero.lat,f));
  if(w<=14){
    const mid=lonlat(f,0.5,0.5),poly=polyAt(mid[0],mid[1]);
    const biome=poly?biomeOf(poly):'grass';
    return closeDress(themeOf(spec.scene,biome),biome,f,w,h,pacific,focus,pins);
  }
  return scatterDress(f,w,h,pacific,focus,pins);
}
function landClip(f,pacific,focus){
  let parts='';
  boxes().forEach(b=>{
    if(focus&&b.poly.id!==focus)return;
    if(b.maxL<f.minLon-1||b.minL>f.maxLon+1||b.maxA<f.minLat-1||b.minA>f.maxLat+1)return;
    parts+='<polygon points="'+polyPath(b.poly,f,pacific)+'"/>';
  });
  return parts?'<clipPath id="onland">'+parts+'</clipPath>':'';
}
function insideRing(ring,lon,lat){
  let c=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const xi=ring[i][0],yi=ring[i][1],xj=ring[j][0],yj=ring[j][1];
    if((yi>lat)!==(yj>lat)&&lon<(xj-xi)*(lat-yi)/((yj-yi)||1e-9)+xi)c=!c;
  }
  return c;
}
function lakesOf(f,w,h){
  const minR=Math.min(w,h)*(w>140?0.016:0.028);
  return LAKES.map(function(k){
    const p=xy(k[0],k[1],f);
    if(!inFrame(p[0],p[1],w,h))return '';
    return '<ellipse class="lake" cx="'+p[0].toFixed(2)+'" cy="'+p[1].toFixed(2)+'" rx="'+Math.max(k[2],minR).toFixed(2)+'" ry="'+Math.max(k[3],minR*0.6).toFixed(2)+'"/>';
  }).join('');
}
function peaksOf(f,w,h){
  const s=Math.max(0.7,Math.min(w,h)*(w>140?0.02:0.028));
  return RANGES.map(chain=>chain.map(([lon,lat])=>{
    const p=xy(lon,lat,f);
    if(!inFrame(p[0],p[1],w,h))return '';
    return '<polygon points="'+p[0].toFixed(2)+','+(p[1]-s*1.7).toFixed(2)+' '+(p[0]-s*0.85).toFixed(2)+','+p[1].toFixed(2)+' '+(p[0]+s*0.85).toFixed(2)+','+p[1].toFixed(2)+'" fill="#8aa0b0"/>'+
      '<polygon class="peak" points="'+p[0].toFixed(2)+','+(p[1]-s*1.7).toFixed(2)+' '+(p[0]-s*0.32).toFixed(2)+','+(p[1]-s*0.85).toFixed(2)+' '+(p[0]+s*0.32).toFixed(2)+','+(p[1]-s*0.85).toFixed(2)+'"/>';
  }).join('')).join('');
}
function polyPath(poly,f,pacific){
  return poly.pts.map(pt=>{
    let lon=pt[0];
    if(pacific&&poly.pacific)lon+=360;
    const p=xy(lon,pt[1],f);
    return p[0].toFixed(2)+','+p[1].toFixed(2);
  }).join(' ');
}

function html(spec){
  const pacific=!!spec.pacific;
  const pts=spec.points.concat([spec.hero]).map(p=>({lat:p.lat,lon:shift(p.lon,pacific)}));
  const f=frameOf(pts,spec.pad==null?8:spec.pad,spec.world);
  const w=f.maxLon-f.minLon,h=f.maxLat-f.minLat;
  const grids=[];
  for(let lon=-180;lon<=180;lon+=30){const x=xy(lon,0,f)[0];if(x>=-1&&x<=w+1)grids.push('<line x1="'+x.toFixed(1)+'" y1="0" x2="'+x.toFixed(1)+'" y2="'+h.toFixed(1)+'"/>');}
  for(let lat=-60;lat<=80;lat+=30){const y=xy(0,lat,f)[1];if(y>=-1&&y<=h+1)grids.push('<line x1="0" y1="'+y.toFixed(1)+'" x2="'+w.toFixed(1)+'" y2="'+y.toFixed(1)+'"/>');}
  const lands=LAND.map(poly=>{
    const d=polyPath(poly,f,pacific);
    const on=!spec.focus||poly.id===spec.focus;
    const cls='land '+biomeOf(poly)+(on?' on':'')+(poly.id===spec.focus?' here':'');
    return '<polygon class="'+cls+'" points="'+d+'"/>';
  }).join('');
  const road=spec.road?('<polyline class="road" points="'+spec.road.map(p=>{const q=xy(shift(p.lon,pacific),p.lat,f);return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ')+'"/>'):'';
  const hero=pct(spec.hero.lat,shift(spec.hero.lon,pacific),f);
  const pins=spec.points.filter(p=>p.pin).map(p=>{
    const q=pct(p.lat,shift(p.lon,pacific),f);
    const name=spec.dots?'':'<small>'+p.name+'</small>';
    const face=p.mark||'<i></i>';
    return '<button type="button" class="pin '+(p.state||'')+'" data-id="'+p.id+'" aria-label="'+p.name+'" data-x="'+q.x.toFixed(2)+'" data-y="'+q.y.toFixed(2)+'" style="left:'+q.x.toFixed(2)+'%;top:'+q.y.toFixed(2)+'%">'+face+name+'</button>';
  }).join('');
  return '<div class="atlas" data-hx="'+hero.x.toFixed(2)+'" data-hy="'+hero.y.toFixed(2)+'">'+
    '<svg viewBox="0 0 '+w.toFixed(2)+' '+h.toFixed(2)+'" role="img" aria-label="'+spec.label+'">'+
    '<defs><radialGradient id="sea" cx="48%" cy="42%" r="75%"><stop offset="0" stop-color="#4ea3d4"/><stop offset="55%" stop-color="#1f6eae"/><stop offset="100%" stop-color="#0c335c"/></radialGradient>'+(w<=55?landClip(f,pacific,spec.focus||''):'')+'</defs>'+
    '<rect width="100%" height="100%" fill="url(#sea)"/>'+
    '<g class="grid">'+grids.join('')+'</g><g class="lands">'+lands+'</g>'+(w<=55?'<g clip-path="url(#onland)">':'')+dress(spec,f,w,h,pacific)+(w<=55?'</g>':'')+(w<=14?seaDress(f,w,h,pacific):'')+'<g class="water">'+riversOf(f,w,h)+lakesOf(f,w,h)+'</g>'+peaksOf(f,w,h)+road+
    (spec.world?'<text class="ice-label" x="'+(w/2).toFixed(1)+'" y="'+(xy(0,-58,f)[1]).toFixed(1)+'">南極洲</text>':'')+
    '</svg>'+pins+
    '<div class="hero-token" style="left:'+hero.x.toFixed(2)+'%;top:'+hero.y.toFixed(2)+'%">'+HERO+'</div></div>';
}

let walkToken=0;
function bind(root,onPick){
  if(!root)return;
  const pins=[...root.querySelectorAll('.pin')];
  const hero=root.querySelector('.hero-token');
  const hx=hero?parseFloat(hero.style.left):50,hy=hero?parseFloat(hero.style.top):50;
  pins.forEach(a=>{
    const ax=+a.dataset.x,ay=+a.dataset.y;
    if(pins.some(b=>b!==a&&Math.hypot(+b.dataset.x-ax,+b.dataset.y-ay)<9)){const s=a.querySelector('small');if(s)s.remove();}
    if(ax<hx&&Math.hypot(ax-hx,ay-hy)<22)a.classList.add('label-left');
    a.onclick=()=>onPick(a.dataset.id);
  });
}
function walk(root,id,done){
  const token=++walkToken;
  const pin=root&&[...root.querySelectorAll('.pin')].find(b=>b.dataset.id===id);
  const hero=root&&root.querySelector('.hero-token');
  if(!pin||!hero){done();return;}
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const from={x:parseFloat(hero.style.left),y:parseFloat(hero.style.top)};
  const to={x:parseFloat(pin.dataset.x),y:parseFloat(pin.dataset.y)};
  const go=(a,b,next)=>{
    if(reduce){hero.style.left=b.x+'%';hero.style.top=b.y+'%';next();return;}
    hero.classList.add('run');
    hero.classList.toggle('flip',b.x<a.x-0.4);
    const t0=performance.now();
    (function step(now){
      if(token!==walkToken)return;
      const k=Math.min(1,(now-t0)/1200),e=1-Math.pow(1-k,3);
      hero.style.left=(a.x+(b.x-a.x)*e)+'%';
      hero.style.top=(a.y+(b.y-a.y)*e)+'%';
      if(k<1)requestAnimationFrame(step);
      else{hero.classList.remove('run');next();}
    })(t0);
  };
  if(Math.abs(to.x-from.x)>55){
    const edge=to.x>from.x?0:100,other=edge===0?100:0,mid=(from.y+to.y)/2;
    go(from,{x:edge,y:mid},()=>go({x:other,y:mid},to,()=>{if(token===walkToken)done();}));
  }else go(from,to,()=>{if(token===walkToken)done();});
}
function stop(){walkToken++;}

window.SXAtlas={PLACE,ll,shore,pacificOf,html,bind,walk,stop};
})();
