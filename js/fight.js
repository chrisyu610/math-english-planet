/* 單場戰鬥：答對出招，答錯被攻擊，有連擊，沒有時間限制。一次只打一隻。 */
(function(){
'use strict';
const BASE=20,COMBO_FROM=3,COMBO_X=1.5,PLAYER_HP=100;
const $=id=>document.getElementById(id);
const wait=ms=>new Promise(r=>setTimeout(r,ms));

function bar(el,v,max){const p=Math.max(0,v)/max*100;el.firstChild.style.width=p+'%';el.classList.toggle('mid',p<=50&&p>25);el.classList.toggle('low',p<=25);}
function anim(el,cls,ms){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);setTimeout(()=>el.classList.remove(cls),ms);}
function pop(cls,text){const d=document.createElement('div');d.className='dmg '+cls;d.textContent=text;$('arena').appendChild(d);setTimeout(()=>d.remove(),1000);}
function aside(kind){
  const el=$('aside');
  if(!el||!window.SXStory||!SXStory.aside)return;
  const line=SXStory.aside(kind);
  el.hidden=false;
  el.innerHTML=SXStory.bust(line.who,line.mood)+'<p><b>'+line.name+'</b>'+line.text+'</p>';
}

function maxHp(){return window.SXProgress&&SXProgress.maxHp?SXProgress.maxHp():PLAYER_HP;}
function atkMul(){const g=window.SXFightGrade||0;return window.SXProgress&&SXProgress.jump?SXProgress.jump(g).atk:1;}

function one(opt){
  const m=opt.monster;
  const cap=maxHp();
  let mhp=m.hp,php=opt.php!=null?opt.php:cap,combo=opt.combo||0,asked=0,right=0,wrong=[];
  let stopped=false,settled=false,handle=null,resolveFn;
  const done=new Promise(resolve=>{resolveFn=resolve;});
  function finish(result){if(settled)return;settled=true;resolveFn(result);}
  function snap(){return {stopped,win:false,php,combo,asked,right,wrong};}
  function paint(){bar($('mBar'),mhp,m.hp);$('mHp').textContent=Math.max(0,mhp)+'/'+m.hp;bar($('pBar'),php,cap);$('pHp').textContent=Math.max(0,php)+'/'+cap;}

  $('arena').hidden=false;
  const el=$('mon');
  el.className='monster'+(m.boss?' boss':'');
  el.innerHTML=SXMonsters.svg(m);
  anim(el,'enter',600);
  $('mName').textContent=(m.boss?'👑 ':'')+m.name;
  $('wave').textContent=opt.wave||'';
  $('fx').innerHTML='';
  paint();
  aside('ready');

  function turn(){
    if(stopped)return;
    const q=opt.next();asked++;
    handle=SXAsk.ask($('box'),q,{meta:(combo>=2?'🔥 連對 '+combo+'　':'')+'第 '+asked+' 題',done:r=>{handle=null;resolveTurn(r);}});
  }

  async function resolveTurn(r){
    if(stopped)return;
    if(r.ok){right++;combo++;aside('hit');
      const dmg=Math.round(BASE*atkMul()*(combo>=COMBO_FROM?COMBO_X:1));
      const [icon,name]=SXMonsters.SKILLS[Math.random()*SXMonsters.SKILLS.length|0];
      $('fx').innerHTML='<span class="skill">'+icon+'</span><span class="skname">'+name+(combo>=COMBO_FROM?'　連擊！':'')+'</span>';
      SXProgress.beep('hit');await wait(450);if(stopped)return;
      mhp-=dmg;anim(el,'hit',450);pop('to-m','-'+dmg);paint();await wait(700);if(stopped)return;
      $('fx').innerHTML='';
      if(mhp<=0){el.classList.add('die');SXProgress.beep('ok');await wait(750);if(stopped)return;
        return finish({stopped:false,win:true,php,combo,asked,right,wrong});}
      return turn();}
    combo=0;wrong.push(r.q);aside('hurt');
    anim(el,'atk',500);await wait(250);if(stopped)return;
    php-=m.atk;SXProgress.beep('hurt');
    anim($('arena'),'shake',400);anim(document.body,'flash',400);pop('to-p','-'+m.atk);paint();
    if(stopped)return;
    SXAsk.reveal($('box'),r,php<=0?'看結果':'繼續戰鬥',()=>{
      if(stopped)return;
      if(php<=0)finish({stopped:false,win:false,php,combo,asked,right,wrong});
      else turn();
    });
  }

  turn();
  return {done,stop(){stopped=true;if(handle)handle.stop();finish(snap());}};
}

window.SXFight={one,maxHp,PLAYER_HP,BASE,COMBO_FROM,COMBO_X};
})();
