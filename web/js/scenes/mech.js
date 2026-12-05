/* ===== LEVERS ===== */
function tri(c,x,y,s,col){c.fillStyle=col||'#facc15';c.beginPath();c.moveTo(x,y);c.lineTo(x-16*s,y+26*s);c.lineTo(x+16*s,y+26*s);c.closePath();c.fill()}
function beam(c,px,py,L1,L2,a,s,col){const x0=px-Math.cos(a)*L1,y0=py+Math.sin(a)*L1,x1=px+Math.cos(a)*L2,y1=py-Math.sin(a)*L2;c.strokeStyle=col||'#cbd5e1';c.lineWidth=9*s;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();return[[x0,y0],[x1,y1]]}
const MEC=[
 function(c,w,h,t,st,s,dpr){const gy=h*.62,px=w*.42,a=-.08+.06*Math.sin(t*1.4);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2*s;c.beginPath();c.moveTo(0,gy+26*s);c.lineTo(w,gy+26*s);c.stroke();tri(c,px,gy,s);
   const [L,R]=beam(c,px,gy,75*s,150*s,a,s);c.fillStyle='#78716c';c.beginPath();c.ellipse(L[0]-22*s,L[1]-26*s,44*s,32*s,0,0,7);c.fill();label(c,'LOAD',L[0]-22*s,L[1]-26*s,12*s,'#fff');
   drip(c,R[0],R[1]-34*s,.6*s,t,{squash:.3+.3*Math.sin(t*1.4),happy:true});arrow(c,R[0]-30*s,R[1]-80*s,R[0]-30*s,R[1]-40*s,'#ffd24a',3*s);label(c,'EFFORT (push down)',R[0]-30*s,R[1]-96*s,12*s,'#ffd24a');label(c,'LOAD lifts',L[0]-22*s,L[1]-72*s,12*s,'#e7e5e4');label(c,'PIVOT (fulcrum)',px,gy+44*s,12*s,'#facc15')},
 function(c,w,h,t,st,s,dpr){const f=dragV(st,w,dpr,.28),Lt=280*s,x0=w*.5-Lt/2,px=x0+lerp(.08,.62,f)*Lt,L1=px-x0,L2=x0+Lt-px,MA=L2/L1,load=400,eff=load/MA;const gy=h*.56,a=.1*Math.sin(t*1.2);
   tri(c,px,gy,s);const [A,B]=beam(c,px,gy,L1,L2,a,s);c.fillStyle='#64748b';rr(c,A[0]-28*s,A[1]-46*s,56*s,42*s,6*s);c.fill();label(c,'400 lb',A[0],A[1]-25*s,12*s,'#fff');
   arrow(c,B[0],B[1]-60*s,B[0],B[1]-10*s,'#ffd24a',3*s);label(c,Math.round(eff)+' lb',B[0],B[1]-74*s,14*s,'#ffd24a');
   c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.5*s;c.setLineDash([4*s,4*s]);c.beginPath();c.arc(px,gy,L1,Math.PI-.12,Math.PI+.12);c.stroke();c.beginPath();c.arc(px,gy,L2,-.12,.12);c.stroke();c.setLineDash([]);
   label(c,'load arm',x0+L1/2,gy+44*s,11*s,'#cbd5e1');label(c,'effort arm',px+L2/2,gy+44*s,11*s,'#cbd5e1');
   const y=gy+90*s;label(c,`Mechanical advantage = ${(L2/(L1)).toFixed(1)}`,w*.5,y,17*s,'#fff');label(c,`Push ${Math.round(eff)} lb to lift 400 lb`,w*.5,y+26*s,13.5*s,'#ffd24a');
   label(c,`…but your end moves ${MA.toFixed(1)}× as far as the load`,w*.5,y+48*s,13*s,'#fca5a5');label(c,'↔ drag to move the pivot',w*.5,y+74*s,12*s,'rgba(255,255,255,.6)')},
 function(c,w,h,t,st,s,dpr){const rows=[h*.33,h*.53,h*.73],a=.08*Math.sin(t*1.5);
   {const y=rows[0],px=w*.42;tri(c,px,y,s*.8);const [L,R]=beam(c,px,y,60*s,140*s,a,s*.8);c.fillStyle='#78716c';c.beginPath();c.arc(L[0]-10*s,L[1]-18*s,18*s,0,7);c.fill();arrow(c,R[0],R[1]-40*s,R[0],R[1]-8*s,'#ffd24a',2.5*s);label(c,'CLASS 1 · pivot in the middle',w*.5,y+36*s,12.5*s,'#fff');label(c,'pry bar, seesaw',w*.5,y+54*s,11*s,'rgba(255,255,255,.6)')}
   {const y=rows[1],wx=w*.22;c.strokeStyle='#cbd5e1';c.lineWidth=7*s;const ex=wx+220*s,ey=y-20*s-40*s*a*5;c.beginPath();c.moveTo(wx,y);c.lineTo(ex,ey);c.stroke();c.fillStyle='#1f2937';c.beginPath();c.arc(wx,y+8*s,14*s,0,7);c.fill();c.strokeStyle='#facc15';c.lineWidth=3*s;c.stroke();
     const lx=wx+90*s,ly=y-8*s-16*s*a*5;c.fillStyle='#78716c';rr(c,lx-24*s,ly-30*s,48*s,26*s,5*s);c.fill();arrow(c,ex,ey+40*s,ex,ey+4*s,'#ffd24a',2.5*s);label(c,'CLASS 2 · load in the middle',w*.5,y+40*s,12.5*s,'#fff');label(c,'wheelbarrow, nutcracker: always gains force',w*.5,y+58*s,11*s,'rgba(255,255,255,.6)')}
   {const y=rows[2],ex=w*.24,ang=.25+a*2,L=200*s,hx=ex+Math.cos(ang)*L,hy=y-Math.sin(ang)*L;c.strokeStyle='#cbd5e1';c.lineWidth=8*s;c.beginPath();c.moveTo(ex,y);c.lineTo(hx,hy);c.stroke();c.fillStyle='#facc15';c.beginPath();c.arc(ex,y,9*s,0,7);c.fill();
     const mx=ex+Math.cos(ang)*40*s,my=y-Math.sin(ang)*40*s;arrow(c,mx,my+40*s,mx,my+6*s,'#ffd24a',2.5*s);c.fillStyle='#f97316';c.beginPath();c.arc(hx,hy-12*s,12*s,0,7);c.fill();label(c,'CLASS 3 · effort in the middle',w*.5,y+30*s,12.5*s,'#fff');label(c,'forearm, excavator boom: trades force for speed',w*.5,y+48*s,11*s,'rgba(255,255,255,.6)')}},
 function(c,w,h,t,st,s,dpr){const P=[w*.2,h*.55],L=230*s,a0=.35+.18*Math.sin(t*.9),att=.4*L,base=[P[0]+50*s,P[1]+70*s];const tip=a=>[P[0]+Math.cos(a)*L,P[1]-Math.sin(a)*L],ap=a=>[P[0]+Math.cos(a)*att,P[1]-Math.sin(a)*att],cl=a=>{const q=ap(a);return Math.hypot(q[0]-base[0],q[1]-base[1])};
   const T=tip(a0),A=ap(a0);c.strokeStyle='#facc15';c.lineWidth=14*s;c.lineCap='round';c.beginPath();c.moveTo(P[0],P[1]);c.lineTo(T[0],T[1]);c.stroke();c.fillStyle='#6b7280';c.beginPath();c.arc(T[0],T[1]+10*s,16*s,0,7);c.fill();
   const dx=A[0]-base[0],dy=A[1]-base[1],d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d;const bl=Math.min(70*s,d*.62);c.strokeStyle=C.steel;c.lineWidth=5*s;c.beginPath();c.moveTo(base[0]+ux*(bl-6*s),base[1]+uy*(bl-6*s));c.lineTo(A[0],A[1]);c.stroke();c.strokeStyle='#374151';c.lineWidth=13*s;c.beginPath();c.moveTo(base[0],base[1]);c.lineTo(base[0]+ux*bl,base[1]+uy*bl);c.stroke();c.fillStyle='#334155';rr(c,P[0]-30*s,P[1]+60*s,130*s,30*s,6*s);c.fill();label(c,'machine frame',P[0]+35*s,P[1]+75*s,10*s,'#94a3b8');
   c.fillStyle='#111';[P,A,base].forEach(q=>{c.beginPath();c.arc(q[0],q[1],5*s,0,7);c.fill()});label(c,'pivot',P[0]-10*s,P[1]+22*s,11*s,'#facc15');label(c,'boom cylinder',(base[0]+A[0])/2+16*s,(base[1]+A[1])/2+6*s,11*s,'#cbd5e1','left');label(c,'bucket tip',T[0],T[1]-24*s,11*s,'#fff');
   const lo=.17,hi=.53,dCyl=Math.abs(cl(hi)-cl(lo)),dTip=L*(hi-lo);c.strokeStyle='rgba(255,210,74,.4)';c.lineWidth=2*s;c.setLineDash([5*s,5*s]);c.beginPath();c.arc(P[0],P[1],L,-hi,-lo);c.stroke();c.setLineDash([]);
   const y=h*.75;label(c,'same swing, measured along the dashed arc:',w*.5,y,12.5*s,'#cbd5e1');label(c,`the tip moves ≈ ${(dTip/dCyl).toFixed(0)}× further than the cylinder rod`,w*.5,y+22*s,13*s,'#fff');
   label(c,`so the cylinder must push ≈ ${(dTip/dCyl).toFixed(0)}× harder`,w*.5,y+52*s,16*s,'#ffd24a');label(c,'than the force at the bucket tip',w*.5,y+74*s,13*s,'#fca5a5')}
];

