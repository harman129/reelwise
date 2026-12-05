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
     for(let i=0;i<N;i++){const y=yc-60*s+i*20*s;c.strokeStyle='rgba(34,211,238,.35)';c.lineWidth=14*s;c.beginPath();c.moveTo(X0+40*s,y);c.bezierCurveTo(w*.4,y+50*s,w*.6,y-50*s,X1-40*s,y);c.stroke()}
     for(let r=0;r<7;r++)for(let k=0;k<7;k++){const on=A[r][k]==='1';c.fillStyle=on?LG:'rgba(255,255,255,.08)';c.fillRect(X0-30*s+k*9*s,yc-64*s+r*20*s,7*s,16*s);c.fillRect(X1+(k-4)*9*s,yc-64*s+r*20*s,7*s,16*s)}
     label(c,'image in',X0,yc+90*s,11*s,'#94a3b8');label(c,'image out',X1,yc+90*s,11*s,'#94a3b8');label(c,'1950s · Narinder Singh Kapany (born in Moga, Punjab)',w*.5,h*.66,13*s,'#fff');label(c,'bundles of fibres carry a whole image',w*.5,h*.695,12*s,LG);label(c,'each fibre keeps its place, like pixels',w*.5,h*.725,11.5*s,'#94a3b8');c.globalAlpha=1}},
 function(c,w,h,t,st,s){const cx=w*.3,cy=h*.43,L=[[95,'#334155','jacket'],[72,'#f59e0b','strength fibres'],[52,'#64748b','buffer coating'],[38,'rgba(34,211,238,.35)','cladding (125 µm)'],[12,LG,'core (≈ 9 µm)']];
   L.forEach(([r,col],i)=>{c.fillStyle=col;c.beginPath();c.arc(cx,cy,r*s,0,7);c.fill()});c.shadowColor=LG;c.shadowBlur=20*s*(.6+.4*Math.sin(t*6));c.fillStyle=LG;c.beginPath();c.arc(cx,cy,12*s,0,7);c.fill();c.shadowBlur=0;
   L.forEach(([r,col,n],i)=>{const ly=cy-80*s+i*40*s;c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1*s;c.beginPath();c.moveTo(cx+r*s*.7,cy-r*s*.7+i*6*s);c.lineTo(w*.58,ly);c.stroke();label(c,n,w*.6,ly,12*s,i===4?LG:'#e2e8f0','left')});
   const y=h*.66,x0=w*.08,x1=w*.92;c.fillStyle='rgba(34,211,238,.12)';c.fillRect(x0,y-8*s,x1-x0,16*s);for(let i=0;i<8;i++){const f=((t*.5+i/8)%1),x=x0+f*(x1-x0),on=(i*5+3)%3!==0;if(on){c.fillStyle=LG;c.shadowColor=LG;c.shadowBlur=10*s;c.fillRect(x,y-4*s,16*s,8*s);c.shadowBlur=0}}
   label(c,'data = pulses of light',w*.5,y+24*s,13*s,'#fff');label(c,'cross-section not to scale',w*.3,h*.43+108*s,10.5*s,'#94a3b8');label(c,'thinner than a hair · across oceans',w*.5,y+46*s,12*s,'#94a3b8')}
];

/* ----- scene list: titles, narration, timings ----- */
MOTIONS.fiber={topic:'pinv',quiz:'pinv-1',voice:'bf_emma',theme:'light',audio:'fiber',dur:[11.43, 13.9, 17.76, 12.63],scenes:[
{a:"fiber-1",title:"Light that follows glass",say:"Light normally travels in straight lines. But shine a laser into a clear glass or plastic rod, and the beam stays trapped inside, bouncing from wall to wall. Look closely, and you can see the zigzag.",hold:1500,draw:FIB[0],pic:PIC_F1},
{a:"fiber-2",title:"Total internal reflection",say:"That's total internal reflection. When light inside the glass hits the edge at a shallow enough angle, it can't escape. It reflects back in, again and again, all the way down. Drag sideways to change the angle, and watch it leak out when it's too steep.",hold:1500,draw:FIB[1]},
{a:"fiber-3",title:"From a water jet to Punjab's Kapany",say:"The idea is old. In 1841, Daniel Colladon guided light along a curved jet of water. In the 1950s, Narinder Singh Kapany, born in Moga, Punjab, showed that bundles of glass fibres could carry whole images, and he popularized the name fibre optics.",hold:1500,draw:FIB[2]},
{a:"fiber-4",title:"The internet is light",say:"A real fibre has a glass core, a cladding that keeps the light in, and protective layers outside. Strands thinner than a hair now carry most of the world's internet traffic, as flashes of light, across continents and under oceans.",hold:1500,draw:FIB[3]}
]};
