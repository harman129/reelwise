/* ===== CHIPS AND SOCs (phone · neon theme) ===== */
(()=>{
/* Neon palette: the theme applies saturate(2.4) contrast(1.15) + drop-shadow to the
   canvas, so colours come out strong. Meaning is carried by a clear colour code
   (pink=CPU/design, cyan=image/GPU path, amber=output/power) and by text labels. */
const PK='#ff2d95', CY='#00e5ff', YL='#fff04d', WH='#ffffff';
const MU='rgba(255,255,255,.72)', DI='rgba(255,255,255,.30)', FA='rgba(255,255,255,.10)';

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}          /* appear 0→1 */
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||WH;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function glow(c,col,blur){c.shadowColor=col;c.shadowBlur=blur}

/* ================= Scene 1 — The phone's brain is one chip ================= */
function S1(c,w,h,t,st,s){
  /* title glows on */
  const ta=ap(t,.3,.6);
  if(ta>0){c.globalAlpha=ta;c.save();glow(c,PK,16*s);hl(c,'Chips and SoCs',w*.5,h*.285,34*s,WH);c.restore();c.globalAlpha=1}
  /* glowing phone outline, drawn from its edges */
  const pw=150*s, ph=316*s, px=w*.5, py=h*.545, R=22*s;
  const per=2*((pw-2*R)+(ph-2*R))+2*Math.PI*R;
  const pr=ease(clamp((t-.45)/1.3,0,1));
  c.lineJoin='round';c.strokeStyle=WH;c.lineWidth=2.6*s;
  rr(c,px-pw/2,py-ph/2,pw,ph,R);
  if(pr<1){c.setLineDash([per,per]);c.lineDashOffset=per*(1-pr)}else c.setLineDash([]);
  c.stroke();c.setLineDash([]);
  /* dark board with faint traces, revealed as the back panel fades out */
  const bx=px-pw/2+10*s, by=py-ph/2+10*s, bw=pw-20*s, bh=ph-20*s;
  c.fillStyle='#241238';rr(c,bx,by,bw,bh,10*s);c.fill();
  c.strokeStyle=DI;c.lineWidth=1.4*s;c.stroke();
  c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=1*s;
  for(let i=0;i<5;i++){const yy=by+18*s+i*((bh-36*s)/4);c.beginPath();c.moveTo(bx+6*s,yy);c.lineTo(bx+bw-6*s,yy+(i%2?6*s:-6*s));c.stroke()}
  /* one square chip pulsing in the middle */
  const ch=44*s, cx=px, cy=py+6*s, pu=1+0.10*Math.sin(t*3.4);
  c.save();glow(c,CY,16*s);c.fillStyle=CY;rr(c,cx-ch*pu/2,cy-ch*pu/2,ch*pu,ch*pu,6*s);c.fill();c.restore();
  hl(c,'SoC',cx,cy,12*s,'#0d2a2a');
  /* back panel that fades out to show the board + chip */
  const bp=ap(t,1.9,.9);
  if(bp<1){c.globalAlpha=1-bp;c.fillStyle='#1b0f33';rr(c,bx,by,bw,bh,10*s);c.fill();c.globalAlpha=1}
  /* "SoC = system on a chip" types in under the chip */
  const line='SoC = system on a chip';
  const k=Math.floor(clamp((t-2.9)/.9,0,1)*line.length);
  if(t>2.9)hl(c,line.slice(0,k),px,by+bh+26*s,13.5*s,CY);
}

/* ================= Scene 2 — A real chip, up close (labelled picture) ================= */
const P2={n:'r015-chip',box:[.14,.26,.72,.32]};
function S2(c,w,h,t,st,s){
  cap2(c,'Real photo',w*.5,h*.60,12*s,MU);
  callouts(c,w,h,t,s,P2,[
    [.46,.56,'the package',.16,.70],
    [.43,.50,'Apple A6',.86,.72],
    [.46,.34,'part number',.86,.46],
  ],CY);
}

/* ================= Scene 3 — Many parts, one piece of silicon ================= */
function S3(c,w,h,t,st,s){
  const cx=w*.5, cy=h*.45, sz=250*s, x0=cx-sz/2, y0=cy-sz/2;
  const a0=ap(t,.4,.6);
  if(a0>0){c.globalAlpha=a0;
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;c.lineJoin='round';
    rr(c,x0,y0,sz,sz,8*s);c.stroke();c.globalAlpha=1}
  /* four labelled blocks (generic — the plan says not to claim a real layout) */
  const blocks=[['CPU',-1,-1,PK],['GPU',1,-1,PK],['Image\nprocessor',-1,1,CY],['Memory\ncontroller',1,1,YL]];
  blocks.forEach((b)=>{
    const txt=b[0], sx=b[1], sy=b[2], col=b[3];
    const bw=sz*.44, bh=sz*.40;
    const bx=cx+sx*sz*.25-bw/2, by=cy+sy*sz*.25-bh/2;
    c.fillStyle='rgba(255,255,255,.05)';rr(c,bx,by,bw,bh,6*s);c.fill();
    c.strokeStyle=col;c.lineWidth=1.6*s;c.stroke();
    const lines=txt.split('\n');
    lines.forEach((ln,i)=>{hl(c,ln,bx+bw/2,by+bh/2+(i-(lines.length-1)/2)*(lines.length>1?13*s:0),lines.length>1?10.5*s:13*s,col)});
  });
  /* caption */
  const ca=ap(t,1.1,.5);
  if(ca>0){c.globalAlpha=ca;label(c,'Simplified, not a real layout',cx,h*.78,11.5*s,MU);c.globalAlpha=1}
  /* camera icon (left) → Image processor (bottom-left) → screen icon (below) */
  const flowY=cy+sz*.25, camX=x0-40*s, ipX=cx-sz*.25, scrY=y0+sz+46*s;
  const camA=ap(t,1.7,.5);
  if(camA>0){c.globalAlpha=camA;iconCam(c,camX,flowY,s,PK);c.globalAlpha=1}
  const scrA=ap(t,1.7,.5);
  if(scrA>0){c.globalAlpha=scrA;iconScr(c,ipX,scrY,s);c.globalAlpha=1}
  /* trace */
  const trA=ap(t,2.0,.4);
  if(trA>0){c.globalAlpha=trA*.7;c.strokeStyle=DI;c.lineWidth=1.6*s;c.lineCap='round';
    c.beginPath();c.moveTo(camX+16*s,flowY);c.lineTo(ipX,flowY);c.lineTo(ipX,scrY-16*s);c.stroke();c.globalAlpha=1}
  /* "take a photo" prompt */
  const prA=ap(t,1.9,.5);
  if(prA>0){c.globalAlpha=prA;label(c,'take a photo',6*s,flowY-30*s,10*s,PK,'left');c.globalAlpha=1}
  /* pulse dot: camera → image processor (t 2.3–3.1), then down to screen (3.1–3.9) */
  let pp=0, py2=0;
  if(t<3.1){const f=clamp((t-2.3)/.8,0,1);pp=lerp(camX+16*s,ipX,ease(f));py2=flowY}
  else{const f=clamp((t-3.1)/.8,0,1);pp=ipX;py2=lerp(flowY,scrY-16*s,ease(f))}
  if(t>2.3){c.save();glow(c,CY,10*s);c.fillStyle=CY;c.beginPath();c.arc(pp,py2,4.5*s,0,7);c.fill();c.restore()}
  /* Image processor block lights when the pulse arrives */
  const ipOn=ap(t,3.1,.4);
  if(ipOn>0){c.globalAlpha=ipOn;
    c.strokeStyle=CY;c.lineWidth=3*s;rr(c,ipX-sz*.22,cy+sz*.25-sz*.20,sz*.44,sz*.40,6*s);c.stroke();
    c.globalAlpha=1}
  /* screen icon lights last */
  const scOn=ap(t,3.9,.4);
  if(scOn>0){c.save();glow(c,YL,12*s);c.globalAlpha=scOn;iconScr(c,ipX,scrY,s,true);c.restore();c.globalAlpha=1}
}

function iconCam(c,x,y,s,col){c.strokeStyle=col||PK;c.lineWidth=2*s;c.lineJoin='round';rr(c,x-14*s,y-11*s,28*s,22*s,4*s);c.stroke();c.beginPath();c.arc(x,y,6*s,0,7);c.stroke();c.fillStyle=col||PK;c.beginPath();c.arc(x,y,2.4*s,0,7);c.fill()}
function iconScr(c,x,y,s,lit){c.strokeStyle=WH;c.lineWidth=2*s;c.lineJoin='round';rr(c,x-16*s,y-12*s,32*s,24*s,4*s);c.stroke();if(lit){c.save();glow(c,YL,12*s);c.fillStyle=YL;c.fillRect(x-12*s,y-8*s,24*s,16*s);c.restore()}else{c.fillStyle=FA;c.fillRect(x-12*s,y-8*s,24*s,16*s)}}

/* ================= Scene 4 — Tiny switches ================= */
function wire(c,x0,x1,y,s,col){c.strokeStyle=col||WH;c.lineWidth=3*s;c.lineCap='round';c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke()}
function bulb(c,x,y,s,on){const R=12*s;
  c.strokeStyle=WH;c.lineWidth=2*s;c.beginPath();c.arc(x,y,R,0,7);c.stroke();
  c.strokeStyle=on?YL:'rgba(255,255,255,.4)';c.lineWidth=1.6*s;
  c.beginPath();c.moveTo(x-5*s,y);c.lineTo(x,y-6*s);c.lineTo(x+5*s,y);c.stroke();
  c.fillStyle=MU;c.fillRect(x-5*s,y+R,10*s,6*s);
  if(on){c.save();glow(c,YL,14*s);c.fillStyle='rgba(255,240,77,.35)';c.beginPath();c.arc(x,y,R+5*s,0,7);c.fill();c.restore()}}
function sw(c,x,y,s,on,col){const g=13*s;
  c.strokeStyle=WH;c.lineWidth=3*s;c.lineCap='round';
  c.beginPath();c.moveTo(x-30*s,y);c.lineTo(x-g,y);c.stroke();
  c.beginPath();c.moveTo(x+g,y);c.lineTo(x+30*s,y);c.stroke();
  c.strokeStyle=DI;c.lineWidth=1.6*s;c.beginPath();c.moveTo(x,y-6*s);c.lineTo(x,y-24*s);c.stroke();
  if(on){c.strokeStyle=col||PK;c.lineWidth=4*s;c.lineCap='round';c.beginPath();c.moveTo(x-g,y);c.lineTo(x+g,y);c.stroke();
    c.fillStyle=col||PK;c.beginPath();c.arc(x,y-24*s,3*s,0,7);c.fill()}
  else{c.strokeStyle=WH;c.lineWidth=3*s;c.lineCap='round';c.beginPath();c.moveTo(x-g,y);c.lineTo(x-4*s,y-12*s);c.stroke();
    c.fillStyle=MU;c.beginPath();c.arc(x,y-24*s,3*s,0,7);c.fill()}}

function S4(c,w,h,t,st,s){
  /* Part A — one switch (off → on) */
  const yA=h*.295, xA=w*.46, bA=w*.82;
  const onA=ap(t,2.0,.5);
  hl(c,'one switch',w*.5,h*.255,13*s,MU);
  wire(c,w*.08,xA-13*s,yA,s);
  sw(c,xA,yA,s,onA>.5,PK);
  wire(c,xA+13*s,bA-14*s,yA,s);
  bulb(c,bA,yA,s,onA>.5);
  if(onA>.5){hl(c,'on = 1',xA,h*.385,14*s,YL)}else{hl(c,'off = 0',xA,h*.385,14*s,MU)}
  /* Part B — two switches in series (bulb only when both on) */
  const yB=h*.66, s1=w*.40, s2=w*.60, bB=w*.86;
  const p1=ap(t,5.0,.5), p2=ap(t,6.0,.5), both=p1>.5&&p2>.5;
  const bA2=ap(t,4.0,.6);
  if(bA2>0){c.globalAlpha=bA2;
    wire(c,w*.08,s1-13*s,yB,s);sw(c,s1,yB,s,p1>.5,PK);
    wire(c,s1+13*s,s2-13*s,yB,s);sw(c,s2,yB,s,p2>.5,PK);
    wire(c,s2+13*s,bB-14*s,yB,s);bulb(c,bB,yB,s,both);
    hl(c,'two switches in series',w*.5,h*.58,13*s,MU);
    c.globalAlpha=1}
  if(both){hl(c,'both on → output on',w*.5,h*.74,14*s,YL)}
  else if(bA2>0){hl(c,'both on → output on',w*.5,h*.74,14*s,DI)}
  /* caption */
  const ca=ap(t,1.2,.5);
  if(ca>0){c.globalAlpha=ca;label(c,'Simplified switch model',w*.5,h*.95,11.5*s,MU);c.globalAlpha=1}
}

/* ================= Scene 5 — Made on wafers (labelled picture) ================= */
const P5={n:'r015-wafer',box:[.10,.22,.80,.26]};
function S5(c,w,h,t,st,s){
  label(c,'Real photo',w*.5,h*.50,12*s,MU);
  /* drawn blank wafer beside the photo, with a grid of dies that separate into chips */
  const cxc=w*.5, cyc=h*.62, R=62*s;
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;
  c.beginPath();c.arc(cxc,cyc,R,0,7);c.stroke();
  label(c,'a wafer (drawn)',cxc,cyc+R+16*s,11*s,MU);
  const grid=3, cell=26*s, chip=16*s;
  for(let r=0;r<grid;r++)for(let q=0;q<grid;q++){
    const idx=r*grid+q, t0=3.4+idx*.42;
    const f=ease(clamp((t-t0)/.6,0,1));
    const gx=cxc+(q-1)*cell, gy=cyc+(r-1)*cell;
    const tx=w*.115+idx*(chip+13*s), ty=h*.86;
    const x=lerp(gx,tx,f), y=lerp(gy,ty,f);
    const col=idx%2?PK:CY;
    c.save();glow(c,col,6*s);c.fillStyle=col;c.fillRect(x-chip/2,y-chip/2,chip,chip);c.restore();
  }
  /* caption + result label */
  const ca=ap(t,4.6,.5);
  if(ca>0){c.globalAlpha=ca;label(c,'wafers are cut into separate chips',w*.5,h*.775,11.5*s,MU);c.globalAlpha=1}
  const ra=ap(t,7.2,.5);
  if(ra>0){c.globalAlpha=ra;label(c,'each square = one chip',w*.5,h*.93,11*s,YL);c.globalAlpha=1}
}

/* ================= Scene 6 — Design and manufacture ================= */
function S6(c,w,h,t,st,s){
  /* three boxes in a row, arrows light in turn */
  const boxes=[['Design',PK,'Apple · Qualcomm'],['Foundry',CY,'TSMC · Samsung'],['Phone',YL,'']];
  const bw=86*s, bh=64*s, y=h*.40;
  const xs=[w*.17,w*.5,w*.83];
  boxes.forEach((b,k)=>{
    const bx=xs[k], x=bx-bw/2, y0=y-bh/2;
    const a=ap(t,.5+k*.7,.5);
    if(a>0){c.globalAlpha=a;
      c.fillStyle='rgba(255,255,255,.06)';rr(c,x,y0,bw,bh,10*s);c.fill();
      c.strokeStyle=b[1];c.lineWidth=2*s;c.stroke();
      hl(c,b[0],bx,y-4*s,16*s,b[1]);
      if(b[2])hl(c,b[2],bx,y+bh/2+16*s,11*s,MU);
      c.globalAlpha=1}
  });
  /* arrows between boxes */
  const ar1=ap(t,1.6,.5), ar2=ap(t,2.4,.5);
  const ay=y;
  if(ar1>0){c.globalAlpha=ar1;arrow(c,w*.17+bw/2+6*s,ay,w*.5-bw/2-6*s,ay,PK,2.6*s);c.globalAlpha=1}
  if(ar2>0){c.globalAlpha=ar2;arrow(c,w*.5+bw/2+6*s,ay,w*.83-bw/2-6*s,ay,CY,2.6*s);c.globalAlpha=1}
  /* end on the opening phone outline with its chip glowing */
  const pa=ap(t,4.0,.7);
  if(pa>0){c.globalAlpha=pa;
    const pw=110*s, ph=200*s, px=w*.5, py=h*.76, R=18*s;
    c.lineJoin='round';c.strokeStyle=WH;c.lineWidth=2.4*s;
    rr(c,px-pw/2,py-ph/2,pw,ph,R);c.stroke();
    const ch=30*s, cyy=py, pu=1+0.12*Math.sin(t*3.6);
    c.save();glow(c,CY,14*s);c.fillStyle=CY;rr(c,px-ch*pu/2,cyy-ch*pu/2,ch*pu,ch*pu,5*s);c.fill();c.restore();
    hl(c,'SoC',px,cyy,9*s,'#0d2a2a');
    c.globalAlpha=1}
}

/* small muted caption helper */
function cap2(c,txt,x,y,size,col,align){c.font=`500 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||MU;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r015={topic:'phone',quiz:'phone-1',voice:'af_heart',theme:'neon',audio:'r015',dur:[4.9, 5.91, 6.05, 6.87, 9.43, 7.9],scenes:[
{title:"The phone's brain is one chip",say:"The brain of your phone is one small chip. It is called a system on a chip, or SoC.",hold:1400,draw:S1},
{title:"A real chip, up close",say:"Here is a real phone chip. Under the package sits a thin square of silicon, packed with tiny circuits.",hold:1400,draw:S2,pic:P2},
{title:"Many parts, one piece of silicon",say:"On an SoC, the processor, the graphics unit and the camera processor all share one piece of silicon.",hold:1400,draw:S3},
{title:"Tiny switches",say:"Every chip is built from transistors, tiny switches that are either on or off. A phone chip has billions of them.",hold:1400,draw:S4},
{title:"Made on wafers",say:"Chips are made many at a time on a thin round slice of silicon called a wafer. Patterns are printed onto it with light, then the wafer is cut into separate chips.",hold:1400,draw:S5,pic:P5},
{title:"Design and manufacture",say:"Companies like Apple and Qualcomm design phone chips, and factories called foundries, such as TSMC and Samsung, make them.",hold:1400,draw:S6}
]};
})();
