/* 題庫產生器共用工具：亂數、選擇題、填答題、分數與小數格式。 */
'use strict';
function makeRng(seed){let s=seed>>>0;return ()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hashStr(str){let h=2166136261;for(const c of str){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return h>>>0;}

function tools(rng){
  const ri=(a,b)=>a+Math.floor(rng()*(b-a+1));
  const pick=a=>a[Math.floor(rng()*a.length)];
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const sample=(a,n)=>shuffle(a).slice(0,n);
  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
  const lcm=(a,b)=>a/gcd(a,b)*b;
  const dec=x=>String(+(+x).toFixed(6));
  /* 分數字串：最簡分數；大於 1 時用帶分數，例如 2又1/3 */
  const frac=(n,d,{mixed=true}={})=>{const g=gcd(n,d);n/=g;d/=g;if(d===1)return String(n);if(mixed&&n>d){const w=Math.floor(n/d),r=n%d;return w+'又'+r+'/'+d;}return n+'/'+d;};
  const improper=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):n+'/'+d;};

  /* 選項的數值（3、0.5、3/4、2又1/3），用來排除寫法不同但數值相同的錯誤選項 */
  const val=s=>{s=String(s).trim();let m;if((m=/^(\d+)又(\d+)\/(\d+)$/.exec(s)))return +m[1]+m[2]/m[3];if((m=/^(\d+)\/(\d+)$/.exec(s)))return m[1]/m[2];return /^-?\d+(\.\d+)?$/.test(s)?+s:NaN;};
  const same=(a,b)=>a===b||(!Number.isNaN(val(a))&&Math.abs(val(a)-val(b))<1e-9);
  function choiceQ(question,answer,wrongs,explain,difficulty){
    answer=String(answer);const ws=[];
    for(const w of wrongs){const s=String(w);if(!same(s,answer)&&!ws.some(x=>same(x,s)))ws.push(s);if(ws.length===3)break;}
    if(ws.length<3)throw new Error('not enough distractors: '+question);
    const choices=shuffle([answer].concat(ws));
    return {type:'single',question,choices,answer:choices.indexOf(answer),explain,difficulty:difficulty||1};}
  /* 數字選擇題：自動補上接近答案的錯誤選項 */
  function near(ans,extra=[],{step}={}){const a=+ans,isDec=!Number.isInteger(a);
    const st=step||(isDec?(Math.abs(a)<1?0.1:1):(a>=1000?100:a>=100?10:1));
    const c=extra.concat([a+st,a-st,a+2*st,a-2*st,a+10*st,a*10,a/10,a+3*st]).map(x=>isDec||!Number.isInteger(st)?+(+x).toFixed(4):x);
    return c.filter(x=>Number.isFinite(x)&&x>=0&&(isDec||Number.isInteger(x))&&x!==a).map(dec);}
  const nmc=(q,ans,explain,diff,extra=[],opt)=>choiceQ(q,dec(ans),near(ans,extra,opt),explain,diff);
  function inputQ(question,answer,explain,difficulty,accept=[],input){
    const o={type:'number',question,answer:String(answer),explain,difficulty:difficulty||1};
    if(accept.length)o.accept=accept.map(String);if(input)o.input=input;return o;}
  /* 計算題：大約 4 成用填答，其他用選擇題 */
  const calc=(q,ans,explain,diff,extra=[])=>rng()<.4?inputQ(q,dec(ans),explain,diff):nmc(q,ans,explain,diff,extra);

  return {ri,pick,shuffle,sample,gcd,lcm,dec,frac,improper,choiceQ,near,nmc,inputQ,calc,rng};
}

const NAMES=['小明','小華','美美','阿傑','小芳','志明','佳佳','小宇','安安','小婷','大雄','小翔','怡君','宏宏','樂樂','小晴'];
const ITEMS=[['蘋果','顆'],['鉛筆','枝'],['貼紙','張'],['彈珠','顆'],['糖果','顆'],['氣球','個'],['故事書','本'],['餅乾','片'],['橘子','顆'],['卡片','張'],['積木','塊'],['蠟筆','枝'],['雞蛋','顆'],['包子','個'],['髮夾','個'],['小汽車','台']];

module.exports={makeRng,hashStr,tools,NAMES,ITEMS};
