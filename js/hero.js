/* 主角頁：預覽、改名、衣櫃和商店。 */
(function(){
'use strict';
const $=id=>document.getElementById(id),card=$('card');
let tab='closet',slot='hair',preview=null,note='';

function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function paint(){
  const h=SXProgress.current(),lv=SXProgress.info(h.xp),eq=Object.assign({},h.equip,preview||{});
  const hp=SXProgress.maxHp();
  SXProgress.renderBar($('xp'));
  card.innerHTML='<div class="preview">'+SXLook.svg(eq)+'</div>'+
    '<p class="lead">'+esc(h.name)+' · '+h.grade+' 年級 · 血量 '+hp+'</p>'+
    '<form class="rename" id="rename"><input id="newname" maxlength="8" value="'+esc(h.name)+'" aria-label="主角名字"><button class="btn" type="submit">改名字</button></form>'+
    '<div class="seg g2" id="tabs"><button type="button" data-tab="closet">衣櫃</button><button type="button" data-tab="shop">商店</button></div>'+
    '<div class="seg slots" id="slots">'+SXLook.SLOTS.map(s=>'<button type="button" data-slot="'+s.id+'">'+s.name+'</button>').join('')+'</div>'+
    (note?'<p class="note">'+esc(note)+'</p>':'')+
    '<div class="goods" id="goods">'+SXLook.ITEMS.filter(it=>it.slot===slot).map(it=>{
      const owned=h.owned.indexOf(it.id)>=0,on=h.equip[it.slot]===it.id,locked=lv.level<it.level;
      const sub=(it.price?it.price+' 金幣':'免費')+(it.level>1?' · 需要 Lv '+it.level:'')+(it.hp?' · 血量 +'+it.hp:'');
      let act='';
      if(tab==='shop'&&!owned)act='<button type="button" class="btn" data-buy="'+it.id+'">購買</button>';
      else if(owned&&!on)act='<button type="button" class="btn primary" data-equip="'+it.id+'"'+(locked?' disabled':'')+'>'+(locked?'等級不足':'裝備')+'</button>';
      else if(on)act='<span class="pill">使用中</span>';
      else act='<span class="pill">尚未擁有</span>';
      return '<article class="good'+(on?' on':'')+'"><button type="button" class="look" data-preview="'+it.id+'"><b>'+esc(it.name)+'</b><small>'+esc(sub)+'</small></button>'+act+'</article>';
    }).join('')+'</div>';
  card.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===tab));
  card.querySelectorAll('[data-slot]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.slot===slot));
}

card.addEventListener('click',e=>{
  const t=e.target.closest('[data-tab],[data-slot],[data-preview],[data-buy],[data-equip]');
  if(!t)return;
  note='';
  if(t.dataset.tab){tab=t.dataset.tab;preview=null;return paint();}
  if(t.dataset.slot){slot=t.dataset.slot;preview=null;return paint();}
  if(t.dataset.preview){const it=SXLook.item(t.dataset.preview);preview={};preview[it.slot]=it.id;return paint();}
  try{
    if(t.dataset.buy){SXProgress.buy(t.dataset.buy);note='買好了，可以到衣櫃裝備。';}
    if(t.dataset.equip){SXProgress.equip(t.dataset.equip);preview=null;note='換好了。地圖上的勇者也會變成這個樣子。';}
  }catch(err){note=err.message;}
  paint();
});
card.addEventListener('submit',e=>{
  if(e.target.id!=='rename')return;
  e.preventDefault();
  try{SXProgress.rename($('newname').value);note='名字改好了。';}
  catch(err){note=err.message;}
  paint();
});

SXProgress.playReady().then(()=>{
  const snd=$('snd'),paintSnd=()=>{snd.textContent=SXProgress.sound()?'🔊':'🔇';};paintSnd();
  snd.onclick=()=>{SXProgress.sound(!SXProgress.sound());paintSnd();};
  paint();
}).catch(e=>{if(e&&e.message==='尚未準備好')return;card.innerHTML='<p class="loading">'+esc(e.message)+'<br><a class="btn" href="./">回到星球</a></p>';});
})();
