/* ===== DIESEL FOUR-STROKE ===== */
const STROKES=['INTAKE','COMPRESSION','POWER','EXHAUST'];
function diesel(c,w,h,th,s,opt){opt=opt||{};const cx=w*.37,crankY=h*.68,r=40*s,l=115*s,bore=110*s,pistH=44*s;
  const cyc=((th%(4*Math.PI))+4*Math.PI)%(4*Math.PI),stroke=Math.floor(cyc/Math.PI),sin=Math.sin(th),cos=Math.cos(th);
  const pinY=crankY-(r*cos+Math.sqrt(l*l-r*r*sin*sin)),topY=pinY-pistH/2,topTDC=crankY-(r+l)-pistH/2,clear=2*r/15,y0=topTDC-clear,botBDC=crankY-(l-r)+pistH/2;
  const V=(topY-y0),Vmax=(topTDC+2*r-y0);/* chamber height ~ volume */
  const lift=(a,b)=>cyc>a&&cyc<b?Math.sin((cyc-a)/(b-a)*Math.PI)*12*s:0;const li=lift(0,Math.PI),le=lift(3*Math.PI,4*Math.PI);
  /* gas */
  let gas,temp=20;const ratio=Vmax/Math.max(V,1);
  if(stroke===0){gas='rgba(147,197,253,.45)'}else if(stroke===1){temp=Math.round((293*Math.pow(ratio,.4))-273);const f=clamp((temp-20)/600,0,1);gas=`rgba(${Math.round(lerp(96,249,f))},${Math.round(lerp(165,115,f))},${Math.round(lerp(250,22,f))},.62)`}
  else if(stroke===2){const f=clamp((cyc-2*Math.PI)/Math.PI,0,1);gas=`rgba(255,${Math.round(lerp(200,120,f))},${Math.round(lerp(60,40,f))},${lerp(.95,.55,f)})`;temp=Math.round(lerp(1800,600,f))}
  else{gas='rgba(120,113,108,.55)';temp=450}
  if(cyc>2*Math.PI-.3&&cyc<2*Math.PI)temp=Math.round((293*Math.pow(ratio,.4))-273);
  c.fillStyle=gas;c.fillRect(cx-bore/2,y0,bore,topY-y0);
  /* block + head */
  c.fillStyle='#475569';c.fillRect(cx-bore/2-18*s,y0,18*s,botBDC-y0);c.fillRect(cx+bore/2,y0,18*s,botBDC-y0);
  c.fillStyle='#64748b';rr(c,cx-bore/2-40*s,y0-46*s,bore+80*s,46*s,6*s);c.fill();
  /* ports */
  c.fillStyle=stroke===0?'rgba(147,197,253,.8)':'#1e293b';c.fillRect(cx-bore/2-40*s,y0-34*s,42*s,18*s);c.fillStyle=stroke===3?'rgba(120,113,108,.9)':'#1e293b';c.fillRect(cx+bore/2-2*s,y0-34*s,42*s,18*s);
  label(c,'air in',cx-bore/2-46*s,y0-25*s,11*s,'#93c5fd','right');
  /* valves */
  [[cx-28*s,li,'#93c5fd'],[cx+28*s,le,'#d6d3d1']].forEach(([x,L,col])=>{c.strokeStyle='#e5e7eb';c.lineWidth=5*s;c.beginPath();c.moveTo(x,y0-60*s+L);c.lineTo(x,y0+L);c.stroke();c.fillStyle='#e5e7eb';c.beginPath();c.moveTo(x-15*s,y0+L);c.lineTo(x+15*s,y0+L);c.lineTo(x+5*s,y0-6*s+L);c.lineTo(x-5*s,y0-6*s+L);c.closePath();c.fill();
    c.strokeStyle='#facc15';c.lineWidth=2*s;c.beginPath();for(let i=0;i<=6;i++){c.lineTo(x+(i%2?-7:7)*s,y0-60*s+L-i*3*s)}c.stroke()});
  
  /* injector + spray */
  c.fillStyle='#cbd5e1';c.fillRect(cx-5*s,y0-58*s,10*s,58*s);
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
  const px=w*.84;STROKES.forEach((n,i)=>{const on=i===stroke,y=h*.34+i*34*s;c.fillStyle=on?(i===2?'#f97316':'#ffd24a'):'rgba(255,255,255,.08)';rr(c,px-50*s,y,100*s,26*s,8*s);c.fill();label(c,n,px,y+13*s,10.5*s,on?'#16130a':'rgba(255,255,255,.55)')});
  if(opt.temp){const y=h*.34+4*34*s+10*s;label(c,'air temperature',px,y,11*s,'#cbd5e1');label(c,temp+' °C',px,y+22*s,18*s,temp>400?'#fb923c':'#fff')}
  if(opt.deg){const y=h*.34+4*34*s+(opt.temp?60:10)*s;label(c,'crank: '+Math.round(cyc*180/Math.PI)+'°',px,y,12*s,'rgba(255,255,255,.75)')}
  [['left valve = intake','#93c5fd'],['right valve = exhaust','#d6d3d1'],['middle = fuel injector','#e5e7eb']].forEach(([tx,col],i)=>label(c,tx,px,h*.66+i*16*s,10*s,col));
  return stroke}
