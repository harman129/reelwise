/* ===== shared helpers for new reels ===== */
const lerp=(a,b,f)=>a+(b-a)*f,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function dragV(st,w,dpr,def){if(st.px!=null&&st.touched)st.v=clamp(st.px*dpr/w,0,1);return st.v==null?def:st.v}
function tapEdge(st){const e=st.down&&!st.wd;st.wd=st.down;return e}
function arrow(c,x0,y0,x1,y1,col,lw){const a=Math.atan2(y1-y0,x1-x0),hl=lw*3.2;c.strokeStyle=col;c.fillStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1-Math.cos(a)*hl*.6,y1-Math.sin(a)*hl*.6);c.stroke();c.beginPath();c.moveTo(x1,y1);c.lineTo(x1-Math.cos(a-.45)*hl,y1-Math.sin(a-.45)*hl);c.lineTo(x1-Math.cos(a+.45)*hl,y1-Math.sin(a+.45)*hl);c.closePath();c.fill()}
function bubble(c,x,y,r,sq,s){c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=1.6*s;c.beginPath();c.ellipse(x,y,r*sq,r/sq,0,0,7);c.stroke();c.fillStyle='rgba(255,255,255,.18)';c.fill()}

/* ===== HYDRAULICS: air + bleeding ===== */
const HYD_AIR=function(c,w,h,t,st,s,dpr){if(tapEdge(st))st.k=t;const ph=st.k!=null?t-st.k:(t%3.2);
  const cy=h*.55,top=cy-40*s,bot=cy+120*s,cw=74*s;
  [[w*.28,false],[w*.72,true]].forEach(([x,air])=>{const sag=air?10*s*(1-Math.exp(-ph*2)):0,b=air?20*s*Math.exp(-ph*1.1)*Math.sin(ph*8):1.5*s*Math.exp(-ph*4)*Math.sin(ph*22),py=cy+sag+b;
    c.fillStyle=AMB;c.fillRect(x-cw/2+2*s,py,cw-4*s,bot-py);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2.5*s;c.strokeRect(x-cw/2,top,cw,bot-top);
    if(air){const rng=mulberry(5),sq=clamp(1+b/(24*s)-sag/(60*s),.55,1.5);for(let i=0;i<11;i++){const bx=x-cw/2+12*s+rng()*(cw-24*s),by=py+14*s+rng()*(bot-py-26*s);bubble(c,bx,by,(4+rng()*5)*s,sq,s)}}
    c.fillStyle=C.steel;c.fillRect(x-cw/2,py-8*s,cw,8*s);c.fillRect(x-8*s,py-70*s,16*s,62*s);c.fillStyle='#64748b';rr(c,x-50*s,py-102*s,100*s,32*s,5*s);c.fill();label(c,'load',x,py-86*s,11*s,'#fff');
    label(c,air?'with air: spongy':'no air: solid',x,bot+26*s,14*s,air?'#fca5a5':'#86efac');label(c,air?'bounces and sinks':'barely moves',x,bot+46*s,12*s,'rgba(255,255,255,.7)')});
  label(c,'tap to drop the load again',w*.5,bot+80*s,12*s,'rgba(255,255,255,.6)')};

