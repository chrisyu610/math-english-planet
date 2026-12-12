/* 出一題：畫出題目和四個選項，沒有時間限制，作答後回呼 done({ok, ms, timeout, q})。 */
(function(){
'use strict';
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEYS='ABCD';

function ask(box,q,opt){
  const done=opt.done,start=performance.now();let over=false;
  box.innerHTML='<div class="qmeta"><span>'+esc(opt.meta||'')+'</span></div>'+
    '<p class="qtext">'+esc(q.question).replace(/\n/g,'<br>')+'</p>'+
    '<div class="choices">'+q.choices.map((c,i)=>'<button type="button" class="choice" data-i="'+i+'"><span class="k">'+KEYS[i]+'</span><span>'+esc(c)+'</span></button>').join('')+'</div>'+
    '<div class="after"></div>';
  function finish(val){if(over)return;over=true;
    const ok=SXBank.check(q,val),ms=performance.now()-start;
    box.querySelectorAll('.choice').forEach(b=>{b.disabled=true;const i=+b.dataset.i;
      if(i===q.answer)b.classList.add('ok');else if(String(i)===String(val))b.classList.add('bad');});
    done({ok,ms,timeout:false,q});}
  box.querySelectorAll('.choice').forEach(b=>b.onclick=()=>finish(b.dataset.i));
  return {stop(){over=true;}};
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
