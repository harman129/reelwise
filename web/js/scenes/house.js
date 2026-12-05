/* ===== BUILD YOUR OWN HOUSE: why studs are 16 inches apart (blueprint) ===== */
(()=>{
const WH='#ffffff',LN='rgba(255,255,255,.85)',MU='rgba(255,255,255,.7)',FA='rgba(255,255,255,.35)';
const P1={n:'house-frame',box:[.03,.3,.94,.37],kb:1};
const NICE=[12,16,19.2,24],CYC=[16,18,24,12,19.2,21];
function studs(c,x0,sc,y0,y1,sp,maxIn,s,grow){for(let p=0;p<=maxIn+.01;p+=sp){const x=x0+p*sc;c.fillStyle='rgba(255,255,255,.55)';const hh=(y1-y0)*(grow==null?1:grow);c.fillRect(x-.75*sc,y1-hh,1.5*sc,hh);c.strokeStyle=WH;c.lineWidth=1*s;c.strokeRect(x-.75*sc,y1-hh,1.5*sc,hh)}}
const D=[
 /* 1 · photo */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P1,[[.35,.22,'roof trusses',.2,.735],[.25,.52,'wall studs',.5,.735],[.66,.47,'sheathing panels',.8,.735]],'#e8f1ff');label(c,'a wood-frame house going up · New Jersey',w*.5,h*.785,12*s,MU)},
 /* 2 · spacing vs a 4×8 sheet (interactive) */
 function(c,w,h,t,st,s,dpr){let sp;if(st.touched){sp=lerp(10,26,dragV(st,w,dpr,.375));sp=Math.round(sp*10)/10;for(const n of NICE)if(Math.abs(sp-n)<.45)sp=n}else{const k=Math.floor(t/2.8)%CYC.length,pk=CYC[(k+CYC.length-1)%CYC.length],f=clamp((t%2.8)/.6,0,1);sp=f<1?lerp(pk,CYC[k],f*f*(3-2*f)):CYC[k]}
   const x0=w*.07,sc=w*.86/120,y0=h*.36,y1=h*.6;c.strokeStyle=LN;c.lineWidth=2*s;c.strokeRect(x0-1*sc,y0-6*s,121*sc,6*s);c.strokeRect(x0-1*sc,y1,121*sc,6*s);
   studs(c,x0,sc,y0,y1,sp,120,s);
   const ok=Math.abs(96/sp-Math.round(96/sp))<.002;c.fillStyle='rgba(255,255,255,.16)';c.fillRect(x0,y0+8*s,96*sc,y1-y0-16*s);c.setLineDash([6*s,4*s]);c.strokeStyle=WH;c.lineWidth=2.5*s;c.strokeRect(x0,y0+8*s,96*sc,y1-y0-16*s);c.setLineDash([]);
   label(c,'4 × 8 ft sheet = 96 in',x0+48*sc,y0+24*s,13*s,WH);
   const ex=x0+96*sc;c.strokeStyle=ok?WH:'#fff';c.lineWidth=3*s;c.beginPath();c.arc(ex,(y0+y1)/2,14*s,0,7);c.stroke();label(c,ok?'✓':'✗',ex,(y0+y1)/2,16*s,WH);
   label(c,`studs ${sp%1?sp.toFixed(1):sp} in apart (on centre)`,w*.5,h*.655,16*s,WH);
   const q=96/sp;label(c,ok?`96 ÷ ${sp%1?sp.toFixed(1):sp} = ${Math.round(q)} ✓ the sheet edge lands on a stud`:`96 ÷ ${sp%1?sp.toFixed(1):sp} = ${q.toFixed(2)} ✗ the edge misses: nothing to nail`,w*.5,h*.69,13*s,WH);
   label(c,`${Math.floor(120/sp)+1} studs in a 10 ft wall · wider = less lumber, but weaker`,w*.5,h*.725,11.5*s,MU);label(c,'↔ drag to change the spacing',w*.5,h*.76,11*s,FA)},
 /* 3 · platform framing */
 function(c,w,h,t,st,s){const T=t%15,stg=Math.min(6,Math.floor(T/2)),f=clamp((T%2)/1.4,0,1),x0=w*.14,x1=w*.86,gy=h*.74,sc=(x1-x0)/40;
   c.strokeStyle=MU;c.lineWidth=2*s;c.beginPath();c.moveTo(w*.04,gy);c.lineTo(w*.96,gy);c.stroke();for(let i=0;i<14;i++){c.beginPath();c.moveTo(w*.06+i*w*.065,gy);c.lineTo(w*.04+i*w*.065,gy+8*s);c.stroke()}
   const a=k=>stg>k?1:stg===k?f:0;
   if(a(0)>0){c.globalAlpha=a(0);c.fillStyle='rgba(255,255,255,.3)';c.fillRect(x0,gy-h*.035,x1-x0,h*.035);c.strokeStyle=WH;c.strokeRect(x0,gy-h*.035,x1-x0,h*.035);c.globalAlpha=1}
   const deck=(y,al)=>{if(al<=0)return;c.globalAlpha=al;c.strokeStyle=WH;c.lineWidth=1.5*s;c.strokeRect(x0,y-h*.02,x1-x0,h*.02);for(let i=0;i<=20;i++){const x=x0+i*(x1-x0)/20;c.beginPath();c.moveTo(x,y-h*.02);c.lineTo(x,y-h*.006);c.stroke()}c.fillStyle='rgba(255,255,255,.55)';c.fillRect(x0,y-h*.024,x1-x0,h*.006);c.globalAlpha=1};
   const wallH=h*.12,y1=gy-h*.035,d1=y1-h*.024,y2=d1-wallH,d2=y2-h*.024,y3=d2-wallH;
   deck(y1,a(1));if(a(2)>0){c.strokeStyle=WH;c.lineWidth=1.5*s;c.strokeRect(x0,d1-wallH*a(2),x1-x0,wallH*a(2));studs(c,x0,sc,d1-wallH,d1,4,40,s,a(2))}
   deck(y2+h*.024,a(3));if(a(4)>0){c.strokeStyle=WH;c.strokeRect(x0,d2-wallH*a(4),x1-x0,wallH*a(4));studs(c,x0,sc,d2-wallH,d2,4,40,s,a(4))}
   if(a(5)>0){c.globalAlpha=a(5);c.strokeStyle=WH;c.lineWidth=2*s;const ap=y3-h*.09;c.beginPath();c.moveTo(x0-10*s,y3);c.lineTo((x0+x1)/2,ap);c.lineTo(x1+10*s,y3);c.closePath();c.stroke();for(let i=1;i<6;i++){const x=lerp(x0,x1,i/6);c.beginPath();c.moveTo(x,y3);c.lineTo((x0+x1)/2,ap+ (Math.abs(x-(x0+x1)/2)/((x1-x0)/2))*(y3-ap));c.stroke()}c.globalAlpha=1}
   const N=['concrete foundation','1st floor deck: joists + plywood','walls framed flat, then tilted up','the floor becomes a platform for the next walls','2nd-storey walls','roof trusses on top','platform framing'][stg];
   label(c,N,w*.5,h*.785,14*s,WH)},
 /* 4 · 2×4 vs 2×6 */
 function(c,w,h,t,st,s){const IN=13*s,yb=h*.6;[[w*.27,3.5,'2×4','really 1½ × 3½ in','≈ R-13 to R-15'],[w*.73,5.5,'2×6','really 1½ × 5½ in','≈ R-19 to R-21']].forEach(([x,dp,n,real,rv],k)=>{const pw=w*.38,top=yb-dp*IN;
   c.fillStyle='rgba(255,255,255,.75)';c.fillRect(x-pw/2,yb,pw,.5*IN);c.fillStyle='rgba(255,255,255,.45)';c.fillRect(x-pw/2,top-.5*IN,pw,.5*IN);
   c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.3*s;c.beginPath();for(let xx=x-pw/2;xx<x+pw/2-4*s;xx+=8*s){c.moveTo(xx,yb);c.lineTo(xx+4*s,top);c.lineTo(xx+8*s,yb)}c.stroke();
   c.fillStyle='rgba(255,255,255,.85)';c.fillRect(x-.75*IN,top,1.5*IN,dp*IN);label(c,'stud',x,top+dp*IN/2,10*s,'#0d3b8c');
   label(c,n,x,top-24*s,20*s,WH);label(c,real,x,yb+24*s,11.5*s,MU);label(c,rv,x,yb+42*s,13*s,WH);
   const heat=k?.45:1;for(let i=0;i<3;i++){const q=((t*.6+i/3)%1);c.globalAlpha=heat*(1-q);arrow(c,x-pw*.3+i*pw*.3,yb+.5*IN-q*0,x-pw*.3+i*pw*.3,top-.5*IN-q*30*s,WH,2*s);c.globalAlpha=1}});
   label(c,'inside: drywall',w*.5,yb+60*s,10.5*s,MU);label(c,'deeper studs → thicker insulation → less heat lost',w*.5,h*.745,12.5*s,WH);label(c,'24 in spacing where code allows: less wood, more insulation',w*.5,h*.78,11.5*s,MU)}
];
MOTIONS.house={topic:'house',quiz:'house-1',voice:'af_heart',theme:'blue',audio:'house',dur:[13.56, 17.16, 15.65, 18.0],scenes:[
{title:"The 16-inch rule",say:"Most houses in North America are built like this: a skeleton of wooden studs, covered with sheets of sheathing. And if you measure, the studs are almost always sixteen inches apart, centre to centre. That number isn't random.",hold:1500,draw:D[0],pic:P1},
{title:"Why 16 inches?",say:"A standard sheet of plywood or drywall is four feet by eight feet: ninety six inches long. Ninety six divided by sixteen is exactly six, so every sheet edge lands on a stud, where it can be nailed. Twelve and twenty four inches work too. Drag to try other spacings.",hold:1500,draw:D[1]},
{title:"Built in layers",say:"Houses go up in layers. Builders frame a flat floor deck, assemble each wall lying down on it, then tilt the walls up into place. That floor then becomes a platform for the next set of walls, and the roof trusses go on top. It's called platform framing.",hold:1500,draw:D[2]},
{title:"2×4 or 2×6?",say:"A two by four is really one and a half by three and a half inches. In cold climates, builders often use two by sixes, five and a half inches deep, to fit thicker insulation. And where the building code allows, spacing them twenty four inches apart saves lumber and leaves more room for insulation.",hold:1500,draw:D[3]}
]};
})();
