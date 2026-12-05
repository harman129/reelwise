/* ===== PATTERNS THAT KEEP SHOWING UP (pattern breather · chalk theme) ===== */
(()=>{
/* Chalk on a dark green board. Photo scenes drop the canvas filter, so colours are drawn as-is.
   Everything animated here is exact geometry or arithmetic; real objects are labelled photos. */
const CH='#f4f1e6', YL='#f6e27f', BL='#8fd3ff', MU='rgba(244,241,230,.78)', DI='rgba(244,241,230,.35)', FA='rgba(244,241,230,.08)';
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Caveat,cursive,sans-serif`;c.fillStyle=col||CH;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha=a;fn();c.restore()}
const dur=i=>MOTIONS.r019.dur[i];
const SQ3=Math.sqrt(3), DEG=Math.PI/180;
function poly(c,pts,close){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));if(close)c.closePath()}
function hexPts(x,y,R,rot){const o=[];for(let k=0;k<6;k++)o.push([x+R*Math.cos(rot+k*60*DEG),y+R*Math.sin(rot+k*60*DEG)]);return o}
function stroke(c,col,lw,dash){c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.setLineDash(dash||[]);c.stroke();c.setLineDash([])}
/* draw the first fraction p of a polyline */
function part(c,pts,p,col,lw){if(p<=0)return;const L=plen(pts),n=Math.max(2,Math.ceil(L/3));const o=[];for(let i=0;i<=n;i++)o.push(along(pts,Math.min(L,L*p*i/n)));poly(c,o);stroke(c,col,lw)}

/* ===== Scene 1 — Hexagons that fit ===== */
const P1={n:'r019-honey',box:[.12,.245,.76,.2]};
function S1(c,w,h,t,st,s){
  const d=dur(0), cx=w/2, cy=468*s, R=20*s;
  hl(c,'Real honeycomb',cx,327*s,19*s,MU);
  const hexA=1-ap(t,d*.5,.35), penA=ap(t,d*.52,.35);
  c.save();rr(c,24*s,342*s,w-48*s,248*s,12*s);c.clip();
  if(hexA>0)for(let q=-4;q<=4;q++)for(let r=-4;r<=4;r++){
    const dist=Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r));if(dist>4)continue;
    const a=ap(t,.4+dist*d*.09,.45);if(a<=0)continue;
    const x=cx+R*1.5*q, y=cy+R*SQ3*(r+q/2);
    c.save();c.globalAlpha=hexA;poly(c,hexPts(x,y,R*a,0),true);c.fillStyle=dist===0?'rgba(246,226,127,.28)':FA;c.fill();stroke(c,dist===0?YL:CH,2*s);c.restore()}
  if(penA>0){
    const L=46*s;
    c.save();c.globalAlpha=penA;
    for(let i=0;i<3;i++){const a0=(90+108*i)*DEG, pts=[[cx,cy]];let x=cx,y=cy,a=a0;
      for(let k=0;k<4;k++){x+=L*Math.cos(a);y-=L*Math.sin(a);pts.push([x,y]);a+=72*DEG}
      const pa=ap(t,d*.52+i*.35,.5);c.save();c.globalAlpha=pa;poly(c,pts,true);c.fillStyle=FA;c.fill();stroke(c,CH,2.2*s);c.restore()}
    const g=ap(t,d*.52+1.2,.5);
    if(g>0){c.globalAlpha=g;c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,L,-90*DEG,-54*DEG);c.closePath();c.fillStyle='rgba(246,226,127,.6)';c.fill();stroke(c,YL,2*s);
      hl(c,'36° gap',cx+(L+36*s)*Math.cos(72*DEG),cy-(L+36*s)*Math.sin(72*DEG),19*s,YL)}
    c.restore()}
  c.restore();
  fade(c,hexA,()=>hl(c,'Regular hexagons: no gaps',cx,606*s,22*s,CH));
  fade(c,penA,()=>hl(c,'Regular pentagons leave a gap',cx,606*s,22*s,YL));
  fade(c,ap(t,d*.76,.5),()=>hl(c,'Triangles, squares, hexagons tile alone',cx,636*s,19*s,MU));
}

/* ===== Scene 2 — Add the last two ===== */
function S2(c,w,h,t,st,s){
  const d=dur(1), F=[1,1,2,3,5,8,13], cw=44*s, gap=8*s, x0=(w-(7*cw+6*gap))/2, cy=290*s, ch=44*s;
  const X=i=>x0+i*(cw+gap)+cw/2, yb=cy+ch/2+4*s, yp=cy+ch/2+66*s;
  const t0=1.8, sd=(d-t0-.4)/5, T=i=>t0+(i-2)*sd;
  hl(c,'Start with 1, 1',w/2,214*s,26*s,YL);
  const chip=(i,a)=>{c.save();c.globalAlpha=a;rr(c,X(i)-cw/2,cy-ch/2,cw,ch,8*s);c.fillStyle=FA;c.fill();stroke(c,i>1?YL:CH,2.2*s);hl(c,String(F[i]),X(i),cy+2*s,26*s,CH);c.restore()};
  chip(0,ap(t,.3,.4));chip(1,ap(t,.7,.4));
  let eq=null;
  for(let i=2;i<7;i++){
    const p=ap(t,T(i),sd*.45), done=t>T(i)+sd*.55, al=done?.2:1, cur=!done&&p>0;
    if(p>0){c.save();c.globalAlpha=al;
      [i-2,i-1].forEach(j=>{const a=[X(j),yb],b=[X(i)+(j===i-2?-7:7)*s,yp-13*s];part(c,[a,b],p,YL,2.4*s)});
      if(p>.85){c.beginPath();c.arc(X(i),yp,13*s,0,7);c.fillStyle='#22392c';c.fill();stroke(c,YL,2.2*s);hl(c,'+',X(i),yp+1*s,24*s,YL)}
      const q=ap(t,T(i)+sd*.4,sd*.15);if(q>0){part(c,[[X(i),yp-13*s],[X(i),yb]],q,YL,2.4*s)}
      c.restore()}
    const ca=ap(t,T(i)+sd*.58,.3);if(ca>0){chip(i,ca);eq=`${F[i-2]} + ${F[i-1]} = ${F[i]}`}}
  if(eq)hl(c,eq,w/2,455*s,38*s,CH);
  fade(c,ap(t,1.2,.6),()=>hl(c,'Each number is the sum of the two before it',w/2,560*s,21*s,MU));
}

/* ===== Scene 3 — Squares and a spiral ===== */
const SQS=[[1,0,0],[1,1,0],[2,0,1],[3,-3,0],[5,-3,-5],[8,2,-5]];            /* side, left, bottom (math coords, y up) */
const ARCS=[[1,1,1,180,270],[1,1,1,270,360],[0,1,2,0,90],[0,0,3,90,180],[2,0,5,180,270],[2,3,8,270,360]];  /* cx, cy, r, from°, to° */
function S3(c,w,h,t,st,s){
  const d=dur(2), u=26*s, ox=w/2-3.5*u, oy=382*s-u;
  const X=x=>ox+x*u, Y=y=>oy-y*u;
  hl(c,'Squares: 1, 1, 2, 3, 5, 8',w/2,224*s,26*s,YL);
  SQS.forEach(([n,l,b],i)=>{const a=ap(t,.3+i*d*.07,.5);if(a<=0)return;
    c.save();c.globalAlpha=a;rr(c,X(l),Y(b+n),n*u,n*u,2*s);c.fillStyle=i%2?FA:'rgba(246,226,127,.10)';c.fill();stroke(c,CH,2.2*s);
    hl(c,String(n),X(l+n/2),Y(b+n/2)+2*s,Math.min(28,10+n*3)*s,CH);c.restore()});
  const a0=d*.45, sl=d*.08;
  ARCS.forEach(([cx,cy,r,f,e],k)=>{const p=ap(t,a0+k*sl,sl*1.05);if(p<=0)return;const pts=[];
    for(let i=0;i<=24;i++){const g=(f+(e-f)*p*i/24)*DEG;pts.push([X(cx+r*Math.cos(g)),Y(cy+r*Math.sin(g))])}
    poly(c,pts);stroke(c,YL,3.4*s)});
  const ca=ap(t,d*.55,.6);
  fade(c,ca,()=>{hl(c,'Fibonacci spiral',w/2,560*s,26*s,YL);hl(c,'(an approximation of the golden spiral)',w/2,590*s,19*s,MU)});
}

/* ===== Scene 4 — Seeds in a sunflower (real photo, then a labelled model) ===== */
const P4={n:'r019-sunflower',box:[.12,.245,.76,.2]};
const GA=2*Math.PI*(1-2/(1+Math.sqrt(5)));            /* golden angle = 137.5077…° */
function S4(c,w,h,t,st,s){
  const d=dur(3), N=340, cx=w/2, cy=486*s, sc=5.7*s;
  const sx=i=>cx+sc*Math.sqrt(i+.5)*Math.cos(i*GA), sy=i=>cy+sc*Math.sqrt(i+.5)*Math.sin(i*GA);
  hl(c,'Real sunflower',cx,327*s,19*s,MU);
  fade(c,ap(t,d*.14,.5),()=>hl(c,'Model: each seed turns 137.5° from the last',cx,355*s,19*s,CH));
  const p=clamp((t-d*.2)/(d*.34),0,1), n=Math.floor(N*p*p);
  for(let i=0;i<n;i++){c.beginPath();c.arc(sx(i),sy(i),2.3*s,0,7);c.fillStyle=i===n-1&&p<1?YL:CH;c.fill()}
  const arms=(F,col,a)=>{if(a<=0)return;c.save();c.globalAlpha=a;for(let j=0;j<F;j++){const pts=[];for(let i=j;i<N;i+=F)pts.push([sx(i),sy(i)]);poly(c,pts);stroke(c,col,1.5*s)}c.restore()};
  const a21=ap(t,d*.56,.5)*(1-ap(t,d*.78,.4)), a34=ap(t,d*.8,.5);
  arms(21,YL,a21);arms(34,BL,a34);
  fade(c,a21,()=>hl(c,'21 spiral arms one way',cx,636*s,20*s,YL));
  fade(c,a34,()=>hl(c,'34 arms the other way',cx,636*s,20*s,BL));
  fade(c,ap(t,d*.2,.5),()=>hl(c,'Model, not a photo (far fewer seeds)',cx,610*s,21*s,CH));
}

/* ===== Scene 5 — Six arms ===== */
const P5={n:'r019-snow',box:[.12,.245,.76,.2]};
function S5(c,w,h,t,st,s){
  const d=dur(4), cx=w/2, cy=480*s, R=112*s, La=100*s;
  hl(c,'Real snowflake',cx,327*s,19*s,MU);
  const SEG=[[[0,0],[1,0]],[[.35,0],[.35+.15,.26]],[[.6,0],[.6+.13,.225]],[[.82,0],[.82+.08,.14]]].map(sg=>sg.map(q=>[q[0]*La,q[1]*La*(q[0]>.9?1:1)]));
  const arm=(k,m,p,col,lw)=>{const f=(-90+60*k)*DEG, ex=[Math.cos(f),Math.sin(f)], ey=[-Math.sin(f)*m,Math.cos(f)*m];
    const total=SEG.length;SEG.forEach((sg,i)=>{const q=clamp(p*total-i,0,1);if(q<=0)return;
      const pts=sg.map(([a,b])=>[cx+ex[0]*a+ey[0]*b,cy+ex[1]*a+ey[1]*b]);part(c,pts,q,col,lw)})};
  fade(c,ap(t,d*.04,.4),()=>{poly(c,hexPts(cx,cy,R,-90*DEG),true);stroke(c,DI,2*s);
    for(let k=0;k<6;k++){const a=(-90+60*k)*DEG;c.beginPath();c.arc(cx+R*Math.cos(a),cy+R*Math.sin(a),3*s,0,7);c.fillStyle=MU;c.fill()}});
  const wa=ap(t,d*.1,.4);
  fade(c,wa,()=>{c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R,-120*DEG,-60*DEG);c.closePath();c.fillStyle='rgba(246,226,127,.12)';c.fill();
    [-120,-60].forEach(a=>{c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+R*Math.cos(a*DEG),cy+R*Math.sin(a*DEG));stroke(c,YL,1.6*s,[6*s,5*s])})});
  const pa=ap(t,d*.15,d*.15), pm=ap(t,d*.33,d*.12);
  arm(0,1,pa,pm>0?CH:YL,2.6*s);
  if(pm>0)arm(0,-1,pm,YL,2.6*s);
  fade(c,ap(t,d*.3,.4)*(1-ap(t,d*.45,.3)),()=>hl(c,'mirror',cx-78*s,cy-R*.95,19*s,YL));
  fade(c,ap(t,d*.15,.4)*(1-ap(t,d*.3,.3)),()=>hl(c,'one sixth',cx+82*s,cy-R*.95,19*s,YL));
  const r0=d*.47, rs=(d*.9-r0)/5;
  for(let k=1;k<=5;k++){const p=ap(t,r0+(k-1)*rs,rs*.8);if(p<=0)continue;arm(k,1,p,CH,2.6*s);arm(k,-1,p,CH,2.6*s)}
  if(t>r0){const k=clamp(Math.floor((t-r0)/rs)+1,1,5), ra=ap(t,r0,.3)*(1-ap(t,d*.92,.4));
    fade(c,ra,()=>{c.beginPath();c.arc(cx,cy,30*s,-90*DEG,(-90+60*k)*DEG);stroke(c,YL,2.4*s);
      hl(c,`${60*k}°`,w-46*s,cy-R+6*s,26*s,YL)})}
  fade(c,ap(t,d*.5,.5),()=>hl(c,'Drawn model: 6 copies of one wedge, 60° apart',cx,612*s,19*s,MU));
}

/* ===== Scene 6 — Spot the rule ===== */
function S6(c,w,h,t,st,s){
  const d=dur(5), g=32*s, ox=(w-4*g)/2, oy=244*s;
  const T=[.5,.5+d*.13,.5+d*.26,.5+d*.39], tq=d*.58, tf=d*.8;
  const EQ=['1 = 1','1 + 3 = 4','1 + 3 + 5 = 9','1 + 3 + 5 + 7 = 16','1 + 3 + 5 + 7 + 9 = 25'];
  const dotsOf=k=>{const o=[];for(let i=0;i<=k;i++)for(let j=0;j<=k;j++)if(Math.max(i,j)===k)o.push([i,j]);return o};
  for(let k=0;k<5;k++){
    const tk=k<4?T[k]:tf, a=ap(t,tk,.5);
    if(k===4&&a<=0)continue;if(k<4&&a<=0)continue;
    dotsOf(k).forEach(([i,j],m)=>{const da=ap(t,tk+m*.06,.3);if(da<=0)return;const fresh=t-tk<1.1;
      c.beginPath();c.arc(ox+i*g,oy+j*g,6*s*(.6+.4*da),0,7);c.fillStyle=fresh?YL:CH;c.globalAlpha=da;c.fill();c.globalAlpha=1})}
  const q=ap(t,tq,.5)*(1-ap(t,tf,.3));
  if(q>0){dotsOf(4).forEach(([i,j])=>{c.save();c.globalAlpha=q*.8;c.beginPath();c.arc(ox+i*g,oy+j*g,6*s,0,7);stroke(c,MU,1.6*s,[3*s,3*s]);c.restore()});
    const pu=1+.12*Math.sin(t*5);c.save();c.translate(ox+4*g+44*s,oy+2*g);c.scale(pu,pu);hl(c,'?',0,0,48*s,YL);c.restore()}
  let ei=-1;for(let k=0;k<4;k++)if(t>=T[k]+.4)ei=k;if(t>=tf+.4)ei=4;
  if(ei>=0)hl(c,EQ[ei],w/2,428*s,ei===4?26*s:32*s,CH);
  const TOT=[1,4,9,16,25], sp=66*s;
  for(let k=0;k<5;k++){const tk=k<4?T[k]+.4:tf+.4, a=ap(t,tk,.4), x=w/2+(k-2)*sp;
    if(k===4&&a<=0&&q>0){hl(c,'?',x,486*s,36*s,YL);continue}
    if(a<=0)continue;
    fade(c,a,()=>{hl(c,String(TOT[k]),x,486*s,36*s,k===4?YL:CH);hl(c,`${k+1}×${k+1}`,x,516*s,17*s,MU)})}
  fade(c,ap(t,d*.88,.6),()=>hl(c,'Patterns are rules you can spot.',w/2,584*s,30*s,YL));
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r019={topic:'math',quiz:'math-1',voice:'bf_emma',theme:'chalk',audio:'r019',dur:[5.07, 4.87, 4.75, 6.96, 4.99, 4.87],scenes:[
{title:"Hexagons that fit",say:"Regular hexagons fit together with no gaps, and that is the shape of a honeycomb's cells.",hold:1400,draw:S1,pic:P1},
{title:"Add the last two",say:"Start with one, one, then add the last two numbers each time: two, three, five, eight, thirteen.",hold:1400,draw:S2},
{title:"Squares and a spiral",say:"Squares with those side lengths fit together, and a curve through their corners makes a spiral.",hold:1400,draw:S3},
{title:"Seeds in a sunflower",say:"In many sunflower heads, the seed spirals number two neighbouring Fibonacci numbers, such as thirty-four and fifty-five.",hold:1400,draw:S4,pic:P4},
{title:"Six arms",say:"Snowflakes have six-fold symmetry, because ice crystals grow on a hexagonal lattice.",hold:1400,draw:S5,pic:P5},
{title:"Spot the rule",say:"Odd numbers add up to squares: one, then one plus three, then plus five. What comes next?",hold:1400,draw:S6}
]};
})();
