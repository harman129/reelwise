/* ===== FOUR-STROKE CYCLE (eng · blue blueprint theme: white line work, accent = brighter/filled "working" part) ===== */
(()=>{
/* One crank angle (0..720°) drives everything: piston height comes from slider-crank geometry,
   valves and gas follow the angle. TDC = 0°. Drawn in a 400x700 space, scaled by s. */
const W='#ffffff', W2='rgba(255,255,255,.78)', W3='rgba(255,255,255,.45)', W4='rgba(255,255,255,.16)', DK='#0b2a66';
const MONO='"Space Mono",monospace';
const R=36, L=112, CX=200, CY=560, HEAD=352, XL=140, XR=260, VI=165, VE=235, PH=40, PIN=30;
const D2R=Math.PI/180;
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
function mono(c,txt,x,y,size,col,align){c.font=`700 ${size}px ${MONO}`;c.fillStyle=col||W;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function line(c,x0,y0,x1,y1,col,lw,dash){c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.restore()}
function poly(c,pts,col,lw){c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore()}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha=a;fn();c.restore()}
function frame(c,w,s,fn){c.save();c.translate((w-400*s)/2,0);c.scale(s,s);fn();c.restore()}
const dur=i=>MOTIONS.r021.dur[i];
const mod720=a=>((a%720)+720)%720;
/* slider-crank: height of the piston pin above the crank centre */
function pinY(th){const r=th*D2R;return CY-(R*Math.cos(r)+Math.sqrt(L*L-R*R*Math.sin(r)*Math.sin(r)))}
function crankPin(th){const r=th*D2R;return[CX+R*Math.sin(r),CY-R*Math.cos(r)]}
/* valve lift 0..1 (simplified windows, 20° ramps; no real valve-timing claimed) */
function win(a,a0,a1){a=mod720(a);const r=20;return clamp(Math.min((a-a0)/r,(a1-a)/r),0,1)}
const lifts=th=>({i:win(th,0,180),e:win(th,540,720)});
function rnd(i,k){const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)}
const N=36;

function valve(c,x,lift,a){
  const y=HEAD+lift*11;
  fade(c,a,()=>{line(c,x,282,x,y,W,3);line(c,x-6,282,x+6,282,W,3);
    line(c,x-14,y,x+14,y,W,5);
    for(let k=0;k<4;k++)line(c,x-6,292+k*7-lift*0,x+6,296+k*7,W3,1.5)})}
function head(c,a){fade(c,a,()=>{
  /* head block with two ports, plug */
  poly(c,[[XL,HEAD],[VI-14,HEAD]],W,3);poly(c,[[VI+14,HEAD],[VE-14,HEAD]],W,3);poly(c,[[VE+14,HEAD],[XR,HEAD]],W,3);
  poly(c,[[XL,HEAD],[XL,HEAD-26],[VI-14,HEAD-26],[VI-14,HEAD]],W2,2);
  poly(c,[[XR,HEAD],[XR,HEAD-26],[VE+14,HEAD-26],[VE+14,HEAD]],W2,2);
  /* intake duct (left) and exhaust duct (right) */
  poly(c,[[30,296],[VI+14,296],[VI+14,HEAD]],W2,2);poly(c,[[30,330],[VI-14,330],[VI-14,HEAD-26]],W2,2);
  poly(c,[[370,296],[VE-14,296],[VE-14,HEAD]],W2,2);poly(c,[[370,330],[VE+14,330],[VE+14,HEAD-26]],W2,2);
  mono(c,'IN',50,284,11,W3,'center');mono(c,'EX',350,284,11,W3,'center');
  /* spark plug */
  rr(c,193,314,14,24,3);c.strokeStyle=W;c.lineWidth=2;c.stroke();line(c,200,306,200,314,W,3);line(c,200,338,200,HEAD+8,W,2.5);
})}
function cyl(c,a){fade(c,a,()=>{line(c,XL,HEAD,XL,506,W,3);line(c,XR,HEAD,XR,506,W,3);line(c,XL-8,HEAD+6,XL-8,506,W3,1.5);line(c,XR+8,HEAD+6,XR+8,506,W3,1.5)})}
function crank(c,th,a){fade(c,a,()=>{
  const [px,py]=crankPin(th),cx2=CX-(px-CX),cy2=CY-(py-CY);
  c.save();c.setLineDash([4,5]);c.strokeStyle=W3;c.lineWidth=1.5;c.beginPath();c.arc(CX,CY,R,0,7);c.stroke();c.restore();
  line(c,cx2,cy2,px,py,W,9);
  c.fillStyle=W4;c.strokeStyle=W;c.lineWidth=2.5;c.beginPath();c.arc(cx2,cy2,13,0,7);c.fill();c.stroke();
  c.fillStyle=DK;c.strokeStyle=W;c.beginPath();c.arc(CX,CY,9,0,7);c.fill();c.stroke();
  c.beginPath();c.arc(px,py,6,0,7);c.fill();c.stroke()})}
function rod(c,th,a){fade(c,a,()=>{
  const y=pinY(th),[px,py]=crankPin(th);
  line(c,CX,y,px,py,W,7);c.fillStyle=DK;c.strokeStyle=W;c.lineWidth=2;c.beginPath();c.arc(CX,y,5,0,7);c.fill();c.stroke()})}
function piston(c,th,a){fade(c,a,()=>{
  const top=pinY(th)-PIN;
  rr(c,XL+5,top,XR-XL-10,PH,4);c.fillStyle='rgba(255,255,255,.22)';c.fill();c.strokeStyle=W;c.lineWidth=2.5;c.stroke();
  line(c,XL+5,top+9,XR-5,top+9,W2,1.5);line(c,XL+5,top+15,XR-5,top+15,W2,1.5)})}
/* gas in the chamber: dots live between head and piston, so density follows the volume */
function gas(c,th,mode,a){
  const top=pinY(th)-PIN,vmax=pinY(180)-PIN-HEAD,vol=Math.max(top-HEAD,1),f=vol/vmax;
  let n=0,al=.85,burn=0;
  if(mode==='intake')n=Math.ceil(N*clamp(th/180,0,1));
  else if(mode==='comp')n=N;
  else if(mode==='power'){n=N;burn=clamp((th-360)/16,0,1)*(1-.65*clamp((th-380)/160,0,1))}
  else if(mode==='exh'){n=Math.ceil(N*clamp(f,0,1));al=.5;if(th>=720)n=0}
  fade(c,a,()=>{
    c.save();c.beginPath();c.rect(XL+3,HEAD+2,XR-XL-6,Math.max(top-HEAD-3,1));c.clip();
    if(burn>0){const rad=clamp((th-360)/22,0,1)*150;const g=c.createRadialGradient(CX,HEAD+4,2,CX,HEAD+4,Math.max(rad,3));g.addColorStop(0,`rgba(255,255,255,${.95*burn})`);g.addColorStop(1,`rgba(255,255,255,${.4*burn})`);c.fillStyle=g;c.fillRect(XL,HEAD,XR-XL,top-HEAD)}
    for(let i=0;i<n;i++){const x=XL+12+rnd(i,1)*(XR-XL-24),y=HEAD+8+rnd(i,2)*Math.max(top-HEAD-16,0);
      c.fillStyle=burn>.3?DK:`rgba(255,255,255,${al})`;c.beginPath();c.arc(x,y,burn>.3?2.6:2.4,0,7);c.fill()}
    c.restore()})}
/* dots running along a duct: intake in, exhaust out */
function stream(c,pts,th,lift,dir,a){if(lift<.05)return;
  let tot=0;for(let i=1;i<pts.length;i++)tot+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  fade(c,a*lift,()=>{for(let k=0;k<9;k++){let d=((k/9+dir*th*.012)%1+1)%1*tot,i=1;while(i<pts.length-1&&d>Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])){d-=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);i++}
    const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])||1,f=d/l;c.fillStyle=W;c.beginPath();c.arc(pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f,3,0,7);c.fill()}})}
