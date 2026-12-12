/* 數學五、六年級的單元與出題模板。圓周率一律用 3.14。 */
'use strict';
const {NAMES,ITEMS}=require('./lib');
const divisors=n=>{const r=[];for(let i=1;i<=n;i++)if(n%i===0)r.push(i);return r;};
/* 分數選擇題的錯誤選項：常見的算錯方式 */
const fracWrongs=(h,n,d,extra)=>extra.concat([[n+1,d],[n,d+1],[d,n],[n*2,d],[n+d,d]]).filter(([a,b])=>a>0&&b>0).map(([a,b])=>h.frac(a,b));

module.exports={
g5s1:[
  {unit:'因數與倍數',curriculum:'N-5-3',gen(h){const t=h.ri(0,2);
    if(t===0){const n=h.pick([12,16,18,20,24,28,30,32,36,40,42,45,48,54,56,60,63,64,72,80,84,90,96]),ds=divisors(n),f=h.pick(ds.filter(x=>x>1&&x<n)),non=Array.from({length:n},(_,i)=>i+2).filter(x=>n%x&&x<n);
      return h.choiceQ('下面哪一個數是 '+n+' 的因數？',f,h.sample(non,3),n+' ÷ '+f+' = '+(n/f)+'，可以整除，所以 '+f+' 是 '+n+' 的因數。',2);}
    if(t===1){const n=h.ri(6,60),c=divisors(n).length;return h.nmc(n+' 有幾個因數？',c,n+' 的因數有：'+divisors(n).join('、')+'，共 '+c+' 個。',3,[c+2,c-1]);}
    const k=h.ri(3,15),m=k*h.ri(3,9),non=[m+1,m-1,m+2,m+k-1].filter(x=>x%k);return h.choiceQ('下面哪一個數是 '+k+' 的倍數？',m,non,m+' ÷ '+k+' = '+(m/k)+'，所以 '+m+' 是 '+k+' 的倍數。',2);}},
  {unit:'公因數與公倍數',curriculum:'N-5-4',gen(h){const t=h.ri(0,2);
    if(t===0){const g=h.ri(2,12),a=g*h.ri(2,7),b=g*h.ri(2,7);if(a===b)return null;const G=h.gcd(a,b);return h.nmc(a+' 和 '+b+' 的最大公因數是多少？',G,a+' 和 '+b+' 都能被 '+G+' 整除，而且 '+G+' 是最大的。',3,[G/2|0||G+1,G*2,a*b/G]);}
    if(t===1){const a=h.ri(2,15),b=h.ri(2,15);if(a===b)return null;const L=h.lcm(a,b);return h.nmc(a+' 和 '+b+' 的最小公倍數是多少？',L,L+' 是 '+a+' 和 '+b+' 共同的倍數中最小的。',3,[a*b===L?L+a:a*b,h.gcd(a,b),L*2]);}
    const a=h.ri(2,6)*h.ri(1,4),b=h.ri(3,9)*h.ri(1,3);if(a===b)return null;const L=h.lcm(a,b);return h.nmc('甲燈每 '+a+' 秒閃一次，乙燈每 '+b+' 秒閃一次。兩燈同時閃過後，至少再過幾秒會再同時閃？',L,'求 '+a+' 和 '+b+' 的最小公倍數：'+L+' 秒。',3,[a*b===L?L*2:a*b,a+b]);}},
  {unit:'擴分與約分',curriculum:'N-5-5',gen(h){const t=h.ri(0,2);
    if(t===0){const d=h.ri(3,12),n=h.ri(1,d-1),k=h.ri(2,6);if(h.gcd(n,d)>1)return null;return h.choiceQ('把 '+(n*k)+'/'+(d*k)+' 約成最簡分數是多少？',n+'/'+d,[(n*k/2|0||n+1)+'/'+(d*k/2|0),(n+1)+'/'+d,n+'/'+(d+1),d+'/'+n],'分子分母同除以 '+k+'，得 '+n+'/'+d+'。',2);}
    if(t===1){const d=h.ri(2,9),n=h.ri(1,d-1),k=h.ri(2,6);return h.calc(n+'/'+d+' = ( )/'+(d*k)+'，( ) 裡是多少？',n*k,'分母乘 '+k+'，分子也要乘 '+k+'：'+n+' × '+k+' = '+(n*k)+'。',2,[n+k,n*k+1]);}
    const d=h.ri(3,9),n=h.ri(1,d-1),ks=h.sample([2,3,4,5,6],3),ok=(n*ks[0])+'/'+(d*ks[0]);return h.choiceQ('下面哪一個分數和 '+n+'/'+d+' 一樣大？',ok,[(n*ks[1]+1)+'/'+(d*ks[1]),(n*ks[2])+'/'+(d*ks[2]+1),(n+ks[1])+'/'+(d+ks[1])],'分子分母同乘 '+ks[0]+'：'+ok+'。',2);}},
  {unit:'異分母分數加減',curriculum:'N-5-6',gen(h){const t=h.ri(0,1),b=h.ri(2,8),d=h.ri(2,9);if(b===d)return null;const a=h.ri(1,b-1),c=h.ri(1,d-1),L=h.lcm(b,d);if(h.gcd(a,b)>1||h.gcd(c,d)>1)return null;
    if(t===0){const n=a*d+c*b,D=b*d;return h.choiceQ(a+'/'+b+' + '+c+'/'+d+' = ?',h.frac(n,D),fracWrongs(h,n,D,[[a+c,b+d],[a+c,L]]),'先通分成分母 '+L+'：'+(a*L/b)+'/'+L+' + '+(c*L/d)+'/'+L+' = '+h.frac(n,D)+'。',3);}
    const n=a*d-c*b,D=b*d;if(n<=0)return null;return h.choiceQ(a+'/'+b+' - '+c+'/'+d+' = ?',h.frac(n,D),fracWrongs(h,n,D,[[Math.abs(a-c)||1,Math.abs(b-d)||1],[a*d+c*b,D]]),'先通分成分母 '+L+'：'+(a*L/b)+'/'+L+' - '+(c*L/d)+'/'+L+' = '+h.frac(n,D)+'。',3);}},
  {unit:'多邊形面積',curriculum:'S-5-2',gen(h){const t=h.ri(0,2),b=h.ri(4,30),ht=h.ri(3,20);
    if(t===0)return h.nmc('平行四邊形的底是 '+b+' 公分、高是 '+ht+' 公分，面積是幾平方公分？',b*ht,'平行四邊形面積 = 底 × 高 = '+(b*ht)+' 平方公分。',2,[b*ht/2,(b+ht)*2]);
    if(t===1){if((b*ht)%2)return null;return h.nmc('三角形的底是 '+b+' 公分、高是 '+ht+' 公分，面積是幾平方公分？',b*ht/2,'三角形面積 = 底 × 高 ÷ 2 = '+(b*ht/2)+' 平方公分。',2,[b*ht,b+ht]);}
    const up=h.ri(2,b-1);if(((up+b)*ht)%2)return null;return h.nmc('梯形的上底 '+up+' 公分、下底 '+b+' 公分、高 '+ht+' 公分，面積是幾平方公分？',(up+b)*ht/2,'梯形面積 = (上底 + 下底) × 高 ÷ 2 = ('+up+' + '+b+') × '+ht+' ÷ 2 = '+((up+b)*ht/2)+'。',3,[(up+b)*ht,up*b*ht/2]);}},
  {unit:'小數乘法',curriculum:'N-5-8',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(11,99),b=h.ri(2,9);return h.calc(h.dec(a/10)+' × '+h.dec(b/10)+' = ?',a*b/100,a+' × '+b+' = '+(a*b)+'，共兩位小數，答案 '+h.dec(a*b/100)+'。',3,[a*b/10,a*b/1000]);}
    if(t===1){const a=h.ri(11,99),b=h.ri(11,49);return h.calc(h.dec(a/10)+' × '+h.dec(b/10)+' = ?',a*b/100,a+' × '+b+' = '+(a*b)+'，共兩位小數，答案 '+h.dec(a*b/100)+'。',3,[a*b/10,a*b/1000]);}
    const a=h.ri(101,999),k=h.pick([10,100,1000]);return h.calc(h.dec(a/100)+' × '+k+' = ?',a*k/100,'乘以 '+k+'，小數點往右移 '+(String(k).length-1)+' 位，答案 '+h.dec(a*k/100)+'。',2,[a*k/1000,a*k/10]);}},
  {unit:'簡便計算',curriculum:'R-5-1',gen(h){const t=h.ri(0,3);
    if(t===0){const p=h.pick([[25,4],[125,8],[50,2],[20,5]]),c=h.ri(3,39);return h.calc(p[0]+' × '+c+' × '+p[1]+' = ?',p[0]*p[1]*c,'先算 '+p[0]+' × '+p[1]+' = '+(p[0]*p[1])+'，再乘 '+c+'。',2,[p[0]*c+p[1]]);}
    if(t===1){const a=h.ri(11,89),k=h.ri(2,9);return h.calc('('+a+' + '+(100-a)+') × '+k+' = ?',100*k,'括號裡是 100，100 × '+k+' = '+(100*k)+'。',2,[a+(100-a)*k]);}
    if(t===2){const k=h.ri(3,49);return h.calc('99 × '+k+' = ?',99*k,'99 × '+k+' = 100 × '+k+' - '+k+' = '+(99*k)+'。',3,[99*k+k,100*k]);}
    const a=h.ri(12,48),b=h.ri(11,89),c=100-b;return h.calc(a+' × '+b+' + '+a+' × '+c+' = ?',a*100,'提出共同的 '+a+'：'+a+' × ('+b+' + '+c+') = '+a+' × 100 = '+(a*100)+'。',3,[a*b+c]);}},
  {unit:'線對稱',curriculum:'S-5-4',gen(h){const t=h.ri(0,2);
    if(t===0){const q=h.pick([['正方形',4],['長方形',2],['正三角形',3],['等腰三角形',1],['菱形',2],['正五邊形',5],['正六邊形',6],['平行四邊形（不是長方形或菱形）',0],['正八邊形',8]]);
      return h.choiceQ(q[0]+'有幾條對稱軸？',q[1],[0,1,2,3,4,5,6,8].filter(x=>x!==q[1]).slice(h.ri(0,3)),q[0]+'有 '+q[1]+' 條對稱軸。',2);}
    if(t===1){const d=h.ri(2,20);return h.nmc('線對稱圖形上，A 點到對稱軸的距離是 '+d+' 公分，A 的對稱點到對稱軸的距離是幾公分？',d,'對稱點到對稱軸的距離相等，都是 '+d+' 公分。',2,[d*2]);}
    const d=h.ri(2,20)*2;return h.nmc('線對稱圖形上，A 點和它的對稱點相距 '+d+' 公分，A 點到對稱軸的距離是幾公分？',d/2,'對稱軸在正中間，'+d+' ÷ 2 = '+(d/2)+' 公分。',3,[d]);}}
],
g5s2:[
  {unit:'分數乘法',curriculum:'N-5-7',gen(h){const t=h.ri(0,2),d=h.ri(2,9),n=h.ri(1,d-1);
    if(t===0){const k=h.ri(2,12);return h.choiceQ(n+'/'+d+' × '+k+' = ?',h.frac(n*k,d),fracWrongs(h,n*k,d,[[n,d*k],[n+k,d]]),'分子乘 '+k+'：'+(n*k)+'/'+d+' = '+h.frac(n*k,d)+'。',2);}
    if(h.gcd(n,d)>1)return null;
    if(t===1){const d2=h.ri(2,9),n2=h.ri(1,d2-1);if(h.gcd(n2,d2)>1)return null;return h.choiceQ(n+'/'+d+' × '+n2+'/'+d2+' = ?',h.frac(n*n2,d*d2),fracWrongs(h,n*n2,d*d2,[[n+n2,d+d2],[n*d2,d*n2]]),'分子乘分子、分母乘分母：'+(n*n2)+'/'+(d*d2)+' = '+h.frac(n*n2,d*d2)+'。',3);}
    const L=d*h.ri(2,9);return h.calc('一條繩子長 '+L+' 公尺，用掉了 '+n+'/'+d+'，用掉幾公尺？',L*n/d,L+' × '+n+'/'+d+' = '+(L*n/d)+' 公尺。',3,[L/d,L-L*n/d]);}},
  {unit:'小數除以整數',curriculum:'N-5-9',gen(h){const t=h.ri(0,1),k=h.ri(2,9),q=h.ri(11,99);
    if(t===0)return h.calc(h.dec(k*q/10)+' ÷ '+k+' = ?',q/10,(k*q)+' ÷ '+k+' = '+q+'，被除數有一位小數，答案 '+h.dec(q/10)+'。',2,[q,q/100]);
    const nm=h.pick(NAMES);return h.nmc(nm+'把 '+h.dec(k*q/10)+' 公升的果汁平分成 '+k+' 杯，每杯幾公升？',q/10,h.dec(k*q/10)+' ÷ '+k+' = '+h.dec(q/10)+' 公升。',2,[q/100,q]);}},
  {unit:'長方體與正方體體積',curriculum:'S-5-5',gen(h){const t=h.ri(0,2),a=h.ri(2,15),b=h.ri(2,12),c=h.ri(2,10);
    if(t===0)return h.nmc('長方體長 '+a+' 公分、寬 '+b+' 公分、高 '+c+' 公分，體積是幾立方公分？',a*b*c,'長 × 寬 × 高 = '+(a*b*c)+' 立方公分。',2,[a*b+c,(a*b+b*c+a*c)*2]);
    if(t===1)return h.nmc('正方體邊長 '+a+' 公分，體積是幾立方公分？',a*a*a,a+' × '+a+' × '+a+' = '+(a*a*a)+' 立方公分。',2,[a*a,a*a*6]);
    return h.nmc('長方體的體積是 '+(a*b*c)+' 立方公分，底面長 '+a+' 公分、寬 '+b+' 公分，高是幾公分？',c,'高 = 體積 ÷ (長 × 寬) = '+(a*b*c)+' ÷ '+(a*b)+' = '+c+'。',3,[a*b,c+1]);}},
  {unit:'容積與容量',curriculum:'N-5-13',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(1,9);return h.nmc(a+' 公升是幾立方公分？',a*1000,'1 公升 = 1000 立方公分。',1,[a*100]);}
    if(t===1){const a=h.ri(2,6)*10,b=h.ri(2,5)*10,c=h.ri(1,5)*10,v=a*b*c;return h.calc('水箱裡面長 '+a+' 公分、寬 '+b+' 公分、高 '+c+' 公分，裝滿水是幾公升？',v/1000,a+' × '+b+' × '+c+' = '+v+' 立方公分 = '+h.dec(v/1000)+' 公升。',3,[v/100,v]);}
    const a=h.ri(2,5)*10,b=h.ri(2,5)*10,c=h.ri(2,9);return h.nmc('長 '+a+' 公分、寬 '+b+' 公分的水族箱，放入石頭後水面上升 '+c+' 公分，石頭的體積是幾立方公分？',a*b*c,'上升的水的體積 = 石頭的體積 = '+a+' × '+b+' × '+c+' = '+(a*b*c)+'。',3,[a*b,a+b+c]);}},
  {unit:'時間的乘除',curriculum:'N-5-14',gen(h){const t=h.ri(0,1);
    if(t===0){const m=h.ri(15,55),k=h.ri(3,7),tot=m*k,nm=h.pick(NAMES);return h.choiceQ(nm+'每天練琴 '+m+' 分鐘，'+k+' 天一共練了幾小時幾分？',Math.floor(tot/60)+' 小時 '+(tot%60)+' 分',[Math.floor(tot/100)+' 小時 '+(tot%100)+' 分',(Math.floor(tot/60)+1)+' 小時 '+(tot%60)+' 分',Math.floor(tot/60)+' 小時 '+((tot%60+10)%60)+' 分',k+' 小時 '+m+' 分'],m+' × '+k+' = '+tot+' 分 = '+Math.floor(tot/60)+' 小時 '+(tot%60)+' 分。',3);}
    const k=h.ri(2,6),per=h.ri(20,80),tot=per*k;return h.nmc(Math.floor(tot/60)+' 小時 '+(tot%60)+' 分平分成 '+k+' 段，每段是幾分鐘？',per,'先化成 '+tot+' 分，'+tot+' ÷ '+k+' = '+per+' 分。',3,[per+10,Math.round((Math.floor(tot/60)*100+tot%60)/k)]);}},
  {unit:'百分率',curriculum:'N-5-10',gen(h){const t=h.ri(0,2);
    if(t===0){const tot=h.pick([20,25,40,50]),p=h.ri(1,tot-1),pct=p*100/tot;return h.choiceQ('班上 '+tot+' 人中有 '+p+' 人戴眼鏡，戴眼鏡的人佔全班的百分之幾？',pct+'%',[(pct+5)+'%',p+'%',(100-pct)+'%',(pct*2>100?pct/2:pct*2)+'%'],p+' ÷ '+tot+' = '+h.dec(p/tot)+' = '+pct+'%。',2);}
    if(t===1){const v=h.ri(1,99);return h.choiceQ(h.dec(v/100)+' 化成百分率是多少？',v+'%',[(v/10)+'%',(v*10)+'%',h.dec(v/100)+'%',(v+1)+'%'],'乘以 100：'+h.dec(v/100)+' = '+v+'%。',2);}
    const p=h.ri(4,30)*50,off=h.pick([9,8,75,7,6,5]),r=off>10?off/100:off/10;return h.nmc('一件衣服原價 '+p+' 元，打'+(off===75?'七五':['','','','','','五','六','七','八','九'][off])+'折後是幾元？',p*r,'打'+(off===75?'七五':off)+'折就是乘以 '+r+'：'+p+' × '+r+' = '+h.dec(p*r)+' 元。',3,[p*(1-r),p-off*10]);}},
  {unit:'未知數',curriculum:'R-5-3',gen(h){const t=h.ri(0,3),x=h.ri(5,99);
    if(t===0){const a=h.ri(10,99);return h.calc('□ + '+a+' = '+(x+a)+'，□ 是多少？',x,'□ = '+(x+a)+' - '+a+' = '+x+'。',2,[x+2*a]);}
    if(t===1){const a=h.ri(10,99);return h.calc('□ - '+a+' = '+x+'，□ 是多少？',x+a,'□ = '+x+' + '+a+' = '+(x+a)+'。',2,[Math.abs(x-a)]);}
    if(t===2){const k=h.ri(2,12),y=h.ri(3,30);return h.calc('□ × '+k+' = '+(k*y)+'，□ 是多少？',y,'□ = '+(k*y)+' ÷ '+k+' = '+y+'。',2,[k*y*k]);}
    const nm=h.pick(NAMES),p=h.ri(10,60),k=h.ri(2,6),left=h.ri(5,50);return h.nmc(nm+'帶了一些錢，買了 '+k+' 本 '+p+' 元的書，還剩 '+left+' 元。'+nm+'原來帶了幾元？',p*k+left,'□ - '+p+' × '+k+' = '+left+'，□ = '+(p*k)+' + '+left+' = '+(p*k+left)+'。',3,[p*k-left,p+left]);}},
  {unit:'柱體與錐體',curriculum:'S-5-7',gen(h){const n=h.ri(3,8),names=['','','','三','四','五','六','七','八'],isPrism=h.rng()<.5,kind=names[n]+'角'+(isPrism?'柱':'錐'),attr=h.pick(['面','頂點','邊']);
    const v=isPrism?{面:n+2,頂點:2*n,邊:3*n}[attr]:{面:n+1,頂點:n+1,邊:2*n}[attr];
    const why=isPrism?'角柱有 2 個底面和 '+n+' 個側面，共 '+(n+2)+' 個面；頂點 '+(2*n)+' 個；邊 '+(3*n)+' 條。':'角錐有 1 個底面和 '+n+' 個側面，共 '+(n+1)+' 個面；頂點 '+(n+1)+' 個；邊 '+(2*n)+' 條。';
    return h.nmc(kind+'有幾個'+attr+'？',v,why,2,[n,n+2,n+1,2*n,3*n]);}}
],
g6s1:[
  {unit:'分數除法',curriculum:'N-6-4',gen(h){const t=h.ri(0,2),d=h.ri(2,9),n=h.ri(1,d-1);
    if(h.gcd(n,d)>1)return null;
    if(t===0){const d2=h.ri(2,9),n2=h.ri(1,d2-1);if(h.gcd(n2,d2)>1)return null;return h.choiceQ(n+'/'+d+' ÷ '+n2+'/'+d2+' = ?',h.frac(n*d2,d*n2),fracWrongs(h,n*d2,d*n2,[[n*n2,d*d2]]),'除以一個分數等於乘以它的倒數：'+n+'/'+d+' × '+d2+'/'+n2+' = '+h.frac(n*d2,d*n2)+'。',3);}
    if(t===1){const k=h.ri(2,12);return h.choiceQ(k+' ÷ '+n+'/'+d+' = ?',h.frac(k*d,n),fracWrongs(h,k*d,n,[[k*n,d]]),k+' × '+d+'/'+n+' = '+h.frac(k*d,n)+'。',3);}
    const per=h.pick([[1,2],[1,3],[1,4],[3,4],[2,3],[1,5]]),k=h.ri(2,12)*per[0],L=k*per[1]/per[0];if(!Number.isInteger(k/per[0]))return null;
    return h.nmc(k+' 公升的牛奶，每 '+per[0]+'/'+per[1]+' 公升裝一瓶，可以裝幾瓶？',L,k+' ÷ '+per[0]+'/'+per[1]+' = '+k+' × '+per[1]+'/'+per[0]+' = '+L+' 瓶。',3,[k*per[0]/per[1]||k+1,k]);}},
  {unit:'小數除法',curriculum:'N-6-5',gen(h){const t=h.ri(0,1),b=h.ri(2,9),q=h.ri(2,40);
    if(t===0){const a=b*q;return h.calc(h.dec(a/10)+' ÷ '+h.dec(b/10)+' = ?',q,'被除數和除數同時乘以 10：'+a+' ÷ '+b+' = '+q+'。',3,[q/10,q*10]);}
    const a=b*q;return h.calc(h.dec(a/100)+' ÷ '+h.dec(b/10)+' = ?',q/10,'同時乘以 10：'+h.dec(a/10)+' ÷ '+b+' = '+h.dec(q/10)+'。',3,[q,q/100]);}},
  {unit:'公因數與公倍數應用',curriculum:'N-6-1',gen(h){const t=h.ri(0,1);
    if(t===0){const g=h.ri(3,12),a=g*h.ri(2,6),b=g*h.ri(2,6);if(a===b)return null;const G=h.gcd(a,b);
      return h.nmc('有 '+a+' 顆糖果和 '+b+' 塊餅乾，要平分給一些小朋友，都剛好分完，最多可以分給幾個人？',G,'求 '+a+' 和 '+b+' 的最大公因數：'+G+'。',3,[a+b,h.lcm(a,b),G*2]);}
    const a=h.ri(2,6)*h.pick([3,4,5]),b=h.ri(2,6)*h.pick([2,3,6]);if(a===b)return null;const L=h.lcm(a,b);
    return h.nmc('兩路公車同時從總站出發，一路每 '+a+' 分鐘一班，另一路每 '+b+' 分鐘一班，至少再過幾分鐘會再一起出發？',L,'求 '+a+' 和 '+b+' 的最小公倍數：'+L+' 分鐘。',3,[a*b===L?L*2:a*b,a+b,h.gcd(a,b)]);}},
  {unit:'比與比值',curriculum:'N-6-7',gen(h){const t=h.ri(0,2);
    if(t===0){const a=h.ri(1,12),b=h.ri(2,12);if(a===b)return null;return h.choiceQ(a+' : '+b+' 的比值是多少？',h.frac(a,b),[h.frac(b,a),h.frac(a+1,b),h.frac(a,b+1),h.frac(a*2,b+1)],'比值 = 前項 ÷ 後項 = '+a+' ÷ '+b+' = '+h.frac(a,b)+'。',2);}
    if(t===1){const a=h.ri(1,9),b=h.ri(1,9),k=h.ri(2,9);if(a===b||h.gcd(a,b)>1)return null;return h.choiceQ((a*k)+' : '+(b*k)+' 化成最簡整數比是多少？',a+' : '+b,[b+' : '+a,(a+1)+' : '+b,a+' : '+(b+1),(a*2)+' : '+b],'前後項同除以 '+k+'，得 '+a+' : '+b+'。',2);}
    const a=h.ri(1,7),b=h.ri(1,7),k=h.ri(2,9);if(a===b)return null;return h.nmc('班上男生和女生的人數比是 '+a+' : '+b+'，男生有 '+(a*k)+' 人，女生有幾人？',b*k,'1 份是 '+(a*k)+' ÷ '+a+' = '+k+' 人，女生 '+b+' 份 = '+(b*k)+' 人。',3,[a*k+b,(a+b)*k]);}},
  {unit:'圓周長',curriculum:'S-6-2',gen(h){const t=h.ri(0,2),r=h.ri(1,20);
    if(t===0)return h.calc('直徑 '+(r*2)+' 公分的圓，圓周長是幾公分？（圓周率用 3.14）',r*2*3.14,'圓周長 = 直徑 × 3.14 = '+(r*2)+' × 3.14 = '+h.dec(r*2*3.14)+'。',2,[r*3.14,r*r*3.14]);
    if(t===1)return h.calc('半徑 '+r+' 公分的圓，圓周長是幾公分？（圓周率用 3.14）',r*2*3.14,'圓周長 = 半徑 × 2 × 3.14 = '+h.dec(r*2*3.14)+'。',2,[r*3.14,r*r*3.14]);
    return h.calc('圓周長是 '+h.dec(r*2*3.14)+' 公分，直徑是幾公分？（圓周率用 3.14）',r*2,'直徑 = 圓周長 ÷ 3.14 = '+(r*2)+' 公分。',3,[r,r*4]);}},
  {unit:'圓面積',curriculum:'S-6-2',gen(h){const t=h.ri(0,2),r=h.ri(1,20);
    if(t===0)return h.calc('半徑 '+r+' 公分的圓，面積是幾平方公分？（圓周率用 3.14）',r*r*3.14,'圓面積 = 半徑 × 半徑 × 3.14 = '+r+' × '+r+' × 3.14 = '+h.dec(r*r*3.14)+'。',2,[r*2*3.14,r*3.14]);
    if(t===1)return h.calc('直徑 '+(r*2)+' 公分的圓，面積是幾平方公分？（圓周率用 3.14）',r*r*3.14,'半徑是 '+r+' 公分，'+r+' × '+r+' × 3.14 = '+h.dec(r*r*3.14)+'。',3,[r*2*r*2*3.14,r*2*3.14]);
    const rr=r*2;return h.calc('半徑 '+rr+' 公分的半圓，面積是幾平方公分？（圓周率用 3.14）',rr*rr*3.14/2,rr+' × '+rr+' × 3.14 ÷ 2 = '+h.dec(rr*rr*3.14/2)+'。',3,[rr*rr*3.14,rr*3.14]);}},
  {unit:'縮圖與比例尺',curriculum:'S-6-1',gen(h){const t=h.ri(0,2);
    if(t===0){const s=h.pick([100,500,1000,2000,5000]),c=h.ri(2,15),m=c*s/100;return h.nmc('比例尺 1 : '+s+' 的地圖上，兩地相距 '+c+' 公分，實際相距幾公尺？',m,c+' × '+s+' = '+(c*s)+' 公分 = '+h.dec(m)+' 公尺。',3,[c*s,m*10]);}
    if(t===1){const s=h.pick([10000,50000,100000]),c=h.ri(2,12),km=c*s/100000;return h.calc('比例尺 1 : '+s+' 的地圖上，兩地相距 '+c+' 公分，實際相距幾公里？',km,c+' × '+s+' = '+(c*s)+' 公分 = '+h.dec(km)+' 公里。',3,[km*10,km/10]);}
    const k=h.ri(2,5),a=h.ri(2,9);return h.nmc('把邊長 '+a+' 公分的正方形放大成 '+k+' 倍的放大圖，放大圖的邊長是幾公分？',a*k,a+' × '+k+' = '+(a*k)+' 公分。',2,[a*k*k,a+k]);}},
  {unit:'等量公理',curriculum:'R-6-2',gen(h){const t=h.ri(0,2);
    if(t===0){const k=h.ri(2,9),x=h.ri(2,20),b=h.ri(1,30);return h.calc(k+' × x + '+b+' = '+(k*x+b)+'，x 是多少？',x,'兩邊同減 '+b+'：'+k+' × x = '+(k*x)+'，兩邊同除以 '+k+'：x = '+x+'。',3,[(k*x+b)/k|0,x+b]);}
    if(t===1){const k=h.ri(2,9),x=h.ri(11,99)/10;return h.calc('x × '+k+' = '+h.dec(k*x)+'，x 是多少？',x,'兩邊同除以 '+k+'：x = '+h.dec(x)+'。',3,[x*10,k*x*k]);}
    const p=h.ri(15,90),nm=h.pick(NAMES);return h.choiceQ(nm+'有 x 元，買了一枝 '+p+' 元的筆，剩下的錢可以怎麼表示？','x - '+p+' 元',['x + '+p+' 元',p+' - x 元','x × '+p+' 元','x ÷ '+p+' 元'],'用掉 '+p+' 元，剩下 x - '+p+' 元。',2);}}
],
g6s2:[
  {unit:'速率',curriculum:'N-6-9',gen(h){const t=h.ri(0,3);
    if(t===0){const v=h.ri(4,12)*10,hr=h.ri(2,6);return h.nmc('汽車的時速是 '+v+' 公里，'+hr+' 小時可以行駛幾公里？',v*hr,'距離 = 速率 × 時間 = '+v+' × '+hr+' = '+(v*hr)+' 公里。',2,[v+hr,v*hr/2]);}
    if(t===1){const v=h.ri(3,15)*10,hr=h.ri(2,6);return h.nmc('火車 '+hr+' 小時行駛 '+(v*hr)+' 公里，時速是幾公里？',v,'速率 = 距離 ÷ 時間 = '+(v*hr)+' ÷ '+hr+' = '+v+'。',2,[v*hr*hr,v+10]);}
    if(t===2){const v=h.ri(2,9)*100,d=v*h.ri(2,9);return h.nmc('分速 '+v+' 公尺，走 '+d+' 公尺要幾分鐘？',d/v,'時間 = 距離 ÷ 速率 = '+d+' ÷ '+v+' = '+(d/v)+' 分。',2,[d/v*60,d/v+1]);}
    const m=h.ri(5,30)*10;return h.nmc('分速 '+m+' 公尺，等於時速幾公里？',m*60/1000,m+' × 60 = '+(m*60)+' 公尺 = '+h.dec(m*60/1000)+' 公里，時速 '+h.dec(m*60/1000)+' 公里。',3,[m*60,m/1000*60*10]);}},
  {unit:'正比',curriculum:'R-6-4',gen(h){const t=h.ri(0,2),p=h.ri(5,60),x=h.ri(3,20),[it,u]=h.pick(ITEMS);
    if(t===0)return h.nmc('一'+u+it+' '+p+' 元，總價 y 和數量 x 成正比。當 x = '+x+' 時，y 是多少？',p*x,'y = '+p+' × x = '+p+' × '+x+' = '+(p*x)+'。',2,[p+x,p*(x+1)]);
    if(t===1)return h.choiceQ('一'+u+it+' '+p+' 元，買 x '+u+'的總價是 y 元，y 和 x 的關係式是什麼？','y = '+p+' × x',['y = '+p+' + x','x = '+p+' × y','y = '+p+' ÷ x','y = x - '+p],'總價 = 單價 × 數量，所以 y = '+p+' × x。',2);
    const k=h.ri(2,9),a=h.ri(2,9),b=h.ri(2,12);if(a===b)return null;return h.nmc('y 和 x 成正比，x = '+a+' 時 y = '+(k*a)+'。當 x = '+b+' 時，y 是多少？',k*b,'y ÷ x 固定是 '+k+'，所以 y = '+k+' × '+b+' = '+(k*b)+'。',3,[k*a+b-a,k*b+k]);}},
  {unit:'圓柱體積',curriculum:'S-6-3',gen(h){const t=h.ri(0,1),r=h.ri(1,10),ht=h.ri(2,20);
    if(t===0)return h.calc('圓柱的底面半徑 '+r+' 公分、高 '+ht+' 公分，體積是幾立方公分？（圓周率用 3.14）',r*r*3.14*ht,'底面積 × 高 = '+r+' × '+r+' × 3.14 × '+ht+' = '+h.dec(r*r*3.14*ht)+'。',3,[r*2*3.14*ht,r*r*3.14]);
    const base=h.ri(5,60)*2;return h.nmc('柱體的底面積是 '+base+' 平方公分、高是 '+ht+' 公分，體積是幾立方公分？',base*ht,'柱體體積 = 底面積 × 高 = '+(base*ht)+'。',2,[base+ht,base*ht/2]);}},
  {unit:'數量關係與規律',curriculum:'R-6-1',gen(h){const t=h.ri(0,1);
    if(t===0){const first=h.ri(3,6),add=h.ri(2,5),n=h.ri(5,20),shape=h.pick(['火柴棒','牙籤','吸管']);return h.nmc('用'+shape+'排圖形：第 1 個圖形用 '+first+' 根，之後每多排 1 個圖形就多用 '+add+' 根。第 '+n+' 個圖形一共用了幾根？',first+add*(n-1),first+' + '+add+' × ('+n+' - 1) = '+(first+add*(n-1))+' 根。',3,[first*n,first+add*n]);}
    const a=h.ri(1,10),d=h.ri(2,9),n=h.ri(6,15);return h.nmc('數列 '+a+'、'+(a+d)+'、'+(a+2*d)+'、'+(a+3*d)+'… 的第 '+n+' 個數是多少？',a+d*(n-1),'每次加 '+d+'，第 '+n+' 個是 '+a+' + '+d+' × '+(n-1)+' = '+(a+d*(n-1))+'。',3,[a+d*n,d*n]);}},
  {unit:'圓形圖與百分率',curriculum:'D-6-1',gen(h){const t=h.ri(0,1),tot=h.pick([20,40,50,80,200,400]),pct=h.pick([5,10,15,20,25,30,35,40,45,50,60,75]),sp=h.pick(['籃球','躲避球','跳繩','游泳','羽球','桌球']);
    if((tot*pct)%100)return null;
    if(t===0)return h.nmc('全校調查 '+tot+' 人最喜歡的運動，圓形圖中「'+sp+'」佔 '+pct+'%，喜歡'+sp+'的有幾人？',tot*pct/100,tot+' × '+pct+'% = '+(tot*pct/100)+' 人。',2,[pct,tot-tot*pct/100]);
    return h.nmc('圓形圖中「'+sp+'」佔 '+pct+'%，它的圓心角是幾度？',360*pct/100,'360 × '+pct+'% = '+h.dec(360*pct/100)+' 度。',3,[pct*3,180*pct/100]);}},
  {unit:'表面積',curriculum:'S-6-4',gen(h){const t=h.ri(0,1),a=h.ri(2,15),b=h.ri(2,12),c=h.ri(2,10);
    if(t===0)return h.nmc('長方體長 '+a+' 公分、寬 '+b+' 公分、高 '+c+' 公分，表面積是幾平方公分？',2*(a*b+b*c+a*c),'(長×寬 + 寬×高 + 長×高) × 2 = ('+(a*b)+' + '+(b*c)+' + '+(a*c)+') × 2 = '+(2*(a*b+b*c+a*c))+'。',3,[a*b*c,a*b+b*c+a*c]);
    return h.nmc('正方體邊長 '+a+' 公分，表面積是幾平方公分？',6*a*a,'正方體有 6 個一樣的正方形面：'+a+' × '+a+' × 6 = '+(6*a*a)+'。',2,[a*a*a,4*a*a]);}},
  {unit:'平均數',curriculum:'D-5-1',gen(h){const n=h.ri(3,5),avg=h.ri(60,95),xs=Array.from({length:n-1},()=>avg+h.ri(-10,10));const last=avg*n-xs.reduce((s,x)=>s+x,0);if(last<0||last>100)return null;
    const all=h.shuffle(xs.concat([last])),nm=h.pick(NAMES),t=h.ri(0,1);
    if(t===0)return h.nmc(nm+'的 '+n+' 次考試成績是 '+all.join('、')+' 分，平均是幾分？',avg,'('+all.join(' + ')+') ÷ '+n+' = '+(avg*n)+' ÷ '+n+' = '+avg+'。',2,[avg+2,avg-3]);
    return h.nmc(nm+'前 '+(n-1)+' 次考試的成績是 '+xs.join('、')+' 分，要讓 '+n+' 次的平均是 '+avg+' 分，第 '+n+' 次要考幾分？',last,avg+' × '+n+' = '+(avg*n)+'，'+(avg*n)+' - '+xs.reduce((s,x)=>s+x,0)+' = '+last+'。',3,[avg,last+5]);}},
  {unit:'比例分配',curriculum:'N-6-8',gen(h){const a=h.ri(1,6),b=h.ri(1,6),k=h.ri(5,40)*(h.rng()<.5?1:10);if(a===b||h.gcd(a,b)>1)return null;const tot=(a+b)*k,[A,B]=h.sample(['哥哥','妹妹','姊姊','弟弟'],2),first=h.rng()<.5;
    return h.nmc('把 '+tot+' 元按照'+A+'和'+B+' '+a+' : '+b+' 的比分配，'+(first?A:B)+'分到幾元？',(first?a:b)*k,'一共 '+(a+b)+' 份，1 份是 '+tot+' ÷ '+(a+b)+' = '+k+' 元，'+(first?A:B)+'分到 '+(first?a:b)+' 份 = '+((first?a:b)*k)+' 元。',3,[(first?b:a)*k,tot/2,tot/(first?a:b)]);}}
]
};
