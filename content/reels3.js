/* ===== photo helpers ===== */
function picRect(w,h,p){const b=p.box,bx=b[0]*w,by=b[1]*h,bw=b[2]*w,bh=b[3]*h,ar=PICS[p.n].ar;let W=bw,H=bw/ar;if(H>bh){H=bh;W=bh*ar}return{x:bx+(bw-W)/2,y:by+(bh-H)/2,W,H}}
function pill(c,txt,x,y,s,col,align){c.font=`600 ${12.5*s}px Inter,system-ui,sans-serif`;const tw=c.measureText(txt).width,pw=tw+16*s,ph=24*s;let x0=align==='left'?x:align==='right'?x-pw:x-pw/2;x0=clamp(x0,4*s,c.canvas.width-pw-4*s);
  c.fillStyle='rgba(8,10,16,.82)';rr(c,x0,y-ph/2,pw,ph,8*s);c.fill();c.strokeStyle=col||'#ffd24a';c.lineWidth=1.5*s;c.stroke();c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(txt,x0+8*s,y+.5*s);return{x0,pw}}
function callouts(c,w,h,t,s,p,list,col){const r=picRect(w,h,p);list.forEach(([u,v,txt,lx,ly],k)=>{const a=clamp((t-.6-k*1.1)/.5,0,1);if(a<=0)return;c.globalAlpha=a;const tx=r.x+u*r.W,ty=r.y+v*r.H,LX=lx*w,LY=ly*h;
  c.strokeStyle=col||'#ffd24a';c.lineWidth=2*s;c.beginPath();c.moveTo(LX,LY);c.lineTo(tx,ty);c.stroke();const pr=(6+2*Math.sin(t*4+k))*s;c.beginPath();c.arc(tx,ty,pr,0,7);c.stroke();c.fillStyle=col||'#ffd24a';c.beginPath();c.arc(tx,ty,2.5*s,0,7);c.fill();
  pill(c,txt,LX,LY,s,col);c.globalAlpha=1})}
function note2(c,txt,x,y,s,col,size){label(c,txt,x,y,(size||12.5)*s,col||'#fff')}

/* ===== photo scenes added to existing reels ===== */
const PIC_ENG0={n:'eng-man',box:[.04,.25,.92,.46]};
const ENG_P0=function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_ENG0,[[.505,.27,'fuel injector',.72,.285],[.345,.27,'valve springs',.24,.285],[.50,.63,'piston',.74,.715],[.37,.66,'cylinder',.26,.715]],'#8b2d1a');note2(c,'a real MAN V8 diesel, cut open',w*.5,h*.775,12*s,'#3b2a1a')};
const PIC_EMA4={n:'emath-panel',box:[.03,.22,.6,.56]};
const EMA_P4=function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_EMA4,[[.22,.09,'wires to each circuit',.8,.34],[.28,.355,'main breaker',.8,.42],[.27,.50,'circuit breakers',.8,.5]],'#9ec5ff');
  if(t>4.5){c.globalAlpha=clamp((t-4.5)/.6,0,1);pill(c,'15 on the handle = 15 A limit',w*.5,h*.8,s,'#9ec5ff');pill(c,'⚠ never open a live panel',w*.5,h*.84,s,'#ff8a80');c.globalAlpha=1}};
