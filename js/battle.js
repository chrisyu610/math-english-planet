/* 單人怪物對戰：連續打 3 隻，最後一隻是頭目。單場規則在 fight.js。 */
(function(){
'use strict';
const $=id=>document.getElementById(id),box=$('box'),esc=SXAsk.esc;
let P,next,run,seq=0;

function paintFace(){
  const name=$('pName');
  if(name)name.innerHTML='<span class="face">'+SXLook.face(SXProgress.current().equip)+'</span>'+esc(SXProgress.current().name);
}

function intro(){
  box.innerHTML='<h2 style="margin:0 0 8px">⚔️ 怪物對戰</h2><p style="margin:0 0 6px">答對題目就能出招攻擊怪物；答錯的話，怪物會攻擊你。沒有時間限制。</p>'+
    '<ul style="margin:0 0 14px;padding-left:1.2em;color:var(--mute);font-size:.92rem"><li>一關有 3 隻怪物，最後一隻是頭目</li><li>連續答對 '+SXFight.COMBO_FROM+' 題以上，傷害變成 '+SXFight.COMBO_X+' 倍</li></ul>'+
    '<button class="btn primary" style="width:100%" id="go" type="button">開始戰鬥</button>';
  $('go').onclick=start;}

async function start(){
  const token=++seq;
  if(run)run.stop();
  const mons=SXMonsters.stage(P.g);
  let php=SXFight.maxHp(),combo=0,asked=0,right=0,wrong=[];
  $('arena').hidden=false;
  for(let i=0;i<mons.length;i++){
    run=SXFight.one({monster:mons[i],next,php,combo,wave:(i+1)+' / '+mons.length});
    const r=await run.done;
    if(token!==seq||r.stopped)return;
    asked+=r.asked;right+=r.right;wrong=wrong.concat(r.wrong);php=r.php;combo=r.combo;
    if(!r.win)return end(false,{asked,right,wrong,php});
    if(i+1<mons.length){box.innerHTML='<p class="loading">打倒了 '+esc(mons[i].name)+'！下一隻怪物出現了…</p>';await new Promise(res=>setTimeout(res,900));if(token!==seq)return;}
  }
  if(token!==seq)return;
  end(true,{asked,right,wrong,php});
}

function end(win,s){
  const acc=s.asked?s.right/s.asked:0,jump=SXProgress.jump(P.g);
  const xp=Math.round((win?Math.round(20+s.php/5+acc*20+10):Math.round(s.right*2))*jump.reward);
  const gold=win?Math.round((15+Math.floor(Math.max(0,s.php)/20))*jump.reward):0;
  const lv=SXProgress.addXp(xp);if(gold)SXProgress.addGold(gold);
  const rec=SXProgress.record('battle:'+P.key,{score:win?s.php:0,win});
  SXProgress.beep(win?'win':'lose');
  box.innerHTML='<div class="result"><p class="big">'+(win?'🏆':'💫')+'</p><h2>'+(win?'過關！打倒了所有怪物':'被打倒了…再挑戰一次！')+'</h2>'+
    '<div class="stats"><div><b>'+s.right+'/'+s.asked+'</b><small>答對</small></div><div><b>'+Math.max(0,s.php)+'</b><small>剩餘血量</small></div><div><b>+'+xp+'</b><small>經驗值</small></div><div><b>+'+gold+'</b><small>金幣</small></div></div>'+
    (jump.steps?'<p>跳級挑戰：攻擊 +'+Math.round(jump.steps*8)+'% ，獎勵 +'+Math.round(jump.steps*10)+'%</p>':'')+
    (lv.up?'<p>升級了！現在是 <b>Lv '+lv.level+' '+esc(lv.title)+'</b></p>':'')+
    '<p style="color:var(--mute);font-size:.9rem">這個學期已過關 '+rec.wins+' 次</p>'+
    '<div class="row"><button class="btn primary" id="again" type="button">再戰一次</button><a class="btn" href="quiz.html'+location.search+'">去練習</a></div>'+
    (s.wrong.length?'<h3>答錯的題目</h3><ul class="review">'+s.wrong.map(q=>'<li>'+esc(q.question)+'<small>正確答案：'+esc(SXBank.answerText(q))+(q.explain?'　'+esc(q.explain):'')+'</small></li>').join('')+'</ul>':'')+'</div>';
  $('again').onclick=start;}

SXProgress.playReady().then(()=>{
  P=SXBank.params();
  window.SXFightGrade=P.g;
  document.documentElement.style.setProperty('--accent',SXBank.SUBJECTS[P.s].color);
  $('title').textContent=P.label;document.title=P.label+'｜怪物對戰';
  paintFace();
  const snd=$('snd'),paintSnd=()=>{snd.textContent=SXProgress.sound()?'🔊':'🔇';};paintSnd();
  snd.onclick=()=>{SXProgress.sound(!SXProgress.sound());paintSnd();};
  return SXBank.load(P.key);
}).then(b=>{next=SXBank.dealer(b);intro();})
  .catch(e=>{if(e&&e.message==='尚未準備好')return;box.innerHTML='<p class="loading">'+esc(e.message)+'<br><a class="btn" href="./">回到星球</a></p>';});
})();
