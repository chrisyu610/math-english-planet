/* 產生 icon-192.png 和 icon-512.png（和 icon.svg 同樣的圖案），不需要額外套件。用法：node tools/make-icons.js */
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function render(N){
  const px=Buffer.alloc(N*N*4),s=N/100;
  const set=(x,y,c,a=1)=>{const i=(y*N+x)*4;for(let k=0;k<3;k++)px[i+k]=Math.round(px[i+k]*(1-a)+c[k]*a);px[i+3]=255;};
  const bg=hex('#14112b'),sea=hex('#6a55d8'),o=hex('#ffb347'),g=hex('#5ee0b0'),ring=hex('#ffd66b'),w=[255,255,255];
  const rot=-18*Math.PI/180,cs=Math.cos(rot),sn=Math.sin(rot);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const u=(x+.5)/s,v=(y+.5)/s;set(x,y,bg);
    const ringAt=(front)=>{const dx=u-50,dy=v-52,rx=dx*cs+dy*sn,ry=-dx*sn+dy*cs,e=Math.hypot(rx/44,ry/11);
      if(Math.abs(e-1)<.05&&(front?ry>0:ry<=0))set(x,y,ring);};
    ringAt(false);
    if(Math.hypot(u-50,v-52)<30){set(x,y,sea);
      if(Math.hypot((u-40)/11,(v-44)/8)<1)set(x,y,o);
      if(Math.hypot((u-62)/10,(v-62)/7)<1)set(x,y,g);}
    ringAt(true);
    [[22,20,2],[80,16,1.6],[84,84,1.8]].forEach(([a,b,r])=>{if(Math.hypot(u-a,v-b)<r)set(x,y,w);});
  }
  return px;}
function png(N,px){
  const crcT=Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
  const crc=b=>{let c=0xffffffff;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return (c^0xffffffff)>>>0;};
  const chunk=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c]);};
  const ih=Buffer.alloc(13);ih.writeUInt32BE(N,0);ih.writeUInt32BE(N,4);ih[8]=8;ih[9]=6;
  const raw=Buffer.alloc((N*4+1)*N);for(let y=0;y<N;y++){raw[y*(N*4+1)]=0;px.copy(raw,y*(N*4+1)+1,y*N*4,(y+1)*N*4);}
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);}
for(const N of [192,512])fs.writeFileSync(path.join(__dirname,'..','icon-'+N+'.png'),png(N,render(N)));
console.log('icons written');
