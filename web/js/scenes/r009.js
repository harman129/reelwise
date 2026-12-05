/* ===== MALCOLM McLEAN (ship · blue/blueprint theme) ===== */
(()=>{
/* Blue theme: the canvas gets grayscale+brightness+screen blend (drawing scenes) or none
   (photo scenes). Meaning is carried by labels and line style (solid vs dashed) + hatching,
   never by colour. Everything is drawn in white/grey. */
const WH='#ffffff', MU='rgba(255,255,255,.72)', DI='rgba(255,255,255,.30)', FA='rgba(255,255,255,.10)';

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}          /* appear 0→1 */
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||WH;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function mono(c,txt,x,y,size,col,align){c.font=`700 ${size}px "Space Mono",monospace`;c.fillStyle=col||WH;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}

/* diagonal hatching clipped to a rect (blueprint shading) */
function hatch(c,x,y,w,h,sp,a){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.strokeStyle=`rgba(255,255,255,${a==null?.16:a})`;c.lineWidth=1;
  for(let i=-h;i<w;i+=sp){c.beginPath();c.moveTo(x+i,y+h);c.lineTo(x+i+h,y);c.stroke()}c.restore()}

/* container box outline centred at (x,y); optional dash, hatch fill, corner marks */
function boxO(c,x,y,w,h,s,dash,hatchA,hatchSp){
  if(hatchA!=null)hatch(c,x-w/2,y-h/2,w,h,hatchSp||8*s,hatchA);
  c.strokeStyle=WH;c.lineWidth=1.6*s;c.setLineDash(dash?[6*s,4*s]:[]);
  rr(c,x-w/2,y-h/2,w,h,2*s);c.stroke();c.setLineDash([]);
  c.lineWidth=1.1*s;const L=3*s;
  [[x-w/2,y-h/2],[x+w/2,y-h/2],[x-w/2,y+h/2],[x+w/2,y+h/2]].forEach(([px,py])=>{
    c.beginPath();c.moveTo(px,py+L);c.lineTo(px,py);c.lineTo(px+L,py);c.stroke()});
}

/* tick / cross marks (white) */
function tick(c,x,y,L,s){c.strokeStyle=WH;c.lineWidth=2.6*s;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x-L*.45,y+L*.08);c.lineTo(x-L*.16,y+L*.36);c.lineTo(x+L*.5,y-L*.4);c.stroke()}
function cross(c,x,y,L,s){c.strokeStyle=WH;c.lineWidth=2.4*s;c.lineCap='round';c.beginPath();c.moveTo(x-L*.4,y-L*.4);c.lineTo(x+L*.4,y+L*.4);c.moveTo(x+L*.4,y-L*.4);c.lineTo(x-L*.4,y+L*.4);c.stroke()}

/* small counter panel (white outline, white text) */
function counterPanel(c,x,y,s,n,lab,sub){
  const pw=Math.max(46*s,c.measureText?0:0);
  c.fillStyle='rgba(8,12,26,.5)';rr(c,x-pw,y-15*s,pw*2,30*s,5*s);c.fill();
  c.strokeStyle=WH;c.lineWidth=1.5*s;rr(c,x-pw,y-15*s,pw*2,30*s,5*s);c.stroke();
  c.strokeStyle=DI;c.lineWidth=1*s;c.beginPath();c.moveTo(x-pw,y-1*s);c.lineTo(x+pw,y-1*s);c.stroke();
  hl(c,lab,x,y-7*s,9.5*s,MU);
  hl(c,String(n),x,y+9*s,16*s,WH);
}

