/* 數學一、二年級的單元與出題模板。每個 gen(h) 隨機產生一題。 */
'use strict';
const {NAMES,ITEMS}=require('./lib');
const WEEK=['日','一','二','三','四','五','六'];
const EMO=['🍎','⭐','🐟','🌸','🚗','🎈','🐱','🍩','⚽','🦆','🍓','🐞'];
const LONG_OBJ=['鉛筆','橡皮擦','直尺','彩色筆','湯匙','筷子','牙刷','課本','跳繩','雨傘'];
const hourWrap=h=>((h-1+12)%12)+1;

module.exports={
g1s1:[
  {unit:'數到 10',curriculum:'N-1-1',gen(h){const t=h.ri(0,3);
    if(t===0){const e=h.pick(EMO),n=h.ri(1,10);return h.nmc('數一數，有幾個？\n'+e.repeat(n),n,'一個一個數，一共有 '+n+' 個。',1);}
    if(t===1){const up=h.rng()<.5,a=up?h.ri(1,9):h.ri(2,10),ans=up?a+1:a-1;return h.nmc('比 '+a+' '+(up?'多':'少')+' 1 的數是多少？',ans,a+(up?' 再往後數 1 個是 ':' 往前數 1 個是 ')+ans+'。',1);}
    if(t===2){const ns=h.sample([1,2,3,4,5,6,7,8,9,10],4),big=h.rng()<.5,ans=big?Math.max(...ns):Math.min(...ns);
      return h.choiceQ('下面哪一個數最'+(big?'大':'小')+'？',ans,ns.filter(x=>x!==ans),'把 '+ns.join('、')+' 排一排，最'+(big?'大':'小')+'的是 '+ans+'。',1);}
    const nx=h.rng()<.5,a=nx?h.ri(1,9):h.ri(2,10),ans=nx?a+1:a-1;return h.nmc('從 1 數到 10，'+a+' 的'+(nx?'下':'前')+'一個數是多少？',ans,'1、2、3…數下去，'+a+' 的'+(nx?'下':'前')+'一個是 '+ans+'。',1);}},
  {unit:'分與合',curriculum:'N-1-2',gen(h){const t=h.ri(0,2),n=h.ri(3,10),a=h.ri(1,n-1),b=n-a;
    if(t===0)return h.calc(n+' 可以分成 '+a+' 和幾？',b,n+' 分成 '+a+' 和 '+b+'。',1);
    if(t===1)return h.calc(a+' 和 '+b+' 合起來是多少？',n,a+' 和 '+b+' 合起來是 '+n+'。',1);
    const nm=h.pick(NAMES),[it,u]=h.pick(ITEMS);return h.nmc('桌上有 '+n+' '+u+it+'，'+nm+'左手拿了 '+a+' '+u+'，右手要拿幾'+u+'才會全部拿完？',b,n+' 分成 '+a+' 和 '+b+'。',2);}},
  {unit:'10 以內的加法',curriculum:'N-1-3',gen(h){const t=h.ri(0,2),a=h.ri(1,9),b=h.ri(1,10-a),s=a+b;
    if(t===0)return h.calc(a+' + '+b+' = ?',s,a+' 再往後數 '+b+' 個是 '+s+'。',1);
    if(t===1){const nm=h.pick(NAMES),[it,u]=h.pick(ITEMS);return h.nmc(nm+'有 '+a+' '+u+it+'，媽媽又給他 '+b+' '+u+'，現在一共有幾'+u+'？',s,a+' + '+b+' = '+s+'。',2);}
    return h.calc(a+' + ( ) = '+s+'，( ) 裡是多少？',b,s+' 分成 '+a+' 和 '+b+'，所以是 '+b+'。',2);}},
  {unit:'10 以內的減法',curriculum:'N-1-3',gen(h){const t=h.ri(0,2),n=h.ri(2,10),a=h.ri(1,n),c=n-a;
    if(t===0)return h.calc(n+' - '+a+' = ?',c,n+' 拿走 '+a+' 剩下 '+c+'。',1);
    if(t===1){const nm=h.pick(NAMES),[it,u]=h.pick(ITEMS);return h.nmc(nm+'有 '+n+' '+u+it+'，送給朋友 '+a+' '+u+'，還剩下幾'+u+'？',c,n+' - '+a+' = '+c+'。',2);}
    return h.calc(n+' - ( ) = '+c+'，( ) 裡是多少？',a,n+' 分成 '+c+' 和 '+a+'，所以是 '+a+'。',2);}},
  {unit:'第幾個',curriculum:'N-1-1',gen(h){const t=h.ri(0,2),nm=h.pick(NAMES);
    if(t===0){const k=h.ri(2,10);return h.nmc('小朋友排成一排，'+nm+'從前面數是第 '+k+' 個，他前面有幾個人？',k-1,'第 '+k+' 個的前面有 '+(k-1)+' 個人。',2);}
    if(t===1){const N=h.ri(5,10),k=h.ri(1,N);return h.nmc('一排有 '+N+' 個人，'+nm+'從前面數是第 '+k+' 個，從後面數是第幾個？',N-k+1,'後面還有 '+(N-k)+' 人，所以從後面數是第 '+(N-k+1)+' 個。',3);}
    const a=h.ri(1,5),b=h.ri(1,4);return h.nmc(nm+'排隊，前面有 '+a+' 個人，後面有 '+b+' 個人，這一排一共有幾個人？',a+b+1,a+' + '+b+' 再加上'+nm+'自己 1 人，共 '+(a+b+1)+' 人。',3);}},
  {unit:'認識形狀',curriculum:'S-1-1',gen(h){const t=h.ri(0,2);
    if(t===0){const o=h.pick([['籃球','球'],['西瓜','球'],['彈珠','球'],['乒乓球','球'],['罐頭','圓柱'],['茶葉罐','圓柱'],['易開罐','圓柱'],['乾電池','圓柱'],['骰子','正方體'],['魔術方塊','正方體'],['面紙盒','長方體'],['鉛筆盒','長方體'],['冰箱','長方體'],['磚塊','長方體']]);
      return h.choiceQ('「'+o[0]+'」的形狀最像哪一種？',o[1],['球','圓柱','正方體','長方體'],o[0]+'的形狀像'+o[1]+'。',1);}
    const S=[['三角形',3],['正方形',4],['長方形',4]],isEdge=h.rng()<.5,attr=isEdge?'邊':'角',cw=isEdge?'條':'個';
    if(t===1){const [s,v]=h.pick(S),k=h.ri(1,5);return h.nmc(k+' 個'+s+'一共有幾'+cw+attr+'？',k*v,'1 個'+s+'有 '+v+' '+cw+attr+'，'+k+' 個一共 '+(k*v)+' '+cw+'。',2);}
    const [a,b]=h.sample(S,2),c=h.ri(1,3);return h.nmc(c+' 個'+a[0]+'和 1 個'+b[0]+'，一共有幾'+cw+attr+'？',c*a[1]+b[1],a[0]+'有 '+a[1]+' '+cw+attr+'，'+b[0]+'有 '+b[1]+' '+cw+'，合起來 '+(c*a[1]+b[1])+' '+cw+'。',3);}},
  {unit:'比長短',curriculum:'N-1-5',gen(h){const t=h.ri(0,2),[A,B,C,D]=h.sample(LONG_OBJ,4),tool=h.pick(['迴紋針','積木','方格']);
    if(t===0){const a=h.ri(4,10),b=h.ri(1,a-1);return h.nmc('用'+tool+'量長度，'+A+'有 '+a+' 個'+tool+'長，'+B+'有 '+b+' 個'+tool+'長。'+A+'比'+B+'長幾個'+tool+'？',a-b,a+' - '+b+' = '+(a-b)+'。',2);}
    if(t===1){const ls=h.sample([3,4,5,6,7,8,9,10],4),objs=[A,B,C,D],long=h.rng()<.5,i=ls.indexOf(long?Math.max(...ls):Math.min(...ls));
      return h.choiceQ(objs.map((o,k)=>o+' '+ls[k]+' 個'+tool).join('，')+'。哪一個最'+(long?'長':'短')+'？',objs[i],objs.filter((_,k)=>k!==i),'數量最'+(long?'多':'少')+'的最'+(long?'長':'短')+'，是'+objs[i]+'。',2);}
    const a=h.ri(5,10),c=h.ri(1,a-1);return h.nmc(A+'有 '+a+' 個'+tool+'長，'+B+'比'+A+'短 '+c+' 個'+tool+'，'+B+'有幾個'+tool+'長？',a-c,a+' - '+c+' = '+(a-c)+'。',2);}},
  {unit:'30 以內的數',curriculum:'N-1-1',gen(h){const t=h.ri(0,3);
    if(t===0){const ten=h.ri(1,3),one=ten===3?0:h.ri(0,9),n=ten*10+one;return h.calc(ten+' 個十和 '+one+' 個一是多少？',n,ten+' 個十是 '+(ten*10)+'，再加 '+one+' 是 '+n+'。',1);}
    if(t===1){const n=h.ri(11,29),ten=Math.floor(n/10),one=n%10;if(!one)return null;
      return h.choiceQ(n+' 是幾個十和幾個一？',ten+' 個十和 '+one+' 個一',[one+' 個十和 '+ten+' 個一',(ten+1)+' 個十和 '+one+' 個一',ten+' 個十和 '+(one+1)+' 個一',ten+' 個十和 '+(one===1?3:one-1)+' 個一'],n+' 的十位是 '+ten+'，個位是 '+one+'。',1);}
    if(t===2){const a=h.ri(10,26);return h.nmc(a+'、'+(a+1)+'、( )、'+(a+3)+'，( ) 裡是多少？',a+2,'一個一個往後數，'+(a+1)+' 後面是 '+(a+2)+'。',1);}
    const up=h.rng()<.5,n=h.ri(11,29);return h.nmc('比 '+n+' '+(up?'多':'少')+' 1 的數是多少？',up?n+1:n-1,n+(up?' 往後':' 往前')+'數 1 個是 '+(up?n+1:n-1)+'。',1);}}
],
g1s2:[
  {unit:'100 以內的數',curriculum:'N-1-1',gen(h){const t=h.ri(0,3);
    if(t===0){const ten=h.ri(3,9),one=h.ri(0,9),n=ten*10+one;return h.calc(ten+' 個十和 '+one+' 個一是多少？',n,ten+' 個十是 '+(ten*10)+'，加 '+one+' 是 '+n+'。',1);}
    if(t===1){const n=h.ri(21,99),tens=h.rng()<.5,d=tens?Math.floor(n/10):n%10;return h.nmc(n+' 的'+(tens?'十':'個')+'位數字是多少？',d,n+' 的十位是 '+Math.floor(n/10)+'，個位是 '+(n%10)+'。',1,[tens?n%10:Math.floor(n/10)]);}
    if(t===2){const d=h.pick([2,5,10]),s=d*h.ri(1,(100-4*d)/d|0);return h.nmc(s+'、'+(s+d)+'、'+(s+2*d)+'、( )，( ) 裡是多少？',s+3*d,'每次多 '+d+'，'+(s+2*d)+' + '+d+' = '+(s+3*d)+'。',2);}
    const ns=h.sample(Array.from({length:70},(_,i)=>i+30),4),big=h.rng()<.5,ans=big?Math.max(...ns):Math.min(...ns);
    return h.choiceQ('下面哪一個數最'+(big?'大':'小')+'？',ans,ns.filter(x=>x!==ans),'先比十位，再比個位，最'+(big?'大':'小')+'的是 '+ans+'。',2);}},
  {unit:'加法',curriculum:'N-1-3',gen(h){const t=h.ri(0,3);
    if(t===0){const a=h.ri(11,88),bo=h.ri(0,9-a%10),bt=h.ri(0,Math.floor((99-a)/10)-(a%10+bo>9?1:0)),b=bt*10+bo;if(b<1)return null;return h.calc(a+' + '+b+' = ?',a+b,'個位 '+(a%10)+' + '+bo+'，十位 '+Math.floor(a/10)+' + '+bt+'，答案 '+(a+b)+'。',2);}
    if(t===1){const a=h.ri(3,9),b=h.ri(11-a,9);return h.calc(a+' + '+b+' = ?',a+b,'先湊成 10：'+a+' + '+(10-a)+' = 10，再加 '+(b-10+a)+'，答案 '+(a+b)+'。',2);}
    if(t===2){const a=h.ri(1,8)*10,b=h.ri(1,9-a/10)*10;return h.calc(a+' + '+b+' = ?',a+b,(a/10)+' 個十加 '+(b/10)+' 個十是 '+((a+b)/10)+' 個十。',1);}
    const nm=h.pick(NAMES),[it,u]=h.pick(ITEMS),a=h.ri(10,60),b=h.ri(2,9);if((a%10)+b>9)return null;
    return h.nmc(nm+'有 '+a+' '+u+it+'，又買了 '+b+' '+u+'，一共有幾'+u+'？',a+b,a+' + '+b+' = '+(a+b)+'。',2);}},
  {unit:'減法',curriculum:'N-1-3',gen(h){const t=h.ri(0,3);
    if(t===0){const a=h.ri(21,99),bo=h.ri(0,a%10),bt=h.ri(0,Math.floor(a/10)-1),b=bt*10+bo;if(b<1)return null;return h.calc(a+' - '+b+' = ?',a-b,'個位 '+(a%10)+' - '+bo+'，十位 '+Math.floor(a/10)+' - '+bt+'，答案 '+(a-b)+'。',2);}
    if(t===1){const a=h.ri(11,18),b=h.ri(a-9,9);if(b<=a%10)return null;return h.calc(a+' - '+b+' = ?',a-b,'先算 10 - '+b+' = '+(10-b)+'，再加 '+(a-10)+'，答案 '+(a-b)+'。',2);}
    if(t===2){const a=h.ri(3,9)*10,b=h.ri(1,a/10-1)*10;return h.calc(a+' - '+b+' = ?',a-b,(a/10)+' 個十減 '+(b/10)+' 個十是 '+((a-b)/10)+' 個十。',1);}
    const nm=h.pick(NAMES),[it,u]=h.pick(ITEMS),a=h.ri(25,99),b=h.ri(1,a%10);if(!b)return null;
    return h.nmc(nm+'有 '+a+' '+u+it+'，用掉了 '+b+' '+u+'，還剩下幾'+u+'？',a-b,a+' - '+b+' = '+(a-b)+'。',2);}},
  {unit:'認識時鐘',curriculum:'N-1-6',gen(h){const t=h.ri(0,3),hr=h.ri(1,12);
    if(t===0)return h.choiceQ('長針指著 12，短針指著 '+hr+'，現在是幾點？',hr+' 點',[hourWrap(hr+1)+' 點',hourWrap(hr-1)+' 點','12 點',hr+' 點半'],'長針指 12 是整點，短針指 '+hr+'，所以是 '+hr+' 點。',1);
    if(t===1)return h.choiceQ('長針指著 6，短針在 '+hr+' 和 '+hourWrap(hr+1)+' 的中間，現在是幾點？',hr+' 點半',[hourWrap(hr+1)+' 點半',hr+' 點','6 點',hourWrap(hr-1)+' 點半'],'長針指 6 是半點，短針剛過 '+hr+'，所以是 '+hr+' 點半。',2);
    if(t===2){const a=h.ri(1,9),k=h.ri(1,12-a);return h.choiceQ('現在是 '+a+' 點，再過 '+k+' 小時是幾點？',(a+k)+' 點',[(a+k+1)+' 點',(a+k-1)+' 點',(a+k)+' 點半',k+' 點'],a+' + '+k+' = '+(a+k)+'，是 '+(a+k)+' 點。',2);}
    const a=h.ri(3,12),k=h.ri(1,a-1);return h.choiceQ('現在是 '+a+' 點，'+k+' 小時前是幾點？',(a-k)+' 點',[(a-k+1)+' 點',hourWrap(a-k-1)+' 點',(a+k>12?a+k-12:a+k)+' 點',(a-k)+' 點半'],a+' - '+k+' = '+(a-k)+'，是 '+(a-k)+' 點。',3);}},
  {unit:'認識錢幣',curriculum:'N-1-4',gen(h){const t=h.ri(0,3);
    if(t===0){const a=h.ri(1,8),b=h.ri(1,9);return h.calc(a+' 個 10 元和 '+b+' 個 1 元，一共幾元？',a*10+b,a+' 個 10 元是 '+(a*10)+' 元，加 '+b+' 元是 '+(a*10+b)+' 元。',2);}
    if(t===1){const a=h.ri(1,9),b=h.ri(1,4);return h.calc(a+' 個 5 元和 '+b+' 個 1 元，一共幾元？',a*5+b,a+' 個 5 元是 '+(a*5)+' 元，再加 '+b+' 元。',2);}
    if(t===2){const pay=h.pick([10,50]),x=h.ri(2,pay-1),[it]=h.pick(ITEMS);return h.nmc('買一'+'個 '+x+' 元的'+it+'，付了 '+pay+' 元，可以找回幾元？',pay-x,pay+' - '+x+' = '+(pay-x)+'。',2);}
    const k=h.ri(1,5),c=h.pick([10,5]);return h.nmc(k+' 個 50 元可以換成幾個 '+c+' 元？',k*50/c,'50 元可以換 '+(50/c)+' 個 '+c+' 元，'+k+' 個就是 '+(k*50/c)+' 個。',3);}},
  {unit:'長度測量',curriculum:'N-1-5',gen(h){const t=h.ri(0,2),tool=h.pick(['鉛筆','橡皮擦','手掌','筷子']),[A,B]=h.sample(['書桌','椅子','黑板','窗戶','門','書櫃','講桌','床'],2);
    if(t===0){const a=h.ri(3,9),b=h.ri(2,9);return h.nmc('用'+tool+'量，'+A+'是 '+a+' 個'+tool+'長，'+B+'是 '+b+' 個'+tool+'長，接在一起是幾個'+tool+'長？',a+b,a+' + '+b+' = '+(a+b)+'。',2);}
    if(t===1){const a=h.ri(5,12),b=h.ri(2,a-1);return h.nmc('用'+tool+'量，'+A+'是 '+a+' 個'+tool+'長，'+B+'是 '+b+' 個'+tool+'長，'+A+'比'+B+'長幾個'+tool+'？',a-b,a+' - '+b+' = '+(a-b)+'。',2);}
    const y=h.ri(3,6),x=y+h.ri(2,6);return h.choiceQ('量同一個'+A+'，用大拇指量是 '+x+' 個，用'+tool+'量是 '+y+' 個。哪一個比較長？',tool,['大拇指','一樣長','不能比較'],'量同一個東西，用的數量越少，表示那個單位越長，所以'+tool+'比較長。',3);}},
  {unit:'分類與統計',curriculum:'D-1-1',gen(h){const types=h.sample([['🍎','蘋果'],['🍌','香蕉'],['🍇','葡萄'],['🍓','草莓'],['🍊','橘子'],['🍉','西瓜']],4),cnt=h.sample([1,2,3,4,5,6],4),t=h.ri(0,2);
    const list=h.shuffle(types.flatMap((ty,i)=>Array(cnt[i]).fill(ty[0]))).join('');
    if(t===0){const i=h.ri(0,3);return h.nmc('數一數，下面有幾個'+types[i][1]+'？\n'+list,cnt[i],types[i][1]+'有 '+cnt[i]+' 個。',2);}
    if(t===1){const i=cnt.indexOf(Math.max(...cnt));return h.choiceQ('下面哪一種水果最多？\n'+list,types[i][1],types.filter((_,k)=>k!==i).map(x=>x[1]),types[i][1]+'有 '+cnt[i]+' 個，最多。',2);}
    const [i,j]=cnt[0]>cnt[1]?[0,1]:[1,0];return h.nmc(types[i][1]+'比'+types[j][1]+'多幾個？\n'+list,cnt[i]-cnt[j],cnt[i]+' - '+cnt[j]+' = '+(cnt[i]-cnt[j])+'。',3);}},
  {unit:'找規律',curriculum:'R-1-1',gen(h){const t=h.ri(0,2);
    if(t===0){const d=h.pick([1,2,3,5,10]),s=h.ri(0,30);return h.nmc(s+'、'+(s+d)+'、'+(s+2*d)+'、'+(s+3*d)+'、( )，( ) 裡是多少？',s+4*d,'每次多 '+d+'。',2);}
    if(t===1){const d=h.pick([1,2,5,10]),s=h.ri(4*d+1,4*d+50);return h.nmc(s+'、'+(s-d)+'、'+(s-2*d)+'、'+(s-3*d)+'、( )，( ) 裡是多少？',s-4*d,'每次少 '+d+'。',2);}
    const [a,b,c,d]=h.sample(['🔴','🔵','🟡','🟢','⭐','❤️','🔺','🟣'],4),pat=h.pick([[a,b],[a,a,b],[a,b,c],[a,b,b],[a,b,c,c]]),L=h.ri(5,8);
    const seq=Array.from({length:L},(_,i)=>pat[i%pat.length]),ans=pat[L%pat.length];
    return h.choiceQ('照規律排下去，( ) 裡是哪一個？\n'+seq.join('')+'( )',ans,[a,b,c,d].filter(x=>x!==ans),'每 '+pat.length+' 個重複一次：'+pat.join('')+'。',2);}}
],
g2s1:[
  {unit:'1000 以內的數',curriculum:'N-2-1',gen(h){const t=h.ri(0,3);
    if(t===0){const a=h.ri(1,9),b=h.ri(0,9),c=h.ri(0,9);return h.calc(a+' 個百、'+b+' 個十和 '+c+' 個一是多少？',a*100+b*10+c,'百位 '+a+'、十位 '+b+'、個位 '+c+'，是 '+(a*100+b*10+c)+'。',1);}
    if(t===1){const n=h.ri(101,999),pos=h.pick([['百',100],['十',10],['個',1]]),d=Math.floor(n/pos[1])%10;return h.nmc(n+' 的'+pos[0]+'位數字是多少？',d,n+'：百位 '+Math.floor(n/100)+'、十位 '+(Math.floor(n/10)%10)+'、個位 '+(n%10)+'。',1,[Math.floor(n/100),n%10,Math.floor(n/10)%10]);}
    if(t===2){const d=h.pick([10,100,5]),s=h.ri(1,(999-4*d)/d|0)*d;return h.nmc(s+'、'+(s+d)+'、'+(s+2*d)+'、( )，( ) 裡是多少？',s+3*d,'每次多 '+d+'。',2,[],{step:d});}
    const ns=h.sample(Array.from({length:899},(_,i)=>i+100),4),big=h.rng()<.5,ans=big?Math.max(...ns):Math.min(...ns);
    return h.choiceQ('下面哪一個數最'+(big?'大':'小')+'？',ans,ns.filter(x=>x!==ans),'先比百位，再比十位、個位。',2);}},
  {unit:'二位數加法（進位）',curriculum:'N-2-2',gen(h){const t=h.ri(0,1),a=h.ri(15,89),b=h.ri(12,99-a);if((a%10)+(b%10)<10)return null;
    if(t===0)return h.calc(a+' + '+b+' = ?',a+b,'個位 '+(a%10)+' + '+(b%10)+' = '+((a%10)+(b%10))+'，進 1 到十位，答案 '+(a+b)+'。',2,[a+b-10]);
    const nm=h.pick(NAMES),[it,u]=h.pick(ITEMS);return h.nmc(nm+'上午收集了 '+a+' '+u+it+'，下午收集了 '+b+' '+u+'，一共收集了幾'+u+'？',a+b,a+' + '+b+' = '+(a+b)+'。',2,[a+b-10]);}},
  {unit:'二位數減法（退位）',curriculum:'N-2-2',gen(h){const t=h.ri(0,1),a=h.ri(30,99),b=h.ri(11,a-1);if((a%10)>=(b%10))return null;
    if(t===0)return h.calc(a+' - '+b+' = ?',a-b,'個位不夠減，向十位借 1：'+(a%10+10)+' - '+(b%10)+' = '+(a%10+10-b%10)+'，答案 '+(a-b)+'。',2,[a-b+10]);
    const nm=h.pick(NAMES),[it,u]=h.pick(ITEMS);return h.nmc(nm+'有 '+a+' '+u+it+'，分給同學 '+b+' '+u+'，還剩下幾'+u+'？',a-b,a+' - '+b+' = '+(a-b)+'。',2,[a-b+10]);}},
  {unit:'公分',curriculum:'N-2-11',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(5,40),b=h.ri(3,40);return h.nmc('一條緞帶長 '+a+' 公分，另一條長 '+b+' 公分，兩條接起來是幾公分？（不算重疊）',a+b,a+' + '+b+' = '+(a+b)+' 公分。',2);}
    if(t===1){const a=h.ri(15,60),b=h.ri(3,a-2);return h.nmc('紅色鉛筆長 '+a+' 公分，藍色鉛筆長 '+b+' 公分，紅色比藍色長幾公分？',a-b,a+' - '+b+' = '+(a-b)+' 公分。',2);}
    const a=h.ri(0,10),b=h.ri(a+2,20);return h.nmc('用直尺量一條線，線的一端對準刻度 '+a+'，另一端在刻度 '+b+'，這條線長幾公分？',b-a,b+' - '+a+' = '+(b-a)+' 公分。',3,[b,a]);}},
  {unit:'乘法（2、5、4、8）',curriculum:'N-2-6',gen(h){const t=h.ri(0,2),k=h.pick([2,5,4,8]),n=h.ri(2,9);
    if(t===0)return h.choiceQ(Array(n).fill(k).join(' + ')+' 可以寫成哪一個乘法算式？',k+' × '+n,[k+' × '+(n+1),k+' + '+n,k+' × '+(n-1)],n+' 個 '+k+' 相加，寫成 '+k+' × '+n+'。',2);
    if(t===1)return h.calc(k+' × '+n+' = ?',k*n,k+' 的 '+n+' 倍是 '+(k*n)+'。',1,[k*(n+1),k*(n-1),k+n]);
    const [it,u]=h.pick(ITEMS);return h.nmc('每一盒裝 '+k+' '+u+it+'，'+n+' 盒一共有幾'+u+'？',k*n,k+' × '+n+' = '+(k*n)+'。',2,[k+n,k*(n+1)]);}},
  {unit:'幾時幾分',curriculum:'N-2-13',gen(h){const t=h.ri(0,2);
    if(t===0){const m=h.ri(1,11),hr=h.ri(1,11);return h.choiceQ('長針指著 '+m+'，短針在 '+hr+' 和 '+(hr+1)+' 之間，現在是幾點幾分？',hr+' 點 '+(m*5)+' 分',[hr+' 點 '+m+' 分',(hr+1)+' 點 '+(m*5)+' 分',m+' 點 '+(hr*5)+' 分',(hr+1)+' 點 '+m+' 分'],'長針指 '+m+' 是 '+(m*5)+' 分，短針剛過 '+hr+'，是 '+hr+' 點 '+(m*5)+' 分。',2);}
    if(t===1){const k=h.ri(1,3),m=h.pick([0,10,15,20,30,40,45]);const ans=k*60+m;return h.nmc(k+' 小時 '+(m?m+' 分':'')+'是幾分鐘？',ans,'1 小時 = 60 分，'+k+' 小時 = '+(k*60)+' 分'+(m?'，再加 '+m+' 分':'')+'。',2);}
    const hr=h.ri(1,11),m=h.ri(0,8)*5,k=h.ri(1,(55-m)/5)*5;return h.choiceQ('現在是 '+hr+' 點 '+(m||'整')+(m?' 分':'')+'，再過 '+k+' 分鐘是幾點幾分？',hr+' 點 '+(m+k)+' 分',[hr+' 點 '+(m+k+5)+' 分',(hr+1)+' 點 '+(m+k)+' 分',hr+' 點 '+Math.abs(m+k-10)+' 分',hr+' 點 '+(m+k+10)+' 分'],m+' + '+k+' = '+(m+k)+' 分。',3);}},
  {unit:'三位數加減',curriculum:'N-2-2',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(100,800),b=h.ri(100,999-a);return h.calc(a+' + '+b+' = ?',a+b,'對齊位數，從個位加起，答案 '+(a+b)+'。',2,[a+b-10,a+b+100]);}
    if(t===1){const a=h.ri(300,999),b=h.ri(100,a-50);return h.calc(a+' - '+b+' = ?',a-b,'對齊位數，從個位減起，不夠減就向前一位借 1，答案 '+(a-b)+'。',2,[a-b+10,a-b-100]);}
    const nm=h.pick(NAMES),a=h.ri(200,600),b=h.ri(100,399);return h.nmc(nm+'的存錢筒有 '+a+' 元，過年又存進 '+b+' 元，現在有幾元？',a+b,a+' + '+b+' = '+(a+b)+' 元。',2);}},
  {unit:'容量與重量',curriculum:'N-2-12',gen(h){const t=h.ri(0,2),[A,B,C,D]=h.sample(['水壺','茶壺','水桶','保溫瓶','臉盆','鍋子','花瓶','果汁罐'],4);
    if(t===0){const a=h.ri(5,15),b=h.ri(2,a-1);return h.nmc('用同樣的杯子倒水，'+A+'可以倒滿 '+a+' 杯，'+B+'可以倒滿 '+b+' 杯。'+A+'比'+B+'多裝幾杯？',a-b,a+' - '+b+' = '+(a-b)+' 杯。',2);}
    if(t===1){const [x,y]=h.sample(['西瓜','鳳梨','木瓜','哈密瓜'],2),[p]=h.sample(['蘋果','橘子','芭樂'],1),a=h.ri(2,6),k=h.ri(2,4);
      return h.nmc('天平一邊放 1 個'+x+'，另一邊放 '+a+' 個'+p+'，剛好平衡。'+k+' 個'+x+'和幾個'+p+'一樣重？',a*k,'1 個'+x+'和 '+a+' 個'+p+'一樣重，'+k+' 個就是 '+a+' × '+k+' = '+(a*k)+' 個。',3);}
    const cs=h.sample([3,4,5,6,7,8,9,10,11,12],4),objs=[A,B,C,D],i=cs.indexOf(Math.max(...cs));
    return h.choiceQ('用同樣的杯子裝水：'+objs.map((o,k)=>o+' '+cs[k]+' 杯').join('，')+'。哪一個裝得最多？',objs[i],objs.filter((_,k)=>k!==i),'杯數最多的裝得最多，是'+objs[i]+'。',2);}}
],
g2s2:[
  {unit:'乘法（3、6、7、9）',curriculum:'N-2-6',gen(h){const t=h.ri(0,2),k=h.pick([3,6,7,9]),n=h.ri(2,9);
    if(t===0)return h.calc(k+' × '+n+' = ?',k*n,k+' 的 '+n+' 倍是 '+(k*n)+'。',1,[k*(n+1),k*(n-1),k+n]);
    if(t===1){const [it,u]=h.pick(ITEMS);return h.nmc('一盤有 '+k+' '+u+it+'，'+n+' 盤一共有幾'+u+'？',k*n,k+' × '+n+' = '+(k*n)+'。',2,[k+n]);}
    return h.choiceQ(Array(n).fill(k).join(' + ')+' 可以寫成哪一個乘法算式？',k+' × '+n,[k+' × '+(n+1),k+' + '+n,k+' × '+(n-1)],n+' 個 '+k+'，寫成 '+k+' × '+n+'。',2);}},
  {unit:'九九乘法應用',curriculum:'N-2-7',gen(h){const t=h.ri(0,2),k=h.ri(2,9),n=h.ri(2,9);
    if(t===0)return h.calc(k+' × ( ) = '+(k*n)+'，( ) 裡是多少？',n,'想一想 '+k+' 的乘法：'+k+' × '+n+' = '+(k*n)+'。',2);
    if(t===1)return h.nmc(k+' × '+n+' 比 '+k+' × '+(n-1)+' 多多少？',k,'多 1 個 '+k+'，所以多 '+k+'。',3,[n,1,k*n]);
    const nm=h.pick(NAMES);return h.nmc(nm+'每天看 '+k+' 頁故事書，'+n+' 天一共看了幾頁？',k*n,k+' × '+n+' = '+(k*n)+' 頁。',2,[k+n]);}},
  {unit:'公尺與公分',curriculum:'N-2-11',gen(h){const t=h.ri(0,3);
    if(t===0){const a=h.ri(1,9);return h.nmc(a+' 公尺是幾公分？',a*100,'1 公尺 = 100 公分，'+a+' 公尺 = '+(a*100)+' 公分。',1,[a*10,a*1000]);}
    if(t===1){const a=h.ri(1,5),b=h.ri(1,99);return h.calc(a+' 公尺 '+b+' 公分是幾公分？',a*100+b,a+' 公尺 = '+(a*100)+' 公分，加 '+b+' 公分 = '+(a*100+b)+' 公分。',2,[a*10+b,a+b]);}
    if(t===2){const n=h.ri(101,599),m=Math.floor(n/100),c=n%100;if(!c)return null;return h.choiceQ(n+' 公分是幾公尺幾公分？',m+' 公尺 '+c+' 公分',[(m+1)+' 公尺 '+c+' 公分',m+' 公尺 '+(c+10)+' 公分',c+' 公尺 '+m+' 公分',(m*10)+' 公尺 '+(n%10)+' 公分'],'100 公分 = 1 公尺，'+n+' 公分 = '+m+' 公尺 '+c+' 公分。',2);}
    const a=h.ri(1,3),b=h.ri(10,60),c=h.ri(10,39);return h.choiceQ(a+' 公尺 '+b+' 公分 + '+c+' 公分 = ?',a+' 公尺 '+(b+c)+' 公分',[a+' 公尺 '+(b+c+10)+' 公分',(a+1)+' 公尺 '+(b+c)+' 公分',a+' 公尺 '+Math.abs(b-c)+' 公分',(a+c)+' 公尺 '+b+' 公分'],'公分和公分相加：'+b+' + '+c+' = '+(b+c)+'。',3);}},
  {unit:'年月日',curriculum:'N-2-14',gen(h){const t=h.ri(0,2);
    if(t===0){const d=h.ri(0,6),k=h.ri(2,20),ans='星期'+WEEK[(d+k)%7];return h.choiceQ('今天是星期'+WEEK[d]+'，再過 '+k+' 天是星期幾？',ans,WEEK.map(w=>'星期'+w).filter(x=>x!==ans).sort(()=>h.rng()-.5),'一星期 7 天，'+k+' 天後，往後數 '+(k%7)+' 天是'+ans+'。',3);}
    if(t===1){const toDays=h.rng()<.5,k=h.ri(2,9);return toDays?h.nmc(k+' 個星期是幾天？',k*7,'一星期 7 天，7 × '+k+' = '+(k*7)+' 天。',2,[k*5]):h.nmc((k*7)+' 天是幾個星期？',k,'7 天是 1 星期，'+(k*7)+' ÷ 7 = '+k+'。',2);}
    const m=h.ri(1,12),days=[31,28,31,30,31,30,31,31,30,31,30,31][m-1];return h.choiceQ(m+' 月有幾天？（不是閏年）',days,[31,30,28,29],'大月 31 天：1、3、5、7、8、10、12 月；小月 30 天：4、6、9、11 月；平年 2 月 28 天。',2);}},
  {unit:'分裝與平分',curriculum:'N-2-9',gen(h){const t=h.ri(0,1),k=h.ri(2,9),n=h.ri(2,9),[it,u]=h.pick(ITEMS);
    if(t===0)return h.nmc('有 '+(k*n)+' '+u+it+'，平分給 '+k+' 個人，每人分到幾'+u+'？',n,'想 '+k+' × ? = '+(k*n)+'，每人 '+n+' '+u+'。',2,[k,k*n-k]);
    return h.nmc('有 '+(k*n)+' '+u+it+'，每 '+k+' '+u+'裝成一袋，可以裝成幾袋？',n,k+' × '+n+' = '+(k*n)+'，可以裝 '+n+' 袋。',2,[k]);}},
  {unit:'認識分數',curriculum:'N-2-10',gen(h){const t=h.ri(0,2);
    if(t===0){const k=h.ri(2,12),o=h.pick(['披薩','蛋糕','西瓜','巧克力','紙','吐司']);return h.choiceQ('把一個'+o+'平分成 '+k+' 份，1 份是這個'+o+'的幾分之幾？','1/'+k,['1/'+(k+1),'1/'+(k-1||13),String(k)],'平分成 '+k+' 份，1 份是 '+k+' 分之 1，寫成 1/'+k+'。',1);}
    if(t===1){const ds=h.sample([2,3,4,5,6,7,8,9,10],4),big=h.rng()<.5,a=big?Math.min(...ds):Math.max(...ds);return h.choiceQ('下面哪一個分數最'+(big?'大':'小')+'？','1/'+a,ds.filter(d=>d!==a).map(d=>'1/'+d),'分子都是 1 時，分母越小，分數越大。',3);}
    const k=h.pick([2,3,4,5]),n=k*h.ri(2,6),[it,u]=h.pick(ITEMS);return h.nmc(n+' '+u+it+'平分成 '+k+' 份，1/'+k+' 是幾'+u+'？',n/k,n+' 平分成 '+k+' 份，每份 '+(n/k)+' '+u+'。',3,[k]);}},
  {unit:'加減應用',curriculum:'N-2-3',gen(h){const t=h.ri(0,2),nm=h.pick(NAMES),[it,u]=h.pick(ITEMS);
    if(t===0){const a=h.ri(30,90),b=h.ri(10,50),c=h.ri(5,a+b-5);return h.nmc(nm+'有 '+a+' '+u+it+'，又買了 '+b+' '+u+'，再送給朋友 '+c+' '+u+'，現在有幾'+u+'？',a+b-c,a+' + '+b+' - '+c+' = '+(a+b-c)+'。',3,[a+b+c,a-b+c]);}
    if(t===1){const a=h.ri(200,800),b=h.ri(100,999-a);return h.calc(a+' + '+b+' = ?',a+b,'從個位加起，滿十進一，答案 '+(a+b)+'。',2,[a+b-10,a+b-100]);}
    const a=h.ri(300,999),b=h.ri(101,a-1);return h.calc(a+' - '+b+' = ?',a-b,'從個位減起，不夠減就借位，答案 '+(a-b)+'。',2,[a-b+10,a-b+100]);}},
  {unit:'錢幣計算',curriculum:'N-2-4',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(1,9),b=h.ri(0,9),c=h.ri(0,9);return h.calc(a+' 張 100 元、'+b+' 個 10 元和 '+c+' 個 1 元，一共幾元？',a*100+b*10+c,'100 × '+a+' + 10 × '+b+' + '+c+' = '+(a*100+b*10+c)+' 元。',2);}
    if(t===1){const pay=h.pick([500,1000]),x=h.ri(120,pay-10),[it]=h.pick(ITEMS);return h.nmc('買一盒 '+x+' 元的'+it+'，付了 '+pay+' 元，可以找回幾元？',pay-x,pay+' - '+x+' = '+(pay-x)+' 元。',3);}
    const k=h.ri(2,9),c=h.pick([50,100]);return h.nmc(k+' 個 '+c+' 元是幾元？',k*c,c+' × '+k+' = '+(k*c)+' 元。',1);}}
]
};