const PIC_MEC0={n:'mech-archimedes',box:[.04,.27,.92,.42],kb:1};
const MEC_P0=function(c,w,h,t,st,s){note2(c,'engraving from Mechanics Magazine, London, 1824',w*.5,h*.73,11.5*s,'#333');if(t>3)note2(c,'“Give me a place to stand, and I will move the Earth.”',w*.5,h*.77,12.5*s,'#111')};
const PIC_DRN0={n:'drone-proto',box:[.04,.26,.92,.46]};
const DRN_P0=function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_DRN0,[[.80,.14,'motor',.8,.29],[.40,.40,'flight controller',.3,.29],[.62,.30,'arm',.78,.72],[.59,.86,'motor',.4,.72]],'#00e5ff')};
const PIC_PEL4={n:'pelec-pcb',box:[.04,.27,.92,.44]};
const PEL_P4=function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_PEL4,[[.48,.46,'electrolytic capacitor',.3,.3],[.81,.17,'safety vent (the cross)',.72,.3],[.25,.22,'circuit board',.25,.72]],'#f6e27f');
  if(t>5){c.globalAlpha=clamp((t-5)/.6,0,1);pill(c,'stripe on the sleeve marks the − lead',w*.5,h*.78,s,'#f6e27f');c.globalAlpha=1}};

/* ===== WW1 TANK (newsreel) ===== */
const PIC_W1={n:'ww1-mother',box:[.03,.3,.94,.32],kb:1},PIC_W2={n:'ww1-mark1',box:[.03,.25,.94,.48]},PIC_W4={n:'ww1-trench',box:[.03,.25,.94,.5],kb:1};
const WW1=[
 function(c,w,h,t,st,s){note2(c,'“Mother”: the 1915 prototype',w*.5,h*.69,14*s,'#eee');if(t>4)note2(c,'cover name for workers: “water tanks”',w*.5,h*.73,12.5*s,'#bbb')},
 function(c,w,h,t,st,s){callouts(c,w,h,t+2,s,PIC_W2,[[.12,.38,'rear steering wheels',.24,.76],[.55,.22,'anti-grenade roof frame',.5,.285],[.79,.31,'tracks run all the way round',.72,.8]],'#f5f5f5');note2(c,'Mark I, Somme, 25 September 1916',w*.5,h*.86,11*s,'#aaa')},
 function(c,w,h,t,st,s,dpr){const L=lerp(1,6,dragV(st,w,dpr,.6)),W=28000*9.81,wheelA=4*0.25*0.2,trackA=2*L*0.52,pW=W/wheelA/1000,pT=W/trackA/1000;
   const gy=h*.5,mud=(y)=>{c.fillStyle='#4a3f35';c.fillRect(0,y,w,h*.12);c.fillStyle='#5c4f43';for(let i=0;i<20;i++)c.fillRect((i*53)%w,y+8*s+(i%3)*10*s,22*s,3*s)};
   const sink=p=>clamp(Math.log10(p/10)*14,0,48)*s;
   label(c,'4 wheels',w*.25,h*.3,14*s,'#ddd');label(c,'2 tracks',w*.75,h*.3,14*s,'#ddd');
   mud(gy);const s1=sink(pW),s2=sink(pT);c.fillStyle='#9a9a9a';c.beginPath();c.arc(w*.18,gy-24*s+s1,24*s,0,7);c.arc(w*.32,gy-24*s+s1,24*s,0,7);c.fill();c.fillStyle='#bbb';c.fillRect(w*.12,gy-70*s+s1,w*.26,26*s);
   const tl=L/6*w*.38;c.fillStyle='#777';rr(c,w*.75-tl/2,gy-30*s+s2,tl,30*s,14*s);c.fill();c.fillStyle='#bbb';c.fillRect(w*.75-tl/2+8*s,gy-70*s+s2,tl-16*s,40*s);
   c.strokeStyle='#ddd';c.lineWidth=1.5*s;c.setLineDash([4*s,4*s]);c.beginPath();c.moveTo(0,gy);c.lineTo(w,gy);c.stroke();c.setLineDash([]);
   label(c,`≈ ${Math.round(pW).toLocaleString()} kPa`,w*.25,gy+h*.16,16*s,'#fff');label(c,`≈ ${Math.round(pT)} kPa`,w*.75,gy+h*.16,16*s,'#fff');
   label(c,'pressure = weight ÷ contact area',w*.5,gy+h*.22,13.5*s,'#ddd');label(c,`same 28 t · track contact ${L.toFixed(1)} m each`,w*.5,gy+h*.255,12*s,'#aaa');label(c,'↔ drag to change track length (illustrative numbers)',w*.5,gy+h*.29,11*s,'#888')},
 function(c,w,h,t,st,s){note2(c,'a Mark I crossing a trench, 1916',w*.5,h*.8,12*s,'#ccc');if(t>4)note2(c,'top speed ≈ 6 km/h',w*.5,h*.84,14*s,'#fff')}
];