/* ================= Scene 1 — the hook ================= */
function S1(c,w,h,t,st,s){
  /* title stamp */
  const sa=ap(t,.3,.5);
  if(sa>0){c.globalAlpha=sa;
    c.strokeStyle=WH;c.lineWidth=1.6*s;c.setLineDash([6*s,4*s]);
    rr(c,w*.5-w*.27,h*.255-h*.026,w*.54,h*.052,6*s);c.stroke();c.setLineDash([]);
    mono(c,'MALCOLM McLEAN',w*.5,h*.255,13*s,WH);
    c.globalAlpha=1}
  /* ship side view: deck + hull */
  const dy=h*.385, by=h*.485;
  const ha=ap(t,.5,.5);
  if(ha>0){c.globalAlpha=ha;
    c.strokeStyle=MU;c.lineWidth=1.4*s;
    c.beginPath();c.moveTo(w*.08,dy);c.lineTo(w*.92,dy);c.stroke();
    c.strokeStyle=WH;c.lineWidth=2.2*s;c.lineJoin='round';c.lineCap='round';
    c.beginPath();c.moveTo(w*.10,dy);c.lineTo(w*.15,by);c.lineTo(w*.85,by);c.lineTo(w*.90,dy);c.stroke();
    /* water line + hatching below */
    c.strokeStyle=DI;c.lineWidth=1*s;c.setLineDash([5*s,5*s]);
    c.beginPath();c.moveTo(w*.10,by-h*.012);c.lineTo(w*.90,by-h*.012);c.stroke();c.setLineDash([]);
    hatch(c,w*.15,by-h*.012,w*.70,h*.012,7*s,.14);
    /* funnel + bridge on deck */
    c.lineWidth=1.6*s;c.strokeStyle=MU;
    c.strokeRect(w*.80,dy-h*.06,w*.08,h*.05);
    c.globalAlpha=1}
  /* stacks of box outlines building up on deck (2 rows × 3) */
  const bh=h*.034;
  for(let r=0;r<2;r++)for(let q=0;q<3;q++){
    const a=ap(t,.8+r*.45+q*.15,.4);
    if(a<=0)continue;c.globalAlpha=a;
    const bx=w*.34+q*w*.16, by2=dy-bh/2-r*(bh+h*.006);
    boxO(c,bx,by2,w*.12,bh,s,false,r===1&&q===1?.34:null);
    c.globalAlpha=1}
  label(c,'Simplified diagram',w*.5,h*.885,11.5*s,MU);
  label(c,'Real container ship (photo)',w*.5,h*.92,11.5*s,WH);
}

/* ================= Scene 2 — the old way ================= */
function S2(c,w,h,t,st,s){
  const gy=h*.40, P=2.4, p=((t%P)+P)%P/P;
  /* quay ground */
  c.strokeStyle=WH;c.lineWidth=1.4*s;c.setLineDash([6*s,5*s]);
  c.beginPath();c.moveTo(w*.06,gy);c.lineTo(w*.94,gy);c.stroke();c.setLineDash([]);
  /* pile of small items on the quay */
  const pa=ap(t,.3,.5);
  if(pa>0){c.globalAlpha=pa;
    const items=[[w*.16,gy-h*.016,5.5*s],[w*.20,gy-h*.018,5*s],[w*.13,gy-h*.012,4*s],[w*.23,gy-h*.010,4*s]];
    items.forEach(([ix,iy,ir],k)=>{
      if(k<2){c.strokeStyle=WH;c.lineWidth=1.4*s;c.beginPath();c.arc(ix,iy,ir,0,7);c.stroke(); /* barrel */}
      else{rr(c,ix-ir,iy-ir,ir*2,ir*1.4,1.5*s);c.stroke(); /* sack */}});
    label(c,'cargo pile',w*.18,gy-h*.05,9.5*s,MU);
    c.globalAlpha=1}
  /* ship hold (open hatch) on the right */
  const ho=ap(t,.5,.5);
  if(ho>0){c.globalAlpha=ho;
    c.strokeStyle=WH;c.lineWidth=1.6*s;c.setLineDash([5*s,4*s]);
    rr(c,w*.74,gy,w*.18,h*.08,2*s);c.stroke();c.setLineDash([]);
    hatch(c,w*.74,gy,w*.18,h*.08,7*s,.16);
    label(c,"ship's hold",w*.83,gy+h*.08+h*.014,9.5*s,MU);
    c.globalAlpha=1}
  /* crane: mast + jib */
  const ca=ap(t,.4,.5);
  if(ca>0){c.globalAlpha=ca;
    c.strokeStyle=WH;c.lineWidth=2*s;c.lineCap='round';
    c.beginPath();c.moveTo(w*.52,gy);c.lineTo(w*.52,h*.23);c.stroke();
    c.beginPath();c.moveTo(w*.52,h*.24);c.lineTo(w*.88,h*.24);c.stroke();
    c.strokeStyle=DI;c.lineWidth=1*s;
    c.beginPath();c.moveTo(w*.52,gy);c.lineTo(w*.40,gy);c.stroke();
    c.beginPath();c.moveTo(w*.52,h*.24);c.lineTo(w*.45,h*.24);c.stroke();
    c.globalAlpha=1}
  /* sling load path: pick → lift → cross → lower */
  let lx,ly,carrying=true;
  if(p<.30){const f=ease(p/.30);lx=w*.18;ly=lerp(gy-h*.03,h*.24,f)}
  else if(p<.60){const f=ease((p-.30)/.30);lx=lerp(w*.18,w*.83,f);ly=h*.24}
  else if(p<.85){const f=ease((p-.60)/.25);lx=w*.83;ly=lerp(h*.24,gy+h*.075,f)}
  else{carrying=false;const f=ease((p-.85)/.15);lx=lerp(w*.83,w*.18,f);ly=lerp(gy+h*.075,h*.24,f)}
  /* cable from trolley down to the load */
  c.strokeStyle=MU;c.lineWidth=1.2*s;c.setLineDash([3*s,3*s]);
  c.beginPath();c.moveTo(lx,h*.24);c.lineTo(lx,ly);c.stroke();c.setLineDash([]);
  if(carrying){c.strokeStyle=WH;c.lineWidth=1.5*s;
    rr(c,lx-4.5*s,ly-3.5*s,9*s,7*s,2*s);c.stroke(); /* the lifted sack */}
  /* tally counter: ticks up one item per cycle */
  const n=Math.floor((t+0.0001)/P);
  const na=ap(t,.5,.5);
  if(na>0){c.globalAlpha=na;
    counterPanel(c,w*.15,h*.26,s,n,'items loaded');
    label(c,'one at a time',w*.15,h*.26+24*s,9.5*s,DI);
    c.globalAlpha=1}
  label(c,'Simplified diagram',w*.5,h*.885,11.5*s,MU);
  label(c,'Real break-bulk loading (photo)',w*.5,h*.92,11.5*s,WH);
}