const HYD_BLEED=function(c,w,h,t,st,s,dpr){const P=5,cyc=Math.floor(t/P),done=cyc>=5,ph=(t%P)/P,pos=done?0:(ph<.5?ph*2:2-ph*2);
  const cy=h*.5,by0=cy-120*s,b0=w*.1,b1=w*.62,r=22*s,xp=b0+12*s+pos*(b1-b0-50*s);
  const left=Math.max(0,12-cyc*3);
  c.fillStyle=AMB;c.fillRect(b0+2*s,by0-r+2*s,b1-b0-4*s,2*r-4*s);
  const rng=mulberry(9);for(let i=0;i<left;i++){const fx=rng(),bx=b0+14*s+fx*(b1-b0-34*s);bubble(c,bx,by0-r+7*s+rng()*4*s,(3+rng()*3)*s,1,s)}
  c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=2.5*s;c.strokeRect(b0,by0-r,b1-b0,2*r);c.fillStyle=C.steel;c.fillRect(xp,by0-r+2*s,10*s,2*r-4*s);c.fillRect(xp+10*s,by0-6*s,b1-xp+30*s,12*s);
  c.fillStyle='#facc15';c.fillRect(b0+30*s,by0-r-8*s,10*s,8*s);label(c,'bleed point (if fitted)',b0+44*s,by0-r-16*s,10.5*s,'#fde68a','left');
  arrow(c,b1+44*s,by0+4*s,b1+44*s,by0-r-6*s,'rgba(255,255,255,.7)',2*s);label(c,'air rises to',b1+50*s,by0+16*s,10.5*s,'#fff','left');label(c,'the high point',b1+50*s,by0+30*s,10.5*s,'#fff','left');
  const vx=w*.3,vy=cy+10*s;boxL(c,vx,vy,70*s,34*s,'VALVE','#334155',s);
  const hA=[[b0+14*s,by0+r],[b0+14*s,vy],[vx-35*s,vy]],hB=[[b1-14*s,by0+r],[b1-14*s,vy-8*s],[vx+35*s,vy-8*s]];pipe(c,hA,9*s,AMB);pipe(c,hB,9*s,AMB);
  const tx=w*.74,ty=cy+120*s,tw=120*s,th=80*s;const lvl=ty-th/2+14*s+(done?6*s:Math.min(cyc,5)*1.2*s);
  const ret=[[vx,vy+17*s],[vx,cy+70*s],[tx-30*s,cy+70*s],[tx-30*s,ty+th/2-12*s]];pipe(c,ret,9*s,AMB);
  c.fillStyle='#1e293b';rr(c,tx-tw/2,ty-th/2,tw,th,8*s);c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;c.stroke();c.fillStyle=AMB+'cc';c.fillRect(tx-tw/2+3*s,lvl,tw-6*s,ty+th/2-3*s-lvl);label(c,'TANK',tx+30*s,ty+20*s,11*s,'#fff');
  c.fillStyle='#94a3b8';rr(c,tx+10*s,ty-th/2-14*s,22*s,14*s,4*s);c.fill();label(c,'breather',tx+38*s,ty-th/2-8*s,10.5*s,'#cbd5e1','left');
  if(!done&&cyc<4){const path=[[b1-14*s,by0+r],[b1-14*s,vy-8*s],[vx+35*s,vy-8*s],[vx,vy+17*s],[vx,cy+70*s],[tx-30*s,cy+70*s],[tx-30*s,ty+th/2-12*s],[tx+21*s,lvl],[tx+21*s,ty-th/2-14*s]];const L=plen(path);
    for(let k=0;k<3;k++){const f=((ph+k*.18)%1);const q=along(path,f*L);bubble(c,q[0],q[1],4*s,1,s)}
    const puff=(ph*3)%1;if(puff<.35){c.strokeStyle=`rgba(255,255,255,${.7-puff*2})`;c.lineWidth=1.5*s;c.beginPath();c.arc(tx+21*s,ty-th/2-22*s-puff*30*s,4*s+puff*14*s,0,7);c.stroke()}}
  label(c,done?'Clear oil. Now top up the tank.':`cycle ${cyc+1} of 5 · low idle · slow, full strokes`,w*.5,ty+th/2+30*s,13.5*s,done?'#86efac':'#fff');
  label(c,done?'(the air was taking up space)':`${left} bubbles left in the cylinder`,w*.5,ty+th/2+50*s,12*s,'rgba(255,255,255,.7)');
  if(done)drip(c,tx-tw/2-34*s,ty,.55*s,t,{wave:true,happy:true})};

