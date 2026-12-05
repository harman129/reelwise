/* ===== OHM'S LAW + BREAKER ===== */
function loopPath(x0,y0,x1,y1){return[[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]]}
function meter(c,x,y,s,txt,col){c.fillStyle='#0f1420';rr(c,x-52*s,y-20*s,104*s,40*s,10*s);c.fill();c.strokeStyle=col||'#ffd24a';c.lineWidth=2*s;c.stroke();label(c,txt,x,y,15*s,col||'#ffd24a')}
const EMA=[
 function(c,w,h,t,st,s,dpr){const x0=w*.2,x1=w*.8,y0=h*.38,y1=h*.68,P=loopPath(x0,y0,x1,y1);c.strokeStyle='#94a3b8';c.lineWidth=6*s;c.lineJoin='round';c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
   c.fillStyle='#0b1220';c.fillRect(w*.5-50*s,y0-16*s,100*s,32*s);resistor(c,w*.5,y0,s,90*s);battery(c,x0,(y0+y1)/2,s,'12 V');flow(c,[[x0,(y0+y1)/2-44*s],[x0,y0],[w*.5-46*s,y0]],t,50*s,22*s,3.5*s,'#ffd24a');flow(c,[[w*.5+46*s,y0],[x1,y0],[x1,y1],[x0,y1],[x0,(y0+y1)/2+44*s]],t,50*s,22*s,3.5*s,'#ffd24a');
   label(c,'VOLTAGE = the push (volts)',x0+4*s,y0-60*s,12.5*s,'#fca5a5','left');label(c,'RESISTANCE fights flow (ohms)',w*.5,y0+36*s,12.5*s,'#e5e7eb');label(c,'CURRENT = the flow (amps)',w*.5,y1+26*s,12.5*s,'#ffd24a');
   c.fillStyle='rgba(255,255,255,.08)';rr(c,w*.5-110*s,y1+56*s,220*s,48*s,12*s);c.fill();label(c,'V = I × R',w*.5,y1+80*s,24*s,'#fff');
   label(c,'dots show conventional current: + to −',w*.5,y1+124*s,11*s,'rgba(255,255,255,.55)')},
 function(c,w,h,t,st,s,dpr){const R=Math.round(lerp(1,24,dragV(st,w,dpr,(6-1)/23))),I=12/R;const x0=w*.2,x1=w*.8,y0=h*.38,y1=h*.66,P=loopPath(x0,y0,x1,y1);
   c.strokeStyle='#94a3b8';c.lineWidth=6*s;c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.fillStyle='#0b1220';c.fillRect(w*.5-50*s,y0-16*s,100*s,32*s);
   const pw=12*I;resistor(c,w*.5,y0,s,90*s,clamp(pw/144,0,1));if(pw>40){c.fillStyle=`rgba(255,120,40,${clamp(pw/144,0,1)*.35})`;c.beginPath();c.arc(w*.5,y0,50*s,0,7);c.fill()}
   battery(c,x0,(y0+y1)/2,s,'12 V');const sp=I*22*s;flow(c,[[x0,(y0+y1)/2-44*s],[x0,y0],[w*.5-46*s,y0]],t,sp,22*s,3.5*s,'#ffd24a');flow(c,[[w*.5+46*s,y0],[x1,y0],[x1,y1],[x0,y1],[x0,(y0+y1)/2+44*s]],t,sp,22*s,3.5*s,'#ffd24a');
   label(c,R+' Ω',w*.5,y0-30*s,15*s,'#fff');meter(c,x1,(y0+y1)/2,s,I.toFixed(I<1?2:1)+' A');
   label(c,`12 V ÷ ${R} Ω = ${I.toFixed(I<1?2:1)} A`,w*.5,y1+40*s,17*s,'#fff');label(c,`heat in resistor: ${Math.round(pw)} W`,w*.5,y1+64*s,12.5*s,'#fdba74');label(c,'↔ drag to change the resistance',w*.5,y1+88*s,12*s,'rgba(255,255,255,.6)')},
 function(c,w,h,t,st,s,dpr){const ox=w*.2,hx=w*.7,y0=h*.42,y1=h*.6;c.fillStyle='#e5e7eb';rr(c,ox-34*s,y0-20*s,68*s,110*s,10*s);c.fill();c.fillStyle='#111';[[-10,15],[10,15],[-10,60],[10,60]].forEach(([dx,dy])=>c.fillRect(ox+dx*s-3*s,y0+dy*s,6*s,14*s));label(c,'120 V outlet',ox,y0+108*s,11*s,'#cbd5e1');
   const wire1=[[ox+34*s,y0+22*s],[hx-60*s,y0+22*s]],wire2=[[hx-60*s,y0+62*s],[ox+34*s,y0+62*s]];pipe(c,wire1,6*s,'#94a3b8');pipe(c,wire2,6*s,'#94a3b8');
   const off=Math.sin(t*Math.PI*2*.8)*14*s;[wire1,wire2].forEach((wp,j)=>{for(let i=0;i<8;i++){const x=lerp(wp[0][0],wp[1][0],(i+.5)/8)+(j?-off:off);c.fillStyle='#ffd24a';c.beginPath();c.arc(x,wp[0][1],3.2*s,0,7);c.fill()}});
   c.fillStyle='#1f2937';rr(c,hx-60*s,y0-10*s,120*s,100*s,12*s);c.fill();c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2*s;c.stroke();for(let i=0;i<4;i++){c.strokeStyle=`rgb(255,${100+Math.round(40*Math.sin(t*3+i))},40)`;c.lineWidth=4*s;c.beginPath();c.moveTo(hx-44*s,y0+12*s+i*20*s);for(let k=0;k<=8;k++)c.lineTo(hx-44*s+k*11*s,y0+12*s+i*20*s+(k%2?-5:5)*s);c.stroke()}
   label(c,'1,500 W heater',hx,y0+104*s,11*s,'#cbd5e1');meter(c,w*.45,y0-50*s,s,'12.5 A');label(c,'charge rocks back and forth (shown slowed: really 60×/s)',w*.5,y1+70*s,11*s,'rgba(255,255,255,.6)');
   c.fillStyle='rgba(255,255,255,.08)';rr(c,w*.5-140*s,y1+86*s,280*s,48*s,12*s);c.fill();label(c,'1,500 W ÷ 120 V = 12.5 A',w*.5,y1+110*s,19*s,'#fff');label(c,'P = V × I',w*.5,y1+150*s,15*s,'#ffd24a')},
 function(c,w,h,t,st,s,dpr){const AP=[['Heater',1500],['Kettle',1200],['Lamp',60],['Laptop',90]];st.on=st.on||[0,0,0,0];if(st.trip==null)st.trip=false;st.heat=st.heat||0;
   const bx=w*.16,by=h*.42,gx=w*.62,gy0=h*.36,gh=46*s;
   if(tapEdge(st)){st.user=1;const X=st.px*dpr,Y=st.py*dpr;if(Math.abs(X-bx)<40*s&&Math.abs(Y-by)<56*s){st.trip=false;st.heat=0}else AP.forEach((a,i)=>{const y=gy0+i*(gh+10*s);if(X>gx-80*s&&X<gx+80*s&&Y>y&&Y<y+gh)st.on[i]^=1})}
   if(!st.user){const k=t%20;st.on=[k>1.5?1:0,k>5?1:0,0,0];if(k<.1){st.trip=false;st.heat=0}}
   const watts=st.trip?0:AP.reduce((a,p,i)=>a+(st.on[i]?p[1]:0),0),I=watts/120;st.heat=clamp(st.heat+st.dt*((I>15?(I-15)/22:0)-(I<=15?.3:0)),0,1.2);if(st.heat>=1&&!st.trip){st.trip=true}
   c.fillStyle='#1e293b';rr(c,bx-40*s,by-56*s,80*s,112*s,10*s);c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;c.stroke();c.fillStyle=st.trip?'#ef4444':'#22c55e';rr(c,bx-12*s,by+(st.trip?4:-34)*s,24*s,30*s,4*s);c.fill();
   label(c,'15 A',bx,by+40*s,13*s,'#fff');label(c,st.trip?'TRIPPED':'ON',bx,by-70*s,13*s,st.trip?'#fca5a5':'#86efac');label(c,'tap to reset',bx,by+72*s,10.5*s,'rgba(255,255,255,.55)');
   const hc=clamp(st.heat,0,1),wireCol=`rgb(${Math.round(lerp(148,255,hc))},${Math.round(lerp(163,80,hc))},${Math.round(lerp(184,40,hc))})`;const wp=[[bx+40*s,by-20*s],[gx-100*s,by-20*s],[gx-100*s,gy0+20*s],[gx-80*s,gy0+20*s]];pipe(c,wp,7*s,wireCol);
   if(I>0)flow(c,wp,t,Math.min(I,25)*5*s,18*s,3*s,'#ffd24a');
   AP.forEach((a,i)=>{const y=gy0+i*(gh+10*s),on=st.on[i],pow=on&&!st.trip;c.fillStyle=pow?'rgba(255,210,74,.22)':'rgba(255,255,255,.07)';rr(c,gx-80*s,y,160*s,gh,10*s);c.fill();c.strokeStyle=on?'#ffd24a':'rgba(255,255,255,.25)';c.lineWidth=2*s;c.stroke();
     label(c,a[0],gx-66*s,y+gh/2,13*s,'#fff','left');label(c,(on?'ON · ':'')+a[1]+' W',gx+70*s,y+gh/2,12*s,on?'#ffd24a':'rgba(255,255,255,.6)','right')});
   const ty=gy0+4*(gh+10*s)+16*s;meter(c,w*.5,ty+10*s,s,I.toFixed(1)+' A',I>15?'#f87171':'#ffd24a');
   label(c,st.trip?'Breaker tripped to protect the wire.':I>15?'Over 15 A: the wire is heating up…':'Under 15 A: safe',w*.5,ty+46*s,13.5*s,st.trip?'#fca5a5':I>15?'#fdba74':'#86efac');label(c,'tap appliances to plug them in',w*.5,ty+68*s,11.5*s,'rgba(255,255,255,.6)')}
];