const INP=[[34,313],[VI,313],[VI,HEAD+6]], EXP=[[VE,HEAD+6],[VE,313],[366,313]];

/* whole engine; opt={mode,a:{...alphas}} */
function engine(c,th,mode,al){
  al=al||{};const A=k=>al[k]==null?1:al[k];const lf=lifts(th);
  cyl(c,A('cyl'));head(c,A('head'));
  if(mode)gas(c,th,mode,A('gas'));
  valve(c,VI,lf.i,A('head'));valve(c,VE,lf.e,A('head'));
  if(mode==='intake'||mode==='exh'||mode==='start'){stream(c,INP,th,lf.i,-1,A('gas'));stream(c,EXP,th,lf.e,1,A('gas'))}
  piston(c,th,A('pis'));rod(c,th,A('rod'));crank(c,th,A('crk'));
}
function hud(c,tag,th,tagCol){
  mono(c,tag,CX,206,24,tagCol||W);
  mono(c,Math.round(mod720(th))+'°',CX,242,30,W);
  mono(c,'crank angle',CX,266,11,W3);
}
function note(c,txt,y){mono(c,txt,CX,y,11,W3)}
function sch(c){mono(c,'schematic, simplified',CX,622,11,W3)}
/* crank angle for scene i: a0→a1 across the narration, with a short lead-in and hold */
function sweep(t,d,a0,a1){return a0+(a1-a0)*clamp((t-.5)/Math.max(d-1.5,1),0,1)}

