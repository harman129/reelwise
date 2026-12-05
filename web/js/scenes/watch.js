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
   escSchem(c,w*.66,h*.8,s,t*.35,34*s);label(c,'simplified animation: one tiny step per swing',w*.5,h*.735,11*s,'#cbb98a')},
 function(c,w,h,t,st,s,dpr){const sp=lerp(1,1200,Math.pow(dragV(st,w,dpr,0),2));st.sec=(st.sec==null?10*3600+8*60:st.sec)+st.dt*sp;watchFace(c,w*.5,h*.48,120*s,s,st.sec);
   const hh=Math.floor(st.sec/3600)%12||12,mm=Math.floor(st.sec/60)%60;label(c,`${hh}:${String(mm).padStart(2,'0')}`,w*.5,h*.7,22*s,'#f3e7c3');
   label(c,'second hand: 60 turns = 1 minute-hand turn',w*.5,h*.745,12*s,GOLD);label(c,'minute hand: 12 turns = 1 hour-hand turn',w*.5,h*.77,12*s,GOLD);label(c,`↔ drag to spin time (${Math.round(sp)}×)`,w*.5,h*.81,11.5*s,'#a89b72')},
 function(c,w,h,t,st,s){if(t>2)note2(c,'tested dial up, dial down, crown up, crown down…',w*.5,h*.78,12*s,GOLD);if(t>5)note2(c,'heat · magnetism · position change the rate',w*.5,h*.82,12*s,'#cbb98a')}
];

/* ----- scene list: titles, narration, timings ----- */
MOTIONS.watch={topic:'watch',quiz:'watch-1',voice:'bf_emma',theme:'gold',audio:'watch',dur:[12.27, 13.15, 11.74, 12.75],scenes:[
{a:"watch-1",title:"The heartbeat",say:"This is the balance wheel inside a real watch. A spring as thin as a hair makes it swing back and forth at a steady rate, like a tiny pendulum that works in any position. Many modern watches tick eight times every second.",hold:1500,draw:WAT[0],pic:PIC_T1},
{a:"watch-2",title:"The escapement",say:"This model shows the escapement. The pallet fork locks the escape wheel, then releases it for a tiny step each time the balance swings past. As it's released, the wheel gives the balance a small push to keep it going. That's the tick you hear.",hold:1500,draw:WAT[1],pic:PIC_T2},
{a:"watch-3",title:"Gears do the counting",say:"From there, gears do the counting. The second hand turns sixty times for every turn of the minute hand, and the minute hand turns twelve times for every turn of the hour hand. Drag sideways to spin time forward.",hold:1500,draw:WAT[2]},
{a:"watch-4",title:"Why it drifts",say:"Even a good mechanical watch drifts a few seconds a day. Heat, magnetism, and even which way the watch is lying change how fast the balance swings. That's why watchmakers test them in several positions before they leave the bench.",hold:1500,draw:WAT[3],pic:PIC_T4}
]};