/* ===== DIESEL FOUR-STROKE ===== */
const STROKES=['INTAKE','COMPRESSION','POWER','EXHAUST'];
function diesel(c,w,h,th,s,opt){opt=opt||{};const cx=w*.42,crankY=h*.68,r=40*s,l=115*s,bore=110*s,pistH=44*s;
  const cyc=((th%(4*Math.PI))+4*Math.PI)%(4*Math.PI),stroke=Math.floor(cyc/Math.PI),sin=Math.sin(th),cos=Math.cos(th);
  const pinY=crankY-(r*cos+Math.sqrt(l*l-r*r*sin*sin)),topY=pinY-pistH/2,topTDC=crankY-(r+l)-pistH/2,clear=7*s,y0=topTDC-clear,botBDC=crankY-(l-r)+pistH/2;
  const V=(topY-y0),Vmax=(topTDC+2*r-y0);/* chamber height ~ volume */
  const lift=(a,b)=>cyc>a&&cyc<b?Math.sin((cyc-a)/(b-a)*Math.PI)*12*s:0;const li=lift(0,Math.PI),le=lift(3*Math.PI,4*Math.PI);
  /* gas */
  let gas,temp=20;const ratio=Vmax/Math.max(V,1);
  if(stroke===0){gas='rgba(147,197,253,.45)'}else if(stroke===1){temp=Math.round((293*Math.pow(ratio,.4))-273);const f=clamp((temp-20)/520,0,1);gas=`rgba(${Math.round(lerp(147,251,f))},${Math.round(lerp(197,146,f))},${Math.round(lerp(253,60,f))},.6)`}
  else if(stroke===2){const f=clamp((cyc-2*Math.PI)/Math.PI,0,1);gas=`rgba(255,${Math.round(lerp(200,120,f))},${Math.round(lerp(60,40,f))},${lerp(.95,.55,f)})`;temp=Math.round(lerp(1800,600,f))}
  else{gas='rgba(120,113,108,.55)';temp=450}
  if(cyc>2*Math.PI-.3&&cyc<2*Math.PI)temp=Math.round((293*Math.pow(ratio,.4))-273);
  c.fillStyle=gas;c.fillRect(cx-bore/2,y0,bore,topY-y0);
  /* block + head */
  c.fillStyle='#475569';c.fillRect(cx-bore/2-18*s,y0,18*s,botBDC-y0);c.fillRect(cx+bore/2,y0,18*s,botBDC-y0);
  c.fillStyle='#64748b';rr(c,cx-bore/2-40*s,y0-46*s,bore+80*s,46*s,6*s);c.fill();
  /* ports */
  c.fillStyle=stroke===0?'rgba(147,197,253,.8)':'#1e293b';c.fillRect(cx-bore/2-40*s,y0-34*s,42*s,18*s);c.fillStyle=stroke===3?'rgba(120,113,108,.9)':'#1e293b';c.fillRect(cx+bore/2-2*s,y0-34*s,42*s,18*s);
  label(c,'air in',cx-bore/2-46*s,y0-25*s,11*s,'#93c5fd','right');label(c,'exhaust out',cx+bore/2+46*s,y0-25*s,11*s,'#d6d3d1','left');
  /* valves */
  [[cx-28*s,li,'#93c5fd'],[cx+28*s,le,'#d6d3d1']].forEach(([x,L,col])=>{c.strokeStyle='#e5e7eb';c.lineWidth=5*s;c.beginPath();c.moveTo(x,y0-60*s+L);c.lineTo(x,y0+L);c.stroke();c.fillStyle='#e5e7eb';c.beginPath();c.moveTo(x-15*s,y0+L);c.lineTo(x+15*s,y0+L);c.lineTo(x+5*s,y0-6*s+L);c.lineTo(x-5*s,y0-6*s+L);c.closePath();c.fill();
    c.strokeStyle='#facc15';c.lineWidth=2*s;c.beginPath();for(let i=0;i<=6;i++){c.lineTo(x+(i%2?-7:7)*s,y0-60*s+L-i*3*s)}c.stroke()});
  label(c,'intake valve',cx-28*s,y0-76*s,10*s,'#93c5fd');label(c,'exhaust valve',cx+28*s,y0-90*s,10*s,'#d6d3d1');
  /* injector + spray */
  c.fillStyle='#cbd5e1';c.fillRect(cx-5*s,y0-58*s,10*s,58*s);label(c,'injector',cx+70*s,y0-56*s,10*s,'#e5e7eb','left');c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1*s;c.beginPath();c.moveTo(cx+68*s,y0-56*s);c.lineTo(cx+6*s,y0-50*s);c.stroke();
  const inj=cyc>2*Math.PI-.28&&cyc<2*Math.PI+.12;if(inj){for(let i=0;i<26;i++){const a=Math.PI/2+(i%2?1:-1)*(.35+(i%5)*.12),d=(4+((i*37+Math.floor(th*60))%14))*s;c.fillStyle='#fde047';c.beginPath();c.arc(cx+Math.cos(a)*d*1.6,y0+2*s+Math.sin(a)*d,1.6*s,0,7);c.fill()}}
  if(stroke===2&&cyc<2*Math.PI+.9){const f=1-(cyc-2*Math.PI)/.9;c.fillStyle=`rgba(255,240,150,${.55*f})`;c.beginPath();c.arc(cx,y0+8*s,30*s*(1.4-f*.4),0,7);c.fill()}
  if(stroke===0)for(let i=0;i<6;i++){const f=((th*1.5+i/6)%1);c.fillStyle='rgba(219,234,254,.9)';c.beginPath();c.arc(cx-bore/2-30*s+f*50*s,y0-25*s+f*(30*s),2.2*s,0,7);c.fill()}
  if(stroke===3)for(let i=0;i<6;i++){const f=((th*1.5+i/6)%1);c.fillStyle='rgba(231,229,228,.9)';c.beginPath();c.arc(cx+20*s+f*50*s,y0+10*s-f*35*s,2.2*s,0,7);c.fill()}
  /* piston + rod + crank */
  c.fillStyle='#cbd5e1';c.fillRect(cx-bore/2+1*s,topY,bore-2*s,pistH);c.fillStyle='#475569';[6,13,20].forEach(d=>c.fillRect(cx-bore/2+1*s,topY+d*s,bore-2*s,2.5*s));
  const pin=[cx+r*sin,crankY-r*cos];c.strokeStyle='#94a3b8';c.lineWidth=12*s;c.lineCap='round';c.beginPath();c.moveTo(cx,pinY);c.lineTo(pin[0],pin[1]);c.stroke();
  c.fillStyle='#334155';c.beginPath();c.arc(cx,crankY,r+18*s,0,7);c.fill();c.fillStyle='#64748b';c.beginPath();c.arc(cx-r*sin*.9,crankY+r*cos*.9,26*s,0,7);c.fill();
  c.fillStyle='#e5e7eb';c.beginPath();c.arc(pin[0],pin[1],8*s,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(cx,crankY,6*s,0,7);c.fill();c.beginPath();c.arc(cx,pinY,4*s,0,7);c.fill();
  label(c,'crankshaft',cx+r+28*s,crankY+20*s,10.5*s,'#cbd5e1','left');
  /* side panel */
  const px=w*.82;STROKES.forEach((n,i)=>{const on=i===stroke,y=h*.34+i*34*s;c.fillStyle=on?(i===2?'#f97316':'#ffd24a'):'rgba(255,255,255,.08)';rr(c,px-58*s,y,116*s,26*s,8*s);c.fill();label(c,n,px,y+13*s,11.5*s,on?'#16130a':'rgba(255,255,255,.55)')});
  if(opt.temp){const y=h*.34+4*34*s+10*s;label(c,'air temperature',px,y,11*s,'#cbd5e1');label(c,temp+' °C',px,y+22*s,18*s,temp>400?'#fb923c':'#fff')}
  if(opt.deg){const y=h*.34+4*34*s+(opt.temp?60:10)*s;label(c,'crank: '+Math.round(cyc*180/Math.PI)+'°',px,y,12*s,'rgba(255,255,255,.75)')}
  return stroke}
const ENG=[
 function(c,w,h,t,st,s,dpr){diesel(c,w,h,t*1.6,s,{deg:true});label(c,'two crank turns = one full cycle',w*.42,h*.86,12.5*s,'rgba(255,255,255,.7)')},
 function(c,w,h,t,st,s,dpr){const th=(t*.75)%(2*Math.PI);diesel(c,w,h,th,s,{temp:true,deg:true});label(c,'~16 : 1 compression',w*.42,h*.86,12.5*s,'rgba(255,255,255,.75)')},
 function(c,w,h,t,st,s,dpr){const th=2*Math.PI-.5+((t*.55)%(Math.PI+.6));diesel(c,w,h,th,s,{temp:true,deg:true});label(c,'fuel injected near the top → self-ignites',w*.42,h*.86,12.5*s,'#fdba74')},
 function(c,w,h,t,st,s,dpr){const rpm=Math.round(lerp(300,2200,dragV(st,w,dpr,.15)));const vis=rpm/60*Math.PI*2*(rpm>600?.25:.5);st.th=(st.th||Math.PI*2.6)+st.dt*vis;
   const prev=st.prevC==null?0:st.prevC,cur=((st.th%(4*Math.PI))+4*Math.PI)%(4*Math.PI);if(prev<2*Math.PI&&cur>=2*Math.PI&&AC&&AC.state==='running'){note(48,AC.currentTime,.25,'sine',.5);note(90,AC.currentTime,.12,'triangle',.25)}st.prevC=cur;
   diesel(c,w,h,st.th,s,{deg:false});label(c,`${rpm.toLocaleString()} rpm${rpm>600?' (shown slowed down)':''}`,w*.42,h*.84,14*s,'#fff');label(c,'↔ drag to change engine speed',w*.42,h*.865,12*s,'rgba(255,255,255,.6)')}
];

/* ===== OHM'S LAW + BREAKER ===== */
function loopPath(x0,y0,x1,y1){return[[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]]}
function battery(c,x,y,s,v){c.fillStyle='#1e293b';rr(c,x-26*s,y-44*s,52*s,88*s,8*s);c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;c.stroke();c.fillStyle='#ef4444';c.fillRect(x-8*s,y-52*s,16*s,8*s);label(c,'+',x,y-30*s,18*s,'#fca5a5');label(c,'−',x,y+30*s,18*s,'#93c5fd');label(c,v,x,y,12*s,'#fff')}
function resistor(c,x,y,s,len,glow){c.strokeStyle=glow?`rgb(255,${Math.round(lerp(220,90,glow))},${Math.round(lerp(220,40,glow))})`:'#e5e7eb';c.lineWidth=3.5*s;c.beginPath();c.moveTo(x-len/2,y);for(let i=1;i<10;i++)c.lineTo(x-len/2+i*len/10,y+(i%2?-12:12)*s);c.lineTo(x+len/2,y);c.stroke()}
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
   if(!st.user){const k=t%18;st.on=[k>1.5?1:0,k>5?1:0,0,0];if(k<.1){st.trip=false;st.heat=0}}
   const watts=st.trip?0:AP.reduce((a,p,i)=>a+(st.on[i]?p[1]:0),0),I=watts/120;st.heat=clamp(st.heat+st.dt*((I>15?(I-15)/6:0)-(I<=15?.4:0)),0,1.2);if(st.heat>=1&&!st.trip){st.trip=true}
   c.fillStyle='#1e293b';rr(c,bx-40*s,by-56*s,80*s,112*s,10*s);c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;c.stroke();c.fillStyle=st.trip?'#ef4444':'#22c55e';rr(c,bx-12*s,by+(st.trip?4:-34)*s,24*s,30*s,4*s);c.fill();
   label(c,'15 A',bx,by+40*s,13*s,'#fff');label(c,st.trip?'TRIPPED':'ON',bx,by-70*s,13*s,st.trip?'#fca5a5':'#86efac');label(c,'tap to reset',bx,by+72*s,10.5*s,'rgba(255,255,255,.55)');
   const hc=clamp(st.heat,0,1),wireCol=`rgb(${Math.round(lerp(148,255,hc))},${Math.round(lerp(163,80,hc))},${Math.round(lerp(184,40,hc))})`;const wp=[[bx+40*s,by-20*s],[gx-100*s,by-20*s],[gx-100*s,gy0+20*s],[gx-80*s,gy0+20*s]];pipe(c,wp,7*s,wireCol);
   if(I>0)flow(c,wp,t,Math.min(I,25)*5*s,18*s,3*s,'#ffd24a');label(c,'14 AWG wire',gx-150*s,by+4*s,10.5*s,'#cbd5e1');
   AP.forEach((a,i)=>{const y=gy0+i*(gh+10*s),on=st.on[i],pow=on&&!st.trip;c.fillStyle=pow?'rgba(255,210,74,.22)':'rgba(255,255,255,.07)';rr(c,gx-80*s,y,160*s,gh,10*s);c.fill();c.strokeStyle=on?'#ffd24a':'rgba(255,255,255,.25)';c.lineWidth=2*s;c.stroke();
     label(c,a[0],gx-66*s,y+gh/2,13*s,'#fff','left');label(c,(on?'ON · ':'')+a[1]+' W',gx+70*s,y+gh/2,12*s,on?'#ffd24a':'rgba(255,255,255,.6)','right')});
   const ty=gy0+4*(gh+10*s)+16*s;meter(c,w*.5,ty+10*s,s,I.toFixed(1)+' A',I>15?'#f87171':'#ffd24a');
   label(c,st.trip?'Breaker tripped to protect the wire.':I>15?'Over 15 A: the wire is heating up…':'Under 15 A: safe',w*.5,ty+46*s,13.5*s,st.trip?'#fca5a5':I>15?'#fdba74':'#86efac');label(c,'tap appliances to plug them in',w*.5,ty+68*s,11.5*s,'rgba(255,255,255,.6)')}
];