/* ===== Scene 1 — four steps (assembly, then the crank turns) ===== */
function S1(c,w,h,t,st,s){frame(c,w,s,()=>{
  const th=Math.max(0,t-3.4)*55;
  fade(c,ap(t,.1,.7),()=>mono(c,'FOUR STROKES,',CX,206,26,W));
  fade(c,ap(t,.4,.7),()=>mono(c,'ONE PUSH',CX,240,26,W));
  fade(c,ap(t,1,.6),()=>line(c,70,262,330,262,W3,2,[3,5]));
  engine(c,th,'start',{cyl:ap(t,.9,.6),head:ap(t,1.4,.6),gas:0,pis:ap(t,1.9,.5),rod:ap(t,2.3,.5),crk:ap(t,2.6,.5)});
  fade(c,ap(t,3,.6),()=>sch(c));
})}

/* ===== Scene 2 — intake ===== */
function S2(c,w,h,t,st,s){frame(c,w,s,()=>{
  const th=sweep(t,dur(1),0,180);
  hud(c,'INTAKE ↓',th);engine(c,th,'intake');sch(c);
  fade(c,ap(t,.3,.5),()=>mono(c,'intake valve open',70,352,11,W2,'center'));
})}

/* ===== Scene 3 — compression ===== */
function S3(c,w,h,t,st,s){frame(c,w,s,()=>{
  const th=sweep(t,dur(2),180,360);
  hud(c,'COMPRESSION ↑',th);engine(c,th,'comp');sch(c);
  fade(c,ap(t,.3,.5),()=>mono(c,'both valves closed',CX,600,11,W2));
})}

