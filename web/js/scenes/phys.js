/* ===== PHYSICS: equal and opposite ===== */
(()=>{
const WH='#ffffff',MU='#bfdbfe',OR='#fb923c',CY='#67e8f9',RD='#f87171',YL='#fde047';
const P1={n:'phys-apollo',box:[.15,.3,.7,.42],kb:1};
function skater(c,x,y,s,sz,col,dir){c.fillStyle=col;c.beginPath();c.arc(x,y-46*s*sz,9*s*sz,0,7);c.fill();rr(c,x-10*s*sz,y-36*s*sz,20*s*sz,30*s*sz,6*s*sz);c.fill();c.strokeStyle=col;c.lineWidth=5*s*sz;c.lineCap='round';c.beginPath();c.moveTo(x-5*s*sz,y-6*s*sz);c.lineTo(x-8*s*sz,y+12*s*sz);c.moveTo(x+5*s*sz,y-6*s*sz);c.lineTo(x+8*s*sz,y+12*s*sz);c.moveTo(x,y-30*s*sz);c.lineTo(x+dir*18*s*sz,y-28*s*sz);c.stroke();c.strokeStyle='#e5e7eb';c.lineWidth=2*s;c.beginPath();c.moveTo(x-16*s*sz,y+14*s*sz);c.lineTo(x+16*s*sz,y+14*s*sz);c.stroke()}
const D=[
 /* 1 · Apollo 11 */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P1,[[.46,.84,'gas pushed down',.22,.76],[.46,.38,'rocket pushed up',.78,.76]],YL);label(c,'Apollo 11 lifts off · 16 July 1969',w*.5,h*.8,12.5*s,MU)},
 /* 2 · skaters (drag mass) */
 function(c,w,h,t,st,s,dpr){const m2=st.touched?Math.round(lerp(30,150,dragV(st,w,dpr,.25))):Math.round(60+60*(.5-.5*Math.cos(t*.4))),m1=60,cyc=5,T=t%cyc,J=120;
   const push=T>.8&&T<1.2,after=Math.max(0,T-1.2),v1=J/m1,v2=J/m2,cx=w*.5,y=h*.58,k=26*s;
   const x1=cx-26*s-(after>0?v1*after*k:0),x2=cx+26*s+(after>0?v2*after*k:0);
   c.strokeStyle='rgba(191,219,254,.35)';c.lineWidth=1.5*s;c.beginPath();c.moveTo(w*.03,y+16*s);c.lineTo(w*.97,y+16*s);c.stroke();
   c.save();c.beginPath();c.rect(0,h*.3,w,h*.5);c.clip();skater(c,x1,y,s,1,CY,1);skater(c,x2,y,s,Math.sqrt(m2/60),OR,-1);c.restore();
   if(push){arrow(c,cx-8*s,y-60*s,cx-80*s,y-60*s,CY,4*s);arrow(c,cx+8*s,y-60*s,cx+80*s,y-60*s,OR,4*s);label(c,'same force, opposite ways',cx,y-84*s,13*s,YL)}
   label(c,`${m1} kg`,x1,y+34*s,12*s,CY);label(c,`${m2} kg`,x2,y+34*s,12*s,OR);
   if(after>0){label(c,`${v1.toFixed(1)} m/s ←`,w*.25,h*.4,15*s,CY);label(c,`→ ${v2.toFixed(1)} m/s`,w*.75,h*.4,15*s,OR)}
   label(c,'acceleration = force ÷ mass',w*.5,h*.69,15*s,WH);label(c,m2>m1?`twice as heavy → half the speed`.replace('twice',(m2/m1).toFixed(1)+'×'):m2<m1?'lighter skater → more speed':'equal masses → equal speeds',w*.5,h*.725,12.5*s,MU);
   label(c,'↔ drag to change the orange skater’s mass',w*.5,h*.76,11*s,'rgba(255,255,255,.6)')},
 /* 3 · rockets push on their exhaust */
 function(c,w,h,t,st,s){for(let i=0;i<40;i++){const x=((i*97.3-t*60*s)%w+w)%w,y=h*.31+((i*53.7)%1*0+((i*37)%100)/100)*h*.42;c.fillStyle=`rgba(255,255,255,${.3+.5*((i*13)%10)/10})`;c.fillRect(x,y,2*s,2*s)}
   const rx=w*.58,ry=h*.5;c.fillStyle='#e5e7eb';c.beginPath();c.moveTo(rx+70*s,ry);c.quadraticCurveTo(rx+40*s,ry-22*s,rx-40*s,ry-18*s);c.lineTo(rx-40*s,ry+18*s);c.quadraticCurveTo(rx+40*s,ry+22*s,rx+70*s,ry);c.fill();
   c.fillStyle='#94a3b8';c.beginPath();c.moveTo(rx-40*s,ry-18*s);c.lineTo(rx-60*s,ry-32*s);c.lineTo(rx-30*s,ry-18*s);c.moveTo(rx-40*s,ry+18*s);c.lineTo(rx-60*s,ry+32*s);c.lineTo(rx-30*s,ry+18*s);c.fill();c.fillStyle='#475569';c.fillRect(rx-48*s,ry-10*s,10*s,20*s);
   for(let i=0;i<26;i++){const f=((t*1.6+i/26)%1),x=rx-50*s-f*170*s,y=ry+Math.sin(i*7.1)*f*26*s;c.fillStyle=`rgba(251,146,60,${1-f})`;c.beginPath();c.arc(x,y,(3+f*6)*s,0,7);c.fill()}
   arrow(c,rx-20*s,ry-48*s,rx-110*s,ry-48*s,OR,3.5*s);label(c,'rocket pushes gas back',rx-65*s,ry-64*s,12*s,OR);arrow(c,rx+10*s,ry+46*s,rx+100*s,ry+46*s,CY,3.5*s);label(c,'gas pushes rocket forward',rx+55*s,ry+64*s,12*s,CY);
   label(c,'no air needed: it works in empty space',w*.5,h*.7,15*s,WH);label(c,'the rocket isn’t pushing on the air, it’s pushing on its own exhaust',w*.5,h*.735,11.5*s,MU)},
 /* 4 · truck vs car */
 function(c,w,h,t,st,s){const T=t%7,mT=8,mC=1,vT=10,vC=-10,vf=(mT*vT+mC*vC)/(mT+mC),tc=2,y=h*.52,k=9*s;
   const pos=(x0,v)=>T<tc?x0+v*T*k:x0+v*tc*k+vf*(T-tc)*k,xm=w*.5;const xt=pos(xm-70*s-vT*tc*k,vT),xc=pos(xm+6*s-vC*tc*k,vC);
   c.save();c.beginPath();c.rect(0,h*.3,w,h*.5);c.clip();
   c.fillStyle='#64748b';rr(c,xt-80*s,y-56*s,110*s,56*s,6*s);c.fill();c.fillStyle='#94a3b8';rr(c,xt+30*s,y-44*s,40*s,44*s,6*s);c.fill();c.fillStyle='#bae6fd';c.fillRect(xt+48*s,y-38*s,16*s,14*s);
   [xt-60*s,xt-30*s,xt+50*s].forEach(x=>{c.fillStyle='#111';c.beginPath();c.arc(x,y,11*s,0,7);c.fill()});
   c.fillStyle=RD;rr(c,xc-6*s,y-30*s,70*s,26*s,8*s);c.fill();c.fillStyle='#bae6fd';c.fillRect(xc+10*s,y-40*s,30*s,12*s);c.fillStyle=RD;c.fillRect(xc+6*s,y-42*s,40*s,14*s);c.fillStyle='#bae6fd';c.fillRect(xc+12*s,y-39*s,14*s,9*s);c.fillRect(xc+29*s,y-39*s,14*s,9*s);
   [xc+8*s,xc+48*s].forEach(x=>{c.fillStyle='#111';c.beginPath();c.arc(x,y,8*s,0,7);c.fill()});c.restore();
   c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1.5*s;c.beginPath();c.moveTo(0,y+12*s);c.lineTo(w,y+12*s);c.stroke();
   if(T>tc-.1&&T<tc+.5){arrow(c,xm-6*s,y-80*s,xm-70*s,y-80*s,YL,4*s);arrow(c,xm+6*s,y-80*s,xm+70*s,y-80*s,YL,4*s);label(c,'same force on both',xm,y-100*s,13*s,YL)}
   label(c,'truck: 8 × the mass',w*.27,h*.64,13*s,'#cbd5e1');label(c,'car',w*.75,h*.64,13*s,RD);
   if(T>tc){label(c,`speed change ${Math.abs(vf-vT).toFixed(1)} m/s`,w*.27,h*.67,12*s,'#cbd5e1');label(c,`speed change ${Math.abs(vf-vC).toFixed(1)} m/s`,w*.75,h*.67,12*s,RD)}
   label(c,'same force, but the car’s speed changes 8 × more',w*.5,h*.72,13*s,WH);label(c,'(simplified head-on collision)',w*.5,h*.755,10.5*s,'rgba(255,255,255,.55)')}
];
MOTIONS.phys={topic:'phys',quiz:'phys-1',voice:'am_michael',theme:'night',audio:'phys',dur:[19.66, 18.0, 14.43, 16.92],scenes:[
{title:"Forces come in pairs",say:"On July sixteenth, 1969, Apollo eleven lifted off. The Saturn Five's engines threw more than ten tonnes of hot gas downward every second, and that gas pushed the rocket up just as hard. That's Newton's third law: forces always come in equal and opposite pairs.",hold:1500,draw:D[0],pic:P1},
{title:"Equal push, different motion",say:"Two skaters push off each other. The forces on them are exactly equal and opposite, always. But if one skater is twice as heavy, that skater speeds up only half as much, because acceleration equals force divided by mass. Drag to change one skater's mass.",hold:1500,draw:D[1]},
{title:"What rockets push on",say:"A common myth is that rockets push against the air. They don't. A rocket pushes its exhaust backward, and the exhaust pushes the rocket forward. That's why rockets work in the vacuum of space, where there's no air at all.",hold:1500,draw:D[2]},
{title:"Truck vs car",say:"In a crash between a truck and a small car, both feel exactly the same force. But the car has far less mass, so its speed changes far more, and so do the people inside it. That's why the smaller vehicle fares worse, even though the forces were equal.",hold:1500,draw:D[3]}
]};
})();