/* ================= Scene 3 — the idea (drawing only) ================= */
function S3(c,w,h,t,st,s){
  const tgy=h*.66, sdy=h*.54, sby=h*.66;
  /* truck (left) */
  const ta=ap(t,.3,.5);
  if(ta>0){c.globalAlpha=ta;
    c.strokeStyle=WH;c.lineWidth=2*s;c.lineCap='round';c.lineJoin='round';
    /* chassis + cab */
    c.beginPath();c.moveTo(w*.10,tgy);c.lineTo(w*.40,tgy);c.stroke();
    c.strokeStyle=MU;c.lineWidth=1.6*s;
    rr(c,w*.10,tgy-h*.045,w*.10,h*.045,2*s);c.stroke();          /* cab */
    c.strokeStyle=WH;c.lineWidth=2*s;
    [[w*.15,tgy],[w*.33,tgy]].forEach(([wx,wy])=>{c.beginPath();c.arc(wx,wy+h*.018,4.5*s,0,7);c.stroke()});
    c.globalAlpha=1}
  /* ship (right) */
  const sha=ap(t,.5,.5);
  if(sha>0){c.globalAlpha=sha;
    c.strokeStyle=WH;c.lineWidth=2.2*s;c.lineJoin='round';
    c.beginPath();c.moveTo(w*.60,sdy);c.lineTo(w*.64,sby);c.lineTo(w*.86,sby);c.lineTo(w*.90,sdy);c.stroke();
    c.strokeStyle=MU;c.lineWidth=1.4*s;
    c.beginPath();c.moveTo(w*.60,sdy);c.lineTo(w*.90,sdy);c.stroke();
    hatch(c,w*.64,sby-h*.014,w*.22,h*.014,7*s,.14);
    c.globalAlpha=1}
  /* the box body: lifts off the chassis, crosses, sets down on the ship deck */
  let bx,by;
  if(t<1.2){bx=w*.29;by=tgy-h*.03}
  else if(t<3.0){const f=ease((t-1.2)/1.8);bx=w*.29;by=lerp(tgy-h*.03,h*.28,f)}
  else if(t<4.6){const f=ease((t-3.0)/1.6);bx=lerp(w*.29,w*.72,f);by=h*.28}
  else{const f=ease(clamp((t-4.6)/1.6,0,1));bx=w*.72;by=lerp(h*.28,sdy-h*.03,f)}
  const bba=ap(t,1.1,.5);
  if(bba>0){c.globalAlpha=bba;
    boxO(c,bx,by,w*.16,h*.06,s,false,.3);
    label(c,'cargo inside',bx,by,8.5*s,MU);
    c.globalAlpha=1}
  /* crane line following the box */
  const cla=ap(t,1.2,.4);
  if(cla>0){c.globalAlpha=cla;
    c.strokeStyle=DI;c.lineWidth=1.2*s;c.setLineDash([4*s,4*s]);
    c.beginPath();c.moveTo(bx,h*.23);c.lineTo(bx,by-h*.03);c.stroke();c.setLineDash([]);
    c.globalAlpha=1}
  /* verdicts */
  const va=ap(t,6.4,.5);
  if(va>0){c.globalAlpha=va;
    tick(c,w*.68,h*.75,13*s,s);
    label(c,'cargo untouched',w*.74,h*.75,11.5*s,WH,'left');
    c.globalAlpha=1}
  const ca2=ap(t,7.0,.5);
  if(ca2>0){c.globalAlpha=ca2;
    cross(c,w*.26,h*.83,13*s,s);
    label(c,'unpacked and repacked',w*.32,h*.83,11.5*s,MU,'left');
    c.globalAlpha=1}
  label(c,'Idea, simplified',w*.5,h*.93,11.5*s,MU);
}

