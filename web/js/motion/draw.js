/* ============ MOTION REELS (code-drawn animation + voiceover) ============ */
const C={steel:'#cbd5e1',dark:'#1f2937',oil:'#f59e0b',yel:'#facc15',ink:'#f4f5f9'};
function rr(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)}
function drip(c,x,y,s,t,o={}){c.save();c.translate(x,y+Math.sin(t*3)*3*s);c.scale(s*(o.flip?-1:1),s);
  if(o.squash){c.scale(1+o.squash*.15,1-o.squash*.15)}
  c.fillStyle=C.oil;c.beginPath();c.moveTo(0,-38);c.bezierCurveTo(14,-18,26,-4,26,10);c.arc(0,10,26,0,Math.PI);c.bezierCurveTo(-26,-4,-14,-18,0,-38);c.fill();
  c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-12,2,4,8,-.4,0,7);c.fill();
  c.fillStyle=C.yel;c.beginPath();c.arc(0,-12,15,Math.PI,0);c.fill();rr(c,-21,-14,42,5,2);c.fill();
  c.fillStyle='#1f1300';const blink=(t%3.3)<.13;
  if(blink){c.fillRect(-10,6,7,2);c.fillRect(3,6,7,2)}else{c.beginPath();c.arc(-6,7,3.2,0,7);c.arc(6,7,3.2,0,7);c.fill()}
  c.strokeStyle='#1f1300';c.lineWidth=2;c.lineCap='round';c.beginPath();c.arc(0,13,o.happy?7:5,.25,Math.PI-.25);c.stroke();
  c.strokeStyle=C.oil;c.lineWidth=5;c.beginPath();c.moveTo(-24,16);c.lineTo(-40,o.wave?-6+Math.sin(t*9)*9:28);c.moveTo(24,16);c.lineTo(o.push?44:40,o.push?14:28);c.stroke();
  c.restore()}
function exc(c,x,y,s,boom,stick,roll){c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='#2b2f36';rr(c,-100,-28,170,28,14);c.fill();
  for(let i=0;i<5;i++){const wx=-85+i*35;c.fillStyle='#4b5563';c.beginPath();c.arc(wx,-14,9,0,7);c.fill();c.strokeStyle='#9ca3af';c.lineWidth=2;c.beginPath();c.moveTo(wx+Math.cos(roll)*7,-14+Math.sin(roll)*7);c.lineTo(wx-Math.cos(roll)*7,-14-Math.sin(roll)*7);c.stroke()}
  c.fillStyle=C.yel;rr(c,-95,-62,120,34,6);c.fill();c.fillStyle='#eab308';rr(c,-20,-112,45,52,6);c.fill();c.fillStyle='rgba(125,211,252,.55)';rr(c,-12,-104,30,26,4);c.fill();
  const p0={x:22,y:-72},a1=-boom,L1=150,p1={x:p0.x+L1*Math.cos(a1),y:p0.y+L1*Math.sin(a1)},a2=a1+1.9-stick,p2={x:p1.x+100*Math.cos(a2),y:p1.y+100*Math.sin(a2)};
  const c0={x:0,y:-58},tb={x:p0.x+L1*.5*Math.cos(a1),y:p0.y+L1*.5*Math.sin(a1)},dx=tb.x-c0.x,dy=tb.y-c0.y,d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d;
  c.lineCap='round';c.strokeStyle=C.yel;c.lineWidth=16;c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();
  c.lineWidth=12;c.beginPath();c.moveTo(p1.x,p1.y);c.lineTo(p2.x,p2.y);c.stroke();
  c.strokeStyle=C.steel;c.lineWidth=5;c.beginPath();c.moveTo(c0.x+ux*50,c0.y+uy*50);c.lineTo(tb.x,tb.y);c.stroke();
  c.strokeStyle='#374151';c.lineWidth=11;c.beginPath();c.moveTo(c0.x,c0.y);c.lineTo(c0.x+ux*55,c0.y+uy*55);c.stroke();
  c.save();c.translate(p2.x,p2.y);c.rotate(a2);c.fillStyle='#6b7280';c.beginPath();c.moveTo(0,-4);c.lineTo(28,4);c.quadraticCurveTo(32,30,4,30);c.closePath();c.fill();c.restore();
  c.fillStyle='#111';[p0,p1,tb,c0].forEach(p=>{c.beginPath();c.arc(p.x,p.y,4,0,7);c.fill()});
  c.restore()}
