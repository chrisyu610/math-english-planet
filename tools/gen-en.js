/* 產生英語題庫：data/en-g{1-6}-s{1,2}.json，每檔 50 題，平均分給各主題。用法：node tools/gen-en.js */
'use strict';
const fs=require('fs'),path=require('path');
const {makeRng,hashStr,tools}=require('./lib');
const DATA=require('./en-data');
const PER_FILE=50,OUT=path.join(__dirname,'..','data'),ABC='abcdefghijklmnopqrstuvwxyz';
fs.mkdirSync(OUT,{recursive:true});

const full=s=>s[0].replace('___',s[1]).replace(/\s*\(.*?\)/g,'').replace(/（.*?）/g,'');
/* 拼字題的錯誤選項：對調、少一字、多一字、換母音，都和正確拼法很像 */
function typos(h,word){const w=String(word),out=[],add=s=>{if(s&&s.toLowerCase()!==w.toLowerCase()&&!out.some(x=>x.toLowerCase()===s.toLowerCase()))out.push(s);};
  for(let i=0;i<w.length-1;i++)add(w.slice(0,i)+w[i+1]+w[i]+w.slice(i+2));
  for(let i=1;i<w.length-1;i++)add(w.slice(0,i)+w.slice(i+1));
  for(let i=0;i<w.length;i++)add(w.slice(0,i)+w[i]+w.slice(i));
  for(let i=0;i<w.length;i++)if('aeiou'.includes(w[i].toLowerCase()))'aeiou'.split('').forEach(v=>{if(v!==w[i].toLowerCase())add(w.slice(0,i)+(w[i]===w[i].toUpperCase()?v.toUpperCase():v)+w.slice(i+1));});
  return out.length>=3?h.sample(out,3):null;}
const single=w=>/^[a-z]+$/i.test(w);