/* ===== LEVERS ===== */
function tri(c,x,y,s,col){c.fillStyle=col||'#facc15';c.beginPath();c.moveTo(x,y);c.lineTo(x-16*s,y+26*s);c.lineTo(x+16*s,y+26*s);c.closePath();c.fill()}
function beam(c,px,py,L1,L2,a,s,col){const x0=px-Math.cos(a)*L1,y0=py+Math.sin(a)*L1,x1=px+Math.cos(a)*L2,y1=py-Math.sin(a)*L2;c.strokeStyle=col||'#cbd5e1';c.lineWidth=9*s;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();return[[x0,y0],[x1,y1]]}
const MEC=[
 function(c,w,h,t,st,s,dpr){const gy=h*.66,px=w*.36,a=-.18+.08*Math.sin(t*1.4);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2*s;c.beginPath();c.moveTo(0,gy+26*s);c.lineTo(w,gy+26*s);c.stroke();tri(c,px,gy,s);
   const [L,R]=beam(c,px,gy,70*s,220*s,a,s);c.fillStyle='#78716c';c.beginPath();c.ellipse(L[0]-22*s,L[1]-26*s,44*s,32*s,0,0,7);c.fill();label(c,'LOAD',L[0]-22*s,L[1]-26*s,12*s,'#fff');
   drip(c,R[0],R[1]-34*s,.6*s,t,{squash:.3+.3*Math.sin(t*1.4),happy:true});arrow(c,R[0]+34*s,R[1]-60*s,R[0]+34*s,R[1]-14*s,'#ffd24a',3*s);label(c,'EFFORT',R[0]+34*s,R[1]-76*s,12*s,'#ffd24a');label(c,'PIVOT (fulcrum)',px,gy+44*s,12*s,'#facc15')},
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
 function(c,w,h,t,st,s,dpr){const P=[w*.2,h*.62],L=230*s,a0=.35+.18*Math.sin(t*.9),att=.24*L,base=[P[0]+70*s,P[1]+10*s];const tip=a=>[P[0]+Math.cos(a)*L,P[1]-Math.sin(a)*L],ap=a=>[P[0]+Math.cos(a)*att,P[1]-Math.sin(a)*att],cl=a=>{const q=ap(a);return Math.hypot(q[0]-base[0],q[1]-base[1])};
   const T=tip(a0),A=ap(a0);c.strokeStyle='#facc15';c.lineWidth=14*s;c.lineCap='round';c.beginPath();c.moveTo(P[0],P[1]);c.lineTo(T[0],T[1]);c.stroke();c.fillStyle='#6b7280';c.beginPath();c.arc(T[0],T[1]+10*s,16*s,0,7);c.fill();
   const dx=A[0]-base[0],dy=A[1]-base[1],d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d;c.strokeStyle='#374151';c.lineWidth=12*s;c.beginPath();c.moveTo(base[0],base[1]);c.lineTo(base[0]+ux*50*s,base[1]+uy*50*s);c.stroke();c.strokeStyle=C.steel;c.lineWidth=5*s;c.beginPath();c.moveTo(base[0]+ux*45*s,base[1]+uy*45*s);c.lineTo(A[0],A[1]);c.stroke();
   c.fillStyle='#111';[P,A,base].forEach(q=>{c.beginPath();c.arc(q[0],q[1],5*s,0,7);c.fill()});label(c,'pivot',P[0]-10*s,P[1]+22*s,11*s,'#facc15');label(c,'cylinder',base[0]+30*s,base[1]+18*s,11*s,'#cbd5e1','left');label(c,'bucket tip',T[0],T[1]-24*s,11*s,'#fff');
   const lo=.17,hi=.53,dCyl=Math.abs(cl(hi)-cl(lo)),dTip=L*(hi-lo);c.strokeStyle='rgba(255,210,74,.4)';c.lineWidth=2*s;c.setLineDash([5*s,5*s]);c.beginPath();c.arc(P[0],P[1],L,-hi,-lo);c.stroke();c.setLineDash([]);
   const y=h*.75;label(c,`cylinder stroke: ${(dCyl/s/100).toFixed(2)} units`,w*.5,y,13*s,'#cbd5e1');label(c,`bucket tip travel: ${(dTip/s/100).toFixed(2)} units`,w*.5,y+22*s,13*s,'#cbd5e1');
   label(c,`≈ ${(dTip/dCyl).toFixed(0)}× more travel at the tip`,w*.5,y+50*s,17*s,'#ffd24a');label(c,`so the cylinder needs ≈ ${(dTip/dCyl).toFixed(0)}× the force`,w*.5,y+74*s,14*s,'#fca5a5')}
];

