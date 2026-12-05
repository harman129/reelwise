/* ===== WHAT TICKS IN A WATCH (watch · wood theme, no canvas filter) ===== */
(()=>{
const CR='#fbecd2', MU='rgba(251,236,210,.78)', DI='rgba(251,236,210,.38)', FA='rgba(251,236,210,.10)';
const BR='#e8b86b', CU='#d9904a', GR='#9fd3a0', RD='#f08a7a';
const TAU=Math.PI*2;
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||CR;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function cap(c,txt,x,y,size,col,align){c.font=`500 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||MU;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha=a;fn();c.restore()}
function gear(c,x,y,r,n,ang,col,fill){
  c.save();c.beginPath();
  for(let i=0;i<n;i++){
    const a=ang+i*TAU/n,w=TAU/n*.25;
    [[a-w*1.5,r-7],[a-w*.8,r],[a+w*.8,r],[a+w*1.5,r-7]].forEach(([q,rr_],k)=>{const px=x+Math.cos(q)*rr_,py=y+Math.sin(q)*rr_;(i||k)?c.lineTo(px,py):c.moveTo(px,py)});
  }
  c.closePath();if(fill){c.fillStyle=fill;c.fill()}c.strokeStyle=col;c.stroke();c.restore();
}
function spiral(c,x,y,r0,r1,turns,rot,twist,col,lw){
  c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();
  const N=Math.round(turns*28);
  for(let i=0;i<=N;i++){const u=i/N,a=rot+u*turns*TAU+twist*(1-u),r=r0+(r1-r0)*u;const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?c.lineTo(px,py):c.moveTo(px,py)}
  c.stroke();c.restore();
}
function face(c,x,y,r,s,ticks){
  c.fillStyle='rgba(251,236,210,.08)';c.beginPath();c.arc(x,y,r,0,7);c.fill();
  c.strokeStyle=BR;c.lineWidth=3*s;c.stroke();
  for(let i=0;i<12;i++){const a=i*TAU/12-Math.PI/2,L=i%3?.08:.15;c.strokeStyle=ticks||CR;c.lineWidth=(i%3?1.5:2.5)*s;c.beginPath();c.moveTo(x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86);c.lineTo(x+Math.cos(a)*r*(.86-L),y+Math.sin(a)*r*(.86-L));c.stroke()}
}
function hand(c,x,y,ang,len,lw,col){const a=ang-Math.PI/2;c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(x-Math.cos(a)*len*.15,y-Math.sin(a)*len*.15);c.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len);c.stroke()}
const dur=i=>MOTIONS.r017.dur[i];

/* ===== Scene 1 — The tick ===== */
function S1(c,w,h,t,st,s){
  const cx=w*.5,cy=390*s,R=100*s;
  const fa=1-ap(t,4.2,.6), da=ap(t,.2,1.4);
  fade(c,fa,()=>{
    c.strokeStyle=BR;c.lineWidth=3*s;c.beginPath();c.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+TAU*da);c.stroke();
    if(da>.9){face(c,cx,cy,R,s);const k=Math.floor(Math.max(0,t-1.6)/.5);hand(c,cx,cy,Math.min(k,59)*TAU/60,R*.78,2*s,CU);c.fillStyle=BR;c.beginPath();c.arc(cx,cy,4*s,0,7);c.fill()}
  });
  const names=['Spring','Gears','Escapement','Balance wheel'];
  names.forEach((n,i)=>{
    const a=ap(t,4.6+i*.4,.6);if(a<=0)return;
    const x=cx+(1-a)*(i%2?1:-1)*w*.7, y=(300+i*72)*s;
    c.save();c.globalAlpha=a;c.fillStyle=FA;rr(c,cx-110*s+(x-cx),y-24*s,220*s,48*s,10*s);c.fill();c.strokeStyle=BR;c.lineWidth=1.8*s;c.stroke();
    hl(c,n,x,y,16*s,CR);c.restore();
  });
}

/* ===== Scene 2 — A real movement ===== */
const P2={n:'r017-movement',box:[.08,.23,.84,.40],kb:true};
function S2(c,w,h,t,st,s){
  fade(c,ap(t,.5,.6),()=>hl(c,'Real photo: a mechanical watch movement',w*.5,h*.68,14*s,CR));
  fade(c,ap(t,1.4,.6),()=>cap(c,'the machine that keeps time',w*.5,h*.72,12*s,MU));
}

/* ===== Scene 3 — The mainspring stores the energy ===== */
function S3(c,w,h,t,st,s){
  const d=dur(2), w0=.5, w1=d*.38, u0=d*.46, u1=d*.96;
  const wp=ap(t,w0,w1-w0), up=clamp((t-u0)/(u1-u0),0,1);   /* unwinding is linear: steady release */
  const turns=3+3*wp-2.4*up;
  const bx=120*s,by=400*s,BRr=85*s, gx=bx+127*s,gy=by;
  const bang=.9*up, gang=Math.PI+Math.PI/18-2*bang;           /* 36 : 18 teeth, opposite directions */
  /* barrel */
  c.lineWidth=2*s;gear(c,bx,by,BRr,36,bang,BR,'rgba(251,236,210,.07)');
  c.strokeStyle=DI;c.lineWidth=1.5*s;c.beginPath();c.arc(bx,by,BRr-12*s,0,7);c.stroke();
  spiral(c,bx,by,9*s,BRr-16*s,turns,bang,0,CU,3*s);
  c.fillStyle=BR;c.beginPath();c.arc(bx,by,6*s,0,7);c.fill();
  /* small gear beside it */
  c.lineWidth=2*s;gear(c,gx,gy,42.5*s,18,gang,BR,'rgba(251,236,210,.07)');
  c.strokeStyle=CR;c.lineWidth=2.5*s;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx+Math.cos(gang)*30*s,gy+Math.sin(gang)*30*s);c.stroke();
  /* crown above the barrel, ridges scroll only while winding */
  const cy=270*s, ph=wp*60*s;
  c.fillStyle='rgba(251,236,210,.12)';rr(c,bx-24*s,cy-14*s,48*s,28*s,6*s);c.fill();c.strokeStyle=BR;c.lineWidth=2*s;c.stroke();
  for(let i=0;i<8;i++){const x=bx-21*s+((i*6*s+ph)%(42*s));c.strokeStyle=DI;c.lineWidth=1.5*s;c.beginPath();c.moveTo(x,cy-11*s);c.lineTo(x,cy+11*s);c.stroke()}
  c.strokeStyle=BR;c.lineWidth=3*s;c.beginPath();c.moveTo(bx,cy+14*s);c.lineTo(bx,by-9*s);c.stroke();
  cap(c,'Crown',bx+40*s,cy,12*s,MU,'left');
  cap(c,'Mainspring in its barrel',bx,by+BRr+22*s,12*s,MU);
  cap(c,'Gear',gx,gy+62*s,12*s,MU);
  /* state labels */
  const winding=t<(w1+u0)/2;
  if(winding)fade(c,ap(t,.2,.4),()=>hl(c,'Winding: energy stored',w*.5,195*s,17*s,GR));
  else fade(c,ap(t,(w1+u0)/2,.4),()=>hl(c,'Unwinding: energy released',w*.5,195*s,17*s,RD));
  cap(c,'Simplified drawing',w*.5,h*.88,11.5*s,MU);
}

/* ===== Scene 4 — The gear train sets the pace ===== */
function S4(c,w,h,t,st,s){
  const T=t*60;                                   /* time-lapse: 1 s of video = 1 minute of watch time */
  const aS=TAU*(T%60)/60, aM=TAU*T/3600, aH=TAU*T/43200;
  const gx=64*s, ys=[225*s,335*s,445*s], names=['Seconds','Minutes','Hours'], angs=[aS,aM,aH];
  ys.forEach((y,i)=>{
    gear(c,gx,y,32*s,14,angs[i],BR,'rgba(251,236,210,.07)');c.lineWidth=2*s;
    c.strokeStyle=CR;c.lineWidth=2.5*s;c.beginPath();c.moveTo(gx,y);c.lineTo(gx+Math.cos(angs[i]-Math.PI/2)*22*s,y+Math.sin(angs[i]-Math.PI/2)*22*s);c.stroke();
    hl(c,names[i],gx+46*s,y,13*s,CR,'left');
  });
  [['÷ 60',0],['÷ 12',1]].forEach(([txt,i])=>{
    const y0=ys[i]+36*s,y1=ys[i+1]-36*s;arrow(c,gx,y0,gx,y1,DI,2*s);cap(c,txt,gx+10*s,(y0+y1)/2,12*s,BR,'left');
  });
  /* the watch face on the right: same angles, same ratios */
  const fx=292*s,fy=335*s,R=76*s;
  face(c,fx,fy,R,s);
  hand(c,fx,fy,aH,R*.45,4.5*s,CR);hand(c,fx,fy,aM,R*.7,3*s,BR);hand(c,fx,fy,aS,R*.8,1.5*s,CU);
  c.fillStyle=BR;c.beginPath();c.arc(fx,fy,4*s,0,7);c.fill();
  cap(c,'Hours / minutes / seconds hands',fx,fy+R+22*s,10.5*s,MU);
  fade(c,ap(t,1,.5),()=>{hl(c,'1 turn of seconds hand = 1 minute',w*.5,555*s,13*s,CR)});
  fade(c,ap(t,2,.5),()=>{hl(c,'1 turn of minute hand = 1 hour',w*.5,582*s,13*s,CR)});
  cap(c,'Time-lapse: 1 second here = 1 minute on the watch',w*.5,618*s,11*s,MU);
  cap(c,'Simplified, not the real gear layout',w*.5,640*s,11.5*s,MU);
}

/* ===== Scene 5 — The balance wheel counts time ===== */
function S5(c,w,h,t,st,s){
  const cx=w*.5,cy=380*s,R=82*s,f=.8;                 /* slowed down: 0.8 swings cycles per second */
  const th=.85*Math.sin(TAU*f*t);
  /* hairspring: outer end fixed, inner end turns with the wheel */
  spiral(c,cx,cy,8*s,R*.66,6,0,th,BR,1.4*s);
  const u=.93,aa=u*6*TAU+th*(1-u),rr_=(8+(R/s*.66-8)*u)*s;
  const hx=cx+Math.cos(aa)*rr_,hy=cy+Math.sin(aa)*rr_;
  /* wheel: rim, two arms, weights */
  c.strokeStyle=CR;c.lineWidth=5*s;c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();
  for(let k=0;k<2;k++){const a=th+k*Math.PI/2;c.lineWidth=4*s;c.beginPath();c.moveTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.lineTo(cx-Math.cos(a)*R,cy-Math.sin(a)*R);c.stroke()}
  [0,1,2,3].forEach(k=>{const a=th+k*Math.PI/2+Math.PI/4;c.fillStyle=BR;c.beginPath();c.arc(cx+Math.cos(a)*R,cy+Math.sin(a)*R,6*s,0,7);c.fill()});
  c.fillStyle=BR;c.beginPath();c.arc(cx,cy,5*s,0,7);c.fill();
  /* labels */
  fade(c,ap(t,.3,.5),()=>{
    c.strokeStyle=DI;c.lineWidth=1.4*s;
    const bxp=cx+Math.cos(-.8)*R, byp=cy+Math.sin(-.8)*R;
    c.beginPath();c.moveTo(w-100*s,262*s);c.lineTo(bxp,byp);c.stroke();hl(c,'Balance wheel',w-16*s,250*s,13*s,CR,'right');
    c.beginPath();c.moveTo(96*s,cy);c.lineTo(hx,hy);c.stroke();hl(c,'Hairspring',16*s,cy,13*s,CR,'left');
  });
  /* swing counter: one count per half cycle (each swing one way) */
  const n=Math.floor(2*f*t)+1;
  hl(c,'swing '+n,cx,196*s,20*s,BR);
  cap(c,'Animation slowed down',cx,570*s,12*s,MU);
  cap(c,'Simplified drawing; real watches swing many times per second.',cx,h*.92,10.5*s,MU);
}

/* ===== Scene 6 — A real escapement ===== */
const P6={n:'r017-escape',box:[.08,.23,.84,.36],kb:true};
function S6(c,w,h,t,st,s){
  fade(c,ap(t,.5,.6),()=>hl(c,'Real escapement (lever type)',w*.5,h*.64,15*s,CR));
  fade(c,ap(t,1.4,.6),()=>cap(c,'a working model: gear wheel on the right, lever in the middle',w*.5,h*.68,10.5*s,MU));
}

/* ===== Scene 7 — The escapement schematic ===== */
function S7(c,w,h,t,st,s){
  const cx=w*.5,cy=395*s,RT=80*s,RB=64*s,n=12,P=1.6;
  const k=Math.floor(t/P), p=(t%P)/P;
  /* open: 0–.25, advance: .25–.5, close: .5–.7 ; wheel steps one tooth (30°) per cycle */
  const open=ap(p,0,.25)*(1-ap(p,.5,.2));
  const adv=ap(p,.25,.25);
  const ang=(k+adv)*TAU/n;
  /* teeth: square, width = gap */
  c.save();c.strokeStyle=BR;c.lineWidth=2*s;c.fillStyle='rgba(251,236,210,.07)';c.beginPath();
  for(let i=0;i<n;i++){const a0=ang+i*TAU/n,a1=a0+TAU/n/2;
    c.lineTo(cx+Math.cos(a0)*RB,cy+Math.sin(a0)*RB);c.lineTo(cx+Math.cos(a0)*RT,cy+Math.sin(a0)*RT);
    c.arc(cx,cy,RT,a0,a1);c.lineTo(cx+Math.cos(a1)*RB,cy+Math.sin(a1)*RB);c.arc(cx,cy,RB,a1,a0+TAU/n)}
  c.closePath();c.fill();c.stroke();c.restore();
  c.strokeStyle=DI;c.lineWidth=2*s;[0,1,2].forEach(i=>{const a=ang+i*TAU/3+TAU/12;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*RB,cy+Math.sin(a)*RB);c.stroke()});
  c.fillStyle=BR;c.beginPath();c.arc(cx,cy,5*s,0,7);c.fill();
  /* gate: sits in the gap just after a tooth; lifts outward to release */
  const ga=-Math.PI/2+TAU/n*.6, lift=open*20*s, r0=RB+2*s+lift, r1=RT+16*s+lift;
  c.save();c.translate(cx,cy);c.rotate(ga);c.fillStyle=open>.1?GR:RD;
  c.fillRect(r0,-4*s,r1-r0,8*s);c.restore();
  /* labels */
  const gx=cx+Math.cos(ga)*(RT+16*s), gy=cy+Math.sin(ga)*(RT+16*s);
  c.strokeStyle=DI;c.lineWidth=1.4*s;c.beginPath();c.moveTo(gx+4*s,gy-4*s);c.lineTo(w-90*s,255*s);c.stroke();
  hl(c,'Gate',w-90*s,243*s,13*s,CR,'left');
  c.beginPath();c.moveTo(cx-RT*.7,cy+RT*.7);c.lineTo(80*s,520*s);c.stroke();
  hl(c,'Toothed wheel',80*s,532*s,13*s,CR,'left');
  /* step flash */
  const fl=ap(p,.25,.08)*(1-ap(p,.5,.25));
  if(fl>0){c.save();c.globalAlpha=fl;hl(c,'step',64*s,355*s,22*s,GR);hl(c,'tick',64*s,385*s,16*s,BR);c.restore()}
  cap(c,'Each swing of the balance: gate opens, wheel advances one tooth',cx,215*s,11.5*s,MU);
  cap(c,'Simplified idea of an escapement, not the real lever shape.',cx,558*s,11*s,MU);
  fade(c,ap(t,dur(6)-5.5,.8),()=>{c.fillStyle='rgba(30,16,8,.92)';rr(c,16*s,590*s,w-32*s,52*s,10*s);c.fill();
    hl(c,'Spring, gears, escapement,',cx,607*s,14*s,BR);hl(c,'balance wheel: that is what ticks.',cx,627*s,14*s,BR)});
}

const D=[S1,S2,S3,S4,S5,S6,S7];
MOTIONS.r017={topic:'watch',quiz:'watch-1',voice:'bm_george',theme:'wood',audio:'r017',dur:[7.47, 5.67, 8.31, 6.99, 8.74, 10.44, 13.23],scenes:[
{title:"What ticks in a watch",say:"A mechanical watch has no battery. Inside, a spring, some gears and a tiny swinging wheel make every tick.",hold:1400,draw:S1},
{title:"A real movement",say:"Take off the back of a mechanical watch and you see the movement, the machine that keeps time.",hold:1400,draw:S2,pic:P2},
{title:"The mainspring stores the energy",say:"The energy comes from the mainspring, a coiled strip of metal. You wind it up, and as it slowly unwinds, it drives the watch.",hold:1400,draw:S3},
{title:"The gear train sets the pace",say:"A train of gears carries the spring's power to the hands. Each gear turns more slowly than the one before it.",hold:1400,draw:S4},
{title:"The balance wheel counts time",say:"Time is kept by the balance wheel. A hairspring, a very fine coiled spring, pulls it back and forth, again and again at a steady rhythm.",hold:1400,draw:S5},
{title:"A real escapement",say:"The escapement sits between the gears and the balance wheel. It lets the gear train advance one small step per swing, and the sound you hear as a tick comes from it.",hold:1400,draw:S6,pic:P6},
{title:"The escapement makes the tick",say:"Here is the simple idea. On each swing of the balance, the gate opens, and the wheel advances one tooth and stops. That step is the tick. Spring, gears, escapement, balance wheel: that is what ticks.",hold:1400,draw:S7}
]};
})();
