/* 離線快取：網站本體先存起來；題庫第一次載入時存，之後有網路就更新。改版時把 VERSION 加一。 */
const VERSION='sx-v10';
const CORE=['./','index.html','quiz.html','battle.html','map.html','hero.html','css/style.css','js/look.js','js/cloud.js','js/progress.js','js/bank.js','js/ask.js','js/quiz.js','js/battle.js','js/fight.js','js/hero.js','js/glyphs.js','js/monsters.js','js/globe.js','js/story.js','js/land.js','js/atlas.js','js/map.js','data/geo.json','icon.svg','icon-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(caches.open(VERSION).then(async c=>{
    const hit=await c.match(req,{ignoreSearch:true});
    const net=fetch(req).then(r=>{if(r.ok)c.put(req,r.clone());return r;}).catch(()=>hit);
    return hit||net;}));
});
