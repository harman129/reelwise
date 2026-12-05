/* ===== MATH: squaring corners with 3-4-5 (chalk) ===== */
(()=>{
const WH='#f3f0e6',YL='#f6e27f',PK='#f9a8d4',BL='#93c5fd',GR='#86efac',MU='rgba(243,240,230,.7)';
const P1={n:'math-square',box:[.03,.3,.94,.3],kb:1};
function grid(c,x,y,n,u,col,s,a,cnt){c.save();c.translate(x,y);c.rotate(a||0);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=i*n+j;if(cnt!=null&&k>=cnt)continue;c.fillStyle=col;c.globalAlpha=.28;c.fillRect(i*u+1,j*u+1,u-2,u-2);c.globalAlpha=1}c.strokeStyle=col;c.lineWidth=2*s;c.strokeRect(0,0,n*u,n*u);c.restore()}
const D=[
 /* 1 · framing square */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P1,[[.08,.88,'a fixed right angle',.3,.62]],YL);
   const a=clamp((t-3)/1,0,1);c.globalAlpha=a;const x0=w*.2,y0=h*.75;c.strokeStyle=WH;c.lineWidth=2.5*s;c.setLineDash([8*s,6*s]);c.strokeRect(x0,y0-h*.07,w*.6,h*.07);c.setLineDash([]);label(c,'?',x0,y0,22*s,YL);label(c,'but how do you square a whole house?',w*.5,h*.79,13*s,WH);c.globalAlpha=1},
 /* 2 · 9 + 16 = 25 */
 function(c,w,h,t,st,s){const u=21*s,ox=w*.36,oy=h*.575,A=[ox,oy],B=[ox+4*u,oy],Cc=[ox,oy-3*u];
   const f1=clamp((t-1)/2,0,1),f2=clamp((t-3.5)/2,0,1),f3=clamp((t-6.5)/2.5,0,1);
   grid(c,ox,oy,4,u,BL,s,0,Math.floor(16*f2));grid(c,ox-3*u,oy-3*u,3,u,PK,s,0,Math.floor(9*f1));
   const ang=Math.atan2(B[1]-Cc[1],B[0]-Cc[0]);grid(c,B[0],B[1],5,u,YL,s,ang+Math.PI,Math.floor(25*f3));
   c.strokeStyle=WH;c.lineWidth=3*s;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.lineTo(Cc[0],Cc[1]);c.closePath();c.stroke();c.strokeRect(ox,oy-10*s,10*s,10*s);
   
   if(f1>0)label(c,'3² = 9',ox-1.5*u,oy-1.5*u,13*s,PK);if(f2>0)label(c,'4² = 16',ox+2*u,oy+2*u,15*s,BL);if(f3>=1)label(c,'5² = 25',(B[0]+Cc[0])/2+2*u,(B[1]+Cc[1])/2-2.6*u,16*s,YL);
   label(c,`${Math.floor(9*f1)} + ${Math.floor(16*f2)} ${f3>=1?'= 25':''}`,w*.5,h*.73,22*s,WH);label(c,'a² + b² = c²   →   3² + 4² = 5²',w*.5,h*.77,14*s,YL)},
 /* 3 · check a corner (drag) */
 function(c,w,h,t,st,s,dpr){const th=st.touched?lerp(70,110,dragV(st,w,dpr,.5)):90+14*Math.sin(t*.7)*Math.max(0,Math.cos(t*.12)),r=th*Math.PI/180,FT=58*s,ox=w*.18,oy=h*.64;
   const A=[ox+4*FT,oy],B=[ox+3*FT*Math.cos(r),oy-3*FT*Math.sin(r)],d=Math.sqrt(9+16-24*Math.cos(r)),ok=Math.abs(d-5)<.005;
   c.strokeStyle=WH;c.lineWidth=5*s;c.lineCap='round';c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(ox,oy);c.lineTo(B[0],B[1]);c.stroke();
   for(let i=1;i<4;i++){c.fillStyle=MU;c.fillRect(ox+i*FT-1*s,oy+4*s,2*s,8*s)}
   c.strokeStyle=ok?GR:YL;c.lineWidth=3*s;c.setLineDash([7*s,5*s]);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();c.setLineDash([]);
   c.beginPath();c.arc(ox,oy,22*s,-r,0);c.strokeStyle=MU;c.lineWidth=2*s;c.stroke();label(c,Math.round(th)+'°',ox+34*s,oy-16*s,13*s,WH,'left');
   label(c,'4 ft',ox+2*FT,oy+24*s,14*s,BL);label(c,'3 ft',(ox+B[0])/2-14*s,(oy+B[1])/2,14*s,PK,'right');
   label(c,`diagonal ${d.toFixed(2)} ft`,(A[0]+B[0])/2+10*s,(A[1]+B[1])/2-14*s,15*s,ok?GR:YL,'left');
   label(c,ok?'exactly 5.00 → the corner is square ✓':d>5?'too long → the angle is too wide':'too short → the angle is too tight',w*.5,h*.72,15*s,ok?GR:WH);
   label(c,'↔ drag to swing the line',w*.5,h*.765,12*s,MU)},
 /* 4 · scale it up */
 function(c,w,h,t,st,s){const T=[[3,4,5],[6,8,10],[9,12,15]];T.forEach(([a,b,cc],i)=>{const u=4.2*s,x=w*(.1+i*.27),y=h*.5,al=clamp((t-.5-i*1.6)/.8,0,1);c.globalAlpha=al;c.strokeStyle=WH;c.lineWidth=2.5*s;c.beginPath();c.moveTo(x,y);c.lineTo(x+b*u*1.6,y);c.lineTo(x,y-a*u*1.6);c.closePath();c.stroke();label(c,`${a}-${b}-${cc}`,x+b*u*.8,y+16*s,14*s,i?YL:WH);c.globalAlpha=1});
   label(c,'multiples of 3-4-5 work too',w*.5,h*.575,13*s,MU);
   const sk=Math.max(0,Math.sin(t*.8))*24*s,rx=w*.3,ry=h*.63,rw=w*.4,rh=h*.1,p=[[rx,ry+rh],[rx+rw,ry+rh],[rx+rw+sk,ry],[rx+sk,ry]];
   c.strokeStyle=WH;c.lineWidth=3*s;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.stroke();
   const d1=Math.hypot(p[2][0]-p[0][0],p[2][1]-p[0][1]),d2=Math.hypot(p[3][0]-p[1][0],p[3][1]-p[1][1]),eq=Math.abs(d1-d2)<1.5*s;
   c.setLineDash([6*s,5*s]);c.strokeStyle=eq?GR:PK;c.lineWidth=2*s;c.beginPath();c.moveTo(p[0][0],p[0][1]);c.lineTo(p[2][0],p[2][1]);c.moveTo(p[1][0],p[1][1]);c.lineTo(p[3][0],p[3][1]);c.stroke();c.setLineDash([]);
   label(c,eq?'diagonals equal → square ✓':'diagonals differ → not square',w*.5,h*.765,14*s,eq?GR:PK)}
];
MOTIONS.math={topic:'math',quiz:'math-1',voice:'am_michael',theme:'chalk',audio:'math',dur:[15.29, 17.67, 16.32, 15.89],scenes:[
{title:"Square corners",say:"Carpenters need perfect right angles, for walls, decks, and foundations. A framing square like this one works for small corners. But how do you check a corner the size of a house? With a trick that's about twenty five hundred years old.",hold:1500,draw:D[0],pic:P1},
{title:"3, 4, 5",say:"Pythagoras' theorem says that in a right triangle, the squares on the two short sides add up to the square on the long side. Three squared is nine. Four squared is sixteen. Together, that's twenty five, which is five squared. So three, four, five makes a right angle.",hold:1500,draw:D[1]},
{title:"Check a corner",say:"On site, measure three feet along one line and four feet along the other, then measure across. If the diagonal is exactly five feet, the corner is square. Too long, and the angle is too wide. Too short, and it's too tight. Drag to swing the line.",hold:1500,draw:D[2]},
{title:"Scale it up",say:"For bigger layouts, scale it up. Six, eight, ten works, and so does nine, twelve, fifteen, because they're just multiples of three, four, five. And for any rectangle, like a slab or a room, if both diagonals measure the same, it's square.",hold:1500,draw:D[3]}
]};
})();
