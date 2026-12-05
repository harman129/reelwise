/* ===== WHY BASEBALLS CURVE: the Magnus effect on a spinning ball (nature) ===== */
(()=>{
const INK='#26341f', MUT='#5d6b4a', RED='#c03a2b', BLUE='#2456a5', GREY='#8f9486', GREEN='#3f6d2f', PAPER='#f4f6e9';
const IMG={};
function imgFor(n){if(!IMG[n]){const im=new Image();im.src='img/'+n+'.jpg';IMG[n]=im}return IMG[n]}
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Caveat,cursive,sans-serif`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function drawPhoto(c,n,x,y,bw,s){const p=PICS[n],H=bw/p.ar,im=imgFor(n);
  c.fillStyle='rgba(255,255,255,.55)';c.fillRect(x-4*s,y-4*s,bw+8*s,H+8*s);
  c.strokeStyle=INK;c.lineWidth=2*s;c.strokeRect(x-4*s,y-4*s,bw+8*s,H+8*s);
  if(im.complete&&im.naturalWidth)c.drawImage(im,x,y,bw,H);else{c.fillStyle='rgba(63,109,46,.10)';c.fillRect(x,y,bw,H)}
  return H}
function credit(c,n,x,y,s,align){const p=PICS[n].credit.split(' · ');
  label(c,p[0],x,y,8*s,MUT,align);label(c,p.slice(1).join(' · '),x,y+12*s,7.5*s,MUT,align)}
function cap(c,txt,w,h,s){hl(c,txt,w*.5,h*.925,13*s,MUT)}

/* a baseball: white ball, two red curved seams, rotated by ang */
function ball(c,x,y,r,ang){
  c.fillStyle='#fff';c.beginPath();c.arc(x,y,r,0,7);c.fill();
  c.strokeStyle=INK;c.lineWidth=Math.max(1.5,r*.05);c.stroke();
  c.save();c.translate(x,y);c.rotate(ang);
  c.strokeStyle=RED;c.lineWidth=Math.max(1.5,r*.12);c.lineCap='round';
  c.beginPath();c.arc(-r*.5,0,r*.82,-1.0,1.0);c.stroke();
  c.beginPath();c.arc(r*.5,0,r*.82,Math.PI-1.0,Math.PI+1.0);c.stroke();
  c.restore()}

/* curved arrow around a ball; dir=+1 clockwise (topspin), dir=-1 counter-clockwise (backspin) */
function spinArrow(c,cx,cy,r,dir,s,col){
  const a0=dir>0?-0.9:0.9, a1=dir>0?0.9:-0.9;
  c.strokeStyle=col;c.lineWidth=2.4*s;c.lineCap='round';
  c.beginPath();c.arc(cx,cy,r,a0,a1,dir<0);c.stroke();
  const hx=cx+Math.cos(a1)*r, hy=cy+Math.sin(a1)*r;
  const dx=dir>0?-Math.sin(a1):Math.sin(a1), dy=dir>0?Math.cos(a1):-Math.cos(a1);
  const L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L, hl2=9*s;
  c.fillStyle=col;c.beginPath();c.moveTo(hx+ux*hl2,hy+uy*hl2);c.lineTo(hx-uy*5*s,hy+ux*5*s);c.lineTo(hx+uy*5*s,hy-ux*5*s);c.closePath();c.fill()}

/* trace a polyline up to progress p */
function trace(c,pts,p,col,lw,dash,s){const L=plen(pts),d=L*clamp(p,0,1);
  c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';
  if(dash)c.setLineDash([7*s,5*s]);
  c.beginPath();c.moveTo(pts[0][0],pts[0][1]);let acc=0;
  for(let i=1;i<pts.length;i++){const seg=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
    if(acc+seg<=d){c.lineTo(pts[i][0],pts[i][1]);acc+=seg}
    else{const f=seg?(d-acc)/seg:0;c.lineTo(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f));break}}
  c.stroke();c.setLineDash([])}
function quad(x0,y0,x1,y1,cx,cy){const p=[];for(let k=0;k<=40;k++){const u=k/40;
  p.push([(1-u)*(1-u)*x0+2*(1-u)*u*cx+u*u*x1,(1-u)*(1-u)*y0+2*(1-u)*u*cy+u*u*y1])}return p}

/* ================= Scene 1 — the puzzle ================= */
function S1(c,w,h,t,st,s){
  const gy=h*.64, hx=w*.16, hy=h*.50;
  /* ground */
  c.strokeStyle=INK;c.lineWidth=2*s;c.beginPath();c.moveTo(w*.06,gy);c.lineTo(w*.94,gy);c.stroke();
  /* mound (side view) */
  c.fillStyle='rgba(63,109,46,.16)';c.beginPath();
  c.moveTo(w*.06,gy);c.lineTo(w*.25,gy);c.lineTo(w*.20,h*.50);c.lineTo(w*.10,h*.50);c.closePath();c.fill();
  c.strokeStyle=INK;c.lineWidth=1.6*s;c.stroke();
  /* home plate */
  c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=1.6*s;
  c.beginPath();c.moveTo(w*.85,gy);c.lineTo(w*.90,gy);c.lineTo(w*.90,gy-5*s);c.lineTo(w*.875,gy-10*s);c.lineTo(w*.85,gy-5*s);c.closePath();c.fill();c.stroke();
  hl(c,'pitcher',hx+2*s,hy-30*s,15*s,INK);
  hl(c,'home plate',w*.875,gy+22*s,13*s,MUT);
  /* straight reference path */
  c.strokeStyle=GREY;c.lineWidth=2*s;c.setLineDash([7*s,5*s]);
  c.beginPath();c.moveTo(hx,hy);c.lineTo(w*.86,hy);c.stroke();c.setLineDash([]);
  /* curved path (schematic bend) */
  const pts=quad(hx,hy,w*.86,h*.62,w*.51,h*.66);
  trace(c,pts,1,INK,2.6*s,true,s);
  /* labels */
  hl(c,'no spin (straight)',w*.52,hy-18*s,12*s,GREY);
  hl(c,'curveball',w*.56,h*.64,14*s,INK);
  /* ball travels the curve */
  const q=along(pts,((t*.45)%1)*plen(pts));
  ball(c,q[0],q[1],8*s,t*9);
  /* hand dot */
  c.fillStyle=INK;c.beginPath();c.arc(hx,hy,4*s,0,7);c.fill();
  cap(c,'schematic, not to scale',w,h,s);
}

/* ================= Scene 2 — spin is the key ================= */
function S2(c,w,h,t,st,s){
  const cx=w*.30, cy=h*.34, r=w*.17, PH=2.6;
  const ph=Math.floor(t/PH)%2, dir=ph?1:-1, tp=t%PH;
  ball(c,cx,cy,r,tp*2.4*dir);
  spinArrow(c,cx,cy,r*1.28,dir,s,MUT);
  hl(c,'spin',cx+r*1.62,cy,15*s,MUT,'left');
  /* toggling badge */
  const lb=ph?'topspin':'backspin';
  const ba=ease(clamp((tp-.2)/.3,0,1))*(1-ease(clamp((tp-PH+.3)/.3,0,1)));
  if(ba>0){c.globalAlpha=ba;
    const txt=lb, fs=19*s;c.font=`700 ${fs}px Caveat,cursive,sans-serif`;
    const bw=c.measureText(txt).width+30*s;
    c.fillStyle='rgba(255,255,255,.6)';rr(c,cx-bw/2,cy+r*1.9-17*s,bw,34*s,10*s);c.fill();
    c.strokeStyle=INK;c.lineWidth=2*s;c.stroke();
    hl(c,txt,cx,cy+r*1.9,fs,INK);
    c.globalAlpha=1}
  hl(c,'the ball keeps turning',cx,h*.74,14*s,MUT);
  /* grip photo */
  const bw=w*.32, px=w*.62, py=h*.22;
  const ph2=drawPhoto(c,'r005-grip',px,py,bw,s);
  const a=clamp((t-1.0)/.5,0,1);
  if(a>0){c.globalAlpha=a;
    hl(c,'A curveball grip (photo)',px+bw/2,py+ph2+13*s,13*s,INK);
    credit(c,'r005-grip',px+bw/2,py+ph2+27*s,s);
    c.globalAlpha=1}
}

/* ================= Scene 3 — the Magnus effect (labelled picture) ================= */
function S3(c,w,h,t,st,s){
  const bw=w*.70, ar=PICS['r005-magnus'].ar, H=bw/ar;
  const zoom=1+.06*ease(clamp((t-.4)/7,0,1));
  const dw=bw*zoom, dh=H*zoom, px=(w-dw)/2, py=h*.09;
  const im=imgFor('r005-magnus');
  c.fillStyle='rgba(255,255,255,.55)';c.fillRect(px-4*s,py-4*s,dw+8*s,dh+8*s);
  c.strokeStyle=INK;c.lineWidth=2*s;c.strokeRect(px-4*s,py-4*s,dw+8*s,dh+8*s);
  if(im.complete&&im.naturalWidth)c.drawImage(im,px,py,dw,dh);
  else{c.fillStyle='rgba(63,109,46,.10)';c.fillRect(px,py,dw,dh)}
  hl(c,'The Magnus effect',w*.5,py-16*s,20*s,INK);
  const bot=py+dh;
  hl(c,'Real airflow around a spinning ball — diagram, not animated',w*.5,bot+34*s,15*s,INK);
  hl(c,'named after Heinrich Magnus (1850s)',w*.5,bot+54*s,13*s,MUT);
  credit(c,'r005-magnus',w*.5,bot+74*s,s);
}

/* ================= Scene 4 — which way does it push? ================= */
function S4(c,w,h,t,st,s){
  const top=true, xs=[w*.24,w*.46,w*.68];
  /* topspin row */
  const cyT=h*.30;
  hl(c,'topspin',w*.10,cyT-26*s,19*s,BLUE,'left');
  xs.forEach((x,k)=>{const a=clamp((t-.4-k*.35)/.45,0,1);if(a<=0)return;
    c.globalAlpha=a;ball(c,x,cyT,12*s,t*3);spinArrow(c,x,cyT,17*s,1,s,BLUE);c.globalAlpha=1});
  hl(c,'spin',xs[0],cyT+38*s,12*s,MUT);
  const pa=clamp((t-1.6)/.5,0,1);
  if(pa>0){c.globalAlpha=pa;
    arrow(c,xs[1],cyT+22*s,xs[1],cyT+64*s,BLUE,3*s);
    hl(c,'push',xs[1],cyT+82*s,14*s,BLUE);
    c.globalAlpha=1}
  /* backspin row */
  const cyB=h*.66;
  hl(c,'backspin',w*.10,cyB-26*s,19*s,RED,'left');
  xs.forEach((x,k)=>{const a=clamp((t-1.0-k*.35)/.45,0,1);if(a<=0)return;
    c.globalAlpha=a;ball(c,x,cyB,12*s,-t*3);spinArrow(c,x,cyB,17*s,-1,s,RED);c.globalAlpha=1});
  hl(c,'spin',xs[0],cyB-40*s,12*s,MUT);
  const pb=clamp((t-2.2)/.5,0,1);
  if(pb>0){c.globalAlpha=pb;
    arrow(c,xs[1],cyB-22*s,xs[1],cyB-64*s,RED,3*s);
    hl(c,'push',xs[1],cyB-82*s,14*s,RED);
    c.globalAlpha=1}
  cap(c,'schematic, not to scale',w,h,s);
}

/* ================= Scene 5 — curveball vs fastball ================= */
function S5(c,w,h,t,st,s){
  const x0=w*.16, y0=h*.26, x1=w*.80, gy=h*.66;
  /* ground + plate */
  c.strokeStyle=INK;c.lineWidth=2*s;c.beginPath();c.moveTo(w*.06,gy);c.lineTo(w*.94,gy);c.stroke();
  c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=1.6*s;
  c.beginPath();c.moveTo(x1-5*s,gy);c.lineTo(x1+6*s,gy);c.lineTo(x1+6*s,gy-5*s);c.lineTo(x1,gy-10*s);c.lineTo(x1-5*s,gy-5*s);c.closePath();c.fill();c.stroke();
  c.fillStyle=INK;c.beginPath();c.arc(x0,y0,4*s,0,7);c.fill();
  hl(c,'release',x0,y0-18*s,12*s,INK);
  /* three paths: grey gravity, blue topspin (drops more), red backspin (drops less) */
  const g=quad(x0,y0,x1,h*.46,(x0+x1)/2,h*.52);
  const b=quad(x0,y0,x1,h*.60,(x0+x1)/2,h*.64);
  const r=quad(x0,y0,x1,h*.40,(x0+x1)/2,h*.46);
  trace(c,g,clamp((t-.3)/.9,0,1),GREY,2.4*s,true,s);
  trace(c,b,clamp((t-1.3)/.9,0,1),BLUE,2.6*s,true,s);
  trace(c,r,clamp((t-2.3)/.9,0,1),RED,2.6*s,true,s);
  /* inline end labels */
  const la=clamp((t-3.2)/.5,0,1);
  if(la>0){c.globalAlpha=la;
    hl(c,'fastball · backspin',x1-2*s,h*.36,12*s,RED,'right');
    hl(c,'gravity only',x1-2*s,h*.44,11*s,GREY,'right');
    hl(c,'curveball · topspin',x1-2*s,h*.585,12*s,BLUE,'right');
    c.globalAlpha=1}
  cap(c,'schematic, not to scale',w,h,s);
  /* closing still: a real pitcher */
  const pa=clamp((t-7.5)/.7,0,1);
  if(pa>0){c.globalAlpha=pa;
    const bw=w*.30, px=(w-bw)/2, py=h*.64;
    const ph2=drawPhoto(c,'r005-pitcher',px,py,bw,s);
    hl(c,'A real pitcher mid-windup (photo)',px+bw/2,py+ph2+13*s,12*s,INK);
    credit(c,'r005-pitcher',px+bw/2,py+ph2+27*s,s);
    c.globalAlpha=1}
}

/* ================= Scene 6 — take-away ================= */
function S6(c,w,h,t,st,s){
  const cx=w*.5, cy=h*.34, r=w*.18;
  ball(c,cx,cy,r,t*2.4);
  spinArrow(c,cx,cy,r*1.3,1,s,MUT);
  hl(c,'spin',cx-r*1.62,cy,15*s,MUT,'right');
  /* push arrow (sideways force) */
  const pa=clamp((t-.6)/.5,0,1);
  if(pa>0){c.globalAlpha=pa;
    arrow(c,cx,cy+r*1.5,cx,cy+r*2.1,GREEN,3*s);
    hl(c,'push',cx,cy+r*2.3,15*s,GREEN);
    c.globalAlpha=1}
  /* scene-4 reminder: two small arrows */
  const ra=clamp((t-1.4)/.5,0,1);
  if(ra>0){c.globalAlpha=ra;
    arrow(c,w*.28,h*.62,w*.28,h*.62+34*s,BLUE,2.6*s);
    hl(c,'topspin',w*.28,h*.62+48*s,13*s,BLUE);
    arrow(c,w*.72,h*.62-34*s,w*.72,h*.62,RED,2.6*s);
    hl(c,'backspin',w*.72,h*.62-48*s,13*s,RED);
    c.globalAlpha=1}
  /* summary */
  const sa=clamp((t-2.2)/.5,0,1);
  if(sa>0){c.globalAlpha=sa;hl(c,'spin → push → curve',w*.5,h*.78,28*s,INK);c.globalAlpha=1}
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r005={topic:'sport',quiz:'sport-1',voice:'af_bella',theme:'nature',audio:'r005',dur:[5.86, 7.35, 11.88, 7.23, 13.3, 6.99],scenes:[
{title:"The puzzle",say:"A pitcher throws a baseball, and instead of flying straight, it bends. What is pushing it sideways?",hold:1200,draw:S1},
{title:"Spin is the key",say:"The answer is spin. A pitcher puts spin on the ball as it leaves the fingers, and the ball keeps turning all the way to the plate.",hold:1300,draw:S2},
{title:"The Magnus effect",say:"A spinning ball in moving air gets pushed to one side. This is called the Magnus effect, after the German physicist Heinrich Magnus, who studied it in the 1850s.",hold:1400,draw:S3},
{title:"Which way does it push?",say:"The ball is pushed in the direction its front surface is turning. Topspin pushes the ball down. Backspin pushes it up.",hold:1300,draw:S4},
{title:"Curveball vs fastball",say:"A curveball has topspin-type spin, so it drops more than gravity alone would make it. A fastball has backspin, so it drops less. It never actually rises, but batters expect more drop than they get.",hold:1400,draw:S5},
{title:"Take-away",say:"So a baseball curves because spin makes the air push it sideways. Spin direction decides which way it breaks.",hold:1400,draw:S6}
]};
})();
