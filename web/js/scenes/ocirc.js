/* ===== OPEN CIRCUITS: the spiral inside a resistor ===== */
(()=>{
const CER='#efe2c6',FILM='#3f3a36',CAP='#9ca3af',CU='#f59e0b',HL='#facc15';
const P1={n:'ocirc-resistors',box:[.03,.3,.94,.37],kb:1};
const BANDS=[['black','#111111'],['brown','#7c4a1e'],['red','#dc2626'],['orange','#f97316'],['yellow','#facc15'],['green','#16a34a'],['blue','#2563eb'],['violet','#8b5cf6'],['grey','#9ca3af'],['white','#f5f5f5']];
const fmtR=r=>r>=1e6?(r/1e6).toFixed(r>=1e7?0:1)+' MΩ':r>=1000?(r/1000).toFixed(r>=1e4?0:1).replace(/\.0$/,'')+' kΩ':Math.round(r)+' Ω';
/* rod with a helical groove: x0..x1 at centre y, radius R; groove covers the rod up to fraction 'cut' */
function rod(c,x0,x1,y,R,s,turns,cut,t,flow){c.fillStyle=CAP;rr(c,x0-16*s,y-R-3*s,18*s,2*R+6*s,4*s);c.fill();rr(c,x1-2*s,y-R-3*s,18*s,2*R+6*s,4*s);c.fill();
  c.strokeStyle='#d1d5db';c.lineWidth=3*s;c.beginPath();c.moveTo(x0-16*s,y);c.lineTo(x0-60*s,y);c.moveTo(x1+16*s,y);c.lineTo(x1+60*s,y);c.stroke();
  const g=c.createLinearGradient(0,y-R,0,y+R);g.addColorStop(0,'#6b625b');g.addColorStop(.35,FILM);g.addColorStop(1,'#1f1b18');c.fillStyle=g;c.fillRect(x0,y-R,x1-x0,2*R);
  if(turns>0){const p=(x1-x0)/turns,xc=x0+(x1-x0)*cut;c.save();c.beginPath();c.rect(x0,y-R,xc-x0,2*R);c.clip();c.strokeStyle=CER;c.lineWidth=Math.min(5*s,p*.35);
    for(let i=-1;i<=turns;i++){c.beginPath();c.moveTo(x0+i*p,y-R);c.lineTo(x0+i*p+p*.5,y+R);c.stroke()}c.restore();
    if(flow){for(let k=0;k<turns*3;k++){const u=((k/3+t*.5)%turns),fr=u%1,yy=y-R+fr*2*R;if(fr>.98)continue;const X=x0+Math.floor(u)*p+p*.5+fr*p*.5;c.fillStyle=HL;c.beginPath();c.arc(X,yy,2.6*s,0,7);c.fill()}}}}
const EX=[[1,0,3,'10 kΩ'],[4,7,2,'4.7 kΩ'],[2,2,1,'220 Ω'],[1,0,2,'1 kΩ'],[4,7,3,'47 kΩ']];
const D=[
 /* 1 · photo */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P1,[[.53,.45,'colour bands = its value',.3,.735],[.67,.82,'wire leads',.76,.775]],HL);label(c,'resistors: they limit how much current flows',w*.5,h*.815,12*s,'#e9d5ff')},
 /* 2 · inside: film on a ceramic rod, groove being cut */
 function(c,w,h,t,st,s){const x0=w*.2,x1=w*.8,y=h*.47,R=34*s,ph=t%10,cut=clamp(ph/5,0,1),turns=8;
   c.fillStyle=CER;c.fillRect(x0,y-R,x1-x0,2*R);
   rod(c,x0,x1,y,R,s,turns,cut,t,ph>5.5);
   if(ph<5){const xc=x0+(x1-x0)*cut;c.strokeStyle='rgba(239,68,68,.9)';c.lineWidth=3*s;c.shadowColor='#ef4444';c.shadowBlur=12*s;c.beginPath();c.moveTo(xc,y-R-60*s);c.lineTo(xc,y-R+4*s);c.stroke();c.shadowBlur=0;label(c,'cutting the groove',xc,y-R-70*s,11.5*s,'#fca5a5')}
   const L=(tx,ty,lx,ly,txt,col)=>{c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.3*s;c.beginPath();c.moveTo(tx,ty);c.lineTo(lx,ly);c.stroke();label(c,txt,lx,ly+(ly>ty?10:-10)*s,12*s,col||'#fff')};
   L(x0+10*s,y+R*.6,w*.2,h*.6,'carbon or metal film');L(x1-30*s,y+R*.2,w*.72,h*.62,'spiral groove',CER);L(x1+8*s,y-R,w*.88,h*.37,'metal cap');
   label(c,'ceramic rod underneath',w*.5,h*.66,12*s,CER);
   if(ph>5.5)label(c,'current must follow the long, narrow strip',w*.5,h*.72,13.5*s,HL);label(c,'magnified · simplified',w*.5,h*.76,10.5*s,'rgba(255,255,255,.55)')},
 /* 3 · more turns, more resistance (interactive) */
 function(c,w,h,t,st,s,dpr){const v=st.touched?dragV(st,w,dpr,.5):(.5-.5*Math.cos(t*.5)),n=Math.round(v*20),x0=w*.2,x1=w*.8,y=h*.4,R=26*s;
   c.fillStyle=CER;c.fillRect(x0,y-R,x1-x0,2*R);rod(c,x0,x1,y,R,s,n,1,t,n>0);
   const d=2,Lr=6,rs=30,Rv=n?rs*n*n*Math.PI*d/Lr:rs*Lr/(Math.PI*d),len=n?n*Math.PI*d:Lr,wid=n?Lr/n:Math.PI*d;
   const bx=w*.1,bw=w*.8;label(c,'path length',bx,h*.51,12*s,'#e9d5ff','left');c.fillStyle='rgba(255,255,255,.12)';c.fillRect(bx,h*.525,bw,10*s);c.fillStyle=HL;c.fillRect(bx,h*.525,bw*clamp(len/130,.02,1),10*s);label(c,len.toFixed(0)+' mm',bx+bw,h*.51,12*s,'#fff','right');
   label(c,'path width',bx,h*.57,12*s,'#e9d5ff','left');c.fillStyle='rgba(255,255,255,.12)';c.fillRect(bx,h*.585,bw,10*s);c.fillStyle='#60a5fa';c.fillRect(bx,h*.585,bw*clamp(wid/6.3,.02,1),10*s);label(c,wid.toFixed(2)+' mm',bx+bw,h*.57,12*s,'#fff','right');
   label(c,`${n} turns  →  R ≈ ${fmtR(Rv)}`,w*.5,h*.65,19*s,'#fff');label(c,'R = ρ × L ÷ A : longer and narrower = more resistance',w*.5,h*.69,12*s,'#e9d5ff');
   label(c,'factories watch a meter and stop cutting at the target value',w*.5,h*.725,11.5*s,HL);label(c,'illustrative numbers · ↔ drag to add turns',w*.5,h*.76,11*s,'rgba(255,255,255,.6)')},
 /* 4 · the colour code (tap) */
 function(c,w,h,t,st,s){if(tapEdge(st)){st.k=((st.k||0)+1)%EX.length;st.touched=1;st.kt=t}const k=st.touched?st.k||0:Math.floor(t/4.5)%EX.length,[a,b,m,txt]=EX[k];
   const x0=w*.22,x1=w*.78,y=h*.4,R=30*s;c.strokeStyle='#d1d5db';c.lineWidth=3*s;c.beginPath();c.moveTo(w*.06,y);c.lineTo(w*.94,y);c.stroke();
   c.fillStyle='#e7d3ad';rr(c,x0,y-R,x1-x0,2*R,R);c.fill();
   const bx=[.2,.33,.46,.78].map(f=>x0+(x1-x0)*f),bc=[BANDS[a][1],BANDS[b][1],BANDS[m][1],'#c8a13a'];bx.forEach((x,i)=>{c.fillStyle=bc[i];c.fillRect(x-7*s,y-R+1*s,14*s,2*R-2*s)});
   ['1st digit','2nd digit','× zeros','tolerance'].forEach((n,i)=>label(c,n,bx[i],y+R+(i%2?26:14)*s,10.5*s,'#e9d5ff'));
   const val=(a*10+b)*Math.pow(10,m);label(c,`${BANDS[a][0]} ${a} · ${BANDS[b][0]} ${b} · ${BANDS[m][0]} = add ${m} zero${m===1?'':'s'}`,w*.5,h*.52,13.5*s,'#fff');
   label(c,`${a}${b}${'0'.repeat(m)} Ω  =  ${txt}`,w*.5,h*.565,20*s,HL);label(c,'gold band: ±5%',w*.5,h*.6,12*s,'#e5c76b');
   const cw=w*.086,cy=h*.67;BANDS.forEach(([n,col],i)=>{const x=w*.07+i*cw;c.fillStyle=col;rr(c,x,cy,cw-3*s,24*s,4*s);c.fill();label(c,String(i),x+cw/2-1.5*s,cy+12*s,12*s,i<2||i===6||i===7?'#fff':'#111')});
   label(c,'0 black … 9 white',w*.5,h*.72,11*s,'rgba(255,255,255,.6)');label(c,'tap for another example',w*.5,h*.765,11.5*s,'rgba(255,255,255,.7)')}
];
MOTIONS.ocirc={topic:'ocirc',quiz:'ocirc-1',voice:'bf_emma',audio:'ocirc',dur:[11.35, 14.55, 15.96, 15.58],scenes:[
{title:"A secret under the paint",say:"These are resistors, maybe the most common part in all of electronics. Their job is to limit how much current flows. But under the paint, many of them hide something neat: a tiny spiral, cut on purpose.",hold:1500,draw:D[0],pic:P1},
{title:"Inside: a spiral cut",say:"A film resistor starts as a ceramic rod, coated with a thin layer of carbon or metal. A machine then cuts a spiral groove into that coating. Now the current can't go straight across. It has to follow a long, narrow strip, winding around and around the rod.",hold:1500,draw:D[1]},
{title:"More turns, more resistance",say:"Resistance follows a simple rule: R equals rho, times length, divided by area. A longer path means more resistance, and so does a narrower one. The spiral does both at once. Factories even watch a meter while cutting, and stop the moment it hits the target. Drag to add turns.",hold:1500,draw:D[2]},
{title:"Reading the bands",say:"The coloured bands tell you the value. The first two are digits, and the third says how many zeros to add. Brown, black, orange means one, zero, and three zeros: ten thousand ohms, or ten kilohms. A gold band means it's accurate to within five percent. Tap for more examples.",hold:1500,draw:D[3]}
]};
})();
