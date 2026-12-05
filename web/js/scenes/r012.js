/* ===== PROGRESSIVE OVERLOAD (lift · ink theme) ===== */
(()=>{
/* Ink on off-white paper. The theme CSS inverts the canvas (invert(1) grayscale(1)
   contrast(1.6)), so on the plain scenes we draw LIGHT colours that come out dark.
   Photo scenes drop the filter (.pscene canvas{filter:none}), so they draw dark
   colours directly. Meaning is carried by label, line style (solid vs dashed) and
   hatching — there is no colour. */
const INK='#f0f0f0', MUT='#9a9a9a', FAD='#6e6e6e', FILL='#3f3f3f';      /* filtered: light→dark */
const DINK='#1a1a1a', DMUT='#5a5a5a', DFAD='#9a9a9a', DFILL='#e7e7e7';  /* photo scenes: raw dark */

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
/* serif stamp / heading */
function stamp(c,txt,x,y,size,col,align){c.font=`700 ${size}px "Libre Baskerville",Georgia,serif`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
/* small Inter label / caption */
function lbl(c,txt,x,y,size,col,align){c.font=`500 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
/* a row of tally marks (diagonal across every 5th) */
function tallyRow(c,x,y,n,h,col,lw,gap){c.strokeStyle=col;c.lineWidth=lw||2;c.lineCap='round';
  for(let k=0;k<n;k++){c.beginPath();
    if(k%5===4){c.moveTo(x+(k-4)*gap,y-h);c.lineTo(x+k*gap,y);}
    else{c.moveTo(x+k*gap,y-h);c.lineTo(x+k*gap,y);}
    c.stroke()}}
/* n rows of 5 tallies, centred at (cx,cy) */
function tallyRows(c,cx,cy,n,h,gap,lw,col){for(let r=0;r<n;r++){
  const rowW=(5-1)*gap, y=cy+(r-(n-1)/2)*h*2.4;
  tallyRow(c,cx-rowW/2,y,5,h,col,lw,gap)}}
/* one weight plate: ring with a centre hole */
function plate(c,x,y,r,s,col,fill){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,7);c.fill();
  c.strokeStyle=col;c.lineWidth=2.2*s;c.stroke();
  c.beginPath();c.arc(x,y,r*.30,0,7);c.stroke()}
/* self-drawing polyline */
function trace(c,pts,p,s,col,lw){if(p<=0)return;c.strokeStyle=col;c.lineWidth=lw||3*s;c.lineCap='round';c.lineJoin='round';
  const L=plen(pts),step=5*s;let first=true,d=0;c.beginPath();
  while(d<L*p+step){const q=along(pts,Math.min(d,L));if(first){c.moveTo(q[0],q[1]);first=false}else c.lineTo(q[0],q[1]);d+=step}
  c.stroke()}

/* ================= Scene 1 — The plateau ================= */
function S1(c,w,h,t,st,s){
  const x0=w*.14, x1=w*.86, base=h*.66, top=h*.34, N=8, bw=24*s, gap=(x1-x0-bw*N)/(N-1);
  const la=ap(t,4.2,.6);
  if(la>0){c.globalAlpha=la;c.strokeStyle=INK;c.lineWidth=2.4*s;c.setLineDash([7*s,5*s]);
    c.beginPath();c.moveTo(x0-w*.02,top);c.lineTo(x1+w*.02,top);c.stroke();c.setLineDash([]);c.globalAlpha=1}
  const ea=ap(t,4.4,.5);
  if(ea>0){c.globalAlpha=ea;lbl(c,'Example: 20 kg × 10 reps',w*.5,top-26*s,13*s,MUT);c.globalAlpha=1}
  for(let k=0;k<N;k++){
    const a=ap(t,.6+k*.45,.4);if(a<=0)continue;c.globalAlpha=a;
    const x=x0+k*(bw+gap);
    c.fillStyle=FILL;rr(c,x,top,bw,base-top,3*s);c.fill();
    c.strokeStyle=INK;c.lineWidth=2*s;c.stroke();
    lbl(c,String(k+1),x+bw/2,base+17*s,12*s,MUT);
    c.globalAlpha=1}
  const ca=ap(t,5.8,.5);
  if(ca>0){c.globalAlpha=ca;stamp(c,'Same load, same result',w*.5,h*.84,18*s,INK);c.globalAlpha=1}
}

/* ================= Scene 2 — What it means (photo scene) ================= */
function S2(c,w,h,t,st,s){
  const y=h*.40, x0=w*.08, x1=w*.92, barH=8*s;
  const ba=ap(t,.4,.6);
  if(ba>0){c.globalAlpha=ba;
    c.fillStyle=DFILL;rr(c,x0,y-barH/2,x1-x0,barH,4*s);c.fill();c.strokeStyle=DINK;c.lineWidth=2*s;c.stroke();
    c.fillRect(x0,y-6*s,w*.10,12*s);c.fillRect(x1-w*.10,y-6*s,w*.10,12*s);c.strokeRect(x0,y-6*s,w*.10,12*s);c.strokeRect(x1-w*.10,y-6*s,w*.10,12*s);
    c.globalAlpha=1}
  /* plates added one at a time; a small '+' is inked each time */
  for(let i=0;i<3;i++){
    const a=ap(t,.8+i*.9,.4);if(a<=0)continue;c.globalAlpha=a;
    const r=24*s, pxL=x0+10*s+i*20*s, pxR=x1-10*s-i*20*s;
    plate(c,pxL,y,r,s,DINK,DFILL);plate(c,pxR,y,r,s,DINK,DFILL);
    if(i>0){const py=y-r-13*s;c.strokeStyle=DINK;c.lineWidth=2*s;c.lineCap='round';
      [[pxL,py],[pxR,py]].forEach(([px,pyy])=>{c.beginPath();c.moveTo(px-5*s,pyy);c.lineTo(px+5*s,pyy);c.moveTo(px,pyy-5*s);c.lineTo(px,pyy+5*s);c.stroke()})}
    c.globalAlpha=1}
  const sa=ap(t,3.3,.5);
  if(sa>0){c.globalAlpha=sa;stamp(c,'Progressive overload',w*.5,h*.25,26*s,DINK);c.globalAlpha=1}
  const ia=ap(t,3.6,.5);
  if(ia>0){c.globalAlpha=ia;lbl(c,'Simplified illustration',w*.5,h*.46,12*s,DMUT);c.globalAlpha=1}
  const ra=ap(t,3.9,.5);
  if(ra>0){c.globalAlpha=ra;lbl(c,'Reference photo',w*.5,h*.84,12*s,DMUT);c.globalAlpha=1}
}

/* ================= Scene 3 — Three levers ================= */
function S3(c,w,h,t,st,s){
  const cards=[
    {y:h*.32,t0:.3,kind:'w',title:'More weight'},
    {y:h*.49,t0:1.1,kind:'r',title:'More reps'},
    {y:h*.66,t0:1.9,kind:'s',title:'More sets'}];
  cards.forEach((cd)=>{
    const a=ap(t,cd.t0,.5);if(a<=0)return;
    const x=lerp(-w*.5,w*.5,ease(clamp((t-cd.t0)/.5,0,1)));
    c.globalAlpha=a;
    c.fillStyle=FILL;rr(c,x-w*.40,cd.y-h*.075,w*.80,h*.15,10*s);c.fill();
    c.strokeStyle=INK;c.lineWidth=2*s;c.stroke();
    lbl(c,cd.title,x-w*.30,cd.y,18*s,INK,'left');
    c.globalAlpha=1;
    const mx=x+w*.26, t1=cd.t0+.4, d=.5;
    const ga=ap(t,t1,.3);if(ga<=0)return;c.globalAlpha=ga;
    if(cd.kind==='w'){const n=1+Math.floor(clamp((t-t1)/d,0,1)*2.999);
      for(let i=0;i<n;i++)plate(c,mx,cd.y+(1-i)*22*s,15*s,s,INK,FILL)}
    else if(cd.kind==='r'){const n=8+Math.floor(clamp((t-t1)/d,0,1)*2.999);
      tallyRow(c,mx-32*s,cd.y+8*s,n,14*s,INK,2*s,7*s)}
    else{const n=2+Math.floor(clamp((t-t1)/d,0,1)*1.999);
      tallyRows(c,mx,cd.y,n,14*s,7*s,2*s,INK)}
    c.globalAlpha=1});
}

/* ================= Scene 4 — One common method ================= */
function S4(c,w,h,t,st,s){
  const topY=h*.24, rowH=h*.052, x0=w*.12, x1=w*.88;
  const cx=[w*.26,w*.52,w*.76];
  const ga=ap(t,.4,.5);
  if(ga>0){c.globalAlpha=ga;c.strokeStyle=INK;c.lineWidth=2*s;c.lineCap='round';
    c.beginPath();c.moveTo(x0,topY);c.lineTo(x1,topY);c.lineTo(x1,topY+7*rowH);c.lineTo(x0,topY+7*rowH);c.lineTo(x0,topY);c.stroke();
    for(let i=1;i<3;i++){const bx=(cx[i-1]+cx[i])/2;c.beginPath();c.moveTo(bx,topY);c.lineTo(bx,topY+7*rowH);c.stroke()}
    for(let r=1;r<7;r++){c.beginPath();c.moveTo(x0,topY+r*rowH);c.lineTo(x1,topY+r*rowH);c.stroke()}
    c.globalAlpha=1}
  const ha=ap(t,.6,.5);
  if(ha>0){c.globalAlpha=ha;['Week','Weight','Reps'].forEach((tx,k)=>lbl(c,tx,cx[k],topY+rowH/2,14*s,INK));c.globalAlpha=1}
  for(let r=0;r<5;r++){
    const a=ap(t,.9+r*.5,.4);if(a<=0)continue;c.globalAlpha=a;
    const y=topY+(r+1.5)*rowH;
    lbl(c,String(r+1),cx[0],y,13*s,MUT);lbl(c,'20 kg',cx[1],y,13*s,MUT);lbl(c,String(8+r),cx[2],y,13*s,INK);
    c.globalAlpha=1}
  const w6=ap(t,4.0,.5);
  if(w6>0){c.globalAlpha=w6;
    const y=topY+6.5*rowH;
    lbl(c,'6',cx[0],y,13*s,INK);lbl(c,'+ small step',cx[1],y,13*s,INK);lbl(c,'8–',cx[2],y,13*s,INK);
    c.globalAlpha=1}
  const na=ap(t,5.0,.5);
  if(na>0){c.globalAlpha=na;
    lbl(c,'usually fewer reps at first',w*.5,h*.63,12*s,MUT);
    c.globalAlpha=1}
  const ba=ap(t,5.6,.5);
  if(ba>0){c.globalAlpha=ba;
    c.fillStyle=FILL;rr(c,w*.17,h*.675,w*.66,h*.09,8*s);c.fill();c.strokeStyle=INK;c.lineWidth=2*s;c.stroke();
    lbl(c,'Example numbers, not a prescription',w*.5,h*.72,14*s,INK);
    c.globalAlpha=1}
}

/* ================= Scene 5 — An old story (photo scene) ================= */
function S5(c,w,h,t,st,s){
  const a1=ap(t,.5,.5);
  if(a1>0){c.globalAlpha=a1;stamp(c,'Milo of Croton',w*.5,h*.27,26*s,DINK);c.globalAlpha=1}
  const a2=ap(t,1.0,.5);
  if(a2>0){c.globalAlpha=a2;lbl(c,'marble by Pierre Puget, Louvre',w*.5,h*.315,12.5*s,DMUT);c.globalAlpha=1}
  const a3=ap(t,2.0,.5);
  if(a3>0){c.globalAlpha=a3;lbl(c,'Legend, not documented fact',w*.5,h*.86,13.5*s,DINK);c.globalAlpha=1}
  const a4=ap(t,3.0,.5);
  if(a4>0){c.globalAlpha=a4;lbl(c,'Reference picture, not an animation',w*.5,h*.905,12*s,DMUT);c.globalAlpha=1}
}

/* ================= Scene 6 — Slow and steady ================= */
function S6(c,w,h,t,st,s){
  const x0=w*.14, x1=w*.86, topY=h*.26, baseY=h*.52;
  const aa=ap(t,.4,.5);
  if(aa>0){c.globalAlpha=aa;c.strokeStyle=INK;c.lineWidth=2.4*s;c.lineCap='round';
    c.beginPath();c.moveTo(x0,topY);c.lineTo(x0,baseY);c.lineTo(x1,baseY);c.stroke();
    arrow(c,x0,topY,x0,topY-14*s,INK,2.4*s);arrow(c,x1,baseY,x1+14*s,baseY,INK,2.4*s);
    c.globalAlpha=1}
  const la=ap(t,1.0,.5);
  if(la>0){c.globalAlpha=la;
    lbl(c,'Time',x1+6*s,baseY+20*s,13*s,MUT,'left');
    c.save();c.translate(x0-18*s,(topY+baseY)/2);c.rotate(-Math.PI/2);lbl(c,'Strength',0,0,13*s,MUT);c.restore();
    c.globalAlpha=1}
  const pts=[[.16,.50],[.22,.45],[.28,.47],[.34,.41],[.40,.44],[.46,.37],[.52,.40],[.58,.32],[.64,.35],[.70,.28],[.76,.30],[.82,.24],[.88,.26]]
    .map(([fx,fy])=>[lerp(x0,x1,fx),lerp(topY,baseY,fy)]);
  const tp=ap(t,.8,3.0);
  if(tp>0)trace(c,pts,tp,s,INK,3*s);
  const ca=ap(t,4.2,.5);
  if(ca>0){c.globalAlpha=ca;lbl(c,'Illustrative curve, not real data',w*.5,h*.585,12*s,MUT);c.globalAlpha=1}
  const items=[['Small steps',4.8],['Good form',5.4],['Rest',6.0]];
  items.forEach(([tx,t0],k)=>{
    const a=ap(t,t0,.4);if(a<=0)return;c.globalAlpha=a;
    const y=h*.68+k*h*.08, bx=w*.24;
    c.strokeStyle=INK;c.lineWidth=2*s;rr(c,bx-9*s,y-9*s,18*s,18*s,3*s);c.stroke();
    lbl(c,tx,bx+30*s,y,17*s,INK,'left');
    c.globalAlpha=1});
}

const P2={n:'r012-plates',box:[.16,.52,.68,.30]};
const P5={n:'r012-milo',box:[.12,.34,.76,.46]};

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r012={topic:'lift',quiz:'lift-1',voice:'am_michael',theme:'ink',audio:'r012',dur:[7.2, 5.33, 2.71, 9.15, 6.29, 6.34],scenes:[
{title:"The plateau",say:"Lift the same weight for the same number of reps every week, and your body gets used to it. Progress tends to stall.",hold:1400,draw:S1},
{title:"What it means",say:"Progressive overload means gradually asking a bit more of your muscles over time.",hold:1400,draw:S2,pic:P2},
{title:"Three levers",say:"You can add weight, add reps, or add sets.",hold:1400,draw:S3},
{title:"One common method",say:"One common method is to pick a rep range, say eight to twelve. When you reach twelve reps on every set, add a little weight and build up again.",hold:1400,draw:S4},
{title:"An old story",say:"An old Greek legend says Milo of Croton carried a calf every day, until it grew into a bull.",hold:1400,draw:S5,pic:P5},
{title:"Slow and steady",say:"Add load in small steps, keep your form good, and rest well. Progress is rarely a straight line.",hold:1400,draw:S6}
]};
})();
