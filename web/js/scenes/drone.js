/* ===== QUADCOPTER ===== */
function quad(c,cx,cy,s,yaw,sp,t,st,opt){opt=opt||{};const dirs=[1,-1,-1,1];/* FL,FR,RL,RR: CW=+1 */const pos=[[-1,-1],[1,-1],[-1,1],[1,1]];const R=78*s;
  c.save();c.translate(cx,cy);c.rotate(yaw);c.strokeStyle='#334155';c.lineWidth=10*s;c.lineCap='round';c.beginPath();c.moveTo(-R*.7,-R*.7);c.lineTo(R*.7,R*.7);c.moveTo(R*.7,-R*.7);c.lineTo(-R*.7,R*.7);c.stroke();
  c.fillStyle='#1f2937';rr(c,-26*s,-34*s,52*s,68*s,10*s);c.fill();c.fillStyle='#ef4444';c.beginPath();c.moveTo(0,-44*s);c.lineTo(-10*s,-30*s);c.lineTo(10*s,-30*s);c.closePath();c.fill();
  st.pa=st.pa||[0,0,0,0];
  pos.forEach(([px,py],i)=>{const x=px*R*.7,y=py*R*.7;st.pa[i]+=dirs[i]*sp[i]*st.dt*14;c.fillStyle=dirs[i]>0?'rgba(96,165,250,.16)':'rgba(251,146,60,.16)';c.beginPath();c.arc(x,y,34*s,0,7);c.fill();
    c.strokeStyle=dirs[i]>0?'#93c5fd':'#fdba74';c.lineWidth=(2+sp[i]*2)*s;c.beginPath();c.arc(x,y,34*s,0,7);c.stroke();c.fillStyle='#0f172a';c.beginPath();c.arc(x,y,9*s,0,7);c.fill();
    c.strokeStyle='#e5e7eb';c.lineWidth=5*s;c.beginPath();c.moveTo(x+Math.cos(st.pa[i])*30*s,y+Math.sin(st.pa[i])*30*s);c.lineTo(x-Math.cos(st.pa[i])*30*s,y-Math.sin(st.pa[i])*30*s);c.stroke();
    const a0=-Math.PI/2,a1=a0+dirs[i]*1.2;c.strokeStyle=dirs[i]>0?'#93c5fd':'#fdba74';c.lineWidth=2*s;c.beginPath();c.arc(x,y,44*s,Math.min(a0,a1),Math.max(a0,a1));c.stroke();const ex=x+Math.cos(a1)*44*s,ey=y+Math.sin(a1)*44*s;c.fillStyle=c.strokeStyle;c.beginPath();c.arc(ex,ey,3.5*s,0,7);c.fill()});
  c.restore();
  if(opt.bars)pos.forEach(([px,py],i)=>{const x=cx+px*R*1.45,y=cy+py*R*1.05;c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x-5*s,y-24*s,10*s,48*s);c.fillStyle=dirs[i]>0?'#93c5fd':'#fdba74';const hh=48*s*sp[i];c.fillRect(x-5*s,y+24*s-hh,10*s,hh);label(c,dirs[i]>0?'CW':'CCW',x,y+36*s,10*s,'#fff')})}