const ENG=[
 function(c,w,h,t,st,s,dpr){diesel(c,w,h,t*1.6,s,{deg:true});label(c,'two crank turns = one full cycle',w*.5,h*.8,12.5*s,'rgba(255,255,255,.7)')},
 function(c,w,h,t,st,s,dpr){const th=(t*.75)%(2*Math.PI);diesel(c,w,h,th,s,{temp:true,deg:true});label(c,'~16 : 1 compression',w*.5,h*.8,12.5*s,'rgba(255,255,255,.75)')},
 function(c,w,h,t,st,s,dpr){const th=2*Math.PI-.5+((t*.55)%(Math.PI+.6));diesel(c,w,h,th,s,{temp:true,deg:true});label(c,'fuel injected near the top → self-ignites',w*.5,h*.8,12.5*s,'#fdba74')},
 function(c,w,h,t,st,s,dpr){const rpm=Math.round(lerp(300,2200,dragV(st,w,dpr,.15)));const vis=rpm/60*Math.PI*2*(rpm>600?.25:.5);st.th=(st.th||Math.PI*2.6)+st.dt*vis;
   const prev=st.prevC==null?0:st.prevC,cur=((st.th%(4*Math.PI))+4*Math.PI)%(4*Math.PI);if(prev<2*Math.PI&&cur>=2*Math.PI&&AC&&soundOn&&AC.state==='running'){note(48,AC.currentTime,.25,'sine',.5);note(90,AC.currentTime,.12,'triangle',.25)}st.prevC=cur;
   diesel(c,w,h,st.th,s,{deg:false});label(c,`${rpm.toLocaleString()} rpm${rpm>600?' (shown slowed down)':''}`,w*.5,h*.785,14*s,'#fff');label(c,'↔ drag to change engine speed',w*.5,h*.81,12*s,'rgba(255,255,255,.6)')}
];

const PIC_ENG0={n:'eng-man',box:[.04,.25,.92,.46]};
const ENG_P0=function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_ENG0,[[.505,.27,'fuel injector',.72,.285],[.345,.27,'valve springs',.24,.285],[.50,.63,'piston',.74,.765],[.37,.66,'cylinder',.26,.765]],'#8b2d1a');note2(c,'a real MAN V8 diesel, cut open',w*.5,h*.815,12*s,'#3b2a1a')};

/* ----- scene list: titles, narration, timings ----- */
MOTIONS.eng={topic:'eng',quiz:'eng-1',voice:'am_michael',theme:'book',audio:'eng',dur:[15.17, 13.37, 18.87, 15.63, 15.27],scenes:[
{a:"eng0",title:"A real diesel, cut open",say:"This is a real diesel engine, cut open for a display. You can see the pistons sitting in their cylinders, and the injectors and valve gear above them. Every one of those cylinders runs the same four-stroke cycle you're about to see.",hold:1200,draw:ENG_P0,pic:PIC_ENG0},
{a:"eng-1",title:"Suck, squeeze, bang, blow",say:"Almost every diesel engine works on four strokes: intake, compression, power, and exhaust. It takes two full turns of the crankshaft to complete them once. Let's slow one cylinder right down.",hold:1500,draw:ENG[0]},
{a:"eng-2",title:"Intake, then compression",say:"On the intake stroke, the piston moves down with the intake valve open, and pulls in air. Only air, no fuel. Then both valves close, and the piston squeezes that air into about one sixteenth of the space. Squeezing it that hard heats it past five hundred degrees Celsius.",hold:1500,draw:ENG[1]},
{a:"eng-3",title:"Power: no spark needed",say:"Just before the piston reaches the top, the injector sprays in fuel at very high pressure. It hits that hot air and ignites on its own. The burning gas expands, and shoves the piston down. This is the only stroke that makes power.",hold:1500,draw:ENG[2]},
{a:"eng-4",title:"Exhaust, and repeat",say:"Finally, the exhaust valve opens, and the piston pushes the burnt gas out. Then the whole cycle repeats. A six cylinder engine staggers its cylinders, so one is always firing. Drag sideways to change the engine speed.",hold:1500,draw:ENG[3]}
]};
