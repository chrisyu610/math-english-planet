/* 產生數學題庫：data/math-g{1-6}-s{1,2}.json，每檔 200 題，題數平均分給各單元。
   用固定的亂數種子，每次執行結果都一樣。用法：node tools/gen-math.js */
'use strict';
const fs=require('fs'),path=require('path');
const {makeRng,hashStr,tools}=require('./lib');
const UNITS=Object.assign({},require('./math-g12'),require('./math-g34'),require('./math-g56'));
const PER_FILE=200,OUT=path.join(__dirname,'..','data');
fs.mkdirSync(OUT,{recursive:true});

let failed=false;
for(let g=1;g<=6;g++)for(let s=1;s<=2;s++){
  const key='g'+g+'s'+s,units=UNITS[key],h=tools(makeRng(hashStr('math-'+key)));
  const base=Math.floor(PER_FILE/units.length),extra=PER_FILE%units.length,seen=new Set(),questions=[];
  units.forEach((u,ui)=>{
    const want=base+(ui<extra?1:0);let got=0,tries=0,errs=0,firstErr='';
    while(got<want&&tries<20000){tries++;let q;
      try{q=u.gen(h);}catch(e){errs++;firstErr=firstErr||e.message;continue;}
      if(!q||seen.has(q.question))continue;
      seen.add(q.question);got++;
      questions.push(Object.assign({id:'math-g'+g+'-s'+s+'-'+String(questions.length+1).padStart(3,'0'),subject:'math',grade:g,semester:s,unit:u.unit,curriculum:u.curriculum},q));}
    if(got<want){failed=true;console.error('✗ '+key+' '+u.unit+'：只產生 '+got+'/'+want+' 題'+(firstErr?'（'+firstErr+'）':''));}
    else if(errs>tries*.3&&!/distractors/.test(firstErr))console.warn('! '+key+' '+u.unit+' 錯誤偏多：'+firstErr);
  });
  const file='math-g'+g+'-s'+s+'.json';
  fs.writeFileSync(path.join(OUT,file),JSON.stringify({subject:'math',grade:g,semester:s,units:units.map(u=>({unit:u.unit,curriculum:u.curriculum})),questions},null,1));
  console.log(file+'：'+questions.length+' 題，'+units.length+' 個單元');
}
process.exit(failed?1:0);