/* ===== Scene 4 — power ===== */
function S4(c,w,h,t,st,s){frame(c,w,s,()=>{
  const th=sweep(t,dur(3),335,540);
  hud(c,'POWER ↓',th);engine(c,th,'power');
  /* spark at the plug right at the end of compression */
  const sp=th>=352&&th<372;
  if(sp){for(let k=0;k<5;k++){const a=k*1.25+th;line(c,200,HEAD+10,200+Math.cos(a)*16,HEAD+12+Math.abs(Math.sin(a))*14,W,2.5)}}
  fade(c,clamp((th-352)/10,0,1)*clamp((380-th)/10,0,1),()=>mono(c,'SPARK',CX+54,HEAD-34,12,W));
  /* push arrow on the crank */
  const pa=clamp((th-368)/12,0,1)*clamp((545-th)/10,0,1);
  fade(c,pa,()=>{const a0=(th-90)*D2R+.55,a1=a0+.95,rr_=56;c.strokeStyle=W;c.lineWidth=4;c.lineCap='round';c.beginPath();c.arc(CX,CY,rr_,a0,a1);c.stroke();
    const ex=CX+Math.cos(a1)*rr_,ey=CY+Math.sin(a1)*rr_,tx=-Math.sin(a1),ty=Math.cos(a1),nx=Math.cos(a1),ny=Math.sin(a1);
    c.fillStyle=W;c.beginPath();c.moveTo(ex+tx*13,ey+ty*13);c.lineTo(ex+nx*8,ey+ny*8);c.lineTo(ex-nx*8,ey-ny*8);c.closePath();c.fill()});
  fade(c,ap(t,.4,.5),()=>{note(c,'Schematic, simplified: real engines fire',628);note(c,'the spark slightly before the top.',641)});
})}

/* ===== Scene 5 — exhaust, then the loop restarts ===== */
function S5(c,w,h,t,st,s){frame(c,w,s,()=>{
  const th=sweep(t,dur(4),540,735),m=mod720(th);
  const tag=m>=540?'EXHAUST ↑':'INTAKE ↓';
  hud(c,tag,th);engine(c,th,th<720?'exh':'intake');sch(c);
  fade(c,ap(t,.3,.5)*(th<720?1:0),()=>mono(c,'exhaust valve open',330,352,11,W2,'center'));
  fade(c,clamp((th-722)/8,0,1),()=>mono(c,'cycle restarts',CX,642,12,W));
})}

/* ===== Scene 6 — count the turns ===== */
function S6(c,w,h,t,st,s){frame(c,w,s,()=>{
  const d=dur(5),X0=24,BW=88,Y0=236,BH=38;
  const ph=720*clamp((t-.6)/Math.max(d*.62,1),0,1);
  const names=['INTAKE','COMPRESSION','POWER','EXHAUST'];
  mono(c,'one cycle = 720°',CX,206,20,W);
  names.forEach((n,i)=>{const x=X0+i*BW,pw=i===2;rr(c,x+1,Y0,BW-2,BH,5);
    if(pw){c.fillStyle=W;c.fill()}else{c.fillStyle=W4;c.fill();c.strokeStyle=W2;c.lineWidth=2;c.stroke()}
    mono(c,n,x+BW/2,Y0+BH/2+1,i===1?10.5:11,pw?DK:W2)});
  [0,180,360,540,720].forEach((a,i)=>{const x=X0+a/720*352;line(c,x,Y0+BH,x,Y0+BH+6,W3,1.5);mono(c,a+'°',clamp(x,X0+14,X0+338),Y0+BH+18,11,W3)});
  const mx=X0+ph/720*352;
  /* piston height from the same slider-crank formula, plotted against crank angle */
  const PY0=330,PY1=420,hmin=pinY(0),hmax=pinY(180);
  const py=a=>PY0+(pinY(a)-hmin)/(hmax-hmin)*(PY1-PY0);
  line(c,X0,PY1+10,X0+352,PY1+10,W3,1);mono(c,'piston height',X0,PY0-14,11,W3,'left');
  c.save();c.beginPath();for(let a=0;a<=720;a+=4){const x=X0+a/720*352;a?c.lineTo(x,py(a)):c.moveTo(x,py(a))}c.strokeStyle=W3;c.lineWidth=2;c.stroke();
  c.beginPath();for(let a=0;a<=ph;a+=4){const x=X0+a/720*352;a?c.lineTo(x,py(a)):c.moveTo(x,py(a))}c.strokeStyle=W;c.lineWidth=3.5;c.stroke();c.restore();
  line(c,mx,Y0-8,mx,PY1+10,W,2,[4,4]);
  c.fillStyle=W;c.beginPath();c.moveTo(mx,Y0-2);c.lineTo(mx-6,Y0-12);c.lineTo(mx+6,Y0-12);c.closePath();c.fill();
  c.beginPath();c.arc(mx,py(ph),5,0,7);c.fill();
  mono(c,'down',X0+44,PY1+28,11,W3);mono(c,'up',X0+132,PY1+28,11,W3);mono(c,'down',X0+220,PY1+28,11,W3);mono(c,'up',X0+308,PY1+28,11,W3);
  /* crank icon + turn counter */
  const ccx=90,ccy=530,cr=34,ar=ph*D2R;
  c.save();c.strokeStyle=W2;c.lineWidth=2.5;c.beginPath();c.arc(ccx,ccy,cr,0,7);c.stroke();c.restore();
  line(c,ccx,ccy,ccx+cr*Math.sin(ar),ccy-cr*Math.cos(ar),W,6);c.fillStyle=W;c.beginPath();c.arc(ccx,ccy,6,0,7);c.fill();
  mono(c,'turn '+(ph<360?1:2),200,518,30,W,'left');
  mono(c,'of 2',200,546,13,W3,'left');
  fade(c,ap(t,d*.62,.6),()=>mono(c,'1 power stroke per 2 turns',CX,590,13,W));
  fade(c,ap(t,d*.75,.6),()=>mono(c,'Each valve opens once per cycle.',CX,618,12,W2));
})}

