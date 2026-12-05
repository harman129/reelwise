/* ===== READING RESISTOR COLOURS (pelec · neon theme: flat bright shapes, glow on lines only) ===== */
(()=>{
/* Fixed standard table. Every number shown on screen is computed from it, never typed by hand. */
const TABLE=[['black',0,'#141414'],['brown',1,'#5c3a24'],['red',2,'#ee2b2b'],['orange',3,'#ff8c1a'],['yellow',4,'#ffe033'],['green',5,'#2fb24a'],['blue',6,'#2a74e8'],['violet',7,'#7a52b8'],['grey',8,'#9a9a9a'],['white',9,'#f4f4f4']];
const TOL={gold:{pct:5,hex:'#d9a920'},silver:{pct:10,hex:'#d5d8dc'}};
const BY={};TABLE.forEach(r=>BY[r[0]]=r);
const hex=n=>BY[n]?BY[n][2]:TOL[n].hex;
const mult=n=>Math.pow(10,BY[n][1]);
const fmt=n=>n>=10000?n.toLocaleString('en-US'):String(n);
const value=(a,b,m)=>(BY[a][1]*10+BY[b][1])*mult(m);
const WHITE='#ffffff',ACC='#fff04d',DIM='rgba(255,255,255,.6)';
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease((t-t0)/d)}
function tx(c,s,x,y,size,col,align,w){c.font=`${w||600} ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||WHITE;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(s,x,y)}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha=a;fn();c.restore()}
const dur=i=>MOTIONS.r023.dur[i];

/* ---- resistor schematic: centred at cx,cy; body 210 x 56, leads each side ---- */
const BL=210,BH=56,BF=[.17,.32,.47,.82];
const bx=(cx,i)=>cx-BL/2+BL*BF[i];
/* bands: [{col, p (0..1 slide-on progress), lab}] ; index 3 is the tolerance band, set apart */
function resistor(c,cx,cy,bands,skip,lo){
  c.save();c.lineCap='round';c.shadowColor='rgba(255,255,255,.7)';c.shadowBlur=8;c.strokeStyle='#e8eef5';c.lineWidth=4;
  c.beginPath();c.moveTo(cx-BL/2-52,cy);c.lineTo(cx-BL/2+6,cy);c.moveTo(cx+BL/2-6,cy);c.lineTo(cx+BL/2+52,cy);c.stroke();c.restore();
  c.fillStyle='#cdbb98';rr(c,cx-BL/2,cy-BH/2,BL,BH,20);c.fill();
  c.save();c.shadowColor='rgba(255,255,255,.6)';c.shadowBlur=8;c.strokeStyle='#fff';c.lineWidth=2;rr(c,cx-BL/2,cy-BH/2,BL,BH,20);c.stroke();c.restore();
  bands.forEach((b,i)=>{if(!b||b.p<=0)return;const x=bx(cx,i),off=-46*(1-b.p);
    c.save();c.globalAlpha=b.p;c.fillStyle=hex(b.col);c.fillRect(x-6,cy-BH/2+1+off,12,BH-2);c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=1;c.strokeRect(x-6,cy-BH/2+1+off,12,BH-2);c.restore();
    if(b.lab&&!(skip&&skip[i]))fade(c,b.p,()=>tx(c,b.lab,x,cy+BH/2+18+(lo&&i%2?18:0),13,WHITE))});
}

/* ===== Scene 1 — tiny stripes, real numbers ===== */
function S1(c,w,h,t,st,s){
  const d=dur(0),cy=330;
  const names=['','',''];
  resistor(c,200,cy,[0,1,2,3].map(i=>({col:['yellow','violet','orange','gold'][i],p:ap(t,d*.28+i*d*.13,.7),lab:['yellow','violet','orange','gold'][i]})),null,true);
  fade(c,ap(t,.4,.6),()=>tx(c,'illustration',200,cy-58,13,DIM));
  fade(c,ap(t,d*.7,.7),()=>{tx(c,'resistance is measured in ohms,',200,470,15,WHITE);tx(c,'written Ω',200,494,15,ACC)});
}

/* ===== Scene 2 — the real photo, ring round one band group ===== */
const P2={n:'r023-resistors',box:[.04,.25,.92,.46],kb:false};
function S2(c,w,h,t,st,s){
  const d=dur(1);
  /* box = 16,175 .. 368 x 322; image 1.4286:1 fits 368 x 257.6, centred; resistor 2 bands at fractions .25-.344 x, .363-.603 y */
  const bw=368,bh=322,ih=bw/1.4286,ox=16,oy=175+(bh-ih)/2;
  const cxr=ox+bw*.297,cyr=oy+ih*.483,a=ap(t,d*.45,.8);
  fade(c,a,()=>{c.save();c.shadowColor=ACC;c.shadowBlur=12;c.strokeStyle=ACC;c.lineWidth=3.5;c.beginPath();c.ellipse(cxr,cyr,(30+2*Math.sin(t*4))*a,(46+2*Math.sin(t*4))*a,0,0,7);c.stroke();c.restore()});
  fade(c,ap(t,.4,.6),()=>tx(c,'Through-hole resistors, photo',200,535,15,WHITE));
}

/* ===== Scene 3 — colour means digit ===== */
function S3(c,w,h,t,st,s){
  const d=dur(2),y0=180,rh=40;
  TABLE.forEach((r,i)=>{
    const on=ap(t,d*.2+i*(d*.76/10),.3),y=y0+i*rh+rh/2,al=.4+.6*on;
    c.save();c.globalAlpha=al;
    if(on>0){c.save();c.shadowColor=r[2];c.shadowBlur=14*on;c.fillStyle='rgba(255,255,255,'+(.14*on)+')';rr(c,60,y-17,280,34,10);c.fill();c.restore()}
    c.fillStyle=r[2];rr(c,72,y-14,64,28,6);c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;rr(c,72,y-14,64,28,6);c.stroke();
    tx(c,String(r[1]),176,y,24,ACC,'center',700);tx(c,r[0],212,y,18,WHITE,'left',600);
    c.restore()});
}

/* ===== shared: digits fly up into boxes, multiplier appends zeros ===== */
const BOXY=212,BOXH=62;
function box(c,x,wid,a,txt,col,dashed){
  c.save();c.globalAlpha=1;c.strokeStyle=dashed?'rgba(255,255,255,.55)':'#fff';c.lineWidth=2;if(dashed)c.setLineDash([5,4]);
  rr(c,x-wid/2,BOXY-BOXH/2,wid,BOXH,10);c.stroke();c.restore();
  if(a>0)fade(c,a,()=>tx(c,txt,x,BOXY+2,wid>60?26:34,col||WHITE,'center',700))}
function reader(c,t,T,cy,cols,tolName,labfn){
  /* T: [flyA, flyB, flyM, zeros, display] times */
  const FLY=.8,tgt=[95,165,336],fly=[T[0],T[1],T[2]];
  const bandsP=[0,1,2].map(()=>1);
  const skip={};
  const bands=cols.map((col,i)=>({col,p:1,lab:i<2?String(BY[col][1]):'×'+fmt(mult(col))}));
  if(tolName)bands.push({col:tolName,p:1,lab:'±'+TOL[tolName].pct+'%'});
  if(labfn)bands.forEach((b,i)=>b.lab=labfn(i,b.lab));
  resistor(c,200,cy,bands,skip,!!labfn);
  /* boxes */
  const m=mult(cols[2]),nz=BY[cols[2]][1];
  box(c,95,56,ap(t,T[0]+FLY,.3),String(BY[cols[0]][1]),WHITE);
  box(c,165,56,ap(t,T[1]+FLY,.3),String(BY[cols[1]][1]),WHITE);
  box(c,238,72,ap(t,T[3],.5),'0'.repeat(nz),ACC,true);
  box(c,336,84,ap(t,T[2]+FLY,.3),'×'+fmt(m),ACC);
  tx(c,'digit',95,BOXY-BOXH/2-12,12,DIM);tx(c,'digit',165,BOXY-BOXH/2-12,12,DIM);tx(c,'multiplier',336,BOXY-BOXH/2-12,12,DIM);
  fade(c,ap(t,T[3],.5),()=>tx(c,nz+(nz===1?' zero':' zeros'),238,BOXY+BOXH/2+14,12,ACC));
  /* flying copies of the bands */
  [0,1,2].forEach(i=>{const u=ap(t,fly[i],FLY);if(u<=0||u>=1)return;
    const x0=bx(200,i),y0=cy,x1=tgt[i===2?2:i],y1=BOXY,x=lerp(x0,x1,u),y=lerp(y0,y1,u);
    c.save();c.shadowColor=hex(cols[i]);c.shadowBlur=12;c.fillStyle=hex(cols[i]);c.strokeStyle='#fff';c.lineWidth=1.5;rr(c,x-6,y-BH/2,12,BH,3);c.fill();c.stroke();c.restore()});
  /* result */
  const v=value(cols[0],cols[1],cols[2]);
  return v}

/* ===== Scene 4 — first two bands, then the multiplier ===== */
function S4(c,w,h,t,st,s){
  const d=dur(3),cols=['brown','black','red'],cy=330;
  const v=reader(c,t,[d*.3,d*.42,d*.58,d*.7,d*.8],cy,cols,null);
  fade(c,ap(t,d*.8,.5),()=>{tx(c,'10 + 00',200,424,15,DIM);tx(c,fmt(v)+' Ω',200,462,36,ACC,'center',700)});
  /* multiplier legend: black, brown, red, orange only */
  const L=['black','brown','red','orange'];
  fade(c,ap(t,d*.45,.6),()=>{
    tx(c,'multiplier bands',200,512,12,DIM);
    L.forEach((n,i)=>{const x=24+i*88,hit=n==='red'&&t>d*.58;
      c.save();c.globalAlpha=hit?1:.7;c.fillStyle=hex(n);c.strokeStyle=hit?ACC:'#fff';c.lineWidth=hit?3:1.5;c.beginPath();c.arc(x+44,544,11,0,7);c.fill();c.stroke();c.restore();
      tx(c,n+' ×'+fmt(mult(n)),x+44,574,12.5,hit?ACC:WHITE,'center',hit?700:600)})});
}

/* ===== Scene 5 — the fourth band is tolerance ===== */
function S5(c,w,h,t,st,s){
  const d=dur(4),cy=240,v=value('brown','black','red');
  const sw=ap(t,d*.5,.9);                       /* gold -> silver swap */
  const tol=lerp(TOL.gold.pct,TOL.silver.pct,sw)/100,silverNow=sw>.5;
  const cols=['brown','black','red'];
  const bands=cols.map((col,i)=>({col,p:1,lab:i<2?String(BY[col][1]):'×'+fmt(mult(col))}));
  bands.push({col:silverNow?'silver':'gold',p:ap(t,d*.14,.7),lab:'±'+(silverNow?10:5)+'%'});
  resistor(c,200,cy,bands);
  tx(c,fmt(v)+' Ω',200,cy-58,22,ACC,'center',700);
  /* number line 860..1140 -> x 40..360 */
  const X=n=>40+(n-860)/280*320,ay=440,lo=v*(1-tol),hi=v*(1+tol);
  fade(c,ap(t,d*.28,.6),()=>{
    c.save();c.fillStyle='rgba(255,240,77,.28)';c.fillRect(X(lo),ay-20,X(hi)-X(lo),20);
    c.shadowColor='#fff';c.shadowBlur=8;c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(40,ay);c.lineTo(360,ay);c.stroke();c.restore();
    [900,950,1000,1050,1100].forEach(n=>{c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(X(n),ay);c.lineTo(X(n),ay+7);c.stroke();tx(c,String(n),X(n),ay+20,12,n===v?ACC:DIM)});
    c.strokeStyle=ACC;c.lineWidth=3;[lo,hi].forEach(n=>{c.beginPath();c.moveTo(X(n),ay-26);c.lineTo(X(n),ay+2);c.stroke()});
    tx(c,String(Math.round(lo)),X(lo),ay-36,14,ACC,'center',700);tx(c,String(Math.round(hi)),X(hi),ay-36,14,ACC,'center',700);
    tx(c,'±'+Math.round(tol*100)+'%',X(v),ay-10,15,WHITE,'center',700)});
  fade(c,ap(t,d*.4,.6),()=>{const p=Math.round(tol*100);tx(c,fmt(v)+' Ω = '+(v/1000)+' kΩ, ±'+p+'%',200,540,19,WHITE,'center',700);tx(c,'real value lies between '+Math.round(lo)+' and '+Math.round(hi)+' Ω',200,570,13,DIM)});
}

/* ===== Scene 6 — try one yourself ===== */
function S6(c,w,h,t,st,s){
  const d=dur(5),cols=['yellow','violet','orange'],cy=330,v=value('yellow','violet','orange');
  const q=1-ap(t,d*.42,.4);
  const T=[d*.5,d*.6,d*.72,d*.8,d*.86];
  /* until each band is read, its label shows the colour name instead of the value */
  reader(c,t,T,cy,cols,'gold',(i,v2)=>t<T[i===3?2:i]?(i<3?cols[i]:'gold'):v2);
  fade(c,q,()=>{tx(c,'What value?',200,440,24,ACC,'center',700);tx(c,'yellow, violet, orange, gold',200,472,15,WHITE)});
  fade(c,ap(t,T[4],.5),()=>tx(c,fmt(v)+' Ω = '+(v/1000)+' kΩ ±5%',200,440,24,ACC,'center',700));
  fade(c,ap(t,d*.9,.6),()=>{tx(c,'Five-band resistors use three digits,',200,540,14,WHITE);tx(c,'then the multiplier and tolerance.',200,562,14,WHITE)});
}

MOTIONS.r023={topic:'pelec',quiz:'ocirc-1',voice:'am_michael',theme:'neon',audio:'r023',dur:[10.87, 7.23, 10.95, 12.89, 12.19, 14.33],scenes:[
{title:"Four bands, one value",say:"Small resistors are too tiny to print numbers on, so many are marked with coloured bands instead. Those bands are a code for the resistance, measured in ohms.",hold:1200,draw:S1},
{title:"The photo",say:"Here is the real thing. Each resistor has a row of bands near one end, and the bands read as a short number.",hold:1200,draw:S2,pic:P2},
{title:"Colour means digit",say:"Each colour stands for a digit. Black is zero, brown one, red two, orange three, yellow four, green five, blue six, violet seven, grey eight, white nine.",hold:1200,draw:S3},
{title:"Two digits, then a multiplier",say:"On a four-band resistor, the first two bands give two digits. The third band is a multiplier: it tells you how many zeros to add, so brown means one zero, red two, orange three.",hold:1200,draw:S4},
{title:"The fourth band is tolerance",say:"The last band is the tolerance, which says how far the real value may be from the marked one. Gold means plus or minus five percent. Silver means plus or minus ten percent.",hold:1200,draw:S5},
{title:"Try one yourself",say:"Try one. Yellow, violet, orange, gold. Yellow is four, violet is seven, orange means three zeros. That is forty-seven thousand ohms, or forty-seven kilo-ohms, plus or minus five percent.",hold:1200,draw:S6}
]};
})();