const DRN=[
 function(c,w,h,t,st,s,dpr){quad(c,w*.5,h*.53,s,0,[.6,.6,.6,.6],t,st,{bars:true});label(c,'blue = clockwise · orange = counter-clockwise',w*.5,h*.76,12*s,'rgba(255,255,255,.75)');label(c,'twisting forces cancel → no spin',w*.5,h*.8,14*s,'#86efac');label(c,'red arrow = front',w*.5,h*.84,11*s,'#fca5a5')},
 function(c,w,h,t,st,s,dpr){const k=(t%9)/9,mode=k<.33?1:k<.5?0:k<.83?-1:0,spd=mode>0?.9:mode<0?.35:.6;st.alt=clamp((st.alt==null?.5:st.alt)+st.dt*mode*.12,.1,.9);const sh=(1-st.alt)*0+st.alt*34*s;
   c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(w*.46+sh,h*.56+sh,62*s*(1-st.alt*.3),40*s*(1-st.alt*.3),0,0,7);c.fill();label(c,'shadow',w*.46+sh,h*.56+sh+48*s*(1-st.alt*.3),10*s,'rgba(255,255,255,.4)');quad(c,w*.46,h*.53,s*(.85+st.alt*.25),0,[spd,spd,spd,spd],t,st,{});
   const mx=w*.88,y0=h*.36,y1=h*.7;c.fillStyle='rgba(255,255,255,.1)';c.fillRect(mx-4*s,y0,8*s,y1-y0);c.fillStyle='#ffd24a';c.beginPath();c.arc(mx,lerp(y1,y0,st.alt),9*s,0,7);c.fill();label(c,'altitude',mx,y1+18*s,10.5*s,'#cbd5e1');
   label(c,mode>0?'all motors fast: thrust > weight → climb':mode<0?'all motors slow: thrust < weight → descend':'thrust = weight → hover',w*.5,h*.8,14*s,mode>0?'#86efac':mode<0?'#fca5a5':'#fff')},
 function(c,w,h,t,st,s,dpr){const k=(t%8)/8,fw=k>.15&&k<.75,ang=fw?.32*Math.min(1,(k-.15)*8):0;st.gx=(st.gx||0)+st.dt*ang*160*s;const gy=h*.72;
   c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2*s;c.beginPath();c.moveTo(0,gy);c.lineTo(w,gy);c.stroke();for(let x=-((st.gx)%(60*s));x<w;x+=60*s){c.beginPath();c.moveTo(x,gy);c.lineTo(x-14*s,gy+14*s);c.stroke()}
   const cx=w*.5,cy=h*.5;c.save();c.translate(cx,cy);c.rotate(ang);c.fillStyle='#1f2937';rr(c,-90*s,-10*s,180*s,20*s,8*s);c.fill();
   const fr=fw?.45:.6,rr2=fw?.85:.6;[[70,fr,'front'],[-70,rr2,'rear']].forEach(([x,v,n])=>{c.fillStyle='#0f172a';c.fillRect(x*s-6*s,-26*s,12*s,16*s);c.strokeStyle='#e5e7eb';c.lineWidth=4*s;c.beginPath();c.ellipse(x*s,-28*s,(20+v*24)*s,4*s,0,0,7);c.stroke();arrow(c,x*s,-36*s,x*s,-36*s-v*70*s,'#ffd24a',3*s);label(c,n,x*s,22*s,10.5*s,'#cbd5e1')});
   c.fillStyle='#ef4444';c.beginPath();c.moveTo(96*s,0);c.lineTo(86*s,-8*s);c.lineTo(86*s,8*s);c.closePath();c.fill();c.restore();
   if(fw){const T=130*s,ax=cx+Math.sin(ang)*T,ay=cy-Math.cos(ang)*T;arrow(c,cx,cy,ax,ay,'#fff',3*s);c.setLineDash([5*s,4*s]);arrow(c,cx,cy,cx,ay,'#86efac',2.5*s);arrow(c,cx,cy,ax,cy,'#93c5fd',2.5*s);c.setLineDash([]);
     label(c,'total thrust',ax+8*s,ay-8*s,11*s,'#fff','left');label(c,'lift',cx-8*s,ay+20*s,11*s,'#86efac','right');label(c,'forward push',ax+6*s,cy+16*s,11*s,'#93c5fd','left')}
   label(c,fw?'rear motors faster → nose tips down → flies forward':'level: all motors equal → hover',w*.5,h*.82,13.5*s,fw?'#ffd24a':'#fff')},
 function(c,w,h,t,st,s,dpr){const u=st.touched&&st.down?clamp((st.px*dpr-w*.5)/(90*s),-1,1):st.touched?(st.u||0)*.9:Math.sin(t*.6);st.u=u;const cw=.6+.3*u,ccw=.6-.3*u;st.yaw=(st.yaw||0)-st.dt*u*1.4;
   quad(c,w*.5,h*.5,s,st.yaw,[cw,ccw,ccw,cw],t,st,{});[['clockwise pair',cw,'#93c5fd'],['counter-clockwise pair',ccw,'#fdba74']].forEach(([n,v,col],i)=>{const y=h*.69+i*22*s;label(c,n,w*.5-20*s,y,11*s,col,'right');c.fillStyle='rgba(255,255,255,.1)';c.fillRect(w*.5-10*s,y-5*s,120*s,10*s);c.fillStyle=col;c.fillRect(w*.5-10*s,y-5*s,120*s*v,10*s)});
   const txt=Math.abs(u)<.08?'pairs equal → no turn':u>0?'clockwise pair faster → body turns counter-clockwise':'counter-clockwise pair faster → body turns clockwise';label(c,txt,w*.5,h*.78,13*s,Math.abs(u)<.08?'#fff':'#ffd24a');
   label(c,'↔ drag to turn',w*.5,h*.81,12*s,'rgba(255,255,255,.6)')}
];

const PIC_DRN0={n:'drone-proto',box:[.04,.26,.92,.46]};
const DRN_P0=function(c,w,h,t,st,s){callouts(c,w,h,t,s,PIC_DRN0,[[.76,.245,'motor',.8,.29],[.40,.40,'flight controller',.3,.29],[.62,.30,'arm',.78,.765],[.59,.86,'motor',.4,.765]],'#00e5ff')};

/* ----- scene list: titles, narration, timings ----- */
MOTIONS.drone={topic:'drone',quiz:'drone-1',voice:'af_bella',theme:'neon',audio:'drone',dur:[11.88, 11.02, 9.0, 12.29, 16.25],scenes:[
{a:"drone0",title:"A real quadcopter",say:"Here's a real quadcopter frame. A motor sits at the end of each arm, and the flight controller, the drone's brain, sits in the middle. Everything you're about to see is decided by that little board.",hold:1000,draw:DRN_P0,pic:PIC_DRN0},
{a:"drone-1",title:"Two spin one way, two the other",say:"A quadcopter has four propellers. Diagonal pairs spin the same way: two clockwise, two counter-clockwise. Their twisting forces cancel out, so the body doesn't spin.",hold:1500,draw:DRN[0]},
{a:"drone-2",title:"Climb, hover, descend",say:"Speed all four motors up equally, and thrust beats weight, so it climbs. Slow them all down, and it descends. Match thrust to weight, and it hovers.",hold:1500,draw:DRN[1]},
{a:"drone-3",title:"Tilt to fly",say:"To fly forward, the rear motors speed up, and the front motors slow down. The drone tilts nose down, and part of its thrust now pushes it forward. Rolling sideways works the same way.",hold:1500,draw:DRN[2]},
{a:"drone-4",title:"Spin in place",say:"To turn, it speeds up one diagonal pair and slows the other. A spinning prop twists the body the opposite way, so the drone turns against the faster pair. A flight controller balances all of this hundreds of times a second. Drag sideways to turn.",hold:1500,draw:DRN[3]}
]};
