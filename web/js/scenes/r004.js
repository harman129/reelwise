/* ===== REFRIGERATION CYCLE: how a fridge/AC moves heat (light) ===== */
(()=>{
const WH='#ffffff', MU='rgba(255,255,255,.62)', FA='rgba(255,255,255,.28)';
const BLU='#60a5fa', BLF='rgba(96,165,250,.14)', BLM='rgba(96,165,250,.55)';
const HOT='#fb923c', HOF='rgba(251,146,60,.14)', HOM='rgba(251,146,60,.6)';
const AMB='#fbbf24', GR='#4ade80', CY='#22d3ee';
const IMG={};
function imgFor(n){if(!IMG[n]){const im=new Image();im.src='img/'+n+'.jpg';IMG[n]=im}return IMG[n]}
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function seg(c,x0,y0,x1,y1,col,lw){c.strokeStyle=col||WH;c.lineWidth=lw||3;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()}
function dot(c,x,y,r,col){c.fillStyle=col||WH;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function head(c,x,y,ang,s,col){c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x-Math.cos(ang-.45)*10*s,y-Math.sin(ang-.45)*10*s);c.lineTo(x-Math.cos(ang+.45)*10*s,y-Math.sin(ang+.45)*10*s);c.closePath();c.fill()}
function drawPhoto(c,n,x,y,bw,s){const p=PICS[n],H=bw/p.ar,im=imgFor(n);
  c.fillStyle='rgba(255,255,255,.05)';rr(c,x-4*s,y-4*s,bw+8*s,H+8*s,8*s);c.fill();
  c.strokeStyle='rgba(255,255,255,.38)';c.lineWidth=1.4*s;c.stroke();
  if(im.complete&&im.naturalWidth)c.drawImage(im,x,y,bw,H);else{c.fillStyle='rgba(255,255,255,.04)';c.fillRect(x,y,bw,H)}
  return H}
function credit(c,n,x,y,s){const p=PICS[n].credit.split(' · ');label(c,p[0],x,y,8*s,MU);label(c,p.slice(1).join(' · '),x,y+12*s,7.5*s,MU)}
function cap(c,txt,w,h,s){label(c,txt,w*.5,h*.86,11.5*s,MU)}
function snowI(c,x,y,s,col){c.strokeStyle=col;c.lineWidth=1.6*s;c.lineCap='round';
  for(let i=0;i<3;i++){const a=i*Math.PI/3;c.beginPath();c.moveTo(x-Math.cos(a)*s*1.7,y-Math.sin(a)*s*1.7);c.lineTo(x+Math.cos(a)*s*1.7,y+Math.sin(a)*s*1.7);c.stroke()}}
function sunI(c,x,y,s,col){c.fillStyle=col;c.beginPath();c.arc(x,y,s,0,7);c.fill();
  c.strokeStyle=col;c.lineWidth=1.4*s;c.lineCap='round';
  for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(x+Math.cos(a)*s*1.6,y+Math.sin(a)*s*1.6);c.lineTo(x+Math.cos(a)*s*2.2,y+Math.sin(a)*s*2.2);c.stroke()}}
function cloudI(c,x,y,s,col){c.fillStyle=col;c.beginPath();c.arc(x-s*1.2,y,6*s,0,7);c.arc(x,y-s*.5,8*s,0,7);c.arc(x+s*1.2,y,6*s,0,7);c.fill()}
function coilI(c,x,y,s,col){c.strokeStyle=col;c.lineWidth=2*s;c.lineCap='round';c.lineJoin='round';
  c.beginPath();for(let i=0;i<=6;i++){const u=i/6,px=x-14*s+u*28*s,py=y+(i%2?6*s:-6*s);i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}
function boxI(c,x,y,s,col){c.fillStyle='rgba(255,255,255,.05)';rr(c,x-9*s,y-7*s,18*s,14*s,3*s);c.fill();c.strokeStyle=col;c.lineWidth=2*s;c.stroke()}
function valveI(c,x,y,s,col){c.fillStyle=col;c.beginPath();c.moveTo(x-7*s,y-7*s);c.lineTo(x,y);c.lineTo(x-7*s,y+7*s);c.closePath();c.fill();
  c.beginPath();c.moveTo(x+7*s,y-7*s);c.lineTo(x,y);c.lineTo(x+7*s,y+7*s);c.closePath();c.fill()}
function boltI(c,x,y,s,col){c.fillStyle=col;c.beginPath();c.moveTo(x+2*s,y-12*s);c.lineTo(x-5*s,y+2*s);c.lineTo(x-1*s,y+2*s);c.lineTo(x-2*s,y+12*s);c.lineTo(x+5*s,y-2*s);c.lineTo(x+1*s,y-2*s);c.closePath();c.fill()}
function loopPts(L,T,R,B,r){return [[R,(T+B)/2],[R,T+r],[R-r,T],[L+r,T],[L,T+r],[L,(T+B)/2],[L,B-r],[L+r,B],[R-r,B],[R,B-r],[R,(T+B)/2]]}

/* ================= Scene 1 — it moves heat, it doesn't make cold ================= */
function S1(c,w,h,t,st,s){
  const bx=w*.06,bw=w*.42,by=h*.30,bh=h*.24;
  c.fillStyle=BLF;rr(c,bx,by,bw,bh,12*s);c.fill();
  c.strokeStyle=BLU;c.lineWidth=2.2*s;c.stroke();
  label(c,'cold space',bx+bw/2,by+bh*.34,12.5*s,WH);
  snowI(c,bx+bw/2,by+bh*.64,8*s,BLU);
  label(c,'inside',bx+bw/2,by+bh*.92,10.5*s,BLM);
  sunI(c,w*.80,h*.23,11*s,AMB);
  cloudI(c,w*.74,h*.34,1.05*s,WH);
  label(c,'outside',w*.76,by+bh*.92,10.5*s,HOM);
  const path=[[bx+bw,h*.44],[w*.58,h*.31],[w*.66,h*.27],[w*.75,h*.30]];
  pipe(c,path,3*s,HOT);
  flow(c,path,t,70*s,24*s,3.2*s,HOT);
  const ang=Math.atan2(path[3][1]-path[2][1],path[3][0]-path[2][0]);
  head(c,path[3][0],path[3][1],ang,s,HOT);
  label(c,'heat',w*.60,h*.20,13*s,HOT);
  const a=ease(clamp((t-1.2)/.6,0,1));
  if(a>0){c.globalAlpha=a;label(c,'Heat moved from inside to outside',w*.5,h*.62,15.5*s,WH);c.globalAlpha=1}
  const b=ease(clamp((t-2.3)/.6,0,1));
  if(b>0){c.globalAlpha=b;label(c,'a fridge or air conditioner relocates heat — it does not create cold',w*.5,h*.70,12*s,MU);c.globalAlpha=1}
  cap(c,'Simplified diagram',w,h,s);
}

/* ================= Scene 2 — a closed loop with four parts ================= */
function S2(c,w,h,t,st,s){
  const L=w*.22,R=w*.78,T=h*.24,B=h*.46,cx=w*.5,cy=(T+B)/2,r=14*s;
  const pts=loopPts(L,T,R,B,r);
  pipe(c,pts,2.4*s,'rgba(255,255,255,.28)');
  pipe(c,pts.slice(0,6),2.4*s,HOT);
  pipe(c,pts.slice(5,11),2.4*s,BLU);
  flow(c,pts,t,60*s,26*s,3*s,WH);
  boxI(c,R,cy,s,HOT);
  coilI(c,cx,T,s,HOT);
  valveI(c,L,cy,s,BLU);
  coilI(c,cx,B,s,BLU);
  label(c,'condenser',cx,T-16*s,11*s,HOT);
  label(c,'evaporator',cx,B+18*s,11*s,BLU);
  label(c,'compressor',R+16*s,cy,11*s,HOT,'left');
  label(c,'expansion',L-14*s,cy-9*s,10*s,BLU,'right');
  label(c,'valve',L-14*s,cy+9*s,10*s,BLU,'right');
  const ord=ease(clamp((t-1.0)/.6,0,1));
  if(ord>0){c.globalAlpha=ord;label(c,'refrigerant flows around and around, one fixed order',w*.5,B+44*s,11.5*s,MU);c.globalAlpha=1}
  const pa=ease(clamp((t-1.8)/.6,0,1));
  if(pa>0){c.globalAlpha=pa;
    const bw=w*.38,px=(w-bw)/2,py=h*.53;
    const ph=drawPhoto(c,'r004-cycle',px,py,bw,s);
    label(c,'A standard cycle diagram',w*.5,py+ph+14*s,11.5*s,WH);
    credit(c,'r004-cycle',w*.5,py+ph+28*s,s);
    c.globalAlpha=1}
  cap(c,'Simplified diagram',w,h,s);
}

/* ================= Scene 3 — the evaporator absorbs heat ================= */
function S3(c,w,h,t,st,s){
  const cx=w*.5, cy=h*.38, cw=w*.62, chh=h*.18;
  c.fillStyle=BLF;rr(c,cx-cw/2,cy-chh/2,cw,chh,8*s);c.fill();
  c.strokeStyle=BLU;c.lineWidth=2*s;c.stroke();
  c.strokeStyle=BLM;c.lineWidth=1.2*s;
  for(let x=cx-cw/2+8*s;x<=cx+cw/2-8*s;x+=8*s)seg(c,x,cy-chh/2+4*s,x,cy+chh/2-4*s,BLM,1.2*s);
  const y=cy;
  seg(c,w*.06,y,w*.94,y,BLU,2.2*s);
  flow(c,[[w*.06,y],[cx,y]],t,50*s,14*s,3*s,BLU);
  flow(c,[[cx,y],[w*.94,y]],t,50*s,34*s,3.2*s,BLU);
  label(c,'liquid',w*.16,y-20*s,10.5*s,BLM);
  label(c,'vapor',w*.84,y-20*s,10.5*s,BLU);
  const ha=ease(clamp((t-1.0)/.6,0,1));
  if(ha>0){c.globalAlpha=ha;
    for(let i=-1;i<=1;i++){const x0=cx+i*cw/5;arrow(c,x0,cy-chh/2-28*s,x0,cy-chh/2-4*s,HOT,2*s)}
    for(let i=-1;i<=1;i++){const x0=cx+i*cw/5;arrow(c,x0,cy+chh/2+28*s,x0,cy+chh/2+4*s,HOT,2*s)}
    label(c,'heat in — from the room air',w*.5,cy-chh/2-40*s,11*s,HOT);
    c.globalAlpha=1}
  const lb=ease(clamp((t-1.9)/.6,0,1));
  if(lb>0){c.globalAlpha=lb;label(c,'Heat in: liquid becomes vapor',w*.5,h*.62,15*s,WH);c.globalAlpha=1}
  const l2=ease(clamp((t-2.8)/.6,0,1));
  if(l2>0){c.globalAlpha=l2;label(c,'the refrigerant is colder than the air around it',w*.5,h*.70,12*s,MU);c.globalAlpha=1}
  cap(c,'Evaporator — the cold side, zoomed in',w,h,s);
}

/* ================= Scene 4 — the compressor squeezes the vapor ================= */
function S4(c,w,h,t,st,s){
  const pa=ease(clamp((t-1.2)/.6,0,1));
  if(pa>0){c.globalAlpha=pa;
    const bw=w*.34,px=w*.62,py=h*.22;
    const ph=drawPhoto(c,'r004-comp',px,py,bw,s);
    label(c,'A real compressor. Designs vary.',px+bw/2,py+ph+13*s,10.5*s,WH);
    credit(c,'r004-comp',px+bw/2,py+ph+26*s,s);
    c.globalAlpha=1}
  const bx=w*.14,bw2=w*.34,by=h*.34,bh2=h*.16;
  c.fillStyle='rgba(255,255,255,.05)';rr(c,bx,by,bw2,bh2,8*s);c.fill();
  c.strokeStyle=WH;c.lineWidth=2*s;c.stroke();
  label(c,'compressor',bx+bw2/2,by+bh2/2,12*s,WH);
  label(c,'(drawn as a plain box)',bx+bw2/2,by+bh2/2+16*s,9*s,MU);
  boltI(c,bx+bw2*.25,by-22*s,1.4*s,AMB);
  label(c,'electricity in',bx+bw2*.25,by-38*s,9.5*s,AMB);
  const y=by+bh2/2;
  flow(c,[[w*.04,y],[bx,y]],t,55*s,26*s,3.2*s,BLU);
  flow(c,[[bx,y],[bx+bw2,y]],t,55*s,12*s,2.8*s,HOT);
  flow(c,[[bx+bw2,y],[w*.58,y]],t,55*s,14*s,2.8*s,HOT);
  label(c,'vapor in',w*.09,y-18*s,9.5*s,BLM);
  label(c,'hot vapor out',w*.52,y-18*s,9.5*s,HOT);
  const pu=ease(clamp((t-1.7)/.5,0,1));
  if(pu>0){c.globalAlpha=pu;label(c,'pressure up — the vapor gets hot',bx+bw2/2,by+bh2+24*s,11.5*s,HOT);c.globalAlpha=1}
  const note=ease(clamp((t-2.6)/.6,0,1));
  if(note>0){c.globalAlpha=note;label(c,'the drawn box is only a schematic',w*.31,h*.74,10.5*s,MU);c.globalAlpha=1}
  cap(c,'Simplified diagram · real compressors differ inside',w,h,s);
}

/* ================= Scene 5 — the condenser gives heat away ================= */
function S5(c,w,h,t,st,s){
  const pa=ease(clamp((t-1.2)/.6,0,1));
  if(pa>0){c.globalAlpha=pa;
    const bw=w*.28,px=w*.66,py=h*.22;
    const ph=drawPhoto(c,'r004-cond',px,py,bw,s);
    label(c,'A real outdoor condenser unit',px+bw/2,py+ph+13*s,10*s,WH);
    credit(c,'r004-cond',px+bw/2,py+ph+26*s,s);
    c.globalAlpha=1}
  const cx=w*.33, cy=h*.40, cw=w*.56, chh=h*.18;
  c.fillStyle=HOF;rr(c,cx-cw/2,cy-chh/2,cw,chh,8*s);c.fill();
  c.strokeStyle=HOT;c.lineWidth=2*s;c.stroke();
  for(let x=cx-cw/2+8*s;x<=cx+cw/2-8*s;x+=8*s)seg(c,x,cy-chh/2+4*s,x,cy+chh/2-4*s,HOM,1.2*s);
  const y=cy;
  seg(c,w*.06,y,w*.60,y,HOT,2.2*s);
  flow(c,[[w*.06,y],[cx,y]],t,50*s,34*s,3.2*s,HOT);
  flow(c,[[cx,y],[w*.60,y]],t,50*s,14*s,3*s,HOT);
  label(c,'vapor in',w*.12,y-20*s,10.5*s,HOT);
  label(c,'liquid out',w*.52,y-20*s,10.5*s,HOM);
  const ha=ease(clamp((t-1.7)/.6,0,1));
  if(ha>0){c.globalAlpha=ha;
    for(let i=-1;i<=1;i++){const x0=cx+i*cw/5;arrow(c,x0,cy-chh/2-4*s,x0,cy-chh/2-28*s,HOT,2*s)}
    for(let i=-1;i<=1;i++){const x0=cx+i*cw/5;arrow(c,x0,cy+chh/2+4*s,x0,cy+chh/2+28*s,HOT,2*s)}
    label(c,'heat out — to the outside air',cx,cy-chh/2-40*s,11*s,HOT);
    c.globalAlpha=1}
  const lb=ease(clamp((t-2.5)/.6,0,1));
  if(lb>0){c.globalAlpha=lb;label(c,'Heat out: vapor becomes liquid',w*.33,h*.66,13.5*s,WH);c.globalAlpha=1}
  cap(c,'Condenser — the hot side, zoomed in',w,h,s);
}

/* ================= Scene 6 — the valve drops the pressure ================= */
function S6(c,w,h,t,st,s){
  const L=w*.20,R=w*.70,T=h*.24,B=h*.46,cx=(L+R)/2,cy=(T+B)/2,r=14*s;
  const pts=loopPts(L,T,R,B,r);
  pipe(c,pts,2.4*s,'rgba(255,255,255,.28)');
  pipe(c,pts.slice(0,6),2.4*s,HOT);
  pipe(c,pts.slice(5,11),2.4*s,BLU);
  flow(c,pts.slice(0,6),t,55*s,24*s,3*s,HOT);
  flow(c,pts.slice(5,11),t,55*s,24*s,3*s,BLU);
  boxI(c,R,cy,s,HOT);
  coilI(c,cx,T,s,HOT);
  valveI(c,L,cy,s,BLU);
  coilI(c,cx,B,s,BLU);
  const a1=ease(clamp((t-.8)/.5,0,1));
  if(a1>0){c.globalAlpha=a1;label(c,'pressure down',L-20*s,cy+30*s,10.5*s,BLU,'right');label(c,'(it gets cold)',L-20*s,cy+44*s,9*s,MU,'right');c.globalAlpha=1}
  const parts=[['compressor',R+16*s,cy,HOT,'left'],['condenser',cx,T-16*s,HOT,'center'],['expansion valve',L-14*s,cy,BLU,'right'],['evaporator',cx,B+20*s,BLU,'center']];
  parts.forEach(([nm,px,py,col,al],k)=>{
    const a=ease(clamp((t-2.0-k*1.0)/.5,0,1));
    if(a<=0)return;
    c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=2*s;
    const ww=al==='right'?64*s:40*s;
    const rx=al==='left'?px:al==='right'?px-ww:px-20*s;
    rr(c,rx,py-13*s,ww,26*s,6*s);c.stroke();
    if(nm==='expansion valve'){label(c,'expansion',px,py-9*s,9.5*s,col,'right');label(c,'valve',px,py+9*s,9.5*s,col,'right');}
    else label(c,nm,px,py,9.5*s,col,al);
    c.globalAlpha=1});
  const a2=ease(clamp((t-5.4)/.6,0,1));
  if(a2>0){c.globalAlpha=a2;
    arrow(c,cx-w*.10,B+30*s,cx-w*.10,B+10*s,HOT,2*s);
    label(c,'heat in',cx-w*.10,B+44*s,9.5*s,HOT);
    arrow(c,cx-w*.14,T-30*s,cx-w*.14,T-10*s,HOT,2*s);
    label(c,'heat out',cx-w*.14,T-44*s,9.5*s,HOT);
    boltI(c,R+70*s,cy,1.2*s,AMB);
    label(c,'electricity',R+70*s,cy+30*s,9.5*s,AMB);
    c.globalAlpha=1}
  cap(c,'Simplified diagram',w,h,s);
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r004={topic:'hvac',quiz:'hvac-1',voice:'af_heart',theme:'light',audio:'r004',dur:[5.71, 8.52, 8.76, 6.07, 7.51, 8.14],scenes:[
{title:"It moves heat, it doesn't make cold",say:"A refrigerator or air conditioner doesn't create cold. It moves heat from one place to another.",hold:1300,draw:S1},
{title:"A closed loop with four parts",say:"A sealed loop of pipe carries a fluid called refrigerant through four parts: a compressor, a condenser, an expansion valve and an evaporator.",hold:1400,draw:S2},
{title:"The evaporator absorbs heat",say:"In the evaporator, the refrigerant is colder than the air around it, so heat flows into it, and that heat makes the refrigerant boil into a vapor.",hold:1400,draw:S3},
{title:"The compressor squeezes the vapor",say:"The compressor, driven by electricity, squeezes the vapor. That raises its pressure and makes it hot.",hold:1400,draw:S4},
{title:"The condenser gives heat away",say:"In the condenser, the hot vapor is warmer than the outside air, so heat flows out of it, and the vapor turns back into a liquid.",hold:1400,draw:S5},
{title:"The valve drops the pressure",say:"Finally the expansion valve lets the liquid's pressure drop. It gets cold, and it's ready to flow into the evaporator and start the loop again.",hold:1500,draw:S6}
]};
})();
