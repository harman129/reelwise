/* ===== OCTOPUS HEARTS (wild · night theme) ===== */
(()=>{
/* Night theme: dark deep-sea gradient + stars in the background, no canvas filter.
   Colour comes through true, but meaning is also carried by labels and line style. */
const WH='#f4f5f9', MU='rgba(244,245,249,.72)', DI='rgba(244,245,249,.34)', FA='rgba(244,245,249,.12)';
const CY='#7dd3fc', BL='#60a5fa', RD='#f87171', AMB='#fbbf24', CO='#fb923c';

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||WH;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function cap(c,txt,x,y,size,col,align){c.font=`500 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||MU;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function glow(c,col,blur){c.shadowColor=col;c.shadowBlur=blur}
function typeText(c,txt,x,y,size,col,t0,t,align){
  const k=Math.floor(clamp((t-t0)/.06,0,1)*txt.length);
  if(t>t0){c.globalAlpha=clamp((t-t0)/.12,0,1);hl(c,txt.slice(0,k),x,y,size,col,align);c.globalAlpha=1}
}

/* octopus silhouette in flat shapes (head + eight arms) */
function octoArms(c,cx,hy,s,col,alpha){
  c.save();c.globalAlpha=alpha;c.strokeStyle=col;c.lineCap='round';
  const baseY=hy+28*s, sp=[-46,-33,-20,-8,8,20,33,46];
  for(let i=0;i<8;i++){
    const x0=cx+sp[i]*s, tipx=cx+sp[i]*2.35*s, tipy=baseY+(86+(i%2?16:0))*s;
    c.lineWidth=13*s;c.beginPath();c.moveTo(x0,baseY);
    c.quadraticCurveTo(cx+sp[i]*1.5*s,baseY+44*s,tipx,tipy);c.stroke();
  }
  c.restore();
}
function octoHead(c,cx,hy,s,col,alpha){
  c.save();c.globalAlpha=alpha;c.fillStyle=col;c.beginPath();
  c.moveTo(cx-46*s,hy+20*s);
  c.quadraticCurveTo(cx-52*s,hy-10*s,cx-30*s,hy-40*s);
  c.quadraticCurveTo(cx-12*s,hy-56*s,cx,hy-56*s);
  c.quadraticCurveTo(cx+12*s,hy-56*s,cx+30*s,hy-40*s);
  c.quadraticCurveTo(cx+52*s,hy-10*s,cx+46*s,hy+20*s);
  c.closePath();c.fill();c.restore();
}
function heartDot(c,x,y,s,t,i,col){
  const pu=1+0.25*Math.sin(t*4.5+i*1.3);
  c.save();glow(c,col,12*s*pu);c.fillStyle=col;
  c.beginPath();c.arc(x,y,5.5*s*pu,0,7);c.fill();c.restore();
}

/* drifting deep-sea particles */
function particles(c,w,h,s,t){
  for(let i=0;i<26;i++){
    const seed=i*2654435761, fx=((seed>>>0)%1000)/1000, fy=((seed>>>0)%997)/997;
    const spd=8+((seed>>>0)%400)/90, r=(1+((seed>>>0)%3))*s;
    const y=((fy*(h+40)+t*spd)%(h+40))-20;
    const x=fx*w+Math.sin(t*.6+i*1.7)*9*s;
    c.fillStyle='rgba(125,211,252,.34)';
    c.beginPath();c.arc(x,y,r,0,7);c.fill();
  }
}

/* blood drop icon */
function drop(c,x,y,r,col){
  c.save();c.fillStyle=col;c.beginPath();
  c.moveTo(x,y-r*1.6);
  c.bezierCurveTo(x+r,y-r*.5,x+r,y+r*.45,x,y+r);
  c.bezierCurveTo(x-r,y+r*.45,x-r,y-r*.5,x,y-r*1.6);
  c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.35)';
  c.beginPath();c.ellipse(x-r*.3,y+r*.1,r*.17,r*.3,-.4,0,7);c.fill();
  c.restore();
}

/* ================= Scene 1 — Three hearts ================= */
function S1(c,w,h,t,st,s){
  particles(c,w,h,s,t);
  /* big title fades in (below the header) */
  const ta=ap(t,.1,.5);
  if(ta>0){c.globalAlpha=ta;hl(c,'Octopus hearts',w*.5,205*s,32*s,WH);c.globalAlpha=1}
  /* octopus silhouette, drawn arms-inward */
  const cx=w*.5, hy=398*s;
  octoArms(c,cx,hy,s,CO,ap(t,.15,.7));
  octoHead(c,cx,hy,s,CO,ap(t,.5,.6));
  /* three glowing dots appear one by one, with 1/2/3 popping up beside them */
  const dots=[[cx-18*s,hy+8*s],[cx,hy+16*s],[cx+18*s,hy+8*s]];
  dots.forEach((p,i)=>{
    const t0=.85+i*.25;
    if(t<t0)return;
    const a=ap(t,t0,.3);
    c.globalAlpha=a;heartDot(c,p[0],p[1],s,t,i,AMB);
    hl(c,String(i+1),p[0]+15*s,p[1]-13*s,15*s,AMB);c.globalAlpha=1;
  });
  const ca=ap(t,1.5,.5);
  if(ca>0){c.globalAlpha=ca;cap(c,'dots mark three hearts, not their exact position',w*.5,h*.82,11.5*s,MU);c.globalAlpha=1}
}

/* ================= Scene 2 — A real octopus (labelled picture) ================= */
const P2={n:'r016-octopus',box:[.10,.20,.80,.32],kb:true};
function S2(c,w,h,t,st,s){
  const ca=ap(t,.5,.6);
  if(ca>0){c.globalAlpha=ca;hl(c,'Real photo: common octopus',w*.5,h*.60,16*s,WH);c.globalAlpha=1}
  const na=ap(t,1.4,.6);
  if(na>0){c.globalAlpha=na;cap(c,'a soft-bodied animal with no bones',w*.5,h*.64,12*s,MU);c.globalAlpha=1}
}

/* ================= Scene 3 — Two hearts for the gills, one for the body ================= */
function loopPath(x0,y0,x1,y1,r,n){
  const P=[];
  for(let i=0;i<=n;i++)P.push([x0+r+(x1-x0-2*r)*i/n,y0]);
  for(let i=1;i<=n;i++){const a=-Math.PI/2+(Math.PI/2)*i/n;P.push([x1-r+Math.cos(a)*r,y0+r+Math.sin(a)*r])}
  for(let i=1;i<=n;i++)P.push([x1,y0+r+(y1-y0-2*r)*i/n]);
  for(let i=1;i<=n;i++){const a=(Math.PI/2)*i/n;P.push([x1-r+Math.cos(a)*r,y1-r+Math.sin(a)*r])}
  for(let i=1;i<=n;i++)P.push([x1-r-(x1-x0-2*r)*i/n,y1]);
  for(let i=1;i<=n;i++){const a=Math.PI/2+(Math.PI/2)*i/n;P.push([x0+r+Math.cos(a)*r,y1-r+Math.sin(a)*r])}
  for(let i=1;i<=n;i++)P.push([x0,y1-r-(y1-y0-2*r)*i/n]);
  for(let i=1;i<=n;i++){const a=Math.PI+(Math.PI/2)*i/n;P.push([x0+r+Math.cos(a)*r,y0+r+Math.sin(a)*r])}
  return P;
}
function cumDists(P){const cum=[0];for(let i=1;i<P.length;i++)cum.push(cum[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return cum}
function nearDist(P,cum,x,y){let b=1e9,bi=0;for(let i=0;i<P.length;i++){const d=Math.hypot(P[i][0]-x,P[i][1]-y);if(d<b){b=d;bi=i}}return cum[bi]}

function S3(c,w,h,t,st,s){
  const x0=70*s,y0=250*s,x1=330*s,y1=540*s,r=60*s;
  const P=loopPath(x0,y0,x1,y1,r,12), cum=cumDists(P), L=cum[cum.length-1];
  /* faint track */
  c.strokeStyle='rgba(255,255,255,.20)';c.lineWidth=2*s;c.lineJoin='round';
  c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
  /* direction arrows on the straight runs */
  const ar1=ap(t,1.0,.5);
  if(ar1>0){c.globalAlpha=ar1*.8;arrow(c,104*s,y1,128*s,y1,DI,2*s);c.globalAlpha=1}
  /* blocks */
  const blocks=[
    {x:70*s,y:(y0+y1)/2,bw:92*s,bh:140*s,label:'Body',heart:false},
    {x:132*s,y:y0,bw:90*s,bh:54*s,label:'Gill heart',heart:true},
    {x:238*s,y:y0,bw:90*s,bh:54*s,label:'Gill heart',heart:true},
    {x:x1,y:340*s,bw:66*s,bh:46*s,label:'Gill',heart:false},
    {x:x1,y:440*s,bw:66*s,bh:46*s,label:'Gill',heart:false},
    {x:250*s,y:y1,bw:120*s,bh:54*s,label:'Body heart',heart:true}
  ].map(b=>({...b,dist:nearDist(P,cum,b.x,b.y)}));
  /* travelling blood dots */
  const speed=L/8.5, gap=L/5, dots=[];
  for(let k=0;k<5;k++){const d=((t*speed)+k*gap)%L;dots.push({d,pt:along(P,d)})}
  blocks.forEach(b=>{
    if(!b.heart){b.pulse=0;return}
    let pulse=0;
    dots.forEach(dt=>{let dd=Math.abs(dt.d-b.dist);dd=Math.min(dd,L-dd);pulse=Math.max(pulse,clamp(1-dd/(40*s),0,1))});
    b.pulse=pulse;
  });
  /* draw blocks */
  blocks.forEach(b=>{
    const pu=b.pulse||0, bw=b.bw*(1+0.06*pu), bh=b.bh*(1+0.06*pu);
    c.fillStyle='rgba(255,255,255,.07)';rr(c,b.x-bw/2,b.y-bh/2,bw,bh,8*s);c.fill();
    c.strokeStyle=b.heart?(pu>.05?CY:DI):DI;
    c.lineWidth=b.heart?(2+1.5*pu)*s:1.6*s;
    rr(c,b.x-bw/2,b.y-bh/2,bw,bh,8*s);c.stroke();
    if(b.heart&&pu>.05){c.save();glow(c,CY,10*s*pu);c.globalAlpha=pu*.7;rr(c,b.x-bw/2,b.y-bh/2,bw,bh,8*s);c.stroke();c.restore()}
    const size=b.label.length>9?11.5*s:13*s;
    hl(c,b.label,b.x,b.y,size,WH);
  });
  /* dots on top */
  dots.forEach(dt=>{c.save();glow(c,RD,8*s);c.fillStyle=RD;c.beginPath();c.arc(dt.pt[0],dt.pt[1],3.2*s,0,7);c.fill();c.restore()});
  /* captions */
  const ca=ap(t,.3,.5);
  if(ca>0){c.globalAlpha=ca;cap(c,'Simplified diagram, not anatomy',w*.5,h*.905,11.5*s,MU);c.globalAlpha=1}
  const ca2=ap(t,.9,.5);
  if(ca2>0){c.globalAlpha=ca2;cap(c,'blood: body → gill hearts → gills → body heart',w*.5,h*.945,11*s,MU);c.globalAlpha=1}
}

/* ================= Scene 4 — Why the blood is blue ================= */
function S4(c,w,h,t,st,s){
  const y0=210*s, lx=w*.27, rx=w*.73;
  const da=ap(t,.4,.6);
  if(da>0){c.globalAlpha=da;drop(c,lx,y0,30*s,RD);drop(c,rx,y0,30*s,BL);c.globalAlpha=1}
  /* labels type in under each drop */
  const lt=1.5;
  typeText(c,'Human blood',lx,y0+58*s,16*s,WH,lt,t);
  typeText(c,'iron-based haemoglobin',lx,y0+80*s,11*s,MU,lt+.7,t);
  typeText(c,'Octopus blood',rx,y0+58*s,16*s,WH,lt,t);
  typeText(c,'copper-based haemocyanin',rx,y0+80*s,11*s,MU,lt+.7,t);
  const ca=ap(t,3.6,.6);
  if(ca>0){c.globalAlpha=ca;cap(c,'icons only — no molecule is drawn',w*.5,h*.90,11.5*s,MU);c.globalAlpha=1}
}

/* ================= Scene 5 — The body heart stops when it swims ================= */
function miniOcto(c,cx,cy,s,t,bodyOn){
  const hy=cy-13*s, sp=[-13,-6,6,13];
  c.strokeStyle=CO;c.lineCap='round';c.lineWidth=5*s;
  for(let i=0;i<4;i++){
    c.beginPath();c.moveTo(cx+sp[i]*s,cy);
    c.quadraticCurveTo(cx+sp[i]*1.7*s,cy+13*s,cx+sp[i]*2.6*s,cy+22*s);c.stroke();
  }
  c.fillStyle=CO;c.beginPath();c.ellipse(cx,hy,16*s,13*s,0,0,7);c.fill();
  const pu=1+0.3*Math.sin(t*5);
  [[cx-6*s,hy+5*s],[cx+6*s,hy+5*s]].forEach((p)=>{
    c.save();glow(c,AMB,10*s);c.fillStyle=AMB;c.beginPath();c.arc(p[0],p[1],4.5*s*pu,0,7);c.fill();c.restore();
  });
  if(bodyOn){
    c.save();glow(c,AMB,10*s);c.fillStyle=AMB;c.beginPath();c.arc(cx,cy+6*s,4.5*s*pu,0,7);c.fill();c.restore();
  }else{
    c.fillStyle='rgba(255,255,255,.22)';
    c.beginPath();c.arc(cx,cy+6*s,4.2*s,0,7);c.fill();
    c.strokeStyle=DI;c.lineWidth=1.4*s;c.beginPath();c.arc(cx,cy+6*s,4.2*s,0,7);c.stroke();
  }
}
function S5(c,w,h,t,st,s){
  const py0=146*s, py1=384*s, py2=404*s, py3=652*s;
  /* Panel A — Crawling */
  c.fillStyle='rgba(255,255,255,.05)';rr(c,16*s,py0,368*s,py1-py0,12*s);c.fill();
  c.strokeStyle=DI;c.lineWidth=1.6*s;rr(c,16*s,py0,368*s,py1-py0,12*s);c.stroke();
  cap(c,'Crawling',32*s,py0+26*s,15*s,CY,'left');
  const cxA=lerp(70*s,330*s,(Math.sin(t*.8)+1)/2);
  miniOcto(c,cxA,py1-52*s,s,t,true);
  cap(c,'all three hearts beat',w*.5,py1-16*s,12*s,MU);
  /* Panel B — Swimming */
  c.fillStyle='rgba(255,255,255,.05)';rr(c,16*s,py2,368*s,py3-py2,12*s);c.fill();
  c.strokeStyle=DI;c.lineWidth=1.6*s;rr(c,16*s,py2,368*s,py3-py2,12*s);c.stroke();
  cap(c,'Swimming',32*s,py2+26*s,15*s,CY,'left');
  cap(c,'gill hearts keep beating',w*.52,py2+26*s,11.5*s,MU,'left');
  const cxB=48*s+((t*150*s)%(304*s));
  /* jet trail behind the swimming octopus */
  for(let i=1;i<=4;i++){
    const tx=cxB-i*14*s;
    if(tx>24*s){c.save();c.globalAlpha=.5*(1-i/5);c.fillStyle=CY;c.beginPath();c.arc(tx,py3-60*s,i*2.2*s,0,7);c.fill();c.restore()}
  }
  miniOcto(c,cxB,py3-60*s,s,t,false);
  /* connector from the dark body dot to a fixed label */
  const bx=cxB, by=py3-60*s+6*s;
  c.strokeStyle=DI;c.lineWidth=1.4*s;
  c.beginPath();c.moveTo(bx,by);c.lineTo(w*.5,py3-26*s);c.stroke();
  hl(c,'body heart stops',w*.5,py3-14*s,12.5*s,WH);
  cap(c,'Simplified illustration',w*.5,py3+18*s,11.5*s,MU);
}

/* ================= Scene 6 — Recap ================= */
function S6(c,w,h,t,st,s){
  const ta=ap(t,.3,.6);
  if(ta>0){c.globalAlpha=ta;hl(c,'Octopus hearts: 3',w*.5,200*s,30*s,AMB);c.globalAlpha=1}
  const cx=170*s, hy=370*s;
  /* leader lines (drawn first so the silhouette covers their lower part) */
  const lab=[['Gill heart',110*s,244*s,156*s,372*s],['Gill heart',200*s,238*s,184*s,372*s],['Body heart',270*s,250*s,170*s,388*s]];
  const la=ap(t,1.1,.5);
  if(la>0){c.globalAlpha=la*.9;c.strokeStyle=DI;c.lineWidth=1.4*s;
    lab.forEach(L=>{c.beginPath();c.moveTo(L[1],L[2]);c.lineTo(L[3],L[4]);c.stroke()});c.globalAlpha=1}
  /* silhouette */
  octoArms(c,cx,hy,s,CO,ap(t,.6,.9));
  octoHead(c,cx,hy,s,CO,ap(t,1.2,.7));
  /* three dots */
  const dots=[[cx-14*s,hy+6*s],[cx+14*s,hy+6*s],[cx,hy+22*s]];
  const da=ap(t,2.0,.5);
  if(da>0){c.globalAlpha=da;dots.forEach((p,i)=>heartDot(c,p[0],p[1],s,t,i,AMB));c.globalAlpha=1}
  /* labels */
  const la2=ap(t,2.4,.5);
  if(la2>0){c.globalAlpha=la2;lab.forEach(L=>hl(c,L[0],L[1],L[2],13*s,WH));c.globalAlpha=1}
  /* blue drop beside it */
  const ba=ap(t,2.8,.6);
  if(ba>0){c.globalAlpha=ba;drop(c,335*s,300*s,28*s,BL);hl(c,'blue blood',335*s,346*s,12*s,BL);c.globalAlpha=1}
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r016={topic:'wild',quiz:'wild-2',voice:'af_bella',theme:'night',audio:'r016',dur:[1.63, 4.08, 7.25, 6.43, 6.55, 4.06],scenes:[
{title:"Three hearts",say:"An octopus has three hearts.",hold:1400,draw:S1},
{title:"A real octopus",say:"This is a common octopus, a soft-bodied animal with no bones.",hold:1400,draw:S2,pic:P2},
{title:"Two for the gills",say:"Two hearts push blood through the gills, where it picks up oxygen. The third heart pumps that blood around the rest of the body.",hold:1400,draw:S3},
{title:"Why the blood is blue",say:"Octopus blood is blue. It carries oxygen with a copper-based molecule, where our blood uses iron.",hold:1400,draw:S4},
{title:"Swimming stops one heart",say:"When an octopus swims, the heart that serves the body stops beating. When it crawls, all three keep beating.",hold:1400,draw:S5},
{title:"Recap",say:"Three hearts, blue blood: two hearts for the gills, and one for the body.",hold:1400,draw:S6}
]};
})();