/* ================= Scene 4 — the first voyage ================= */
function S4(c,w,h,t,st,s){
  /* date stamp */
  const sa=ap(t,.3,.5);
  if(sa>0){c.globalAlpha=sa;
    c.strokeStyle=WH;c.lineWidth=1.6*s;c.setLineDash([6*s,4*s]);
    rr(c,w*.5-w*.21,h*.26-h*.025,w*.42,h*.05,5*s);c.stroke();c.setLineDash([]);
    mono(c,'26 APRIL 1956',w*.5,h*.26,12*s,WH);
    c.globalAlpha=1}
  /* schematic US East + Gulf coast */
  const COAST=[[.82,.27],[.86,.33],[.885,.41],[.80,.47],[.62,.51],[.40,.49],[.22,.48],[.14,.47]];
  const ROUTE=[[.82,.28],[.87,.35],[.88,.42],[.78,.47],[.55,.51],[.34,.49],[.16,.47]];
  const cpts=COAST.map(q=>[q[0]*w,q[1]*h]), rpts=ROUTE.map(q=>[q[0]*w,q[1]*h]);
  const ma=ap(t,.6,.6);
  if(ma>0){c.globalAlpha=ma;
    /* coast outline */
    c.strokeStyle=WH;c.lineWidth=2*s;c.lineJoin='round';c.lineCap='round';
    c.beginPath();cpts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
    /* land hatching above the coast */
    hatch(c,w*.10,h*.24,w*.80,h*.24,8*s,.10);
    label(c,'Atlantic',w*.80,h*.53,9.5*s,DI,'right');
    label(c,'Gulf of Mexico',w*.46,h*.57,9.5*s,DI);
    /* route (dashed) */
    c.strokeStyle=MU;c.lineWidth=1.8*s;c.setLineDash([6*s,5*s]);
    c.beginPath();rpts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.setLineDash([]);
    /* end dots */
    c.fillStyle=WH;
    [[w*.82,h*.28],[w*.16,h*.47]].forEach(q=>{c.beginPath();c.arc(q[0],q[1],3*s,0,7);c.fill()});
    label(c,'Newark, NJ',w*.82,h*.245,10*s,WH);
    label(c,'Houston, TX',w*.16,h*.515,10*s,WH);
    c.globalAlpha=1}
  /* ship icon travelling the route */
  const sp=ease(clamp((t-2.4)/4.6,0,1));
  if(sp>0){const L=plen(rpts), q=along(rpts,L*sp);
    c.globalAlpha=Math.min(1,ap(t,2.4,.4));
    c.save();c.translate(q[0],q[1]);
    const ang=Math.atan2(0,1);c.rotate(Math.PI*.08);
    c.strokeStyle=WH;c.lineWidth=2*s;c.lineJoin='round';
    c.beginPath();c.moveTo(-7*s,2*s);c.lineTo(7*s,2*s);c.lineTo(4*s,-2*s);c.lineTo(-4*s,-2*s);c.closePath();c.stroke();
    c.strokeStyle=MU;c.beginPath();c.moveTo(0,2*s);c.lineTo(0,-6*s);c.stroke();
    c.restore();c.globalAlpha=1}
  /* counter to 58 */
  const n=Math.round(58*ease(clamp((t-4.6)/3.6,0,1)));
  const na=ap(t,4.4,.5);
  if(na>0){c.globalAlpha=na;
    counterPanel(c,w*.14,h*.30,s,n,'containers');
    c.strokeStyle=WH;c.lineWidth=1.3*s;rr(c,w*.14+26*s,h*.30-7*s,11*s,7*s,1.5*s);c.stroke();
    c.globalAlpha=1}
  label(c,'route not to scale',w*.5,h*.625,10.5*s,MU);
  label(c,'Real photo: the Ideal X, 1956',w*.5,h*.885,11.5*s,WH);
}

