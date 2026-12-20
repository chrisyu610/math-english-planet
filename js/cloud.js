/* 家庭存檔：只把家庭代碼留在這台裝置，角色進度讀寫 Firebase。 */
(function(){
'use strict';
const CODE_KEY='sx-family';
const SLOT_KEY='sx-slot';
const CFG={
  apiKey:'AIzaSyC3nBfRJYjH8jWAuv2ZgXb-SJONCXS6fb0',
  authDomain:'math-english-planet.firebaseapp.com',
  projectId:'math-english-planet',
  storageBucket:'math-english-planet.firebasestorage.app',
  messagingSenderId:'329746679947',
  appId:'1:329746679947:web:a288774e9494a130dfec8e'
};
let db=null,ready=null;

function normalize(code){return String(code||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');}
function familyCode(){try{return normalize(localStorage.getItem(CODE_KEY)||'');}catch(e){return '';}}
function setFamilyCode(code){const n=normalize(code);try{if(n)localStorage.setItem(CODE_KEY,n);else localStorage.removeItem(CODE_KEY);}catch(e){}return n;}
function slot(){try{const s=localStorage.getItem(SLOT_KEY);return s==='b'?'b':'a';}catch(e){return 'a';}}
function setSlot(id){try{localStorage.setItem(SLOT_KEY,id==='b'?'b':'a');}catch(e){}}

function loadScript(src){return new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error('雲端元件載入失敗'));document.head.appendChild(s);
});}
function connect(){
  if(ready)return ready;
  ready=loadScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js')
    .then(()=>loadScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js'))
    .then(()=>{
      if(!firebase.apps.length)firebase.initializeApp(CFG);
      db=firebase.firestore();
      db.settings({ignoreUndefinedProperties:true});
    });
  return ready;
}
function ref(code){return db.collection('families').doc(code);}

async function load(code){
  await connect();
  const id=normalize(code||familyCode());
  if(id.length<8)throw new Error('家庭代碼至少要 8 碼');
  const snap=await ref(id).get();
  return snap.exists?snap.data():null;
}
async function create(code,data){
  await connect();
  const id=normalize(code);
  if(id.length<8)throw new Error('家庭代碼至少要 8 碼');
  const doc=ref(id);
  await db.runTransaction(async t=>{
    const snap=await t.get(doc);
    if(snap.exists)throw new Error('這組家庭代碼已經有人使用，請改用加入');
    t.set(doc,data);
  });
  setFamilyCode(id);
  return data;
}
async function save(code,data,expectedRev){
  await connect();
  const id=normalize(code||familyCode());
  const doc=ref(id);
  await db.runTransaction(async t=>{
    const snap=await t.get(doc);
    if(!snap.exists)throw new Error('找不到這組家庭代碼的存檔');
    const rev=snap.data().rev|0;
    if(expectedRev!=null&&rev>expectedRev){
      const err=new Error('另一台裝置剛更新了進度，已重新載入');
      err.conflict=true;err.remote=snap.data();throw err;
    }
    t.set(doc,data);
  });
  return data;
}

window.SXCloud={normalize,familyCode,setFamilyCode,slot,setSlot,connect,load,create,save};
})();