/* ===== WATCH (black & gold) ===== */
const GOLD='#d4af37',PIC_T1={n:'watch-balance',box:[.03,.25,.94,.46]},PIC_T2={n:'watch-model',box:[.03,.2,.94,.4]},PIC_T4={n:'watch-movement',box:[.15,.21,.7,.52],kb:1};
function escSchem(c,cx,cy,s,t,R){const beat=.125,k=Math.floor(t/beat),f=(t%beat)/beat,snap=f<.25?f/.25:1,ang=(k+snap)*Math.PI/15*.5*2;/* half tooth per beat */
  c.save();c.translate(cx,cy);c.rotate(ang/2);c.strokeStyle=GOLD;c.lineWidth=2*s;c.beginPath();for(let i=0;i<15;i++){const a=i*Math.PI*2/15;c.moveTo(Math.cos(a)*R*.55,Math.sin(a)*R*.55);c.lineTo(Math.cos(a)*R,Math.sin(a)*R);c.lineTo(Math.cos(a+.15)*R*.9,Math.sin(a+.15)*R*.9)}c.stroke();c.beginPath();c.arc(0,0,R*.55,0,7);c.stroke();c.restore();
  const fa=(k%2?1:-1)*.18;c.save();c.translate(cx-R*1.55,cy);c.rotate(fa);c.strokeStyle='#e8e2cf';c.lineWidth=3*s;c.beginPath();c.moveTo(-R*.4,0);c.lineTo(R*.75,0);c.moveTo(R*.75,0);c.lineTo(R*.95,-R*.35);c.moveTo(R*.75,0);c.lineTo(R*.95,R*.35);c.stroke();c.fillStyle='#c0392b';c.fillRect(R*.9,-R*.42,R*.12,R*.14);c.fillRect(R*.9,R*.28,R*.12,R*.14);c.restore();
  const ba=Math.sin(t*Math.PI*2*4)*1.4;c.save();c.translate(cx-R*2.4,cy);c.rotate(ba);c.strokeStyle=GOLD;c.lineWidth=3*s;c.beginPath();c.arc(0,0,R*.5,0,7);c.stroke();c.beginPath();c.moveTo(-R*.5,0);c.lineTo(R*.5,0);c.stroke();c.restore()}
function watchFace(c,cx,cy,R,s,secs){c.fillStyle='#0d0b06';c.beginPath();c.arc(cx,cy,R,0,7);c.fill();c.strokeStyle=GOLD;c.lineWidth=4*s;c.stroke();c.lineWidth=1.5*s;c.beginPath();c.arc(cx,cy,R-8*s,0,7);c.stroke();
  for(let i=0;i<60;i++){const a=i/60*Math.PI*2,l=i%5?5:12;c.strokeStyle=i%5?'rgba(212,175,55,.5)':GOLD;c.lineWidth=(i%5?1:2.5)*s;c.beginPath();c.moveTo(cx+Math.sin(a)*(R-12*s),cy-Math.cos(a)*(R-12*s));c.lineTo(cx+Math.sin(a)*(R-12*s-l*s),cy-Math.cos(a)*(R-12*s-l*s));c.stroke()}
  const hand=(a,len,wd,col)=>{c.strokeStyle=col;c.lineWidth=wd;c.lineCap='round';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.sin(a)*len,cy-Math.cos(a)*len);c.stroke()};
  const S=secs%60,M=(secs/60)%60,H=(secs/3600)%12;hand(H/12*Math.PI*2,R*.5,6*s,'#f3e7c3');hand(M/60*Math.PI*2,R*.75,4*s,'#f3e7c3');hand(S/60*Math.PI*2,R*.85,1.5*s,'#e74c3c');c.fillStyle=GOLD;c.beginPath();c.arc(cx,cy,5*s,0,7);c.fill()}
