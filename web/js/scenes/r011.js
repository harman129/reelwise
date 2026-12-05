/* ===== FIRST NATIONS (canh · parchment theme) ===== */
(()=>{
/* Parchment: the theme applies no canvas filter, so ink (dark brown) and a rust
   accent carry the meaning, plus label text and line style. Handwritten ink uses
   Caveat; small captions use Inter. */
const INK='#3b2a1a', RUS='#8b2d1a', MUT='#6b5640', FAD='rgba(59,42,26,.42)';

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
/* handwritten ink label */
function ink(c,txt,x,y,size,col,align){c.font=`700 ${size}px Caveat,cursive,sans-serif`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
/* small caption */
function cap(c,txt,x,y,size,col,align){c.font=`500 ${size||11}px Inter,system-ui,sans-serif`;c.fillStyle=col||MUT;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
/* parchment card (light fill + ink outline) */
function card(c,x,y,w,h,s,lw,col){c.fillStyle='rgba(255,248,230,.62)';rr(c,x-w/2,y-h/2,w,h,10*s);c.fill();c.strokeStyle=col||INK;c.lineWidth=lw||2.2*s;c.stroke()}
/* wax seal dot with optional number */
function seal(c,x,y,r,s,col,n){c.fillStyle=col||RUS;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='rgba(255,240,220,.55)';c.lineWidth=Math.max(1,r*.22);c.beginPath();c.arc(x,y,r*.62,0,7);c.stroke();
  if(n!=null){c.fillStyle='rgba(255,248,235,.95)';c.font=`700 ${r*1.15}px Caveat,cursive`;c.textAlign='center';c.textBaseline='middle';c.fillText(String(n),x,y+.5)}}
/* ring (chain link) with a name label above/below */
function ring(c,x,y,r,s,nm,above,col){
  c.strokeStyle=col||INK;c.lineWidth=2.4*s;c.beginPath();c.arc(x,y,r,0,7);c.stroke();
  ink(c,nm,x,y+(above?-1:1)*(r+18*s),15*s,col||INK)}
/* self-drawing polyline */
function trace(c,pts,p,s,col,lw){if(p<=0)return;c.strokeStyle=col||INK;c.lineWidth=lw||3*s;c.lineCap='round';c.lineJoin='round';
  const L=plen(pts),step=5*s;let first=true,d=0;c.beginPath();
  while(d<L*p+step){const q=along(pts,Math.min(d,L));if(first){c.moveTo(q[0],q[1]);first=false}else c.lineTo(q[0],q[1]);d+=step}
  c.stroke()}

/* ================= Scene 1 — Three peoples ================= */
function S1(c,w,h,t,st,s){
  const CW=w*.78, CH=h*.13, ys=[h*.32,h*.48,h*.64], names=['First Nations','Inuit','Métis'], t0=[.6,2.6,4.4];
  const hp=ap(t,6.0,.7);
  names.forEach((nm,k)=>{
    const a=ap(t,t0[k],.5);if(a<=0)return;
    const x=lerp(-w*.4,w*.5,ease(clamp((t-t0[k])/.5,0,1)));
    const dim=k===0?1:lerp(1,.42,hp);
    const lw=k===0?lerp(2.2,3.8,hp):2.2;
    c.globalAlpha=a*dim;
    card(c,x,ys[k],CW,CH,s,lw*s,INK);
    ink(c,nm,x,ys[k],k===0?30*s:26*s,k===0?(hp>.5?RUS:INK):INK);
    c.globalAlpha=1});
  const ca=ap(t,6.6,.5);
  if(ca>0){c.globalAlpha=ca;cap(c,'this video',w*.5,ys[0]+CH/2+13*s,12*s,RUS);c.globalAlpha=1}
}

/* ================= Scene 2 — Many nations, not one ================= */
function S2(c,w,h,t,st,s){
  const names=[['Haida',.23,.30,-.06],['Mi\'kmaq',.15,.44,.05],['Cree',.27,.58,-.05],['Blackfoot',.18,.70,.06]];
  names.forEach(([nm,fx,fy,rot],k)=>{
    const a=ap(t,1.2+k*1.0,.45);if(a<=0)return;c.globalAlpha=a;
    c.save();c.translate(fx*w,fy*h);c.rotate(rot);ink(c,nm,0,0,27*s,INK);c.restore();
    c.globalAlpha=1});
  const a600=ap(t,5.6,.5);
  if(a600>0){c.globalAlpha=a600;ink(c,'600+ communities',w*.45,h*.80,30*s,INK);c.globalAlpha=1}
  const aex=ap(t,6.6,.5);
  if(aex>0){c.globalAlpha=aex;cap(c,'Four examples out of many.',w*.28,h*.87,11*s,MUT);c.globalAlpha=1}
  const aph=ap(t,6.6,.5);
  if(aph>0){c.globalAlpha=aph;ink(c,'Haida totem pole',w*.75,h*.225,19*s,INK);c.globalAlpha=1}
  const acp=ap(t,7.8,.6);
  if(acp>0){c.globalAlpha=acp;
    cap(c,'Totem poles are made by Indigenous peoples of the',w*.5,h*.898,10.5*s,MUT);
    cap(c,'Pacific Northwest Coast, including the Haida.',w*.5,h*.922,10.5*s,MUT);
    c.globalAlpha=1}
}

/* ================= Scene 3 — A confederacy ================= */
function S3(c,w,h,t,st,s){
  const RINGS=[['Mohawk',.26,.44,-1],['Oneida',.50,.44,-1],['Onondaga',.74,.44,-1],['Cayuga',.26,.58,1],['Seneca',.50,.58,1],['Tuscarora',.74,.58,1]];
  RINGS.forEach(([nm,fx,fy,dir],k)=>{
    const a=ap(t,.7+k*.3,.4);if(a<=0)return;c.globalAlpha=a;
    ring(c,fx*w,fy*h,13*s,s,nm,dir<0,INK);c.globalAlpha=1});
  const chain=[[.26,.44],[.50,.44],[.74,.44],[.74,.58],[.50,.58],[.26,.58],[.26,.44]].map(([a,b])=>[a*w,b*h]);
  const cp=ap(t,3.1,1.4);
  if(cp>0)trace(c,chain,cp,s,RUS,3*s);
  const lb=ap(t,4.6,.5);
  if(lb>0){c.globalAlpha=lb;ink(c,'Haudenosaunee Confederacy',w*.5,h*.24,26*s,INK);c.globalAlpha=1}
  const wl=ap(t,5.0,.5);
  if(wl>0){c.globalAlpha=wl;ink(c,'Wampum belt',w*.5,h*.695,18*s,INK);c.globalAlpha=1}
  const wc=ap(t,5.4,.5);
  if(wc>0){c.globalAlpha=wc;cap(c,'reference picture, not an animation',w*.5,h*.905,10.5*s,MUT);c.globalAlpha=1}
}

/* ================= Scene 4 — Treaties ================= */
function S4(c,w,h,t,st,s){
  const LY=h*.34, x0=w*.10, x1=w*.90;
  const la=ap(t,.4,.5);
  if(la>0){c.globalAlpha=la;
    c.strokeStyle=INK;c.lineWidth=2.6*s;c.lineCap='round';
    c.beginPath();c.moveTo(x0,LY);c.lineTo(x1,LY);c.stroke();
    c.beginPath();c.moveTo(x0,LY-6*s);c.lineTo(x0,LY+6*s);c.moveTo(x1,LY-6*s);c.lineTo(x1,LY+6*s);c.stroke();
    ink(c,'1871',x0,LY-20*s,18*s,INK);ink(c,'1921',x1,LY-20*s,18*s,INK);
    c.globalAlpha=1}
  for(let i=0;i<11;i++){
    const a=ap(t,1.2+i*.44,.35);if(a<=0)continue;c.globalAlpha=a;
    seal(c,lerp(w*.16,w*.84,i/10),LY,9*s,s,RUS,i+1);
    c.globalAlpha=1}
  const t1=ap(t,6.4,.4);
  if(t1>0){c.globalAlpha=t1;ink(c,'Treaty 1',w*.16,LY+26*s,16*s,INK);ink(c,'Treaty 11',w*.84,LY+26*s,16*s,INK);c.globalAlpha=1}
  const cp2=ap(t,6.8,.4);
  if(cp2>0){c.globalAlpha=cp2;cap(c,'Seal marks are symbolic.',w*.5,LY+48*s,11*s,MUT);c.globalAlpha=1}
  const ml=ap(t,.9,.5);
  if(ml>0){c.globalAlpha=ml;ink(c,'Numbered Treaties map',w*.5,h*.515,20*s,INK);c.globalAlpha=1}
}

/* ================= Scene 5 — The Indian Act and residential schools ================= */
function S5(c,w,h,t,st,s){
  const LY=h*.42, xL=w*.14, xR=w*.86;
  const a1=ap(t,.8,.7);
  if(a1>0){c.globalAlpha=a1;ink(c,'1876',xL,h*.31,36*s,INK);ink(c,'Indian Act',xL,h*.37,19*s,INK);c.globalAlpha=1}
  const a2=ap(t,3.4,.7);
  if(a2>0){c.globalAlpha=a2;ink(c,'1996',xR,h*.31,36*s,INK);
    cap(c,'last residential',xR,h*.375,11.5*s,MUT);cap(c,'school closes',xR,h*.398,11.5*s,MUT);
    c.globalAlpha=1}
  const lp=ap(t,5.6,5.8);
  if(lp>0){c.strokeStyle=INK;c.lineWidth=3*s;c.lineCap='round';c.beginPath();c.moveTo(xL,LY);c.lineTo(lerp(xL,xR,lp),LY);c.stroke();
    c.fillStyle=RUS;c.beginPath();c.arc(xL,LY,4.5*s,0,7);c.arc(xR,LY,4.5*s,0,7);c.fill()}
  const a3=ap(t,12.0,.6);
  if(a3>0){c.globalAlpha=a3;cap(c,'residential school system',w*.5,LY+24*s,12*s,INK);c.globalAlpha=1}
  const a4=ap(t,13.6,.7);
  if(a4>0){c.globalAlpha=a4;card(c,w*.5,h*.70,w*.74,h*.12,s,2.2*s,INK);cap(c,'About 150,000 children attended.',w*.5,h*.70,15*s,INK);c.globalAlpha=1}
}

/* ================= Scene 6 — Truth and reconciliation ================= */
function S6(c,w,h,t,st,s){
  const COLS=8, n=Math.round(94*ease(clamp((t-1.2)/5.2,0,1)));
  const ca0=ap(t,.6,.5);
  if(ca0>0){c.globalAlpha=ca0;
    ink(c,String(n),w*.24,h*.38,64*s,INK);
    const ox=w*.50, oy=h*.30, cw=16*s, ch=11*s;
    for(let k=0;k<n;k++){const col=k%COLS,row=Math.floor(k/COLS);
      const x=ox+col*cw+cw/2, y=oy+row*ch+ch/2;
      c.strokeStyle=INK;c.lineWidth=2*s;c.lineCap='round';
      c.beginPath();c.moveTo(x,y-4*s);c.lineTo(x,y+4*s);c.stroke()}
    c.globalAlpha=1}
  const a1=ap(t,7.0,.5);
  if(a1>0){c.globalAlpha=a1;ink(c,'94 Calls to Action',w*.5,h*.56,27*s,INK);c.globalAlpha=1}
  const ca=ap(t,8.4,.5);
  if(ca>0){c.globalAlpha=ca;
    const sy=lerp(.08,1,ease(clamp((t-8.4)/.45,0,1)));
    const cw=w*.46, chh=h*.17, cx=w*.5, cy=h*.76;
    c.save();c.translate(cx,cy);c.scale(1,sy);
    c.fillStyle='rgba(255,248,230,.72)';rr(c,-cw/2,-chh/2,cw,chh,10*s);c.fill();
    c.strokeStyle=INK;c.lineWidth=2.2*s;c.stroke();
    c.strokeStyle=FAD;c.lineWidth=1*s;c.beginPath();c.moveTo(-cw/2,-chh/2+chh*.3);c.lineTo(cw/2,-chh/2+chh*.3);c.stroke();
    cap(c,'SEPTEMBER',0,-chh/2+chh*.13,11*s,RUS);
    ink(c,'30',0,chh*.17,44*s,INK);
    c.restore();c.globalAlpha=1}
  const a2=ap(t,9.8,.5);
  if(a2>0){c.globalAlpha=a2;cap(c,'National Day for Truth and Reconciliation',w*.5,h*.90,12*s,INK);c.globalAlpha=1}
}

const P2={n:'r011-totem',box:[.55,.26,.40,.40]};
const P3={n:'r011-wampum',box:[.14,.72,.72,.16]};
const P4={n:'r011-treaties',box:[.18,.54,.64,.30]};

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r011={topic:'canh',quiz:'canh-1',voice:'af_heart',theme:'parch',audio:'r011',dur:[8.59, 10.99, 6.27, 10.27, 17.45, 13.03],scenes:[
{title:"Three peoples",say:"In Canada, the Constitution names three Indigenous peoples: First Nations, Inuit and Métis. This video is about First Nations.",hold:1400,draw:S1},
{title:"Many nations, not one",say:"There are more than 600 First Nations communities in Canada. They include, for example, the Haida, the Mi'kmaq, the Cree and the Blackfoot, each with its own culture and language.",hold:1400,draw:S2,pic:P2},
{title:"A confederacy",say:"The Haudenosaunee Confederacy joined six nations under a shared constitution, the Great Law of Peace.",hold:1400,draw:S3,pic:P3},
{title:"Treaties",say:"Between 1871 and 1921, the Crown signed eleven numbered treaties with First Nations across much of what is now Canada.",hold:1400,draw:S4,pic:P4},
{title:"The Indian Act and residential schools",say:"In 1876 the government passed the Indian Act, which still exists today in amended form. For well over a century, residential schools took First Nations, Inuit and Métis children from their families. The last one closed in 1996.",hold:1400,draw:S5},
{title:"Truth and reconciliation",say:"In 2015, the Truth and Reconciliation Commission issued 94 Calls to Action. Since 2021, September 30 has been a national day to remember the children and the survivors.",hold:1400,draw:S6}
]};
})();