/* 依主題內容決定可以出哪些題型，每次隨機選一種 */
function gen(u,h,grade){
  const T=[];
  if(u.letters){const L=u.letters.split('');
    T.push(()=>{const c=h.pick(L);return h.choiceQ('大寫字母「'+c+'」的小寫是哪一個？',c.toLowerCase(),h.shuffle(ABC.split('').filter(x=>x!==c.toLowerCase())),c+' 的小寫是 '+c.toLowerCase()+'。',1);});
    T.push(()=>{const c=h.pick(L);return h.choiceQ('小寫字母「'+c.toLowerCase()+'」的大寫是哪一個？',c,h.shuffle(ABC.toUpperCase().split('').filter(x=>x!==c)),c.toLowerCase()+' 的大寫是 '+c+'。',1);});
    T.push(()=>{const c=h.pick(L),i=ABC.indexOf(c.toLowerCase());if(i>=25)return null;const a=ABC[i+1].toUpperCase();return h.choiceQ('字母順序中，「'+c+'」的下一個字母是哪一個？',a,[ABC[i+2],ABC[i-1],ABC[(i+5)%26],ABC[(i+3)%26]].filter(Boolean).map(x=>x.toUpperCase()),'A B C D … 照順序，'+c+' 後面是 '+a+'。',2);});
    T.push(()=>{const c=h.pick(L),i=ABC.indexOf(c.toLowerCase());if(i<=0)return null;const a=ABC[i-1].toUpperCase();return h.choiceQ('字母順序中，「'+c+'」的前一個字母是哪一個？',a,[ABC[i+1],ABC[i-2],ABC[(i+4)%26],ABC[(i+7)%26]].filter(Boolean).map(x=>x.toUpperCase()),'照字母順序，'+c+' 前面是 '+a+'。',2);});
    T.push(()=>{const cs=h.sample(L,4),a=cs.slice().sort()[0];return h.choiceQ('照字母順序排，哪一個字母最前面？\n'+cs.join('　'),a,cs.filter(x=>x!==a),'字母順序：'+cs.slice().sort().join(' → ')+'。',2);});
  }
  if(u.words){const W=u.words;
    T.push(()=>{const w=h.pick(W);return h.choiceQ('「'+w[0]+'」是什麼意思？',w[1],h.shuffle(W.filter(x=>x!==w).map(x=>x[1])),w[0]+' 的意思是「'+w[1]+'」。',1);});
    T.push(()=>{const w=h.pick(W);return h.choiceQ('「'+w[1]+'」的英文是哪一個？',w[0],h.shuffle(W.filter(x=>x!==w).map(x=>x[0])),'「'+w[1]+'」的英文是 '+w[0]+'。',1);});
    if(W.some(w=>w[2]))T.push(()=>{const w=h.pick(W.filter(x=>x[2]));return h.choiceQ('看圖選英文：'+w[2],w[0],h.shuffle(W.filter(x=>x!==w).map(x=>x[0])),w[2]+' 是 '+w[0]+'（'+w[1]+'）。',1);});
    const sw=W.filter(w=>single(w[0])&&w[0].length>=3);
    if(sw.length)T.push(()=>{const w=h.pick(sw),i=h.ri(0,w[0].length-1),c=w[0][i].toLowerCase(),vow='aeiou';
      const pool=(vow.includes(c)?vow:'bcdfghklmnprstw').split('').filter(x=>x!==c);
      return h.choiceQ('「'+w[1]+'」的英文缺了哪一個字母？\n'+w[0].slice(0,i)+'_'+w[0].slice(i+1),c,h.shuffle(pool),'完整的拼法是 '+w[0]+'。',2);});
    if(grade>=3&&sw.length)T.push(()=>{const w=h.pick(sw),bad=typos(h,w[0]);if(!bad)return null;
      return h.choiceQ('「'+w[1]+'」的英文怎麼拼？',w[0],bad,'正確拼法是 '+w[0]+'。',2);});
  }
  if(u.first){const F=u.first;
    T.push(()=>{const w=h.pick(F),c=w[0];return h.choiceQ('「'+w+'」的第一個字母是哪一個？',c,h.shuffle(ABC.split('').filter(x=>x!==c)),w+' 是 '+c+' 開頭。',1);});
    T.push(()=>{const w=h.pick(F),c=w[0];return h.choiceQ('哪一個單字是字母「'+c+'」開頭的？',w,h.shuffle(F.filter(x=>x[0]!==c)),w+' 的第一個字母是 '+c+'。',2);});
  }
  if(u.vowel){T.push(()=>{const [w,zh]=h.pick(u.vowel),i=w.search(/[aeiou]/),c=w[i];
    return h.choiceQ('「'+zh+'」的英文缺了哪一個母音？\n'+w.slice(0,i)+'_'+w.slice(i+1),c,h.shuffle('aeiou'.split('').filter(x=>x!==c)),'完整的拼法是 '+w+'。',2);});}
  if(u.sents){const S=u.sents;
    T.push(()=>{const s=h.pick(S);return h.choiceQ('選出正確的答案填入空格：\n'+s[0],s[1],s[2],'完整句子：'+full(s)+'（'+s[3]+'）',2);});
    if(S.length>=4)T.push(()=>{const s=h.pick(S);return h.choiceQ('「'+full(s)+'」是什麼意思？',s[3],h.shuffle(S.filter(x=>x!==s).map(x=>x[3])),'這句話的意思是「'+s[3]+'」。',2);});
  }
  if(u.past){const P=u.past,all=P.map(p=>p[1]);
    T.push(()=>{const [b,p]=h.pick(P);return h.choiceQ('「'+b+'」的過去式是哪一個？',p,[b+'ed',b+'s',b+'ing'].concat(h.shuffle(all)).filter(x=>x!==p),b+' 的過去式是 '+p+'。',2);});
    T.push(()=>{const [b,p]=h.pick(P);return h.choiceQ('「'+p+'」是哪一個動詞的過去式？',b,h.shuffle(P.map(x=>x[0]).filter(x=>x!==b)),p+' 是 '+b+' 的過去式。',2);});
  }
  if(u.comp){const C=u.comp;
    T.push(()=>{const [b,c]=h.pick(C);return h.choiceQ('「'+b+'」的比較級是哪一個？',c,['more '+b,c.replace(/er$/,'est'),c===b+'er'?b+b.slice(-1)+'er':b+'er',b+'s'],b+' 的比較級是 '+c+'。',2);});
    T.push(()=>{const [b,c]=h.pick(C);return h.choiceQ('「'+c+'」是哪一個形容詞的比較級？',b,h.shuffle(C.map(x=>x[0]).filter(x=>x!==b)),c+' 是 '+b+' 的比較級。',2);});
  }
  return h.pick(T)();
}

let failed=false;
for(let g=1;g<=6;g++)for(let s=1;s<=2;s++){
  const key='g'+g+'s'+s,units=DATA[key],h=tools(makeRng(hashStr('en-'+key)));
  const base=Math.floor(PER_FILE/units.length),extra=PER_FILE%units.length,seen=new Set(),questions=[];
  units.forEach((u,ui)=>{const want=base+(ui<extra?1:0);let got=0,tries=0,firstErr='';
    while(got<want&&tries<5000){tries++;let q;try{q=gen(u,h,g);}catch(e){firstErr=firstErr||e.message;continue;}
      if(!q||seen.has(q.question))continue;seen.add(q.question);got++;
      questions.push(Object.assign({id:'en-g'+g+'-s'+s+'-'+String(questions.length+1).padStart(3,'0'),subject:'en',grade:g,semester:s,unit:u.unit,curriculum:u.curriculum},q));}
    if(got<want){failed=true;console.error('✗ '+key+' '+u.unit+'：只產生 '+got+'/'+want+' 題 '+firstErr);}});
  const file='en-g'+g+'-s'+s+'.json';
  fs.writeFileSync(path.join(OUT,file),JSON.stringify({subject:'en',grade:g,semester:s,units:units.map(u=>({unit:u.unit,curriculum:u.curriculum})),questions},null,1));
  console.log(file+'：'+questions.length+' 題');
}
process.exit(failed?1:0);
