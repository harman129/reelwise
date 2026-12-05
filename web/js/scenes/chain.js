/* ===== BLOCKCHAIN: each block locks the one before (light) ===== */
(()=>{
const CY='#22d3ee',GR='#4ade80',RD='#f87171',WH='#ffffff',MU='#a5f3fc',YL='#fde047';
const P4={n:'chain-mining',box:[.03,.3,.94,.3],kb:1};
/* real SHA-256 (tested against the standard test vectors) */
const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function sha256(str){const by=new TextEncoder().encode(str),l=by.length,n=((l+9+63)>>6)<<6,b=new Uint8Array(n);b.set(by);b[l]=0x80;const v=new DataView(b.buffer);v.setUint32(n-4,(l*8)>>>0);v.setUint32(n-8,Math.floor(l/0x20000000));
  const r=(x,k)=>(x>>>k)|(x<<(32-k)),W=new Uint32Array(64);let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  for(let o=0;o<n;o+=64){for(let i=0;i<16;i++)W[i]=v.getUint32(o+i*4);for(let i=16;i<64;i++){const x=W[i-15],y=W[i-2];W[i]=(W[i-16]+(r(x,7)^r(x,18)^(x>>>3))+W[i-7]+(r(y,17)^r(y,19)^(y>>>10)))|0}
    let[a,bb,c,d,e,f,g,h]=H;for(let i=0;i<64;i++){const t1=(h+(r(e,6)^r(e,11)^r(e,25))+((e&f)^(~e&g))+K[i]+W[i])|0,t2=((r(a,2)^r(a,13)^r(a,22))+((a&bb)^(a&c)^(bb&c)))|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=bb;bb=a;a=(t1+t2)|0}
    H=[a,bb,c,d,e,f,g,h].map((x,i)=>(H[i]+x)|0)}
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
const memo={},hash=s=>memo[s]||(memo[s]=sha256(s));
const mono=(c,txt,x,y,sz,col,al)=>{c.font=`700 ${sz}px "Space Mono",ui-monospace,monospace`;c.fillStyle=col;c.textAlign=al||'center';c.textBaseline='middle';c.fillText(txt,x,y)};
const MSG=['Alice pays Bob 5','Alice pays Bob 6','Alice pays Bob 50','alice pays Bob 5'];
const DATA=['genesis','Alice → Bob 5','Bob → Cara 2','Cara → Dan 1'],BAD=['genesis!','Alice → Bob 500','Bob → Cara 200','Cara → Dan 100'];
const PREV=(()=>{const p=['0000000000000000'];for(let i=0;i<3;i++)p.push(null);return p})();
function honest(){if(PREV[1])return;for(let i=1;i<4;i++)PREV[i]=hash(PREV[i-1]+DATA[i-1])}
const D=[
 /* 1 · a hash (tap to edit) */
 function(c,w,h,t,st,s){if(tapEdge(st)){st.touched=1;st.i=((st.i||0)+1)%MSG.length}const i=st.touched?st.i||0:Math.floor(t/3.5)%MSG.length,j=(i+MSG.length-1)%MSG.length,m=MSG[i],pm=MSG[j],H=hash(m),PH=hash(pm);
   c.font=`700 ${19*s}px "Space Mono",monospace`;const tw=c.measureText(m).width;let x=w*.5-tw/2;rr(c,w*.08,h*.335,w*.84,44*s,10*s);c.fillStyle='rgba(34,211,238,.1)';c.fill();c.strokeStyle=CY;c.lineWidth=1.5*s;c.stroke();
   for(let k=0;k<m.length;k++){const ch=m[k],cw=c.measureText(ch).width;mono(c,ch,x+cw/2,h*.335+22*s,19*s,ch!==pm[k]?YL:WH);x+=cw}
   arrow(c,w*.5,h*.4,w*.5,h*.445,CY,3*s);label(c,'SHA-256',w*.5+40*s,h*.42,12*s,MU,'left');
   let diff=0;for(let r=0;r<4;r++){const row=H.slice(r*16,r*16+16);for(let k=0;k<16;k++){const ch=row[k],d=ch!==PH[r*16+k];if(d)diff++;mono(c,ch,w*.5+(k-7.5)*w*.052,h*.48+r*25*s,15*s,d?GR:'rgba(255,255,255,.55)')}}
   label(c,`1 letter changed → ${diff} of 64 hash characters changed`,w*.5,h*.62,12.5*s,GR);
   label(c,'same input → same fingerprint, every time',w*.5,h*.66,12*s,MU);label(c,'this is real SHA-256 · tap to edit the message',w*.5,h*.7,11.5*s,'rgba(255,255,255,.6)')},
 /* 2 · the chain (tap a block to tamper) */
 function(c,w,h,t,st,s,dpr){honest();st.bad=st.bad||[0,0,0,0];
   const ch=h*.085,gap=h*.03,y0=h*.315,x=w*.08,cw=w*.84;
   if(tapEdge(st)){st.touched=1;const Y=st.py*dpr;for(let i=0;i<4;i++){const yy=y0+i*(ch+gap);if(Y>yy&&Y<yy+ch)st.bad[i]^=1}}
   const bad=st.touched?st.bad:[0,0,(t%10)>4?1:0,0];
   const hs=[];for(let i=0;i<4;i++)hs.push(hash(PREV[i]+(bad[i]?BAD[i]:DATA[i])));
   let broken=-1;for(let i=0;i<3;i++)if(broken<0&&hs[i]!==PREV[i+1])broken=i;
   for(let i=0;i<4;i++){const yy=y0+i*(ch+gap),inv=broken>=0&&i>broken,tam=bad[i];
     rr(c,x,yy,cw,ch,10*s);c.fillStyle=tam?'rgba(248,113,113,.18)':inv?'rgba(248,113,113,.08)':'rgba(34,211,238,.08)';c.fill();c.strokeStyle=tam||inv?RD:CY;c.lineWidth=1.6*s;c.stroke();
     label(c,'Block '+(i+1),x+12*s,yy+16*s,12.5*s,WH,'left');label(c,bad[i]?BAD[i]:DATA[i],x+cw-12*s,yy+16*s,12.5*s,tam?YL:WH,'right');
     mono(c,'prev '+PREV[i].slice(0,10)+'…',x+12*s,yy+ch*.52,10.5*s,i&&broken===i-1?RD:MU,'left');mono(c,'hash '+hs[i].slice(0,10)+'…',x+12*s,yy+ch*.8,10.5*s,tam?YL:WH,'left');
     if(inv)label(c,'invalid',x+cw-12*s,yy+ch*.66,11*s,RD,'right');
     if(i<3){const ok=hs[i]===PREV[i+1],ly=yy+ch+gap/2;label(c,ok?'⛓ link OK':'✗ link broken',w*.5,ly,11.5*s,ok?GR:RD)}}
   label(c,'tap a block to change its data',w*.5,h*.8,11.5*s,'rgba(255,255,255,.6)')},
 /* 3 · proof of work race (drag attacker share) */
 function(c,w,h,t,st,s,dpr){const cyc=13,T=t%cyc,p=st.touched?lerp(.1,.7,dragV(st,w,dpr,.33)):(Math.floor(t/cyc)%2?.6:.3);
   st.nonce=(st.nonce||0);for(let k=0;k<3;k++){st.nonce++;const H=sha256('block 42|'+st.nonce);st.last=H;if(H.startsWith('00')){st.found=t;st.fh=H;st.fn=st.nonce}}
   mono(c,'nonce '+String(st.nonce).padStart(5,' ')+' → '+st.last.slice(0,14)+'…',w*.5,h*.34,12.5*s,WH);
   if(st.found!=null&&t-st.found<1.2&&t>=st.found)mono(c,'found! '+st.fn+' → '+st.fh.slice(0,14)+'…',w*.5,h*.375,12.5*s,GR);
   label(c,'keep guessing until the hash starts with zeros',w*.5,h*.41,11.5*s,MU);
   const R=1.5,hon=Math.floor((1-p)*R*T)+3,att=Math.floor(p*R*T),bx=w*.08,sz=13*s,gp=4*s,maxn=Math.floor((w*.84)/(sz+gp));
   const row=(y,n,col,name)=>{label(c,name,bx,y-14*s,12*s,col,'left');for(let i=0;i<Math.min(n,maxn);i++){c.fillStyle=col;rr(c,bx+i*(sz+gp),y,sz,sz,3*s);c.fill()}if(n>maxn)label(c,'+'+(n-maxn),bx+maxn*(sz+gp),y+sz/2,11*s,col,'left')};
   row(h*.5,hon,CY,`honest network (${Math.round((1-p)*100)}% of computing power)`);row(h*.58,att,RD,`attacker redoing 3 blocks (${Math.round(p*100)}%)`);
   const win=att>=hon&&T>1;label(c,win?'attacker caught up: a “51% attack”':p<.5?'the honest chain pulls further ahead':'more than half the power: the attacker will catch up',w*.5,h*.67,13*s,win||p>=.5?RD:GR);
   label(c,'to rewrite history, you must redo the work faster than everyone else',w*.5,h*.71,11.5*s,MU);label(c,'↔ drag to change the attacker’s share',w*.5,h*.745,11*s,'rgba(255,255,255,.6)')},
 /* 4 · mining farm + proof of stake */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P4,[[.8,.4,'racks of mining machines',.62,.615]],CY);
   const y=h*.71,ph=t%8,cheat=ph>3;for(let i=0;i<5;i++){const x=w*(.14+i*.18),bad=i===2&&cheat,coins=bad?Math.max(1,6-Math.floor((ph-3)*2)):6;
     c.fillStyle=bad?RD:CY;c.beginPath();c.arc(x,y-20*s,9*s,0,7);c.fill();c.fillRect(x-8*s,y-10*s,16*s,14*s);
     for(let k=0;k<coins;k++){c.fillStyle=YL;c.beginPath();c.ellipse(x,y+14*s-k*4*s+18*s,10*s,3.5*s,0,0,7);c.fill();c.strokeStyle='#a16207';c.lineWidth=1*s;c.stroke()}
     if(bad)label(c,'cheats → coins slashed',x,y-38*s,11*s,RD)}
   label(c,'proof of stake (Ethereum since 2022): lock up coins as a deposit',w*.5,h*.79,11.5*s,WH)}
];
MOTIONS.chain={topic:'chain',quiz:'chain-1',voice:'bf_emma',theme:'light',audio:'chain',dur:[14.81, 14.95, 16.15, 14.11],scenes:[
{title:"A digital fingerprint",say:"Start with a hash: a function that turns any data into a short fingerprint. Change even one character, and the fingerprint changes completely and unpredictably. This one is real SHA two fifty six, the hash Bitcoin uses. Tap to edit the message.",hold:1500,draw:D[0]},
{title:"Each block locks the last",say:"A blockchain is a list of blocks, and each block stores the hash of the block before it. Change an old transaction, and that block's hash changes, so it no longer matches what the next block stored. The link breaks, and every block after it is built on a lie. Tap a block to tamper with it.",hold:1500,draw:D[1]},
{title:"Redoing the work",say:"To get away with it, a cheater would have to redo the altered block, and every block after it. In proof of work chains like Bitcoin, that work is a guessing game: finding a number that makes the hash start with zeros. Unless the attacker controls most of the computing power, the honest chain stays ahead.",hold:1500,draw:D[2]},
{title:"Mining, and staking",say:"That race is why mining farms like this one burn so much electricity. Some blockchains took another path. Since 2022, Ethereum has used proof of stake: validators lock up coins as a deposit, and lose part of it if they cheat.",hold:1500,draw:D[3],pic:P4}
]};
})();
