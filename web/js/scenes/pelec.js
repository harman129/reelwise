/* ===== CAPACITOR / RC ===== */
function plot(c,x0,y0,W,H,s,fn,tmax,tcur,opts){opts=opts||{};c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.5*s;c.beginPath();c.moveTo(x0,y0-H);c.lineTo(x0,y0);c.lineTo(x0+W,y0);c.stroke();
  c.strokeStyle='rgba(255,255,255,.12)';c.setLineDash([4*s,4*s]);c.beginPath();c.moveTo(x0,y0-H);c.lineTo(x0+W,y0-H);c.stroke();c.setLineDash([]);label(c,'full',x0-6*s,y0-H,10*s,'rgba(255,255,255,.6)','right');
  c.strokeStyle=opts.col||'#ffd24a';c.lineWidth=3*s;c.beginPath();const end=tcur==null?tmax:Math.min(tcur,tmax);for(let i=0;i<=120;i++){const tt=end*i/120,x=x0+tt/tmax*W,y=y0-fn(tt)*H;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  if(tcur!=null){const tt=Math.min(tcur,tmax);c.fillStyle='#fff';c.beginPath();c.arc(x0+tt/tmax*W,y0-fn(tt)*H,5*s,0,7);c.fill()}
  if(opts.tau){const sp=opts.tau/tmax*W;for(let k=1;k<=5;k++){const x=x0+opts.tau*k/tmax*W;if(x>x0+W||(sp<22*s&&k>1))break;c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(x,y0);c.lineTo(x,y0+6*s);c.stroke();label(c,k+'τ',x,y0+16*s,10*s,'rgba(255,255,255,.7)')}
    const x1=x0+opts.tau/tmax*W,y1=y0-fn(opts.tau)*H;if(x1<x0+W){c.setLineDash([3*s,3*s]);c.strokeStyle='#93c5fd';c.beginPath();c.moveTo(x1,y0);c.lineTo(x1,y1);c.lineTo(x0,y1);c.stroke();c.setLineDash([]);label(c,'63%',x0-6*s,y1,10*s,'#93c5fd','right')}}}
function capSym(c,x,y,s,fill){c.fillStyle='#cbd5e1';c.fillRect(x-14*s,y-30*s,6*s,60*s);c.fillRect(x+8*s,y-30*s,6*s,60*s);if(fill>0){c.fillStyle=`rgba(255,210,74,${fill})`;c.fillRect(x-8*s,y-30*s*fill,16*s,60*s*fill)}}
const PEL=[
 function(c,w,h,t,st,s,dpr){const k=(t%7)/7,q=k<.7?1-Math.exp(-k*7):1;const cx=w*.58,cy=h*.52,gap=40*s,PH=150*s;
   c.fillStyle='rgba(147,197,253,.14)';c.fillRect(cx-gap/2,cy-PH/2,gap,PH);label(c,'insulator',cx,cy+PH/2+18*s,11*s,'#93c5fd');
   c.fillStyle='#cbd5e1';c.fillRect(cx-gap/2-10*s,cy-PH/2,10*s,PH);c.fillRect(cx+gap/2,cy-PH/2,10*s,PH);
   const n=Math.round(q*7);for(let i=0;i<n;i++){const y=cy-PH/2+12*s+i*20*s;label(c,'+',cx-gap/2-24*s,y,16*s,'#fca5a5');label(c,'−',cx+gap/2+24*s,y,16*s,'#93c5fd')}
   const bx=w*.18;battery(c,bx,cy,s,'9 V');const top=[[bx,cy-52*s],[bx,cy-PH/2-40*s],[cx-gap/2-5*s,cy-PH/2-40*s],[cx-gap/2-5*s,cy-PH/2]],bot=[[cx+gap/2+5*s,cy+PH/2],[cx+gap/2+5*s,cy+PH/2+40*s],[bx,cy+PH/2+40*s],[bx,cy+44*s]];
   pipe(c,top,5*s,'#94a3b8');pipe(c,bot,5*s,'#94a3b8');const I=k<.7?Math.exp(-k*7):0;if(I>.03){flow(c,top,t,I*120*s,20*s,3*s,'#ffd24a');flow(c,bot,t,I*120*s,20*s,3*s,'#ffd24a')}
   label(c,'no current crosses the gap',cx,cy-PH/2-62*s,13*s,'#fff');label(c,q>.97?'charged: energy stored':'charging…',w*.5,h*.8,15*s,q>.97?'#86efac':'#ffd24a')},
 function(c,w,h,t,st,s,dpr){const tau=1.1,T=6*tau,tc=t%(T+1.5);const fn=x=>1-Math.exp(-x/tau);const x0=w*.16,y0=h*.72,W=w*.72,H=150*s;plot(c,x0,y0,W,H,s,fn,T,tc,{tau});
   label(c,'capacitor voltage',x0,y0-H-20*s,11*s,'#cbd5e1','left');label(c,'time →',x0+W,y0+34*s,11*s,'#cbd5e1','right');
   const cy=h*.36,bx=w*.25;battery(c,bx,cy,s*.7,'9 V');resistor(c,w*.5,cy-40*s,s,70*s);capSym(c,w*.75,cy,s,fn(Math.min(tc,T)));pipe(c,[[bx,cy-36*s],[bx,cy-40*s],[w*.5-35*s,cy-40*s]],4*s,'#94a3b8');pipe(c,[[w*.5+35*s,cy-40*s],[w*.75-11*s,cy-40*s],[w*.75-11*s,cy-30*s]],4*s,'#94a3b8');pipe(c,[[w*.75+11*s,cy+30*s],[w*.75+11*s,cy+40*s],[bx,cy+40*s],[bx,cy+31*s]],4*s,'#94a3b8');
   label(c,'R',w*.5,cy-62*s,12*s,'#fff');label(c,'C',w*.75+28*s,cy,12*s,'#fff');label(c,Math.round(fn(Math.min(tc,T))*100)+'% full',w*.5,y0+56*s,16*s,'#ffd24a')},
 function(c,w,h,t,st,s,dpr){const Rk=[1,2.2,4.7,10,22,47][Math.round(dragV(st,w,dpr,.6)*5)],C=100,tau=Rk*1e3*C*1e-6,T=5;if(st.lr!==Rk){st.lr=Rk;st.t0=t}const tc=(t-st.t0)%Math.max(T+1,1);
   const fn=x=>1-Math.exp(-x/tau),x0=w*.16,y0=h*.66,W=w*.72,H=150*s;plot(c,x0,y0,W,H,s,fn,T,tc,{tau});for(let i=0;i<=5;i++){label(c,i+' s',x0+i/5*W,y0+34*s,10*s,'rgba(255,255,255,.5)')}
   label(c,`τ = ${Rk} kΩ × 100 µF = ${tau.toFixed(tau<1?2:1)} s`,w*.5,h*.34,17*s,'#fff');label(c,`full (5τ) after about ${(5*tau).toFixed(tau<1?1:0)} s`,w*.5,h*.34+26*s,13.5*s,'#ffd24a');
   label(c,'↔ drag to change the resistor',w*.5,y0+64*s,12*s,'rgba(255,255,255,.6)')},
 function(c,w,h,t,st,s,dpr){const tau=.9,k=t%7,on=k<1.5,v=on?1:Math.exp(-(k-1.5)/tau),Vled=v*9,b=clamp((Vled-1.8)/7.2,0,1);
   const lx=w*.7,ly=h*.4;c.fillStyle=`rgba(255,80,80,${.15+b*.85})`;c.beginPath();c.arc(lx,ly,22*s,Math.PI,0);c.lineTo(lx+22*s,ly+26*s);c.lineTo(lx-22*s,ly+26*s);c.closePath();c.fill();if(b>.05){c.fillStyle=`rgba(255,90,90,${b*.35})`;c.beginPath();c.arc(lx,ly,60*s*b+10*s,0,7);c.fill()}
   c.strokeStyle='#cbd5e1';c.lineWidth=3*s;c.beginPath();c.moveTo(lx-8*s,ly+26*s);c.lineTo(lx-8*s,ly+56*s);c.moveTo(lx+8*s,ly+26*s);c.lineTo(lx+8*s,ly+56*s);c.stroke();label(c,'LED',lx+40*s,ly,12*s,'#fff','left');
   const X0=w*.3;pipe(c,[[X0-11*s,ly+40*s],[X0-11*s,ly+92*s],[lx+8*s,ly+92*s],[lx+8*s,ly+56*s]],4*s,'#94a3b8');pipe(c,[[X0+11*s,ly+40*s],[X0+11*s,ly+78*s],[lx-8*s,ly+78*s],[lx-8*s,ly+56*s]],4*s,'#94a3b8');capSym(c,X0,ly+10*s,s,v);label(c,'C',X0,ly-36*s,12*s,'#fff');label(c,on?'battery connected':'battery disconnected',w*.5,ly+116*s,12*s,on?'#86efac':'#fca5a5');
   const fn=x=>Math.exp(-x/tau),x0=w*.16,y0=h*.78,W=w*.72,H=110*s;plot(c,x0,y0,W,H,s,fn,5,on?0:k-1.5,{col:'#f87171'});label(c,'voltage while discharging',x0,y0-H-16*s,11*s,'#cbd5e1','left');
   label(c,on?'LED fully on':b>0?'fading…':'below ~1.8 V the LED goes dark',w*.5,y0+30*s,13*s,b>0?'#ffd24a':'rgba(255,255,255,.7)')}
];

const PIC_PEL4={n:'pelec-pcb',box:[.04,.27,.92,.44]};
const PEL_P4=function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_PEL4,[[.48,.46,'electrolytic capacitor',.3,.3],[.81,.17,'safety vent (the cross)',.72,.3],[.25,.22,'circuit board',.25,.765]],'#f6e27f');
  if(t>5){c.globalAlpha=clamp((t-5)/.6,0,1);pill(c,'stripe on the sleeve marks the − lead',w*.5,h*.81,s,'#f6e27f');c.globalAlpha=1}};