/* ================= Scene 5 — a standard box ================= */
function S5(c,w,h,t,st,s){
  /* centre box */
  const cb=ap(t,.3,.5);
  if(cb>0){c.globalAlpha=cb;boxO(c,w*.5,h*.27,w*.16,h*.08,s,false,.34);c.globalAlpha=1}
  /* three flat transports + arrows */
  const ta=ap(t,.7,.6);
  if(ta>0){c.globalAlpha=ta;
    /* truck */
    c.strokeStyle=WH;c.lineWidth=1.8*s;c.lineCap='round';
    rr(c,w*.075,h*.325,w*.15,h*.05,2*s);c.stroke();
    c.strokeStyle=MU;c.beginPath();c.moveTo(w*.11,h*.325);c.lineTo(w*.11,h*.295);c.stroke();
    [[w*.10,h*.375],[w*.19,h*.375]].forEach(q=>{c.beginPath();c.arc(q[0],q[1],3*s,0,7);c.stroke()});
    label(c,'truck',w*.15,h*.415,9.5*s,MU);
    /* train wagon */
    rr(c,w*.42,h*.365,w*.16,h*.045,2*s);c.stroke();
    [[w*.455,h*.41],[w*.545,h*.41]].forEach(q=>{c.beginPath();c.arc(q[0],q[1],3*s,0,7);c.stroke()});
    label(c,'train',w*.5,h*.45,9.5*s,MU);
    /* ship */
    c.strokeStyle=WH;c.beginPath();c.moveTo(w*.775,h*.345);c.lineTo(w*.805,h*.375);c.lineTo(w*.905,h*.375);c.lineTo(w*.925,h*.345);c.stroke();
    c.beginPath();c.moveTo(w*.775,h*.345);c.lineTo(w*.925,h*.345);c.stroke();
    c.strokeStyle=MU;c.beginPath();c.moveTo(w*.88,h*.345);c.lineTo(w*.88,h*.32);c.stroke();
    label(c,'ship',w*.85,h*.415,9.5*s,MU);
    /* arrows from the centre box to each */
    c.strokeStyle=DI;c.lineWidth=1.4*s;c.lineCap='round';
    [[w*.42,h*.315,w*.20,h*.32],[w*.5,h*.315,w*.5,h*.36],[w*.58,h*.315,w*.82,h*.33]].forEach(([x0,y0,x1,y1])=>{
      c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
      c.beginPath();c.moveTo(x1,y1);c.lineTo(x1-4*s,y1-3*s);c.lineTo(x1-3*s,y1-4*s);c.stroke()});
    c.globalAlpha=1}
  /* 20 ft / 40 ft */
  const fa=ap(t,1.6,.6);
  if(fa>0){c.globalAlpha=fa;
    boxO(c,w*.33,h*.49,w*.22,h*.05,s,false,null);
    boxO(c,w*.72,h*.49,w*.40,h*.05,s,false,null);
    label(c,'20 ft',w*.33,h*.545,10.5*s,WH);
    label(c,'40 ft',w*.72,h*.545,10.5*s,WH);
    c.globalAlpha=1}
  /* one box, three transports */
  const oa=ap(t,2.6,.5);
  if(oa>0){c.globalAlpha=oa;
    tick(c,w*.30,h*.60,11*s,s);
    label(c,'one box, three transports',w*.36,h*.60,11.5*s,WH,'left');
    c.globalAlpha=1}
  label(c,'Real intermodal container (photo)',w*.5,h*.95,11*s,MU);
}

