/* 答題練習：一回合 10 題，答對得分，越快、連對越多分數越高。 */
(function(){
'use strict';
const ROUND=10,LIMIT=20;
const P=SXBank.params(),box=document.getElementById('box'),esc=SXAsk.esc;
document.documentElement.style.setProperty('--accent',SXBank.SUBJECTS[P.s].color);
document.getElementById('title').textContent=P.label;
document.title=P.label+'｜答題練習';
SXProgress.renderBar(document.getElementById('xp'));
const snd=document.getElementById('snd');
const paintSnd=()=>{snd.textContent=SXProgress.sound()?'🔊':'🔇';};paintSnd();
snd.onclick=()=>{SXProgress.sound(!SXProgress.sound());paintSnd();};

let next,n,score,combo,maxCombo,right,wrong;
function start(){n=0;score=0;combo=0;maxCombo=0;right=0;wrong=[];one();}
function one(){
  if(n>=ROUND)return end();
  const q=next();n++;
  SXAsk.ask(box,q,{limit:LIMIT,meta:'第 '+n+' / '+ROUND+' 題'+(combo>=2?'　🔥 連對 '+combo:'')+'　'+score+' 分',done(r){
    if(r.ok){right++;combo++;maxCombo=Math.max(maxCombo,combo);
      score+=10+Math.max(0,Math.round((LIMIT*1000-r.ms)/1000/4))+Math.min(combo-1,5)*2;SXProgress.beep('ok');}
    else{combo=0;wrong.push(r.q);SXProgress.beep('bad');}
    SXAsk.reveal(box,r,n>=ROUND?'看結果':'下一題',one);}});
}
function end(){
  const xp=right*3+(right===ROUND?10:0),lv=SXProgress.addXp(xp);
  const rec=SXProgress.record('quiz:'+P.key,{score});
  SXProgress.renderBar(document.getElementById('xp'));
  SXProgress.beep(right>=ROUND*.6?'win':'lose');
  box.innerHTML='<div class="result"><p class="big">'+(right===ROUND?'🏆':right>=7?'🌟':right>=4?'👍':'💪')+'</p>'+
    '<h2>'+(right===ROUND?'全部答對！':right>=7?'表現很棒！':'繼續加油！')+'</h2>'+
    '<div class="stats"><div><b>'+right+'/'+ROUND+'</b><small>答對</small></div><div><b>'+score+'</b><small>分數</small></div><div><b>+'+xp+'</b><small>經驗值</small></div></div>'+
    (lv.up?'<p>升級了！現在是 <b>Lv '+lv.level+' '+esc(lv.title)+'</b></p>':'')+
    '<p style="color:var(--mute);font-size:.9rem">這個學期的最佳分數：'+rec.best+' 分</p>'+
    (maxCombo>=3?'<p class="combo">最高連對 '+maxCombo+' 題</p>':'')+
    '<div class="row"><button class="btn primary" id="again" type="button">再玩一次</button><a class="btn" href="battle.html'+location.search+'">去打怪物</a></div>'+
    (wrong.length?'<h3>答錯的題目</h3><ul class="review">'+wrong.map(q=>'<li>'+esc(q.question)+'<small>正確答案：'+esc(SXBank.answerText(q))+(q.explain?'　'+esc(q.explain):'')+'</small></li>').join('')+'</ul>':'')+
    '</div>';
  document.getElementById('again').onclick=start;
}
SXBank.load(P.key).then(b=>{next=SXBank.dealer(b);start();})
  .catch(e=>{box.innerHTML='<p class="loading">'+esc(e.message)+'<br><a class="btn" href="./">回到星球</a></p>';});
})();
