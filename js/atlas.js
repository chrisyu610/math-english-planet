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

const HERO='<svg viewBox="0 0 64 80" aria-hidden="true"><ellipse class="shadow" cx="32" cy="74" rx="14" ry="4" fill="rgba(0,0,0,.35)"/><g class="leg leg-l"><path d="M26 46 l-2 16" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/><path d="M22 62 l8 2" stroke="#3b2414" stroke-width="5" stroke-linecap="round"/></g><g class="leg leg-r"><path d="M38 46 l2 16" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/><path d="M34 62 l8 2" stroke="#3b2414" stroke-width="5" stroke-linecap="round"/></g><path d="M18 28 Q8 48 20 58 L30 36 Z" fill="#1aa6a0"/><path d="M46 28 Q56 46 44 56 L34 36 Z" fill="#148f8a"/><rect x="22" y="30" width="20" height="20" rx="5" fill="#f4ead2"/><path d="M40 34 h8 v10 h-6 q-4 0-4-4z" fill="#8a5a32"/><circle cx="32" cy="18" r="11" fill="#f0c29a"/><path d="M20 16 Q24 4 32 6 Q40 2 46 14 Q40 8 32 10 Q24 8 20 16" fill="#24180f"/><circle cx="28" cy="18" r="1.5" fill="#24180f"/><circle cx="36" cy="18" r="1.5" fill="#24180f"/><path d="M28 23 Q32 26 36 23" stroke="#24180f" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>';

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
    const cls='land'+(poly.ice?' ice':'')+(on?' on':'')+(poly.id===spec.focus?' here':'');
    return '<polygon class="'+cls+'" points="'+d+'"/>';
  }).join('');
  const road=spec.road?('<polyline class="road" points="'+spec.road.map(p=>{const q=xy(shift(p.lon,pacific),p.lat,f);return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ')+'"/>'):'';
  const hero=pct(spec.hero.lat,shift(spec.hero.lon,pacific),f);
  const pins=spec.points.filter(p=>p.pin).map(p=>{
    const q=pct(p.lat,shift(p.lon,pacific),f);
    const name=spec.dots?'':'<small>'+p.name+'</small>';
    return '<button type="button" class="pin '+(p.state||'')+'" data-id="'+p.id+'" aria-label="'+p.name+'" data-x="'+q.x.toFixed(2)+'" data-y="'+q.y.toFixed(2)+'" style="left:'+q.x.toFixed(2)+'%;top:'+q.y.toFixed(2)+'%"><i></i>'+name+'</button>';
  }).join('');
  return '<div class="atlas" data-hx="'+hero.x.toFixed(2)+'" data-hy="'+hero.y.toFixed(2)+'">'+
    '<svg viewBox="0 0 '+w.toFixed(2)+' '+h.toFixed(2)+'" role="img" aria-label="'+spec.label+'">'+
    '<defs><radialGradient id="sea" cx="48%" cy="42%" r="75%"><stop offset="0" stop-color="#4ea3d4"/><stop offset="55%" stop-color="#1f6eae"/><stop offset="100%" stop-color="#0c335c"/></radialGradient></defs>'+
    '<rect width="100%" height="100%" fill="url(#sea)"/>'+
    '<g class="grid">'+grids.join('')+'</g><g class="lands">'+lands+'</g>'+road+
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
