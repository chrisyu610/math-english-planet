/* 出一題：畫出題目、選項或數字輸入框、倒數計時，作答後回呼 done({ok, ms, timeout, q})。 */
(function(){
'use strict';
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEYS='ABCD';

function ask(box,q,opt){
  const limit=(opt&&opt.limit)||20,done=opt.done,start=performance.now();let over=false,tid=0;
  box.innerHTML='<div class="qmeta"><span>'+esc(opt.meta||'')+'</span><span class="left">'+limit+' 秒</span></div>'+
    '<div class="timer"><i></i></div><p class="qtext">'+esc(q.question).replace(/\n/g,'<br>')+'</p>'+
    (q.type==='single'
      ?'<div class="choices">'+q.choices.map((c,i)=>'<button type="button" class="choice" data-i="'+i+'"><span class="k">'+KEYS[i]+'</span><span>'+esc(c)+'</span></button>').join('')+'</div>'
      :'<form class="numform"><input inputmode="'+(q.input==='text'?'text':'decimal')+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="輸入答案" placeholder="'+(q.input==='text'?'輸入答案':'輸入數字')+'"><button class="btn primary" type="submit">送出</button></form>')+
    '<div class="after"></div>';
  const bar=box.querySelector('.timer'),left=box.querySelector('.left');
  function tick(){const s=(performance.now()-start)/1000,r=Math.max(0,limit-s);
    bar.firstChild.style.transform='scaleX('+(r/limit)+')';left.textContent=Math.ceil(r)+' 秒';bar.classList.toggle('low',r<=5);
    if(r<=0)finish(null);else tid=setTimeout(tick,200);}
  function finish(val){if(over)return;over=true;clearTimeout(tid);
    const timeout=val===null,ok=!timeout&&SXBank.check(q,val),ms=performance.now()-start;
    if(q.type==='single'){box.querySelectorAll('.choice').forEach(b=>{b.disabled=true;const i=+b.dataset.i;
      if(i===q.answer)b.classList.add('ok');else if(String(i)===String(val))b.classList.add('bad');});}
    else{const inp=box.querySelector('input');inp.disabled=true;inp.classList.add(ok?'ok':'bad');box.querySelector('.numform button').disabled=true;}
    done({ok,ms,timeout,q});}
  box.querySelectorAll('.choice').forEach(b=>b.onclick=()=>finish(b.dataset.i));
  const f=box.querySelector('.numform');
  if(f){f.onsubmit=e=>{e.preventDefault();const v=f.querySelector('input').value;if(v.trim())finish(v);};setTimeout(()=>f.querySelector('input').focus(),50);}
  tick();
  return {stop(){over=true;clearTimeout(tid);}};
}

/* 作答後顯示對錯、正確答案和解析，以及「下一題」按鈕 */
function reveal(box,r,label,next){
  const a=box.querySelector('.after');
  a.innerHTML='<div class="explain">'+(r.ok?'<b>答對了！</b>':(r.timeout?'<b>時間到！</b>':'<b>答錯了</b>')+'　正確答案：<b>'+esc(SXBank.answerText(r.q))+'</b>')+
    (r.q.explain?'<br>'+esc(r.q.explain):'')+'</div><button type="button" class="btn primary next">'+esc(label||'下一題')+'</button>';
  const b=a.querySelector('.next');b.onclick=next;b.focus({preventScroll:true});
  a.scrollIntoView({behavior:'smooth',block:'nearest'});
}

window.SXAsk={ask,reveal,esc};
})();
