/* ===== TAPE MEASURE: how a retractable tape measure works (parch) ===== */
(()=>{
const INK='#3b2a1a', MUT='#7a6a52', RED='#8b2d1a', BLU='#3e5a76', PAP='#f2e2bd';
const IMG={};
function imgFor(n){if(!IMG[n]){const im=new Image();im.src='img/'+n+'.jpg';IMG[n]=im}return IMG[n]}
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Caveat,cursive,sans-serif`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function seg(c,x0,y0,x1,y1,col,lw){c.strokeStyle=col||INK;c.lineWidth=lw||2;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()}

/* photo card on parchment (drawn on canvas, credited in text below it) */
function drawPhoto(c,n,x,y,bw,s){const p=PICS[n],H=bw/p.ar,im=imgFor(n);
  c.fillStyle='rgba(255,255,255,.55)';c.fillRect(x-3*s,y-3*s,bw+6*s,H+6*s);
  c.strokeStyle=INK;c.lineWidth=1.8*s;c.strokeRect(x-3*s,y-3*s,bw+6*s,H+6*s);
  if(im.complete&&im.naturalWidth){c.drawImage(im,x,y,bw,H)}else{c.fillStyle='rgba(59,42,26,.10)';c.fillRect(x,y,bw,H)}
  return H}
function photoCredit(c,n,x,y,s){label(c,PICS[n].credit,x,y,8*s,MUT)}

/* a short strip of tape with tick marks, from x0 to x1, centred at y */
function bladeStrip(c,x0,x1,y,s,opts){opts=opts||{};const bh=(opts.bh||5)*s;
  const f=opts.fade==null?1:opts.fade;
  c.globalAlpha=f;c.fillStyle='rgba(255,255,255,.34)';c.fillRect(x0,y-bh,x1-x0,2*bh);
  c.strokeStyle=INK;c.lineWidth=1.5*s;c.strokeRect(x0,y-bh,x1-x0,2*bh);
  if(opts.ticks!==false){const n=opts.ticks||6;
    for(let k=0;k<=n;k++){const tx=lerp(x0,x1,k/n);c.strokeStyle=INK;c.lineWidth=1.3*s;c.beginPath();c.moveTo(tx,y+bh);c.lineTo(tx,y+bh+(k===0?10*s:6*s));c.stroke()}}
  c.globalAlpha=1}

/* ================= Scene 1 — a ruler that rolls up ================= */
function S1(c,w,h,t,st,s){
  const out=ease(clamp((t-.3)/2.0,0,1))*(1-ease(clamp((t-4.6)/1.9,0,1)));
  const caseX=w*.06,caseX2=w*.22,caseY=h*.20,caseY2=h*.30,by=h*.25;
  /* case (outline) */
  c.fillStyle='rgba(255,255,255,.28)';rr(c,caseX,caseY,caseX2-caseX,caseY2-caseY,8*s);c.fill();
  c.strokeStyle=INK;c.lineWidth=2*s;c.stroke();
  seg(c,caseX2-2*s,caseY+8*s,caseX2-2*s,caseY2-8*s,INK,2*s); /* slot */
  /* blade slides out */
  const tip=lerp(caseX2,w*.52,out);
  c.fillStyle='rgba(255,255,255,.55)';c.fillRect(caseX2,by-5*s,tip-caseX2,10*s);
  c.strokeStyle=INK;c.lineWidth=1.6*s;c.strokeRect(caseX2,by-5*s,tip-caseX2,10*s);
  for(let x=caseX2+9*s;x<=tip-3*s;x+=9*s){c.strokeStyle=INK;c.lineWidth=1.2*s;c.beginPath();c.moveTo(x,by+5*s);c.lineTo(x,by+9*s);c.stroke()}
  if(tip>caseX2+6*s){c.fillStyle=INK;c.fillRect(tip-2*s,by-5*s,2*s,14*s)} /* hook at tip */
  hl(c,'blade',w*.36,by+24*s,13*s,MUT);
  const ca=clamp((t-1.6)/.5,0,1);if(ca>0){c.globalAlpha=ca;hl(c,'Blade out, blade in',w*.37,h*.40,15*s,INK);c.globalAlpha=1}
  /* photo on the right */
  const bw=w*.38,px=w*.56,py=h*.18;
  const ph=drawPhoto(c,'r002-tape',px,py,bw,s);
  label(c,'A tape measure (photo)',px+bw/2,py+ph+13*s,12.5*s,INK);
  photoCredit(c,'r002-tape',px+bw/2,py+ph+27*s,s);
  hl(c,'schematic',w*.30,caseY2+16*s,11*s,MUT);
}

/* ================= Scene 2 — why the blade stands up straight ================= */
function S2(c,w,h,t,st,s){
  /* cross-section, exaggerated */
  const a=ease(clamp(t/.9,0,1));
  const yc=h*.21;
  c.strokeStyle=INK;c.lineWidth=2.4*s;c.lineCap='round';
  c.beginPath();
  for(let k=0;k<=48;k++){const u=k/48,x=lerp(w*.24,w*.76,u);const sag=Math.sin(Math.PI*u)*h*.045*a;
    if(k===0)c.moveTo(x,yc+sag);else c.lineTo(x,yc+sag)}
  c.stroke();
  hl(c,'Cross-section, exaggerated',w*.5,yc-22*s,14*s,INK);
  hl(c,'(the blade is curved across its width)',w*.5,yc-8*s,11*s,MUT);
  /* side view: curved blade vs flat strip */
  const b=ease(clamp((t-1.6)/.7,0,1));
  if(b>0){c.globalAlpha=b;
    /* curved blade: case + straight reach */
    const cy=h*.50,caseX=w*.12;
    c.fillStyle='rgba(255,255,255,.28)';rr(c,caseX,cy-16*s,w*.09,32*s,6*s);c.fill();
    c.strokeStyle=INK;c.lineWidth=2*s;c.stroke();
    c.fillStyle='rgba(255,255,255,.5)';c.fillRect(caseX+w*.09,cy-3*s,w*.34,6*s);
    c.strokeStyle=INK;c.lineWidth=1.6*s;c.strokeRect(caseX+w*.09,cy-3*s,w*.34,6*s);
    hl(c,'curved blade',w*.30,cy+26*s,13*s,INK);
    hl(c,'stiff',w*.30,cy+42*s,12*s,MUT);
    /* flat strip: droops */
    const f0=w*.56,f1=w*.90,dy=h*.06;
    seg(c,f0,cy,f0,cy+2*s,INK,1.4*s);
    c.strokeStyle=INK;c.lineWidth=2.4*s;c.beginPath();
    for(let k=0;k<=40;k++){const u=k/40,x=lerp(f0,f1,u);const yy=cy+Math.sin(Math.PI*u)*dy;if(k===0)c.moveTo(x,yy);else c.lineTo(x,yy)}
    c.stroke();
    hl(c,'flat strip',w*.73,cy+dy+22*s,13*s,INK);
    hl(c,'droops',w*.73,cy+dy+38*s,12*s,MUT);
    c.globalAlpha=1}
  const n=ease(clamp((t-3.2)/.6,0,1));if(n>0){c.globalAlpha=n;hl(c,'The curve flattens as it winds onto the reel',w*.5,h*.80,15*s,RED);c.globalAlpha=1}
  hl(c,'schematic',w*.5,h*.86,11*s,MUT);
}

/* ================= Scene 3 — how it pulls itself back ================= */
function S3(c,w,h,t,st,s){
  /* photo: coiled tape measure */
  const bw=w*.34,px=w*.06,py=h*.15;
  const ph=drawPhoto(c,'r002-coil',px,py,bw,s);
  label(c,'A tape measure, coiled (photo)',px+bw/2,py+ph+13*s,12*s,INK);
  label(c,PICS['r002-coil'].credit,px,py+ph+27*s,8*s,MUT,'left');
  hl(c,'the blade stores itself as a coil',px+bw/2,py+ph+44*s,12*s,MUT);
  /* schematic: lock holds the blade, release retracts */
  const cy=h*.30,caseX=w*.50,caseX2=w*.64;
  const lock=clamp((t-.8)/.5,0,1),release=ease(clamp((t-3.8)/.7,0,1));
  const outAmt=1-release;
  c.fillStyle='rgba(255,255,255,.28)';rr(c,caseX,cy-16*s,caseX2-caseX,32*s,7*s);c.fill();
  c.strokeStyle=INK;c.lineWidth=2*s;c.stroke();
  const tip=lerp(caseX2,w*.92,outAmt);
  bladeStrip(c,caseX2,tip,cy,s,{bh:4,ticks:false});
  /* lock button: presses down then releases */
  const btnY=cy-16*s+lerp(0,6*s,lock*(1-release));
  c.fillStyle=INK;rr(c,caseX+6*s,btnY-7*s,w*.05,14*s,4*s);c.fill();
  hl(c,'lock',caseX+6*s+w*.025,btnY-20*s,11*s,RED);
  const ra=clamp((t-3.2)/.5,0,1);if(ra>0){c.globalAlpha=ra;hl(c,'release →',caseX2+6*s,cy-22*s,12*s,RED);c.globalAlpha=1}
  const bladeA=clamp(outAmt/.4,0,1);if(bladeA>0){c.globalAlpha=bladeA;hl(c,'blade',w*.78,cy-20*s,12*s,MUT);c.globalAlpha=1}
  hl(c,'Schematic: lock holds, release retracts',w*.73,cy+40*s,12.5*s,INK);
  hl(c,'the spring pulls it back in',w*.73,cy+56*s,12*s,MUT);
}

/* ================= Scene 4 — the loose hook ================= */
function hookPanel(c,xS,xB1,yb,s,mode,H){
  const bh=5*s;
  /* reference surface */
  c.strokeStyle=INK;c.lineWidth=2.6*s;c.lineCap='round';
  c.beginPath();c.moveTo(xS,yb-30*s);c.lineTo(xS,yb+30*s);c.stroke();
  c.lineWidth=1.2*s;
  for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(xS,yb+i*9*s);c.lineTo(xS+(mode==='pull'?-6*s:6*s),yb+i*9*s-6*s);c.stroke()}
  /* blade from the zero line to the right */
  c.fillStyle='rgba(255,255,255,.36)';c.fillRect(xS,yb-bh,xB1-xS,2*bh);
  c.strokeStyle=INK;c.lineWidth=1.6*s;c.strokeRect(xS,yb-bh,xB1-xS,2*bh);
  for(let k=0;k<=4;k++){const tx=lerp(xS,xB1,k/4);c.strokeStyle=INK;c.lineWidth=1.4*s;c.beginPath();c.moveTo(tx,yb+bh);c.lineTo(tx,yb+bh+(k===0?10*s:6*s));c.stroke()}
  /* hook */
  c.fillStyle=INK;
  if(mode==='pull'){
    c.fillRect(xS-H,yb-bh-3*s,H,5*s);        /* plate wraps left over the edge */
    c.fillRect(xS-1.5*s,yb-bh-3*s,3*s,2*bh+6*s+9*s); /* lip down at inside face */
  }else{
    c.fillRect(xS,yb-bh-3*s,H,5*s);          /* plate slid in over the blade */
    c.fillRect(xS+H-1.5*s,yb-bh-3*s,3*s,2*bh+6*s+9*s); /* lip down at outside face */
  }
  /* zero */
  hl(c,'0',xS,yb+bh+18*s,13*s,RED);
}
function dimH(c,x0,x1,y,s){c.strokeStyle=MUT;c.lineWidth=1.3*s;c.lineCap='round';
  c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();
  [[x0,-1],[x1,1]].forEach(([x,d])=>{c.beginPath();c.moveTo(x,y-5*s);c.lineTo(x,y+5*s);c.stroke()});
  const hl2=7*s,aa=Math.atan2(0,Math.sign(x1-x0));
  c.beginPath();c.moveTo(x0,y);c.lineTo(x0+hl2,y-hl2*.6);c.moveTo(x0,y);c.lineTo(x0+hl2,y+hl2*.6);
  c.moveTo(x1,y);c.lineTo(x1-hl2,y-hl2*.6);c.moveTo(x1,y);c.lineTo(x1-hl2,y+hl2*.6);c.stroke()}
function S4(c,w,h,t,st,s){
  const yb=h*.38,H=w*.08;
  const a=ease(clamp((t-.3)/.6,0,1));if(a<=0){return}
  c.globalAlpha=a;
  /* left: pull (hook an edge) */
  const xL=w*.18,xL1=w*.45;
  hl(c,'pull — hook an edge',w*.315,h*.24,14*s,INK);
  hookPanel(c,xL,xL1,yb,s,'pull',H);
  hl(c,'zero = inside face',w*.315,yb+34*s,11*s,MUT);
  /* right: push (against a wall) */
  const xR=w*.62,xR1=w*.90;
  hl(c,'push — against a wall',w*.76,h*.24,14*s,INK);
  hookPanel(c,xR,xR1,yb,s,'push',H);
  hl(c,'zero = outside face',w*.76,yb+34*s,11*s,MUT);
  c.globalAlpha=1;
  /* dimension arrows for the slide */
  const b=ease(clamp((t-1.6)/.5,0,1));if(b>0){c.globalAlpha=b;
    dimH(c,xL-H,xL,yb+50*s,s);dimH(c,xR+H,xR,yb+50*s,s);
    c.globalAlpha=1}
  const d=ease(clamp((t-2.0)/.6,0,1));if(d>0){c.globalAlpha=d;
    hl(c,'Slides about one hook thickness (exaggerated)',w*.5,h*.58,15*s,RED);c.globalAlpha=1}
  hl(c,'schematic, exaggerated',w*.5,h*.86,11*s,MUT);
}

/* ================= Scene 5 — reading the marks ================= */
function S5(c,w,h,t,st,s){
  /* photo */
  const bw=w*.46,px=w*.27,py=h*.12;
  const ph=drawPhoto(c,'r002-scale',px,py,bw,s);
  label(c,'Inch and metric scales (photo)',w*.5,py+ph+13*s,12*s,INK);
  photoCredit(c,'r002-scale',w*.5,py+ph+27*s,s);
  /* magnified blade: inches on top edge, cm on bottom edge */
  const x0=w*.10,x1=w*.90,yT=h*.40,yB=h*.52,d=(x1-x0)/3;
  c.fillStyle='rgba(255,255,255,.34)';c.fillRect(x0,yT,x1-x0,yB-yT);
  c.strokeStyle=INK;c.lineWidth=1.8*s;c.strokeRect(x0,yT,x1-x0,yB-yT);
  const tick=(x,from,to,lw,col)=>{c.strokeStyle=col||INK;c.lineWidth=lw||1.3*s;c.beginPath();c.moveTo(x,from);c.lineTo(x,to);c.stroke()};
  /* inch scale (top edge) */
  for(let k=0;k<=3;k++){tick(x0+k*d,yT,yT-18*s,2.2*s);hl(c,String(k),x0+k*d,yT-30*s,12*s,INK)}
  for(let k=1;k<16;k++){const x=x0+k*d/16;
    const L=(k%8===0)?11*s:(k%4===0)?9*s:(k%2===0)?7*s:5*s;
    tick(x,yT,yT-L,1.1*s)}
  hl(c,'inches',w*.16,yT+16*s,11*s,MUT,'left');
  /* metric scale (bottom edge) */
  for(let k=0;k<=7;k++){const x=x0+k*d/2.54;tick(x,yB,yB+16*s,2*s);
    if(k%1===0)hl(c,String(k)+' cm',x,yB+26*s,10*s,BLU)}
  /* a few millimetre ticks around 2.54 */
  for(let k=21;k<=29;k++){if(k%10===0)continue;const x=x0+k*d/25.4;tick(x,yB,yB+7*s,1*s,BLU)}
  hl(c,'centimetres',w*.84,yT-16*s,11*s,BLU,'right');
  /* pencil marker to the 2.54 cm / 1 in line */
  const px1=x0+d,px0=lerp(x0,px1,ease(clamp((t-.8)/1.8,0,1)));
  const lineA=clamp((t-3.0)/.5,0,1);
  if(lineA>0){c.globalAlpha=lineA;c.strokeStyle=RED;c.lineWidth=2*s;c.beginPath();c.moveTo(px1,yT-26*s);c.lineTo(px1,yB+30*s);c.stroke();c.globalAlpha=1}
  /* pencil body */
  c.save();c.translate(px0,yT-40*s);c.rotate(-.5);
  c.fillStyle=INK;c.fillRect(-3*s,-16*s,6*s,16*s);c.fillStyle=RED;c.beginPath();c.moveTo(-3*s,-16*s);c.lineTo(3*s,-16*s);c.lineTo(0,-24*s);c.closePath();c.fill();c.restore();
  /* box at the coincidence */
  const boxA=ease(clamp((t-3.2)/.5,0,1));if(boxA>0){c.globalAlpha=boxA;
    const bw2=w*.40,cx=w*.5,cy=h*.585;
    c.fillStyle='rgba(255,255,255,.9)';rr(c,cx-bw2/2,cy-14*s,bw2,28*s,8*s);c.fill();
    c.strokeStyle=RED;c.lineWidth=1.8*s;c.stroke();
    label(c,'2.54 cm = 1 in',cx,cy,14*s,RED);c.globalAlpha=1}
  const cA=ease(clamp((t-4.0)/.5,0,1));if(cA>0){c.globalAlpha=cA;
    hl(c,'1 in = 25.4 mm',w*.5,h*.665,16*s,INK);c.globalAlpha=1}
  const rA=ease(clamp((t-5.0)/.6,0,1));if(rA>0){c.globalAlpha=rA;
    hl(c,'Read from the line, not the end of the case',w*.5,h*.76,15*s,INK);c.globalAlpha=1}
}

/* ================= Scene 6 — measuring well ================= */
function eyeI(c,x,y,s,col){c.strokeStyle=col;c.lineWidth=2*s;c.beginPath();c.ellipse(x,y,s*1.6,s,0,0,7);c.stroke();c.fillStyle=col;c.beginPath();c.arc(x,y,s*.55,0,7);c.fill()}
function S6(c,w,h,t,st,s){
  /* board + tape: sag then tight */
  const bx0=w*.10,bx1=w*.90,by=h*.24;
  c.fillStyle='rgba(59,42,26,.10)';rr(c,bx0,by,bx1-bx0,h*.11,6*s);c.fill();
  c.strokeStyle=INK;c.lineWidth=2*s;c.stroke();
  const sag=1-ease(clamp((t-2.0)/.5,0,1)),tight=ease(clamp((t-2.2)/.5,0,1));
  const tx0=bx0+w*.05,tx1=bx1-w*.05;
  if(sag>0){c.globalAlpha=sag;c.strokeStyle=INK;c.lineWidth=2.6*s;c.lineCap='round';c.beginPath();
    for(let k=0;k<=40;k++){const u=k/40,x=lerp(tx0,tx1,u);const yy=by+Math.sin(Math.PI*u)*h*.085;if(k===0)c.moveTo(x,yy);else c.lineTo(x,yy)}
    c.stroke();c.globalAlpha=1}
  if(tight>0){c.globalAlpha=tight;seg(c,tx0,by,tx1,by,INK,2.6*s);c.globalAlpha=1}
  if(sag>0&&sag>=tight){c.globalAlpha=sag;hl(c,'sag adds error',w*.5,by+h*.155,14*s,RED);c.globalAlpha=1}
  else if(tight>0){c.globalAlpha=tight;hl(c,'straight and tight',w*.5,by+h*.155,14*s,INK);c.globalAlpha=1}
  /* eye: side view then straight above */
  const k=ease(clamp((t-4.0)/1.6,0,1));
  const eA=ease(clamp((t-4.0)/.4,0,1));
  if(eA>0){c.globalAlpha=eA;
    const ex=lerp(w*.42,w*.50,k),ey=h*.46,scy=h*.58;
    /* scale + true mark */
    seg(c,w*.34,scy,w*.66,scy,INK,2*s);
    c.strokeStyle=INK;c.lineWidth=2*s;c.beginPath();c.moveTo(w*.50,scy-6*s);c.lineTo(w*.50,scy+6*s);c.stroke();
    /* sight line */
    c.strokeStyle=k>=.999?RED:BLU;c.lineWidth=1.8*s;c.setLineDash([5*s,4*s]);
    c.beginPath();c.moveTo(ex,ey);c.lineTo(ex,scy);c.stroke();c.setLineDash([]);
    if(k>=.999){c.strokeStyle=RED;c.lineWidth=2.4*s;c.beginPath();c.moveTo(ex-7*s,scy-7*s);c.lineTo(ex+7*s,scy+7*s);c.moveTo(ex+7*s,scy-7*s);c.lineTo(ex-7*s,scy+7*s);c.stroke()}
    eyeI(c,ex,ey-8*s,s*.8,INK);
    hl(c,k<.999?'reading from the side':'look straight down',w*.5,scy+24*s,13*s,k<.999?BLU:RED);
    hl(c,'the mark shifts with your eye',w*.5,scy+40*s,11*s,MUT);
    c.globalAlpha=1}
  /* measure twice, cut once */
  const ck=ease(clamp((t-6.0)/.5,0,1));if(ck>0){c.globalAlpha=ck;
    c.strokeStyle=RED;c.lineWidth=3*s;c.lineCap='round';c.beginPath();c.moveTo(w*.43,h*.67);c.lineTo(w*.47,h*.71);c.lineTo(w*.57,h*.62);c.stroke();
    hl(c,'Measure twice, cut once',w*.55,h*.68,16*s,INK,'left');c.globalAlpha=1}
  /* ease the blade back */
  const rk=ease(clamp((t-7.4)/.6,0,1));if(rk>0){c.globalAlpha=rk;
    const by2=h*.79,shrink=clamp((t-7.4)/3.0,0,1);
    const tip=lerp(w*.80,w*.56,shrink);
    bladeStrip(c,w*.30,tip,by2,s,{bh:4,ticks:false});
    /* hand (simple) */
    c.fillStyle=INK;rr(c,w*.44-12*s,by2-16*s,24*s,20*s,9*s);c.fill();
    for(let i=0;i<3;i++){c.strokeStyle=INK;c.lineWidth=3*s;c.beginPath();c.moveTo(w*.44-8*s+i*8*s,by2-16*s);c.lineTo(w*.44-10*s+i*8*s,by2-26*s);c.stroke()}
    hl(c,'ease it back — the edge can cut',w*.5,h*.88,15*s,RED);c.globalAlpha=1}
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r002={topic:'tools',quiz:'tools-2',voice:'bm_george',theme:'parch',audio:'r002',dur:[8.76, 7.85, 7.51, 11.16, 11.74, 10.68],scenes:[
{title:"A ruler that rolls up",say:"A tape measure is a long, flexible ruler that coils up inside a small case, so you can carry it in a pocket and still measure a room.",hold:1300,draw:S1},
{title:"Why the blade stands up straight",say:"The blade is curved across its width. That curve makes it stiff enough to reach out across a gap, and it flattens when it rolls up.",hold:1400,draw:S2},
{title:"How it pulls itself back",say:"Inside, a coiled spring is wound up as you pull the tape out. When you release the lock, the spring pulls the tape back in.",hold:1300,draw:S3},
{title:"The loose hook",say:"The metal hook at the end is loose on purpose. It slides in when you push it against a surface, and out when you hook it over an edge. That keeps the zero point right either way.",hold:1400,draw:S4},
{title:"Reading the marks",say:"Tapes often have inches on one edge and centimetres on the other. An inch is exactly twenty-five point four millimetres. Always read from the line, not the end of the case.",hold:1400,draw:S5},
{title:"Measuring well",say:"To measure well, keep the tape straight and tight, don't let it sag, and read it square on. Measure twice, cut once. And don't let the blade snap back, because the edge can cut.",hold:1500,draw:S6}
]};
})();
