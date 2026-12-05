/* ===== WHAT A DATA CENTER IS: servers, racks, power, airflow, light (radar) ===== */
(()=>{
const GRN='#4ade80', GRD='#9fd8b0', GLW='#eafff2', DIM='rgba(74,222,128,.5)',
      FAINT='rgba(74,222,128,.12)', PANEL='rgba(4,19,10,.6)',
      BLU='#60a5fa', HOT='#fb923c', RED='#f87171', AMB='#fbbf24';
const IMG={};
function imgFor(n){if(!IMG[n]){const im=new Image();im.src='img/'+n+'.jpg';IMG[n]=im}return IMG[n]}
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function mono(c,txt,x,y,size,col,align,w){c.font=`${w||600} ${size}px "Space Mono",monospace`;c.fillStyle=col||GRN;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function seg(c,x0,y0,x1,y1,col,lw){c.strokeStyle=col||GRN;c.lineWidth=lw||1.5;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()}
function dot(c,x,y,r,col){c.fillStyle=col||GLW;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function drawPhoto(c,n,x,y,bw,s){const p=PICS[n],H=bw/p.ar,im=imgFor(n);
  c.fillStyle=PANEL;c.fillRect(x-3*s,y-3*s,bw+6*s,H+6*s);
  c.strokeStyle=DIM;c.lineWidth=1.4*s;c.strokeRect(x-3*s,y-3*s,bw+6*s,H+6*s);
  if(im.complete&&im.naturalWidth)c.drawImage(im,x,y,bw,H);else{c.fillStyle='rgba(74,222,128,.06)';c.fillRect(x,y,bw,H)}
  return H}
function credit(c,n,x,y,s){mono(c,PICS[n].credit,x,y,7.5*s,GRD,'center')}
function phoneI(c,x,y,s,col){c.strokeStyle=col||GRN;c.lineWidth=1.5*s;c.fillStyle='rgba(74,222,128,.10)';
  rr(c,x-9*s,y-16*s,18*s,32*s,4*s);c.fill();c.stroke();seg(c,x-4*s,y+11*s,x+4*s,y+11*s,col,1.5*s)}
function laptopI(c,x,y,s,col){c.strokeStyle=col||GRN;c.lineWidth=1.5*s;c.fillStyle='rgba(74,222,128,.10)';
  rr(c,x-15*s,y-11*s,30*s,20*s,3*s);c.fill();c.stroke();
  c.fillStyle='rgba(74,222,128,.08)';c.beginPath();c.moveTo(x-21*s,y+9*s);c.lineTo(x+21*s,y+9*s);c.lineTo(x+25*s,y+14*s);c.lineTo(x-25*s,y+14*s);c.closePath();c.fill();c.stroke()}
function bldg(c,cx,topY,baseY,bw,s,col){col=col||GRN;const gh=bw*.20;
  c.fillStyle='rgba(74,222,128,.06)';c.strokeStyle=col;c.lineWidth=2*s;c.lineJoin='round';
  c.beginPath();c.moveTo(cx-bw/2,topY);c.lineTo(cx,topY-gh);c.lineTo(cx+bw/2,topY);
  c.lineTo(cx+bw/2,baseY);c.lineTo(cx-bw/2,baseY);c.closePath();c.fill();c.stroke()}
function box(c,cx,cy,bw,bh,l1,l2,s,on,col){col=col||GRN;
  c.fillStyle=on?'rgba(74,222,128,.16)':'rgba(74,222,128,.05)';
  rr(c,cx-bw/2,cy-bh/2,bw,bh,6*s);c.fill();
  c.strokeStyle=on?col:'rgba(74,222,128,.35)';c.lineWidth=on?2*s:1.4*s;c.stroke();
  const fs=bh>44*s?12*s:11*s;
  mono(c,l1,cx,cy-(l2?6*s:0),fs,on?GLW:'rgba(159,216,176,.8)');
  if(l2)mono(c,l2,cx,cy+7*s,9.5*s,on?GRD:'rgba(159,216,176,.6)');
  return{x:cx-bw/2,y:cy-bh/2,w:bw,h:bh}}
function caption(c,txt,w,h,s){mono(c,txt,w*.5,h*.86,10.5*s,'rgba(159,216,176,.75)')}

/* ================= Scene 1 — a building full of computers ================= */
function S1(c,w,h,t,st,s){
  const CUT=6.6,cut=ease(clamp((t-CUT)/.7,0,1));
  const cx=w*.5,bw=w*.50,topY=h*.32,baseY=h*.60;
  const devs=[['p',w*.09,h*.24],['l',w*.91,h*.24],['l',w*.09,h*.80],['p',w*.91,h*.80]];
  if(cut<1){
    c.globalAlpha=1-cut;
    /* devices + lines */
    devs.forEach(([k,x,y],i)=>{k==='p'?phoneI(c,x,y,s,GRN):laptopI(c,x,y,s,GRN);
      const d=ease(clamp((t-.5-i*.3)/.5,0,1));if(d<=0)return;
      c.globalAlpha=(1-cut)*d*.8;
      const ex=x<cx?cx-bw/2:cx+bw/2, ey=clamp(y,topY+8*s,baseY-8*s);
      seg(c,x+(k==='p'?9*s:21*s),y+(k==='p'?14*s:0),ex,ey,GRN,1.1*s);
      const f=((t*.5+i*.25)%1), qx=lerp(x,ex,f), qy=lerp(y,ey,f);
      dot(c,qx,qy,2.6*s,GLW);
      c.globalAlpha=1-cut});
    /* building outline */
    const a0=ease(clamp(t/1.0,0,1));
    c.globalAlpha=(1-cut)*a0; bldg(c,cx,topY,baseY,bw,s,GRN);
    /* server grid revealed as the front wall fades */
    const reveal=ease(clamp((t-1.4)/1.0,0,1));
    const rows=4,cols=3,ix=cx-bw/2+11*s,iy=topY+9*s,iw=bw-22*s,ih=baseY-topY-13*s;
    for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){
      const on=ease(clamp((t-1.6-(r*cols+k)*.18)/.4,0,1));
      if(on<=0)continue;
      const x=ix+k*iw/cols, y=iy+r*ih/rows;
      c.globalAlpha=(1-cut)*reveal*on;
      c.fillStyle='rgba(74,222,128,.16)';c.fillRect(x+2*s,y+2*s,iw/cols-4*s,ih/rows-4*s);
      c.strokeStyle=GRN;c.lineWidth=1*s;c.strokeRect(x+2*s,y+2*s,iw/cols-4*s,ih/rows-4*s);
      const blink=Math.sin(t*8+r*2.1+k)>.25;
      c.fillStyle=blink?GLW:'#0c2c18';c.fillRect(x+4*s,y+4*s,3.5*s,3.5*s);
      c.fillStyle=blink?GRN:'#0c2c18';c.fillRect(x+iw/cols-8*s,y+ih/rows-8*s,3.5*s,3.5*s)}
    /* front wall (fades away) */
    const wall=1-ease(clamp((t-1.4)/1.0,0,1));
    if(wall>0){c.globalAlpha=(1-cut)*wall;c.fillStyle='rgba(4,19,10,.92)';
      c.fillRect(cx-bw/2+2*s,topY+2*s,bw-4*s,baseY-topY-4*s);c.globalAlpha=1-cut}
    /* roof re-outlined above wall */
    c.globalAlpha=(1-cut)*a0; c.strokeStyle=GRN;c.lineWidth=2*s;c.lineJoin='round';
    c.beginPath();c.moveTo(cx-bw/2,topY);c.lineTo(cx,topY-bw*.20);c.lineTo(cx+bw/2,topY);c.stroke();
    c.globalAlpha=1;
    caption(c,'Simplified diagram',w,h,s);
  }
  if(cut>0){
    c.globalAlpha=cut;
    const bw=w*.64, px=(w-bw)/2, py=h*.24;
    const ph=drawPhoto(c,'r003-servers',px,py,bw,s);
    mono(c,'A real data center',w*.5,py+ph+16*s,13*s,GLW);
    credit(c,'r003-servers',w*.5,py+ph+30*s,s);
    c.globalAlpha=1;
  }
}

/* ================= Scene 2 — servers live in racks ================= */
function S2(c,w,h,t,st,s){
  /* photo on the right (permanent after fade-in) */
  const pa=ease(clamp((t-1.0)/.6,0,1));
  if(pa>0){c.globalAlpha=pa;
    const pbw=w*.30, px=w*.56, py=h*.26;
    const ph=drawPhoto(c,'r003-rack',px,py,pbw,s);
    mono(c,'Rack-mounted servers',px+pbw/2,py+ph+14*s,10.5*s,GLW);
    mono(c,'standard racks: 19 in wide',px+pbw/2,py+ph+26*s,9*s,GRD);
    credit(c,'r003-rack',px+pbw/2,py+ph+38*s,s);
    c.globalAlpha=1}
  /* rack frame (front view) on the left */
  const rx=w*.10, rw=w*.26, ry=h*.24, rh=h*.40, uh=rh/6;
  c.fillStyle='rgba(74,222,128,.05)';c.fillRect(rx,ry,rw,rh);
  c.strokeStyle=GRN;c.lineWidth=2*s;c.strokeRect(rx,ry,rw,rh);
  for(let i=1;i<6;i++)seg(c,rx,ry+i*uh,rx+rw,ry+i*uh,'rgba(74,222,128,.35)',1*s);
  /* servers slide in from the left: 2U,1U,1U,2U */
  const sizes=[2,1,1,2];let y0=ry;
  sizes.forEach((u,k)=>{const sh=u*uh-2*s, sx=rx+3*s, sy=y0+1*s;
    const inA=ease(clamp((t-1.2-k*.9)/.7,0,1));
    const x=lerp(w*.02,sx,inA);
    if(inA>0){c.globalAlpha=inA;
      c.fillStyle='rgba(74,222,128,.14)';c.fillRect(x,sy,rw-6*s,sh);
      c.strokeStyle=GRN;c.lineWidth=1.3*s;c.strokeRect(x,sy,rw-6*s,sh);
      c.fillStyle=Math.sin(t*7+k)>.2?GLW:'#0c2c18';c.fillRect(x+4*s,sy+3*s,3*s,3*s);
      c.strokeStyle='rgba(74,222,128,.5)';c.lineWidth=1*s;
      c.beginPath();c.moveTo(x+3*s,sy+sh-5*s);c.lineTo(x+rw-9*s,sy+sh-5*s);c.stroke();
      mono(c,u+'U',x+rw/2,sy+sh/2,9.5*s,GLW);
      c.globalAlpha=1}
    y0+=u*uh});
  /* unit-height bracket marking the first 1U box */
  const dA=ease(clamp((t-2.0)/.5,0,1));
  if(dA>0){c.globalAlpha=dA;
    const ux=rx+rw+14*s, uTop=ry+2*uh+1*s, uBot=ry+3*uh-1*s;
    c.strokeStyle=GLW;c.lineWidth=1.6*s;c.beginPath();c.moveTo(ux,uTop);c.lineTo(ux,uBot);c.stroke();
    [[uTop,-1],[uBot,1]].forEach(([yy,dd])=>{c.beginPath();c.moveTo(ux-4*s,yy);c.lineTo(ux+4*s,yy);c.stroke();
      seg(c,ux,yy,ux+dd*6*s,yy-dd*5*s,GLW,1.2*s)});
    mono(c,'1U',ux+9*s,(uTop+uBot)/2,10*s,GLW,'left');
    c.globalAlpha=1}
  caption(c,'Simplified diagram · 1U = 1.75 in (44.45 mm)',w,h,s);
}

/* ================= Scene 3 — power in, heat out ================= */
function S3(c,w,h,t,st,s){
  const rx=w*.38, rw=w*.24, ry=h*.28, rh=h*.28;
  const heat=ease(clamp((t-1.0)/3.0,0,1));
  /* rack */
  c.fillStyle='rgba(74,222,128,.05)';c.fillRect(rx,ry,rw,rh);
  c.strokeStyle=GRN;c.lineWidth=2*s;c.strokeRect(rx,ry,rw,rh);
  /* servers inside, warming up */
  for(let i=0;i<3;i++){const y=ry+6*s+i*rh/3;
    c.fillStyle='rgba(74,222,128,.14)';c.fillRect(rx+4*s,y,rw-8*s,rh/3-8*s);
    c.strokeStyle=GRN;c.lineWidth=1.2*s;c.strokeRect(rx+4*s,y,rw-8*s,rh/3-8*s);
    c.fillStyle='rgba(251,146,60,'+(.10+.45*heat*(.6+.4*Math.sin(t*3+i)))+')';
    c.fillRect(rx+4*s,y,rw-8*s,rh/3-8*s)}
  /* overall glow */
  const glow=.5+.5*Math.sin(t*3);
  c.fillStyle=`rgba(251,146,60,${(heat*.28*glow).toFixed(3)})`;
  c.fillRect(rx+3*s,ry+3*s,rw-6*s,rh-6*s);
  /* electricity in (left) */
  const eA=ease(clamp((t-.4)/.6,0,1));
  if(eA>0){c.globalAlpha=eA;
    arrow(c,w*.10,ry+rh/2,rx-6*s,ry+rh/2,AMB,2.4*s);
    flow(c,[[w*.10,ry+rh/2],[rx-6*s,ry+rh/2]],t,70*s,20*s,2.6*s,AMB);
    mono(c,'electricity in',w*.24,ry+rh/2-18*s,11*s,AMB);
    c.globalAlpha=1}
  /* heat out (right) */
  const hA=ease(clamp((t-1.4)/.6,0,1));
  if(hA>0){c.globalAlpha=hA;
    arrow(c,rx+rw+6*s,ry+rh/2,w*.90,ry+rh/2,HOT,2.4*s);
    flow(c,[[rx+rw+6*s,ry+rh/2],[w*.90,ry+rh/2]],t,70*s,20*s,2.6*s,HOT);
    mono(c,'heat out',w*.76,ry+rh/2-18*s,11*s,HOT);
    c.globalAlpha=1}
  caption(c,'Simplified diagram',w,h,s);
}

/* ================= Scene 4 — cool in front, warm out back ================= */
function fan(c,x,y,r,s,ang){c.save();c.translate(x,y);c.rotate(ang);
  c.strokeStyle=GRN;c.lineWidth=1.6*s;c.beginPath();c.arc(0,0,r,0,7);c.stroke();
  c.fillStyle='rgba(74,222,128,.5)';
  for(let i=0;i<3;i++){c.save();c.rotate(i*Math.PI*2/3);
    c.beginPath();c.moveTo(0,0);c.lineTo(r*.85,0);c.lineTo(r*.85,r*.3);c.closePath();c.fill();c.restore()}
  c.fillStyle='rgba(74,222,128,.35)';c.beginPath();c.arc(0,0,r*.22,0,7);c.fill();c.restore()}
function S4(c,w,h,t,st,s){
  const CUT=7.4,cut=ease(clamp((t-CUT)/.7,0,1));
  const x0=w*.10,x1=w*.90;
  if(cut<1){
    c.globalAlpha=1-cut;
    const hy1=h*.26, ry1=h*.345, cy=h*.46, ry2=h*.575, hy2=h*.66, rh=50*s, half=rh/2;
    const rack=(ry,frontY)=>{c.fillStyle='rgba(74,222,128,.06)';
      c.fillRect(x0,ry-half,x1-x0,rh);
      c.strokeStyle=GRN;c.lineWidth=1.8*s;c.strokeRect(x0,ry-half,x1-x0,rh);
      for(let k=0;k<3;k++){const sw=(x1-x0)/3, sx=x0+k*sw;
        c.strokeStyle='rgba(74,222,128,.4)';c.lineWidth=1*s;
        c.strokeRect(sx+3*s,ry-half+3*s,sw-6*s,rh-6*s);
        fan(c,sx+sw/2,frontY,6*s,s,t*7+k)}};
    rack(ry1, ry1+half);   /* front faces the cold aisle (down) */
    rack(ry2, ry2-half);   /* front faces the cold aisle (up) */
    mono(c,'HOT aisle',w*.5,hy1,10*s,HOT);
    mono(c,'COLD aisle',w*.5,cy,11*s,BLU);
    mono(c,'HOT aisle',w*.5,hy2,10*s,HOT);
    /* blue in (front), orange out (back), through the box */
    const flowA=ease(clamp((t-1.2)/.6,0,1));
    if(flowA>0){c.globalAlpha=(1-cut)*flowA;
      for(let k=0;k<3;k++){const sw=(x1-x0)/3, sx=x0+k*sw+sw/2;
        arrow(c,sx,cy-20*s,sx,ry1+half-2*s,BLU,1.6*s);
        flow(c,[[sx,cy-20*s],[sx,ry1+half-2*s]],t,55*s,15*s,2.2*s,BLU);
        seg(c,sx,ry1+half-2*s,sx,ry1-half+2*s,'rgba(96,165,250,.45)',1.2*s);
        arrow(c,sx,ry1-half+2*s,sx,hy1+20*s,HOT,1.6*s);
        flow(c,[[sx,ry1-half+2*s],[sx,hy1+20*s]],t,55*s,15*s,2.2*s,HOT);
        arrow(c,sx,cy+20*s,sx,ry2-half+2*s,BLU,1.6*s);
        flow(c,[[sx,cy+20*s],[sx,ry2-half+2*s]],t,55*s,15*s,2.2*s,BLU);
        seg(c,sx,ry2-half+2*s,sx,ry2+half-2*s,'rgba(96,165,250,.45)',1.2*s);
        arrow(c,sx,ry2+half-2*s,sx,hy2-20*s,HOT,1.6*s);
        flow(c,[[sx,ry2+half-2*s],[sx,hy2-20*s]],t,55*s,15*s,2.2*s,HOT)}
      c.globalAlpha=1-cut}
    caption(c,'Simplified top-down view',w,h,s);
    c.globalAlpha=1;
  }
  if(cut>0){
    c.globalAlpha=cut;
    const ar=PICS['r003-aisle'].ar, bh=h*.44, bw=bh*ar, px=(w-bw)/2, py=h*.24;
    const ph=drawPhoto(c,'r003-aisle',px,py,bw,s);
    mono(c,'A real data center aisle',w*.5,py+ph+16*s,13*s,GLW);
    credit(c,'r003-aisle',w*.5,py+ph+30*s,s);
    c.globalAlpha=1;
  }
}

/* ================= Scene 5 — power that doesn't blink ================= */
function S5(c,w,h,t,st,s){
  const cutAt=1.6, genAt=3.6, PA=4.6;
  const gridOn=t<cutAt, genOn=t>=genAt;
  const pa=ease(clamp((t-PA)/.7,0,1));
  /* diagram phase */
  if(pa<1){
    c.globalAlpha=1-pa;
    const cy=h*.30, bh=h*.11, gy=h*.54;
    const bGrid=box(c,w*.16,cy,w*.22,bh,'GRID',null,s,gridOn,AMB);
    const bUps=box(c,w*.45,cy,w*.26,bh,'Batteries','(UPS)',s,true,GRN);
    const bSrv=box(c,w*.72,cy,w*.22,bh,'SERVERS',null,s,true,GRN);
    const bGen=box(c,w*.45,gy,w*.26,bh,'GENERATOR',null,s,genOn,HOT);
    arrow(c,bGrid.x+bGrid.w,cy,bUps.x,cy,GRN,2*s);
    arrow(c,bUps.x+bUps.w,cy,bSrv.x,cy,GRN,2*s);
    arrow(c,bGen.x+bGen.w/2,gy-bh/2,bUps.x+bUps.w/2,cy+bh/2,HOT,2*s);
    /* active feed dots */
    const genFeed=[[bGen.x+bGen.w/2,gy-bh/2],[bUps.x+bUps.w/2,cy+bh/2]];
    const upsSrv=[[bUps.x+bUps.w,cy],[bSrv.x,cy]];
    if(gridOn){
      flow(c,[[bGrid.x+bGrid.w,cy],[bUps.x,cy]],t,70*s,20*s,2.6*s,AMB);
      flow(c,upsSrv,t,70*s,20*s,2.6*s,AMB);
    }else{
      flow(c,upsSrv,t,70*s,20*s,2.6*s,AMB);
      if(genOn)flow(c,genFeed,t-genAt,70*s,20*s,2.6*s,HOT)}
    /* power cut flash */
    const fl=clamp(1-Math.abs(t-cutAt)/.28,0,1);
    if(fl>0){c.globalAlpha=(1-pa)*fl*.85;c.fillStyle='rgba(255,255,255,.85)';
      c.fillRect(0,0,w,h);c.globalAlpha=1-pa;
      mono(c,'POWER CUT',w*.5,h*.68,18*s,RED)}
    else if(t>cutAt&&t<cutAt+.9){mono(c,'POWER CUT',w*.5,h*.68,16*s,RED)}
    /* status */
    if(!gridOn&&t<genAt){mono(c,'batteries bridge the gap',w*.5,h*.70,11*s,AMB)}
    else if(genOn){mono(c,'generator takes the load',w*.5,h*.70,11*s,HOT)}
    else{mono(c,'grid powers the servers',w*.5,h*.70,11*s,GRD)}
    caption(c,'Order of events, simplified · real systems vary',w,h,s);
    c.globalAlpha=1;
  }
  /* photo phase */
  if(pa>0){c.globalAlpha=pa;
    const yTop=h*.34, bwU=w*.24, bwG=w*.40, xU=w*.12, xG=w*.54;
    const hU=drawPhoto(c,'r003-ups',xU,yTop,bwU,s);
    const hG=drawPhoto(c,'r003-generator',xG,yTop,bwG,s);
    mono(c,'Example of a UPS',xU+bwU/2,yTop+hU+11*s,8.5*s,GLW);
    mono(c,'Example of a backup generator',xG+bwG/2,yTop+hG+11*s,8.5*s,GLW);
    c.globalAlpha=1}
}

/* ================= Scene 6 — connected by light ================= */
function S6(c,w,h,t,st,s){
  const CUT=7.6,cut=ease(clamp((t-CUT)/.7,0,1));
  const cx=w*.5,bw=w*.44,topY=h*.36,baseY=h*.60;
  const devs=[['p',w*.10,h*.24],['l',w*.90,h*.24],['l',w*.10,h*.80],['p',w*.90,h*.80]];
  if(cut<1){
    c.globalAlpha=1-cut;
    const a0=ease(clamp(t/1.0,0,1));
    c.globalAlpha=(1-cut)*a0; bldg(c,cx,topY,baseY,bw,s,GRN);
    /* faint server rows inside */
    for(let r=0;r<3;r++){c.strokeStyle='rgba(74,222,128,.25)';c.lineWidth=1*s;
      const yy=topY+10*s+r*(baseY-topY-16*s)/3;
      seg(c,cx-bw/2+8*s,yy,cx+bw/2-8*s,yy,'rgba(74,222,128,.25)',1*s)}
    /* devices + lines + light pulses */
    devs.forEach(([k,x,y],i)=>{k==='p'?phoneI(c,x,y,s,GRN):laptopI(c,x,y,s,GRN);
      const d=ease(clamp((t-.5-i*.3)/.5,0,1));if(d<=0)return;
      c.globalAlpha=(1-cut)*d*.8;
      const ex=x<cx?cx-bw/2:cx+bw/2, ey=clamp(y,topY+8*s,baseY-8*s);
      seg(c,x+(k==='p'?9*s:21*s),y+(k==='p'?14*s:0),ex,ey,GRN,1.1*s);
      /* two pulses per line, opposite directions (data in and out) */
      for(let p=0;p<2;p++){const dir=p%2?-1:1;
        const f=(((t*.42+i*.18+p*.5)%1)+1)%1;
        const qx=lerp(x,ex,dir>0?f:1-f), qy=lerp(y,ey,dir>0?f:1-f);
        dot(c,qx,qy,2.6*s,GLW)}
      c.globalAlpha=1-cut});
    c.globalAlpha=(1-cut)*a0; caption(c,'Light pulses in fibre (symbolic)',w,h,s); c.globalAlpha=1;
  }
  if(cut>0){
    c.globalAlpha=cut;
    const bw=w*.60, px=(w-bw)/2, py=h*.20;
    const ph=drawPhoto(c,'r003-fiber',px,py,bw,s);
    mono(c,'Fibre-optic cable',w*.5,py+ph+14*s,12*s,GLW);
    credit(c,'r003-fiber',w*.5,py+ph+27*s,s);
    mono(c,'The cloud = data centers',w*.5,h*.80,17*s,GRN,'center',700);
    c.globalAlpha=1;
  }
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r003={topic:'dc',quiz:'dc-1',voice:'bf_emma',theme:'radar',audio:'r003',dur:[7.42, 7.9, 5.93, 8.43, 5.59, 10.2],scenes:[
{title:"Just a building full of computers",say:"A data center is a building filled with computers, called servers, that store information and run programs for lots of people at once.",hold:1300,draw:S1},
{title:"Servers live in racks",say:"Servers slide into tall metal frames called racks. Rack equipment is measured in units, and one unit is one and three-quarter inches tall.",hold:1400,draw:S2},
{title:"Power comes in, heat goes out",say:"Nearly all the electricity a computer uses ends up as heat, so a data center has to carry that heat away.",hold:1300,draw:S3},
{title:"Cool air in the front, warm air out the back",say:"Server fans pull cool air in at the front and push warm air out the back. Rows face each other so one aisle gets cool air and the next collects the warm.",hold:1400,draw:S4},
{title:"Power that doesn't blink",say:"If the grid fails, batteries take over instantly, then backup generators start up and carry the load.",hold:1400,draw:S5},
{title:"Connected by light",say:"Data center cables carry your data in and out, often as pulses of light through glass fibre. That is what the cloud really is: other people's computers, in buildings like this.",hold:1500,draw:S6}
]};
})();
