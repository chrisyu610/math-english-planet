/* 單人怪物對戰：答對出招扣怪物血，答錯或超時被怪物攻擊。打倒 3 隻（最後一隻是頭目）就過關。 */
(function(){
'use strict';
const LIMIT=20,BASE=20,FAST_MS=10000,FAST_BONUS=5,COMBO_FROM=3,COMBO_X=1.5,PLAYER_HP=100;
const P=SXBank.params(),$=id=>document.getElementById(id),box=$('box'),esc=SXAsk.esc;
document.documentElement.style.setProperty('--accent',SXBank.SUBJECTS[P.s].color);
$('title').textContent=P.label;document.title=P.label+'｜怪物對戰';
const snd=$('snd'),paintSnd=()=>{snd.textContent=SXProgress.sound()?'🔊':'🔇';};paintSnd();
snd.onclick=()=>{SXProgress.sound(!SXProgress.sound());paintSnd();};
const wait=ms=>new Promise(r=>setTimeout(r,ms));

let next,mons,mi,m,mhp,php,combo,asked,right,wrong;
function bar(el,v,max){const p=Math.max(0,v)/max*100;el.firstChild.style.width=p+'%';el.classList.toggle('mid',p<=50&&p>25);el.classList.toggle('low',p<=25);}
function paint(){bar($('mBar'),mhp,m.hp);$('mHp').textContent=Math.max(0,mhp)+'/'+m.hp;bar($('pBar'),php,PLAYER_HP);$('pHp').textContent=Math.max(0,php)+'/'+PLAYER_HP;}
function anim(el,cls,ms){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);setTimeout(()=>el.classList.remove(cls),ms);}
function pop(cls,text){const d=document.createElement('div');d.className='dmg '+cls;d.textContent=text;$('arena').appendChild(d);setTimeout(()=>d.remove(),1000);}

function intro(){
  box.innerHTML='<h2 style="margin:0 0 8px">⚔️ 怪物對戰</h2><p style="margin:0 0 6px">答對題目就能出招攻擊怪物；答錯或超過 '+LIMIT+' 秒沒作答，怪物會攻擊你。</p>'+
    '<ul style="margin:0 0 14px;padding-left:1.2em;color:var(--mute);font-size:.92rem"><li>一關有 3 隻怪物，最後一隻是頭目</li><li>連續答對 '+COMBO_FROM+' 題以上，傷害變成 '+COMBO_X+' 倍</li><li>10 秒內答對，傷害再加 '+FAST_BONUS+'</li></ul>'+
    '<button class="btn primary" style="width:100%" id="go" type="button">開始戰鬥</button>';
  $('go').onclick=start;}
function start(){mons=SXMonsters.stage(P.g);mi=-1;php=PLAYER_HP;combo=0;asked=0;right=0;wrong=[];$('arena').hidden=false;spawn();}
function spawn(){mi++;m=mons[mi];mhp=m.hp;const el=$('mon');el.className='monster'+(m.boss?' boss':'');el.innerHTML=SXMonsters.svg(m);anim(el,'enter',600);
  $('mName').textContent=(m.boss?'👑 ':'')+m.name;$('wave').textContent=(mi+1)+' / '+mons.length;paint();turn();}
function turn(){const q=next();asked++;
  SXAsk.ask(box,q,{limit:LIMIT,meta:(combo>=2?'🔥 連對 '+combo+'　':'')+'第 '+asked+' 題',done:r=>resolve(r)});}

async function resolve(r){
  const el=$('mon');
  if(r.ok){right++;combo++;
    let dmg=BASE*(combo>=COMBO_FROM?COMBO_X:1)+(r.ms<=FAST_MS?FAST_BONUS:0);dmg=Math.round(dmg);
    const [icon,name]=SXMonsters.SKILLS[Math.random()*SXMonsters.SKILLS.length|0];
    $('fx').innerHTML='<span class="skill">'+icon+'</span><span class="skname">'+name+(combo>=COMBO_FROM?'　連擊！':'')+'</span>';
    SXProgress.beep('hit');await wait(450);
    mhp-=dmg;anim(el,'hit',450);pop('to-m','-'+dmg);paint();await wait(700);$('fx').innerHTML='';
    if(mhp<=0){el.classList.add('die');SXProgress.beep('ok');await wait(750);
      if(mi+1>=mons.length)return end(true);
      box.innerHTML='<p class="loading">打倒了 '+esc(m.name)+'！下一隻怪物出現了…</p>';await wait(900);return spawn();}
    return turn();}
  combo=0;wrong.push(r.q);
  anim(el,'atk',500);await wait(250);php-=m.atk;SXProgress.beep('hurt');
  anim($('arena'),'shake',400);anim(document.body,'flash',400);pop('to-p','-'+m.atk);paint();
  SXAsk.reveal(box,r,php<=0?'看結果':'繼續戰鬥',()=>php<=0?end(false):turn());}

function end(win){
  const acc=asked?right/asked:0,xp=win?Math.round(20+php/5+acc*20+(m.boss?10:0)):Math.round(right*2);
  const lv=SXProgress.addXp(xp),rec=SXProgress.record('battle:'+P.key,{score:win?php:0,win});
  SXProgress.beep(win?'win':'lose');
  box.innerHTML='<div class="result"><p class="big">'+(win?'🏆':'💫')+'</p><h2>'+(win?'過關！打倒了所有怪物':'被打倒了…再挑戰一次！')+'</h2>'+
    '<div class="stats"><div><b>'+right+'/'+asked+'</b><small>答對</small></div><div><b>'+Math.max(0,php)+'</b><small>剩餘血量</small></div><div><b>+'+xp+'</b><small>經驗值</small></div></div>'+
    (lv.up?'<p>升級了！現在是 <b>Lv '+lv.level+' '+esc(lv.title)+'</b></p>':'')+
    '<p style="color:var(--mute);font-size:.9rem">這個學期已過關 '+rec.wins+' 次</p>'+
    '<div class="row"><button class="btn primary" id="again" type="button">再戰一次</button><a class="btn" href="quiz.html'+location.search+'">去練習</a></div>'+
    (wrong.length?'<h3>答錯的題目</h3><ul class="review">'+wrong.map(q=>'<li>'+esc(q.question)+'<small>正確答案：'+esc(SXBank.answerText(q))+(q.explain?'　'+esc(q.explain):'')+'</small></li>').join('')+'</ul>':'')+'</div>';
  $('again').onclick=start;}

SXBank.load(P.key).then(b=>{next=SXBank.dealer(b);intro();})
  .catch(e=>{box.innerHTML='<p class="loading">'+esc(e.message)+'<br><a class="btn" href="./">回到星球</a></p>';});
})();