const PIC_EMA4={n:'emath-panel',box:[.03,.22,.6,.56]};
const EMA_P4=function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_EMA4,[[.22,.09,'wires to each circuit',.8,.34],[.28,.355,'main breaker',.8,.42],[.27,.50,'circuit breakers',.8,.5]],'#9ec5ff');
  if(t>4.5){c.globalAlpha=clamp((t-4.5)/.6,0,1);pill(c,'15 on the handle = 15 A limit',w*.5,h*.8,s,'#9ec5ff');pill(c,'⚠ never open a live panel',w*.5,h*.84,s,'#ff8a80');c.globalAlpha=1}};

/* ----- scene list: titles, narration, timings ----- */
MOTIONS.emath={topic:'emath',quiz:'emath-1',voice:'af_bella',theme:'blue',audio:'emath',dur:[13.66, 13.32, 15.6, 17.26, 14.35],scenes:[
{a:"emath-1",title:"Push, flow, and resistance",say:"Voltage is the push. Current is how much charge actually flows, measured in amps. Resistance is what fights that flow, measured in ohms. Ohm's law ties them together: volts equals amps times ohms.",hold:1500,draw:EMA[0]},
{a:"emath-2",title:"Ohm's law in action",say:"Here's a twelve volt battery and a resistor. Twelve volts across six ohms pushes two amps. Lower the resistance, and more current flows. Raise it, and less flows. Drag sideways to change the resistance.",hold:1500,draw:EMA[1]},
{a:"emath-3",title:"Watts: volts times amps",say:"Power, in watts, is volts times amps. A fifteen hundred watt heater on a hundred and twenty volt outlet pulls twelve and a half amps. Household power is alternating current, so the charge actually rocks back and forth, sixty times a second.",hold:1500,draw:EMA[2]},
{a:"emath-4",title:"Why the breaker trips",say:"A fifteen amp breaker protects the wire, not your appliances. Add a twelve hundred watt kettle to that heater, and you're pulling twenty two and a half amps. The wire heats up, and after a few seconds, the breaker trips. Tap the appliances to plug them in, and tap the breaker to reset it.",hold:1500,draw:EMA[3]},
{a:"emath4",title:"Inside a real panel",say:"Here's what this looks like in a house. Each breaker in the panel protects one circuit, and the number on its handle, like fifteen or twenty, is the current it allows. Never open a live panel. That's a job for a licensed electrician.",hold:1200,draw:EMA_P4,pic:PIC_EMA4}
]};