/* ===== QUADCOPTER ===== */
function quad(c,cx,cy,s,yaw,sp,t,st,opt){opt=opt||{};const dirs=[1,-1,-1,1];/* FL,FR,RL,RR: CW=+1 */const pos=[[-1,-1],[1,-1],[-1,1],[1,1]];const R=78*s;
  c.save();c.translate(cx,cy);c.rotate(yaw);c.strokeStyle='#334155';c.lineWidth=10*s;c.lineCap='round';c.beginPath();c.moveTo(-R*.7,-R*.7);c.lineTo(R*.7,R*.7);c.moveTo(R*.7,-R*.7);c.lineTo(-R*.7,R*.7);c.stroke();
  c.fillStyle='#1f2937';rr(c,-26*s,-34*s,52*s,68*s,10*s);c.fill();c.fillStyle='#ef4444';c.beginPath();c.moveTo(0,-44*s);c.lineTo(-10*s,-30*s);c.lineTo(10*s,-30*s);c.closePath();c.fill();
  st.pa=st.pa||[0,0,0,0];
  pos.forEach(([px,py],i)=>{const x=px*R*.7,y=py*R*.7;st.pa[i]+=dirs[i]*sp[i]*st.dt*14;c.fillStyle=dirs[i]>0?'rgba(96,165,250,.16)':'rgba(251,146,60,.16)';c.beginPath();c.arc(x,y,34*s,0,7);c.fill();
    c.strokeStyle=dirs[i]>0?'#93c5fd':'#fdba74';c.lineWidth=(2+sp[i]*2)*s;c.beginPath();c.arc(x,y,34*s,0,7);c.stroke();c.fillStyle='#0f172a';c.beginPath();c.arc(x,y,9*s,0,7);c.fill();
    c.strokeStyle='#e5e7eb';c.lineWidth=5*s;c.beginPath();c.moveTo(x+Math.cos(st.pa[i])*30*s,y+Math.sin(st.pa[i])*30*s);c.lineTo(x-Math.cos(st.pa[i])*30*s,y-Math.sin(st.pa[i])*30*s);c.stroke();
    const a0=-Math.PI/2,a1=a0+dirs[i]*1.2;c.strokeStyle=dirs[i]>0?'#93c5fd':'#fdba74';c.lineWidth=2*s;c.beginPath();c.arc(x,y,44*s,Math.min(a0,a1),Math.max(a0,a1));c.stroke();const ex=x+Math.cos(a1)*44*s,ey=y+Math.sin(a1)*44*s;c.fillStyle=c.strokeStyle;c.beginPath();c.arc(ex,ey,3.5*s,0,7);c.fill()});
  c.restore();
  if(opt.bars)pos.forEach(([px,py],i)=>{const x=cx+px*R*1.45,y=cy+py*R*1.05;c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x-5*s,y-24*s,10*s,48*s);c.fillStyle=dirs[i]>0?'#93c5fd':'#fdba74';const hh=48*s*sp[i];c.fillRect(x-5*s,y+24*s-hh,10*s,hh);label(c,dirs[i]>0?'CW':'CCW',x,y+36*s,10*s,'#fff')})}
