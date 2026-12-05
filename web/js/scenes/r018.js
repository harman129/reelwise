/* ===== PASSWORDS (cyber · news theme: canvas is grayscale, so parts differ by label and shape) ===== */
(()=>{
const CR='#f4f2ea', MU='rgba(244,242,234,.78)', DI='rgba(244,242,234,.42)', FA='rgba(244,242,234,.09)', HI='#ffffff';
const MONO='"Courier New",monospace';
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||CR;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function cap(c,txt,x,y,size,col,align){c.font=`500 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||MU;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function mono(c,txt,x,y,size,col,align){c.font=`500 ${size}px ${MONO}`;c.fillStyle=col||CR;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha=a;fn();c.restore()}
function box(c,x,y,w,h,s,lw,fill){rr(c,x,y,w,h,8*s);c.fillStyle=fill||FA;c.fill();c.strokeStyle=DI;c.lineWidth=(lw||1.6)*s;c.stroke()}
const dur=i=>MOTIONS.r018.dur[i];
const fmt=n=>Math.round(n).toLocaleString('en-US');
function key(c,x,y,s,teeth,col){c.save();c.strokeStyle=col;c.lineWidth=2.2*s;c.lineCap='round';
  c.beginPath();c.arc(x,y,6*s,0,7);c.stroke();c.beginPath();c.moveTo(x+6*s,y);c.lineTo(x+34*s,y);c.stroke();
  teeth.forEach(k=>{c.beginPath();c.moveTo(x+(12+k*7)*s,y);c.lineTo(x+(12+k*7)*s,y+(5+(k%2)*4)*s);c.stroke()});c.restore()}
function lock(c,x,y,s,shut,col){c.save();c.strokeStyle=col;c.fillStyle=col;c.lineWidth=4*s;c.lineCap='round';
  c.beginPath();c.arc(x,y-(shut?0:12*s),16*s,Math.PI,0);c.lineTo(x+16*s,y+(shut?4*s:-4*s));c.stroke();
  rr(c,x-26*s,y,52*s,42*s,6*s);c.fill();c.fillStyle='#111';c.beginPath();c.arc(x,y+17*s,5*s,0,7);c.fill();c.fillRect(x-2*s,y+20*s,4*s,10*s);c.restore()}

/* ===== Scene 1 — A secret that proves it's you ===== */
function S1(c,w,h,t,st,s){
  const fa=ap(t,.2,.7);
  fade(c,fa,()=>{box(c,40*s,190*s,w-80*s,230*s,s,2);
    cap(c,'Username',58*s,222*s,12*s,MU,'left');box(c,56*s,236*s,w-112*s,38*s,s,1.4,'rgba(244,242,234,.05)');mono(c,'sam',68*s,255*s,15*s,CR,'left');
    cap(c,'Password',58*s,298*s,12*s,MU,'left');box(c,56*s,312*s,w-112*s,38*s,s,1.4,'rgba(244,242,234,.05)');
    box(c,w/2-50*s,370*s,100*s,32*s,s,1.6);hl(c,'Log in',w/2,386*s,13*s)});
  const n=clamp(Math.floor((t-1.2)/.32)+1,0,9);
  for(let i=0;i<n;i++){c.fillStyle=CR;c.beginPath();c.arc((74+i*18)*s,331*s,5*s,0,7);c.fill()}
  const shut=t>4.6, pop=ap(t,4.6,.25);
  fade(c,ap(t,3.6,.5),()=>{lock(c,w/2,470*s-pop*0,s*(1+.12*Math.sin(pop*3.14)),shut,HI)});
  fade(c,ap(t,5.2,.6),()=>hl(c,'Passwords',w/2,590*s,30*s,HI));
}

/* ===== Scene 2 — Sites store a hash ===== */
const H1='5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8';   /* printf password | shasum -a 256 */
const H2='8f0e2f76e22b43e2855189877e7dc1e1e7d98c226c95db247cd1d547928334a9';   /* printf passw0rd | shasum -a 256 */
function S2(c,w,h,t,st,s){
  const d=dur(1), tc=d*.5, sw=t>=tc;
  const word=sw?'passw0rd':'password', hv=sw?H2:H1;
  hl(c,'Input',24*s,190*s,12*s,MU,'left');
  box(c,24*s,202*s,w-48*s,46*s,s,1.8);
  mono(c,word,w/2,225*s,22*s,CR);
  if(sw){const x0=w/2-4*22*.6*s*1, cw=22*.6*s;c.strokeStyle=HI;c.lineWidth=2.5*s;c.beginPath();c.moveTo(w/2-cw*4+cw*4+2*s,240*s);c.lineTo(w/2-cw*4+cw*5-2*s,240*s);c.stroke();
    cap(c,'one character changed',w-30*s,262*s,11*s,HI,'right')}
  /* arrow + label */
  const aa=ap(t,.6,.6);
  fade(c,aa,()=>{c.strokeStyle=CR;c.lineWidth=2.4*s;c.beginPath();c.moveTo(w/2,262*s);c.lineTo(w/2,312*s);c.stroke();c.beginPath();c.moveTo(w/2-8*s,302*s);c.lineTo(w/2,314*s);c.lineTo(w/2+8*s,302*s);c.stroke();
    hl(c,'hash function',w/2+14*s,288*s,13*s,CR,'left')});
  hl(c,'Output (64 hex characters)',24*s,332*s,12*s,MU,'left');
  box(c,24*s,344*s,w-48*s,70*s,s,1.8);
  const p=sw?clamp((t-tc-.5)/1.6,0,1):clamp((t-1.4)/1.8,0,1), n=Math.floor(p*64);
  const shown=(sw&&p<1&&t<tc+.5)?'':hv.slice(0,n);
  mono(c,shown.slice(0,32),w/2,367*s,12.5*s,CR);mono(c,shown.slice(32),w/2,392*s,12.5*s,CR);
  const cp=ap(t,2.4,.6);
  fade(c,cp,()=>{cap(c,'Real SHA-256 values, shown as an example of a hash',w/2,448*s,11.5*s,MU)});
  fade(c,ap(t,d*.72,.6),()=>{cap(c,'Sites should use slow hashes made for passwords',w/2,478*s,11.5*s,HI)});
  fade(c,ap(t,d*.82,.6),()=>cap(c,'Cannot be turned back into the password',w/2,520*s,11.5*s,MU));
}

/* ===== Scene 3 — Every extra character multiplies ===== */
function S3(c,w,h,t,st,s){
  const d=dur(2), bw=36*s, gap=4*s, x0=(w-(8*bw+7*gap))/2, y0=230*s;
  const t1=.5, t2=d*.5;
  let n=0;
  for(let i=0;i<8;i++){
    const ts=i<4?t1+i*.45:t2+(i-4)*.5, a=ap(t,ts,.35);
    if(a<=0)continue;n=i+1;
    c.save();c.globalAlpha=a;const x=x0+i*(bw+gap),y=y0+(1-a)*-14*s;
    box(c,x,y,bw,48*s,s,1.6);hl(c,'×26',x+bw/2,y+24*s,12*s,CR);c.restore();
  }
  cap(c,'one box per random letter',w/2,200*s,12*s,MU);
  const val=Math.pow(26,n);
  if(n>0){hl(c,n+' letters',w/2,320*s,15*s,MU);hl(c,fmt(val),w/2,365*s,n>4?28*s:34*s,HI);
    cap(c,'possible combinations',w/2,402*s,12*s,MU)}
  if(n>=8)fade(c,ap(t,t2+2.6,.5),()=>cap(c,'26 × 26 × 26 × 26 × 26 × 26 × 26 × 26',w/2,445*s,12*s,MU));
  cap(c,'Assumes random lowercase letters only',w/2,500*s,12*s,CR);
}

/* ===== Scene 4 — Attackers try the likely ones first ===== */
const L4=['123456','password','qwerty','abc123','sam2015'];
function S4(c,w,h,t,st,s){
  const y0=215*s, rh=42*s, k=Math.min(L4.length-1,Math.floor(Math.max(0,t-1)/.9));
  hl(c,'sample passwords',24*s,188*s,12*s,MU,'left');
  L4.forEach((p,i)=>{const y=y0+i*rh,tried=t>1+i*.9+.5&&i<=k;
    box(c,24*s,y,w-48*s,34*s,s,1.4,tried?'rgba(244,242,234,.16)':FA);
    mono(c,p,40*s,y+17*s,16*s,CR,'left');
    if(tried){hl(c,'✓ guessed',w-36*s,y+17*s,12*s,HI,'right')}});
  const my=y0+k*rh+17*s;
  c.save();c.strokeStyle=HI;c.lineWidth=2.6*s;c.lineCap='round';const mx=w-150*s;
  c.beginPath();c.arc(mx,my,11*s,0,7);c.stroke();c.beginPath();c.moveTo(mx+8*s,my+8*s);c.lineTo(mx+19*s,my+19*s);c.stroke();c.restore();
  const by=y0+L4.length*rh+34*s;
  cap(c,'· · ·',w/2,by-12*s,14*s,DI);
  box(c,24*s,by+6*s,w-48*s,40*s,s,2);mono(c,'t9Xw-4Kq-mR7z-Ld2P',w/2,by+26*s,15*s,HI);
  fade(c,ap(t,dur(3)*.62,.6),()=>hl(c,'not reached',w/2,by+66*s,13*s,HI));
  cap(c,'Simplified: not a real attack tool',w/2,by+100*s,11.5*s,MU);
}

/* ===== Scene 5 — One password, many doors ===== */
const NM=['Email','Shop','Game','Bank'], DX=i=>62+i*92;
function door(c,x,y,s,open,label,tag){
  c.save();c.strokeStyle=CR;c.lineWidth=2*s;
  if(open){c.fillStyle='rgba(0,0,0,.55)';c.fillRect(x-24*s,y,48*s,64*s);c.strokeRect(x-24*s,y,48*s,64*s);
    c.fillStyle='rgba(244,242,234,.3)';c.beginPath();c.moveTo(x-24*s,y);c.lineTo(x-6*s,y+8*s);c.lineTo(x-6*s,y+56*s);c.lineTo(x-24*s,y+64*s);c.closePath();c.fill();c.stroke()}
  else{c.fillStyle=FA;c.fillRect(x-24*s,y,48*s,64*s);c.strokeRect(x-24*s,y,48*s,64*s);c.fillStyle=CR;c.beginPath();c.arc(x+13*s,y+34*s,3.2*s,0,7);c.fill()}
  c.restore();hl(c,label,x,y+78*s,12*s,CR);cap(c,tag,x,y+94*s,10.5*s,open?HI:DI)}
function S5(c,w,h,t,st,s){
  const d=dur(4), tl=d*.26, ts=d*.31, tb=d*.55;
  hl(c,'Reuse',24*s,180*s,14*s,HI,'left');
  key(c,38*s,203*s,s,[0,1,2],HI);cap(c,'same password',84*s,203*s,12*s,CR,'left');
  /* phase A: key opens each door in turn, then they close again */
  NM.forEach((n,i)=>{
    const a=t>.7+i*.5&&t<tl-.3, leaked=t>=tl&&i===1, got=t>=ts+.2+(i>1?(i-2)*.1:i===0?0:0)&&t>=ts+.9&&i!==1;
    const open=a||(t>=ts+.9&&i!==1)||false;
    door(c,DX(i),246*s,s,open,n,open?(t>=ts?'opened by thief':'opens'):'locked');
  });
  /* leak flash on Shop */
  if(t>=tl){const f=.6+.4*Math.sin((t-tl)*9);c.save();c.globalAlpha=Math.min(1,f);c.strokeStyle=HI;c.lineWidth=3*s;c.setLineDash([5*s,4*s]);c.strokeRect(DX(1)-30*s,240*s,60*s,76*s);c.restore();
    box(c,DX(1)-30*s,218*s,60*s,20*s,s,1.4,'rgba(0,0,0,.6)');hl(c,'leaked',DX(1),228*s,11.5*s,HI)}
  /* copies slide from Shop to the others */
  [0,2,3].forEach((i,k)=>{const u=ap(t,ts+k*.15,.7);if(u<=0)return;const x=DX(1)+(DX(i)-DX(1))*u;if(u<1)key(c,x-16*s,266*s,s*.8,[0,1,2],HI)});
  fade(c,ap(t,ts,.4)*(1-ap(t,tb-.5,.4)),()=>cap(c,'copies of the leaked password',w/2,364*s,11.5*s,MU));
  /* phase B */
  fade(c,ap(t,tb,.5),()=>{
    hl(c,'Unique passwords',24*s,388*s,14*s,HI,'left');
    NM.forEach((n,i)=>{key(c,DX(i)-14*s,420*s,s*.8,[[0,2],[1,3],[0,1,3],[2,3]][i],CR);
      door(c,DX(i),446*s,s,i===1&&t>tb+1.2,n,i===1?(t>tb+1.2?'leaked, open':'locked'):'locked')});
    cap(c,'each key fits only its own door',w/2,568*s,11.5*s,MU)});
  fade(c,ap(t,d*.8,.6),()=>cap(c,'Two-factor adds another lock (separate reel)',w/2,604*s,11.5*s,HI));
}

/* ===== Scene 6 — Manager + Diceware ===== */
const P6={n:'r018-dice',box:[.12,.44,.76,.17],kb:false};
const WORDS=[['4 2 6 1 3','orbit'],['1 5 3 3 6','maple'],['6 1 2 4 5','tunnel'],['3 6 6 2 1','cobalt']];
function S6(c,w,h,t,st,s){
  const d=dur(5);
  /* vault */
  c.save();rr(c,24*s,172*s,100*s,86*s,10*s);c.fillStyle=FA;c.fill();c.strokeStyle=CR;c.lineWidth=2.4*s;c.stroke();
  c.beginPath();c.arc(74*s,215*s,22*s,0,7);c.stroke();c.beginPath();c.moveTo(74*s,215*s);c.lineTo(74*s+14*s*Math.cos(t),215*s+14*s*Math.sin(t));c.stroke();c.restore();
  hl(c,'Password manager',24*s,274*s,12*s,CR,'left');
  ['Email','Shop','Game','Bank'].forEach((n,i)=>{const a=ap(t,.5+i*.35,.4);fade(c,a,()=>{
    box(c,138*s,172*s+i*22*s,w-162*s,19*s,s,1.2);cap(c,n,146*s,182*s+i*22*s,10.5*s,CR,'left');mono(c,'• • • • • • • •',w-30*s,182*s+i*22*s,10*s,MU,'right')})});
  hl(c,'Diceware idea',w/2,298*s,12.5*s,HI);
  /* words */
  const tw=d*.3;
  WORDS.forEach(([code,wd],i)=>{const a=ap(t,tw+i*.8,.5);fade(c,a,()=>{const x=24*s+i*90*s;
    box(c,x,448*s,84*s,52*s,s,1.5);mono(c,code,x+42*s,462*s,9.5*s,MU);hl(c,wd,x+42*s,484*s,15*s,HI)})});
  cap(c,'Example only: not real list entries',w/2,512*s,10.5*s,DI);
  /* counter */
  const cp=clamp((t-d*.5)/(d*.28),0,1), tot=Math.pow(7776,4);
  fade(c,ap(t,d*.45,.5),()=>{cap(c,'7,776 × 7,776 × 7,776 × 7,776',w/2,536*s,12.5*s,MU);
    hl(c,fmt(tot*ease(cp)),w/2,562*s,19*s,HI);
    if(cp>=1)hl(c,'≈ 3.7 × 10¹⁵ combinations',w/2,588*s,13*s,CR)});
  cap(c,'The words must be chosen randomly',w/2,614*s,11.5*s,CR);
  cap(c,'(dice or a program), not by you.',w/2,630*s,11.5*s,CR);
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r018={topic:'cyber',quiz:'cyber-1',voice:'af_bella',theme:'news',audio:'r018',dur:[6.58, 8.28, 10.2, 10.39, 7.49, 15.6],scenes:[
{title:"A secret that proves it's you",say:"A password is a secret that proves you are you. Anyone who knows it can act as you, so a good one is hard to guess.",hold:1400,draw:S1},
{title:"Sites should not keep your password",say:"A well-built site doesn't store your password itself. It stores a hash, a scrambled fingerprint that can't be turned back into the original.",hold:1400,draw:S2},
{title:"Every extra character multiplies the guesses",say:"If a password is random, each extra character multiplies the number of possibilities. Eight random lowercase letters give over 200 billion combinations.",hold:1400,draw:S3},
{title:"Attackers try the likely ones first",say:"But people rarely pick random ones. Attackers try common passwords and simple tweaks first, so a short, predictable password falls long before the maths says it should.",hold:1400,draw:S4},
{title:"One password, many doors",say:"Reusing a password is risky. If one site leaks it, attackers can try the same email and password on other sites.",hold:1400,draw:S5},
{title:"Long, random, and unique",say:"Use a password manager to create a long random password for each site, and remember just one strong passphrase. Four words picked at random from a list of 7,776 give about 3.7 quadrillion combinations.",hold:1400,draw:S6,pic:P6}
]};
})();
