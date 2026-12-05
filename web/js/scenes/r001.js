/* ===== EXERCISE: what regular exercise does for the body (light) ===== */
(()=>{
const WH='#ffffff', MU='rgba(255,255,255,.62)', FA='rgba(255,255,255,.28)';
const GR='#4ade80', RD='#f87171', AM='#fbbf24', CY='#22d3ee', PK='#f472b6', YL='#fde047';
const IMG={};
function imgFor(n){if(!IMG[n]){const im=new Image();im.src='img/'+n+'.jpg';IMG[n]=im}return IMG[n]}
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function seg(c,x0,y0,x1,y1,col,lw){c.strokeStyle=col||WH;c.lineWidth=lw||3;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()}

/* ---- stick figure: hip at (x,y), s = scale, angles in radians (0 = straight down, + = forward/right) ---- */
function fig(c,o){
  const s=o.s||1,col=o.col||WH,T=o.tilt||0;
  const hipX=o.x,hipY=o.y,tLen=21*s,aLen=16*s,thLen=18*s,shLen=18*s;
  const shX=hipX+Math.sin(T)*tLen,shY=hipY-Math.cos(T)*tLen;
  const hdX=shX+Math.sin(T)*tLen*.62,hdY=shY-Math.cos(T)*tLen*.62;
  c.strokeStyle=col;c.fillStyle=col;c.lineWidth=Math.max(2,3.2*s);c.lineCap='round';c.lineJoin='round';
  c.beginPath();c.arc(hdX,hdY,6.4*s,0,7);c.stroke();
  c.beginPath();c.moveTo(shX,shY);c.lineTo(hipX,hipY);c.stroke();
  const arm=a=>{c.beginPath();c.moveTo(shX,shY);c.lineTo(shX+Math.sin(T+a)*aLen,shY+Math.cos(T+a)*aLen);c.stroke()};
  if(!o.noArms){arm(o.aL!=null?o.aL:.16);arm(o.aR!=null?o.aR:-.16)}
  const leg=(th,k)=>{const kx=hipX+Math.sin(T+th)*thLen,ky=hipY+Math.cos(T+th)*thLen;
    const fx=kx+Math.sin(T+th+k)*shLen,fy=ky+Math.cos(T+th+k)*shLen;
    c.beginPath();c.moveTo(hipX,hipY);c.lineTo(kx,ky);c.lineTo(fx,fy);c.stroke()};
  leg(o.lL!=null?o.lL:.16,o.kL||0);leg(o.lR!=null?o.lR:-.16,o.kR||0);
  return {shX,shY,hdX,hdY};
}
function walkPose(t,spd){const p=t*spd;return{
  lL:Math.sin(p)*.62,lR:Math.sin(p+Math.PI)*.62,
  aL:-Math.sin(p)*.55,aR:Math.sin(p)*.55,
  kL:.32+.22*Math.cos(p),kR:.32-.22*Math.cos(p)}}

/* ---- small flat icons ---- */
function heartI(c,x,y,s,col){c.save();c.translate(x,y);c.fillStyle=col;
  c.beginPath();c.arc(-s*.5,-s*.32,s*.52,0,7);c.arc(s*.5,-s*.32,s*.52,0,7);c.fill();
  c.beginPath();c.moveTo(-s*.95,-s*.12);c.lineTo(0,s*.95);c.lineTo(s*.95,-s*.12);c.closePath();c.fill();c.restore()}
function dumbI(c,x,y,s,col){c.strokeStyle=col;c.fillStyle=col;c.lineWidth=s*.5;c.lineCap='round';
  c.beginPath();c.moveTo(x-s*1.7,y);c.lineTo(x+s*1.7,y);c.stroke();
  [[-1.7],[1.7]].forEach(([px])=>{c.fillRect(x+px*s-s*.26,y-s*.95,s*.52,s*1.9)})}
function boneI(c,x,y,s,col){c.fillStyle=col;c.strokeStyle=col;c.lineWidth=s*.55;c.lineCap='round';
  c.beginPath();c.moveTo(x-s*1.5,y);c.lineTo(x+s*1.5,y);c.stroke();
  [[-1.5],[1.5]].forEach(([px])=>{c.beginPath();c.arc(x+px*s,y-s*.38,s*.48,0,7);c.fill();c.beginPath();c.arc(x+px*s,y+s*.38,s*.48,0,7);c.fill()})}
function brainI(c,x,y,s,col){c.strokeStyle=col;c.lineWidth=s*.5;
  c.beginPath();c.ellipse(x,y-s*.15,s*.85,s*.72,0,0,7);c.stroke();
  c.beginPath();c.moveTo(x,y-s*.82);c.lineTo(x,y+s*.1);c.stroke();
  for(let i=-1;i<=1;i++){c.beginPath();c.arc(x+i*s*.42,y-s*.22,s*.2,0,7);c.stroke()}
  c.beginPath();c.moveTo(x,y+s*.42);c.lineTo(x,y+s*.92);c.stroke()}
function moonI(c,x,y,s,col){c.fillStyle=col;c.beginPath();c.arc(x,y,s,0,7);c.fill();
  c.fillStyle='rgba(2,6,12,.88)';c.beginPath();c.arc(x+s*.42,y-s*.18,s*.8,0,7);c.fill()}

/* ---- photo card (drawn on canvas, credited in text) ---- */
function drawPhoto(c,n,x,y,bw,s){const p=PICS[n],H=bw/p.ar,im=imgFor(n);
  c.fillStyle='rgba(255,255,255,.05)';rr(c,x-4*s,y-4*s,bw+8*s,H+8*s,8*s);c.fill();
  c.strokeStyle='rgba(255,255,255,.38)';c.lineWidth=1.4*s;c.stroke();
  if(im.complete&&im.naturalWidth){c.drawImage(im,x,y,bw,H)}else{c.fillStyle='rgba(255,255,255,.04)';c.fillRect(x,y,bw,H)}
  return H}

/* ================= Scene 1 — the body is built to move ================= */
function S1(c,w,h,t,st,s){
  const sheTop=h*.54,sheBot=h*.70;
  c.fillStyle='rgba(255,255,255,.07)';rr(c,w*.06,sheTop,w*.88,sheBot-sheTop,10*s);c.fill();
  c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.6*s;c.stroke();
  label(c,'your body, ready to adapt',w*.5,sheBot+18*s,12*s,MU);

  /* sit -> stand -> walk */
  const sitL={lL:1.32,lR:1.32,kL:-1.32,kR:-1.32,aL:.2,aR:-.2};
  let po,px;
  if(t<1.7){po=sitL;px=w*.22}
  else if(t<3.0){const f=ease((t-1.7)/1.3);px=w*.22;
    po={lL:lerp(1.32,.16,f),lR:lerp(1.32,-.16,f),kL:lerp(-1.32,0,f),kR:lerp(-1.32,0,f),aL:lerp(.2,.16,f),aR:lerp(-.2,-.16,f)}}
  else{const f=ease(clamp((t-3.0)/4.4,0,1));px=lerp(w*.22,w*.74,f);po=f<1?walkPose(t-3.0,3.2):{lL:.16,lR:-.16,kL:0,kR:0,aL:.16,aR:-.16}}
  fig(c,{x:px,y:sheTop-6*s,s:s,col:WH,tilt:0,lL:po.lL,lR:po.lR,kL:po.kL,kR:po.kR,aL:po.aL,aR:po.aR});

  /* four icons pop in along the top */
  const icons=[['heart',heartI,w*.16],['muscle',dumbI,w*.39],['bone',boneI,w*.62],['brain',brainI,w*.85]];
  icons.forEach(([nm,fn,x],k)=>{const a=ease(clamp((t-.8-k*.5)/.5,0,1));if(a<=0)return;
    const y=h*.28;
    c.globalAlpha=a;c.save();c.translate(x,y);c.scale(a,a);fn(c,0,0,9*s,GR);c.restore();c.globalAlpha=1;
    label(c,nm,x,y+16*s,12*s,MU)});
  const a=ease(clamp((t-3.4)/.6,0,1));if(a>0){c.globalAlpha=a;label(c,'ask for movement regularly, and it gets better',w*.5,h*.82,14*s,GR);c.globalAlpha=1}
}

/* ================= Scene 2 — the heart ================= */
function S2(c,w,h,t,st,s){
  /* photo + caption */
  const bw=w*.42,px=w*.04,py=h*.20;
  const ph=drawPhoto(c,'r001-heart',px,py,bw,s);
  label(c,'Human heart (diagram)',px+bw/2,py+ph+13*s,12.5*s,WH);
  label(c,PICS['r001-heart'].credit,px+bw/2,py+ph+26*s,8.5*s,MU);

  /* pulsing heart icon, speeds up */
  const fHz=lerp(.9,1.9,clamp((t-2.5)/1.6,0,1));
  const beat=Math.sin(t*fHz*Math.PI*2),pulse=1+.14*(.5+.5*beat);
  heartI(c,w*.72,h*.30,20*s*pulse,RD);
  label(c,'a muscle that pumps',w*.72,h*.30+30*s,11.5*s,MU);

  /* figure: standing -> jogging in place */
  const jog=clamp((t-2.5)/1.2,0,1);
  const pose=jog<=0?{lL:.16,lR:-.16,kL:0,kR:0,aL:.2,aR:-.2}:walkPose((t-2.5)*3.4,1);
  fig(c,{x:w*.72,y:h*.52,s:s,col:WH,lL:pose.lL,lR:pose.lR,kL:pose.kL,kR:pose.kR,aL:pose.aL,aR:pose.aR});
  label(c,jog<=0?'at rest':'jogging',w*.72,h*.52+34*s,12*s,jog<=0?MU:GR);

  /* scrolling heart-rate line */
  const y0=h*.74,amp=h*.05,x0=w*.07,x1=w*.93;
  c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=1.4*s;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y0);c.stroke();
  c.strokeStyle=RD;c.lineWidth=2.4*s;c.lineCap='round';c.lineJoin='round';
  const speed=fHz;
  c.beginPath();
  for(let i=0;i<=64;i++){const u=i/64,x=x0+u*(x1-x0),ph=(u*3+t*speed)%1;
    const beatV=ph<.08?ph/.08*.10:ph<.16?.10-(ph-.08)/.08*.10:ph<.20?0:ph<.24?-(ph-.20)/.04*.20:ph<.27?-.20+(ph-.24)/.03*1.20:ph<.31?1-(ph-.27)/.04*1.15:ph<.36?-.15+(ph-.31)/.05*.15:0;
    const y=y0-beatV*amp;
    if(i===0)c.moveTo(x,y);else c.lineTo(x,y)}
  c.stroke();
  label(c,'heart rate rises with effort, then settles',w*.5,y0+20*s,12*s,MU);
  label(c,'Illustration, not real data',w*.5,h*.86,12.5*s,MU);
}

/* ================= Scene 3 — muscles and bones ================= */
function S3(c,w,h,t,st,s){
  /* photo (right) */
  const bw=w*.30,px=w*.58,py=h*.18;
  const ph=drawPhoto(c,'r001-muscle',px,py,bw,s);
  const pcx=px+bw/2;
  label(c,'Muscles of the body (anatomy plate)',pcx,py+ph+12*s,11*s,WH);
  label(c,'Mikael Häggström',pcx,py+ph+26*s,7.5*s,MU);
  label(c,'Public domain · Wikimedia Commons',pcx,py+ph+37*s,7.5*s,MU);

  /* figure pressing a barbell overhead, two reps */
  const cyc=2.7,rep=clamp((t%cyc)/2.1,0,1),lift=.5-.5*Math.cos(rep*Math.PI*2);
  const fx=w*.26,fy=h*.46,shX=fx,shY=fy-21*s;
  fig(c,{x:fx,y:fy,s:s,col:WH,noArms:1,lL:.22,lR:-.22,kL:0,kR:0});
  const barY=shY-16*s*lift;
  [1,-1].forEach(sg=>{const hx=shX+sg*13*s,hy=barY,ex=shX+sg*8*s,ey=barY+10*s;
    seg(c,shX,shY,ex,ey,WH,3.2*s);seg(c,ex,ey,hx,hy,WH,3.2*s)});
  c.strokeStyle=WH;c.lineWidth=3.2*s;c.beginPath();c.moveTo(fx-48*s,barY);c.lineTo(fx+48*s,barY);c.stroke();
  c.fillStyle=AM;[[-48],[48]].forEach(([dx])=>{c.fillRect(fx+dx*s-3*s,barY-14*s,6*s,28*s)});
  label(c,'challenge',fx,h*.34,11*s,AM);

  /* muscle outline grows across the reps */
  const grow=clamp((t+ (rep*cyc))/ (cyc*2),0,1);
  const mw=lerp(60*s,104*s,grow),mx=w*.30,my=h*.63;
  c.fillStyle='rgba(251,191,36,.18)';rr(c,mx-mw/2,my-12*s,mw,24*s,12*s);c.fill();
  c.strokeStyle=AM;c.lineWidth=2*s;c.stroke();
  label(c,'challenge, then rest',mx,my+26*s,13*s,AM);

  /* moon appears after reps */
  if(t>6.4){const a=ease(clamp((t-6.4)/.5,0,1));if(a>0){c.globalAlpha=a;moonI(c,w*.30,my-44*s,11*s,CY);label(c,'rest',w*.30+30*s,my-44*s,12.5*s,CY,'left');c.globalAlpha=1}}

  /* bone + label */
  const bx=w*.24,by=h*.79;
  boneI(c,bx,by,13*s,WH);
  label(c,'weight-bearing keeps bone strong',bx+58*s,by,13*s,WH,'left');
  label(c,'Schematic',w*.5,h*.86,11.5*s,MU);
}

/* ================= Scene 4 — long-term health ================= */
function S4(c,w,h,t,st,s){
  /* calendar page flips through months */
  const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const k=Math.floor(t/0.9),f=(t%0.9)/0.9;
  const cx=w*.5,cy=h*.24,pw=w*.52,phh=h*.15;
  const sx=Math.abs(Math.cos(f*Math.PI)); // flip
  c.fillStyle='rgba(255,255,255,.08)';rr(c,cx-pw/2,cy-phh/2,pw,phh,10*s);c.fill();
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;c.stroke();
  c.fillStyle=CY;rr(c,cx-pw/2,cy-phh/2,pw,phh*.34,10*s);c.fill();
  label(c,'month '+(k%12+1),cx,cy-phh*.10,11*s,'rgba(2,6,12,.9)');
  c.save();c.translate(cx,cy+phh*.18);c.scale(Math.max(.05,sx),1);
  label(c,MON[k%12],0,0,17*s,WH);c.restore();
  label(c,'years of regular exercise',w*.5,cy+phh*.72,12*s,MU);

  /* three cards slide up */
  const cards=[
    ['Lower heart disease risk','↓',GR,w*.5,h*.46],
    ['Lower type 2 diabetes risk','↓',GR,w*.5,h*.58],
    ['Better mood and sleep','↑',CY,w*.5,h*.70]];
  cards.forEach(([txt,ar,col,x,y],k)=>{const a=ease(clamp((t-3.0-k*1.1)/.6,0,1));if(a<=0)return;
    const yy=lerp(h*.88,y,a);
    c.globalAlpha=a;c.fillStyle='rgba(255,255,255,.07)';rr(c,w*.14,yy-20*s,w*.72,40*s,10*s);c.fill();
    c.strokeStyle=col;c.lineWidth=1.8*s;c.stroke();
    label(c,ar,w*.22,yy,16*s,col);label(c,txt,w*.52,yy,13.5*s,WH,'left');c.globalAlpha=1});
  const a=ease(clamp((t-6.4)/.6,0,1));if(a>0){c.globalAlpha=a;label(c,'no exact numbers — the size of the effect varies',w*.5,h*.84,12*s,MU);c.globalAlpha=1}
}

/* ================= Scene 5 — how much is enough ================= */
function S5(c,w,h,t,st,s){
  /* week strip: 7 day boxes */
  const n=7,x0=w*.07,bw=(w*.86)/n,gap=bw*.12,by=h*.22,bh=h*.10;
  for(let i=0;i<n;i++){const x=x0+i*bw;
    c.fillStyle='rgba(255,255,255,.05)';rr(c,x,by,bw-gap,bh,6*s);c.fill();
    c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1.3*s;c.stroke();
    label(c,['M','T','W','T','F','S','S'][i],x+(bw-gap)/2,by+bh/2,10.5*s,MU)}
  /* walking figures fill the first five boxes */
  for(let i=0;i<5;i++){const a=ease(clamp((t-1.2-i*.6)/.5,0,1));if(a<=0)continue;
    const x=x0+i*bw+(bw-gap)/2,feet=by+bh-7*s;
    const p=walkPose(t*2.2+i,2.2);
    c.globalAlpha=a;fig(c,{x:x,y:feet,s:s*.72,col:GR,lL:p.lL,lR:p.lR,kL:p.kL,kR:p.kR,aL:p.aL,aR:p.aR});c.globalAlpha=1}
  /* strength days */
  for(let i=5;i<7;i++){const a=ease(clamp((t-4.4-(i-5)*.5)/.5,0,1));if(a<=0)continue;
    const x=x0+i*bw+(bw-gap)/2;c.globalAlpha=a;dumbI(c,x,by+bh/2,6*s,CY);c.globalAlpha=1}
  label(c,'strength, 2+ days',x0+5*bw+(bw-gap)/2+30*s,by+bh+16*s,10.5*s,CY);

  /* 150+ minute bar */
  const bx=w*.12,byy=h*.46,bww=w*.76,bhh=16*s;
  c.fillStyle='rgba(255,255,255,.07)';rr(c,bx,byy,bww,bhh,8*s);c.fill();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.4*s;c.stroke();
  const fill=clamp((t-1.2)/4.2,0,1);
  c.fillStyle=GR;if(fill>0)rr(c,bx,byy,bww*fill,bhh,8*s);c.fill();
  label(c,'150+ minutes a week',w*.5,byy-14*s,14*s,GR);
  label(c,'moderate activity — e.g. five blocks of 30 minutes',w*.5,byy+30*s,12*s,WH);
  label(c,'Example split, any split works',w*.5,h*.84,12.5*s,MU);
}

/* ================= Scene 6 — what counts as moderate ================= */
function S6(c,w,h,t,st,s){
  /* three figures with speech bubbles */
  const figs=[
    [w*.18,h*.50,GR,'easy','♪','strolling'],
    [w*.50,h*.50,YL,'moderate: talk, not sing','“Can you hear me?”','brisk walk'],
    [w*.82,h*.50,RD,'vigorous: a few words','…','runner']];
  figs.forEach(([x,y,col,cap,bub,lab],k)=>{
    const a=ease(clamp((t-.6-k*1.1)/.6,0,1));if(a<=0)return;
    c.globalAlpha=a;
    let po;
    if(k===0)po=walkPose(t*1.6,1.6);            // slow stroll
    else if(k===1)po=walkPose(t*2.6,2.6);       // brisk
    else po=walkPose(t*3.4,3.4);                // run
    fig(c,{x:x,y:y,s:s*.86,col:col,lL:po.lL,lR:po.lR,kL:po.kL,kR:po.kR,aL:po.aL,aR:po.aR});
    /* speech bubble */
    const bx=x,byy=y-58*s;
    c.fillStyle='rgba(255,255,255,.09)';rr(c,bx-58*s,byy-18*s,116*s,36*s,12*s);c.fill();
    c.strokeStyle=col;c.lineWidth=1.6*s;c.stroke();
    c.fillStyle=col;c.beginPath();c.moveTo(bx-6*s,byy+18*s);c.lineTo(bx+6*s,byy+18*s);c.lineTo(bx,byy+28*s);c.closePath();c.fill();
    label(c,bub,bx,byy,10.5*s,WH);
    label(c,cap,x,y+32*s,11*s,col);
    label(c,lab,x,y+46*s,10*s,MU);
    c.globalAlpha=1});

  /* staircase */
  const a=ease(clamp((t-4.4)/.6,0,1));if(a>0){c.globalAlpha=a;
    const sx=w*.10,sy=h*.74,sw=w*.16,sh=h*.06;
    for(let i=0;i<4;i++){c.fillStyle='rgba(74,222,128,.14)';rr(c,sx+i*sw,sy-i*sh,sw,sh+i*sh,4*s);c.fill();
      c.strokeStyle=GR;c.lineWidth=1.8*s;c.stroke()}
    label(c,'start small, build up',w*.5,h*.82,13*s,GR);c.globalAlpha=1}
  label(c,'If you have a health condition, ask a doctor first',w*.5,h*.85,10.5*s,MU);
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r001={topic:'long',quiz:'lift-1',voice:'af_bella',theme:'light',audio:'r001',dur:[5.74, 8.04, 7.66, 7.95, 8.67, 9.65],scenes:[
{title:"The body is built to move",say:"Your body adapts to what you ask of it. Ask for movement regularly, and it gets better at moving.",hold:1300,draw:S1},
{title:"The heart",say:"The heart is a muscle. When you exercise, it beats faster to send more blood to working muscles. When you stop, it slows again.",hold:1300,draw:S2},
{title:"Muscles and bones",say:"Muscles get stronger when you challenge them and then let them recover. Weight-bearing exercise also helps keep bones strong.",hold:1300,draw:S3},
{title:"Long-term health",say:"Over the years, regular exercise lowers the risk of heart disease and type 2 diabetes, and it can improve mood and sleep.",hold:1300,draw:S4},
{title:"How much is enough",say:"Health guidelines for adults suggest at least 150 minutes a week of moderate activity, plus muscle-strengthening on two or more days.",hold:1300,draw:S5},
{title:"What counts as moderate",say:"A simple check is the talk test. At a moderate pace you can talk but not sing. If you can only say a few words, that is vigorous. Start small and build up.",hold:1300,draw:S6}
]};
})();
