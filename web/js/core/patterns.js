/* ============ PATTERNS ============ */
function startPat(it){const cv=it.el.querySelector('canvas'),ctx=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);
  const rng=mulberry(it.seed),type=it.seed%5,hue=rng()*360,k1=2+Math.floor(rng()*5),k2=1+Math.floor(rng()*4);
  const ps=it.ps=it.ps||{};ps.t=ps.t||0;
  const fit=()=>{const w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;ctx.fillStyle='#07080c';ctx.fillRect(0,0,w,h);ps.parts=null}};
  fit();let last=performance.now();
  const frame=now=>{fit();const dt=Math.min(50,now-last)/1000;last=now;ps.t+=dt;const t=ps.t,w=cv.width,h=cv.height,m=Math.min(w,h);
    let tp=ps.touch;if(tp&&now-tp.t>2500)tp=ps.touch=null;const cx=tp?tp.x*dpr:w/2,cy=tp?tp.y*dpr:h/2;
    if(type===0){if(!ps.parts){ps.parts=[];for(let i=0;i<420;i++)ps.parts.push({x:rng()*w,y:rng()*h})}
      ctx.fillStyle='rgba(7,8,12,.09)';ctx.fillRect(0,0,w,h);
      for(const p of ps.parts){const a=Math.sin(p.x/w*k1*3+t*.4)*2+Math.cos(p.y/h*k1*3-t*.3)*2;let vx=Math.cos(a),vy=Math.sin(a);
        if(tp){const dx=cx-p.x,dy=cy-p.y,d=Math.hypot(dx,dy)+1;vx+=dx/d*1.6;vy+=dy/d*1.6}
        p.x+=vx*80*dt*dpr;p.y+=vy*80*dt*dpr;if(p.x<0||p.x>w||p.y<0||p.y>h){p.x=Math.random()*w;p.y=Math.random()*h}
        ctx.fillStyle=`hsla(${(hue+p.y/h*120+t*15)%360},90%,65%,.85)`;ctx.fillRect(p.x,p.y,2.2*dpr,2.2*dpr)}}
    else if(type===1){ctx.fillStyle='rgba(7,8,12,.035)';ctx.fillRect(0,0,w,h);const R=m*.26;ctx.lineWidth=1.6*dpr;ctx.beginPath();
      for(let i=0;i<30;i++){const s=(t-i*.004)*.8;const x=cx+R*Math.cos(s)+R*.55*Math.cos(s*k1)+R*.2*Math.cos(s*(k1+k2)*2),y=cy+R*Math.sin(s)+R*.55*Math.sin(s*k1)+R*.2*Math.sin(s*(k1+k2)*2);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}
      ctx.strokeStyle=`hsl(${(hue+t*25)%360},90%,65%)`;ctx.stroke()}
    else if(type===2){ctx.fillStyle='rgba(7,8,12,.25)';ctx.fillRect(0,0,w,h);const max=Math.hypot(w,h)*.6,gap=m*.06;ctx.lineWidth=3*dpr;
      for(let i=0;i<24;i++){const r=(t*m*.08+i*gap)%max;ctx.strokeStyle=`hsla(${(hue+i*12)%360},85%,62%,${1-r/max})`;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();
        ctx.beginPath();ctx.arc(w-cx,h-cy,r*.7,0,7);ctx.stroke()}}
    else if(type===3){ctx.fillStyle='rgba(7,8,12,.18)';ctx.fillRect(0,0,w,h);const a=k2,b=k2+1+(k1%2);ctx.lineWidth=2*dpr;ctx.beginPath();
      for(let s=0;s<=6.3;s+=.01){const x=cx+w*.38*Math.sin(a*s+t*.6),y=cy+h*.3*Math.sin(b*s+t*.2);s?ctx.lineTo(x,y):ctx.moveTo(x,y)}
      ctx.strokeStyle=`hsl(${(hue+t*30)%360},90%,66%)`;ctx.stroke()}
    else{ctx.fillStyle='#07080c';ctx.fillRect(0,0,w,h);const sc=m*.018;
      for(let i=0;i<700;i++){const ang=i*2.39996+t*.15,r=Math.sqrt(i)*sc*(1+.06*Math.sin(t*1.5-i*.03));
        ctx.fillStyle=`hsl(${(hue+i*.4+t*20)%360},85%,${55+10*Math.sin(i*.1+t)}%)`;ctx.beginPath();ctx.arc(cx+Math.cos(ang)*r,cy+Math.sin(ang)*r,(1.5+i/260)*dpr,0,7);ctx.fill()}}
    it.raf=requestAnimationFrame(frame)};
  it.raf=requestAnimationFrame(frame);
}
function stopPat(it){cancelAnimationFrame(it.raf)}
