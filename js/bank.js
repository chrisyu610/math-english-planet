/* 題庫：載入 data/{科目}-g{年級}-s{學期}.json，依單元平均隨機抽題。 */
(function(){
'use strict';
const SUBJECTS={
  math:{name:'數學',color:'#ffb347',icon:'🔢'},
  en:{name:'英語',color:'#5ee0b0',icon:'🔤'}
};
const SEM=['','上學期','下學期'];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};

function params(){const p=new URLSearchParams(location.search);
  const s=SUBJECTS[p.get('s')]?p.get('s'):'math';
  let g=Math.min(6,Math.max(1,+p.get('g')||1));
  if(window.SXProgress&&SXProgress.clampGrade)g=SXProgress.clampGrade(g);
  const t=+p.get('t')===2?2:1;
  return {s,g,t,key:s+'-g'+g+'-s'+t,label:SUBJECTS[s].name+'　'+g+' 年級'+SEM[t]};}

async function load(key){const r=await fetch('data/'+key+'.json');if(!r.ok)throw new Error('題庫載入失敗（'+r.status+'）');return r.json();}

/* 把題目依單元分組、各組打亂，再輪流從每個單元拿一題，讓單元平均出現 */
function deck(bank){const by={};bank.questions.forEach(q=>(by[q.unit]=by[q.unit]||[]).push(q));
  const groups=shuffle(Object.values(by).map(g=>shuffle(g.slice())));const out=[];
  for(let i=0;groups.some(g=>i<g.length);i++)groups.forEach(g=>{if(i<g.length)out.push(g[i]);});
  /* 每 N 題（N＝單元數）一組內再打亂，避免固定的單元順序 */
  const n=groups.length,res=[];for(let i=0;i<out.length;i+=n)res.push(...shuffle(out.slice(i,i+n)));return res;}

/* 回傳一個無限出題器：抽完一輪就重新洗牌 */
function dealer(bank){let d=[],i=0;return ()=>{if(i>=d.length){d=deck(bank);i=0;}return prep(d[i++]);};}

/* 選擇題打亂選項，回傳新的正確答案位置 */
function prep(q){if(q.type!=='single')return Object.assign({},q);
  const idx=shuffle(q.choices.map((_,i)=>i));return Object.assign({},q,{choices:idx.map(i=>q.choices[i]),answer:idx.indexOf(q.answer)});}

function check(q,val){if(q.type==='single')return +val===q.answer;
  const norm=s=>String(s).trim().replace(/\s+/g,'').replace(/，/g,',').replace(/．/g,'.').toLowerCase();
  return [q.answer].concat(q.accept||[]).some(a=>norm(a)===norm(val));}

function answerText(q){return q.type==='single'?q.choices[q.answer]:q.answer;}

window.SXBank={SUBJECTS,SEM,params,load,dealer,check,answerText,shuffle};
})();
