/* ===== BRING THE WORK TO THE WORKER: assembly line (car · tin theme) ===== */
(()=>{
/* 400x700 design space; drawings stay between y=158 and y=600. Lithographed tin toy: flat enamel,
   thick rounded outlines, rivets, fold tabs, wind-up key. Cars and workers are toy shapes on purpose. */
const RED_='#c8372d',TEAL='#1f7f7a',MUS='#e3a81c',CREAM='#fff4d6',INK='#27201c',STEEL='#b9b4a6',MUT='#6b5a4c';
const lift=(c,s)=>clamp((c.canvas.height/s-700)*.4,0,60);
function frame(c,w,s,fn){c.save();c.translate((w-400*s)/2,0);c.scale(s,s);c.translate(0,lift(c,s));fn();c.restore()}
const dur=i=>MOTIONS.r030.dur[i];
function ap(t,t0,d){const u=clamp((t-t0)/d,0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=a;fn();c.restore()}
function tx(c,str,x,y,size,col,wt){c.font=`${wt||800} ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||INK;c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)}
function box(c,x,y,wd,ht,col,r,lw){rr(c,x,y,wd,ht,r==null?7:r);c.fillStyle=col;c.fill();c.lineWidth=lw||3;c.strokeStyle=INK;c.lineJoin='round';c.stroke()}
function dot(c,x,y,r,col,lw){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke()}}
const rivet=(c,x,y)=>dot(c,x,y,2.6,CREAM,1.2);
/* tin plate: enamel panel with a rivet in each corner and a gloss stripe */
function plate(c,x,y,wd,ht,col){box(c,x,y,wd,ht,col,9);c.fillStyle='rgba(255,255,255,.22)';rr(c,x+9,y+4,wd-18,3,2);c.fill();
  [[7,7],[wd-7,7],[7,ht-7],[wd-7,ht-7]].forEach(p=>rivet(c,x+p[0],y+p[1]))}
function sign(c,str,x,y,wd,col,fg,size){plate(c,x-wd/2,y-17,wd,34,col);tx(c,str,x,y+1,size||14,fg||CREAM,900)}
function wheel(c,x,y,r){dot(c,x,y,r,INK);dot(c,x,y,r*.45,CREAM)}
/* toy car, wheels resting on y */
function car(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);
  box(c,-22,-40,34,20,col,8);box(c,-34,-27,68,18,col,8);box(c,-16,-36,10,9,CREAM,2,2);box(c,-2,-36,10,9,CREAM,2,2);
  wheel(c,-20,-9,9);wheel(c,20,-9,9);c.restore()}
/* toy worker, feet at (x,y) */
function worker(c,x,y,k,col,step){c.save();c.translate(x,y);c.scale(k,k);const g=Math.sin(step||0)*4;
  c.strokeStyle=INK;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-4,-13);c.lineTo(-5-g,-2);c.moveTo(4,-13);c.lineTo(5+g,-2);c.stroke();
  box(c,-10,-33,20,21,col,6,2.5);dot(c,0,-41,8,CREAM,2.5);box(c,-9,-52,18,6,INK,3,1);c.restore()}
/* wind-up key, face on; a = turn angle */
function key(c,x,y,a){c.save();c.translate(x,y);box(c,-4,0,8,22,STEEL,2,2);c.rotate(a);
  [-1,1].forEach(d=>{c.beginPath();c.ellipse(d*12,0,12,9,0,0,7);c.fillStyle=MUS;c.fill();c.lineWidth=3;c.strokeStyle=INK;c.stroke();dot(c,d*13,0,3.5,CREAM,2)});
  dot(c,0,0,5,MUS,2.5);c.restore()}
/* conveyor: d = distance the top surface has travelled to the right; rollers turn to match */
function belt(c,x0,x1,y,d){box(c,x0,y,x1-x0,16,STEEL,8);
  for(let x=x0+9;x<x1-5;x+=22){dot(c,x,y+8,5,CREAM,2);const a=d/5;c.beginPath();c.moveTo(x,y+8);c.lineTo(x+Math.cos(a)*5,y+8+Math.sin(a)*5);c.stroke()}
  c.save();c.beginPath();c.rect(x0+4,y-3,x1-x0-8,6);c.clip();c.fillStyle=INK;for(let x=x0-20+(d%20);x<x1;x+=20)c.fillRect(x,y-2,8,4);c.restore()}
/* pictures: the engine places the photo; this returns the design-space y of the bottom of its box */
const under=(c,s,P)=>(P.box[1]+P.box[3])*c.canvas.height/s-lift(c,s);
const shift=(c,s,P)=>c.translate(0,Math.max(0,under(c,s,P)-(P.box[1]+P.box[3])*700));

/* ===== 1 · the hook ===== */
const P1={n:'r030-offline',box:[.14,.628,.72,.19],kb:false};
function S1(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(0),go=Math.max(0,t-d*.35),v=34;
  plate(c,12,166,182,214,TEAL);plate(c,206,166,182,214,RED_);
  box(c,20,196,166,176,CREAM,6);box(c,214,196,166,176,CREAM,6);
  tx(c,'CAR STAYS',103,182,13,CREAM,900);tx(c,'CAR MOVES',297,182,13,CREAM,900);
  /* left: car still, figures hurry round it */
  const orbit=[0,1,2].map(i=>{const a=t*2.6+i*Math.PI*2/3;return{x:103+Math.cos(a)*56,y:305+Math.sin(a)*42,a}});
  orbit.filter(p=>Math.sin(p.a)<0).forEach(p=>worker(c,p.x,p.y,.85,TEAL,t*14));
  car(c,103,318,1.25,RED_);
  orbit.filter(p=>Math.sin(p.a)>=0).forEach(p=>worker(c,p.x,p.y+12,.85,TEAL,t*14));
  /* right: figures still, cars ride the belt */
  [252,342].forEach(x=>worker(c,x,278,.85,TEAL,0));
  belt(c,218,376,332,go*v);
  c.save();c.beginPath();c.rect(217,230,160,104);c.clip();
  for(let i=0;i<3;i++){const x=170+((i*105+60+go*v)%315);car(c,x,330,1,RED_)}c.restore();
  key(c,200,408,go*2.4);
  tx(c,'Simplified',70,402,12,MUT);
  shift(c,s,P1);const y=(P1.box[1]+P1.box[3])*700;
  tx(c,'Model Ts coming off the line, Highland Park',200,y+14,12.5);
})}

/* ===== 2 · one job each ===== */
const STN=[72,200,328];
function axles(c,x,y){[-30,30].forEach(dx=>{box(c,x+dx-4,y-5,8,10,STEEL,2,2);dot(c,x+dx,y,4,INK)})}
function axle(c,x,y){box(c,x-22,y-3,44,6,STEEL,2,2);[-22,22].forEach(dx=>dot(c,x+dx,y,6,INK))}
function engine(c,x,y){box(c,x-13,y-10,26,20,TEAL,4,2.5);[-6,0,6].forEach(dx=>dot(c,x+dx,y-10,3,STEEL,1.5))}
function wheels(c,x,y){wheel(c,x-11,y,10);wheel(c,x+11,y,10)}
function S2(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(1);
  /* arrive and fit times, as fractions of the clip */
  const m1=ap(t,d*.05,d*.12),f1=ap(t,d*.22,d*.1),m2=ap(t,d*.38,d*.12),f2=ap(t,d*.55,d*.1),m3=ap(t,d*.69,d*.12),f3=ap(t,d*.84,d*.1);
  const x=-60+(STN[0]+60)*m1+(STN[1]-STN[0])*m2+(STN[2]-STN[1])*m3,Y=432;
  STN.forEach((sx,i)=>{sign(c,'STATION '+(i+1),sx,184,110,[RED_,TEAL,MUS][i],i===2?INK:CREAM,12.5);
    box(c,sx-42,214,84,74,CREAM,6);for(let k=0;k<3;k++){const px=sx,py=229+k*22;
      c.save();c.translate(px,py);c.scale(.75,.75);[axle,engine,wheels][i](c,0,0);c.restore()}
    tx(c,['axles','engines','wheels'][i],sx,302,13);worker(c,sx+34,386,1,TEAL,0)});
  belt(c,8,392,Y+32,x);
  /* chassis rails */
  box(c,x-46,Y-2,92,12,RED_,4);rivet(c,x-38,Y+4);rivet(c,x+38,Y+4);
  const drop=(f,sx,ty)=>lerp(302-40,ty,f);
  if(f1>0){axles(c,lerp(STN[0],x,f1>=1?1:0),drop(f1,0,Y+14))}
  if(f2>0){engine(c,f2>=1?x:STN[1],drop(f2,1,Y-12))}
  if(f3>0){[-30,30].forEach(dx=>wheel(c,(f3>=1?x:STN[2])+dx,drop(f3,2,Y+17),13))}
  const moving=(m1>0&&m1<1)||(m2>0&&m2<1)||(m3>0&&m3<1);
  key(c,200,510,x/24);tx(c,moving?'line moves':'line stops, part goes on',200,550,13,MUT);
  tx(c,'Toy example, not Ford’s actual order of work',200,582,13);
})}

/* ===== 3 · where it started at Ford ===== */
const P3={n:'r030-magneto',box:[.03,.23,.94,.36],kb:true};
function S3(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(2),y=(P3.box[1]+P3.box[3])*700;
  shift(c,s,P3);
  sign(c,'FLYWHEEL MAGNETO ASSEMBLY',200,y+24,300,TEAL,CREAM,14);
  tx(c,'Highland Park, 1913 archive photo',200,y+54,13);
  const a=ap(t,d*.45,.6),b=ap(t,d*.65,.6);
  fade(c,a,()=>{sign(c,'ONE SMALL PART',100,y+100,160,MUS,INK,12.5)});
  fade(c,b,()=>{arrow(c,186,y+100,214,y+100,INK,4);sign(c,'BIGGER ASSEMBLIES',302,y+100,168,RED_,CREAM,12.5)});
})}

/* ===== 4 · the time saved ===== */
const P4={n:'r030-chassis',box:[.1,.22,.8,.23],kb:false};
/* 12-hour dial showing elapsed time: hour hand 30° per hour, minute hand 360° per hour */
function clock(c,x,y,hrs,col){dot(c,x,y,40,col,3);dot(c,x,y,32,CREAM,2);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;dot(c,x+Math.sin(a)*27,y-Math.cos(a)*27,i%3?1.2:2.2,INK)}
  const hand=(a,L,lw)=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(a)*L,y-Math.cos(a)*L);c.lineWidth=lw;c.strokeStyle=INK;c.lineCap='round';c.stroke()};
  hand(hrs*Math.PI/6,16,5);hand(hrs*Math.PI*2,25,2.5);dot(c,x,y,3.5,MUS,1.5)}
function S4(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(3),y=(P4.box[1]+P4.box[3])*700,a=ap(t,d*.3,1.6),b=ap(t,d*.65,1);
  shift(c,s,P4);
  tx(c,'Model T chassis on the line, Highland Park',200,y+13,12.5);
  clock(c,130,y+68,12.5*a,RED_);clock(c,270,y+68,1.5*b,TEAL);
  /* bars to one scale: 24 units per hour */
  const bar=(by,hrs,f,col,txt)=>{if(f>0)box(c,50,by,24*hrs*f,22,col,3);c.font='900 15px Inter,system-ui,sans-serif';c.textAlign='left';c.textBaseline='middle';c.fillStyle=INK;c.fillText(txt,50,by-12)};
  bar(y+138,12.5,a,RED_,'about 12½ h, before');
  bar(y+184,1.5,b,TEAL,'about 1½ h, with the moving line');
  tx(c,'Work time per chassis,',200,y+226,13);tx(c,'not a whole car from raw materials',200,y+243,13);
})}

/* ===== 5 · the slowest station ===== */
/* time units. before: steps 1,1,2. after: the line is cleared and restarted with steps 1,1,1,1 */
const X1=40,X2=100,XC=290,XA=256,XB=318,OUT=392;
function place(k,u,split){if(u<k)return -30;if(u<k+1)return X1;if(u<k+2)return X2;
  if(split){if(u<k+3)return XA;if(u<k+4)return XB;return OUT+40}
  const start=2+2*k;if(u<start){const ahead=k-(Math.floor((u-2)/2)+1);return 232-Math.max(0,ahead)*30}
  return u<start+2?XC:OUT+40}
function S5(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(4),cut=d*.58,split=t>=cut,RATE=9.2/cut,u=split?(t-cut)*RATE:t*RATE;
  sign(c,split?'SLOW STEP SPLIT IN TWO':'SLOWEST STEP SETS THE PACE',200,180,320,split?TEAL:RED_,CREAM,13.5);
  const stn=(x,wd,n,col)=>{box(c,x-wd/2,214,wd,34,col,6);tx(c,n,x,232,18,col===MUS?INK:CREAM,900);box(c,x-wd/2,248,5,52,STEEL,1,2);box(c,x+wd/2-5,248,5,52,STEEL,1,2)};
  stn(X1,50,'1',TEAL);stn(X2,50,'1',TEAL);
  if(split){stn(XA,52,'1',MUS);stn(XB,52,'1',MUS)}else stn(XC,60,'2',RED_);
  belt(c,8,392,300,u*40);
  c.save();c.beginPath();c.rect(6,252,388,52);c.clip();
  for(let k=0;k<14;k++){let x=0;for(let j=0;j<6;j++)x+=place(k,u-j*.05,split)/6;if(x>-25&&x<420)car(c,x,298,.4,[RED_,TEAL,MUS][k%3])}
  c.restore();
  tx(c,split?'line cleared and restarted':'cars queue before the “2”',200,338,13,MUT);
  /* when finished cars leave, on one shared time axis */
  const X=v=>52+v*35;
  const row=(y,times,now,col,name)=>{tx(c,name,200,y-38,13);c.fillStyle=INK;c.fillRect(X(0),y,X(9.2)-X(0),3);
    for(let i=0;i<=9;i++){c.fillRect(X(i)-1,y,2,8);tx(c,String(i),X(i),y+18,11,MUT)}
    times.forEach(v=>{if(now>=v)car(c,X(v),y,.44,col)})};
  row(408,[4,6,8],split?9.2:u,RED_,'before: one car out every 2');
  fade(c,split?1:.25,()=>row(488,[4,5,6,7,8,9],split?u:-1,TEAL,'after: one car out every 1'));
  tx(c,'time units',200,525,11,MUT);
  key(c,358,540,(split?cut*RATE+u:u)*1.6);
  tx(c,'Illustrative numbers; assumes',200,582,13);tx(c,'the step can be split evenly',200,599,13);
})}

/* ===== 6 · the human cost ===== */
const P6={n:'r030-shift',box:[.1,.22,.8,.25],kb:false};
function S6(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(5),y=(P6.box[1]+P6.box[3])*700,drop=clamp((t-d*.5)/.9,0,1);
  shift(c,s,P6);
  tx(c,'Shift change at a Ford plant, Detroit, 1910s',200,y+13,12.5);
  tx(c,'(an ordinary shift change, not people quitting)',200,y+29,11,MUT,600);
  /* factory door: leavers walk out to the left, newcomers walk in from the right */
  plate(c,150,y+44,100,104,RED_);box(c,174,y+68,52,80,INK,4);tx(c,'FACTORY',200,y+57,12,CREAM,900);
  for(let i=0;i<3;i++){const q=(t*.28+i/3)%1;
    fade(c,Math.min(1,q*6,(1-q)*6),()=>{worker(c,lerp(186,30,q),y+148,.95,TEAL,t*11+i);worker(c,lerp(370,214,q),y+148,.95,MUS,t*11+i)})}
  tx(c,'leaving',70,y+166,13);tx(c,'arriving',330,y+166,13);
  /* the sign falls, then bounces once */
  if(drop>0){const f=drop<.7?Math.pow(drop/.7,2):1-Math.sin((drop-.7)/.3*Math.PI)*.07,sy=lerp(y-60,y+218,f);
    plate(c,92,sy-30,216,64,MUS);tx(c,'$5 a day',200,sy-6,28,INK,900);tx(c,'conditions applied',200,sy+20,12.5)}
  fade(c,ap(t,d*.5,.5),()=>tx(c,'announced 1914',200,y+266,13,MUT));
})}

/* ===== 7 · today ===== */
const P7={n:'r030-robots',box:[.03,.22,.94,.31],kb:false};
function arm(c,x,y,dir){c.save();c.translate(x,y);c.scale(dir,1);box(c,-9,-8,18,10,INK,2,1);
  c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(0,-8);c.lineTo(-3,-34);c.lineTo(20,-42);c.strokeStyle=INK;c.lineWidth=10;c.stroke();c.strokeStyle=MUS;c.lineWidth=5;c.stroke();dot(c,-3,-34,4,CREAM,2);c.restore()}
function S7(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(6),y=(P7.box[1]+P7.box[3])*700;
  shift(c,s,P7);
  tx(c,'Robots spot welding car bodies,',200,y+13,13);tx(c,'BMW Leipzig, 2005',200,y+30,13);
  const tile=(x,col,a,b,who,fn)=>{plate(c,x-60,y+48,120,150,col);box(c,x-50,y+60,100,80,CREAM,6);fn(x,y+132);
    const fg=col===MUS?INK:CREAM;tx(c,a,x,y+154,12.5,fg,900);if(b)tx(c,b,x,y+169,12.5,fg,900);tx(c,who,x,y+187,11.5,fg,700)};
  fade(c,ap(t,d*.3,.5),()=>tile(72,TEAL,'WELDING','','many robots',(x,by)=>{car(c,x+12,by,.8,STEEL);arm(c,x-33,by,1);
    for(let i=0;i<6;i++){const a=i*Math.PI/3;c.beginPath();c.moveTo(x-12,by-42);c.lineTo(x-12+Math.cos(a)*9,by-42+Math.sin(a)*9);c.strokeStyle=RED_;c.lineWidth=2.5;c.stroke()}}));
  fade(c,ap(t,d*.42,.5),()=>tile(200,RED_,'PAINTING','','many robots',(x,by)=>{car(c,x+12,by,.8,TEAL);arm(c,x-33,by,1);
    for(let i=0;i<9;i++)dot(c,x-10+(i%3)*6,by-46+Math.floor(i/3)*5+(i%3)*2,1.8,TEAL)}));
  fade(c,ap(t,d*.65,.5),()=>tile(328,MUS,'FINAL','ASSEMBLY','many people',(x,by)=>{car(c,x+10,by,.8,RED_);worker(c,x-32,by,1.1,TEAL,0)}));
  fade(c,ap(t,d*.8,.5),()=>{belt(c,12,388,y+218,t*30);key(c,200,y+250,t*30/12)});
})}

MOTIONS.r030={topic:'car',quiz:'car-2',voice:'af_bella',theme:'tin',audio:'r030',dur:[6.84, 7.95, 8.5, 6.31, 7.97, 8.95, 7.73],scenes:[
{title:"The hook",say:"In 1913, Ford began moving the work past the workers, instead of moving the workers around the work.",hold:1200,draw:S1,pic:P1},
{title:"One job each",say:"The job is cut into small steps. Each station repeats its own step, using parts made alike enough to fit any car on the line.",hold:1200,draw:S2},
{title:"Where Ford started",say:"One of Ford's first moving lines built part of the ignition system, the flywheel magneto. The idea then spread to bigger assemblies.",hold:1200,draw:S3,pic:P3},
{title:"The time saved",say:"For the Model T chassis, assembly time fell from about twelve and a half hours to about an hour and a half.",hold:1200,draw:S4,pic:P4},
{title:"The slowest station",say:"But a line is only as fast as its slowest step. Split that step between two stations, and cars can come off twice as often.",hold:1400,draw:S5},
{title:"The human cost",say:"The work was repetitive, and many workers quit. In 1914 Ford announced a five-dollar day, though not everyone qualified for it.",hold:1200,draw:S6,pic:P6},
{title:"Today",say:"Car plants still use moving lines. Robots do much of the welding and painting, while people still do much of the final assembly.",hold:1200,draw:S7,pic:P7}
]};
})();
