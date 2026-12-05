/* ===== THE PIPES THAT BREATHE: drain and vent system (plumb · tile theme) ===== */
(()=>{
/* 400x700 design space; drawings stay between y=158 (below the title) and y=600. Simplified, not to scale.
   Fixed colours: waste water teal, air white with a dark outline, sewer gas mustard. */
const INK='#1b2745',TEAL='#12877f',MUS='#c4940f',GREY='#b9c0c9',WH='#ffffff',MUT='#4d5870';
const lift=(c,s)=>clamp((c.canvas.height/s-700)*.4,0,60);
function frame(c,w,s,fn){c.save();c.translate((w-400*s)/2,0);c.scale(s,s);c.translate(0,lift(c,s));fn();c.restore()}
const dur=i=>MOTIONS.r028.dur[i];
function ap(t,t0,d){const u=clamp((t-t0)/d,0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=a;fn();c.restore()}
function tx(c,str,x,y,size,col,wt){c.font=`${wt||700} ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||INK;c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)}
function tag(c,str,x,y,size,col){c.font=`700 ${size}px Inter,system-ui,sans-serif`;const wd=c.measureText(str).width+12;c.fillStyle=WH;rr(c,x-wd/2,y-size*.85,wd,size*1.7,5);c.fill();c.strokeStyle=col||INK;c.lineWidth=1.5;c.stroke();tx(c,str,x,y,size,INK)}
function path(c,p){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))}
function line(c,p,col,lw,cap){c.lineJoin='round';c.lineCap=cap||'round';path(c,p);c.strokeStyle=col;c.lineWidth=lw;c.stroke()}
/* flat rounded tube with dark edge, plus joint collars */
function tube(c,p,wd,col){line(c,p,INK,wd+4);line(c,p,col,wd)}
function collar(c,x,y,wd,vert){c.fillStyle=GREY;c.strokeStyle=INK;c.lineWidth=1.5;rr(c,x-(vert?wd/2+4:4),y-(vert?4:wd/2+4),vert?wd+8:8,vert?8:wd+8,2);c.fill();c.stroke()}
function airArrow(c,x0,y0,x1,y1){arrow(c,x0,y0,x1,y1,INK,4.5);arrow(c,x0+(x1-x0)*.04,y0+(y1-y0)*.04,x1-(x1-x0)*.06,y1-(y1-y0)*.06,WH,2)}
function puff(c,x,y,r){c.fillStyle=MUS;c.beginPath();c.arc(x,y,r,0,7);c.arc(x+r*.9,y+r*.3,r*.7,0,7);c.arc(x-r*.85,y+r*.35,r*.65,0,7);c.fill()}
/* pictures: the engine places the photo; this returns the design-space y of its bottom edge */
const under=(c,s,P)=>(P.box[1]+P.box[3])*c.canvas.height/s-lift(c,s);

/* ---------- the house cross-section ---------- */
const DRAIN=[[[150,358],[150,382],[162,388],[174,376],[190,378],[250,394]],            /* sink: trap, then branch */
  [[92,408],[92,440],[104,446],[116,434],[130,436],[250,460]],                          /* tub */
  [[308,418],[308,440],[250,452]],                                                      /* toilet */
  [[250,394],[250,520],[262,530],[392,540]]];                                           /* stack + building drain */
const VENT=[[[250,394],[250,170]],[[188,378],[188,286],[250,276]]];
function house(c,dc,vc){
  c.fillStyle='rgba(255,255,255,.55)';path(c,[[40,250],[200,170],[360,250],[360,500],[40,500]]);c.closePath();c.fill();
  line(c,[[40,500],[40,250]],INK,4);line(c,[[360,250],[360,500]],INK,4);line(c,[[26,257],[200,170],[374,257]],INK,7);
  line(c,[[40,420],[360,420]],INK,4);line(c,[[8,500],[392,500]],INK,3);
  VENT.forEach(p=>tube(c,p,10,vc));DRAIN.forEach((p,i)=>tube(c,p,i===3?14:10,dc));
  collar(c,250,394,14,true);collar(c,250,488,14,true);collar(c,250,198,10,true);
  /* sink */
  c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=2.5;path(c,[[128,342],[172,342],[163,360],[137,360]]);c.closePath();c.fill();c.stroke();
  line(c,[[140,342],[140,330],[150,330]],INK,3);
  /* tub */
  path(c,[[52,384],[140,384],[132,410],[60,410]]);c.closePath();c.fill();c.stroke();line(c,[[64,410],[62,418]],INK,4);line(c,[[128,410],[130,418]],INK,4);
  /* toilet */
  rr(c,326,362,18,34,3);c.fill();c.stroke();path(c,[[292,390],[342,390],[330,408],[318,418],[298,418],[300,408]]);c.closePath();c.fill();c.stroke();
  tx(c,'sink',150,318,12,MUT);tx(c,'tub',72,371,12,MUT);tx(c,'toilet',308,374,12,MUT);
}
/* dots running along a pipe */
function run(c,p,t,col,speed){flow(c,p,t,speed||40,24,3,col)}

/* ===== 1 · two jobs ===== */
function S1(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(0),a=ap(t,d*.28,.6),b=ap(t,d*.55,.6);
  house(c,a>.5?TEAL:GREY,b>.5?WH:GREY);
  fade(c,a,()=>{DRAIN.forEach(p=>run(c,p,t,WH));arrow(c,268,462,268,492,TEAL,5);arrow(c,200,405,232,414,TEAL,4);tag(c,'drain',300,478,16,TEAL)});
  fade(c,b,()=>{const k=Math.sin(t*3)*4;[[266,232],[172,318]].forEach(([x,y])=>{airArrow(c,x,y,x,y-22+k);airArrow(c,x,y+6,x,y+28-k)});tag(c,'vent',302,262,16)});
  fade(c,ap(t,d*.76,.6),()=>tag(c,'drain, waste and vent (DWV)',200,536+24,16));
  tx(c,'simplified, not to scale',200,592,12,MUT);
})}

/* ===== 2 · downhill: sloped branch, water on the stack wall ===== */
function S2(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(1),go=ap(t,d*.08,d*.3),down=ap(t,d*.38,d*.28);
  const br=[[96,262],[96,318],[112,332],[268,374]];
  line(c,[[290,170],[290,540]],INK,56,'butt');line(c,[[290,170],[290,540]],WH,52,'butt');line(c,br,INK,28,'butt');line(c,br,WH,24,'butt');
  c.fillStyle=WH;c.fillRect(262,362,8,23);                       /* opening from branch into stack */
  c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=3;path(c,[[46,222],[146,222],[126,264],[66,264]]);c.closePath();c.fill();c.stroke();tx(c,'sink',96,206,14,INK);
  /* water in the branch fills only the lower part of the pipe */
  const wp=[[96,264],[96,320],[112,338],[266,380]],L=plen(wp);c.save();c.setLineDash([L*go,L]);line(c,wp,TEAL,9,'butt');c.restore();
  if(go>.1)run(c,wp,t,WH,70);
  /* in the stack: a film on each wall, air in the middle */
  fade(c,go>=1?1:0,()=>{const end=380+160*down;[[268,5],[312,5]].forEach(([x,wd],k)=>{const y0=k?388:374;line(c,[[x,y0],[x,Math.max(y0,end)]],TEAL,wd,'butt');
      flow(c,[[x,y0],[x,Math.max(y0+1,end)]],t,110,30,2,WH)});
    line(c,[[270,376],[290,386],[312,394]],TEAL,4)});
  collar(c,290,230,52,true);collar(c,290,500,52,true);
  fade(c,down,()=>{tag(c,'air',290,460,14);tag(c,'water on the wall',196,470,14,TEAL);arrow(c,252,470,265,470,INK,2);tag(c,'stack',350,200,15)});
  /* slope marker */
  fade(c,ap(t,d*.2,.6),()=>{c.save();c.setLineDash([6,5]);line(c,[[112,332],[258,332]],INK,2);c.restore();arrow(c,236,334,236,360,INK,2.5);tag(c,'slope exaggerated',180,305,13);
    tag(c,'branch pipe',160,392,14);});
  fade(c,ap(t,d*.55,.6),()=>tag(c,'gravity does the work',130,530,15,TEAL));
  tx(c,'close-up, simplified, not to scale',200,576,12,MUT);
})}

/* ---------- the close-up P-trap (scenes 3-5) ---------- */
/* centre line: inlet down, U bend, up to the trap arm, along to the drain. Water spills over at y=WEIR;
   the seal holds while the surface is above DIP (the top of the inside of the bend). */
const WEIR=348,DIP=397,LOW=415;
function trapPath(c){c.beginPath();c.moveTo(130,238);c.lineTo(130,370);c.arc(175,370,45,Math.PI,0,true);c.lineTo(220,350);c.quadraticCurveTo(220,330,242,330);c.lineTo(340,330)}
function trap(c,lvIn,lvOut,gas,vent){
  const st=(col,lw)=>{trapPath(c);c.strokeStyle=col;c.lineWidth=lw;c.lineJoin='round';c.lineCap='butt';c.stroke()};
  tube(c,[[352,240],[352,424]],34,WH);                         /* the drain the arm joins */
  if(vent){line(c,[[288,330],[288,-122]],INK,34,'butt');line(c,[[288,330],[288,-122]],WH,30,'butt')}
  st(INK,46);st(WH,40);
  c.fillStyle=WH;c.fillRect(330,312,12,36);if(vent)c.fillRect(273,305,30,12);
  /* sewer gas sits on the drain side, down to the water surface */
  if(gas>0)fade(c,gas*.55,()=>{c.save();c.beginPath();c.rect(175,200,170,lvOut-200);c.clip();st(MUS,40);c.restore();c.fillStyle=MUS;c.fillRect(337,244,30,176)});
  c.save();c.beginPath();c.rect(100,lvIn,75,200);c.rect(175,lvOut,100,200);c.clip();st(TEAL,40);c.restore();
  c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=3;path(c,[[70,200],[190,200],[162,238],[98,238]]);c.closePath();c.fill();c.stroke();
  collar(c,130,262,46,true);collar(c,258,330,46,false);
  tx(c,'room side',130,186,14,INK);tx(c,'to drain ↓',352,453,13,INK);
}

/* ===== 3 · the water plug ===== */
const P3={n:'r028-trap',box:[.01,.665,.72,.17],kb:false};
function S3(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(2),f=ap(t,.3,d*.28);
  const lv=lerp(LOW+18,WEIR,f);
  trap(c,lv,lv,ap(t,d*.5,.8),false);
  if(f<1){line(c,[[130,236],[130,lv]],TEAL,10,'butt');flow(c,[[130,236],[130,lv]],t,90,22,2.5,WH)}
  fade(c,ap(t,d*.38,.6),()=>{line(c,[[96,WEIR],[88,WEIR],[88,DIP],[96,DIP]],INK,2.5);tag(c,'water seal',48,374,13,TEAL)});
  fade(c,ap(t,d*.62,.6),()=>{for(let i=0;i<3;i++){const q=(t*.35+i/3)%1;puff(c,lerp(322,244,q),330+Math.sin(q*9+i)*4,6)}
    tag(c,'sewer gas stops at the water',268,282,13,MUS);arrow(c,250,294,224,340,INK,2.5)});
  tx(c,'P-trap, side view',172,455-4,12,MUT);
  /* toilet icon: its trap is inside the bowl */
  fade(c,ap(t,d*.8,.6),()=>{c.fillStyle=WH;c.strokeStyle=INK;c.lineWidth=2.5;rr(c,352,478,22,38,3);c.fill();c.stroke();path(c,[[298,506],[374,506],[360,534],[344,552],[312,552],[314,532]]);c.closePath();c.fill();c.stroke();
    line(c,[[312,514],[322,532],[336,534],[346,522],[354,540]],TEAL,6);tag(c,'toilet: trap built in',330,570,12)});
  tx(c,'P-trap under a sink, photo',138,under(c,s,P3)+13,12,MUT);
})}

/* ===== 4 · no vent: the seal can be lost ===== */
function S4(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(3),rush=ap(t,d*.08,.6),push=ap(t,d*.26,d*.3),settle=ap(t,d*.6,d*.12),broke=ap(t,d*.72,.6);
  /* room pressure pushes the inlet side down and water spills over the weir; what is left settles low */
  const lvOut=lerp(WEIR,LOW,settle),lvIn=settle>0?Math.max(DIP,lvOut):lerp(WEIR,DIP,push);   /* never a step under the dip */
  trap(c,lvIn,lvOut,1-broke*.4,false);
  fade(c,rush*(1-broke),()=>{[338,366].forEach(x=>{line(c,[[x,246],[x,420]],TEAL,5,'butt');flow(c,[[x,246],[x,420]],t,130,28,2,WH)})});
  fade(c,(push>.05&&settle<1)?1:0,()=>run(c,[[222,345],[250,342],[336,342],[338,400]],t,TEAL,80));
  fade(c,rush*(1-broke),()=>{airArrow(c,130,248,130,306);tag(c,'room pressure',70,282,12);
    arrow(c,262,330,236,330,INK,2.5);tag(c,'lower pressure',266,284,13)});
  fade(c,broke,()=>{for(let i=0;i<5;i++){const q=(t*.3+i/5)%1;
      const p=[[336,330],[240,330],[220,345],[220,372],[205,398],[175,404],[145,398],[130,370],[130,215],[104,172]];const xy=along(p,q*plen(p));puff(c,xy[0],xy[1],7)}
    tag(c,'seal broken',178,466,14,MUS);arrow(c,178,452,176,412,INK,2.5);tag(c,'gas reaches the room',284,196,13,MUS)});
  tag(c,'no vent: what can go wrong',200,520,17);
  tx(c,'simplified',200,552,12,MUT);
})}

/* ===== 5 · the vent evens the pressure, then up to the roof ===== */
const P5={n:'r028-vent',box:[.12,.665,.76,.17],kb:false};
function S5(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(4),pan=ap(t,d*.55,d*.2);
  c.save();c.beginPath();c.rect(0,158,400,306);c.clip();c.translate(0,pan*320);
  /* roof, above the first view */
  line(c,[[20,-82],[390,-56]],INK,12);
  collar(c,288,200,30,true);
  trap(c,WEIR,WEIR,1,true);
  c.fillStyle=INK;c.beginPath();c.ellipse(288,-122,17,6,0,0,7);c.fill();c.fillStyle=WH;c.fillRect(273,-122,30,14);collar(c,288,-62,30,true);
  [338,366].forEach(x=>{line(c,[[x,246],[x,420]],TEAL,5,'butt');flow(c,[[x,246],[x,420]],t,130,28,2,WH)});
  /* air comes down the vent */
  for(let i=0;i<4;i++){const q=(t*.45+i/4)%1,y=lerp(-90,292,q);airArrow(c,288,y,288,y+26)}
  fade(c,ap(t,d*.14,.6),()=>{airArrow(c,130,248,130,306);airArrow(c,262,330,236,330);tag(c,'room pressure',70,282,12);tag(c,'room pressure',218,282,12);tag(c,'vent',330,214,15)});
  fade(c,ap(t,d*.3,.6),()=>{tag(c,'water stays level',178,456-8,14,TEAL);arrow(c,178,436,176,425,INK,2.5)});
  for(let i=0;i<4;i++){const q=(t*.35+i/4)%1;fade(c,(1-q)*pan,()=>puff(c,288+Math.sin(q*6+i)*14+q*30,-136-q*18,6+q*4))}
  tag(c,'sewer gas leaves above the roof',146,-120,13,MUS);tag(c,'roof',80,-46,14);
  c.restore();
  tx(c,'Vent pipe above a roof edge (black, left), photo',200,under(c,s,P5)+13,12,MUT);
})}

/* ===== 6 · out of the house ===== */
const P6={n:'r028-cleanout',box:[.1,.68,.8,.15],kb:false};
function S6(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(5),out=ap(t,d*.05,d*.25),gur=ap(t,d*.58,.6);
  const K=.7,OX=-2,OY=48;                                 /* house shrunk to make room for the two destinations */
  const sewer=[[272,426],[296,426],[296,300],[322,300]],septic=[[272,426],[322,426]];
  tube(c,sewer,8,TEAL);tube(c,septic,8,TEAL);
  c.save();c.translate(OX,OY);c.scale(K,K);house(c,TEAL,WH);DRAIN.forEach(p=>run(c,p,t,WH,55));
  /* cleanout: a capped branch on the building drain */
  tube(c,[[318,535],[300,508]],12,TEAL);c.fillStyle=GREY;c.strokeStyle=INK;c.lineWidth=2.5;c.save();c.translate(298,505);c.rotate(-.58);rr(c,-11,-5,22,10,2);c.fill();c.stroke();c.restore();
  c.restore();
  fade(c,out,()=>{run(c,sewer,t,WH,50);run(c,septic,t,WH,50);
    /* public sewer: manhole and main in section */
    c.fillStyle=GREY;c.strokeStyle=INK;c.lineWidth=2.5;c.beginPath();c.arc(350,300,28,0,7);c.fill();c.stroke();c.fillStyle=TEAL;c.beginPath();c.arc(350,300,21,.15,Math.PI-.15);c.fill();
    tag(c,'public sewer',345,258,12);tx(c,'or',346,372,15,INK);
    c.fillStyle=GREY;rr(c,322,406,66,42,8);c.fill();c.stroke();c.fillStyle=TEAL;c.fillRect(326,424,58,20);line(c,[[340,406],[340,398]],INK,6);line(c,[[370,406],[370,398]],INK,6);
    tag(c,'septic tank',352,464,12)});
  fade(c,ap(t,d*.28,.6),()=>{arrow(c,176,440,206,407,INK,2.5);tag(c,'cleanout: access for clearing clogs',134,452,12)});
  fade(c,gur,()=>{const k=1+Math.sin(t*7)*.05;c.save();c.translate(62,250);c.scale(k,k);tag(c,'gurgle?',0,0,14);c.restore();arrow(c,74,263,90,286,INK,2.5);
    tag(c,'gurgle: blocked vent?',316,198,12);tag(c,'or a partial clog',316,222,12)});
  tx(c,'simplified, not to scale',312,172,11,MUT);
  tx(c,'Cleanout cover at ground level, photo',200,under(c,s,P6)+13,12,MUT);
})}

MOTIONS.r028={topic:'plumb',quiz:'plumb-1',voice:'am_michael',theme:'tile',audio:'r028',dur:[8.74, 8.76, 7.44, 9.12, 9.05, 9.24],scenes:[
{title:"Two jobs",say:"Behind your walls is a pipe system with two jobs: carry wastewater out, and let air move through. It is called drain, waste and vent.",hold:1200,draw:S1},
{title:"Downhill all the way",say:"Household drains mostly rely on gravity. Branch pipes slope gently down to a larger vertical pipe, often called the stack.",hold:1200,draw:S2},
{title:"The water plug",say:"Under each fixture, a bend called a trap holds some water. That water blocks sewer gas from coming into the room.",hold:1200,draw:S3,pic:P3},
{title:"Without air",say:"But water rushing through a pipe can change the air pressure inside. Without a vent, low pressure can let the trap water be pushed down the drain.",hold:1200,draw:S4},
{title:"The vent fixes it",say:"A vent lets air in to even out the pressure, so the water stays put. It usually runs up through the roof, where sewer gases can escape.",hold:1200,draw:S5,pic:P5},
{title:"Out of the house",say:"At the bottom, wastewater leaves for a public sewer or a septic tank. And if a drain gurgles, a blocked vent is one possible cause.",hold:1200,draw:S6,pic:P6}
]};
})();
