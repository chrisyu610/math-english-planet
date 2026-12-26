/* 可拖曳旋轉的星球（正射投影）。島嶼的名牌跟著星球轉，轉到背面就隱藏。
   用法：SXGlobe(canvas, tagsBox, islands, onPick)；islands: [{id,name,color,lat,lon}] */
(function(){
'use strict';
const D=Math.PI/180;
function rng(seed){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

window.SXGlobe=function(cv,tagsBox,islands,onPick){
  const ctx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W=0,H=0,R=0,cx=0,cy=0,dpr=1,lon0=0,tilt=-18*D,spin=!still,last=0,ptr=null,sel=null;
  /* 陸地：在每座島周圍和隨機位置撒圓點，畫成一塊塊大陸 */
  const r=rng(20261212),blobs=[];
  islands.forEach(s=>{for(let i=0;i<26;i++)blobs.push({lat:s.lat+(r()-.5)*34,lon:s.lon+(r()-.5)*44,s:.07+r()*.08,c:s.color});});
  const far=(la,lo)=>islands.every(s=>{const d=Math.abs(((lo-s.lon)%360+540)%360-180);return d>55||Math.abs(la-s.lat)>45;});
  for(let k=0,tries=0;k<5&&tries<200;tries++){const la=(r()-.5)*120,lo=r()*360-180;if(!far(la,lo))continue;k++;
    for(let i=0;i<14;i++)blobs.push({lat:la+(r()-.5)*24,lon:lo+(r()-.5)*30,s:.05+r()*.07,c:null});}
  const stars=Array.from({length:90},()=>({x:r(),y:r(),a:.3+r()*.7,s:r()*1.4+.3}));
  const tags=islands.map(s=>{const b=document.createElement('button');b.type='button';b.className='tag';b.style.setProperty('--c',s.color);b.textContent=s.name;
    b.onclick=()=>onPick(s.id);tagsBox.appendChild(b);return b;});

  function proj(lat,lon){const la=lat*D,lo=lon*D+lon0;const x=Math.cos(la)*Math.sin(lo),y=Math.sin(la),z=Math.cos(la)*Math.cos(lo);
    const y2=y*Math.cos(tilt)-z*Math.sin(tilt),z2=y*Math.sin(tilt)+z*Math.cos(tilt);return [x,y2,z2];}
  function size(){const b=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*dpr;cv.height=H*dpr;
    R=Math.min(W,H)*.36;cx=W/2;cy=H/2+(W<500?6:0);ctx.setTransform(dpr,0,0,dpr,0,0);draw();}
  function draw(){
    ctx.clearRect(0,0,W,H);
    stars.forEach(s=>{ctx.globalAlpha=s.a;ctx.fillStyle=s.s>1.2?'#f7b7d4':'#fff';ctx.beginPath();ctx.arc(s.x*W,s.y*H,s.s,0,7);ctx.fill();});ctx.globalAlpha=1;
    const glow=ctx.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.35);glow.addColorStop(0,'rgba(242,139,180,.38)');glow.addColorStop(1,'rgba(242,139,180,0)');
    ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,R*1.35,0,7);ctx.fill();
    const sea=ctx.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);sea.addColorStop(0,'#ffe4f0');sea.addColorStop(.55,'#f4a8c8');sea.addColorStop(1,'#c98ad8');
    ctx.fillStyle=sea;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
    ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.clip();
    blobs.forEach(b=>{const p=proj(b.lat,b.lon);if(p[2]<=0)return;const sc=R*b.s*(.35+.65*p[2]);
      ctx.fillStyle=b.c||'#d7b4ea';ctx.globalAlpha=.55+.45*p[2];ctx.beginPath();ctx.ellipse(cx+p[0]*R,cy-p[1]*R,sc,sc*(.4+.6*p[2]),0,0,7);ctx.fill();});
    ctx.globalAlpha=1;
    const shade=ctx.createRadialGradient(cx-R*.4,cy-R*.4,R*.2,cx,cy,R*1.05);shade.addColorStop(0,'rgba(255,255,255,.28)');shade.addColorStop(.7,'rgba(255,255,255,0)');shade.addColorStop(1,'rgba(150,70,120,.28)');
    ctx.fillStyle=shade;ctx.fillRect(cx-R,cy-R,R*2,R*2);ctx.restore();
    islands.forEach((s,i)=>{const p=proj(s.lat,s.lon),t=tags[i];s.p=p;
      if(p[2]>.05){const x=cx+p[0]*R,y=cy-p[1]*R;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,4.5,0,7);ctx.fill();ctx.strokeStyle='#f28bb4';ctx.lineWidth=2;ctx.stroke();
        t.style.opacity=Math.min(1,p[2]*2.5);t.style.pointerEvents='auto';t.style.transform='translate('+(x-t.offsetWidth/2)+'px,'+(y-t.offsetHeight-14)+'px)';}
      else{t.style.opacity=0;t.style.pointerEvents='none';}
      t.classList.toggle('on',s.id===sel);});}
  function frame(ts){const dt=last?Math.min(50,ts-last):16;last=ts;if(spin&&!ptr)lon0+=dt*.00018;draw();requestAnimationFrame(frame);}

  cv.addEventListener('pointerdown',e=>{ptr={x:e.clientX,y:e.clientY,moved:false,id:e.pointerId};});
  cv.addEventListener('pointermove',e=>{if(!ptr)return;const dx=e.clientX-ptr.x,dy=e.clientY-ptr.y;
    if(!ptr.moved){if(Math.hypot(dx,dy)<6)return;if(e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)){ptr=null;return;}
      ptr.moved=true;cv.setPointerCapture(ptr.id);cv.classList.add('drag');}
    lon0+=dx/R;tilt=Math.max(-50*D,Math.min(50*D,tilt-dy/R*.6));ptr.x=e.clientX;ptr.y=e.clientY;if(still)draw();});
  const up=e=>{if(!ptr)return;cv.classList.remove('drag');
    if(!ptr.moved&&e.type==='pointerup'){const b=cv.getBoundingClientRect(),mx=e.clientX-b.left,my=e.clientY-b.top;let best=null,bd=R*.4;
      islands.forEach(s=>{if(s.p&&s.p[2]>0){const d=Math.hypot(cx+s.p[0]*R-mx,cy-s.p[1]*R-my);if(d<bd){bd=d;best=s.id;}}});if(best)onPick(best);}
    ptr=null;spin=false;setTimeout(()=>{spin=!still;},4000);};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  new ResizeObserver(size).observe(cv);size();
  if(!still)requestAnimationFrame(frame);
  return {select(id){sel=id;const s=islands.find(x=>x.id===id);
    if(s){const target=-s.lon*D;let d=((target-lon0)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;
      const from=lon0,tFrom=tilt,tTo=s.lat*D*.7,t0=performance.now();spin=false;
      const go=t=>{const k=Math.min(1,(t-t0)/600),e=1-Math.pow(1-k,3);lon0=from+d*e;tilt=tFrom+(tTo-tFrom)*e;if(still)draw();if(k<1)requestAnimationFrame(go);else setTimeout(()=>{spin=!still;},3000);};requestAnimationFrame(go);}
    draw();}};
};
})();
