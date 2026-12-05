/* ===== DATA CENTRES: where the electricity goes ===== */
(()=>{
const CO='#38bdf8',HO='#f87171',IT='#a78bfa',OV='#fb923c',WH='#ffffff',MU='#cbd5e1';
const P1={n:'dc-servers',box:[.03,.3,.94,.37],kb:1};
function rack(c,x,y,w,h,s,front){c.fillStyle='#111827';c.fillRect(x,y,w,h);c.strokeStyle='#4b5563';c.lineWidth=1.5*s;c.strokeRect(x,y,w,h);for(let i=1;i<10;i++){c.fillStyle='#1f2937';c.fillRect(x+3*s,y+i*h/10-3*s,w-6*s,5*s);c.fillStyle=front?'#60a5fa':'#374151';c.fillRect(front==='L'?x+4*s:x+w-7*s,y+i*h/10-2*s,3*s,2*s)}}
const D=[
 /* 1 · photo */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P1,[[.3,.2,'each slab is one server',.28,.735],[.75,.5,'racks, row after row',.72,.775]],'#5eead4');label(c,'servers that run Wikipedia',w*.5,h*.815,12*s,MU)},
 /* 2 · PUE (interactive) */
 function(c,w,h,t,st,s,dpr){const pue=st.touched?lerp(1,2.2,dragV(st,w,dpr,.4)):1.55+.45*Math.sin(t*.5),ov=pue-1;
   const x0=w*.12,bw=w*.76,y=h*.4,bh=40*s,sc=bw/2.2;
   c.fillStyle=IT;rr(c,x0,y,sc,bh,6*s);c.fill();c.fillStyle=OV;rr(c,x0+sc,y,sc*ov,bh,6*s);c.fill();
   label(c,'computers 1 W',x0+sc/2,y+bh/2,12.5*s,'#1e1b4b');if(ov>.12)label(c,`overhead ${ov.toFixed(2)} W`,x0+sc+sc*ov/2,y+bh/2,12*s,'#431407');
   label(c,`the whole building uses ${pue.toFixed(2)} W`,w*.5,y-18*s,14*s,WH);
   const parts=[['cooling',.72,'#fb923c'],['power losses',.22,'#fbbf24'],['lights etc.',.06,'#fde68a']];let px=x0+sc;parts.forEach(([n,f,col],i)=>{const pw=sc*ov*f;c.fillStyle=col;c.fillRect(px,y+bh+6*s,pw,8*s);if(pw>30*s||i===0)label(c,n,px+Math.max(pw,40*s)/2,y+bh+26*s,10.5*s,col);px+=pw});
   const sy=h*.56;c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2*s;c.beginPath();c.moveTo(x0,sy);c.lineTo(x0+bw,sy);c.stroke();
   [[1,'perfect'],[1.1,'best big sites ≈ 1.1'],[2,'older sites ≈ 2']].forEach(([v,n],i)=>{const X=x0+(v-1)/1.2*bw;c.fillStyle=MU;c.fillRect(X-1*s,sy-6*s,2*s,12*s);label(c,n,X,sy+(i===1?30:16)*s,10.5*s,MU,i===0?'left':i===2?'center':'left')});
   const mx=x0+clamp((pue-1)/1.2,0,1)*bw;c.fillStyle=OV;c.beginPath();c.moveTo(mx,sy-8*s);c.lineTo(mx-7*s,sy-18*s);c.lineTo(mx+7*s,sy-18*s);c.closePath();c.fill();
   label(c,`PUE = ${pue.toFixed(2)}`,w*.5,h*.645,22*s,OV);label(c,'PUE = total building power ÷ computer power',w*.5,h*.69,12.5*s,WH);
   label(c,`${ov.toFixed(2)} W of overhead for every 1 W of computing`,w*.5,h*.725,12.5*s,MU);label(c,'↔ drag to change the PUE',w*.5,h*.765,11*s,'rgba(255,255,255,.6)')},
 /* 3 · hot aisle / cold aisle */
 function(c,w,h,t,st,s){const fl=h*.7,ce=h*.36,rw=56*s,rh=h*.22,lx=w*.5-rw-34*s,rx=w*.5+34*s,ry=fl-rh;
   c.fillStyle='#1f2937';c.fillRect(w*.04,fl,w*.92,10*s);c.fillStyle='#0b1220';c.fillRect(w*.04,fl+10*s,w*.92,26*s);label(c,'raised floor: cold air below',w*.5,fl+23*s,10.5*s,CO);
   c.fillStyle='#1f2937';c.fillRect(w*.04,ce-6*s,w*.92,6*s);
   rack(c,lx,ry,rw,rh,s,'R');rack(c,rx,ry,rw,rh,s,'L');
   c.strokeStyle='rgba(56,189,248,.7)';c.lineWidth=2.5*s;c.beginPath();c.moveTo(lx+rw,ry-14*s);c.lineTo(rx,ry-14*s);c.stroke();label(c,'containment roof',w*.5,ry-24*s,10*s,CO);
   const cu=(x)=>{c.fillStyle='#334155';rr(c,x-18*s,fl-70*s,36*s,70*s,4*s);c.fill();label(c,'cooler',x,fl-80*s,10*s,MU)};cu(w*.1);cu(w*.9);
   const paths=[[[w*.1,fl+28*s],[w*.5,fl+28*s],[w*.5,fl-20*s],[lx+rw+4*s,fl-rh*.5],[lx-4*s,fl-rh*.5],[lx-24*s,ce+14*s],[w*.1,ce+14*s],[w*.1,fl-20*s]],
     [[w*.9,fl+28*s],[w*.5,fl+28*s],[w*.5,fl-20*s],[rx-4*s,fl-rh*.5],[rx+rw+4*s,fl-rh*.5],[rx+rw+24*s,ce+14*s],[w*.9,ce+14*s],[w*.9,fl-20*s]]];
   paths.forEach(p=>{const L=plen(p);for(let d=(t*70*s)%(22*s);d<L;d+=22*s){const q=along(p,d),f=d/L,hot=f>.48&&f<.9;c.fillStyle=hot?HO:CO;c.globalAlpha=.85;c.beginPath();c.arc(q[0],q[1],3.2*s,0,7);c.fill()}c.globalAlpha=1});
   label(c,'cold aisle',w*.5,ce+30*s,12*s,CO);label(c,'hot aisle',w*.2,ce+30*s,12*s,HO);label(c,'hot aisle',w*.8,ce+30*s,12*s,HO);
   label(c,'cold air in the fronts, hot air out the backs',w*.5,h*.77,12.5*s,WH);label(c,'walls keep hot and cold from mixing · side view, simplified',w*.5,h*.8,10.5*s,MU)},
 /* 4 · liquid to the chip */
 function(c,w,h,t,st,s){const cx=w*.25,cy=h*.47;c.fillStyle='#14532d';rr(c,cx-60*s,cy-50*s,120*s,100*s,6*s);c.fill();c.fillStyle='#111';rr(c,cx-30*s,cy-30*s,60*s,60*s,4*s);c.fill();
   const glow=.5+.5*Math.sin(t*4);c.fillStyle=`rgba(248,113,113,${.25+.25*glow})`;rr(c,cx-30*s,cy-30*s,60*s,60*s,4*s);c.fill();c.fillStyle='#cbd5e1';rr(c,cx-24*s,cy-24*s,48*s,48*s,4*s);c.fill();label(c,'cold plate',cx,cy,10*s,'#111');label(c,'AI chip underneath',cx,cy+64*s,11*s,MU);
   const hx=w*.66,hy=h*.47;c.fillStyle='#334155';rr(c,hx-26*s,hy-36*s,52*s,72*s,6*s);c.fill();label(c,'heat',hx,hy-8*s,10.5*s,WH);label(c,'exchanger',hx,hy+6*s,10.5*s,WH);
   const loop=[[cx+24*s,cy-12*s],[cx+60*s,cy-12*s],[cx+60*s,cy-70*s],[hx-14*s,cy-70*s],[hx-14*s,hy-36*s]],ret=[[hx-14*s,hy+36*s],[hx-14*s,cy+76*s],[cx+66*s,cy+76*s],[cx+66*s,cy+12*s],[cx+24*s,cy+12*s]];
   pipe(c,loop,5*s,'#7f1d1d');pipe(c,ret,5*s,'#1e3a8a');flow(c,loop,t,60*s,18*s,3*s,HO);flow(c,ret,t,60*s,18*s,3*s,CO);
   const out=[[hx+26*s,hy-14*s],[w*.88,hy-14*s],[w*.88,h*.62]];pipe(c,out,5*s,'#7c2d12');flow(c,out,t,60*s,18*s,3*s,OV);
   const bx=w*.88,by=h*.68;c.fillStyle='#e2e8f0';c.beginPath();c.moveTo(bx-24*s,by);c.lineTo(bx,by-20*s);c.lineTo(bx+24*s,by);c.closePath();c.fill();c.fillRect(bx-18*s,by,36*s,24*s);c.fillStyle='#fbbf24';c.fillRect(bx-6*s,by+8*s,12*s,10*s);
   label(c,'waste heat → nearby buildings',w*.62,h*.735,12*s,OV);
   label(c,'one AI chip: several hundred W to over 1 kW',w*.5,h*.3+8*s,13*s,WH);label(c,'too much heat for fans alone',w*.5,h*.775,12*s,MU)}
];
MOTIONS.dc={topic:'dc',quiz:'dc-1',voice:'af_bella',audio:'dc',dur:[14.88, 18.58, 16.13, 16.39],scenes:[
{title:"A building full of heat",say:"A data centre is a building full of computers: row after row of servers in racks, like these ones that run Wikipedia. Almost every watt of electricity they use ends up as heat. And that heat has to go somewhere, or the chips cook.",hold:1500,draw:D[0],pic:P1},
{title:"The overhead meter",say:"Data centres track a number called PUE: the power used by the whole building, divided by the power used by the computers. A PUE of two means one extra watt, mostly for cooling, for every watt of computing. The best large sites get close to one point one. Drag to compare.",hold:1500,draw:D[1]},
{title:"Hot aisle, cold aisle",say:"One simple trick is aisle containment. Racks face each other, so cold air flows into their fronts from one aisle, and hot air leaves the backs into another. Walling the aisles off stops hot and cold air from mixing, so the coolers don't have to work as hard.",hold:1500,draw:D[2]},
{title:"Liquid to the chip",say:"AI chips are pushing this further. A single one can draw from several hundred watts to over a kilowatt, too much for fans alone. So many new systems pipe liquid straight onto the chips. And some sites send the waste heat on, to warm nearby homes and offices.",hold:1500,draw:D[3]}
]};
})();
