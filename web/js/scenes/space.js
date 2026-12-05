/* ===== EARTH & SPACE: why we have seasons (night) ===== */
(()=>{
const WH='#ffffff',MU='#a5b4cc',SU='#fde047',BL='#60a5fa',GR='#86efac',OR='#fb923c';
const P1={n:'space-earth',box:[.15,.3,.7,.36],kb:1};
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function globe(c,x,y,R,tilt,sunDir,s){c.save();c.beginPath();c.arc(x,y,R,0,7);c.clip();c.fillStyle='#1e3a8a';c.fillRect(x-R,y-R,2*R,2*R);
  const g=c.createLinearGradient(x+Math.cos(sunDir)*R,y,x-Math.cos(sunDir)*R,y);g.addColorStop(0,'rgba(147,197,253,.95)');g.addColorStop(.5,'rgba(59,130,246,.5)');g.addColorStop(.52,'rgba(2,6,23,.85)');g.addColorStop(1,'rgba(2,6,23,.95)');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R);c.restore();
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.2*s;c.beginPath();c.arc(x,y,R,0,7);c.stroke();
  const ax=Math.sin(tilt),ay=-Math.cos(tilt);c.strokeStyle=WH;c.lineWidth=2*s;c.beginPath();c.moveTo(x-ax*R*1.35,y-ay*R*1.35);c.lineTo(x+ax*R*1.35,y+ay*R*1.35);c.stroke();label(c,'N',x+ax*R*1.6,y+ay*R*1.6,10*s,WH);
  c.strokeStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(x-Math.cos(tilt)*R,y-Math.sin(tilt)*R);c.lineTo(x+Math.cos(tilt)*R,y+Math.sin(tilt)*R);c.stroke()}
const D=[
 /* 1 · Blue Marble */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P1,[[.45,.88,'Antarctica in full sunshine',.5,.69]],SU);
   label(c,'Apollo 17 · 7 December 1972',w*.5,h*.735,12.5*s,MU);if(t>3)label(c,'Earth is closest to the Sun in early January',w*.5,h*.775,13.5*s,WH)},
 /* 2 · tilt around the orbit (drag) */
 function(c,w,h,t,st,s,dpr){const m=st.touched?dragV(st,w,dpr,.45)*12:(t*.7)%12,cx=w*.5,cy=h*.5,rx=w*.36,ry=h*.1,a=Math.PI-(m-5.5)/12*2*Math.PI;
   c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1.5*s;c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,7);c.stroke();
   const sg=c.createRadialGradient(cx,cy,0,cx,cy,36*s);sg.addColorStop(0,'#fff7cc');sg.addColorStop(.5,SU);sg.addColorStop(1,'rgba(253,224,71,0)');c.fillStyle=sg;c.beginPath();c.arc(cx,cy,36*s,0,7);c.fill();
   [['Jun',Math.PI],['Mar',Math.PI*1.5],['Dec',0],['Sep',Math.PI*.5]].forEach(([n,aa])=>label(c,n,cx+Math.cos(aa)*(rx+22*s),cy+Math.sin(aa)*(ry+16*s),11*s,MU));
   const ex=cx+Math.cos(a)*rx,ey=cy+Math.sin(a)*ry,tilt=23.44*Math.PI/180;globe(c,ex,ey,24*s,tilt,Math.atan2(cy-ey,cx-ex)>Math.PI/2||Math.atan2(cy-ey,cx-ex)<-Math.PI/2?Math.PI:0,s);
   const mi=Math.floor(m)%12,north=Math.cos((m-5.5)/12*2*Math.PI),seasN=north>.5?'summer':north<-.5?'winter':(m<5.5&&m>1)||m>11.5?'spring':'autumn',seasS={summer:'winter',winter:'summer',spring:'autumn',autumn:'spring'}[seasN];
   label(c,MON[mi],w*.5,h*.66,18*s,WH);label(c,`North: ${seasN} · South: ${seasS}`,w*.5,h*.7,14*s,north>.5?OR:north<-.5?BL:GR);
   label(c,'axis tilted 23.5°, always pointing the same way in space',w*.5,h*.74,12*s,MU);label(c,'not to scale · ↔ drag to move through the year',w*.5,h*.775,11*s,'rgba(255,255,255,.55)')},
 /* 3 · direct vs slanted light */
 function(c,w,h,t,st,s){const el=lerp(18,75,.5+.5*Math.sin(t*.6)),r=el*Math.PI/180,gy=h*.66,cx=w*.5,bw=60*s,spread=bw/Math.sin(r);
   c.fillStyle='rgba(134,239,172,.15)';c.fillRect(w*.04,gy,w*.92,10*s);
   const dx=Math.cos(r),dy=Math.sin(r),L=Math.min(h*.3,w*.4);c.fillStyle=`rgba(253,224,71,${.15+.5*Math.sin(r)})`;c.beginPath();c.moveTo(cx-spread/2,gy);c.lineTo(cx+spread/2,gy);c.lineTo(cx+spread/2-dx*L+(bw/2)*0,gy-dy*L);c.lineTo(cx-spread/2-dx*L,gy-dy*L);c.closePath();c.fill();
   c.fillStyle=SU;c.fillRect(cx-spread/2,gy-3*s,spread,6*s);
   const sx=cx-dx*L*1.05,sy=gy-dy*L*1.05;c.fillStyle=SU;c.beginPath();c.arc(sx,sy,14*s,0,7);c.fill();label(c,`sun ${Math.round(el)}° up`,Math.max(sx,46*s),sy-24*s,12*s,SU);
   label(c,`same light spread over ${(1/Math.sin(r)).toFixed(1)} × the area`,w*.5,h*.71,15*s,WH);label(c,`each patch gets ${Math.round(Math.sin(r)*100)}% as much energy`,w*.5,h*.745,13*s,el>50?OR:BL);label(c,el>50?'high summer sun: concentrated':'low winter sun: spread thin',w*.5,h*.78,12*s,MU)},
 /* 4 · day length */
 function(c,w,h,t,st,s){const jun=Math.floor(t/4)%2===0,dec=jun?23.44:-23.44,lat=50,hrs=v=>{const x=-Math.tan(v*Math.PI/180)*Math.tan(dec*Math.PI/180);return 2*Math.acos(clamp(x,-1,1))*180/Math.PI/15},hN=hrs(lat),hS=hrs(-lat);
   const pie=(x,y,R,hh,col,n)=>{c.fillStyle='#0f172a';c.beginPath();c.arc(x,y,R,0,7);c.fill();c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.arc(x,y,R,-Math.PI/2,-Math.PI/2+hh/24*2*Math.PI);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.5*s;c.beginPath();c.arc(x,y,R,0,7);c.stroke();label(c,n,x,y+R+16*s,12.5*s,MU);label(c,`${hh.toFixed(1)} h of daylight`,x,y+R+34*s,14*s,WH)};
   globe(c,w*.5,h*.41,40*s,jun?-23.44*Math.PI/180:23.44*Math.PI/180,Math.PI,s);label(c,'☀ sunlight →',w*.2,h*.41,12*s,SU);
   pie(w*.27,h*.56,38*s,hN,SU,'50° north');pie(w*.73,h*.56,38*s,hS,SU,'50° south');
   label(c,jun?'late June':'late December',w*.5,h*.7,17*s,jun?OR:BL);label(c,'longer days give the sun more hours to heat the ground',w*.5,h*.74,12*s,MU);label(c,'and the two hemispheres are always opposite',w*.5,h*.775,12*s,MU)}
];
MOTIONS.space={topic:'space',quiz:'space-1',voice:'af_heart',theme:'night',audio:'space',dur:[18.34, 13.95, 14.86, 13.87],scenes:[
{title:"Not about distance",say:"Here's a surprise. Earth is closest to the Sun in early January, in the middle of the northern winter. So distance can't be what makes summer. This photo was taken by Apollo seventeen in December 1972. Look at the bottom: Antarctica is in full sunshine. It's summer down there.",hold:1500,draw:D[0],pic:P1},
{title:"It's the tilt",say:"Earth's axis is tilted about twenty three and a half degrees, and it keeps pointing the same way in space all year. In June, the northern half leans toward the Sun. In December, the southern half does. Drag to move through the year.",hold:1500,draw:D[1]},
{title:"Direct vs slanted light",say:"Leaning toward the Sun means sunlight arrives more directly. Shine a torch straight down, and you get a small, bright spot. Tilt it, and the same light spreads over a bigger area, so each patch gets less energy. Low winter sun is spread thin.",hold:1500,draw:D[2]},
{title:"Longer days, too",say:"Summer days are also longer, so the Sun has more hours to heat the ground. At fifty degrees north, a June day lasts about sixteen hours, and a December day only about eight. And in the Southern Hemisphere, it's all reversed.",hold:1500,draw:D[3]}
]};
})();
