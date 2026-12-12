/* 數學三、四年級的單元與出題模板。 */
'use strict';
const {NAMES,ITEMS}=require('./lib');
const pad=n=>String(n).padStart(2,'0');

module.exports={
g3s1:[
  {unit:'10000 以內的數',curriculum:'N-3-1',gen(h){const t=h.ri(0,3);
    if(t===0){const a=h.ri(1,9),b=h.ri(0,9),c=h.ri(0,9),d=h.ri(0,9),n=a*1000+b*100+c*10+d;return h.calc(a+' 個千、'+b+' 個百、'+c+' 個十和 '+d+' 個一是多少？',n,'千位 '+a+'、百位 '+b+'、十位 '+c+'、個位 '+d+'，是 '+n+'。',1,[a*1000+c*100+b*10+d]);}
    if(t===1){const n=h.ri(1001,9999),p=h.pick([['千',1000],['百',100],['十',10]]),v=Math.floor(n/p[1])%10;return h.nmc(n+' 的'+p[0]+'位數字是多少？',v,n+' 的千位 '+Math.floor(n/1000)+'、百位 '+(Math.floor(n/100)%10)+'、十位 '+(Math.floor(n/10)%10)+'、個位 '+(n%10)+'。',1,[n%10,Math.floor(n/1000),Math.floor(n/100)%10,Math.floor(n/10)%10]);}
    if(t===2){const n=h.ri(1000,8999),d=h.pick([10,100,1000]),up=h.rng()<.5;return h.nmc('比 '+n+' '+(up?'多':'少')+' '+d+' 的數是多少？',up?n+d:n-d,n+(up?' + ':' - ')+d+' = '+(up?n+d:n-d)+'。',2,[],{step:d});}
    const ns=h.sample(Array.from({length:600},(_,i)=>1000+i*15+h.ri(0,14)),4),big=h.rng()<.5,ans=big?Math.max(...ns):Math.min(...ns);
    return h.choiceQ('下面哪一個數最'+(big?'大':'小')+'？',ans,ns.filter(x=>x!==ans),'從千位開始比，一位一位比下去。',2);}},
  {unit:'四位數加減',curriculum:'N-3-2',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(1000,7000),b=h.ri(500,9999-a);return h.calc(a+' + '+b+' = ?',a+b,'對齊位數，從個位加起，答案 '+(a+b)+'。',2,[a+b-10,a+b+100,a+b-1000]);}
    if(t===1){const a=h.ri(2000,9999),b=h.ri(500,a-100);return h.calc(a+' - '+b+' = ?',a-b,'對齊位數，從個位減起，不夠減就借位，答案 '+(a-b)+'。',2,[a-b+10,a-b+100]);}
    const nm=h.pick(NAMES),a=h.ri(1500,5000),b=h.ri(300,a-200),buy=h.pick(['腳踏車','書包','球鞋','電子辭典','望遠鏡']);
    return h.nmc(nm+'有 '+a+' 元，買了一個 '+b+' 元的'+buy+'，還剩幾元？',a-b,a+' - '+b+' = '+(a-b)+' 元。',2,[a+b]);}},
  {unit:'乘法',curriculum:'N-3-3',gen(h){const t=h.ri(0,2),k=h.ri(2,9);
    if(t===0){const a=h.ri(12,99);return h.calc(a+' × '+k+' = ?',a*k,'先算 '+(a%10)+' × '+k+'，再算 '+(a-a%10)+' × '+k+'，合起來 '+(a*k)+'。',2,[a*k-10,a*k+10,a+k]);}
    if(t===1){const a=h.ri(101,500);return h.calc(a+' × '+k+' = ?',a*k,'個位、十位、百位分別乘 '+k+'，記得進位，答案 '+(a*k)+'。',3,[a*k-10,a*k+100]);}
    const a=h.ri(12,85),[it,u]=h.pick(ITEMS);return h.nmc('一箱有 '+a+' '+u+it+'，'+k+' 箱一共有幾'+u+'？',a*k,a+' × '+k+' = '+(a*k)+'。',2,[a+k,a*k+10]);}},
  {unit:'除法',curriculum:'N-3-4',gen(h){const t=h.ri(0,2),k=h.ri(2,9),q=h.ri(2,9);
    if(t===0)return h.calc((k*q)+' ÷ '+k+' = ?',q,'想 '+k+' × ? = '+(k*q)+'，答案 '+q+'。',1,[k,q+1]);
    if(t===1){const r=h.ri(1,k-1),n=k*q+r;return h.choiceQ(n+' ÷ '+k+' = ?',q+' 餘 '+r,[(q+1)+' 餘 '+r,q+' 餘 '+(r+k),(q-1)+' 餘 '+(r+1),q+' 餘 '+(r===1?2:r-1)],k+' × '+q+' = '+(k*q)+'，'+n+' - '+(k*q)+' = '+r+'，所以是 '+q+' 餘 '+r+'。',2);}
    const [it,u]=h.pick(ITEMS),r=h.ri(1,k-1),n=k*q+r;return h.nmc('有 '+n+' '+u+it+'，每人分 '+k+' '+u+'，最多可以分給幾個人？',q,n+' ÷ '+k+' = '+q+' 餘 '+r+'，最多分給 '+q+' 人。',3,[q+1,r]);}},
  {unit:'公分與毫米',curriculum:'N-3-11',gen(h){const t=h.ri(0,3);
    if(t===0){const a=h.ri(2,30);return h.nmc(a+' 公分是幾毫米？',a*10,'1 公分 = 10 毫米，'+a+' 公分 = '+(a*10)+' 毫米。',1,[a*100]);}
    if(t===1){const a=h.ri(1,20),b=h.ri(1,9);return h.calc(a+' 公分 '+b+' 毫米是幾毫米？',a*10+b,a+' 公分 = '+(a*10)+' 毫米，加 '+b+' 毫米 = '+(a*10+b)+' 毫米。',2,[a+b,a*100+b]);}
    if(t===2){const n=h.ri(11,199),a=Math.floor(n/10),b=n%10;if(!b)return null;return h.choiceQ(n+' 毫米是幾公分幾毫米？',a+' 公分 '+b+' 毫米',[b+' 公分 '+a+' 毫米',(a+1)+' 公分 '+b+' 毫米',a+' 公分 '+(b+1)+' 毫米',Math.floor(n/100)+' 公分 '+(n%100)+' 毫米'],'10 毫米 = 1 公分，'+n+' 毫米 = '+a+' 公分 '+b+' 毫米。',2);}
    const a=h.ri(3,12),b=h.ri(1,9),c=h.ri(1,9),s=a*10+b+c;return h.choiceQ(a+' 公分 '+b+' 毫米再加 '+c+' 毫米是多長？',Math.floor(s/10)+' 公分 '+(s%10)+' 毫米',[a+' 公分 '+(b+c)+' 毫米',(a+c)+' 公分 '+b+' 毫米',Math.floor(s/10)+' 公分 '+((s+1)%10)+' 毫米',(Math.floor(s/10)+1)+' 公分 '+(s%10)+' 毫米'],(a*10+b)+' + '+c+' = '+s+' 毫米 = '+Math.floor(s/10)+' 公分 '+(s%10)+' 毫米。',3);}},
  {unit:'時間',curriculum:'N-3-17',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(2,10);return h.nmc(a+' 分鐘是幾秒？',a*60,'1 分 = 60 秒，'+a+' 分 = '+(a*60)+' 秒。',1,[a*100]);}
    if(t===1){const a=h.ri(1,5),b=h.ri(5,55);return h.calc(a+' 分 '+b+' 秒是幾秒？',a*60+b,a+' 分 = '+(a*60)+' 秒，加 '+b+' 秒 = '+(a*60+b)+' 秒。',2,[a*100+b,a+b]);}
    const h1=h.ri(7,10),m1=h.ri(0,11)*5,dur=h.ri(3,15)*5,end=h1*60+m1+dur;return h.nmc('上午 '+h1+' 點 '+pad(m1)+' 分到上午 '+Math.floor(end/60)+' 點 '+pad(end%60)+' 分，經過幾分鐘？',dur,'從 '+h1+':'+pad(m1)+' 到 '+Math.floor(end/60)+':'+pad(end%60)+'，經過 '+dur+' 分鐘。',3,[dur+40,dur-40>0?dur-40:dur+60]);}},
  {unit:'正方形與長方形',curriculum:'S-3-2',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(2,25);return h.nmc('正方形的邊長是 '+a+' 公分，四條邊加起來是幾公分？',a*4,'正方形四邊一樣長，'+a+' × 4 = '+(a*4)+' 公分。',2,[a*2,a+4]);}
    if(t===1){const a=h.ri(5,30),b=h.ri(2,a-1);return h.nmc('長方形長 '+a+' 公分、寬 '+b+' 公分，四條邊加起來是幾公分？',(a+b)*2,'(長 + 寬) × 2 = ('+a+' + '+b+') × 2 = '+((a+b)*2)+' 公分。',2,[a+b,a*b]);}
    const q=h.pick([['正方形有幾個直角？',4,'正方形四個角都是直角。'],['長方形有幾個直角？',4,'長方形四個角都是直角。'],['正方形有幾條邊一樣長？',4,'正方形四條邊都一樣長。'],['長方形有幾組對邊一樣長？',2,'長方形兩組對邊分別一樣長。'],['一塊直角三角板上有幾個直角？',1,'三角板只有一個直角。'],['一張長方形紙對摺再對摺後展開，摺痕把紙分成幾塊？',4,'對摺兩次，分成 4 塊。']]);
    return h.choiceQ(q[0],q[1],[0,1,2,3,4,5,6].filter(x=>x!==q[1]).slice(0,4),q[2],1);}},
  {unit:'分數',curriculum:'N-3-9',gen(h){const t=h.ri(0,2),d=h.ri(3,12);
    if(t===0){const n=h.ri(1,d-1),o=h.pick(['蛋糕','披薩','巧克力','西瓜','派']);return h.choiceQ('把一個'+o+'平分成 '+d+' 份，吃了 '+n+' 份，吃掉的是這個'+o+'的幾分之幾？',n+'/'+d,[d+'/'+n,(d-n)+'/'+d,'1/'+d,n+'/'+(d+1)].filter(x=>x!==n+'/'+d),'平分成 '+d+' 份，吃 '+n+' 份，是 '+d+' 分之 '+n+'。',2);}
    if(t===1){const ns=h.sample(Array.from({length:d-1},(_,i)=>i+1),Math.min(4,d-1));if(ns.length<4)return null;const big=h.rng()<.5,a=big?Math.max(...ns):Math.min(...ns);
      return h.choiceQ('下面哪一個分數最'+(big?'大':'小')+'？',a+'/'+d,ns.filter(x=>x!==a).map(x=>x+'/'+d),'分母一樣時，分子越'+(big?'大':'小')+'，分數越'+(big?'大':'小')+'。',2);}
    const n=h.ri(2,d-1);return h.nmc(n+'/'+d+' 是幾個 1/'+d+'？',n,n+'/'+d+' 是 '+n+' 個 1/'+d+'。',2,[d,d-n]);}}
],
g3s2:[
  {unit:'除法（二、三位數）',curriculum:'N-3-4',gen(h){const t=h.ri(0,2),k=h.ri(2,9);
    if(t===0){const q=h.ri(11,99);return h.calc((q*k)+' ÷ '+k+' = ?',q,'用直式從高位除起，答案 '+q+'。',2,[q+10,q-1]);}
    if(t===1){const q=h.ri(21,150),r=h.ri(1,k-1),n=q*k+r;return h.choiceQ(n+' ÷ '+k+' = ?',q+' 餘 '+r,[(q+1)+' 餘 '+r,q+' 餘 '+(r+k),(q-1)+' 餘 '+(r+1),(q+10)+' 餘 '+r],k+' × '+q+' = '+(k*q)+'，'+n+' - '+(k*q)+' = '+r+'。',3);}
    const q=h.ri(12,60),[it,u]=h.pick(ITEMS);return h.nmc((q*k)+' '+u+it+'平分給 '+k+' 個班，每班分到幾'+u+'？',q,(q*k)+' ÷ '+k+' = '+q+'。',2,[q+k]);}},
  {unit:'乘除兩步驟',curriculum:'N-3-5',gen(h){const t=h.ri(0,2),[it,u]=h.pick(ITEMS);
    if(t===0){const a=h.ri(3,9),b=h.ri(2,9),k=h.pick([2,3,4,6]);if((a*b)%k)return null;return h.nmc('每盒有 '+a+' '+u+it+'，買了 '+b+' 盒，平分給 '+k+' 個人，每人分到幾'+u+'？',a*b/k,a+' × '+b+' = '+(a*b)+'，'+(a*b)+' ÷ '+k+' = '+(a*b/k)+'。',3,[a*b]);}
    if(t===1){const p=h.ri(12,45),n=h.ri(2,6),pay=Math.ceil(p*n/100)*100+100;return h.nmc('一枝筆 '+p+' 元，買 '+n+' 枝，付了 '+pay+' 元，可以找回幾元？',pay-p*n,p+' × '+n+' = '+(p*n)+'，'+pay+' - '+(p*n)+' = '+(pay-p*n)+' 元。',3,[p*n]);}
    const k=h.ri(2,9),q=h.ri(3,12),c=h.ri(2,5);return h.nmc((k*q)+' '+u+it+'平分成 '+k+' 堆，每堆再加 '+c+' '+u+'，每堆有幾'+u+'？',q+c,(k*q)+' ÷ '+k+' = '+q+'，'+q+' + '+c+' = '+(q+c)+'。',3,[q]);}},
  {unit:'公升與毫公升',curriculum:'N-3-13',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(1,9);return h.nmc(a+' 公升是幾毫公升？',a*1000,'1 公升 = 1000 毫公升。',1,[a*100,a*10]);}
    if(t===1){const a=h.ri(1,5),b=h.ri(1,9)*100+h.pick([0,50]);return h.calc(a+' 公升 '+b+' 毫公升是幾毫公升？',a*1000+b,a+' 公升 = '+(a*1000)+' 毫公升，加 '+b+' = '+(a*1000+b)+'。',2,[a*100+b]);}
    const a=h.ri(3,9)*100,b=h.ri(2,9)*100,k=h.ri(2,4),nm=h.pick(NAMES);return h.nmc(nm+'喝了 '+k+' 瓶 '+a+' 毫公升的水，和 1 杯 '+b+' 毫公升的果汁，一共喝了幾毫公升？',a*k+b,a+' × '+k+' + '+b+' = '+(a*k+b)+' 毫公升。',3,[a+b]);}},
  {unit:'公斤與公克',curriculum:'N-3-14',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(1,9);return h.nmc(a+' 公斤是幾公克？',a*1000,'1 公斤 = 1000 公克。',1,[a*100]);}
    if(t===1){const n=h.ri(1001,5999),a=Math.floor(n/1000),b=n%1000;if(!b)return null;return h.choiceQ(n+' 公克是幾公斤幾公克？',a+' 公斤 '+b+' 公克',[(a+1)+' 公斤 '+b+' 公克',a+' 公斤 '+(b+100)+' 公克',(a*10)+' 公斤 '+(n%100)+' 公克',b+' 公斤 '+a+' 公克'],'1000 公克 = 1 公斤，'+n+' 公克 = '+a+' 公斤 '+b+' 公克。',2);}
    const box=h.ri(200,800),k=h.ri(2,5),fruit=h.ri(150,400),tot=box+k*fruit;return h.nmc('空籃子重 '+box+' 公克，放入 '+k+' 顆每顆 '+fruit+' 公克的芒果，全部是幾公克？',tot,box+' + '+fruit+' × '+k+' = '+tot+' 公克。',3,[box+fruit]);}},
  {unit:'同分母分數加減',curriculum:'N-3-10',gen(h){const t=h.ri(0,2),d=h.ri(4,12);
    if(t===0){const a=h.ri(1,d-2),b=h.ri(1,d-1-a);return h.choiceQ(a+'/'+d+' + '+b+'/'+d+' = ?',(a+b)+'/'+d,[(a+b)+'/'+(d*2),(a+b+1)+'/'+d,Math.abs(a-b)+'/'+d,(a*b)+'/'+d].filter(x=>!x.startsWith('0/')),'分母一樣，分子相加：'+a+' + '+b+' = '+(a+b)+'。',2);}
    if(t===1){const a=h.ri(3,d-1),b=h.ri(1,a-1);return h.choiceQ(a+'/'+d+' - '+b+'/'+d+' = ?',(a-b)+'/'+d,[(a+b)+'/'+d,(a-b)+'/'+(d-1),(a-b+1)+'/'+d,(a-b)+'/'+(d+d)],'分母一樣，分子相減：'+a+' - '+b+' = '+(a-b)+'。',2);}
    const b=h.ri(1,d-1);return h.choiceQ('1 - '+b+'/'+d+' = ?',(d-b)+'/'+d,[(d-b+1)+'/'+d,b+'/'+d,(d-b)+'/'+(d+1),(d-b)+'/'+(d-1)],'1 = '+d+'/'+d+'，'+d+'/'+d+' - '+b+'/'+d+' = '+(d-b)+'/'+d+'。',3);}},
  {unit:'一位小數',curriculum:'N-3-11',gen(h){const t=h.ri(0,3);
    if(t===0){const n=h.ri(2,99),v=h.dec(n/10);return h.nmc(v+' 是幾個 0.1？',n,v+' 裡有 '+n+' 個 0.1。',2,[n*10,Math.floor(n/10)]);}
    if(t===1){const a=h.ri(1,9),b=h.ri(1,9);return h.calc(a+' 個 1 和 '+b+' 個 0.1 合起來是多少？',a+b/10,a+' + 0.'+b+' = '+h.dec(a+b/10)+'。',1,[b+a/10]);}
    if(t===2){const a=h.ri(11,80),b=h.ri(11,99-a);return h.calc(h.dec(a/10)+' + '+h.dec(b/10)+' = ?',(a+b)/10,'小數點對齊再相加，答案 '+h.dec((a+b)/10)+'。',2,[(a+b)/10+1]);}
    const a=h.ri(30,99),b=h.ri(11,a-5);return h.calc(h.dec(a/10)+' - '+h.dec(b/10)+' = ?',(a-b)/10,'小數點對齊再相減，答案 '+h.dec((a-b)/10)+'。',2,[(a-b)/10+1]);}},
  {unit:'圓',curriculum:'S-3-3',gen(h){const t=h.ri(0,2);
    if(t===0){const r=h.ri(2,25);return h.nmc('圓的半徑是 '+r+' 公分，直徑是幾公分？',r*2,'直徑 = 半徑 × 2 = '+(r*2)+' 公分。',1,[r/2|0||r+1,r*4]);}
    if(t===1){const r=h.ri(2,25);return h.nmc('圓的直徑是 '+(r*2)+' 公分，半徑是幾公分？',r,'半徑 = 直徑 ÷ 2 = '+r+' 公分。',1,[r*4]);}
    const r=h.ri(2,9),k=h.ri(2,5);return h.nmc(k+' 個半徑 '+r+' 公分的圓排成一排，緊緊相鄰，全長是幾公分？',r*2*k,'每個圓的直徑是 '+(r*2)+' 公分，'+(r*2)+' × '+k+' = '+(r*2*k)+' 公分。',3,[r*k]);}},
  {unit:'統計表',curriculum:'D-3-1',gen(h){const items=h.sample(['蘋果','香蕉','芒果','葡萄','西瓜','草莓'],4),cnt=h.sample(Array.from({length:14},(_,i)=>i+3),4),t=h.ri(0,2);
    const tbl='全班最喜歡的水果：'+items.map((x,i)=>x+' '+cnt[i]+' 人').join('、')+'。';
    if(t===0){const tot=cnt.reduce((a,b)=>a+b,0);return h.nmc(tbl+'全班一共有幾人？',tot,cnt.join(' + ')+' = '+tot+' 人。',2);}
    if(t===1){const i=cnt.indexOf(Math.min(...cnt));return h.choiceQ(tbl+'喜歡哪一種水果的人最少？',items[i],items.filter((_,k)=>k!==i),items[i]+'只有 '+cnt[i]+' 人。',1);}
    const [i,j]=cnt[0]>cnt[1]?[0,1]:[1,0];return h.nmc(tbl+'喜歡'+items[i]+'的比喜歡'+items[j]+'的多幾人？',cnt[i]-cnt[j],cnt[i]+' - '+cnt[j]+' = '+(cnt[i]-cnt[j])+' 人。',2);}}
],
g4s1:[
  {unit:'一億以內的數',curriculum:'N-4-1',gen(h){const t=h.ri(0,2);
    if(t===0){const n=h.ri(1000000,99999999),p=h.pick([['萬',1e4],['十萬',1e5],['百萬',1e6],['千',1e3]]),v=Math.floor(n/p[1])%10;return h.nmc(n+' 的'+p[0]+'位數字是多少？',v,'從個位往左數：個、十、百、千、萬、十萬、百萬、千萬。',2,[0,1,2,3,4,5,6,7,8,9].filter(x=>x!==v).slice(h.ri(0,5)));}
    if(t===1){const w=h.ri(10,9999),r=h.ri(1,9999),n=w*10000+r;return h.calc(w+' 萬 '+r+' 寫成數字是多少？',n,w+' 萬 = '+(w*10000)+'，加 '+r+' = '+n+'。',2,[w*1000+r,w*100000+r]);}
    const ns=h.sample(Array.from({length:500},()=>h.ri(1e6,9e7)),4),big=h.rng()<.5,ans=big?Math.max(...ns):Math.min(...ns);
    return h.choiceQ('下面哪一個數最'+(big?'大':'小')+'？',ans,ns.filter(x=>x!==ans),'先比位數，位數一樣再從最高位比起。',2);}},
  {unit:'多位數乘法',curriculum:'N-4-2',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(12,99),b=h.ri(12,99);return h.calc(a+' × '+b+' = ?',a*b,a+' × '+(b%10)+' = '+(a*(b%10))+'，'+a+' × '+(b-b%10)+' = '+(a*(b-b%10))+'，相加得 '+(a*b)+'。',2,[a*b+10,a*b-a,a*(b%10)+a*Math.floor(b/10)]);}
    if(t===1){const a=h.ri(101,999),b=h.ri(11,59);return h.calc(a+' × '+b+' = ?',a*b,'用直式分兩次乘再相加，答案 '+(a*b)+'。',3,[a*b+100,a*b-a]);}
    const a=h.ri(12,99)*10,b=h.ri(2,9)*10;return h.calc(a+' × '+b+' = ?',a*b,'先算 '+(a/10)+' × '+(b/10)+' = '+(a*b/100)+'，再補兩個 0。',2,[a*b/10,a*b*10]);}},
  {unit:'多位數除法',curriculum:'N-4-3',gen(h){const t=h.ri(0,2);
    if(t===0){const d=h.ri(11,39),q=h.ri(11,99);return h.calc((d*q)+' ÷ '+d+' = ?',q,d+' × '+q+' = '+(d*q)+'，所以答案是 '+q+'。',3,[q+1,q-1,q+10]);}
    if(t===1){const d=h.ri(12,40),q=h.ri(5,40),r=h.ri(1,d-1),n=d*q+r;return h.choiceQ(n+' ÷ '+d+' = ?',q+' 餘 '+r,[(q+1)+' 餘 '+r,q+' 餘 '+(r+d),(q-1)+' 餘 '+(r+1),q+' 餘 '+(r===1?2:r-1)],d+' × '+q+' = '+(d*q)+'，'+n+' - '+(d*q)+' = '+r+'。',3);}
    const d=h.ri(12,36),q=h.ri(8,60),[it,u]=h.pick(ITEMS);return h.nmc((d*q)+' '+u+it+'，每 '+d+' '+u+'裝一箱，可以裝幾箱？',q,(d*q)+' ÷ '+d+' = '+q+' 箱。',3,[q+1,d]);}},
  {unit:'角度',curriculum:'S-4-1',gen(h){const t=h.ri(0,3);
    if(t===0){const q=h.pick([['直角是幾度？',90],['平角是幾度？',180],['一個周角（轉一圈）是幾度？',360],['兩個直角合起來是幾度？',180],['三個直角合起來是幾度？',270]]);return h.choiceQ(q[0],q[1],[45,90,180,270,360,100].filter(x=>x!==q[1]).slice(h.ri(0,2)),'直角 90 度、平角 180 度、周角 360 度。',1);}
    if(t===1){const a=h.ri(5,85);return h.nmc('一個 '+a+' 度的角和另一個角合起來是直角，另一個角是幾度？',90-a,'90 - '+a+' = '+(90-a)+' 度。',2,[180-a]);}
    if(t===2){const a=h.ri(10,170);return h.nmc('一個 '+a+' 度的角和另一個角合起來是平角，另一個角是幾度？',180-a,'180 - '+a+' = '+(180-a)+' 度。',2,[90-a>0?90-a:a+10,360-a]);}
    const hr=h.pick([1,2,3,4,5,6]),ang=hr*30;return h.nmc(hr+' 點整時，鐘面上長針和短針的夾角是幾度？（取比較小的角）',ang,'鐘面每一大格 30 度，'+hr+' 點相差 '+hr+' 格，'+hr+' × 30 = '+ang+' 度。',3,[hr*5,ang+30]);}},
  {unit:'三角形',curriculum:'S-4-4',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(20,100),b=h.ri(20,160-a);return h.nmc('三角形兩個角是 '+a+' 度和 '+b+' 度，第三個角是幾度？',180-a-b,'三角形三個角合起來 180 度，180 - '+a+' - '+b+' = '+(180-a-b)+' 度。',2,[360-a-b,90-a-b>0?90-a-b:a+b]);}
    if(t===1){const top=h.ri(10,80)*2;return h.nmc('等腰三角形的頂角是 '+top+' 度，一個底角是幾度？',(180-top)/2,'(180 - '+top+') ÷ 2 = '+((180-top)/2)+' 度。',3,[180-top]);}
    const q=h.pick([['正三角形的每一個角是幾度？',60],['三角形三個角加起來是幾度？',180],['直角三角形的兩個銳角加起來是幾度？',90],['正三角形有幾條邊一樣長？',3],['等腰三角形至少有幾條邊一樣長？',2],['一個三角形最多有幾個直角？',1],['一個三角形最多有幾個鈍角？',1]]);
    return h.choiceQ(q[0],q[1],[0,1,2,3,45,60,90,180,360].filter(x=>x!==q[1]&&(q[1]<10?x<10:x>=10)),'記住三角形的性質：三個角和為 180 度。',2);}},
  {unit:'假分數與帶分數',curriculum:'N-4-5',gen(h){const t=h.ri(0,2),d=h.ri(2,9);
    if(t===0){const w=h.ri(1,5),r=h.ri(1,d-1),n=w*d+r;return h.choiceQ(n+'/'+d+' 化成帶分數是多少？',w+'又'+r+'/'+d,[r+'又'+w+'/'+d,(w+1)+'又'+r+'/'+d,w+'又'+(r===d-1?r-1||1:r+1)+'/'+d,d+'又'+r+'/'+n],n+' ÷ '+d+' = '+w+' 餘 '+r+'，所以是 '+w+'又'+r+'/'+d+'。',2);}
    if(t===1){const w=h.ri(1,5),r=h.ri(1,d-1),n=w*d+r;return h.choiceQ(w+'又'+r+'/'+d+' 化成假分數是多少？',n+'/'+d,[(w+r)+'/'+d,(w*r+d)+'/'+d,(n+1)+'/'+d,(w*d)+'/'+d],w+' × '+d+' + '+r+' = '+n+'，所以是 '+n+'/'+d+'。',2);}
    const k=h.ri(2,5);return h.nmc((k*d)+'/'+d+' 等於多少？',k,(k*d)+' ÷ '+d+' = '+k+'。',2,[k*d,d]);}},
  {unit:'概數',curriculum:'N-4-11',gen(h){const t=h.ri(0,2),n=h.ri(10000,99999),p=h.pick([['百',100],['千',1000],['萬',10000]]);
    const r=p[1],up=Math.ceil(n/r)*r,down=Math.floor(n/r)*r,round=Math.round(n/r)*r;if(n%r===0)return null;
    const ws=[down,up,round,Math.round(n/(r/10))*(r/10)];
    if(t===0)return h.choiceQ('用四捨五入法，把 '+n+' 取概數到'+p[0]+'位，是多少？',round,ws.concat([round+r,round-r]),'看'+p[0]+'位的下一位：'+(Math.floor(n/(r/10))%10)+(Math.floor(n/(r/10))%10>=5?'，5 以上進位':'，4 以下捨去')+'，答案 '+round+'。',2);
    if(t===1)return h.choiceQ('用無條件捨去法，把 '+n+' 取概數到'+p[0]+'位，是多少？',down,ws.concat([down-r,up+r]),p[0]+'位以下全部捨去，答案 '+down+'。',2);
    return h.choiceQ('用無條件進入法，把 '+n+' 取概數到'+p[0]+'位，是多少？',up,ws.concat([up+r,down-r]),p[0]+'位以下只要不是 0 就進 1，答案 '+up+'。',2);}},
  {unit:'四則運算',curriculum:'R-4-1',gen(h){const t=h.ri(0,3);
    if(t===0){const a=h.ri(10,99),b=h.ri(2,9),c=h.ri(2,9);return h.calc(a+' + '+b+' × '+c+' = ?',a+b*c,'先乘後加：'+b+' × '+c+' = '+(b*c)+'，'+a+' + '+(b*c)+' = '+(a+b*c)+'。',2,[(a+b)*c]);}
    if(t===1){const a=h.ri(5,40),b=h.ri(2,20),c=h.ri(2,9);return h.calc('('+a+' + '+b+') × '+c+' = ?',(a+b)*c,'先算括號：'+(a+b)+' × '+c+' = '+((a+b)*c)+'。',2,[a+b*c]);}
    if(t===2){const c=h.ri(2,9),q=h.ri(2,12),a=h.ri(c*q+1,c*q+80);return h.calc(a+' - '+(c*q)+' ÷ '+c+' = ?',a-q,'先除後減：'+(c*q)+' ÷ '+c+' = '+q+'，'+a+' - '+q+' = '+(a-q)+'。',3,[(a-c*q)/c|0||a]);}
    const p=h.ri(15,60),n=h.ri(2,6),m=h.ri(10,40),nm=h.pick(NAMES);return h.nmc(nm+'買了 '+n+' 本 '+p+' 元的筆記本和 1 枝 '+m+' 元的筆，一共要付幾元？',p*n+m,p+' × '+n+' + '+m+' = '+(p*n+m)+' 元。',2,[(p+m)*n]);}}
],
g4s2:[
  {unit:'二位小數',curriculum:'N-4-7',gen(h){const t=h.ri(0,2);
    if(t===0){const n=h.ri(101,999),v=h.dec(n/100);if(n%10===0)return null;return h.nmc(v+' 是幾個 0.01？',n,v+' 裡有 '+n+' 個 0.01。',2,[n*10,Math.floor(n/10)]);}
    if(t===1){const n=h.ri(101,999),v=(n/100).toFixed(2),p=h.pick([['十分位',Math.floor(n/10)%10],['百分位',n%10],['個位',Math.floor(n/100)]]);return h.nmc(v+' 的'+p[0]+'數字是多少？',p[1],v+'：個位 '+Math.floor(n/100)+'、十分位 '+(Math.floor(n/10)%10)+'、百分位 '+(n%10)+'。',2,[n%10,Math.floor(n/10)%10,Math.floor(n/100),0,1,2,3,4,5,6,7,8,9]);}
    const ns=h.sample(Array.from({length:300},(_,i)=>100+i*3),4).map(x=>h.dec(x/100)),big=h.rng()<.5,ans=(big?Math.max:Math.min)(...ns.map(Number));
    return h.choiceQ('下面哪一個數最'+(big?'大':'小')+'？',h.dec(ans),ns.filter(x=>+x!==ans),'先比整數部分，再比十分位、百分位。',2);}},
  {unit:'小數加減',curriculum:'N-4-8',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(101,800),b=h.ri(101,999-a);return h.calc(h.dec(a/100)+' + '+h.dec(b/100)+' = ?',(a+b)/100,'小數點對齊，答案 '+h.dec((a+b)/100)+'。',2,[(a+b)/100+.1,(a+b)/100+1]);}
    if(t===1){const a=h.ri(300,999),b=h.ri(101,a-50);return h.calc(h.dec(a/100)+' - '+h.dec(b/100)+' = ?',(a-b)/100,'小數點對齊，答案 '+h.dec((a-b)/100)+'。',2,[(a-b)/100+.1,(a-b)/100+1]);}
    const w=h.pick([5,10,20]),b=h.ri(101,w*100-50);return h.calc(w+' - '+h.dec(b/100)+' = ?',(w*100-b)/100,w+' = '+w+'.00，小數點對齊相減，答案 '+h.dec((w*100-b)/100)+'。',3,[(w*100-b)/100+.1,(w*100-b)/100+1]);}},
  {unit:'周長與面積',curriculum:'S-4-3',gen(h){const t=h.ri(0,3);
    if(t===0){const a=h.ri(3,25),b=h.ri(2,a);return h.nmc('長方形長 '+a+' 公分、寬 '+b+' 公分，面積是幾平方公分？',a*b,'長方形面積 = 長 × 寬 = '+a+' × '+b+' = '+(a*b)+' 平方公分。',2,[(a+b)*2,a+b]);}
    if(t===1){const a=h.ri(3,20);return h.nmc('正方形邊長 '+a+' 公分，面積是幾平方公分？',a*a,'正方形面積 = 邊長 × 邊長 = '+(a*a)+' 平方公分。',2,[a*4,a*2]);}
    if(t===2){const a=h.ri(3,30);return h.nmc('正方形的周長是 '+(a*4)+' 公分，邊長是幾公分？',a,'周長 ÷ 4 = '+(a*4)+' ÷ 4 = '+a+' 公分。',2,[a*2,a*4/2+1]);}
    const a=h.ri(4,20),b=h.ri(2,a-1);return h.nmc('長方形的面積是 '+(a*b)+' 平方公分，長是 '+a+' 公分，寬是幾公分？',b,'寬 = 面積 ÷ 長 = '+(a*b)+' ÷ '+a+' = '+b+' 公分。',3,[a*b-a,a]);}},
  {unit:'帶分數加減',curriculum:'N-4-6',gen(h){const t=h.ri(0,1),d=h.ri(3,9);
    const a=h.ri(1,4),an=h.ri(1,d-1),b=h.ri(1,3),bn=h.ri(1,d-1),A=a*d+an,B=b*d+bn;
    if(t===0){const s=A+B;return h.choiceQ(a+'又'+an+'/'+d+' + '+b+'又'+bn+'/'+d+' = ?',h.frac(s,d),[h.frac(s+1,d),h.frac(s+d,d),h.frac(Math.abs(s-d),d),(a+b)+'又'+(an+bn)+'/'+(d*2)],'整數加整數、分數加分數，分子滿 '+d+' 就進 1，答案 '+h.frac(s,d)+'。',3);}
    if(A<=B)return null;const s=A-B;return h.choiceQ(a+'又'+an+'/'+d+' - '+b+'又'+bn+'/'+d+' = ?',h.frac(s,d),[h.frac(s+1,d),h.frac(s+d,d),h.frac(s>1?s-1:s+2,d),h.frac(A+B,d)],'分數不夠減時，從整數借 1 化成 '+d+'/'+d+'，答案 '+h.frac(s,d)+'。',3);}},
  {unit:'24 時制',curriculum:'N-4-13',gen(h){const t=h.ri(0,2);
    if(t===0){const hr=h.ri(1,11),m=h.ri(0,11)*5;return h.choiceQ('下午 '+hr+' 點 '+pad(m)+' 分，用 24 時制怎麼寫？',(hr+12)+':'+pad(m),[pad(hr)+':'+pad(m),(hr+10)+':'+pad(m),(hr+12)+':'+pad((m+30)%60),(hr+2)+':'+pad(m)].filter((x,i,a)=>a.indexOf(x)===i),'下午的時刻要加 12：'+hr+' + 12 = '+(hr+12)+'。',2);}
    if(t===1){const H=h.ri(13,23),m=h.ri(0,11)*5;return h.choiceQ(H+':'+pad(m)+' 是下午（晚上）幾點幾分？',(H-12)+' 點 '+pad(m)+' 分',[(H-10)+' 點 '+pad(m)+' 分',H+' 點 '+pad(m)+' 分',(H-12)+' 點 '+pad((m+30)%60)+' 分',(H-11)+' 點 '+pad(m)+' 分'],H+' - 12 = '+(H-12)+'。',2);}
    const s=h.ri(8,15)*60+h.ri(0,11)*5,d=h.ri(4,30)*5+h.ri(0,3)*60,e=s+d;if(e>=24*60)return null;const hh=Math.floor(d/60),mm=d%60;
    return h.choiceQ('從 '+Math.floor(s/60)+':'+pad(s%60)+' 到 '+Math.floor(e/60)+':'+pad(e%60)+'，經過多久？',(hh?hh+' 小時 ':'')+mm+' 分',[(hh+1)+' 小時 '+mm+' 分',(hh?hh+' 小時 ':'')+((mm+40)%60)+' 分',(hh?hh+' 小時 ':'')+((mm+10)%60)+' 分',(hh+2)+' 小時 '+mm+' 分'],'結束時刻減開始時刻，分不夠減時借 1 小時 = 60 分。',3);}},
  {unit:'小數乘整數',curriculum:'N-4-9',gen(h){const t=h.ri(0,2),k=h.ri(2,9);
    if(t===0){const a=h.ri(11,99);return h.calc(h.dec(a/10)+' × '+k+' = ?',a*k/10,a+' × '+k+' = '+(a*k)+'，有一位小數，答案 '+h.dec(a*k/10)+'。',2,[a*k/100,a*k]);}
    if(t===1){const a=h.ri(11,99);return h.calc(h.dec(a/100)+' × '+k+' = ?',a*k/100,a+' × '+k+' = '+(a*k)+'，有兩位小數，答案 '+h.dec(a*k/100)+'。',2,[a*k/10,a*k/1000]);}
    const a=h.ri(12,60),nm=h.pick(NAMES);return h.nmc(nm+'每天跑 '+h.dec(a/10)+' 公里，'+k+' 天一共跑了幾公里？',a*k/10,h.dec(a/10)+' × '+k+' = '+h.dec(a*k/10)+' 公里。',2,[a*k/100,a*k]);}},
  {unit:'四邊形',curriculum:'S-4-6',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(30,150);if(a===90)return null;return h.nmc('平行四邊形的一個角是 '+a+' 度，和它相鄰的角是幾度？',180-a,'平行四邊形相鄰的兩個角合起來是 180 度：180 - '+a+' = '+(180-a)+'。',3,[a,360-a]);}
    if(t===1){const a=h.ri(30,150);if(a===90)return null;return h.nmc('平行四邊形的一個角是 '+a+' 度，它的對角是幾度？',a,'平行四邊形的對角相等。',2,[180-a,360-a]);}
    const q=h.pick([['正方形有幾組平行的對邊？',2],['長方形有幾組平行的對邊？',2],['梯形只有幾組平行的對邊？',1],['菱形有幾條邊一樣長？',4],['四邊形的四個角加起來是幾度？',360],['長方形的四個角都是幾度？',90],['平行四邊形有幾組平行的對邊？',2]]);
    return h.choiceQ(q[0],q[1],(q[1]>10?[90,180,270,360,720]:[0,1,2,3,4]).filter(x=>x!==q[1]),'記住各種四邊形的邊和角的性質。',2);}},
  {unit:'體積',curriculum:'N-4-14',gen(h){const t=h.ri(0,1),a=h.ri(2,9),b=h.ri(2,6),c=h.ri(2,6);
    if(t===0)return h.nmc('用 1 立方公分的小積木，排成長 '+a+' 個、寬 '+b+' 個、高 '+c+' 層的長方體，體積是幾立方公分？',a*b*c,a+' × '+b+' × '+c+' = '+(a*b*c)+' 立方公分。',2,[a*b+c,(a+b+c)*4]);
    return h.nmc('一層排了 '+(a*b)+' 個 1 立方公分的積木，一共排了 '+c+' 層，體積是幾立方公分？',a*b*c,(a*b)+' × '+c+' = '+(a*b*c)+' 立方公分。',2,[a*b+c]);}}
]
};