const PIC_MEC0={n:'mech-archimedes',box:[.04,.27,.92,.42],kb:1};
const MEC_P0=function(c,w,h,t,st,s){note2(c,'engraving from Mechanics Magazine, London, 1824',w*.5,h*.73,11.5*s,'#333');if(t>3)note2(c,'“Give me a place to stand, and I will move the Earth.”',w*.5,h*.77,12.5*s,'#111')};

/* ----- scene list: titles, narration, timings ----- */
MOTIONS.mech={topic:'mech',quiz:'mech-1',voice:'bm_george',theme:'ink',audio:'mech',dur:[15.05, 9.43, 14.35, 13.51, 13.78],scenes:[
{a:"mech0",title:"Give me a place to stand",say:"Archimedes is said to have boasted: give me a place to stand, and I will move the Earth. This engraving, printed in London in 1824, shows the idea. With a long enough lever, almost any weight can be moved.",hold:1000,draw:MEC_P0,pic:PIC_MEC0},
{a:"mech-1",title:"Effort, pivot, load",say:"Every lever has three parts: the effort, where you push; the pivot, also called the fulcrum; and the load. Where you put the pivot changes everything.",hold:1500,draw:MEC[0]},
{a:"mech-2",title:"Mechanical advantage",say:"Mechanical advantage is the effort arm divided by the load arm. Slide the pivot close to the load, and a small push lifts a big weight. The catch? Your end has to travel much further. Drag sideways to move the pivot.",hold:1500,draw:MEC[1]},
{a:"mech-3",title:"Three classes of lever",say:"Class one puts the pivot in the middle, like a pry bar. Class two puts the load in the middle, like a wheelbarrow. Class three puts the effort in the middle, like your forearm. That one loses force, but gains speed and reach.",hold:1500,draw:MEC[2]},
{a:"mech-4",title:"Why booms need huge force",say:"An excavator boom is a class three lever. The cylinder pushes close to the pivot, so a short stroke swings the bucket a long way. But it needs a huge force to do it. That's why those cylinders run at thousands of psi.",hold:1500,draw:MEC[3]}
]};
