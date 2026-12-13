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

/* 簡化但對得上位置的陸地輪廓。經度、緯度。 */
function P(){const a=[];for(let i=0;i<arguments.length;i+=2)a.push([arguments[i],arguments[i+1]]);return a;}
const LAND=[
  {id:'americas',pts:P(-166,66,-158,71,-141,70,-128,71,-105,69,-88,70,-80,74,-70,68,-64,58,-56,53,-64,47,-70,43,-74,40,-76,35,-81,31,-80,25,-84,30,-90,29,-97,28,-97,22,-90,18,-87,21,-81,8,-84,13,-92,15,-97,16,-105,21,-112,25,-115,32,-122,34,-124,40,-124,48,-130,55,-140,60,-153,59,-162,60,-166,66)},
  {id:'americas',ice:1,pts:P(-73,78,-62,82,-45,83,-22,82,-20,70,-40,63,-52,66,-68,76,-73,78)},
  {id:'americas',pts:P(-80,9,-77,8,-70,12,-63,10,-60,8,-51,5,-48,-1,-35,-5,-35,-10,-40,-15,-42,-22,-48,-28,-52,-33,-58,-38,-63,-42,-68,-55,-74,-52,-73,-40,-71,-18,-76,-5,-81,2,-80,9)},
  {id:'africa',pts:P(-17,21,-16,15,-10,5,-8,4,9,4,12,-6,13,-12,12,-18,14,-22,18,-34,20,-35,27,-33,32,-29,35,-22,33,-15,42,-16,51,12,43,12,40,15,43,2,32,31,25,32,20,32,10,37,-5,35,-9,32,-17,21)},
  {id:'africa',pts:P(43,13,50,12,51,-12,47,-16,43,-15,43,13)},
  {id:'europe',pts:P(-9,37,-9,43,-1,44,3,43,10,44,12,42,15,41,18,40,23,37,26,41,29,41,32,46,28,48,24,60,30,70,24,71,16,69,10,64,5,62,5,53,-2,48,-5,44,-9,37)},
  {id:'europe',pts:P(-8,52,-6,58,-3,59,-2,53,-5,50,-5,50,-8,52)},
  {id:'europe',pts:P(-10,52,-10,54,-8,55,-6,54,-6,52,-8,51,-10,52)},
  {id:'europe',pts:P(-10,55,-8,58,-6,57,-6,55,-8,53,-10,55)},
  {id:'asia',pts:P(32,31,34,27,41,16,43,12,52,14,56,27,62,25,68,25,73,22,73,16,77,8,80,10,88,22,92,20,98,16,104,1,109,2,109,18,114,23,122,31,128,35,132,43,140,52,158,60,170,66,180,70,150,73,110,75,80,72,60,68,48,62,50,52,46,42,36,42,32,36,32,31)},
  {id:'asia',pts:P(139,35,140,41,145,43,145,42,141,35,139,35)},
  {id:'asia',pts:P(131,31,131,34,136,35,141,37,142,35,138,33,135,33,131,31)},
  {id:'asia',pts:P(130,32,131,33,134,33,131,31,130,32)},
  {id:'asia',pts:P(121.52,25.30,121.85,25.05,121.95,24.70,121.80,24.30,121.60,23.75,121.40,23.15,121.15,22.70,120.90,22.20,120.70,21.95,120.35,22.55,120.15,22.95,120.05,23.45,120.25,24.15,120.55,24.65,120.90,25.05,121.30,25.20,121.52,25.30)},
  {id:'asia',pts:P(120,14,122,18,126,18,126,8,122,6,120,8,119,14)},
  {id:'asia',pts:P(95,5,102,-1,109,-1,117,2,117,6,109,2,104,1,100,3,95,5)},
  {id:'asia',pts:P(105,-6,109,-6,114,-8,115,-8,114,-7,109,-6,105,-6)},
  {id:'asia',pts:P(80,6,81,10,80,8,80,6)},
  {id:'europe',pts:P(-25,63,-22,66,-14,66,-13,65,-15,64,-22,64,-25,63)},
  {id:'oceania',pts:P(113,-22,122,-18,129,-14,136,-12,142,-11,146,-15,153,-25,150,-37,146,-39,140,-38,136,-35,129,-32,124,-33,115,-35,113,-22)},
  {id:'oceania',pts:P(166,-46,168,-47,175,-42,178,-37,177,-39,174,-41,172,-41,167,-46)},
  {id:'oceania',pts:P(172,-34,175,-37,178,-38,178,-37,175,-35,173,-34)},
  {id:'oceania',pts:P(130,-2,134,-3,141,-2,147,-6,147,-9,141,-8,134,-5,130,-2)},
  {id:'oceania',pts:P(177,-17,180,-17,180,-19,178,-19,177,-17)},
  {id:'oceania',pacific:1,pts:P(-158,22,-157,21.7,-156,21,-157,20.5,-158,21.2,-158,22)},
  {id:'africa',pts:P(43,-12,48,-16,47,-25,44,-25,43,-15,43,-12)},
  {id:'antarctic',ice:1,pts:P(-180,-70,180,-70,180,-85,-180,-85)}
];

const HERO='<svg viewBox="0 0 64 80" aria-hidden="true"><ellipse class="shadow" cx="32" cy="74" rx="14" ry="4" fill="rgba(0,0,0,.35)"/><g class="leg leg-l"><path d="M26 46 l-2 16" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/><path d="M22 62 l8 2" stroke="#3b2414" stroke-width="5" stroke-linecap="round"/></g><g class="leg leg-r"><path d="M38 46 l2 16" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/><path d="M34 62 l8 2" stroke="#3b2414" stroke-width="5" stroke-linecap="round"/></g><path d="M18 28 Q8 48 20 58 L30 36 Z" fill="#1aa6a0"/><path d="M46 28 Q56 46 44 56 L34 36 Z" fill="#148f8a"/><rect x="22" y="30" width="20" height="20" rx="5" fill="#f4ead2"/><path d="M40 34 h8 v10 h-6 q-4 0-4-4z" fill="#8a5a32"/><circle cx="32" cy="18" r="11" fill="#f0c29a"/><path d="M20 16 Q24 4 32 6 Q40 2 46 14 Q40 8 32 10 Q24 8 20 16" fill="#24180f"/><circle cx="28" cy="18" r="1.5" fill="#24180f"/><circle cx="36" cy="18" r="1.5" fill="#24180f"/><path d="M28 23 Q32 26 36 23" stroke="#24180f" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>';

function ll(id){const p=PLACE[id];return p?{lat:p[0],lon:p[1]}:null;}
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
    '<defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f78b8"/><stop offset="1" stop-color="#123a66"/></linearGradient></defs>'+
    '<rect width="100%" height="100%" fill="url(#sea)"/>'+
    '<g class="grid">'+grids.join('')+'</g>'+lands+road+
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
