/* ===== EARTH'S LAYERS (space · book theme: ink cutaway, fine hatching, light tints) ===== */
(()=>{
/* Every size on screen is computed from these rounded figures (km), so the drawing cannot drift from the numbers.
   Plain scenes are drawn LIGHT: the theme CSS inverts the canvas so it comes out dark on paper.
   Photo scene 2 drops the filter, so it draws dark colours directly (D* palette). */
const RADIUS=6371,MANTLE_BASE=2900,OUTER_BASE=5150,CRUST_AVG=35;
const KOLA=12;
const f_man=(RADIUS-MANTLE_BASE)/RADIUS,f_inn=(RADIUS-OUTER_BASE)/RADIUS,f_cr=(RADIUS-CRUST_AVG)/RADIUS;
const INK='#f2f2f2',MUT='#a8a8a8',ACC='#ffffff';
const DINK='#2a1c10',DMUT='#6b5640',DACC='#8b2d1a';
const FILL={mantle:'#4a3a2a',outer:'#2e3f4f',inner:'#5a4020'};   /* light tints after inversion */
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease((t-t0)/d)}
function tx(c,s,x,y,size,col,align,w){c.font=`${w||500} ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(s,x,y)}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha=a;fn();c.restore()}
const dur=i=>MOTIONS.r024.dur[i];
const fmt=n=>n.toLocaleString('en-US');

/* hatching inside the current clip: lines at angle ang (deg), spacing gap, over the box x0,y0,x1,y1 */
function hatch(c,x0,y0,x1,y1,ang,gap,col,lw){
  c.save();c.strokeStyle=col;c.lineWidth=lw||1;c.beginPath();
  const a=ang*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a),L=Math.hypot(x1-x0,y1-y0),cx=(x0+x1)/2,cy=(y0+y1)/2;
  for(let k=-L/2;k<=L/2;k+=gap){const px=cx-dy*k,py=cy+dx*k;c.moveTo(px-dx*L,py-dy*L);c.lineTo(px+dx*L,py+dy*L)}
  c.stroke();c.restore();
}
/* annulus path between radii r1 (outer) and r0 (inner), side: 0 full, -1 left half, 1 right half */
function ringPath(c,cx,cy,r1,r0,side){
  const a0=side<0?Math.PI/2:-Math.PI/2,a1=side<0?Math.PI*1.5:Math.PI/2;
  c.beginPath();
  if(side===0){c.arc(cx,cy,r1,0,7);if(r0>0){c.moveTo(cx+r0,cy);c.arc(cx,cy,r0,0,7,true)}}
  else{c.arc(cx,cy,r1,a0,a1);if(r0>0)c.arc(cx,cy,r0,a1,a0,true);else c.lineTo(cx,cy);c.closePath()}
}
/* one layer: tint + hatching + outline. kind: mantle | outer | inner */
function layer(c,cx,cy,r1,r0,side,kind,a){
  if(a<=0)return;
  c.save();c.globalAlpha=a;ringPath(c,cx,cy,r1,r0,side);c.fillStyle=FILL[kind];c.fill();
  c.save();ringPath(c,cx,cy,r1,r0,side);c.clip();
  if(kind==='mantle')hatch(c,cx-r1,cy-r1,cx+r1,cy+r1,45,7,'rgba(242,242,242,.45)',1);
  else if(kind==='outer')hatch(c,cx-r1,cy-r1,cx+r1,cy+r1,0,5,'rgba(242,242,242,.5)',1);
  else{hatch(c,cx-r1,cy-r1,cx+r1,cy+r1,45,4,'rgba(242,242,242,.6)',1);hatch(c,cx-r1,cy-r1,cx+r1,cy+r1,-45,4,'rgba(242,242,242,.6)',1)}
  c.restore();
  c.strokeStyle=INK;c.lineWidth=1.6;ringPath(c,cx,cy,r1,r0,side);c.stroke();
  c.restore();
}
/* the whole cutaway. p = fill progress for [crust, mantle, outer, inner]; k = per-layer alpha multiplier [crust,mantle,outer,inner] */
function earth(c,cx,cy,R,side,p,k){
  k=k||[1,1,1,1];
  layer(c,cx,cy,R*f_cr,R*f_man,side,'mantle',p[1]*k[1]);
  layer(c,cx,cy,R*f_man,R*f_inn,side,'outer',p[2]*k[2]);
  layer(c,cx,cy,R*f_inn,0,side,'inner',p[3]*k[3]);
  /* crust: a hairline at true scale (about 35 km average) */
  fade(c,p[0]*k[0],()=>{c.strokeStyle=INK;c.lineWidth=2.2;ringPath(c,cx,cy,R,R*f_cr,side);c.stroke()});
}
const LABELS=['crust','mantle','outer core','inner core'];

/* ===== Scene 1 — circle, cut in half, four layers ===== */
function S1(c,w,h,t,st,s){
  const d=dur(0),cx=150,cy=380,R=125;
  const draw=ap(t,.3,d*.12),cut=ap(t,d*.2,d*.1);
  const p=[ap(t,d*.34,d*.07),ap(t,d*.42,d*.07),ap(t,d*.5,d*.07),ap(t,d*.58,d*.07)];
  if(cut<=0){c.strokeStyle=INK;c.lineWidth=2.2;c.beginPath();c.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+draw*Math.PI*2);c.stroke()}
  const gap=10*cut;
  [-1,1].forEach(sd=>{
    if(cut<=0)return;
    c.save();c.translate(sd*gap,0);
    c.strokeStyle=INK;c.lineWidth=2.2;ringPath(c,cx,cy,R,0,sd);c.stroke();
    earth(c,cx,cy,R,sd,p);c.restore()});
  /* labels with leaders, right half; targets lie inside each layer */
  const ly=[cy-100,cy-50,cy,cy+50],rr_=[1,.77,.37,.1],ty=[cy-100,cy-50,cy,cy+8];
  LABELS.forEach((n,i)=>{
    const a=ap(t,d*(.36+i*.08),d*.08);
    fade(c,a,()=>{
      const r=R*rr_[i],y=ty[i],x=cx+gap+Math.sqrt(Math.max(0,r*r-(y-cy)*(y-cy)))-(i===0?1:6);
      c.strokeStyle=INK;c.lineWidth=1.2;c.beginPath();c.moveTo(x,y);c.lineTo(292,ly[i]);c.stroke();
      c.fillStyle=INK;c.beginPath();c.arc(x,y,2.5,0,7);c.fill();
      tx(c,n,296,ly[i],14,INK,'left',700)})});
  fade(c,ap(t,d*.7,d*.1),()=>{tx(c,'drawn to scale',200,cy+R+32,14,INK,'center',700);tx(c,'(crust is only a hairline at this scale)',200,cy+R+54,12,MUT)});
}

/* ===== Scene 2 — depth ruler beside the Kola photo (photo scene: dark colours, no filter) ===== */
const P2={n:'r024-kola',box:[.36,.43,.62,.2],kb:false};
function S2(c,w,h,t,st,s){
  const d=dur(1),y0=190,y1=480,bx=56,bw=14,sc=(y1-y0)/RADIUS,Y=km=>y0+km*sc;
  const grow=ap(t,.4,d*.42);
  const segs=[[0,MANTLE_BASE,'mantle'],[MANTLE_BASE,OUTER_BASE,'outer'],[OUTER_BASE,RADIUS,'inner']];
  c.save();c.beginPath();c.rect(bx,y0,bw,(y1-y0)*grow+.5);c.clip();
  segs.forEach(([a,b,k])=>{
    c.save();c.beginPath();c.rect(bx,Y(a),bw,Y(b)-Y(a));c.clip();
    c.fillStyle={mantle:'#e9d9bd',outer:'#c9d4dc',inner:'#e2cfa6'}[k];c.fillRect(bx,Y(a),bw,Y(b)-Y(a));
    if(k==='mantle')hatch(c,bx,Y(a),bx+bw,Y(b),45,5,DMUT,1);
    else if(k==='outer')hatch(c,bx,Y(a),bx+bw,Y(b),0,4,DMUT,1);
    else{hatch(c,bx,Y(a),bx+bw,Y(b),45,3.5,DMUT,1);hatch(c,bx,Y(a),bx+bw,Y(b),-45,3.5,DMUT,1)}
    c.restore()});
  c.restore();
  c.strokeStyle=DINK;c.lineWidth=1.6;c.strokeRect(bx,y0,bw,(y1-y0)*grow);
  [0,2000,4000,6000].forEach(km=>{if(Y(km)>y0+(y1-y0)*grow+1)return;
    c.strokeStyle=DINK;c.lineWidth=1.2;c.beginPath();c.moveTo(bx-6,Y(km));c.lineTo(bx,Y(km));c.stroke();
    tx(c,km?fmt(km):'0',bx-9,Y(km),11,DMUT,'right')});
  fade(c,ap(t,d*.4,.5),()=>{tx(c,'surface',bx+bw/2,y0-16,12,DINK,'center',700)});
  fade(c,grow>.98?1:0,()=>{tx(c,'centre',bx+bw/2,y1+16,12,DINK,'center',700);tx(c,fmt(RADIUS)+' km down',bx+bw/2,y1+32,11,DMUT)});
  [[0,'mantle'],[1,'outer core'],[2,'inner core']].forEach(([i,n])=>{const m=(segs[i][0]+segs[i][1])/2;
    fade(c,grow>=Y(m)/y1&&Y(m)<y0+(y1-y0)*grow?1:0,()=>tx(c,n,bx+bw+8,Y(m),11,DMUT,'left'))});
  /* the 12 km tick: a hairline, ringed so it can be seen */
  const ka=ap(t,d*.28,.5);
  fade(c,ka,()=>{
    c.strokeStyle=DACC;c.lineWidth=2;c.beginPath();c.moveTo(bx-8,Y(KOLA));c.lineTo(bx+bw+8,Y(KOLA));c.stroke();
    c.beginPath();c.arc(bx+bw/2,Y(KOLA),12+2*Math.sin(t*5),0,7);c.stroke();
    tx(c,KOLA+' km',bx+bw+20,Y(KOLA)+14,15,DACC,'left',700);
    tx(c,'about '+(KOLA/RADIUS*100).toFixed(1)+'%',bx+bw+20,Y(KOLA)+31,11,DMUT,'left');
    tx(c,'of the way down',bx+bw+20,Y(KOLA)+44,11,DMUT,'left')});
  fade(c,ap(t,d*.55,.6),()=>{tx(c,'Kola Superdeep Borehole, about '+KOLA+' km',200,545,15,DINK,'center',700);tx(c,'The Kola Superdeep Borehole site, photo',200,575,12,DMUT)});
}

/* ===== Scene 3 — zoom into the rim: crust thickness ===== */
function S3(c,w,h,t,st,s){
  const d=dur(2),X0=30,X1=370,XM=200,top=300;
  const z=ap(t,.4,d*.38),k=lerp(.04,2,z);            /* px per km: from the true-scale hairline to 2 px/km */
  const oc=7.5,cc=40,water=4;                         /* mid-range schematic values, km */
  const Yo=top+water*k,Ym=Yo+oc*k,Yc=top+cc*k;        /* ocean floor, ocean Moho, continent Moho */
  const bot=Math.max(Yc,Ym)+95;
  /* mantle below the crust */
  c.save();c.beginPath();c.moveTo(X0,Ym);c.lineTo(XM-14,Ym);c.lineTo(XM+14,Yc);c.lineTo(X1,Yc);c.lineTo(X1,bot);c.lineTo(X0,bot);c.closePath();
  c.fillStyle=FILL.mantle;c.fill();c.clip();hatch(c,X0,Ym,X1,bot,45,9,'rgba(242,242,242,.4)',1);c.restore();
  /* crust: ocean part and continent part */
  c.save();c.fillStyle='#3a3a3a';c.beginPath();c.moveTo(X0,Yo);c.lineTo(XM-14,Yo);c.lineTo(XM+14,top);c.lineTo(X1,top);c.lineTo(X1,Yc);c.lineTo(XM+14,Yc);c.lineTo(XM-14,Ym);c.lineTo(X0,Ym);c.closePath();c.fill();
  c.strokeStyle=INK;c.lineWidth=1.6;c.stroke();c.restore();
  /* ocean water */
  c.save();c.fillStyle='#7a9ab0';c.fillRect(X0,top,XM-14-X0,Yo-top);c.strokeStyle=INK;c.lineWidth=1.2;c.beginPath();c.moveTo(X0,top);c.lineTo(XM-14,top);c.stroke();c.restore();
  const a=ap(t,d*.45,.6);
  /* brackets and labels */
  fade(c,a,()=>{
    const bk=(x,ya,yb)=>{c.strokeStyle=ACC;c.lineWidth=1.8;c.beginPath();c.moveTo(x-5,ya);c.lineTo(x,ya);c.lineTo(x,yb);c.lineTo(x-5,yb);c.stroke()};
    bk(120,Yo,Ym);bk(330,top,Yc);
    c.strokeStyle=INK;c.lineWidth=1;c.setLineDash([3,3]);c.beginPath();c.moveTo(120,262);c.lineTo(120,Yo-8);c.moveTo(330,262);c.lineTo(330,top-4);c.stroke();c.setLineDash([]);
    tx(c,'ocean',120,226,15,INK,'center',700);tx(c,'crust about 5–10 km',120,246,12.5,INK,'center',600);
    tx(c,'continent',300,226,15,INK,'center',700);tx(c,'crust about 30–50 km',300,246,12.5,INK,'center',600)});
  fade(c,ap(t,d*.55,.6),()=>{tx(c,'mantle',200,Yc+55,16,INK,'center',700)});
  fade(c,ap(t,d*.62,.6),()=>{tx(c,'not to scale (zoomed in)',200,bot+46,14,INK,'center',700);tx(c,'about 2 px per km here, a vertical zoom of the thin outer shell',200,bot+68,11,MUT)});
  fade(c,1-ap(t,.3,.5),()=>tx(c,'at true scale the crust is a hairline',200,330,13,INK));
}

/* ===== Scene 4 — mantle highlighted, schematic drift ===== */
function S4(c,w,h,t,st,s){
  const d=dur(3),cx=200,cy=400,R=135,hl=ap(t,d*.18,.6);
  earth(c,cx,cy,R,0,[1,1,1,1],[1,1,1-.7*hl,1-.7*hl]);
  /* highlight ring on the mantle */
  fade(c,hl,()=>{c.strokeStyle=ACC;c.lineWidth=3;ringPath(c,cx,cy,R*f_cr,R*f_man,0);c.stroke()});
  /* depth bracket along the vertical radius, from the surface to the mantle base */
  const d2=R*MANTLE_BASE/RADIUS,ba=ap(t,d*.3,.8);
  fade(c,ba,()=>{
    const yb=cy-R+d2*ba;
    c.strokeStyle=ACC;c.lineWidth=2.4;c.beginPath();c.moveTo(cx-8,cy-R);c.lineTo(cx+8,cy-R);c.moveTo(cx,cy-R);c.lineTo(cx,yb);c.moveTo(cx-8,yb);c.lineTo(cx+8,yb);c.stroke();
    c.lineWidth=1.2;c.beginPath();c.moveTo(cx+8,cy-R+d2/2);c.lineTo(282,cy-R-18);c.stroke();
    tx(c,'to about',286,cy-R-30,13,INK,'left',600);tx(c,fmt(MANTLE_BASE)+' km',286,cy-R-14,13,INK,'left',700)});
  /* slow small arrows looping inside the mantle band (decorative: no speed, no cell shape) */
  const rm=R*(f_man+f_cr)/2,N=8,fa=ap(t,d*.45,.6);
  fade(c,fa,()=>{for(let i=0;i<N;i++){
    const an=i*Math.PI*2/N+t*.22,x=cx+rm*Math.cos(an),y=cy+rm*Math.sin(an),tg=an+Math.PI/2;
    c.save();c.translate(x,y);c.rotate(tg);c.strokeStyle=ACC;c.fillStyle=ACC;c.lineWidth=2;
    c.beginPath();c.moveTo(-8,0);c.lineTo(5,0);c.stroke();c.beginPath();c.moveTo(9,0);c.lineTo(3,-4);c.lineTo(3,4);c.closePath();c.fill();c.restore()}});
  fade(c,fa,()=>{tx(c,'very slow flow, schematic',200,cy+R+34,14,INK,'center',700);tx(c,'arrows show no speed and no flow pattern',200,cy+R+56,11.5,MUT)});
  fade(c,hl,()=>tx(c,'mantle',286,cy-R-48,15,INK,'left',700));
}

/* ===== Scene 5 — the core ===== */
function S5(c,w,h,t,st,s){
  const d=dur(4),cx=150,cy=350,z=ap(t,.4,d*.22),R=lerp(140,125/f_man,z);
  const fm=1-ap(t,.3,d*.2);
  earth(c,cx,cy,R,0,[1,1,1,1],[fm,fm,1,1]);
  const ri=R*f_inn,ro=R*f_man,a=ap(t,d*.34,.6);
  /* swirls in the outer core (schematic) */
  fade(c,ap(t,d*.5,.6),()=>{[60,120,240,300].forEach(deg=>{
    const an=deg*Math.PI/180+Math.sin(t*.8)*.12,rm=(ri+ro)/2,x=cx+rm*Math.cos(an),y=cy+rm*Math.sin(an);
    c.strokeStyle=ACC;c.lineWidth=2;c.beginPath();
    for(let q=0;q<=40;q++){const u=q/40,rr2=2+u*9,aa=u*Math.PI*3+t*2;const px=x+rr2*Math.cos(aa),py=y+rr2*Math.sin(aa);q?c.lineTo(px,py):c.moveTo(px,py)}
    c.stroke()})});
  fade(c,a,()=>{
    tx(c,'liquid',cx-(ri+ro)/2,cy,14,ACC,'center',700);
    tx(c,'solid',cx,cy-12,14,ACC,'center',700);
    c.strokeStyle=ACC;c.lineWidth=2;c.beginPath();c.moveTo(cx,cy+8);c.lineTo(cx+ri,cy+8);c.moveTo(cx,cy+3);c.lineTo(cx,cy+13);c.moveTo(cx+ri,cy+3);c.lineTo(cx+ri,cy+13);c.stroke();
    c.lineWidth=1.2;c.beginPath();c.moveTo(cx+ri,cy+8);c.lineTo(cx+ro+8,cy+34);c.stroke();
    tx(c,'inner core',cx+ro+10,cy+46,12,INK,'left',700);tx(c,'radius about',cx+ro+10,cy+62,12,INK,'left',600);tx(c,fmt(1200)+' km',cx+ro+10,cy+78,12,INK,'left',600)});
  fade(c,ap(t,d*.55,.6),()=>{tx(c,'outer core, liquid  ·  swirls are schematic',200,cy+ro+34,13,INK,'center',600)});
  fade(c,ap(t,d*.75,.6),()=>tx(c,'thousands of degrees',200,cy+ro+62,16,ACC,'center',700));
}

/* ===== Scene 6 — how we know ===== */
function S6(c,w,h,t,st,s){
  const d=dur(5),cx=200,cy=380,R=135,qx=cx,qy=cy-R;
  earth(c,cx,cy,R,0,[1,1,1,1],[1,1,1,1]);
  const ro=R*f_man,fl=ap(t,d*.18,.4);
  /* earthquake flash */
  fade(c,1,()=>{c.fillStyle=ACC;c.beginPath();c.arc(qx,qy,5,0,7);c.fill()});
  [0,.4].forEach(o=>{const u=((t-.5-o)%1+1)%1;if(t<.5)return;const f=Math.min(1,fl*3);fade(c,(1-u)*f,()=>{c.strokeStyle=ACC;c.lineWidth=2;c.beginPath();c.arc(qx,qy,6+u*16,0,7);c.stroke()})});
  /* straight fan of arrows: from the quake to the edge of the outer core, then stop */
  const offs=[-26,-13,0,13,26],mv=ap(t,d*.3,d*.28);
  offs.forEach(od=>{
    const an=Math.PI/2+od*Math.PI/180,dx=Math.cos(an),dy=Math.sin(an);
    const fx=qx-cx,fy=qy-cy,b=fx*dx+fy*dy,cq=fx*fx+fy*fy-ro*ro,disc=b*b-cq;
    if(disc<0)return;
    const L=-b-Math.sqrt(disc),l=L*mv,x=qx+dx*l,y=qy+dy*l;
    c.strokeStyle=ACC;c.fillStyle=ACC;c.lineWidth=2;c.beginPath();c.moveTo(qx,qy);c.lineTo(x,y);c.stroke();
    if(mv<1){c.beginPath();c.moveTo(x+dx*7,y+dy*7);c.lineTo(x-dy*4-dx*3,y+dx*4-dy*3);c.lineTo(x+dy*4-dx*3,y-dx*4-dy*3);c.closePath();c.fill()}
    else{c.beginPath();c.moveTo(x-dy*6,y+dx*6);c.lineTo(x+dy*6,y-dx*6);c.stroke()}});
  fade(c,ap(t,d*.18,.5),()=>{tx(c,'earthquake',qx+14,qy-12,12,INK,'left',700)});
  fade(c,ap(t,d*.58,.6),()=>{tx(c,'S-waves do not pass through liquid',200,cy+R+30,14,INK,'center',700);tx(c,'they stop at the outer core',200,cy+R+52,12.5,INK,'center',500)});
  fade(c,ap(t,d*.35,.6),()=>{
    c.fillStyle='#4a2a1a';rr(c,22,176,356,28,6);c.fill();c.strokeStyle=INK;c.lineWidth=1.2;rr(c,22,176,356,28,6);c.stroke();
    tx(c,'simplified: real wave paths curve',200,191,13,INK,'center',700)});
}

MOTIONS.r024={topic:'space',quiz:'space-2',voice:'af_heart',theme:'book',audio:'r024',dur:[8.79, 10.9, 9.7, 10.87, 8.88, 10.99],scenes:[
{title:"Four layers",say:"Earth is not solid rock all the way through. It is built in layers: a thin crust, a thick mantle, a liquid outer core, and a solid inner core.",hold:1200,draw:S1},
{title:"We have barely scratched it",say:"The centre is about six thousand, four hundred kilometres down. The deepest hole ever drilled is a little over twelve kilometres, so we have never sampled anything but the very top.",hold:1200,draw:S2,pic:P2},
{title:"The crust",say:"The crust is the outer shell we live on. It is thinnest under the oceans, roughly five to ten kilometres, and thicker under continents, roughly thirty to fifty.",hold:1200,draw:S3},
{title:"The mantle",say:"Below the crust is the mantle, hot rock that reaches down to a depth of about twenty-nine hundred kilometres. It is solid, but over very long times it can flow, very slowly.",hold:1200,draw:S4},
{title:"The core",say:"At the centre is the core, made mostly of iron and nickel. The outer core is liquid. The inner core is solid, because the pressure there is so great.",hold:1200,draw:S5},
{title:"How we know",say:"We know this from earthquakes. Their waves travel through the planet. One kind, called S-waves, cannot pass through liquid, and that is one of the clues that showed the outer core is liquid.",hold:1200,draw:S6}
]};
})();