const WAT=[
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_T1,[[.36,.76,'balance wheel',.24,.75],[.55,.48,'jewel bearing (a ruby)',.55,.28],[.74,.53,'regulator (+ / −)',.78,.79]],GOLD);note2(c,'8 ticks every second (28,800 per hour)',w*.5,h*.84,12*s,GOLD)},
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_T2,[[.12,.47,'balance',.16,.64],[.33,.5,'pallet fork',.4,.68],[.30,.66,'pallet stone',.62,.64],[.77,.45,'escape wheel',.82,.68]],GOLD);
   escSchem(c,w*.72,h*.79,s,t*.35,30*s);label(c,'simplified: one tiny step per swing',w*.3,h*.79,11*s,'#cbb98a')},
 function(c,w,h,t,st,s,dpr){const sp=lerp(1,1200,Math.pow(dragV(st,w,dpr,0),2));st.sec=(st.sec==null?10*3600+8*60:st.sec)+st.dt*sp;watchFace(c,w*.5,h*.48,120*s,s,st.sec);
   const hh=Math.floor(st.sec/3600)%12||12,mm=Math.floor(st.sec/60)%60;label(c,`${hh}:${String(mm).padStart(2,'0')}`,w*.5,h*.7,22*s,'#f3e7c3');
   label(c,'second hand: 60 turns = 1 minute-hand turn',w*.5,h*.745,12*s,GOLD);label(c,'minute hand: 12 turns = 1 hour-hand turn',w*.5,h*.77,12*s,GOLD);label(c,`↔ drag to spin time (${Math.round(sp)}×)`,w*.5,h*.81,11.5*s,'#a89b72')},
 function(c,w,h,t,st,s){if(t>2)note2(c,'tested dial up, dial down, crown up, crown down…',w*.5,h*.78,12*s,GOLD);if(t>5)note2(c,'heat · magnetism · position change the rate',w*.5,h*.82,12*s,'#cbb98a')}
];

/* ===== PUNJAB (parchment) ===== */
const INK='#3b2a1a',RIV='#2f6f9c',PIC_P1={n:'punjab-map',box:[.04,.2,.92,.32],kb:1},PIC_P2={n:'punjab-harappa',box:[.03,.24,.94,.46]};
function fiveRivers(c,x0,y0,W,H,s,t){const P=(fx,fy)=>[x0+fx*W,y0+fy*H];
  const R=[['Jhelum',[[.12,.0],[.2,.3],[.3,.52]]],['Chenab',[[.3,.0],[.32,.3],[.3,.52],[.42,.78],[.5,.9]]],['Ravi',[[.5,.0],[.48,.35],[.38,.66]]],['Beas',[[.72,.0],[.7,.28],[.66,.45]]],['Sutlej',[[.9,.0],[.84,.3],[.66,.45],[.56,.75],[.5,.9]]]];
  R.forEach(([n,pts],i)=>{const q=pts.map(([a,b])=>P(a,b));c.strokeStyle=RIV;c.lineWidth=3.5*s;c.lineCap='round';c.lineJoin='round';c.beginPath();q.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
    c.setLineDash([3*s,9*s]);c.lineDashOffset=-t*20*s;c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.5*s;c.stroke();c.setLineDash([]);label(c,n,q[0][0],q[0][1]-10*s,12*s,INK)});
  const ind=[P(.5,.9),P(.36,1.0)];c.strokeStyle='#1f4e75';c.lineWidth=6*s;c.beginPath();c.moveTo(ind[0][0],ind[0][1]);c.lineTo(ind[1][0],ind[1][1]);c.stroke();label(c,'→ Indus',ind[1][0]-34*s,ind[1][1],12*s,INK);
  label(c,'N ↑',x0+W-6*s,y0-12*s,11*s,INK,'right')}