const DRN=[
 function(c,w,h,t,st,s,dpr){quad(c,w*.5,h*.53,s,0,[.6,.6,.6,.6],t,st,{bars:true});label(c,'blue = clockwise · orange = counter-clockwise',w*.5,h*.76,12*s,'rgba(255,255,255,.75)');label(c,'twisting forces cancel → no spin',w*.5,h*.8,14*s,'#86efac');label(c,'nose',w*.5,h*.53-70*s,10.5*s,'#fca5a5')},
 function(c,w,h,t,st,s,dpr){const k=(t%9)/9,mode=k<.33?1:k<.5?0:k<.83?-1:0,spd=mode>0?.9:mode<0?.35:.6;st.alt=clamp((st.alt==null?.5:st.alt)+st.dt*mode*.12,.1,.9);const sh=(1-st.alt)*0+st.alt*34*s;
   c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(w*.46+sh,h*.55+sh,90*s*(1-st.alt*.3),90*s*(1-st.alt*.3),0,0,7);c.fill();quad(c,w*.46,h*.53,s*(.85+st.alt*.25),0,[spd,spd,spd,spd],t,st,{});
   const mx=w*.88,y0=h*.36,y1=h*.7;c.fillStyle='rgba(255,255,255,.1)';c.fillRect(mx-4*s,y0,8*s,y1-y0);c.fillStyle='#ffd24a';c.beginPath();c.arc(mx,lerp(y1,y0,st.alt),9*s,0,7);c.fill();label(c,'altitude',mx,y1+18*s,10.5*s,'#cbd5e1');
   label(c,mode>0?'all motors fast: thrust > weight → climb':mode<0?'all motors slow: thrust < weight → descend':'thrust = weight → hover',w*.5,h*.8,14*s,mode>0?'#86efac':mode<0?'#fca5a5':'#fff')},
 function(c,w,h,t,st,s,dpr){const k=(t%8)/8,fw=k>.15&&k<.75,ang=fw?.32*Math.min(1,(k-.15)*8):0;st.gx=(st.gx||0)+st.dt*ang*160*s;const gy=h*.72;
   c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2*s;c.beginPath();c.moveTo(0,gy);c.lineTo(w,gy);c.stroke();for(let x=-((st.gx)%(60*s));x<w;x+=60*s){c.beginPath();c.moveTo(x,gy);c.lineTo(x-14*s,gy+14*s);c.stroke()}
   const cx=w*.5,cy=h*.5;c.save();c.translate(cx,cy);c.rotate(ang);c.fillStyle='#1f2937';rr(c,-90*s,-10*s,180*s,20*s,8*s);c.fill();
   const fr=fw?.45:.6,rr2=fw?.85:.6;[[70,fr,'front'],[-70,rr2,'rear']].forEach(([x,v,n])=>{c.fillStyle='#0f172a';c.fillRect(x*s-6*s,-26*s,12*s,16*s);c.strokeStyle='#e5e7eb';c.lineWidth=4*s;c.beginPath();c.ellipse(x*s,-28*s,(20+v*24)*s,4*s,0,0,7);c.stroke();arrow(c,x*s,-36*s,x*s,-36*s-v*70*s,'#ffd24a',3*s);label(c,n,x*s,22*s,10.5*s,'#cbd5e1')});
   c.fillStyle='#ef4444';c.beginPath();c.moveTo(96*s,0);c.lineTo(86*s,-8*s);c.lineTo(86*s,8*s);c.closePath();c.fill();c.restore();
   if(fw){const T=130*s,ax=cx+Math.sin(ang)*T,ay=cy-Math.cos(ang)*T;arrow(c,cx,cy,ax,ay,'#fff',3*s);c.setLineDash([5*s,4*s]);arrow(c,cx,cy,cx,ay,'#86efac',2.5*s);arrow(c,cx,cy,ax,cy,'#93c5fd',2.5*s);c.setLineDash([]);
     label(c,'total thrust',ax+8*s,ay-8*s,11*s,'#fff','left');label(c,'lift',cx-8*s,ay+20*s,11*s,'#86efac','right');label(c,'forward push',ax+6*s,cy+16*s,11*s,'#93c5fd','left')}
   label(c,fw?'rear motors faster → nose tips down → flies forward':'level: all motors equal → hover',w*.5,h*.82,13.5*s,fw?'#ffd24a':'#fff')},
 function(c,w,h,t,st,s,dpr){const u=st.touched&&st.down?clamp((st.px*dpr-w*.5)/(90*s),-1,1):st.touched?(st.u||0)*.9:Math.sin(t*.6);st.u=u;const cw=.6+.3*u,ccw=.6-.3*u;st.yaw=(st.yaw||0)-st.dt*u*1.4;
   quad(c,w*.5,h*.52,s,st.yaw,[cw,ccw,ccw,cw],t,st,{bars:true});
   const txt=Math.abs(u)<.08?'pairs equal → no turn':u>0?'clockwise pair faster → body turns counter-clockwise':'counter-clockwise pair faster → body turns clockwise';label(c,txt,w*.5,h*.78,13*s,Math.abs(u)<.08?'#fff':'#ffd24a');
   label(c,'↔ drag to turn',w*.5,h*.81,12*s,'rgba(255,255,255,.6)')}
];

