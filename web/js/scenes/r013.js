/* ===== PUNJAB MEANS FIVE WATERS (punjab · nature theme) ===== */
(()=>{
/* Nature theme applies no canvas filter, so dark ink/green and blue water are drawn
   directly on the light green background. Meaning is carried by label, line style
   (schematic vs photo) and colour — green land, blue water, gold wheat. */
const INK='#26341f', MUT='#5d6b4a', ACC='#3f6d2f', RIV='#2f7bb5', INDUS='#1f5a8a';
const FIELD='#a9c47f', STALK='#4a6b2f', GRAIN='#d9a441', FAD='rgba(38,52,31,.45)';

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
/* handwritten heading / inked word */
function ink(c,txt,x,y,size,col,align){c.font=`700 ${size}px Caveat,cursive,sans-serif`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
/* small caption / label */
function cap(c,txt,x,y,size,col,align){c.font=`500 ${size||11}px Inter,system-ui,sans-serif`;c.fillStyle=col||MUT;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
/* curly brace grouping: right=true bulges right (brace on the LEFT of a group) so the
   body reaches toward the group and the middle cusp points away from it */
function brace(c,x,y0,y1,right,col,lw,s){
  c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';
  const m=(y0+y1)/2, r=(right?1:-1), w=15*s, q=(y1-y0)*.16;
  c.beginPath();c.moveTo(x,y0);
  c.bezierCurveTo(x+r*w*.55,y0,x+r*w,y0+q,x+r*w*.8,m-q*.7);
  c.bezierCurveTo(x+r*w*.45,m-q*.18,x+r*w*.12,m-q*.05,x,m);
  c.bezierCurveTo(x+r*w*.12,m+q*.05,x+r*w*.45,m+q*.18,x+r*w*.8,m+q*.7);
  c.bezierCurveTo(x+r*w,y1-q,x+r*w*.55,y1,x,y1);
  c.stroke()}

/* ================= Scene 1 — The name ================= */
function S1(c,w,h,t,st,s){
  const cy=h*.40;
  const F=`700 ${54*s}px Caveat,cursive,sans-serif`;
  c.font=F;
  const pw=c.measureText('panj').width, aw=c.measureText('ab').width;
  const dist=(pw+aw)/2+10*s;              /* final adjacent (no overlap) centre gap */
  /* panj + ab slide together */
  const sl=ap(t,.4,1.2);
  if(sl>0){c.globalAlpha=sl;
    const spread=lerp(w*.40,dist,sl);
    ink(c,'panj',w*.5-spread*.5,cy,54*s,INK);
    ink(c,'ab',w*.5+spread*.5,cy,54*s,INK);
    c.globalAlpha=1}
  /* five / water fade in underneath */
  const fa=ap(t,1.7,.5);
  if(fa>0){c.globalAlpha=fa;
    cap(c,'five',w*.5-dist*.5,cy+58*s,15*s,MUT);
    cap(c,'water',w*.5+dist*.5,cy+58*s,15*s,MUT);
    c.globalAlpha=1}
  /* the joined word appears */
  const ja=ap(t,2.7,.6);
  if(ja>0){c.globalAlpha=ja;
    ink(c,'Punjab',w*.5,cy-72*s,48*s,ACC);
    c.globalAlpha=1}
  const ca=ap(t,3.8,.5);
  if(ca>0){c.globalAlpha=ca;cap(c,'Land of five waters',w*.5,h*.68,14*s,INK);c.globalAlpha=1}
}

/* ================= Scene 2 — The five rivers ================= */
function S2(c,w,h,t,st,s){
  const names=['Jhelum','Chenab','Ravi','Beas','Sutlej'];
  const x0=w*.12, x1=w*.88, top=h*.26, bot=h*.44;
  const xs=names.map((_,i)=>lerp(x0,x1,i/(names.length-1)));
  names.forEach((n,i)=>{
    const a=ap(t,.4+i*.7,.5);if(a<=0)return;c.globalAlpha=a;
    const bend=(i%2?1:-1)*w*.016;
    c.strokeStyle=RIV;c.lineWidth=4*s;c.lineCap='round';
    c.beginPath();c.moveTo(xs[i],top);
    c.bezierCurveTo(xs[i]+bend,top+(bot-top)*.4,xs[i]-bend,top+(bot-top)*.7,xs[i],bot);
    c.stroke();
    cap(c,n,xs[i],top-15*s,12*s,INK);
    c.globalAlpha=1});
  const ca=ap(t,4.2,.5);
  if(ca>0){c.globalAlpha=ca;cap(c,'Schematic — not to scale, not a map',w*.5,h*.495,12*s,MUT);c.globalAlpha=1}
  const ma=ap(t,4.8,.5);
  if(ma>0){c.globalAlpha=ma;cap(c,'Reference map',w*.5,h*.545,12.5*s,MUT);c.globalAlpha=1}
}

/* ================= Scene 3 — Into the Indus ================= */
function S3(c,w,h,t,st,s){
  const names=['Jhelum','Chenab','Ravi','Beas','Sutlej'];
  const x0=w*.14, x1=w*.86, top=h*.24, merge=h*.56, end=h*.70, mx=w*.5;
  names.forEach((n,i)=>{
    const a=ap(t,.4+i*.6,.5);if(a<=0)return;c.globalAlpha=a;
    const x=lerp(x0,x1,i/4);
    c.strokeStyle=RIV;c.lineWidth=3.5*s;c.lineCap='round';
    c.beginPath();c.moveTo(x,top);
    c.bezierCurveTo(x,top+(merge-top)*.45,mx,top+(merge-top)*.55,mx,merge);
    c.stroke();
    c.globalAlpha=1});
  const ia=ap(t,3.8,.5);
  if(ia>0){c.globalAlpha=ia;
    c.strokeStyle=INDUS;c.lineWidth=7*s;c.lineCap='round';
    c.beginPath();c.moveTo(mx,merge);c.lineTo(mx,end);c.stroke();
    cap(c,'Indus',mx,end+22*s,15*s,INDUS);
    c.globalAlpha=1}
  const ca=ap(t,4.8,.5);
  if(ca>0){c.globalAlpha=ca;cap(c,'Simplified — no confluence points shown',w*.5,h*.86,12*s,MUT);c.globalAlpha=1}
}

/* ================= Scene 4 — Fields from rivers ================= */
function S4(c,w,h,t,st,s){
  const ra=ap(t,.3,.5);
  if(ra>0){c.globalAlpha=ra;cap(c,'Reference photo',w*.5,h*.27,12.5*s,MUT);c.globalAlpha=1}
  const stripY=h*.54, stripH=h*.16, x0=w*.10, x1=w*.72;
  const sa=ap(t,1.0,.5);
  if(sa>0){c.globalAlpha=sa;
    c.fillStyle=FIELD;rr(c,x0,stripY,x1-x0,stripH,8*s);c.fill();
    c.strokeStyle=FAD;c.lineWidth=2*s;c.stroke();
    c.globalAlpha=1}
  /* wavy blue channel beside the fields */
  const ch=ap(t,1.5,.5);
  if(ch>0){c.globalAlpha=ch;
    c.strokeStyle=RIV;c.lineWidth=4*s;c.lineCap='round';c.lineJoin='round';
    const cx=w*.82,ctop=stripY,cbot=stripY+stripH;
    c.beginPath();
    for(let k=0;k<=8;k++){const yy=ctop+(cbot-ctop)*k/8,xx=cx+Math.sin(k*1.4)*8*s;k?c.lineTo(xx,yy):c.moveTo(xx,yy)}
    c.stroke();
    cap(c,'channel',cx+22*s,cbot-8*s,11*s,MUT);
    c.globalAlpha=1}
  /* wheat stalks grow up one by one */
  for(let k=0;k<8;k++){
    const t0=1.8+k*.5,d=.6,g=ease(clamp((t-t0)/d,0,1));if(g<=0)continue;
    const x=lerp(x0+w*.05,x1-w*.05,k/7);
    const base=stripY+stripH*.82,tipY=base-g*stripH*.55;
    c.globalAlpha=Math.min(1,(t-t0)/.15);
    c.strokeStyle=STALK;c.lineWidth=2.5*s;c.lineCap='round';
    c.beginPath();c.moveTo(x,base);c.lineTo(x,tipY);c.stroke();
    if(g>.35){c.fillStyle=GRAIN;c.beginPath();c.ellipse(x,tipY-4*s,3.2*s,8*s,0,0,7);c.fill()}
    c.globalAlpha=1}
  const ca=ap(t,6.2,.5);
  if(ca>0){c.globalAlpha=ca;cap(c,'Symbolic illustration',w*.5,stripY+stripH+20*s,12*s,MUT);c.globalAlpha=1}
  const ta=ap(t,6.8,.5);
  if(ta>0){c.globalAlpha=ta;cap(c,'not a real irrigation system',w*.5,stripY+stripH+40*s,11*s,MUT);c.globalAlpha=1}
}

/* ================= Scene 5 — One region, two countries ================= */
function S5(c,w,h,t,st,s){
  const top=h*.34, bandH=h*.15;
  const ha=ap(t,.4,.5);
  if(ha>0){c.globalAlpha=ha;ink(c,'Punjab',w*.5,top-42*s,30*s,INK);c.globalAlpha=1}
  const ba=ap(t,.8,.5);
  if(ba>0){c.globalAlpha=ba;
    c.fillStyle='rgba(255,255,255,.5)';rr(c,w*.16,top,w*.68,bandH,8*s);c.fill();
    c.strokeStyle=INK;c.lineWidth=2.2*s;c.stroke();
    cap(c,'Pakistan',w*.33,top+bandH/2,17*s,INK);
    cap(c,'India',w*.67,top+bandH/2,17*s,INK);
    c.globalAlpha=1}
  const dl=ap(t,1.4,.5);
  if(dl>0){c.globalAlpha=dl;
    c.strokeStyle=INK;c.lineWidth=3*s;c.lineCap='round';
    c.beginPath();c.moveTo(w*.5,top+2*s);c.lineTo(w*.5,top+bandH-2*s);c.stroke();
    c.globalAlpha=1}
  const ca=ap(t,2.4,.5);
  if(ca>0){c.globalAlpha=ca;cap(c,'Schematic only — not a real border',w*.5,top+bandH+38*s,12.5*s,MUT);c.globalAlpha=1}
}

/* ================= Scene 6 — Sharing the water ================= */
function S6(c,w,h,t,st,s){
  const da=ap(t,.3,.6);
  if(da>0){c.globalAlpha=da;ink(c,'1960',w*.5,h*.24,34*s,ACC);c.globalAlpha=1}
  const left=['Jhelum','Chenab','Indus'], right=['Ravi','Beas','Sutlej'];
  const top=h*.32, bot=h*.60, gxL=w*.30, gxR=w*.70, dx=w*.048;
  left.forEach((n,i)=>{
    const a=ap(t,.8+i*.5,.4);if(a<=0)return;c.globalAlpha=a;
    const x=gxL+(i-1)*dx,isI=n==='Indus';
    c.strokeStyle=isI?INDUS:RIV;c.lineWidth=isI?6*s:3.5*s;c.lineCap='round';
    c.beginPath();c.moveTo(x,top);c.lineTo(x,bot);c.stroke();
    c.globalAlpha=1});
  right.forEach((n,i)=>{
    const a=ap(t,2.3+i*.5,.4);if(a<=0)return;c.globalAlpha=a;
    const x=gxR+(i-1)*dx;
    c.strokeStyle=RIV;c.lineWidth=3.5*s;c.lineCap='round';
    c.beginPath();c.moveTo(x,top);c.lineTo(x,bot);c.stroke();
    c.globalAlpha=1});
  const bL=ap(t,3.9,.5);
  if(bL>0){c.globalAlpha=bL;
    brace(c,gxL-dx*2.1,top-4*s,bot+4*s,true,INK,2.5*s,s);
    cap(c,'Mostly Pakistan',gxL,bot+26*s,13.5*s,INK);
    cap(c,'Jhelum · Chenab · Indus',gxL,bot+46*s,11.5*s,MUT);
    c.globalAlpha=1}
  const bR=ap(t,4.5,.5);
  if(bR>0){c.globalAlpha=bR;
    brace(c,gxR+dx*2.1,top-4*s,bot+4*s,false,INK,2.5*s,s);
    cap(c,'Mostly India',gxR,bot+26*s,13.5*s,INK);
    cap(c,'Ravi · Beas · Sutlej',gxR,bot+46*s,11.5*s,MUT);
    c.globalAlpha=1}
  const ca=ap(t,5.6,.5);
  if(ca>0){c.globalAlpha=ca;cap(c,'Simplified',w*.5,h*.90,12*s,MUT);c.globalAlpha=1}
}

const P2={n:'r013-map',box:[.24,.58,.52,.30]};
const P4={n:'r013-wheat',box:[.16,.30,.68,.22]};

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r013={topic:'punjab',quiz:'punjab-1',voice:'bm_george',theme:'nature',audio:'r013',dur:[5.74, 5.52, 6.12, 8.21, 8.47, 8.88],scenes:[
{title:"The name",say:"Punjab comes from two Persian words: panj, meaning five, and ab, meaning water.",hold:1400,draw:S1},
{title:"The five rivers",say:"The five waters are five rivers: the Jhelum, Chenab, Ravi, Beas and Sutlej.",hold:1400,draw:S2,pic:P2},
{title:"Into the Indus",say:"All five rivers are tributaries of the Indus, so their water ends up in that one great river.",hold:1400,draw:S3},
{title:"Fields from rivers",say:"River water and fertile land have made Punjab one of South Asia's major farming regions, known especially for wheat.",hold:1400,draw:S4,pic:P4},
{title:"One region, two countries",say:"In 1947 the region was divided between India and Pakistan, and the border now runs through Punjab.",hold:1400,draw:S5},
{title:"Sharing the water",say:"In 1960, India and Pakistan signed the Indus Waters Treaty. It shares the Indus system's rivers between them.",hold:1400,draw:S6}
]};
})();