const PUN=[
 function(c,w,h,t,st,s){if(t>2.5){c.globalAlpha=clamp((t-2.5)/.8,0,1);fiveRivers(c,w*.14,h*.58,w*.72,h*.2,s,t);label(c,'simplified diagram (not to scale)',w*.5,h*.83,10.5*s,'#6b5640');c.globalAlpha=1}label(c,'map: Edinburgh, 1859',w*.5,h*.545,11*s,'#6b5640')},
 function(c,w,h,t,st,s){callouts(c,w,h,t+1,s,PIC_P2,[[.27,.45,'brick well',.2,.76],[.55,.87,'drain channel',.7,.78]],'#8b2d1a');note2(c,'Harappa, Punjab (Pakistan) · c. 2600–1900 BCE',w*.5,h*.84,11*s,INK)},
 function(c,w,h,t,st,s){const E=[['c. 2600 BCE','Harappa flourishes on the Ravi'],['326 BCE','Alexander fights Porus on the Jhelum'],['1500s–1700s','Mughals rule from Lahore'],['1799','Ranjit Singh takes Lahore'],['1849','British annex Punjab'],['1947','Partition']];
   const x=w*.2,y0=h*.27,dy=h*.085;c.strokeStyle=INK;c.lineWidth=2.5*s;c.beginPath();c.moveTo(x,y0-10*s);c.lineTo(x,y0+dy*5+10*s);c.stroke();
   E.forEach(([d,txt],i)=>{const a=clamp((t-.5-i*2.6)/.6,0,1);if(a<=0)return;c.globalAlpha=a;const y=y0+i*dy;c.fillStyle=i===3?'#8b2d1a':INK;c.beginPath();c.arc(x,y,7*s,0,7);c.fill();label(c,d,x+16*s,y-9*s,13*s,i===3?'#8b2d1a':INK,'left');label(c,txt,x+16*s,y+9*s,12.5*s,'#5a4632','left');c.globalAlpha=1})},
 function(c,w,h,t,st,s){const x=w*.5,top=h*.28,bot=h*.68;c.fillStyle='rgba(59,42,26,.08)';c.fillRect(w*.08,top,w*.84,bot-top);c.strokeStyle='#8b2d1a';c.lineWidth=3*s;c.setLineDash([10*s,7*s]);const a=clamp(t/2.5,0,1);c.beginPath();c.moveTo(x,top);c.lineTo(x+8*s,top+(bot-top)*.5*a);c.lineTo(x-6*s,top+(bot-top)*a);c.stroke();c.setLineDash([]);
   label(c,'Punjab, Pakistan',w*.29,top+18*s,13*s,INK);label(c,'Punjab, India',w*.71,top+18*s,13*s,INK);label(c,'border, 1947 (schematic)',x,bot+16*s,11*s,'#8b2d1a');
   if(t>2.5)for(let i=0;i<26;i++){const f=((t*.25+i*.137)%1),y=top+30*s+((i*37)%100)/100*(bot-top-50*s),dir=i%2?1:-1,xx=x+dir*(-90*s+f*180*s);c.fillStyle=dir>0?'#2f6f9c':'#8b2d1a';c.globalAlpha=Math.sin(f*Math.PI);c.beginPath();c.arc(xx,y,3.2*s,0,7);c.fill()}c.globalAlpha=1;
   label(c,'millions crossed in both directions',w*.5,bot+40*s,14*s,INK)}
];

