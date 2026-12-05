/* ===== MIG BASICS (weld · blue blueprint theme) ===== */
(()=>{
/* Blue theme draws white-line diagrams on a blue grid: the canvas is greyscaled,
   brightened and screen-blended, so everything here is drawn in white/light tones.
   Meaning is carried by line style (schematic vs photo), labels and motion. */
const W='#ffffff', W2='rgba(255,255,255,.78)', W3='rgba(255,255,255,.5)', W4='rgba(255,255,255,.2)';
const MONO='"Space Mono",monospace';

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
/* Space Mono label (blueprint lettering) */
function mono(c,txt,x,y,size,col,align){c.font=`700 ${size}px ${MONO}`;c.fillStyle=col||W;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
/* small muted caption */
function cap(c,txt,x,y,size,col,align){c.font=`500 ${size||12}px ${MONO}`;c.fillStyle=col||W3;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
/* outlined box with centered text */
function obox(c,x,y,bw,bh,txt,size,col,lw){c.strokeStyle=col||W;c.lineWidth=lw||2;c.lineJoin='round';rr(c,x-bw/2,y-bh/2,bw,bh,4);c.stroke();if(txt)mono(c,txt,x,y,size||16,col||W)}

/* ================= Scene 1 — Title: what MIG means ================= */
function S1(c,w,h,t,st,s){
  const full='MIG basics';
  const k=Math.floor(clamp((t-.2)/.5,0,1)*full.length);
  const shown=full.slice(0,k);
  mono(c,shown,w*.5,h*.20,46*s,W);
  if(k<full.length && Math.floor(t*2)%2===0){const tw=c.measureText(shown).width;c.fillStyle=W3;c.fillRect(w*.5+tw/2+6*s,h*.20-22*s,10*s,40*s)}
  const words=[['M','Metal'],['I','Inert'],['G','Gas']];
  const xs=[w*.24,w*.5,w*.76], y=h*.42;
  words.forEach((p,i)=>{
    const la=ap(t,1.1+i*.5,.3); if(la<=0)return;
    const ex=ap(t,1.45+i*.5,.45);
    const bw=lerp(44*s,128*s,ex), bh=46*s;
    c.globalAlpha=la;
    obox(c,xs[i],y,bw,bh,'',W,2*s);
    const n=1+Math.round((p[1].length-1)*ex);
    mono(c,p[1].slice(0,n),xs[i],y,15*s,W);
    c.globalAlpha=1});
  const sa=ap(t,3.6,.5);
  if(sa>0){c.globalAlpha=sa;cap(c,'also called GMAW · gas metal arc welding',w*.5,h*.66,12.5*s,W3);c.globalAlpha=1}
}

/* ================= Scene 2 — A real MIG welder (labelled photo) ================= */
const P2={n:'r014-welder',box:[.12,.25,.76,.30]};
function S2(c,w,h,t,st,s){
  cap(c,'Reference photo',w*.5,h*.59,12*s,W3);
  callouts(c,w,h,t,s,P2,[
    [.40,.73,'gun',.20,.66],
    [.65,.22,'wire spool',.80,.66],
    [.33,.45,'welder machine',.50,.74],
  ],W);
}

/* ================= Scene 3 — The gun, in cross-section ================= */
function S3(c,w,h,t,st,s){
  cap(c,'simplified diagram',w*.5,h*.905,11.5*s,W3);
  const nx=w*.5;
  /* spool icon turning */
  const spx=nx, spy=h*.30, R=24*s;
  c.strokeStyle=W2;c.lineWidth=2*s;c.beginPath();c.arc(spx,spy,R,0,7);c.stroke();
  c.strokeStyle=W3;c.lineWidth=2*s;c.beginPath();c.arc(spx,spy,R*.32,0,7);c.stroke();
  c.strokeStyle=W2;c.lineWidth=1.6*s;
  for(let i=0;i<4;i++){const a=t*1.8+i*Math.PI/2;c.beginPath();c.moveTo(spx,spy);c.lineTo(spx+Math.cos(a)*R*.8,spy+Math.sin(a)*R*.8);c.stroke()}
  /* wire from spool down through the nozzle */
  const wy0=spy+R, wy1=h*.64;
  c.strokeStyle=W2;c.lineWidth=2.5*s;c.lineCap='round';
  c.beginPath();c.moveTo(nx,wy0);c.lineTo(nx,wy1);c.stroke();
  /* moving dots along the wire (feed direction) */
  c.fillStyle=W;
  for(let d=(t*70*s)%22*s; d<wy1-wy0; d+=22*s){c.beginPath();c.arc(nx,wy0+d,2.6*s,0,7);c.fill()}
  /* nozzle (cone) */
  const nTop=h*.34, nBot=h*.56, nwT=54*s, nwB=13*s;
  c.strokeStyle=W;c.lineWidth=2.2*s;c.lineJoin='round';
  c.beginPath();c.moveTo(nx-nwT,nTop);c.lineTo(nx+nwT,nTop);c.lineTo(nx+nwB,nBot);c.lineTo(nx-nwB,nBot);c.closePath();c.stroke();
  /* contact tip tube inside the nozzle */
  c.strokeStyle=W2;c.lineWidth=2*s;
  c.beginPath();c.moveTo(nx-7*s,h*.47);c.lineTo(nx-7*s,h*.56);c.lineTo(nx+7*s,h*.56);c.lineTo(nx+7*s,h*.47);c.stroke();
  /* labels */
  c.strokeStyle=W3;c.lineWidth=1.5*s;
  c.beginPath();c.moveTo(nx+nwB,h*.50);c.lineTo(nx+34*s,h*.50);c.stroke();
  mono(c,'contact tip',nx+38*s,h*.50,12.5*s,W,'left');
  c.beginPath();c.moveTo(nx-nwT,h*.40);c.lineTo(nx-64*s,h*.40);c.stroke();
  mono(c,'nozzle',nx-68*s,h*.40,12.5*s,W,'right');
}

/* ----- shared weld-diagram parts (scenes 4 & 5) ----- */
function plates(c,w,h,s){
  const topY=h*.62, botY=h*.72, gap=0, x0=w*.12, x1=w*.88, cx=w*.5;
  c.lineJoin='round';
  [[x0,x1]].forEach(([a,b])=>{
    c.fillStyle=W4;rr(c,a,topY,b-a,botY-topY,3*s);c.fill();
    c.strokeStyle=W2;c.lineWidth=2*s;c.stroke()});
}
function arcFlicker(c,x0,y0,x1,y1,t,s){
  const segs=7;
  c.strokeStyle=W;c.lineWidth=3*s;c.lineCap='round';c.lineJoin='round';
  c.beginPath();
  for(let i=0;i<=segs;i++){const f=i/segs;const x=lerp(x0,x1,f)+(i>0&&i<segs?Math.sin(t*33+i*5.7)*3*s:0);const y=lerp(y0,y1,f);i?c.lineTo(x,y):c.moveTo(x,y)}
  c.stroke();
  c.fillStyle='rgba(255,255,255,.16)';
  c.beginPath();c.ellipse((x0+x1)/2,(y0+y1)/2,26*s,Math.abs(y1-y0)/2+8*s,0,0,7);c.fill();
}
function drawPool(c,x,y,t,s){
  const rx=15*s, ry=8.5*s;
  c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.ellipse(x,y,rx+9*s,ry+6*s,0,0,7);c.fill();
  c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.clip();
  c.fillStyle=W2;c.fillRect(x-rx,y-ry,rx*2,ry*2);
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.2*s;
  for(let d=-rx;d<rx;d+=5*s){c.beginPath();c.moveTo(x+d,y-ry);c.lineTo(x+d+ry,y+ry);c.stroke()}
  c.restore();
  c.strokeStyle=W;c.lineWidth=1.8*s;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.stroke();
}
function drawBead(c,x0,x1,y,hh,t,s,porous){
  if(x1<=x0+4*s)return;
  if(porous){
    c.strokeStyle=W2;c.lineWidth=1.8*s;c.lineJoin='round';
    rr(c,x0,y-hh/2,x1-x0,hh,hh/2);c.stroke();
    c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.2*s;
    for(let x=x0+7*s;x<x1-3*s;x+=10*s){c.beginPath();c.arc(x,y,2.6*s,0,7);c.stroke()}
  }else{
    c.fillStyle='rgba(255,255,255,.85)';
    rr(c,x0,y-hh/2,x1-x0,hh,hh/2);c.fill();
    c.strokeStyle=W;c.lineWidth=1.5*s;c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.2*s;
    for(let x=x0+6*s;x<x1-3*s;x+=9*s){c.beginPath();c.arc(x,y-hh*.12,2.6*s,Math.PI,0);c.stroke()}
  }
}
function weldPoolProg(t){return ease(clamp((t-1.2)/6.0,0,1))}

/* ================= Scene 4 — The arc and the weld pool ================= */
function S4(c,w,h,t,st,s){
  cap(c,'simplified diagram',w*.5,h*.905,11.5*s,W3);
  plates(c,w,h,s);
  const px=lerp(w*.30,w*.70,weldPoolProg(t)), nx=px, tipY=h*.50, topY=h*.62;
  c.strokeStyle=W2;c.lineWidth=2.5*s;c.lineCap='round';
  c.beginPath();c.moveTo(nx,h*.27);c.lineTo(nx,tipY);c.stroke();
  arcFlicker(c,nx,tipY,nx,topY,t,s);
  drawPool(c,px,topY+h*.015,t,s);
  drawBead(c,w*.13,px-14*s,topY+h*.015,h*.045,t,s,false);
  arrow(c,w*.24,h*.84,w*.74,h*.84,W2,2.5*s);
  cap(c,'travel direction',w*.5,h*.84+20*s,12*s,W3);
}

/* ================= Scene 5 — The shielding gas ================= */
function S5(c,w,h,t,st,s){
  cap(c,'simplified diagram',w*.5,h*.905,11.5*s,W3);
  const off=ap(t,5.0,.9), gasA=1-off;
  const px=lerp(w*.30,w*.70,weldPoolProg(t)), nx=px, tipY=h*.50, topY=h*.62, ny=h*.29;
  /* pale halo of gas flowing down from the nozzle ring around arc + pool */
  if(gasA>0){c.globalAlpha=gasA*.5;
    c.fillStyle='rgba(255,255,255,.28)';
    c.beginPath();c.moveTo(nx-11*s,ny);c.lineTo(nx+11*s,ny);c.lineTo(nx+36*s,h*.66);c.lineTo(nx-36*s,h*.66);c.closePath();c.fill();
    c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.4*s;c.stroke();
    c.globalAlpha=1}
  /* nozzle ring (gas source) */
  c.strokeStyle=W;c.lineWidth=2*s;
  c.beginPath();c.moveTo(nx-11*s,ny);c.lineTo(nx+11*s,ny);c.stroke();
  plates(c,w,h,s);
  c.strokeStyle=W2;c.lineWidth=2.5*s;c.lineCap='round';
  c.beginPath();c.moveTo(nx,h*.27);c.lineTo(nx,tipY);c.stroke();
  arcFlicker(c,nx,tipY,nx,topY,t,s);
  drawPool(c,px,topY+h*.015,t,s);
  drawBead(c,w*.13,px-14*s,topY+h*.015,h*.045,t,s,off>.02);
  /* O2 / N2 labels drift in from the sides and bounce off the halo; reach the pool when gas is off */
  const edgeL=nx-36*s-20*s, edgeR=nx+36*s+20*s;
  const oy=lerp(h*.50,h*.63,off);
  [['O₂ N₂',-16*s,edgeL,1],['O₂ N₂',w+16*s,edgeR,1]].forEach((o,i)=>{
    const cyc=1.9, ph=(t-0.8)/cyc;
    const tri=1-Math.abs((ph%2)-1);
    const gx=lerp(o[1],o[2],tri);
    const x=lerp(gx,px,off);
    const a=ap(t,0.8,.4);
    if(a>0){c.globalAlpha=a;mono(c,o[0],x,oy,12*s,W,'center');c.globalAlpha=1}});
  if(off>0){c.globalAlpha=off;
    const bx=(w*.13+px-14*s)/2;
    c.strokeStyle=W3;c.lineWidth=1.4*s;
    c.beginPath();c.moveTo(bx,topY+h*.025);c.lineTo(bx,h*.79-12*s);c.stroke();
    cap(c,'porosity',w*.5,h*.79+4*s,12*s,W);
    c.globalAlpha=1}
}

/* ================= Scene 6 — Safety, and what to remember ================= */
const P6={n:'r014-helmet',box:[.04,.28,.42,.30]};
function S6(c,w,h,t,st,s){
  /* warning on the right: arc light = eye burn */
  const ex=w*.72, ey=h*.30;
  const wa=ap(t,.6,.5);
  if(wa>0){c.globalAlpha=wa;
    /* eye (almond) */
    c.strokeStyle=W;c.lineWidth=2.2*s;c.lineJoin='round';
    c.beginPath();c.ellipse(ex,ey,30*s,17*s,0,0,7);c.stroke();
    c.fillStyle=W2;c.beginPath();c.arc(ex,ey,6*s,0,7);c.fill();
    /* spark / arc rays hitting the eye */
    c.strokeStyle=W3;c.lineWidth=1.5*s;
    for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.5;c.beginPath();c.moveTo(ex+Math.cos(a)*10*s,ey+Math.sin(a)*10*s);c.lineTo(ex+Math.cos(a)*24*s,ey+Math.sin(a)*24*s);c.stroke()}
    mono(c,'arc light',ex,ey-30*s,13*s,W);
    mono(c,'= eye burn',ex,ey+34*s,13*s,W);
    c.globalAlpha=1}
  /* recap card of three lines typing in */
  const cax=w*.06, cay=h*.66, caw=w*.88, cah=h*.26;
  const ca=ap(t,2.4,.4);
  if(ca>0){c.globalAlpha=ca;
    c.fillStyle='rgba(255,255,255,.08)';rr(c,cax,cay,caw,cah,8*s);c.fill();
    c.strokeStyle=W3;c.lineWidth=1.6*s;c.stroke();
    c.globalAlpha=1}
  const lines=['Wire = electrode + filler','Arc melts both','Gas protects the pool'];
  lines.forEach((ln,i)=>{
    const t0=2.6+i*.7;
    const n=Math.floor(clamp((t-t0)/.09,0,1)*ln.length);
    if(t>t0){c.globalAlpha=clamp((t-t0)/.15,0,1);mono(c,ln.slice(0,n),cax+caw*.06,cay+cah*.28+i*22*s,13.5*s,W,'left');c.globalAlpha=1}});
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r014={topic:'weld',quiz:'weld-1',voice:'af_bella',theme:'blue',audio:'r014',dur:[8.23, 6.07, 7.15, 7.08, 6.99, 7.03],scenes:[
{title:"What MIG means",say:"MIG welding joins metal with an electric arc and a wire that feeds itself. MIG stands for metal inert gas.",hold:1400,draw:S1},
{title:"A real MIG welder",say:"A MIG welder has a gun in your hand, a spool of wire inside the machine, and a gas bottle.",hold:1400,draw:S2,pic:P2},
{title:"The gun, in cross-section",say:"Inside the gun, a motor pushes the wire out through the tip. The wire is both the electrode and the filler metal.",hold:1400,draw:S3},
{title:"The arc and the weld pool",say:"Electricity jumps from the wire to the metal. That arc melts both, and they merge into a pool that freezes into the weld.",hold:1400,draw:S4},
{title:"The shielding gas",say:"Gas flows out around the wire to push air away from the hot metal. Without it, the weld would be full of holes and weak.",hold:1400,draw:S5},
{title:"Safety, and what to remember",say:"Always wear a welding helmet, because the arc light can burn your eyes. And wind can blow the shielding gas away.",hold:1400,draw:S6,pic:P6}
]};
})();
