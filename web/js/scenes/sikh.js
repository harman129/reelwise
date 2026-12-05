/* ===== SIKH EMPIRE ENGINEERING (parchment) ===== */
(()=>{
const INK='#3b2a1a',RD='#8b2d1a',MU='#6b5640',FIRE='#e8590c';
const P1={n:'sikh-ranjit',box:[.15,.3,.7,.43],kb:1},P4={n:'sikh-zamburak',box:[.08,.3,.84,.41]};
function soldier(c,x,y,s,ph,col){const sw=Math.sin(ph)*5*s;c.strokeStyle=col;c.fillStyle=col;c.lineWidth=2.2*s;c.lineCap='round';
  c.beginPath();c.arc(x,y-24*s,4.5*s,0,7);c.fill();c.fillRect(x-4*s,y-31*s,8*s,3*s);
  c.beginPath();c.moveTo(x,y-19*s);c.lineTo(x,y-6*s);c.moveTo(x,y-6*s);c.lineTo(x+sw,y+6*s);c.moveTo(x,y-6*s);c.lineTo(x-sw,y+6*s);c.moveTo(x,y-16*s);c.lineTo(x+5*s,y-9*s);c.stroke();
  c.lineWidth=1.6*s;c.beginPath();c.moveTo(x+5*s,y-9*s);c.lineTo(x+5*s,y-36*s);c.stroke()}
function camel(c,x,y,s,t){const st=t*3.2;c.fillStyle='#b08850';c.strokeStyle=INK;c.lineWidth=1.6*s;
  const legs=[-34,-22,22,34];legs.forEach((lx,i)=>{const a=Math.sin(st+(i%2?Math.PI:0)+(i>1?.6:0))*.35;c.save();c.translate(x+lx*s,y-30*s);c.rotate(a);c.fillRect(-3*s,0,6*s,34*s);c.restore()});
  c.beginPath();c.ellipse(x,y-40*s,46*s,20*s,0,0,7);c.fill();c.stroke();
  c.beginPath();c.moveTo(x+38*s,y-44*s);c.quadraticCurveTo(x+62*s,y-50*s,x+60*s,y-80*s);c.lineTo(x+72*s,y-84*s);c.quadraticCurveTo(x+80*s,y-80*s,x+76*s,y-74*s);c.lineTo(x+66*s,y-74*s);c.quadraticCurveTo(x+68*s,y-46*s,x+44*s,y-32*s);c.closePath();c.fill();c.stroke();
  c.fillStyle=INK;c.beginPath();c.arc(x+70*s,y-80*s,1.6*s,0,7);c.fill();
  c.fillStyle='#7a2e1e';rr(c,x-26*s,y-66*s,40*s,14*s,5*s);c.fill();c.fillStyle='#c9a227';c.fillRect(x-26*s,y-58*s,40*s,3*s)}
const D=[
 /* 1 · Ranjit Singh */
 function(c,w,h,t,st,s){label(c,'Maharaja Ranjit Singh (1780–1839)',w*.5,h*.765,14*s,INK);if(t>3)label(c,'drawn by Emily Eden, who met him in 1838',w*.5,h*.8,12*s,MU)},
 /* 2 · drilled army + foundries */
 function(c,w,h,t,st,s){const y0=h*.42,march=(t*14*s)%(46*s);c.save();c.beginPath();c.rect(w*.04,h*.3,w*.92,h*.18);c.clip();
   for(let r=0;r<2;r++)for(let k=-1;k<9;k++)soldier(c,w*.04+k*46*s+march+r*20*s,y0-8*s+r*38*s,s*1.05,t*5.4,r===1?RD:INK);c.restore();
   label(c,'trained in European-style drill',w*.5,h*.505,13*s,INK);label(c,'officers such as Allard (France) and Ventura (Italy)',w*.5,h*.535,11.5*s,MU);
   const fx=w*.24,fy=h*.68,cyc=t%7,pour=clamp((cyc-1)/4,0,1);
   c.fillStyle='#7c4a2d';rr(c,fx-44*s,fy-60*s,88*s,72*s,6*s);c.fill();c.strokeStyle=INK;c.lineWidth=2*s;c.stroke();
   for(let i=0;i<3;i++)for(let j=0;j<4;j++){c.strokeStyle='rgba(59,42,26,.4)';c.strokeRect(fx-44*s+j*22*s+(i%2)*11*s,fy-60*s+i*14*s,22*s,14*s)}
   const gl=.6+.4*Math.sin(t*9);c.fillStyle=`rgba(232,89,12,${gl})`;rr(c,fx-20*s,fy-18*s,40*s,24*s,10*s);c.fill();
   const lx=fx+58*s,ly=fy-48*s,tilt=cyc>1&&cyc<5.5?.7:0;c.save();c.translate(lx,ly);c.rotate(tilt);c.fillStyle='#4b3a2a';c.beginPath();c.moveTo(-16*s,-10*s);c.lineTo(16*s,-10*s);c.lineTo(11*s,12*s);c.lineTo(-11*s,12*s);c.closePath();c.fill();c.fillStyle=FIRE;c.fillRect(-14*s,-10*s,28*s,5*s);c.restore();
   const mx=w*.5,my=fy-6*s,ML=w*.4;if(tilt){c.strokeStyle=FIRE;c.lineWidth=5*s;c.beginPath();c.moveTo(lx+16*s,ly+4*s);c.quadraticCurveTo(mx+10*s,ly,mx+14*s,my-14*s);c.stroke()}
   c.strokeStyle=INK;c.lineWidth=2*s;c.beginPath();c.moveTo(mx,my-12*s);c.lineTo(mx+ML,my-8*s);c.lineTo(mx+ML,my+8*s);c.lineTo(mx,my+12*s);c.closePath();c.stroke();
   c.fillStyle=FIRE;c.globalAlpha=.85;c.beginPath();c.moveTo(mx,my-12*s);c.lineTo(mx+ML*pour,my-12*s+4*s*pour);c.lineTo(mx+ML*pour,my+12*s-4*s*pour);c.lineTo(mx,my+12*s);c.closePath();c.fill();c.globalAlpha=1;
   c.beginPath();c.arc(mx-6*s,my,9*s,0,7);c.strokeStyle=INK;c.stroke();
   label(c,'Lahore’s foundries cast cannon',w*.5,h*.75,13*s,INK);label(c,'molten bronze poured into a mould (illustration)',w*.5,h*.78,11*s,MU)},
 /* 3 · zamburak on a camel (interactive) */
 function(c,w,h,t,st,s,dpr){const gy=h*.66,sc=(t*40*s)%(80*s);
   c.strokeStyle=INK;c.lineWidth=2*s;c.beginPath();for(let x=0;x<=w;x+=6*s){const X=x+sc,yy=gy+Math.sin(X/(31*s))*5*s+Math.sin(X/(13*s))*2*s;x?c.lineTo(x,yy):c.moveTo(x,yy)}c.stroke();
   for(let i=0;i<9;i++){const x=((i*97*s-sc*1)%(w+60*s)+w+60*s)%(w+60*s)-30*s;c.fillStyle='#8a7350';c.beginPath();c.ellipse(x,gy+4*s,(8+i%3*5)*s,(5+i%2*3)*s,0,Math.PI,0);c.fill()}
   const K=1.85,bob=Math.abs(Math.sin(t*3.2))*4*s,cx=w*.4,cy=gy-4*s-bob;camel(c,cx,cy,s*K,t);
   if(tapEdge(st)){st.fire=t;st.touched=1}const dragA=st.touched&&st.px!=null?clamp((st.px*dpr/w-.5)*2,-1,1):Math.sin(t*.9);const a=-.15-dragA*.55;
   const px=cx-6*s*K,py=cy-66*s*K;c.strokeStyle=INK;c.lineWidth=4*s;c.beginPath();c.moveTo(px,py+4*s);c.lineTo(px,py-12*s);c.stroke();c.fillStyle=INK;c.beginPath();c.arc(px,py-12*s,4*s,0,7);c.fill();
   c.save();c.translate(px,py-12*s);c.rotate(a);c.fillStyle='#5b4632';rr(c,-34*s,-6*s,44*s,12*s,4*s);c.fill();c.fillStyle='#2b2118';rr(c,4*s,-4.5*s,96*s,9*s,4*s);c.fill();c.fillStyle='#c9a227';c.fillRect(30*s,-5*s,4*s,10*s);c.fillRect(70*s,-5*s,4*s,10*s);c.restore();
   const mx=px+Math.cos(a)*100*s,my=py-12*s+Math.sin(a)*100*s;if(st.fire!=null&&t-st.fire<1.6){const f=(t-st.fire)/1.6;for(let i=0;i<7;i++){c.fillStyle=`rgba(120,110,100,${.55*(1-f)})`;c.beginPath();c.arc(mx+Math.cos(a)*(14+i*6)*s*f*2+Math.sin(i)*6*s,my+Math.sin(a)*(14+i*6)*s*f*2-i*2*s*f,(6+i*2)*s*(.5+f),0,7);c.fill()}if(f<.15){c.fillStyle=FIRE;c.beginPath();c.arc(mx,my,8*s,0,7);c.fill()}}
   label(c,'zamburak: Persian for “little wasp”',w*.5,h*.725,14*s,INK);label(c,'a light swivel gun on a camel’s saddle',w*.5,h*.755,12*s,MU);
   label(c,'↔ drag to swivel · tap to fire',w*.5,h*.79,11.5*s,RD)},
 /* 4 · engraving of a real saddle gun */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P4,[[.2,.2,'gun barrel',.18,.745],[.33,.31,'swivel mount',.8,.745],[.55,.6,'decorated saddle',.6,.785]],RD);
   label(c,'“Camel saddle and mounted gun, from Lahore” · 19th-century engraving',w*.5,h*.815,10.5*s,MU)}
];
MOTIONS.sikh={topic:'sikh',quiz:'sikh-1',voice:'bf_emma',theme:'parch',audio:'sikh',dur:[18.94, 15.84, 14.79, 17.16],scenes:[
{title:"The Lion of Punjab",say:"In 1799, an eighteen year old Sikh leader named Ranjit Singh rode into Lahore and took the city. Two years later, he was proclaimed Maharaja of Punjab, and he went on to build an empire. This drawing is by the English artist Emily Eden, who met him in 1838.",hold:1500,draw:D[0],pic:P1},
{title:"A modern army",say:"Ranjit Singh built one of the strongest armies in Asia. He hired European veterans, like the Frenchman Jean-François Allard and the Italian Jean-Baptiste Ventura, to drill his troops in the European style. And in Lahore, his own foundries cast cannon for his artillery.",hold:1500,draw:D[1]},
{title:"Guns on camels",say:"One unusual weapon was the zamburak, from the Persian word for a little wasp. It was a light swivel gun mounted on a camel's saddle. Where wheeled guns got stuck on rough ground, camels kept going, and the gunner could swing the barrel to aim. Drag to swivel it, and tap to fire.",hold:1500,draw:D[2]},
{title:"A camel gun from Lahore",say:"This engraving shows a real camel saddle and mounted gun from Lahore. After the Anglo-Sikh Wars of the 1840s, British officers wrote with respect about the Sikh artillery they had faced. Local skill, plus borrowed ideas, had made Punjab a serious military power.",hold:1500,draw:D[3],pic:P4}
]};
})();