/* ===== FIBRE OPTICS (light) ===== */
const CY='#22d3ee',LG='#4ade80',PIC_F1={n:'fiber-laser',box:[.03,.26,.94,.44]};
const FIB=[
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_F1,[[.06,.55,'laser pointer',.18,.74],[.42,.42,'beam zigzags inside',.45,.3],[.9,.46,'light exits the end',.82,.74]],LG)},
 function(c,w,h,t,st,s,dpr){const th=lerp(10,75,dragV(st,w,dpr,.35)),inc=90-th,crit=41.8,trapped=inc>crit;const x0=w*.06,x1=w*.94,yT=h*.42,yB=h*.56;
   c.fillStyle='rgba(34,211,238,.12)';c.fillRect(x0,yT,x1-x0,yB-yT);c.strokeStyle='rgba(34,211,238,.6)';c.lineWidth=2*s;c.strokeRect(x0,yT,x1-x0,yB-yT);label(c,'glass',x0+20*s,yB+14*s,11*s,CY,'left');label(c,'air',x0+20*s,yT-14*s,11*s,'#94a3b8','left');
   const r=th*Math.PI/180;let x=x0,y=(yT+yB)/2,dir=-1;const pts=[[x,y]];let leak=null;for(let k=0;k<40&&x<x1;k++){const ty=dir<0?yT:yB,dx=Math.abs(ty-y)/Math.tan(r);if(x+dx>x1){pts.push([x1,y+dir*(x1-x)*Math.tan(r)]);break}x+=dx;y=ty;pts.push([x,y]);if(!trapped){leak=[x,y,dir];break}dir=-dir}
   const L=plen(pts),prog=(t*.6%1.6)/1.2*L;c.strokeStyle=LG;c.lineWidth=3*s;c.shadowColor=LG;c.shadowBlur=12*s;c.beginPath();let acc=0;c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const sl=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(acc+sl>prog){const f=(prog-acc)/sl;c.lineTo(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f));break}c.lineTo(pts[i][0],pts[i][1]);acc+=sl}c.stroke();
   if(leak&&prog>=L){const n1=1.5,sinOut=Math.min(1,n1*Math.sin(inc*Math.PI/180)),ao=Math.asin(sinOut);c.beginPath();c.moveTo(leak[0],leak[1]);c.lineTo(leak[0]+Math.sin(ao)*80*s,leak[1]+leak[2]*Math.cos(ao)*80*s);c.stroke()}c.shadowBlur=0;
   if(pts.length>1){const p=pts[1];c.strokeStyle='rgba(255,255,255,.5)';c.setLineDash([3*s,3*s]);c.lineWidth=1*s;c.beginPath();c.moveTo(p[0],p[1]-30*s);c.lineTo(p[0],p[1]+30*s);c.stroke();c.setLineDash([]);label(c,'normal',p[0]+4*s,p[1]+(p[1]===yT?-38:38)*s,10*s,'#94a3b8','left')}
   label(c,`angle to the wall's normal: ${Math.round(inc)}°`,w*.5,h*.65,15*s,'#fff');label(c,trapped?'above 42° → totally reflected, light stays in':'below 42° → part of the light escapes',w*.5,h*.69,13*s,trapped?LG:'#f87171');
   label(c,'critical angle, glass to air ≈ 42°',w*.5,h*.725,11.5*s,'#94a3b8');label(c,'↔ drag to change the angle',w*.5,h*.76,11.5*s,'rgba(255,255,255,.6)')},
 function(c,w,h,t,st,s){if(t<9){const tx=w*.18,ty=h*.36;c.fillStyle='rgba(148,197,253,.25)';c.fillRect(tx-50*s,ty-50*s,100*s,100*s);c.strokeStyle='#93c5fd';c.lineWidth=2*s;c.strokeRect(tx-50*s,ty-50*s,100*s,100*s);
     const jet=u=>[tx+50*s+u*170*s,ty+20*s+u*u*200*s];c.strokeStyle='rgba(147,197,253,.7)';c.lineWidth=12*s;c.beginPath();for(let i=0;i<=30;i++){const p=jet(i/30);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();
     c.strokeStyle=LG;c.lineWidth=4*s;c.shadowColor=LG;c.shadowBlur=14*s;c.beginPath();const pr=(t*.5)%1;for(let i=0;i<=30*pr;i++){const p=jet(i/30);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();c.shadowBlur=0;
     arrow(c,tx-90*s,ty+20*s,tx+40*s,ty+20*s,LG,2.5*s);label(c,'light',tx-80*s,ty+6*s,11*s,LG,'left');label(c,'1841 · Daniel Colladon: light follows a jet of water',w*.5,h*.72,13*s,'#fff');label(c,'(the light stays inside the curved stream)',w*.5,h*.755,11.5*s,'#94a3b8')}
   else{const a=clamp((t-9)/.8,0,1);c.globalAlpha=a;const X0=w*.12,X1=w*.88,yc=h*.45,N=7;const A=['0010100','0100010','1000001','1111111','1000001','1000001','1000001'];
     for(let i=0;i<N;i++){const y=yc-60*s+i*20*s;c.strokeStyle='rgba(34,211,238,.35)';c.lineWidth=14*s;c.beginPath();c.moveTo(X0+40*s,y);c.bezierCurveTo(w*.4,y+60*s*Math.sin(i),w*.6,y-60*s*Math.cos(i),X1-40*s,y);c.stroke()}
     for(let r=0;r<7;r++)for(let k=0;k<7;k++){const on=A[r][k]==='1';c.fillStyle=on?LG:'rgba(255,255,255,.08)';c.fillRect(X0-30*s+k*9*s,yc-64*s+r*20*s,7*s,16*s);c.fillRect(X1+(k-4)*9*s,yc-64*s+r*20*s,7*s,16*s)}
     label(c,'image in',X0,yc+90*s,11*s,'#94a3b8');label(c,'image out',X1,yc+90*s,11*s,'#94a3b8');label(c,'1950s · Narinder Singh Kapany (born in Moga, Punjab)',w*.5,h*.66,13*s,'#fff');label(c,'bundles of fibres carry a whole image',w*.5,h*.695,12*s,LG);c.globalAlpha=1}},
 function(c,w,h,t,st,s){const cx=w*.3,cy=h*.43,L=[[95,'#334155','jacket'],[72,'#f59e0b','strength fibres'],[52,'#64748b','buffer coating'],[38,'rgba(34,211,238,.35)','cladding (125 µm)'],[12,LG,'core (≈ 9 µm)']];
   L.forEach(([r,col],i)=>{c.fillStyle=col;c.beginPath();c.arc(cx,cy,r*s,0,7);c.fill()});c.shadowColor=LG;c.shadowBlur=20*s*(.6+.4*Math.sin(t*6));c.fillStyle=LG;c.beginPath();c.arc(cx,cy,12*s,0,7);c.fill();c.shadowBlur=0;
   L.forEach(([r,col,n],i)=>{const ly=cy-80*s+i*40*s;c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1*s;c.beginPath();c.moveTo(cx+r*s*.7,cy-r*s*.7+i*6*s);c.lineTo(w*.58,ly);c.stroke();label(c,n,w*.6,ly,12*s,i===4?LG:'#e2e8f0','left')});
   const y=h*.66,x0=w*.08,x1=w*.92;c.fillStyle='rgba(34,211,238,.12)';c.fillRect(x0,y-8*s,x1-x0,16*s);for(let i=0;i<8;i++){const f=((t*.5+i/8)%1),x=x0+f*(x1-x0),on=(i*5+3)%3!==0;if(on){c.fillStyle=LG;c.shadowColor=LG;c.shadowBlur=10*s;c.fillRect(x,y-4*s,16*s,8*s);c.shadowBlur=0}}
   label(c,'data = pulses of light',w*.5,y+24*s,13*s,'#fff');label(c,'thinner than a hair · across oceans',w*.5,y+46*s,12*s,'#94a3b8')}
];
