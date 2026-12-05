/* ===== CONFIRMATION BIAS (bias · chalk theme) ===== */
(()=>{
/* Chalk on a dark green board. The theme desaturates the canvas, so meaning is
   carried by shape (tick vs cross), labels and line style (solid vs dashed). */
const CH='#f4f1e6', CHD='#d9d4c2', CHM='#b7b09a';

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}

/* Caveat chalk handwriting */
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Caveat,cursive,sans-serif`;c.fillStyle=col||CH;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
/* small muted caption */
function cap(c,txt,x,y,size){label(c,txt,x,y,size||12,CHM)}

/* trace a polyline up to progress p */
function tracePts(c,pts,p,col,lw,dash,s){
  const L=plen(pts), d=L*clamp(p,0,1);
  c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';
  if(dash)c.setLineDash([7*s,5*s]);
  c.beginPath();c.moveTo(pts[0][0],pts[0][1]);let acc=0;
  for(let i=1;i<pts.length;i++){const seg=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    if(acc+seg<=d){c.lineTo(pts[i][0],pts[i][1]);acc+=seg}
    else{const f=seg?(d-acc)/seg:0;c.lineTo(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f));break}}
  c.stroke();c.setLineDash([]);
}

/* chalk tick (checkmark), drawn progressively p 0..1 */
function tick(c,x,y,L,s,col,p){
  if(p<=0)return;
  tracePts(c,[[x-L*.45,y+L*.10],[x-L*.15,y+L*.38],[x+L*.5,y-L*.42]],p,col||CH,2.8*s,null,s);
}
/* chalk cross (✗), drawn progressively */
function cross(c,x,y,L,s,col,p){
  if(p<=0)return;
  const p1=clamp(p*2,0,1), p2=clamp((p-.5)*2,0,1);
  if(p1>0)tracePts(c,[[x-L*.4,y-L*.4],[x+L*.4,y+L*.4]],p1,col||CH,2.6*s,null,s);
  if(p2>0)tracePts(c,[[x+L*.4,y-L*.4],[x-L*.4,y+L*.4]],p2,col||CH,2.6*s,null,s);
}

/* chalk speech bubble; returns {rx,ry,tw} */
function speech(c,x,y,text,size,s,col){
  c.font=`600 ${size}px Caveat,cursive,sans-serif`;
  const tw=c.measureText(text).width;
  const rx=Math.max(tw/2+16*s,54*s), ry=size*1.5;
  c.fillStyle='rgba(255,255,255,.07)';
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();
  c.strokeStyle=col||CH;c.lineWidth=2.2*s;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.stroke();
  c.fillStyle=col||CH;c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y+size*.06);
  return {rx,ry,tw};
}

/* small chalk heart (a "like") */
function heart(c,x,y,r,s,col){
  c.fillStyle=col||CH;c.beginPath();
  c.moveTo(x,y+r*.55);
  c.bezierCurveTo(x+r*1.5,y-r*.5,x+r*.6,y-r*1.4,x,y-r*.5);
  c.bezierCurveTo(x-r*.6,y-r*1.4,x-r*1.5,y-r*.5,x,y+r*.55);
  c.fill();
}

/* simple pointing hand (palm + index finger), tip toward the left */
function hand(c,x,y,s,col){
  c.strokeStyle=col||CH;c.lineWidth=1.8*s;c.lineCap='round';
  c.beginPath();c.arc(x+3*s,y,6*s,0,7);c.stroke();
  c.beginPath();c.moveTo(x-3*s,y);c.lineTo(x-14*s,y-4*s);c.stroke();
  c.beginPath();c.moveTo(x-1*s,y-4*s);c.lineTo(x-11*s,y-7*s);c.stroke();
  c.beginPath();c.moveTo(x-1*s,y+4*s);c.lineTo(x-11*s,y+7*s);c.stroke();
}

/* typewriter: reveals text char by char, returns {n,w} */
function typewrite(c,txt,x,y,size,t,start,cps,s,col){
  const n=Math.min(txt.length,Math.max(0,Math.floor((t-start)*cps)));
  const shown=txt.slice(0,n);
  c.font=`600 ${size}px Caveat,cursive,sans-serif`;
  c.fillStyle=col||CH;c.textAlign='left';c.textBaseline='middle';
  c.fillText(shown,x,y);
  return {n,w:c.measureText(shown).width};
}

/* ================= shared table (scenes 4 & 6) ================= */
function tableGeom(w,h){return {x0:w*.10,x1:w*.90,div:w*.58,y0:h*.22,rh:h*.068}}
function tableShell(c,w,h,s){
  const g=tableGeom(w,h);
  c.strokeStyle=CH;c.lineWidth=2*s;
  rr(c,g.x0,g.y0,g.x1-g.x0,g.rh*5,6*s);c.stroke();
  c.lineWidth=1.5*s;
  c.beginPath();c.moveTo(g.x0,g.y0+g.rh);c.lineTo(g.x1,g.y0+g.rh);c.stroke();
  c.beginPath();c.moveTo(g.div,g.y0);c.lineTo(g.div,g.y0+g.rh*5);c.stroke();
  for(let k=1;k<5;k++){c.beginPath();c.moveTo(g.x0,g.y0+g.rh*k);c.lineTo(g.x1,g.y0+g.rh*k);c.stroke()}
  hl(c,'Your triple',g.x0+(g.div-g.x0)/2,g.y0+g.rh/2,16*s,CH);
  hl(c,'Fits the rule?',g.div+(g.x1-g.div)/2,g.y0+g.rh/2,16*s,CH);
}
function row(c,w,h,s,k,triple,verdict,a){
  if(a<=0)return;const g=tableGeom(w,h);
  const y=g.y0+g.rh*(k+1.5), vy=g.div+(g.x1-g.div)/2;
  c.globalAlpha=a;
  hl(c,triple,g.x0+16*s,y,18*s,CH,'left');
  hl(c,verdict==='yes'?'yes':'no',vy-16*s,y,17*s,CH);
  if(verdict==='yes')tick(c,vy+26*s,y,16*s,s,CH,1);
  else cross(c,vy+26*s,y,16*s,s,CH,1);
  c.globalAlpha=1;
}

/* ================= Scene 1 — the hook ================= */
function S1(c,w,h,t,st,s){
  const bx=w*.40, cy1=h*.30, cy2=h*.52;
  const b1=ease(clamp((t-.6)/.5,0,1)), b2=ease(clamp((t-1.2)/.5,0,1));
  let r1=null,r2=null;
  if(b1>0){c.globalAlpha=b1;r1=speech(c,bx,cy1,'Agrees with me',22*s,s,CH);c.globalAlpha=1}
  if(b2>0){c.globalAlpha=b2;r2=speech(c,bx,cy2,'Disagrees with me',22*s,s,CH);c.globalAlpha=1}
  const tx=bx+(r1?r1.rx:60*s)+34*s, xx=bx+(r2?r2.rx:60*s)+34*s;
  tick(c,tx,cy1,32*s,s,CH,ease(clamp((t-2.2)/.7,0,1)));
  cross(c,xx,cy2,32*s,s,CH,ease(clamp((t-3.3)/.7,0,1)));
  /* bold underline under the agreeing text */
  const pu=ease(clamp((t-4.5)/.7,0,1));
  if(pu>0&&r1){const uy=cy1+r1.ry*.60, uw=r1.tw;
    c.strokeStyle=CH;c.lineWidth=3.6*s;c.lineCap='round';
    c.beginPath();c.moveTo(bx-uw/2*pu,uy);c.lineTo(bx-uw/2+uw*pu,uy);c.stroke();}
  /* light scribble over the disagreeing bubble */
  const ps=ease(clamp((t-5.6)/.8,0,1));
  if(ps>0&&r2){c.globalAlpha=.5*ps;c.strokeStyle=CHD;c.lineWidth=1.7*s;c.lineCap='round';
    for(let k=0;k<3;k++){const yy=cy2-r2.ry*.5+k*r2.ry*.5;
      c.beginPath();c.moveTo(bx-r2.rx*.78,yy+(k%2?3*s:-3*s));
      for(let q=1;q<=6;q++){const qx=bx-r2.rx*.78+q*r2.rx*1.56/6;c.lineTo(qx,yy+(q%2?-5*s:5*s))}
      c.stroke();}
    c.globalAlpha=1}
  const pa=ease(clamp((t-6.9)/.6,0,1));
  if(pa>0){c.globalAlpha=pa;hl(c,'which stories stick with you?',w*.5,h*.66,15*s,CHM);c.globalAlpha=1}
}

/* ================= Scene 2 — what it is ================= */
function S2(c,w,h,t,st,s){
  /* the world (globe) on the left */
  const gx=w*.12, gy=h*.44, gr=18*s;
  c.strokeStyle=CH;c.lineWidth=2*s;
  c.beginPath();c.arc(gx,gy,gr,0,7);c.stroke();
  c.beginPath();c.ellipse(gx,gy,gr*.5,gr,0,0,7);c.stroke();
  c.beginPath();c.moveTo(gx-gr,gy);c.lineTo(gx+gr,gy);c.stroke();
  hl(c,'the world',gx,gy+gr+18*s,14*s,CH);
  /* figure on the right */
  const fx=w*.80, fy=h*.24;
  c.strokeStyle=CH;c.lineWidth=2.4*s;c.lineCap='round';
  c.beginPath();c.arc(fx,fy,16*s,0,7);c.stroke();
  c.beginPath();c.moveTo(fx,fy+16*s);c.lineTo(fx,fy+68*s);c.stroke();
  c.beginPath();c.moveTo(fx,fy+28*s);c.lineTo(fx-20*s,fy+52*s);c.moveTo(fx,fy+28*s);c.lineTo(fx+20*s,fy+52*s);c.stroke();
  c.beginPath();c.moveTo(fx,fy+68*s);c.lineTo(fx-16*s,fy+112*s);c.moveTo(fx,fy+68*s);c.lineTo(fx+16*s,fy+112*s);c.stroke();
  /* thought bubble "I'm right" */
  const th=ease(clamp((t-.6)/.5,0,1));
  if(th>0){c.globalAlpha=th;
    const tb=speech(c,fx-48*s,fy+14*s,"I'm right",17*s,s,CH);
    c.fillStyle=CH;for(let k=0;k<3;k++){c.beginPath();c.arc(fx-16*s-k*5*s,fy+6*s+k*4*s,2*s,0,7);c.fill()}
    c.globalAlpha=1}
  /* four arrows: search/remember carry agreeing items (thick solid + tick),
     notice/judge carry disagreeing items (thin dashed + cross) */
  const rows=[['search',1],['notice',-1],['remember',1],['judge',-1]];
  rows.forEach((r,k)=>{
    const y=h*.34+k*h*.06, agree=r[1]===1;
    const x0=w*.24, x1=w*.66;
    const aa=ease(clamp((t-.8-k*.9)/.6,0,1));
    if(aa<=0)return;c.globalAlpha=aa;
    c.strokeStyle=CH;c.lineWidth=agree?4*s:1.8*s;c.lineCap='round';
    if(!agree)c.setLineDash([7*s,5*s]);
    c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.setLineDash([]);
    c.fillStyle=CH;c.beginPath();c.moveTo(x1,y);c.lineTo(x1-9*s,y-4.5*s);c.lineTo(x1-9*s,y+4.5*s);c.closePath();c.fill();
    hl(c,r[0],(x0+x1)/2,y-16*s,15*s,CH);
    const off=k*.25, flow=((t*.5+off)%1), px=x0+(x1-x0)*flow;
    if(agree)tick(c,px,y,20*s,s,CH,1);else cross(c,px,y,20*s,s,CH,1);
    c.globalAlpha=1});
  const pa=ease(clamp((t-7.5)/.6,0,1));
  if(pa>0){c.globalAlpha=pa;cap(c,'Tendency, not a rule: schematic',w*.5,h*.90,12*s);c.globalAlpha=1}
}

/* ================= Scene 3 — a famous puzzle ================= */
function S3(c,w,h,t,st,s){
  /* numbers 2 4 6 (the starting triple Wason gave) */
  const nums=['2','4','6'], ny=h*.42, nw=w*.20, nh=h*.13;
  nums.forEach((n,k)=>{
    const a=ease(clamp((t-1.0-k*.75)/.5,0,1));
    if(a<=0)return;c.globalAlpha=a;
    const nx=w*.22+k*w*.28;
    c.fillStyle='rgba(255,255,255,.04)';
    rr(c,nx-nw/2,ny-nh/2,nw,nh,8*s);c.fill();
    c.strokeStyle=CH;c.lineWidth=2.2*s;rr(c,nx-nw/2,ny-nh/2,nw,nh,8*s);c.stroke();
    hl(c,n,nx,ny,34*s,CH);
    c.globalAlpha=1});
  /* hidden rule box (breathes gently after it appears) */
  const hy=h*.26, bx=w*.5, bw=w*.60, bh=h*.075;
  const a0=ease(clamp((t-3.8)/.6,0,1));
  if(a0>0){c.globalAlpha=a0;
    const pu=1+.04*Math.sin((t-3.8)*2.2), bwx=bw*pu, bhx=bh*pu;
    c.fillStyle='rgba(255,255,255,.05)';
    rr(c,bx-bwx/2,hy-bhx/2,bwx,bhx,6*s);c.fill();
    c.strokeStyle=CH;c.lineWidth=2*s;c.setLineDash([8*s,6*s]);
    rr(c,bx-bwx/2,hy-bhx/2,bwx,bhx,6*s);c.stroke();c.setLineDash([]);
    hl(c,'secret rule: ?',bx,hy,22*s,CH);
    c.globalAlpha=1}
  /* connector from rule to numbers */
  const a1=ease(clamp((t-4.6)/.5,0,1));
  if(a1>0){c.globalAlpha=a1*.55;c.strokeStyle=CH;c.lineWidth=1.6*s;c.setLineDash([5*s,5*s]);
    c.beginPath();c.moveTo(bx,hy+bh/2);c.lineTo(w*.5,ny-nh/2);c.stroke();c.setLineDash([]);c.globalAlpha=1}
  /* small table below */
  const ty=h*.58, tx0=w*.12, tx1=w*.88, td=w*.60, trh=h*.075;
  const a2=ease(clamp((t-6.0)/.6,0,1));
  if(a2>0){c.globalAlpha=a2;
    c.strokeStyle=CH;c.lineWidth=2*s;rr(c,tx0,ty,tx1-tx0,trh*3,6*s);c.stroke();
    c.lineWidth=1.5*s;
    c.beginPath();c.moveTo(tx0,ty+trh);c.lineTo(tx1,ty+trh);c.stroke();
    c.beginPath();c.moveTo(td,ty);c.lineTo(td,ty+trh*3);c.stroke();
    c.beginPath();c.moveTo(tx0,ty+trh*2);c.lineTo(tx1,ty+trh*2);c.stroke();
    hl(c,'Your triple',tx0+(td-tx0)/2,ty+trh/2,15*s,CH);
    hl(c,'Fits the rule?',td+(tx1-td)/2,ty+trh/2,15*s,CH);
    hl(c,'?',tx0+(td-tx0)/2,ty+trh*1.5,20*s,CHM);
    c.globalAlpha=1}
  const a3=ease(clamp((t-9.0)/.6,0,1));
  if(a3>0){c.globalAlpha=a3;hl(c,'Wason, 1960',w*.5,h*.90,14*s,CHM);c.globalAlpha=1}
}

/* ================= Scene 4 — the trap ================= */
function S4(c,w,h,t,st,s){
  const sh=ease(clamp((t-.4)/.5,0,1));
  if(sh>0){c.globalAlpha=sh;tableShell(c,w,h,s);c.globalAlpha=1}
  row(c,w,h,s,0,'8, 10, 12','yes',ease(clamp((t-3.6)/.6,0,1)));
  row(c,w,h,s,1,'20, 22, 24','yes',ease(clamp((t-5.6)/.6,0,1)));
  row(c,w,h,s,2,'1, 2, 3','yes',ease(clamp((t-11.0)/.6,0,1)));
  row(c,w,h,s,3,'6, 4, 2','no',ease(clamp((t-12.5)/.6,0,1)));
  /* "my rule: +2" circled with growing confidence */
  const mx=w*.5, my=h*.635, msize=20*s;
  const mr=ease(clamp((t-1.2)/.5,0,1));
  if(mr>0){c.globalAlpha=mr;hl(c,'my rule: +2',mx,my,msize,CH);c.globalAlpha=1;
    const circ=ease(clamp((t-2.0)/4.0,0,1));
    if(circ>0){c.font=`700 ${msize}px Caveat,cursive,sans-serif`;
      const mtw=c.measureText('my rule: +2').width;
      c.strokeStyle=CH;c.lineWidth=1.4*s+1.8*s*circ;
      c.beginPath();c.ellipse(mx,my,mtw/2+22*s,msize*.95,0,0,7);c.stroke();}}
  /* the reveal */
  const rv=ease(clamp((t-9.0)/.8,0,1));
  if(rv>0){c.globalAlpha=rv;
    const rx=w*.5, ry=h*.735;
    c.fillStyle='rgba(255,255,255,.05)';
    rr(c,rx-w*.37,ry-h*.036,w*.74,h*.072,6*s);c.fill();
    c.strokeStyle=CH;c.lineWidth=2*s;rr(c,rx-w*.37,ry-h*.036,w*.74,h*.072,6*s);c.stroke();
    hl(c,'Real rule: any increasing numbers',rx,ry,21*s,CH);
    c.globalAlpha=1}
  /* caption (two lines) */
  const ca=ease(clamp((t-14.2)/.6,0,1));
  if(ca>0){c.globalAlpha=ca;
    cap(c,"Tests that fit my guess",w*.5,h*.865,12*s);
    cap(c,"can't show it's too narrow",w*.5,h*.895,12*s);
    c.globalAlpha=1}
}

/* ================= Scene 5 — why it matters today ================= */
function S5(c,w,h,t,st,s){
  /* phone outline */
  const px=w*.34, py=h*.22, pw=w*.36, ph=h*.58;
  const a0=ease(clamp((t-.4)/.5,0,1));
  if(a0>0){c.globalAlpha=a0;
    c.strokeStyle=CH;c.lineWidth=3*s;c.lineCap='round';
    rr(c,px-pw/2,py,pw,ph,24*s);c.stroke();
    c.lineWidth=2*s;c.beginPath();c.moveTo(px-pw*.12,py+10*s);c.lineTo(px+pw*.12,py+10*s);c.stroke();
    c.globalAlpha=1}
  /* feed boxes: liked box adds a similar box below */
  const bw=w*.28, bh=h*.066, by0=py+34*s, step=h*.092;
  for(let k=0;k<5;k++){
    const a=ease(clamp((t-.8-k*.8)/.5,0,1));
    if(a<=0)continue;c.globalAlpha=a;
    const yy=by0+k*step;
    c.fillStyle='rgba(255,255,255,.05)';
    rr(c,px-bw/2,yy-bh/2,bw,bh,8*s);c.fill();
    c.strokeStyle=CH;c.lineWidth=1.8*s;rr(c,px-bw/2,yy-bh/2,bw,bh,8*s);c.stroke();
    c.lineWidth=1.5*s;
    for(let q=0;q<3;q++){const ly=yy+(q-1)*9*s;c.beginPath();c.moveTo(px-bw/2+14*s,ly);c.lineTo(px+bw/2-34*s,ly);c.stroke()}
    const ha=ease(clamp((t-1.2-k*.8)/.3,0,1));
    if(ha>0){c.globalAlpha=a*ha;heart(c,px+bw/2-14*s,yy,7*s,s,CH);c.globalAlpha=a}
    c.globalAlpha=1}
  /* bracket + "all the same kind" */
  const ba=ease(clamp((t-4.6)/.6,0,1));
  if(ba>0){c.globalAlpha=ba;
    const bxr=px+pw/2+26*s, bym=by0+2*step;
    c.strokeStyle=CH;c.lineWidth=2*s;
    c.beginPath();c.moveTo(bxr,by0-bh/2);c.lineTo(bxr+8*s,by0-bh/2);c.stroke();
    c.beginPath();c.moveTo(bxr,by0-bh/2);c.lineTo(bxr,by0+4*step+bh/2);c.stroke();
    c.beginPath();c.moveTo(bxr,by0+4*step+bh/2);c.lineTo(bxr+8*s,by0+4*step+bh/2);c.stroke();
    hl(c,'all the same kind',bxr+14*s,bym,13*s,CH,'left');
    c.globalAlpha=1}
  /* speech bubble */
  const sb=ease(clamp((t-5.6)/.5,0,1));
  if(sb>0){c.globalAlpha=sb;speech(c,w*.78,h*.26,'Everyone agrees with me?',13*s,s,CH);c.globalAlpha=1}
  const pa=ease(clamp((t-6.8)/.6,0,1));
  if(pa>0){c.globalAlpha=pa;hl(c,'More of what you engage with',w*.5,h*.90,16*s,CHM);c.globalAlpha=1}
}

/* ================= Scene 6 — take-away ================= */
function S6(c,w,h,t,st,s){
  tableShell(c,w,h,s);
  row(c,w,h,s,0,'8, 10, 12','yes',ease(clamp((t-.5)/.5,0,1)));
  row(c,w,h,s,1,'20, 22, 24','yes',ease(clamp((t-1.1)/.5,0,1)));
  row(c,w,h,s,2,'1, 2, 3','yes',ease(clamp((t-1.7)/.5,0,1)));
  /* a chalk hand writes the disconfirming triple */
  const g=tableGeom(w,h), wy=g.y0+g.rh*4.5, tx=g.x0+16*s, vy=g.div+(g.x1-g.div)/2;
  const tw=typewrite(c,'6, 4, 2',tx,wy,18*s,t,2.2,5,s,CH);
  if(t>2.2&&tw.n<7)hand(c,tx+tw.w+18*s,wy+4*s,s,CH);
  /* cross appears — real information */
  const va=ease(clamp((t-4.0)/.4,0,1));
  if(va>0){c.globalAlpha=va;
    hl(c,'no',vy-16*s,wy,17*s,CH);
    cross(c,vy+26*s,wy,16*s,s,CH,1);
    c.globalAlpha=1}
  const na=ease(clamp((t-4.7)/.5,0,1));
  if(na>0){c.globalAlpha=na;hl(c,'a test that could break it',vy+26*s,wy+26*s,14*s,CHM,'right');c.globalAlpha=1}
  /* closing line */
  const cl=ease(clamp((t-5.7)/.7,0,1));
  if(cl>0){c.globalAlpha=cl;hl(c,'Try to prove yourself wrong',w*.5,h*.82,30*s,CH);c.globalAlpha=1}
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r007={topic:'bias',quiz:'bias-1',voice:'am_michael',theme:'chalk',audio:'r007',dur:[8.43, 10.95, 14.69, 15.96, 9.48, 8.47],scenes:[
{title:"The hook",say:"Think of something you strongly believe. Now notice what happens when you read about it. Which stories feel convincing, and which feel annoying?",hold:1300,draw:S1},
{title:"What it is",say:"This is confirmation bias. We tend to look for, notice and remember information that fits what we already believe, and we go easier on it than on information that doesn't.",hold:1300,draw:S2},
{title:"A famous puzzle",say:"In 1960, psychologist Peter Wason gave people three numbers: 2, 4, 6. A hidden rule produced them. Their job was to guess the rule by proposing new sets of three and hearing yes or no.",hold:1400,draw:S3},
{title:"The trap",say:"Many people guessed something like: numbers going up by two. Then they tested 8, 10, 12 and 20, 22, 24. Each time the answer was yes, so they felt sure. But the real rule was just: any numbers in increasing order.",hold:1400,draw:S4},
{title:"Why it matters today",say:"Feeds work on what you click and watch, so they can show you more of what you already engage with. That can make your own view look more popular than it is.",hold:1300,draw:S5},
{title:"Take-away",say:"The fix is simple, though not easy. Ask what would prove you wrong, and go and test that. A good guess survives the test that could break it.",hold:1400,draw:S6}
]};
})();
