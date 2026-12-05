/* ===== TRILATERATION (gps · chart theme: white-on-blue nautical chart, compass corners, red wax seal) ===== */
(()=>{
/* 400x700 design space. Circle radii and crossing points are computed from the positions, never eyeballed. */
const INK='#eef5ff',MUT='#b8cdf2',HI='#ffd24a',WAX='#c0392b';
/* tall phones: the header sits lower, so shift the drawing down into the spare height */
const lift=(c,s)=>clamp((c.canvas.height/s-700)*.4,0,60);
function frame(c,w,s,fn){c.save();c.translate((w-400*s)/2,0);c.scale(s,s);c.translate(0,lift(c,s));fn();c.restore()}
const dur=i=>MOTIONS.r025.dur[i];
function ap(t,t0,d){const u=clamp((t-t0)/d,0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=a;fn();c.restore()}
function tx(c,str,x,y,size,col,wt,align){c.font=`${wt||500} ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(str,x,y)}
function line(c,x0,y0,x1,y1,col,lw,dash){c.save();c.strokeStyle=col||INK;c.lineWidth=lw||1.5;c.setLineDash(dash||[]);c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.restore()}
function ring(c,x,y,r,p,col,lw){if(p<=0)return;c.strokeStyle=col||INK;c.lineWidth=lw||2;c.beginPath();c.arc(x,y,r,-Math.PI/2,-Math.PI/2+p*Math.PI*2);c.stroke()}
function dot(c,x,y,r,col){c.fillStyle=col||INK;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function sat(c,x,y,k,name){c.save();c.translate(x,y);c.scale(k,k);c.strokeStyle=INK;c.fillStyle='#1c4fa8';c.lineWidth=1.5;
  [-25,9].forEach(px=>{c.fillRect(px,-6,16,12);c.strokeRect(px,-6,16,12);line(c,px+8,-6,px+8,6,INK,1)});
  line(c,-9,0,9,0);c.fillStyle=INK;c.fillRect(-6,-8,12,16);c.restore();
  if(name)tx(c,name,x,y-17*k,12,INK,700)}
function rose(c,x,y,r){c.save();c.translate(x,y);c.globalAlpha=.55;ring(c,0,0,r*.62,1,INK,1);
  for(let i=0;i<8;i++){const L=i%2?r*.6:r;c.save();c.rotate(i*Math.PI/4);c.fillStyle=i%2?MUT:INK;c.beginPath();c.moveTo(0,-L);c.lineTo(r*.14,0);c.lineTo(-r*.14,0);c.closePath();c.fill();c.restore()}
  c.restore()}
/* corners sit at the real canvas edges (H = canvas height in design units) */
function corners(c,H){const y1=Math.min(H-130,640)-Math.min(60,Math.max(0,(H-700)*.4));[[24,172],[376,172],[24,y1],[376,y1]].forEach(p=>rose(c,p[0],p[1],15))}
function mark(c,x,y,t){const r=13+2*Math.sin(t*4);dot(c,x,y,r,HI);tx(c,'?',x,y+1,17,'#0d3b8c',800)}
function seal(c,x,y,a,lx,ly){if(a<=0)return;const yy=y-(1-a)*70;
  fade(c,Math.min(1,a*2),()=>{c.fillStyle=WAX;c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();
    for(let i=0;i<=48;i++){const an=i/48*Math.PI*2,r=13+1.6*Math.sin(an*9);c.lineTo(x+r*Math.cos(an),yy+r*Math.sin(an))}
    c.fill();c.stroke();ring(c,x,yy,7,1,'#f3b7ae',1.5);dot(c,x,yy,2.5,'#f3b7ae')});
  fade(c,a>.95?1:0,()=>{line(c,x+13,y,lx-6,ly,INK,1);c.fillStyle='#0a2f72';rr(c,lx-6,ly-10,88,21,5);c.fill();tx(c,'you are here',lx+38,ly+1,12,INK,700)})}
function tag(c,txt,x,y){c.font='700 13px Inter,system-ui,sans-serif';const wd=c.measureText(txt).width+20;c.strokeStyle=HI;c.lineWidth=1.5;rr(c,x-wd/2,y-13,wd,26,6);c.stroke();tx(c,txt,x,y+1,13,HI,700)}

/* ===== Scene 1 — empty coastline, "?", dotted lines to three satellites ===== */
const COAST=[[0,455],[45,440],[70,462],[112,450],[135,418],[128,392],[158,375],[196,384],[215,360],[250,352],[262,322],[300,330],[322,306],[362,312],[400,288]];
function S1(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(0),q=[215,430];corners(c,h/s);
  for(let x=50;x<400;x+=75)line(c,x,185,x,570,'rgba(238,245,255,.14)',1);
  for(let y=240;y<570;y+=75)line(c,0,y,400,y,'rgba(238,245,255,.14)',1);
  const p=ap(t,.2,d*.3),n=(COAST.length-1)*p;c.strokeStyle=INK;c.lineWidth=2.4;c.beginPath();c.moveTo(...COAST[0]);
  for(let i=1;i<=Math.ceil(n);i++){const f=Math.min(1,n-i+1),a=COAST[i-1],b=COAST[i];c.lineTo(lerp(a[0],b[0],f),lerp(a[1],b[1],f))}c.stroke();
  [[75,225],[200,198],[325,225]].forEach((p2,i)=>{const a=ap(t,d*(.45+i*.1),d*.18);
    fade(c,a,()=>sat(c,p2[0],p2[1],1.1));
    if(a>0){c.save();c.lineDashOffset=t*14;line(c,q[0],q[1]-18,lerp(q[0],p2[0],a),lerp(q[1]-18,p2[1]+14,a),MUT,1.8,[3,6]);c.restore()}});
  mark(c,q[0],q[1],t);
  fade(c,ap(t,d*.7,.6),()=>tx(c,'it measures distances to satellites',200,520,14,INK,700));
})}

/* ===== Scene 2 — distance from travel time (photo above; everything else sits below the photo box) ===== */
const P2={n:'r025-gps',box:[.1,.25,.8,.24],kb:false};
function S2(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(1),Y=(P2.box[1]+P2.box[3])*h/s-lift(c,s),y=Y+80;corners(c,h/s);
  tx(c,'Artist’s concept — not to scale',200,Y+14,12,INK,700);
  sat(c,62,y,1.3,'satellite');
  c.strokeStyle=INK;c.lineWidth=2;rr(c,316,y-24,28,48,6);c.stroke();dot(c,330,y+17,2.5);tx(c,'phone',330,y+38,12,INK,700);
  const u=(t%2.2)/2.2,r=34+u*232;fade(c,Math.min(1,(1-u)*5),()=>{c.strokeStyle=HI;c.lineWidth=2.5;c.beginPath();c.arc(62,y,r,-Math.min(.5,34/r),Math.min(.5,34/r));c.stroke()});
  tx(c,'signal carries: position + time sent',200,y-42,12,MUT);
  const f='distance = speed of light × travel time',n=Math.round(f.length*ap(t,d*.5,d*.28));
  c.font='700 16px Inter,system-ui,sans-serif';const x0=200-c.measureText(f).width/2;
  tx(c,f.slice(0,n),x0,y+80,16,HI,700,'left');
  fade(c,ap(t,d*.78,.5),()=>tx(c,'Light covers about 300,000 km every second.',200,y+110,13,INK));
  tx(c,'pulse shown as a simple concept',200,y+136,11,MUT);
})}

/* ===== Scene 3 — one distance is a circle ===== */
function S3(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(2),A=[200,372],R=128;corners(c,h/s);
  tag(c,'2D map version',200,198);
  const p=ap(t,d*.2,d*.35);ring(c,A[0],A[1],R,p);
  sat(c,A[0],A[1],1.3,'A');
  const ra=-.55,ex=A[0]+R*Math.cos(ra),ey=A[1]+R*Math.sin(ra);
  fade(c,ap(t,d*.12,.5),()=>{line(c,A[0]+14,A[1]-9,ex,ey,MUT,1.5,[5,4]);c.save();c.translate((A[0]+ex)/2,(A[1]+ey)/2);c.rotate(ra);tx(c,'20,000 km',8,-11,13,INK,700);c.restore()});
  if(p>=1){const an=Math.PI*.7+Math.sin((t-d*.55)*1.1)*1.5;mark(c,A[0]+R*Math.cos(an),A[1]+R*Math.sin(an),t)}
  fade(c,ap(t,d*.65,.6),()=>{tx(c,'somewhere on this circle',200,535,16,INK,700);tx(c,'(example distance)',200,558,12,MUT)});
})}

/* ===== Scene 4 — three circles, one point ===== */
const P4=[222,362],C4=[[122,318,'A'],[280,298,'B'],[212,455,'C']].map(([x,y,n])=>({x,y,n,r:Math.hypot(P4[0]-x,P4[1]-y)}));
/* second crossing of circles A and B = P mirrored in the line AB */
const Q4=(()=>{const[a,b]=C4,dx=b.x-a.x,dy=b.y-a.y,k=((P4[0]-a.x)*dx+(P4[1]-a.y)*dy)/(dx*dx+dy*dy);return[2*(a.x+k*dx)-P4[0],2*(a.y+k*dy)-P4[1]]})();
function S4(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(3);
  tag(c,'2D map version',200,185);
  const p=[1,ap(t,.3,d*.2),ap(t,d*.48,d*.2)];
  C4.forEach((o,i)=>{ring(c,o.x,o.y,o.r,p[i]);fade(c,p[i]>0?1:0,()=>sat(c,o.x,o.y,1,o.n))});
  const two=ap(t,d*.27,.4),one=ap(t,d*.7,.5);
  [[P4,1],[Q4,1-.75*one]].forEach(([q,a])=>fade(c,two*a,()=>{dot(c,q[0],q[1],5,HI);ring(c,q[0],q[1],9+2*Math.sin(t*5),1,HI,2)}));
  seal(c,P4[0],P4[1],ap(t,d*.74,.6),296,402);
  fade(c,ap(t,d*.8,.6),()=>['In real 3D, the circles are spheres:','three spheres meet at two points, and one','of them is nowhere near Earth’s surface.'].forEach((l,i)=>tx(c,l,200,574+i*18,13,INK,600)));
})}

/* ===== Scene 5 — clock error: same extra length on all three radii ===== */
const P5=[200,368],ERR=17,C5=[[-90,86,'A'],[30,86,'B'],[150,86,'C']].map(([deg,r,n])=>{const a=deg*Math.PI/180;return{x:P5[0]+r*Math.cos(a),y:P5[1]+r*Math.sin(a),r,n}});
function S5(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(4),k=ap(t,d*.55,d*.3),e=ERR*(1-k);corners(c,h/s);
  tag(c,'2D analogy',200,166);
  C5.forEach(o=>{ring(c,o.x,o.y,o.r,1,'rgba(238,245,255,.3)',1);ring(c,o.x,o.y,o.r+e,ap(t,.2,d*.15));sat(c,o.x,o.y,.9,o.n)});
  if(k<1)fade(c,ap(t,d*.22,.5)*(1-k),()=>{
    /* corners of the gap: each pair of enlarged circles, crossing nearest the true point */
    const V=[[0,1],[1,2],[2,0]].map(([i,j])=>{const a=C5[i],b=C5[j],R=a.r+e,S=b.r+e,dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy),u=(R*R-S*S+L*L)/(2*L),v=Math.sqrt(Math.max(0,R*R-u*u));
      return[1,-1].map(g=>[a.x+(u*dx-g*v*dy)/L,a.y+(u*dy+g*v*dx)/L]).sort((m,n)=>Math.hypot(m[0]-P5[0],m[1]-P5[1])-Math.hypot(n[0]-P5[0],n[1]-P5[1]))[0]});
    c.fillStyle='rgba(255,210,74,.55)';c.beginPath();V.forEach(v=>c.lineTo(...v));c.fill();V.forEach(v=>dot(c,v[0],v[1],3.5,HI))});
  seal(c,P5[0],P5[1],ap(t,d*.86,.4),300,340);
  fade(c,ap(t,d*.3,.5),()=>{const x0=70,x1=330,y=538,kx=lerp(x1,x0,k);
    tx(c,'clock error',200,y-18,13,HI,700);line(c,x0,y,x1,y,MUT,3);line(c,x0,y,kx,y,HI,3);dot(c,kx,y,8,HI);tx(c,'0',x0-14,y,12,INK,700);
    tx(c,'1 microsecond ≈ 300 m (drawing not to scale)',200,y+20,11.5,MUT)});
  fade(c,ap(t,d*.6,.6),()=>{tx(c,'here in 2D: x, y, clock → 3 circles',200,576,12,MUT);
    tx(c,'Unknowns: x, y, z and the clock error.',200,596,14,INK,700);tx(c,'Four unknowns need four distances.',200,615,14,INK,700)});
})}

/* ===== Scene 6 — trilateration vs triangulation ===== */
function S6(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(5),y0=215,H=250;corners(c,h/s);
  const hl=ap(t,d*.7,.5),r=ap(t,d*.5,.6);
  const panel=(x,a,b,on)=>{c.strokeStyle=on?HI:MUT;c.lineWidth=on?3.5:1.5;rr(c,x,y0,180,H,10);c.stroke();tx(c,a,x+90,y0+24,15,on?HI:INK,800);tx(c,b,x+90,y0+43,13,on?HI:MUT,600)};
  panel(14,'Trilateration','— distances',hl>.5);
  const P=[104,355];[[78,325],[140,340],[98,400]].forEach(([x,y],i)=>{const rad=Math.hypot(P[0]-x,P[1]-y),p=ap(t,.3+i*.4,d*.2);ring(c,x,y,rad,p);fade(c,p,()=>dot(c,x,y,3.5))});
  fade(c,ap(t,d*.35,.4),()=>dot(c,P[0],P[1],5.5,HI));
  fade(c,r,()=>{panel(206,'Triangulation','— angles',false);
    const A=[232,420],B=[360,420],T=[310,300];line(c,A[0],A[1],B[0],B[1],INK,3);line(c,A[0],A[1],T[0],T[1],INK,1.8);line(c,B[0],B[1],T[0],T[1],INK,1.8);
    [[A,Math.atan2(T[1]-A[1],T[0]-A[0]),0],[B,-Math.PI,Math.atan2(T[1]-B[1],T[0]-B[0])]].forEach(([p,a0,a1])=>{c.strokeStyle=HI;c.lineWidth=2;c.beginPath();c.arc(p[0],p[1],22,a0,a1);c.stroke()});
    dot(c,A[0],A[1],4);dot(c,B[0],B[1],4);dot(c,T[0],T[1],5.5,HI);tx(c,'baseline',296,438,12,INK,600);tx(c,'sight lines',250,325,11,MUT)});
  fade(c,hl,()=>tx(c,'GPS uses distances.',200,515,20,HI,800));
})}

MOTIONS.r025={topic:'gps',quiz:'gps-1',voice:'bf_emma',theme:'chart',audio:'r025',dur:[5.95, 10.01, 6.03, 7.54, 11.71, 7.01],scenes:[
{title:"Where are you?",say:"Your phone knows where you are, but it never sees where you are. It only measures how far away some satellites are.",hold:1200,draw:S1},
{title:"Distance from time",say:"Each satellite broadcasts its position and the exact time it sent the signal. Radio travels at the speed of light, so travel time multiplied by that speed gives distance.",hold:1200,draw:S2,pic:P2},
{title:"One distance, one circle",say:"Knowing you are 20,000 kilometres from one satellite only tells you that you are somewhere on a circle around it.",hold:1200,draw:S3},
{title:"Three circles, one point",say:"A second distance cuts the circle down to two points. A third distance leaves just one. Three circles agree, so that is where you are.",hold:1200,draw:S4},
{title:"Why a fourth satellite",say:"Your phone's clock is far less precise than a satellite's, and light is fast: a timing error of just one microsecond is about 300 metres. So the phone uses a fourth satellite to fix its own clock.",hold:1200,draw:S5},
{title:"Trilateration",say:"This method is called trilateration, because it uses distances. Triangulation is a different method that uses angles.",hold:1200,draw:S6}
]};
})();