/* ----- scene list: titles, narration, timings ----- */
MOTIONS.pelec={topic:'pelec',quiz:'pelec-1',voice:'af_heart',theme:'chalk',audio:'pelec',dur:[13.66, 14.43, 12.05, 13.51, 12.0],scenes:[
{a:"pelec-1",title:"A tank for charge",say:"A capacitor is two metal plates with an insulator between them. Connect a battery, and charge piles up: positive on one plate, negative on the other. No current crosses the gap, but energy is stored, like a small tank.",hold:1500,draw:PEL[0]},
{a:"pelec-2",title:"It fills on a curve",say:"Through a resistor, it doesn't fill instantly. The voltage rises fast at first, then slower and slower. After one time constant, R times C, it's at about sixty three percent. After five time constants, it's basically full.",hold:1500,draw:PEL[1]},
{a:"pelec-3",title:"Change the timing",say:"A bigger resistor, or a bigger capacitor, means a slower fill. Ten kilo-ohms times a hundred microfarads is one second. Drag sideways to change the resistor, and watch the curve stretch.",hold:1500,draw:PEL[2]},
{a:"pelec-4",title:"Fading out",say:"Disconnect the battery, and it drains the same way, so an LED fades out instead of snapping off. Timers and button debouncing use this curve. Camera flashes use capacitors to dump stored energy in a split second.",hold:1500,draw:PEL[3]},
{a:"pelec4",title:"Real capacitors",say:"These blue cans are electrolytic capacitors on a real circuit board. The stripe on the side marks the negative lead. They must go in the right way around, or they can fail, sometimes with a pop.",hold:1200,draw:PEL_P4,pic:PIC_PEL4}
]};