/* ===== CAPACITOR / RC ===== */
function plot(c,x0,y0,W,H,s,fn,tmax,tcur,opts){opts=opts||{};c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.5*s;c.beginPath();c.moveTo(x0,y0-H);c.lineTo(x0,y0);c.lineTo(x0+W,y0);c.stroke();
  c.strokeStyle='rgba(255,255,255,.12)';c.setLineDash([4*s,4*s]);c.beginPath();c.moveTo(x0,y0-H);c.lineTo(x0+W,y0-H);c.stroke();c.setLineDash([]);label(c,'full',x0-6*s,y0-H,10*s,'rgba(255,255,255,.6)','right');
  c.strokeStyle=opts.col||'#ffd24a';c.lineWidth=3*s;c.beginPath();const end=tcur==null?tmax:Math.min(tcur,tmax);for(let i=0;i<=120;i++){const tt=end*i/120,x=x0+tt/tmax*W,y=y0-fn(tt)*H;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  if(tcur!=null){const tt=Math.min(tcur,tmax);c.fillStyle='#fff';c.beginPath();c.arc(x0+tt/tmax*W,y0-fn(tt)*H,5*s,0,7);c.fill()}
  if(opts.tau){for(let k=1;k<=5;k++){const x=x0+opts.tau*k/tmax*W;if(x>x0+W)break;c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(x,y0);c.lineTo(x,y0+6*s);c.stroke();label(c,k+'τ',x,y0+16*s,10*s,'rgba(255,255,255,.7)')}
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
   capSym(c,w*.3,ly+10*s,s,v);label(c,'C',w*.3,ly-36*s,12*s,'#fff');label(c,on?'battery connected':'battery disconnected',w*.3,ly+66*s,12*s,on?'#86efac':'#fca5a5');
   const fn=x=>Math.exp(-x/tau),x0=w*.16,y0=h*.78,W=w*.72,H=110*s;plot(c,x0,y0,W,H,s,fn,5,on?0:k-1.5,{col:'#f87171'});label(c,'voltage while discharging',x0,y0-H-16*s,11*s,'#cbd5e1','left');
   label(c,on?'LED fully on':b>0?'fading…':'below ~1.8 V the LED goes dark',w*.5,y0+30*s,13*s,b>0?'#ffd24a':'rgba(255,255,255,.7)')}
];
