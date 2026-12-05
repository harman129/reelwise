/* ===== WWII: THE CAVITY MAGNETRON (radar screen) ===== */
(()=>{
const G='#4ade80',GD='rgba(74,222,128,.55)',CU='#c2773a',BG='#04130a';
const P1={n:'ww2-magnetron',box:[.1,.3,.8,.39],kb:1},P4={n:'ww2-h2s',box:[.03,.3,.94,.38],kb:1},P5={n:'ww2-oven',box:[.03,.3,.94,.38]};
const D=[
 /* 1 · the original magnetron */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P1,[[.41,.3,'one of six cavities',.28,.735],[.47,.48,'cathode goes in the centre',.66,.775]],G);
   label(c,'Birmingham, February 1940',w*.5,h*.82,12*s,'#bbf7d0')},
 /* 2 · how it rings */
 function(c,w,h,t,st,s){const cx=w*.42,cy=h*.5,R=118*s,bore=.3*R,cd=.64*R,cr=.17*R,sp=t*2.2;
   c.fillStyle=CU;c.beginPath();c.arc(cx,cy,R,0,7);c.fill();c.strokeStyle='#f0b27a';c.lineWidth=2*s;c.stroke();
   for(let k=0;k<6;k++){const a=k*Math.PI/3,x=cx+Math.cos(a)*cd,y=cy+Math.sin(a)*cd,ring=Math.sin(t*9)*(k%2?1:-1);
     c.fillStyle=BG;c.beginPath();c.arc(x,y,cr,0,7);c.fill();c.save();c.translate(cx,cy);c.rotate(a);c.fillRect(bore-2*s,-.045*R,cd-bore,.09*R);c.restore();
     const mx=cx+Math.cos(a)*bore*1.05,my=cy+Math.sin(a)*bore*1.05;c.fillStyle=ring>0?`rgba(74,222,128,${.25+.5*ring})`:`rgba(244,114,182,${.25-.5*ring})`;c.beginPath();c.arc(mx,my,7*s,0,7);c.fill()}
   c.fillStyle=BG;c.beginPath();c.arc(cx,cy,bore,0,7);c.fill();
   const g=c.createRadialGradient(cx,cy,0,cx,cy,.11*R);g.addColorStop(0,'#fff7ed');g.addColorStop(1,'#f97316');c.fillStyle=g;c.beginPath();c.arc(cx,cy,.1*R,0,7);c.fill();
   for(let k=0;k<3;k++)for(let i=0;i<14;i++){const f=((i/14+t*.9)%1),r=.11*R+f*(bore-.13*R),a=sp+k*2*Math.PI/3+f*1.1+Math.sin(i*7.3)*.06;c.fillStyle=`rgba(125,211,252,${.35+.6*f})`;c.beginPath();c.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,2.2*s,0,7);c.fill()}
   const ox=cx+R,oy=cy;c.strokeStyle='#e5e7eb';c.lineWidth=4*s;c.beginPath();c.moveTo(cx+cd+cr,cy);c.lineTo(ox+26*s,oy);c.stroke();
   for(let i=0;i<4;i++){const f=((t*.8+i/4)%1),rr2=10*s+f*60*s;c.strokeStyle=`rgba(74,222,128,${1-f})`;c.lineWidth=2.5*s;c.beginPath();c.arc(ox+26*s,oy,rr2,-.6,.6);c.stroke()}
   label(c,'microwaves out',ox+50*s,oy-44*s,11.5*s,G);
   label(c,'⊗ magnet field (into screen) curls the electrons',w*.5,h*.69,12*s,'#d1fae5');
   c.strokeStyle='rgba(253,186,116,.7)';c.lineWidth=1.5*s;c.beginPath();c.moveTo(cx+6*s,cy+6*s);c.lineTo(w*.84,h*.6);c.stroke();label(c,'hot cathode',w*.84,h*.615,11.5*s,'#fdba74');label(c,'electron spokes sweep past the slots',w*.5,h*.725,12*s,'#7dd3fc');
   label(c,'each cavity “rings” ≈ 3 billion times a second',w*.5,h*.76,12.5*s,G);label(c,'simplified · not to scale',w*.5,h*.795,10.5*s,'rgba(209,250,229,.6)')},
 /* 3 · why short waves matter (interactive) */
 function(c,w,h,t,st,s,dpr){const v=st.touched?dragV(st,w,dpr,.7):.7*(.5-.5*Math.cos(t*.55)),lam=Math.pow(10,Math.log10(1.5)-v*(Math.log10(1.5)-Math.log10(.03))),Dm=.7,bw=Math.min(160,70*lam/Dm),half=bw/2*Math.PI/180;
   const nx=w*.16,ny=h*.5,sweep=.2*Math.sin(t*1.2),L=w*.8,T=[[w*.84,h*.445],[w*.84,h*.555]];
   c.save();c.beginPath();c.rect(0,h*.31,w,h*.35);c.clip();c.fillStyle='rgba(74,222,128,.07)';c.beginPath();c.moveTo(nx,ny);c.arc(nx,ny,L,-.45,.45);c.closePath();c.fill();
   const gr=c.createRadialGradient(nx,ny,0,nx,ny,L);gr.addColorStop(0,'rgba(74,222,128,.55)');gr.addColorStop(1,'rgba(74,222,128,.05)');c.fillStyle=gr;c.beginPath();c.moveTo(nx,ny);c.arc(nx,ny,L,sweep-half,sweep+half);c.closePath();c.fill();
   c.fillStyle='#9ca3af';c.beginPath();c.moveTo(nx+8*s,ny);c.quadraticCurveTo(nx-30*s,ny-22*s,nx-60*s,ny-14*s);c.lineTo(nx-60*s,ny+14*s);c.quadraticCurveTo(nx-30*s,ny+22*s,nx+8*s,ny);c.fill();
   const angs=T.map(([x,y])=>Math.atan2(y-ny,x-nx)),hit=angs.map(a=>Math.abs(a-sweep)<half),sep=Math.abs(angs[0]-angs[1]),apart=bw*Math.PI/180<sep;
   T.forEach(([x,y],i)=>{c.save();c.translate(x,y);c.fillStyle=hit[i]?'#fef08a':'rgba(255,255,255,.35)';c.beginPath();c.moveTo(-16*s,0);c.lineTo(-10*s,-2.5*s);c.lineTo(-2*s,-2.5*s);c.lineTo(6*s,-14*s);c.lineTo(10*s,-14*s);c.lineTo(5*s,-2.5*s);c.lineTo(13*s,-2.5*s);c.lineTo(16*s,-7*s);c.lineTo(18*s,-7*s);c.lineTo(17*s,0);c.lineTo(18*s,7*s);c.lineTo(16*s,7*s);c.lineTo(13*s,2.5*s);c.lineTo(5*s,2.5*s);c.lineTo(10*s,14*s);c.lineTo(6*s,14*s);c.lineTo(-2*s,2.5*s);c.lineTo(-10*s,2.5*s);c.closePath();c.fill();c.restore()});c.restore();
   const ls=lam>=1?lam.toFixed(1)+' m':Math.round(lam*100)+' cm';
   label(c,`wavelength ${ls}  →  beam ≈ ${Math.round(bw)}° wide`,w*.5,h*.69,15*s,'#fff');
   label(c,apart?'✓ narrow enough to tell the two planes apart':'✗ both planes blur into one echo',w*.5,h*.725,13*s,apart?G:'#fca5a5');
   label(c,'rule of thumb: 70° × wavelength ÷ dish size (0.7 m nose dish)',w*.5,h*.76,11*s,'#bbf7d0');
   label(c,st.touched?'↔ drag to change the wavelength':'↔ drag to try it yourself',w*.5,h*.795,11.5*s,'rgba(209,250,229,.65)');
   label(c,'1.5 m: early airborne radar',w*.04,h*.34,11*s,lam>.8?'#fef08a':'rgba(209,250,229,.55)','left');label(c,'10 cm: magnetron radar',w*.04,h*.37,11*s,lam<.2&&lam>.05?'#fef08a':'rgba(209,250,229,.55)','left')},
 /* 4 · H2S */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P4,[[.47,.6,'scanner dish: sweeps the ground',.36,.735],[.82,.62,'its streamlined cover',.7,.775]],G);
   label(c,'H2S radar under a bomber · Tizard Mission, Sept 1940',w*.5,h*.82,11.5*s,'#bbf7d0')},
 /* 5 · microwave oven */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P5,[[.37,.32,'cathode',.5,.735],[.2,.42,'ring magnets',.17,.735],[.55,.86,'copper anode, cut open',.62,.78]],G);
   label(c,'a microwave-oven magnetron, taken apart',w*.5,h*.82,11.5*s,'#bbf7d0')}
];
MOTIONS.ww2={topic:'ww2',quiz:'ww2-1',voice:'bm_george',theme:'radar',audio:'ww2',dur:[18.46, 18.39, 19.42, 19.95, 17.5],scenes:[
{title:"The tube that shrank radar",say:"In February 1940, at the University of Birmingham, John Randall and Harry Boot switched on a small copper block with six holes drilled around a central space. It produced hundreds of watts of microwaves, at a wavelength of about ten centimetres. This is that original magnetron.",hold:1500,draw:D[0],pic:P1},
{title:"How it rings",say:"Inside, a hot cathode gives off electrons. A strong magnet bends their paths, so instead of flying straight to the copper, they swirl around in rotating spokes. As the spokes sweep past each cavity, the cavities ring, like blowing across a bottle, but billions of times a second.",hold:1500,draw:D[1]},
{title:"Why short waves matter",say:"Why did that matter? A radar beam's width depends on its wavelength divided by the size of the antenna. Early airborne radar used waves about one and a half metres long, so its beam was broad and blurry. At ten centimetres, a dish small enough for an aircraft's nose makes a sharp beam. Drag to try it.",hold:1500,draw:D[2]},
{title:"A secret shared",say:"In September 1940, Britain's Tizard Mission carried a magnetron to the United States, where M I T's Radiation Laboratory built radars around it. Soon, sets like this H2S scanner under a bomber could map the ground in the dark, and patrol aircraft could spot surfaced U-boats at night.",hold:1500,draw:D[3],pic:P4},
{title:"From radar to your kitchen",say:"After the war, Raytheon engineer Percy Spencer is said to have noticed a chocolate bar melting in his pocket while he worked near a magnetron. The result was the microwave oven. Open one up today, and you'll find the same parts: a cathode, a copper anode, and magnets.",hold:1500,draw:D[4],pic:P5}
]};
})();
