/* 經驗值、等級和各學期最佳紀錄，全部存在這台裝置的 localStorage。 */
(function(){
'use strict';
const KEY='sx-progress-v1';
const LEVELS=[
  [0,'新手探險家'],[50,'見習探險家'],[150,'小小學者'],[300,'星光學者'],[500,'計算達人'],
  [800,'單字達人'],[1200,'冒險隊長'],[1700,'星球守護者'],[2300,'銀河博士'],[3000,'宇宙學霸']
];
function freshStory(){return {prologue:false,cities:{},shards:[],endingSeen:false,at:'taipei'};}
function load(){try{return Object.assign({xp:0,best:{},sound:true,story:freshStory()},JSON.parse(localStorage.getItem(KEY))||{});}catch(e){return {xp:0,best:{},sound:true,story:freshStory()};}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}}
function info(xp){
  let i=0;while(i+1<LEVELS.length&&xp>=LEVELS[i+1][0])i++;
  const max=i===LEVELS.length-1,cur=xp-LEVELS[i][0],need=max?1:LEVELS[i+1][0]-LEVELS[i][0];
  return {xp,level:i+1,title:LEVELS[i][1],cur,need,pct:max?100:Math.round(cur/need*100),max};
}
function addXp(n){const d=load();const before=info(d.xp).level;d.xp+=Math.max(0,Math.round(n));save(d);const after=info(d.xp);return Object.assign(after,{up:after.level>before});}
function record(key,obj){const d=load();const old=d.best[key]||{};
  d.best[key]={plays:(old.plays|0)+1,best:Math.max(old.best|0,obj.score|0),wins:(old.wins|0)+(obj.win?1:0)};save(d);return d.best[key];}
function best(key){return load().best[key]||null;}
function sound(v){const d=load();if(v!==undefined){d.sound=!!v;save(d);}return d.sound;}
function renderBar(el){if(!el)return;const i=info(load().xp);
  el.innerHTML='<span class="lv">Lv '+i.level+'</span><span>'+i.xp+' XP</span><span class="bar"><i style="width:'+i.pct+'%"></i></span><span class="tt">'+i.title+'</span>';}

/* 簡單的合成音效，不需要音檔 */
let ac=null;
function beep(kind){if(!sound())return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();
  const seq={ok:[[660,.08],[880,.12]],bad:[[220,.18],[160,.2]],hit:[[520,.05],[780,.05],[1040,.08]],hurt:[[180,.12],[120,.16]],win:[[523,.12],[659,.12],[784,.12],[1046,.25]],lose:[[392,.2],[330,.2],[262,.35]]}[kind]||[[440,.1]];
  let t=ac.currentTime;seq.forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=kind==='hurt'||kind==='bad'?'sawtooth':'triangle';o.frequency.value=f;
    g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02);t+=d*.9;});}catch(e){}}

function storyGet(){const s=load().story||freshStory();
  return {prologue:!!s.prologue,endingSeen:!!s.endingSeen,cities:Object.assign({},s.cities||{}),shards:(s.shards||[]).slice(),at:s.at||'taipei'};}
function storyUpdate(fn){const d=load();const s=Object.assign(freshStory(),d.story||{});
  s.cities=Object.assign({},s.cities||{});s.shards=(s.shards||[]).slice();fn(s);d.story=s;save(d);return storyGet();}

window.SXProgress={info,addXp,record,best,sound,renderBar,beep,total:()=>load().xp,storyGet,storyUpdate};
})();
