/* 大地圖：五大洲、國家、城市。進關時選科目、年級、學期。一次只打一隻。 */
(function(){
'use strict';
const $=id=>document.getElementById(id),esc=SXAsk.esc;
const q=new URLSearchParams(location.search);
let subject=SXBank.SUBJECTS[q.get('s')]?q.get('s'):'math';
let grade=1,sem=1;

const snd=$('snd'),paintSnd=()=>{snd.textContent=SXProgress.sound()?'🔊':'🔇';};paintSnd();
snd.onclick=()=>{SXProgress.sound(!SXProgress.sound());paintSnd();};
document.documentElement.style.setProperty('--accent',SXBank.SUBJECTS[subject].color);
function paintFace(){
  const el=document.getElementById('pName');
  if(el&&SXProgress.current())el.innerHTML='<span class="face">'+SXLook.face(SXProgress.current().equip)+'</span>'+esc(SXProgress.current().name);
}

let geo,stack=[],cur,run,page=0,note='',seq=0;
const decks={};

function story(){return SXProgress.storyGet();}
function hideFight(){$('arena').hidden=true;$('box').hidden=true;$('view').hidden=false;if(run){run.stop();run=null;}}

function shards(){
  const s=story();
  $('shards').innerHTML=geo.order.map(id=>{
    const c=SXStory.continent(geo,id);
    return '<i class="'+(s.shards.indexOf(id)>=0?'on':'')+'" title="'+esc(c.name)+'的聖物碎片"></i>';
  }).join('');
}

function go(next){stack.push(cur);cur=next;note='';render();}
function replace(next){cur=next;note='';render();}

function back(){
  if(run){seq++;hideFight();if(stack.length)cur=stack.pop();note='';render();return;}
  if(!stack.length){location.href='./';return;}
  cur=stack.pop();note='';render();
}
$('back').onclick=back;

function stopBtn(label,sub,state,mark){
  return '<button type="button" class="stop '+state+'"><span class="rail"><i></i><b></b></span><span class="card">'+(mark||'')+'<span class="stop-copy"><b>'+label+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span></span></button>';
}

const SCENES=['img/story-earth.jpg','img/story-places.jpg','img/story-glitch.jpg','img/story-hero.jpg'];
const SCENE_ALT=['從太空看見地球上的五大洲','各地真實的城市、高山、河流和動物','不同時代的船隻和街道疊在一起','勇者拿著羅盤，準備修正錯亂的時空'];
const CONT_IMG={asia:'img/story-asia.jpg',europe:'img/story-europe.jpg',africa:'img/story-africa.jpg',americas:'img/story-americas.jpg',oceania:'img/story-oceania.jpg'};
const WORLD_PIN={asia:[36,104],europe:[50,10],africa:[4,20],americas:[18,-90],oceania:[-25,134]};
let moving=false;
const said={};
function scene(src,alt){return '<img class="scene" src="'+src+'" alt="'+esc(alt)+'">';}
function mountTalk(el,script,opt){
  opt=opt||{};
  const lines=script.map(step=>Object.assign({},step,step.choices?{choices:step.choices.slice()}:null));
  let i=0;
  function paint(){
    const step=lines[i];
    if(!step){finish();return;}
    const last=i===lines.length-1&&!step.choices;
    const name=SXStory.CAST[step.who].name;
    el.innerHTML='<div class="talk"><div class="who">'+SXStory.bust(step.who,step.mood)+'</div><div class="balloon"><b class="'+step.who+'">'+esc(name)+'</b><p>'+esc(step.text)+'</p>'+
      (step.choices?step.choices.map((c,n)=>'<button type="button" class="say" data-n="'+n+'">'+esc(c.label)+'</button>').join('')
        :'<button type="button" class="btn goon">'+(last?(opt.doneLabel||'好'):'繼續')+'</button>')+
      (opt.pager?'<p class="pager">'+opt.pager+'</p>':'')+'</div></div>';
    if(step.choices){
      el.querySelectorAll('.say').forEach(btn=>btn.onclick=()=>{
        const c=step.choices[+btn.dataset.n];
        lines.splice(i+1,0,{who:c.who||step.who,mood:c.mood,text:c.reply});
        i++;paint();
      });
    }else el.querySelector('.goon').onclick=()=>{if(last)finish();else{i++;paint();}};
  }
  function finish(){
    const btn=el.querySelector('.goon');if(btn)btn.remove();
    if(opt.key)said[opt.key]=el.innerHTML;
    if(opt.onDone)opt.onDone();
  }
  if(opt.key&&said[opt.key]){el.innerHTML=said[opt.key];return;}
  paint();
}
function heroLL(s){return SXAtlas.ll(s.at)||SXAtlas.ll('taipei');}
function mean(list){
  const lls=list.map(c=>SXAtlas.ll(c.id)).filter(Boolean);
  return {lat:lls.reduce((a,p)=>a+p.lat,0)/lls.length,lon:lls.reduce((a,p)=>a+p.lon,0)/lls.length};
}
function travel(view,id,next){
  if(moving)return;
  const root=view.querySelector('.atlas');
  if(!root){next();return;}
  moving=true;
  root.scrollIntoView({block:'center',behavior:'smooth'});
  SXAtlas.walk(root,id,()=>{moving=false;next();});
}

function render(){
  SXAtlas.stop();
  moving=false;
  hideFight();
  shards();
  const s=story(),view=$('view');
  if(cur.view==='prologue')return prologue(view,!!cur.replay);
  if(cur.view==='ending')return ending(view);
  if(cur.view==='world')return world(view,s);
  if(cur.view==='continent')return continent(view,s);
  if(cur.view==='country')return country(view,s);
  if(cur.view==='city')return cityView(view,s);
  if(cur.view==='boss')return bossView(view,s);
  if(cur.view==='pick')return pick(view);
}

function prologue(view,replay){
  $('title').textContent='背景故事';
  const last=page>=SXStory.PROLOGUE.length-1;
  view.innerHTML=scene(SCENES[page],SCENE_ALT[page])+'<div id="talk"></div>';
  mountTalk($('talk'),SXStory.prologueScript(page),{
    pager:(page+1)+' / '+SXStory.PROLOGUE.length,
    doneLabel:last?(replay?'回到地圖':'出發修正時空'):'繼續',
    onDone:()=>{
      if(!last){page++;return render();}
      SXProgress.storyUpdate(st=>{st.prologue=true;});
      page=0;stack=[];replace({view:'world'});
    }
  });
}

function ending(view){
  $('title').textContent='時空穩定了';
  view.innerHTML=scene('img/story-ending.jpg','五片聖物碎片合起來，地球恢復平靜')+'<div id="talk"></div>';
  mountTalk($('talk'),SXStory.endingScript(),{doneLabel:'回到地圖',onDone:()=>{SXProgress.storyUpdate(st=>{st.endingSeen=true;});stack=[];replace({view:'world'});}});
}

function world(view,s){
  $('title').textContent='五大洲';
  const doneAll=s.shards.length>=geo.order.length;
  const hero=heroLL(s);
  const pins=geo.order.map(id=>{
    const c=SXStory.continent(geo,id),at=WORLD_PIN[id];
    const unlocked=SXStory.open(geo,id,s),has=s.shards.indexOf(id)>=0;
    return {id,name:c.name,lat:at[0],lon:at[1],pin:true,state:has?'done':unlocked?'':'locked'};
  });
  view.innerHTML='<div class="party" id="party">'+['juan','deng','shi'].map(id=>'<button type="button" data-who="'+id+'">'+SXStory.bust(id,'talk')+'<span>'+esc(SXStory.CAST[id].name)+'</span></button>').join('')+'</div>'+
    '<p class="lead" id="party-line">點上面的夥伴聽一句，或點地圖上的大洲。勇者會跑過去。</p>'+
    SXAtlas.html({world:true,pad:0,pacific:false,focus:'',label:'地球五大洲地圖',hero,points:pins})+
    (note?'<p class="note">'+esc(note)+'</p>':'')+
    (doneAll?'<button class="btn storybtn" id="end" type="button">時空已經穩定，再看結局</button>':'')+
    '<div class="route" id="route">'+geo.order.map(id=>{
      const c=SXStory.continent(geo,id),n=SXStory.citiesOf(geo,id).length;
      const fixed=SXStory.citiesOf(geo,id).filter(city=>SXStory.cleared(s,city.id)).length;
      const unlocked=SXStory.open(geo,id,s);
      const has=s.shards.indexOf(id)>=0;
      const sub=has?'已取回聖物碎片':(unlocked?('已修正 '+fixed+' / '+n):( '先取回上一個洲的碎片'));
      return stopBtn(esc(c.name),esc(sub),unlocked?'':'locked');
    }).join('')+'</div>'+
    '<button class="btn" id="again" type="button">再看背景故事</button>'+
    '<p class="note">'+esc(geo.antarctic.name)+'：'+esc(geo.antarctic.note)+'</p>';
  if(doneAll)$('end').onclick=()=>{page=0;go({view:'ending'});};
  const openCont=id=>{
    if(!SXStory.open(geo,id,s)){note='先把上一個大洲的城市全部修正，打倒洲魔王，取回聖物碎片。';return render();}
    travel(view,id,()=>go({view:'continent',id}));
  };
  view.querySelectorAll('#party button').forEach(btn=>btn.onclick=()=>{
    const line=SXStory.partyLine(btn.dataset.who);
    view.querySelectorAll('#party button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
    $('party-line').innerHTML='<b>'+esc(line.name)+'</b>　'+esc(line.text);
  });
  SXAtlas.bind(view.querySelector('.atlas'),openCont);
  [...view.querySelectorAll('.stop')].forEach((btn,i)=>btn.onclick=()=>openCont(geo.order[i]));
  $('again').onclick=()=>{page=0;go({view:'prologue',replay:true});};
}

function continent(view,s){
  const c=SXStory.continent(geo,cur.id);
  $('title').textContent=c.name;
  const all=SXStory.ready(geo,cur.id,s);
  const has=s.shards.indexOf(cur.id)>=0;
  const bossCity=SXStory.city(geo,c.bossCity);
  const sections=cur.id==='americas'
    ?[{title:'北美洲',list:SXStory.citiesOf(geo,cur.id).filter(x=>x.region==='north')},{title:'南美洲',list:SXStory.citiesOf(geo,cur.id).filter(x=>x.region==='south')}]
    :[{title:'',list:SXStory.citiesOf(geo,cur.id)}];
  const groupsAll=sections.flatMap(sec=>SXStory.countries(sec.list));
  const here=heroLL(s);
  const onCont=SXStory.citiesOf(geo,cur.id).some(city=>city.id===s.at);
  const pins=groupsAll.map(g=>{
    const at=mean(g.cities);
    const fixed=g.cities.filter(city=>SXStory.cleared(s,city.id)).length;
    return {id:g.country,name:g.country,lat:at.lat,lon:at.lon,pin:true,state:fixed===g.cities.length?'done':''};
  });
  const lons=pins.map(p=>p.lon).concat([here.lon]);
  view.innerHTML=scene(CONT_IMG[cur.id],c.name+'的風景，天空有一道時空裂縫')+'<div id="talk"></div>'+
    SXAtlas.html({world:false,pad:6,dots:true,pacific:SXAtlas.pacificOf(lons),focus:cur.id,label:c.name+'地圖',hero:onCont?here:pins[0],points:pins})+
    sections.map(sec=>{
      const groups=SXStory.countries(sec.list);
      return (sec.title?'<h2>'+esc(sec.title)+'</h2>':'')+'<div class="route">'+groups.map(g=>{
        const fixed=g.cities.filter(city=>SXStory.cleared(s,city.id)).length;
        const lead=g.cities.find(city=>city.capital)||g.cities[0];
        return stopBtn(esc(g.country),esc('已修正 '+fixed+' / '+g.cities.length),'',SXGlyphs.mark(lead.hook));
      }).join('')+'</div>';
    }).join('')+
    '<button class="btn bossgate'+(all&&!has?' primary':'')+'" id="cboss" type="button"'+(all?'':' disabled')+'>'+
      (has?'已取回這一洲的聖物碎片':(all?'挑戰洲魔王・'+esc(c.bossName):'洲魔王還鎖著'))+
      '<small>'+esc(bossCity.city)+'・'+esc(c.bossHook)+'</small></button>'+
    (note?'<p class="note">'+esc(note)+'</p>':'');
  const openCountry=name=>{
    if(moving)return;
    travel(view,name,()=>go({view:'country',continent:cur.id,country:name}));
  };
  mountTalk(view.querySelector('#talk'),SXStory.continentScript(c),{key:'cont:'+cur.id,doneLabel:'看地圖'});
  SXAtlas.bind(view.querySelector('.atlas'),openCountry);
  const buttons=[...view.querySelectorAll('.stop')];
  buttons.forEach((btn,i)=>btn.onclick=()=>openCountry(groupsAll[i].country));
  $('cboss').onclick=()=>{
    if(has){note='這一洲的碎片已經取回。';return render();}
    if(!all)return;
    travel(view,bossCity.country,()=>go({view:'boss',id:cur.id}));
  };
}

function country(view,s){
  const list=geo.cities.filter(c=>c.continent===cur.continent&&c.country===cur.country);
  $('title').textContent=cur.country;
  const here=heroLL(s);
  const pins=list.map(c=>{const at=SXAtlas.ll(c.id);const done=SXStory.cleared(s,c.id);
    return {id:c.id,name:c.city,lat:at.lat,lon:at.lon,pin:true,state:done?'done':'',mark:SXGlyphs.mark(c.hook)};});
  const stand=pins.find(p=>p.id===s.at)||pins[0];
  view.innerHTML='<p class="lead">點城市，勇者會沿著地圖跑到那裡。</p>'+
    SXAtlas.html({world:false,pad:list.length>1?4:7,pacific:SXAtlas.pacificOf(pins.map(p=>p.lon)),focus:cur.continent,label:cur.country+'地圖',hero:stand,points:pins})+
    '<div class="route">'+list.map(c=>{
    const done=SXStory.cleared(s,c.id),half=SXStory.minionDown(s,c.id)&&!done;
    const sub=(c.capital?'首都・':'')+c.terrain+(done?'・已修正':half?'・小兵已打倒':'');
    return stopBtn(esc(c.city),esc(sub),done?'done':'',SXGlyphs.mark(c.hook));
  }).join('')+'</div>';
  const openCity=id=>{
    if(moving)return;
    SXProgress.storyUpdate(st=>{st.at=id;});
    travel(view,id,()=>go({view:'city',id}));
  };
  SXAtlas.bind(view.querySelector('.atlas'),openCity);
  [...view.querySelectorAll('.stop')].forEach((btn,i)=>btn.onclick=()=>openCity(list[i].id));
}

function cityView(view,s){
  const c=SXStory.city(geo,cur.id);
  const cont=SXStory.continent(geo,c.continent);
  const foe=SXStory.names(c.hook,c.kind);
  const done=SXStory.cleared(s,c.id);
  const half=SXStory.minionDown(s,c.id);
  $('title').textContent=c.city;
  const at=SXAtlas.ll(c.id),spot=SXAtlas.shore(at.lat,at.lon);
  const hero=done?spot.boss:half?spot.minion:spot.gate;
  const pins=[
    {id:'minion',name:'小兵・'+foe.minion,lat:spot.minion.lat,lon:spot.minion.lon,pin:!done,state:half?'done':'',mark:SXMonsters.token(c.kind,c.hook,false)},
    {id:'boss',name:'魔王・'+foe.boss,lat:spot.boss.lat,lon:spot.boss.lon,pin:!done,state:half?'':'locked',mark:SXMonsters.token(c.kind,c.hook,true)}
  ];
  view.innerHTML='<div class="stagehead">'+SXGlyphs.mark(c.hook)+'<div><b>'+esc(done?'已修正的'+c.hook:foe.minion)+'</b><small>'+esc(c.city)+'・'+esc(c.hook)+'</small></div></div>'+
    '<p class="lead">'+(done?'這座城市的時空已經回到原來的位置。':'點小地圖上的對手，勇者會跑過去再挑戰。')+'</p>'+
    SXAtlas.html({world:false,pad:2.4,pacific:false,focus:c.continent,label:c.city+'小地圖',hero,points:pins.filter(p=>p.pin),road:[spot.gate,spot.minion,spot.boss],scene:SXGlyphs.sceneKey(c.hook)})+
    '<div id="talk"></div>'+
    '<div class="pills"><span class="pill">'+esc(c.country)+'</span><span class="pill">'+(c.capital?'首都':'城市')+'</span><span class="pill">'+esc(c.terrain)+'</span></div>'+
    (done?'':'<div class="smallmap">'+
      '<button class="node'+(half?' done':'')+'" id="minion" type="button"'+(half?' disabled':'')+'>'+SXMonsters.token(c.kind,c.hook,false)+'<span><b>小兵・'+esc(foe.minion)+'</b><small>'+(half?'已經打倒':'先挑戰這隻')+'</small></span></button>'+
      '<button class="node'+(done?' done':'')+'" id="boss" type="button"'+(half?'':' disabled')+'>'+SXMonsters.token(c.kind,c.hook,true)+'<span><b>魔王・'+esc(foe.boss)+'</b><small>'+(half?'小兵倒下了，可以挑戰':'小兵還在，還沒能挑戰')+'</small></span></button>'+
    '</div>')+
    (cont.bossCity===c.id?'<p class="note">這一洲的魔王也看著'+esc(c.city)+'。城市本身修正完之後，還要等整個'+esc(cont.name)+'都恢復，才能挑戰'+esc(cont.bossName)+'。</p>':'');
  const fightAt=(role)=>{
    if(moving)return;
    if(role==='boss'&&!half)return;
    travel(view,role,()=>go({view:'pick',city:c.id,role}));
  };
  mountTalk(view.querySelector('#talk'),SXStory.cityScript(c,done),{key:'city:'+c.id+':'+(done?'1':'0'),doneLabel:'記住了'});
  SXAtlas.bind(view.querySelector('.atlas'),fightAt);
  const min=$('minion'),bos=$('boss');
  if(min)min.onclick=()=>fightAt('minion');
  if(bos)bos.onclick=()=>fightAt('boss');
}

function bossView(view){
  const c=SXStory.continent(geo,cur.id);
  const where=SXStory.city(geo,c.bossCity);
  $('title').textContent=c.name+'魔王';
  const at=SXAtlas.ll(where.id),spot=SXAtlas.shore(at.lat,at.lon);
  view.innerHTML=scene(CONT_IMG[cur.id],c.name+'的風景')+
    '<div class="stagehead">'+SXGlyphs.mark(c.bossHook,true)+'<div><b>'+esc(c.bossName)+'</b><small>'+esc(where.city)+'・'+esc(c.bossHook)+'</small></div></div>'+
    SXAtlas.html({world:false,pad:2.6,pacific:false,focus:cur.id,label:where.city+'的洲魔王',hero:spot.gate,points:[{id:'continent',name:c.bossName,lat:spot.boss.lat,lon:spot.boss.lon,pin:true,mark:SXMonsters.token(c.bossKind,c.bossHook,true)}],road:[spot.gate,spot.boss],scene:SXGlyphs.sceneKey(c.bossHook)})+
    '<div id="talk"></div>'+
    '<button class="btn primary" id="fight" type="button">挑戰 '+esc(c.bossName)+'</button>';
  const start=()=>{if(moving)return;travel(view,'continent',()=>go({view:'pick',continent:cur.id,role:'continent'}));};
  mountTalk(view.querySelector('#talk'),SXStory.bossScript(c,where.city),{key:'boss:'+cur.id,doneLabel:'準備好了'});
  SXAtlas.bind(view.querySelector('.atlas'),start);
  $('fight').onclick=start;
}

function pick(view){
  const role=cur.role;
  const label=role==='continent'?SXStory.continent(geo,cur.continent).bossName:SXStory.names(SXStory.city(geo,cur.city).hook,SXStory.city(geo,cur.city).kind)[role==='boss'?'boss':'minion'];
  $('title').textContent='選擇題目';
  view.innerHTML='<section class="pick"><h2>挑戰 '+esc(label)+'</h2><p class="lead">這一戰要用數學還是英語？年級和學期決定題目。</p>'+
    '<h3>科目</h3><div class="seg g2" id="subs">'+
      ['math','en'].map(id=>'<button type="button" data-s="'+id+'">'+SXBank.SUBJECTS[id].icon+' '+SXBank.SUBJECTS[id].name+'</button>').join('')+'</div>'+
    '<h3>年級</h3><div class="seg g6" id="grades">'+[1,2,3,4,5,6].filter(g=>g>=SXProgress.grade()).map(g=>'<button type="button" data-g="'+g+'">'+g+'</button>').join('')+'</div>'+
    '<p class="note" id="jumpnote"></p>'+
    '<h3>學期</h3><div class="seg g2" id="sems">'+[1,2].map(t=>'<button type="button" data-t="'+t+'">'+SXBank.SEM[t]+'</button>').join('')+'</div>'+
    '<button class="btn primary" id="start" type="button" style="width:100%;margin-top:14px">開始修正</button></section>';
  function paint(){
    grade=SXProgress.clampGrade(grade);
    const jump=SXProgress.jump(grade);
    document.documentElement.style.setProperty('--accent',SXBank.SUBJECTS[subject].color);
    view.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===subject));
    view.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.g===grade));
    view.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===sem));
    $('jumpnote').textContent=jump.steps?('跳級挑戰：攻擊 +'+Math.round(jump.steps*8)+'% ，經驗和金幣 +'+Math.round(jump.steps*10)+'%'):('這是'+SXProgress.grade()+' 年級角色可以挑戰的題目。不能選更低的年級。');
  }
  view.onclick=e=>{const b=e.target.closest('[data-s],[data-g],[data-t]');if(!b)return;
    if(b.dataset.s)subject=b.dataset.s;if(b.dataset.g)grade=+b.dataset.g;if(b.dataset.t)sem=+b.dataset.t;paint();};
  paint();
  $('start').onclick=begin;
}