/* ================= Scene 6 — the result (drawing only) ================= */
function S6(c,w,h,t,st,s){
  /* two-bar comparison */
  const b0=ap(t,.5,.6);
  if(b0>0){c.globalAlpha=b0;
    label(c,'Before containers',w*.08,h*.285,11.5*s,MU,'left');
    c.strokeStyle=WH;c.lineWidth=4*s;c.setLineDash([9*s,7*s]);c.lineCap='round';
    c.beginPath();c.moveTo(w*.08,h*.335);c.lineTo(w*.72,h*.335);c.stroke();c.setLineDash([]);
    c.globalAlpha=1}
  const b1=ap(t,1.3,.6);
  if(b1>0){c.globalAlpha=b1;
    label(c,'With containers',w*.08,h*.425,11.5*s,WH,'left');
    c.strokeStyle=WH;c.lineWidth=4*s;c.lineCap='round';
    c.beginPath();c.moveTo(w*.08,h*.475);c.lineTo(w*.24,h*.475);c.stroke();
    c.globalAlpha=1}
  const ax=ap(t,1.9,.5);
  if(ax>0){c.globalAlpha=ax;label(c,'time to load a ship',w*.5,h*.525,10*s,DI);c.globalAlpha=1}
  const il=ap(t,2.5,.5);
  if(il>0){c.globalAlpha=il;label(c,'Illustration only, not measured',w*.5,h*.585,11*s,MU);c.globalAlpha=1}
  /* final frame: boxes on a ship + closing line */
  const fa=ap(t,3.4,.6);
  if(fa>0){c.globalAlpha=fa;
    const dy=h*.74, by2=h*.82;
    c.strokeStyle=WH;c.lineWidth=2*s;c.lineJoin='round';
    c.beginPath();c.moveTo(w*.18,dy);c.lineTo(w*.23,by2);c.lineTo(w*.77,by2);c.lineTo(w*.82,dy);c.stroke();
    c.strokeStyle=MU;c.lineWidth=1.4*s;c.beginPath();c.moveTo(w*.18,dy);c.lineTo(w*.82,dy);c.stroke();
    for(let r=0;r<2;r++)for(let q=0;q<4;q++){
      boxO(c,w*.30+q*w*.10,dy-h*.03-r*(h*.05),w*.09,h*.04,s,false,q%2===0?.28:null)};
    c.globalAlpha=1}
  const cl=ap(t,4.6,.6);
  if(cl>0){c.globalAlpha=cl;mono(c,'One box, whole world',w*.5,h*.93,16*s,WH);c.globalAlpha=1}
}

const P1={n:'r009-ship',box:[.16,.50,.68,.32]};
const P2={n:'r009-cargo',box:[.10,.52,.80,.30]};
const P4={n:'r009-idealx',box:[.08,.64,.84,.16]};
const P5={n:'r009-container',box:[.16,.64,.68,.26]};

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r009={topic:'ship',quiz:'ship-1',voice:'bm_george',theme:'blue',audio:'r009',dur:[11.55, 8.76, 11.93, 12.6, 12.84, 10.44],scenes:[
{title:"The hook",say:"Almost everything you own probably crossed an ocean inside a metal box. That box changed world trade, and it was pushed forward by a trucking businessman named Malcolm McLean.",hold:1400,draw:S1,pic:P1},
{title:"The old way",say:"Before containers, cargo was loaded piece by piece, in sacks, crates and barrels, by many workers. Ships could spend days in port.",hold:1400,draw:S2,pic:P2},
{title:"The idea",say:"McLean ran a trucking company in North Carolina. His big idea was to stop unloading the goods at all. Lift the whole truck body, with the cargo still inside, straight onto a ship.",hold:1400,draw:S3},
{title:"The first voyage",say:"On April twenty-sixth, 1956, a converted tanker called the Ideal X sailed from Newark, New Jersey, to Houston, Texas, carrying fifty-eight metal containers.",hold:1400,draw:S4,pic:P4},
{title:"A standard box",say:"His company, later called Sea-Land, grew fast. And in the 1960s, international standards fixed container sizes, so any box could fit any compatible truck, train or ship.",hold:1400,draw:S5,pic:P5},
{title:"The result",say:"Loading a ship that once took days could now take far less time, and shipping costs fell. Today container ships carry a huge share of the world's traded goods.",hold:1400,draw:S6}
]};
})();
