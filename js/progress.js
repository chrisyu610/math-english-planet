/* 兩個主角的經驗、金幣、衣櫃和主線進度。正式資料在雲端，本機不存角色進度。 */
(function(){
'use strict';
const LEVELS=[
  [0,'新手探險家'],[50,'見習探險家'],[150,'小小學者'],[300,'星光學者'],[500,'計算達人'],
  [800,'單字達人'],[1200,'冒險隊長'],[1700,'星球守護者'],[2300,'銀河博士'],[3000,'宇宙學霸']
];
const SOUND_KEY='sx-sound';
let family=null,bootPromise=null,saveChain=Promise.resolve(),dirty=false;

function freshStory(){return {prologue:false,cities:{},shards:[],endingSeen:false,at:'taipei'};}
function freshHero(name,grade){
  return {name:name,grade:grade,xp:0,gold:0,best:{},story:freshStory(),owned:SXLook.starterOwned(),equip:SXLook.starterEquip(),pick:{s:'math',g:grade,t:1}};
}
function freshFamily(){return {rev:0,updatedAt:0,heroes:{a:null,b:null}};}
function clone(v){return JSON.parse(JSON.stringify(v));}
function hero(){
  if(!family)return null;
  const id=SXCloud.slot();
  return family.heroes[id]||family.heroes.a||family.heroes.b;
}
function ensureHero(h){
  if(!h)return h;
  h.xp=h.xp|0;h.gold=h.gold|0;h.grade=Math.min(6,Math.max(1,h.grade|0));
  h.best=h.best||{};h.story=Object.assign(freshStory(),h.story||{});
  h.owned=Array.isArray(h.owned)?h.owned.slice():SXLook.starterOwned();
  SXLook.starterOwned().forEach(id=>{if(h.owned.indexOf(id)<0)h.owned.push(id);});
  h.equip=Object.assign(SXLook.starterEquip(),h.equip||{});
  h.pick=Object.assign({s:'math',g:h.grade,t:1},h.pick||{});
  if(h.pick.g<h.grade)h.pick.g=h.grade;
  return h;
}
function adopt(data){
  family=Object.assign(freshFamily(),data||{});
  family.heroes=Object.assign({a:null,b:null},family.heroes||{});
  family.heroes.a=ensureHero(family.heroes.a);
  family.heroes.b=ensureHero(family.heroes.b);
  family.rev=family.rev|0;
  return family;
}
function info(xp){
  let i=0;while(i+1<LEVELS.length&&xp>=LEVELS[i+1][0])i++;
  const max=i===LEVELS.length-1,cur=xp-LEVELS[i][0],need=max?1:LEVELS[i+1][0]-LEVELS[i][0];
  return {xp,level:i+1,title:LEVELS[i][1],cur,need,pct:max?100:Math.round(cur/need*100),max};
}
function banner(msg,retry){
  let el=document.getElementById('syncbar');
  if(!el){el=document.createElement('div');el.id='syncbar';el.className='syncbar';document.body.appendChild(el);}
  el.hidden=!msg;
  el.innerHTML=msg?('<span>'+msg+'</span>'+(retry?'<button type="button" class="btn" id="syncretry">重試</button>':'')):'';
  const btn=document.getElementById('syncretry');
  if(btn)btn.onclick=()=>{banner('正在重新同步…');persist().catch(()=>{});};
}
function persist(){
  if(!family||!SXCloud.familyCode())return Promise.resolve();
  dirty=true;
  saveChain=saveChain.then(async()=>{
    if(!dirty)return;
    dirty=false;
    const next=clone(family);
    next.rev=(family.rev|0)+1;
    next.updatedAt=Date.now();
    try{
      await SXCloud.save(SXCloud.familyCode(),next,family.rev|0);
      family.rev=next.rev;family.updatedAt=next.updatedAt;
      banner('');
    }catch(err){
      dirty=true;
      if(err&&err.conflict&&err.remote){adopt(err.remote);banner(err.message,true);throw err;}
      banner((err&&err.message)||'進度還沒存上，請檢查網路後重試',true);
      throw err;
    }
  },()=>{});
  return saveChain;
}
async function boot(){
  if(bootPromise)return bootPromise;
  bootPromise=(async()=>{
    try{localStorage.removeItem('sx-progress-v1');localStorage.removeItem('sx-last-pick');}catch(e){}
    const code=SXCloud.familyCode();
    if(!code)return {needFamily:true};
    banner('正在載入雲端進度…');
    try{
      const data=await SXCloud.load(code);
      if(!data){banner('找不到這組家庭代碼的存檔',false);return {missing:true};}
      adopt(data);
      banner('');
      if(!family.heroes.a||!family.heroes.b)return {needHeroes:true};
      return {ok:true};
    }catch(err){
      banner((err&&err.message)||'雲端進度載入失敗',true);
      throw err;
    }
  })();
  return bootPromise;
}
function resetBoot(){bootPromise=null;}
async function openFamily(code,mode){
  const id=SXCloud.normalize(code);
  if(id.length<8)throw new Error('家庭代碼至少要 8 個英文字母或數字');
  if(mode==='create'){
    const data=freshFamily();data.rev=1;data.updatedAt=Date.now();
    await SXCloud.create(id,data);
    adopt(data);resetBoot();return {needHeroes:true};
  }
  const data=await SXCloud.load(id);
  if(!data)throw new Error('找不到這組家庭代碼');
  SXCloud.setFamilyCode(id);adopt(data);resetBoot();
  if(!family.heroes.a||!family.heroes.b)return {needHeroes:true};
  return {ok:true};
}
async function createHeroes(a,b){
  family.heroes.a=freshHero(a.name,a.grade);
  family.heroes.b=freshHero(b.name,b.grade);
  SXCloud.setSlot('a');
  await persist();
  return family;
}
function setActive(id){SXCloud.setSlot(id==='b'?'b':'a');}
function heroes(){return family?family.heroes:{a:null,b:null};}
function current(){return hero();}
function grade(){const h=hero();return h?h.grade:1;}
function clampGrade(g){const min=grade();g=+g||min;return Math.min(6,Math.max(min,g));}
function jump(questionGrade){
  const steps=Math.max(0,(questionGrade|0)-grade());
  return {steps,atk:1+steps*0.08,reward:1+steps*0.10};
}
function addXp(n){
  const h=hero();const before=info(h.xp).level;
  h.xp+=Math.max(0,Math.round(n));persist();
  const after=info(h.xp);return Object.assign(after,{up:after.level>before});
}
function addGold(n){const h=hero();h.gold+=Math.max(0,Math.round(n));persist();return h.gold;}
function record(key,obj){
  const h=hero();const old=h.best[key]||{};
  h.best[key]={plays:(old.plays|0)+1,best:Math.max(old.best|0,obj.score|0),wins:(old.wins|0)+(obj.win?1:0)};
  persist();return h.best[key];
}
function best(key){const h=hero();return h&&h.best[key]||null;}
function sound(v){
  if(v!==undefined){try{localStorage.setItem(SOUND_KEY,v?'1':'0');}catch(e){}}
  try{return localStorage.getItem(SOUND_KEY)!=='0';}catch(e){return true;}
}
function renderBar(el){
  if(!el)return;const h=hero();if(!h){el.innerHTML='';return;}
  const i=info(h.xp);
  el.innerHTML='<span class="lv">Lv '+i.level+'</span><span>'+i.xp+' XP</span><span class="coin">'+h.gold+' 金幣</span><span class="bar"><i style="width:'+i.pct+'%"></i></span><span class="tt">'+h.name+' · '+i.title+'</span>';
}
function maxHp(){
  const h=hero();if(!h)return 100;
  const lv=info(h.xp).level;let hp=100;
  ['cloak','mount'].forEach(slot=>{
    const it=SXLook.item(h.equip[slot]);
    if(it&&it.hp&&lv>=it.level&&h.owned.indexOf(it.id)>=0)hp+=it.hp;
  });
  return hp;
}
function canUse(it){return info(hero().xp).level>=it.level;}
function buy(id){
  const h=hero(),it=SXLook.item(id);
  if(!it)throw new Error('沒有這件配件');
  if(h.owned.indexOf(id)>=0)throw new Error('已經擁有了');
  if(h.gold<it.price)throw new Error('金幣不夠');
  h.gold-=it.price;h.owned.push(id);persist();return h;
}
function equip(id){
  const h=hero(),it=SXLook.item(id);
  if(!it)throw new Error('沒有這件配件');
  if(h.owned.indexOf(id)<0)throw new Error('還沒買這件配件');
  if(!canUse(it))throw new Error('需要 Lv '+it.level+' 才能裝備');
  h.equip[it.slot]=id;persist();return h;
}
function rename(name){
  const h=hero();name=String(name||'').trim();
  if(!name)throw new Error('請輸入名字');
  h.name=name.slice(0,8);persist();return h;
}
function pickGet(){const h=hero();return Object.assign({s:'math',g:grade(),t:1},h&&h.pick||{});}
function pickSet(p){
  const h=hero();if(!h)return;
  const next={s:p.s,g:clampGrade(p.g),t:p.t===2?2:1};
  const prev=h.pick||{};
  if(prev.s===next.s&&prev.g===next.g&&prev.t===next.t)return;
  h.pick=next;persist();
}
function storyGet(){const s=(hero()&&hero().story)||freshStory();
  return {prologue:!!s.prologue,endingSeen:!!s.endingSeen,cities:Object.assign({},s.cities||{}),shards:(s.shards||[]).slice(),at:s.at||'taipei'};}
function storyUpdate(fn){
  const h=hero();const s=Object.assign(freshStory(),h.story||{});
  s.cities=Object.assign({},s.cities||{});s.shards=(s.shards||[]).slice();fn(s);h.story=s;persist();return storyGet();
}

let ac=null;
function beep(kind){if(!sound())return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();
  const seq={ok:[[660,.08],[880,.12]],bad:[[220,.18],[160,.2]],hit:[[520,.05],[780,.05],[1040,.08]],hurt:[[180,.12],[120,.16]],win:[[523,.12],[659,.12],[784,.12],[1046,.25]],lose:[[392,.2],[330,.2],[262,.35]]}[kind]||[[440,.1]];
  let t=ac.currentTime;seq.forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=kind==='hurt'||kind==='bad'?'sawtooth':'triangle';o.frequency.value=f;
    g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02);t+=d*.9;});}catch(e){}}

function playReady(){return boot().then(st=>{if(!st||!st.ok){location.replace('./');throw new Error('尚未準備好');}return st;});}

window.SXProgress={boot,playReady,openFamily,createHeroes,setActive,heroes,current,grade,clampGrade,jump,info,addXp,addGold,record,best,sound,renderBar,beep,maxHp,buy,equip,rename,pickGet,pickSet,storyGet,storyUpdate,persist,total:()=>hero()?hero().xp:0};
})();