async function dealer(){
  const key=subject+'-g'+grade+'-s'+sem;
  if(!decks[key]){const bank=await SXBank.load(key);decks[key]=SXBank.dealer(bank);}
  return decks[key];
}

async function begin(){
  const token=++seq;
  if(run)run.stop();
  run={stop(){}};
  grade=SXProgress.clampGrade(grade);
  SXProgress.pickSet({s:subject,g:grade,t:sem});
  window.SXFightGrade=grade;
  $('view').hidden=true;$('box').hidden=false;
  $('box').innerHTML='<p class="loading">題庫載入中…</p>';
  let next;
  try{next=await dealer();}
  catch(e){
    if(token!==seq)return;
    run=null;
    $('box').innerHTML='<p class="loading">'+esc(e.message)+'</p><button class="btn" id="fail" type="button">返回</button>';
    $('fail').onclick=()=>{if(stack.length)cur=stack.pop();render();};
    return;
  }
  if(token!==seq)return;
  const entry=cur.role==='continent'?SXStory.continent(geo,cur.continent):SXStory.city(geo,cur.city);
  const monster=SXStory.monster(entry,cur.role,grade);
  const wave=cur.role==='continent'?'洲魔王':cur.role==='boss'?'城市魔王':'小兵';
  $('title').textContent=monster.name;
  run=SXFight.one({monster,next,wave});
  const r=await run.done;
  if(token!==seq||r.stopped)return;
  run=null;
  const jump=SXProgress.jump(grade);
  const xp=Math.round((r.win?(cur.role==='continent'?36:18):Math.round(r.right*2))*jump.reward);
  const gold=r.win?Math.round((cur.role==='continent'?24:cur.role==='boss'?14:8)*jump.reward):0;
  const lv=SXProgress.addXp(xp);if(gold)SXProgress.addGold(gold);
  if(r.win){
    SXProgress.storyUpdate(st=>{
      if(cur.role==='minion'){if(st.cities[cur.city]!=='done')st.cities[cur.city]='minion';}
      else if(cur.role==='boss')st.cities[cur.city]='done';
      else if(st.shards.indexOf(cur.continent)<0)st.shards.push(cur.continent);
    });
  }
  SXProgress.beep(r.win?'win':'lose');
  const after=SXProgress.storyGet();
  const finale=r.win&&cur.role==='continent'&&after.shards.length>=geo.order.length;
  $('arena').hidden=false;$('box').hidden=false;$('view').hidden=true;
  const cheer=SXStory.resultLine(r.win,cur.role);
  $('box').innerHTML='<div class="result"><div class="talk">'+SXStory.bust(cheer.who,cheer.mood)+'<div class="balloon"><b class="'+cheer.who+'">'+esc(cheer.name)+'</b><p>'+esc(cheer.text)+'</p></div></div><p class="big">'+(r.win?'✨':'💫')+'</p><h2>'+(r.win?(cur.role==='continent'?'取回了一片聖物碎片':'這一隻倒下了'):'這一次被打倒了')+'</h2>'+
    '<div class="stats"><div><b>'+r.right+'/'+r.asked+'</b><small>答對</small></div><div><b>'+Math.max(0,r.php)+'</b><small>剩餘血量</small></div><div><b>+'+xp+'</b><small>經驗值</small></div><div><b>+'+gold+'</b><small>金幣</small></div></div>'+
    (jump.steps?'<p>跳級挑戰：攻擊 +'+Math.round(jump.steps*8)+'% ，獎勵 +'+Math.round(jump.steps*10)+'%</p>':'')+
    (lv.up?'<p>升級了！現在是 <b>Lv '+lv.level+' '+esc(lv.title)+'</b></p>':'')+
    (r.win&&cur.role==='minion'?'<p>回到城市後，可以挑戰魔王。</p>':'')+
    (r.win&&cur.role==='boss'?'<p>這座城市的時空恢復了。</p>':'')+
    (r.win&&cur.role==='continent'&&!finale?'<p>下一個大洲打開了。</p>':'')+
    '<button class="btn primary" id="backmap" type="button">'+(finale?'看結局':'回到地圖')+'</button>'+
    (r.wrong.length?'<h3>答錯的題目</h3><ul class="review">'+r.wrong.map(q=>'<li>'+esc(q.question)+'<small>正確答案：'+esc(SXBank.answerText(q))+(q.explain?'　'+esc(q.explain):'')+'</small></li>').join('')+'</ul>':'')+
    '</div>';
  $('backmap').onclick=()=>{
    if(finale){stack=[];replace({view:'ending'});return;}
    if(stack.length)cur=stack.pop();
    note='';render();
  };
}

SXProgress.playReady().then(()=>{
  const last=SXProgress.pickGet();
  if(!q.get('s')&&SXBank.SUBJECTS[last.s])subject=last.s;
  grade=SXProgress.clampGrade(last.g);
  if(last.t===1||last.t===2)sem=last.t;
  document.documentElement.style.setProperty('--accent',SXBank.SUBJECTS[subject].color);
  paintFace();
  return SXStory.load();
}).then(g=>{
  geo=g;
  const s=story();
  cur={view:s.prologue?'world':'prologue'};
  render();
}).catch(e=>{if(e&&e.message==='尚未準備好')return;$('view').innerHTML='<p class="loading">'+esc(e.message)+'<br><a class="btn" href="./">回到星球</a></p>';});
})();
