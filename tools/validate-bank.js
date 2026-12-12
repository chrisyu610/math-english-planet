/* 檢查 data/ 裡的題庫：題數、欄位、重複題目、答案位置、選項重複，並把算式題重新算一次。
   用法：node tools/validate-bank.js */
'use strict';
const fs=require('fs'),path=require('path');
const DIR=path.join(__dirname,'..','data');
const EXPECT={math:200,en:50};
let errors=0,checked=0;
const err=(f,q,msg)=>{errors++;if(errors<=60)console.error('✗ '+f+' '+(q?q.id+' ':'')+msg+(q?'\n    '+q.question.replace(/\n/g,' / '):''));};

/* 把 3、0.5、3/4、2又1/3 轉成數值；不是數字就回傳 NaN */
function val(s){s=String(s).trim();let m;
  if((m=/^(\d+)又(\d+)\/(\d+)$/.exec(s)))return +m[1]+m[2]/m[3];
  if((m=/^(\d+)\/(\d+)$/.exec(s)))return m[1]/m[2];
  if(/^-?\d+(\.\d+)?$/.test(s))return +s;return NaN;}
const close=(a,b)=>Math.abs(a-b)<1e-6;
const ansText=q=>q.type==='single'?q.choices[q.answer]:q.answer;

/* 重新計算純算式題。支援整數、小數、分數、帶分數、括號和 + - × ÷ */
function evalExpr(e){
  const toks=e.replace(/(\d+)又(\d+)\/(\d+)/g,'($1+$2/$3)').replace(/(^|[^\d.(+])(\d+)\/(\d+)/g,'$1($2/$3)').replace(/×/g,'*').replace(/÷/g,'/');
  if(!/^[\d\s.+\-*/()]+$/.test(toks))return NaN;
  try{return Function('"use strict";return ('+toks+')')();}catch(x){return NaN;}}
function recompute(f,q){
  const m=/^([\d\s.+\-×÷()\/又]+) = \?$/.exec(q.question);if(!m)return;
  const v=evalExpr(m[1]),a=val(ansText(q));
  if(Number.isNaN(v)||Number.isNaN(a))return;
  checked++;if(!close(v,a))err(f,q,'算式答案錯誤：應為 '+v+'，題庫是 '+ansText(q));}
/* 「餘數」題：n ÷ k = q 餘 r */
function remainder(f,q){const m=/^(\d+) ÷ (\d+) = \?$/.exec(q.question),a=/^(\d+) 餘 (\d+)$/.exec(ansText(q));if(!m||!a)return;
  checked++;const n=+m[1],k=+m[2];if(Math.floor(n/k)!==+a[1]||n%k!==+a[2])err(f,q,'餘數題答案錯誤');}

for(const file of fs.readdirSync(DIR).filter(x=>x.endsWith('.json')).sort()){
  const data=JSON.parse(fs.readFileSync(path.join(DIR,file),'utf8')),qs=data.questions||[];
  const subj=file.split('-')[0];
  if(EXPECT[subj]&&qs.length!==EXPECT[subj])err(file,null,'題數 '+qs.length+'，應該是 '+EXPECT[subj]);
  const seen=new Set(),ids=new Set(),units={};
  for(const q of qs){
    for(const k of ['id','subject','grade','semester','unit','type','question','answer'])if(q[k]===undefined||q[k]==='')err(file,q,'缺少欄位 '+k);
    if(ids.has(q.id))err(file,q,'id 重複');ids.add(q.id);
    if(seen.has(q.question))err(file,q,'題目重複');seen.add(q.question);
    units[q.unit]=(units[q.unit]||0)+1;
    if(q.type==='single'){
      if(!Array.isArray(q.choices)||q.choices.length!==4)err(file,q,'選項不是 4 個');
      else{
        if(!(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4))err(file,q,'答案位置錯誤');
        if(new Set(q.choices.map(String)).size!==4)err(file,q,'選項有重複');
        const vs=q.choices.map(val);if(vs.every(v=>!Number.isNaN(v))&&vs.some((v,i)=>vs.some((w,j)=>i<j&&close(v,w))))err(file,q,'有兩個選項數值相同：'+q.choices.join(' | '));
        if(q.choices.some(c=>/NaN|undefined|Infinity|null/.test(String(c))))err(file,q,'選項內容錯誤：'+q.choices.join(' | '));
      }
    }else if(q.type==='number'){if(/NaN|undefined|Infinity/.test(q.answer))err(file,q,'答案內容錯誤');}
    else err(file,q,'未知題型 '+q.type);
    if(/NaN|undefined|Infinity|null/.test(q.question+(q.explain||'')))err(file,q,'題目或解析有錯誤字樣');
    if(subj==='math'){recompute(file,q);remainder(file,q);}
  }
  const counts=Object.values(units);if(Math.max(...counts)-Math.min(...counts)>1)err(file,null,'各單元題數不平均：'+JSON.stringify(units));
}
console.log((errors?'✗ 發現 '+errors+' 個問題':'✓ 全部通過')+'（另外重新計算了 '+checked+' 題算式）');
process.exit(errors?1:0);
