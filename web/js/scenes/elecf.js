/* ===== ELECTRICITY FUNDAMENTALS: electrons crawl, energy flies ===== */
(()=>{
const CU='#d97706',CUL='#f59e0b',EL='#7dd3fc',WH='#ffffff',MU='#ddd6fe',YL='#fde047',WA='#60a5fa';
const P1={n:'elecf-cable',box:[.03,.3,.94,.37],kb:1};
const R=i=>{const v=Math.sin(i*78.233+12.9898)*43758.5453;return v-Math.floor(v)};
function wire(c,x0,x1,y,hh,s){const g=c.createLinearGradient(0,y-hh,0,y+hh);g.addColorStop(0,'#fbbf24');g.addColorStop(.5,CU);g.addColorStop(1,'#92400e');c.fillStyle=g;rr(c,x0,y-hh,x1-x0,2*hh,hh*.4);c.fill()}
function bulb(c,x,y,s,on){c.fillStyle=on?`rgba(253,224,71,${on})`:'rgba(255,255,255,.12)';if(on){c.shadowColor=YL;c.shadowBlur=30*s*on}c.beginPath();c.arc(x,y-14*s,16*s,0,7);c.fill();c.shadowBlur=0;c.strokeStyle='#e5e7eb';c.lineWidth=2*s;c.stroke();c.fillStyle='#9ca3af';c.fillRect(x-8*s,y,16*s,12*s)}
function snail(c,x,y,s,t){c.fillStyle='#a3e635';c.beginPath();c.ellipse(x,y,22*s,6*s,0,0,7);c.fill();c.fillRect(x+14*s,y-14*s,3*s,12*s);c.fillRect(x+19*s,y-12*s,3*s,10*s);c.fillStyle='#b45309';c.beginPath();c.arc(x-4*s,y-10*s,12*s,0,7);c.fill();c.strokeStyle='#fde68a';c.lineWidth=2*s;c.beginPath();c.arc(x-4*s,y-10*s,7*s,0,5);c.stroke()}
const D=[
 /* 1 · photo */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P1,[[.8,.21,'copper: packed with free electrons',.6,.735],[.37,.52,'plastic insulation',.24,.775]],YL);label(c,'flip a switch → light, instantly. So electrons race?',w*.5,h*.815,12*s,MU)},
 /* 2 · how slow? (interactive current) */
 function(c,w,h,t,st,s,dpr){const I=st.touched?Math.round(dragV(st,w,dpr,.5)*20):10,vmm=I/34.04,PPM=120*s,x0=w*.06,x1=w*.94,y=h*.47,hh=34*s,L=x1-x0;
   if(st.off==null)st.off=0;st.off+=(st.dt||0)*vmm*PPM;
   wire(c,x0,x1,y,hh,s);c.save();c.beginPath();c.rect(x0,y-hh,L,2*hh);c.clip();
   for(let i=0;i<46;i++){const bx=R(i)*L,by=(R(i+50)-.5)*1.6*hh,jx=Math.sin(t*17+i*3)*4*s+Math.sin(t*29+i)*3*s,jy=Math.cos(t*23+i*2)*4*s,x=x0+((bx-st.off)%L+L)%L+jx;c.fillStyle=i===7?'#f472b6':EL;c.beginPath();c.arc(x,y+by+jy,(i===7?5:3.6)*s,0,7);c.fill()}c.restore();
   const sx=x0+((t*1*PPM)%(L+60*s))-30*s;snail(c,sx,h*.37,s,t);label(c,'snail ≈ 1 mm/s',w*.5,h*.33,11*s,'#bef264');
   c.strokeStyle=WH;c.lineWidth=2*s;c.beginPath();c.moveTo(x0,y+hh+14*s);c.lineTo(x0+PPM,y+hh+14*s);c.moveTo(x0,y+hh+9*s);c.lineTo(x0,y+hh+19*s);c.moveTo(x0+PPM,y+hh+9*s);c.lineTo(x0+PPM,y+hh+19*s);c.stroke();label(c,'1 mm (zoomed in)',x0+PPM/2,y+hh+30*s,10.5*s,MU);
   arrow(c,w*.62,y+hh+16*s,w*.92,y+hh+16*s,YL,2.5*s);label(c,'current →',w*.77,y+hh+30*s,10.5*s,YL);
   label(c,`${I} A in a 2.5 mm² copper wire`,w*.5,h*.62,14*s,WH);label(c,I?`electrons drift ≈ ${vmm.toFixed(2)} mm/s (← against the current)`:'no current: electrons just jiggle',w*.5,h*.655,13.5*s,EL);
   if(I)label(c,`1 metre would take ≈ ${Math.round(1000/vmm/60)} minutes`,w*.5,h*.69,13.5*s,YL);
   label(c,'v = I ÷ (n·A·e) · copper: n ≈ 8.5×10²⁸ free electrons per m³',w*.5,h*.73,11*s,MU);label(c,'↔ drag to change the current',w*.5,h*.765,11*s,'rgba(255,255,255,.6)')},
 /* 3 · the push travels fast */
 function(c,w,h,t,st,s){const ph=t%6,on=ph>1.5,y1=h*.42,hx0=w*.12,hx1=w*.86;
   c.fillStyle='#64748b';rr(c,hx0-30*s,y1-16*s,30*s,32*s,4*s);c.fill();c.fillStyle=on?'#22c55e':'#ef4444';c.beginPath();c.arc(hx0-15*s,y1-22*s,7*s,0,7);c.fill();label(c,on?'tap open':'tap shut',hx0-15*s,y1+30*s,10.5*s,MU);
   c.fillStyle='rgba(34,197,94,.25)';rr(c,hx0,y1-11*s,hx1-hx0,22*s,11*s);c.fill();const sh=on?Math.min(ph-1.5,4)*14*s:0;
   for(let i=0;i<26;i++){const x=hx0+((i*(hx1-hx0)/26+sh)%(hx1-hx0));c.fillStyle=WA;c.beginPath();c.arc(x,y1,7*s,0,7);c.fill()}
   if(on)for(let i=0;i<10;i++){const f=((ph*1.3+i/10)%1);c.fillStyle=`rgba(96,165,250,${1-f})`;c.beginPath();c.arc(hx1+f*40*s,y1+f*f*40*s+(i%3-1)*5*s,3.5*s,0,7);c.fill()}
   label(c,'a hose already full: water comes out the far end at once',w*.5,h*.48,12*s,MU);
   const y2=h*.62,cx0=w*.14,cx1=w*.82;c.fillStyle='#334155';rr(c,cx0-22*s,y2-26*s,30*s,52*s,5*s);c.fill();label(c,'+',cx0-7*s,y2-14*s,14*s,'#fca5a5');label(c,'−',cx0-7*s,y2+14*s,14*s,'#93c5fd');
   wire(c,cx0+8*s,cx1,y2-20*s,4*s,s);wire(c,cx0+8*s,cx1,y2+20*s,4*s,s);c.strokeStyle=CUL;c.lineWidth=8*s;c.beginPath();c.moveTo(cx1,y2-20*s);c.lineTo(cx1,y2+20*s);c.stroke();
   const swx=cx0+40*s;c.fillStyle='#0b1020';c.fillRect(swx,y2-26*s,30*s,12*s);c.strokeStyle='#e5e7eb';c.lineWidth=3*s;c.beginPath();c.moveTo(swx,y2-20*s);c.lineTo(swx+30*s,on?y2-20*s:y2-38*s);c.stroke();
   const fr=on?clamp((ph-1.5)/.35,0,1):0;if(on&&fr<1){const fx=lerp(swx+30*s,cx1,fr);c.fillStyle=YL;c.shadowColor=YL;c.shadowBlur=16*s;c.beginPath();c.arc(fx,y2-20*s,6*s,0,7);c.fill();c.beginPath();c.arc(lerp(cx0+8*s,cx1,fr),y2+20*s,6*s,0,7);c.fill();c.shadowBlur=0}
   bulb(c,cx1+22*s,y2-6*s,s,fr>=1?1:0);const ex=swx+60*s+(on?Math.min(ph-1.5,4)*.6*s:0);c.fillStyle='#f472b6';c.beginPath();c.arc(ex,y2-20*s,4.5*s,0,7);c.fill();label(c,'this electron barely moves',ex,y2-40*s,10.5*s,'#f9a8d4','left');
   label(c,'the push (the electric field) races down the wire',w*.5,h*.72,12.5*s,YL);label(c,'at a large fraction of the speed of light',w*.5,h*.75,12*s,MU)},
 /* 4 · AC: going nowhere */
 function(c,w,h,t,st,s){const x0=w*.06,x1=w*.94,y=h*.43,hh=30*s,L=x1-x0,A=26*s,ph=Math.sin(t*Math.PI*.7);
   wire(c,x0,x1,y,hh,s);c.save();c.beginPath();c.rect(x0,y-hh,L,2*hh);c.clip();for(let i=0;i<40;i++){const x=x0+R(i)*L+ph*A,yy=y+(R(i+9)-.5)*1.5*hh;c.fillStyle=i===5?'#f472b6':EL;c.beginPath();c.arc(x,yy,(i===5?5:3.6)*s,0,7);c.fill()}c.restore();
   arrow(c,w*.5-40*s*ph,y+hh+18*s,w*.5+40*s*ph,y+hh+18*s,YL,2.5*s);
   const gx=w*.1,gy=h*.6,gw=w*.8,ga=30*s;c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1*s;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx+gw,gy);c.stroke();c.strokeStyle=YL;c.lineWidth=2.5*s;c.beginPath();for(let i=0;i<=100;i++){const X=gx+i/100*gw,Y=gy-Math.sin((i/100)*4*Math.PI)*ga;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke();
   const cu=((t*.35)%1);c.fillStyle='#f472b6';c.beginPath();c.arc(gx+cu*gw,gy-Math.sin(cu*4*Math.PI)*ga,6*s,0,7);c.fill();
   bulb(c,w*.86,h*.33,s,.65+.35*Math.abs(ph));
   label(c,'alternating current: back and forth',w*.5,h*.69,14*s,WH);label(c,'50 or 60 times a second, depending on the country',w*.5,h*.725,12.5*s,MU);label(c,'slowed down a lot here · energy still flows to the bulb',w*.5,h*.76,11*s,'rgba(255,255,255,.6)')}
];
MOTIONS.elecf={topic:'elecf',quiz:'elecf-1',voice:'bf_emma',audio:'elecf',dur:[11.35, 15.19, 13.66, 12.41],scenes:[
{title:"Faster than a snail?",say:"Flip a switch, and the light comes on instantly. So electrons must race through the wire, right? Actually, inside copper like this, they crawl. In a typical household wire, they drift along slower than a snail.",hold:1500,draw:D[0],pic:P1},
{title:"How slow?",say:"With ten amps flowing through a copper wire two and a half square millimetres thick, the electrons drift at about a third of a millimetre per second. To cover one metre would take nearly an hour. They jiggle around fast, but their overall drift is slow. Drag to change the current.",hold:1500,draw:D[1]},
{title:"The push travels fast",say:"So why is the light instant? Because the wire is already full of electrons, like a hose that's already full of water. Flip the switch, and the electric field travels down the wire at a large fraction of the speed of light, pushing every electron at once.",hold:1500,draw:D[2]},
{title:"AC: going nowhere",say:"And with the alternating current in your walls, the electrons hardly travel at all. They rock back and forth fifty or sixty times a second, depending on where you live. Energy flows to the bulb, while the electrons just wiggle in place.",hold:1500,draw:D[3]}
]};
})();