/* ===== Scene 7 — a real engine (photo) ===== */
const P7={n:'r021-engine',box:[.08,.33,.84,.38],kb:false};
function S7(c,w,h,t,st,s){frame(c,w,s,()=>{
  fade(c,ap(t,.2,.6),()=>mono(c,'REAL ENGINE',CX,206,22,W));
  fade(c,ap(t,.5,.6),()=>{mono(c,'Real engine, photo.',CX,526,13,W);mono(c,'Not an animation.',CX,546,13,W)});
  fade(c,ap(t,1.2,.6),()=>mono(c,'cylinders at different points',CX,590,12,W2));
  fade(c,ap(t,1.4,.6),()=>mono(c,'of the cycle',CX,608,12,W2));
})}

MOTIONS.r021={topic:'eng',quiz:'eng-2',voice:'bm_george',theme:'blue',audio:'r021',dur:[11.33, 8.57, 7.54, 10.13, 8.76, 7.9, 6.77],scenes:[
{title:"Engine, four steps",say:"Most petrol car engines work in a repeating four-step cycle. In each cylinder, a piston slides up and down, and a spinning crankshaft turns that motion into rotation.",hold:1400,draw:S1},
{title:"Stroke 1: intake",say:"Stroke one, intake. The intake valve is open and the piston moves down, drawing air in, along with fuel, into the cylinder.",hold:1400,draw:S2},
{title:"Stroke 2: compression",say:"Stroke two, compression. Both valves are closed and the piston moves up, squeezing the mixture into a much smaller space.",hold:1400,draw:S3},
{title:"Stroke 3: power",say:"Stroke three, power. Near the top, the spark plug fires and the burning mixture pushes the piston down. This is the only stroke that pushes the crankshaft.",hold:1400,draw:S4},
{title:"Stroke 4: exhaust",say:"Stroke four, exhaust. The exhaust valve opens and the piston moves up, pushing the burnt gas out. Then the cycle starts again.",hold:1400,draw:S5},
{title:"Count the turns",say:"Over the four strokes, the piston goes down, up, down and up. That is two full turns of the crankshaft for one power stroke.",hold:1400,draw:S6},
{title:"A real engine",say:"A real engine has several cylinders, each at a different point in this cycle, so power strokes keep coming.",hold:1400,draw:S7,pic:P7}
]};
})();