function label(c,txt,x,y,size,col,align){c.font=`600 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||C.ink;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function twoPistons(c,cx,cy,s,t,A2,dpr,showDist){
  const travel=100*s,ph=.5-.5*Math.cos(t*1.6),top=cy-90*s,bot=cy+90*s,wS=30*s,wB=30*s*Math.sqrt(A2),xS=cx-120*s,xB=cx+40*s;
  const yS=top+20*s+travel*ph,yB=top+20*s+travel-travel*ph/A2-0*s;
  c.fillStyle='rgba(255,255,255,.06)';c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*dpr;
  [[xS,wS],[xB,wB]].forEach(([x,w])=>{c.fillRect(x-w/2,top,w,bot-top);c.strokeRect(x-w/2,top,w,bot-top)});
  c.fillRect(xS,bot-14*s,xB-xS,22*s);c.strokeRect(xS,bot-14*s,xB-xS,22*s);
  c.fillStyle=C.oil;c.fillRect(xS-wS/2+2,yS,wS-4,bot-yS);c.fillRect(xB-wB/2+2,yB,wB-4,bot-yB);c.fillRect(xS,bot-12*s,xB-xS,18*s);
  c.fillStyle=C.steel;c.fillRect(xS-wS/2,yS-8*s,wS,8*s);c.fillRect(xB-wB/2,yB-8*s,wB,8*s);
  c.fillStyle='#64748b';rr(c,xB-wB/2-10*s,yB-48*s,wB+20*s,40*s,6*s);c.fill();
  label(c,(1000*A2).toLocaleString()+' lb',xB,yB-28*s,Math.max(12,15*s),'#fff');
  drip(c,xS,yS-38*s,.55*s,t,{squash:ph*.8,happy:true});
  label(c,'1 in²',xS,bot+30*s,13*s,'#cbd5e1');label(c,A2.toFixed(A2<10?1:0)+' in²',xB,bot+30*s,13*s,'#cbd5e1');
  label(c,'1,000 psi everywhere',cx-30*s,bot+60*s,14*s,C.oil);
  if(showDist){c.strokeStyle='#fff';c.lineWidth=2*dpr;const bx=xS-wS/2-18*s,b2=xB+wB/2+18*s,y0=top+20*s-8*s;
    c.beginPath();c.moveTo(bx,y0);c.lineTo(bx,yS-8*s);c.moveTo(b2,top+20*s+travel-8*s);c.lineTo(b2,yB-8*s);c.stroke();
    label(c,(10*ph).toFixed(1)+' in',bx-6*s,top-4*s,13*s,'#fff','right');label(c,(ph).toFixed(1)+' in',b2+6*s,top-4*s,13*s,'#fff','left')}
}
function plen(p){let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L}
function along(p,d){for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=l){const f=l?d/l:0;return[p[i-1][0]+(p[i][0]-p[i-1][0])*f,p[i-1][1]+(p[i][1]-p[i-1][1])*f]}d-=l}return p[p.length-1]}
function pipe(c,p,w,col){c.lineJoin='round';c.lineCap='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=w+4;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function flow(c,p,t,speed,gap,r,col){const L=plen(p);if(!speed){return}for(let d=((t*speed)%gap+gap)%gap;d<L;d+=gap){const q=along(p,d);c.fillStyle=col||'rgba(255,255,255,.85)';c.beginPath();c.arc(q[0],q[1],r,0,7);c.fill()}}
function gauge(c,x,y,R,psi,max,s){c.fillStyle='#0f1420';c.beginPath();c.arc(x,y,R,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2.5*s;c.stroke();
  for(let i=0;i<=10;i++){const a=Math.PI*.75+Math.PI*1.5*i/10;c.strokeStyle=i>=8?'#ef4444':'rgba(255,255,255,.6)';c.lineWidth=1.5*s;c.beginPath();c.moveTo(x+Math.cos(a)*R*.78,y+Math.sin(a)*R*.78);c.lineTo(x+Math.cos(a)*R*.92,y+Math.sin(a)*R*.92);c.stroke()}
  const a=Math.PI*.75+Math.PI*1.5*Math.min(1,psi/max);c.strokeStyle='#ef4444';c.lineWidth=3*s;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*R*.72,y+Math.sin(a)*R*.72);c.stroke();
  label(c,Math.round(psi/10)*10+' psi',x,y+R*.45,Math.max(10,R*.26),'#fff')}
function gear(c,x,y,R,N,ang,col,s){const Ro=R+7*s,Rr=R-7*s;c.beginPath();for(let i=0;i<N*4;i++){const a=ang+i*Math.PI*2/(N*4)-Math.PI/(N*4);const r=(i%4<2)?Ro:Rr;i?c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=1.5*s;c.stroke();c.fillStyle='#1f2937';c.beginPath();c.arc(x,y,R*.25,0,7);c.fill()}
function boxL(c,x,y,w,h,txt,col,s){c.fillStyle=col||'#1e293b';rr(c,x-w/2,y-h/2,w,h,8*s);c.fill();c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.5*s;c.stroke();if(txt)label(c,txt,x,y,12*s,'#fff')}
const RED='#ef4444',BLUE='#3b82f6',AMB='#f59e0b';

/* ===== shared helpers for new reels ===== */
const lerp=(a,b,f)=>a+(b-a)*f,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function dragV(st,w,dpr,def){if(st.px!=null&&st.touched)st.v=clamp(st.px*dpr/w,0,1);return st.v==null?def:st.v}
function tapEdge(st){const e=st.down&&!st.wd;st.wd=st.down;return e}
function arrow(c,x0,y0,x1,y1,col,lw){const a=Math.atan2(y1-y0,x1-x0),hl=lw*3.2;c.strokeStyle=col;c.fillStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1-Math.cos(a)*hl*.6,y1-Math.sin(a)*hl*.6);c.stroke();c.beginPath();c.moveTo(x1,y1);c.lineTo(x1-Math.cos(a-.45)*hl,y1-Math.sin(a-.45)*hl);c.lineTo(x1-Math.cos(a+.45)*hl,y1-Math.sin(a+.45)*hl);c.closePath();c.fill()}
function bubble(c,x,y,r,sq,s){c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=1.6*s;c.beginPath();c.ellipse(x,y,r*sq,r/sq,0,0,7);c.stroke();c.fillStyle='rgba(255,255,255,.18)';c.fill()}

/* ===== shared circuit parts (used by emath + pelec) ===== */
function battery(c,x,y,s,v){c.fillStyle='#1e293b';rr(c,x-26*s,y-44*s,52*s,88*s,8*s);c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;c.stroke();c.fillStyle='#ef4444';c.fillRect(x-8*s,y-52*s,16*s,8*s);label(c,'+',x,y-30*s,18*s,'#fca5a5');label(c,'−',x,y+30*s,18*s,'#93c5fd');label(c,v,x,y,12*s,'#fff')}
function resistor(c,x,y,s,len,glow){c.strokeStyle=glow?`rgb(255,${Math.round(lerp(220,90,glow))},${Math.round(lerp(220,40,glow))})`:'#e5e7eb';c.lineWidth=3.5*s;c.beginPath();c.moveTo(x-len/2,y);for(let i=1;i<10;i++)c.lineTo(x-len/2+i*len/10,y+(i%2?-12:12)*s);c.lineTo(x+len/2,y);c.stroke()}

/* ===== photo helpers ===== */
function picRect(w,h,p){const b=p.box,bx=b[0]*w,by=b[1]*h,bw=b[2]*w,bh=b[3]*h,ar=PICS[p.n].ar;let W=bw,H=bw/ar;if(H>bh){H=bh;W=bh*ar}return{x:bx+(bw-W)/2,y:by+(bh-H)/2,W,H}}
function pill(c,txt,x,y,s,col,align){c.font=`600 ${12.5*s}px Inter,system-ui,sans-serif`;const tw=c.measureText(txt).width,pw=tw+16*s,ph=24*s;let x0=align==='left'?x:align==='right'?x-pw:x-pw/2;x0=clamp(x0,4*s,c.canvas.width-pw-4*s);
  c.fillStyle='rgba(8,10,16,.82)';rr(c,x0,y-ph/2,pw,ph,8*s);c.fill();c.strokeStyle=col||'#ffd24a';c.lineWidth=1.5*s;c.stroke();c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(txt,x0+8*s,y+.5*s);return{x0,pw}}
function callouts(c,w,h,t,s,p,list,col){const r=picRect(w,h,p);list.forEach(([u,v,txt,lx,ly],k)=>{const a=clamp((t-.6-k*1.1)/.5,0,1);if(a<=0)return;c.globalAlpha=a;const tx=r.x+u*r.W,ty=r.y+v*r.H,LX=lx*w,LY=ly*h;
  c.strokeStyle=col||'#ffd24a';c.lineWidth=2*s;c.beginPath();c.moveTo(LX,LY);c.lineTo(tx,ty);c.stroke();const pr=(6+2*Math.sin(t*4+k))*s;c.beginPath();c.arc(tx,ty,pr,0,7);c.stroke();c.fillStyle=col||'#ffd24a';c.beginPath();c.arc(tx,ty,2.5*s,0,7);c.fill();
  pill(c,txt,LX,LY,s,col);c.globalAlpha=1})}
function note2(c,txt,x,y,sz,col){label(c,txt,x,y,sz,col||'#fff')}
