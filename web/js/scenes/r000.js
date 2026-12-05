/* ===== CHOOSING LAND: what to check about a plot before you build (green survey map) ===== */
(()=>{
const INK='#26341f', MUT='#5d6b4a', BROWN='#8a6a44', BLUE='#3f6d9e', GREEN='#3f6d2f', PAPER='#eef2e0';
const IMG={};
function imgFor(n){if(!IMG[n]){const im=new Image();im.src='img/'+n+'.jpg';IMG[n]=im}return IMG[n]}
function hl(c,txt,x,y,size,col,align){c.font=`600 ${size}px Caveat,cursive,sans-serif`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function tracePoly(c,pts,p,col,lw){const L=plen(pts),d=L*clamp(p,0,1);c.beginPath();c.moveTo(pts[0][0],pts[0][1]);let acc=0;
  for(let i=1;i<pts.length;i++){const seg=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(acc+seg<=d){c.lineTo(pts[i][0],pts[i][1]);acc+=seg}else{const f=(d-acc)/seg;c.lineTo(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f));break}}
  c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke()}
function gable(c,x,y,s,col){col=col||INK;c.save();c.fillStyle=col;
  c.fillRect(x-17*s,y-9*s,34*s,20*s);                       // body
  c.beginPath();c.moveTo(x-21*s,y-9*s);c.lineTo(x,y-28*s);c.lineTo(x+21*s,y-9*s);c.closePath();c.fill();  // roof
  c.fillStyle=PAPER;c.fillRect(x-5*s,y-2*s,10*s,14*s);      // door
  c.fillRect(x-14*s,y-7*s,6*s,6*s);c.fillRect(x+8*s,y-7*s,6*s,6*s); // windows
  c.restore()}
function drawPhoto(c,n,x,y,bw,s){const ar=PICS[n].ar;const H=bw/ar,im=imgFor(n);
  c.fillStyle='rgba(255,255,255,.5)';c.fillRect(x-3*s,y-3*s,bw+6*s,H+6*s);
  c.strokeStyle=INK;c.lineWidth=1.8*s;c.strokeRect(x-3*s,y-3*s,bw+6*s,H+6*s);
  if(im.complete&&im.naturalWidth){c.drawImage(im,x,y,bw,H)}else{c.fillStyle='rgba(47,70,41,.10)';c.fillRect(x,y,bw,H)}
  return H}
function blobPts(cx,cy,rx,ry){const pts=[];for(let k=0;k<=60;k++){const a=Math.PI*2*k/60,wob=1+.05*Math.sin(a*3+1.3)+.03*Math.cos(a*5+.4);pts.push([cx+Math.cos(a)*rx*wob,cy+Math.sin(a)*ry*wob])}return pts}
function plotRect(w,h){return{x0:w*.20,x1:w*.80,y0:h*.30,y1:h*.58}}

/* Scene 1 — Land is the first decision */
function S1(c,w,h,t,st,s){const {x0,x1,y0,y1}=plotRect(w,h);
  const per=2*((x1-x0)+(y1-y0)),p=clamp(t/1.6,0,1);
  c.strokeStyle=INK;c.lineWidth=3*s;c.setLineDash([per*p,per]);c.strokeRect(x0,y0,x1-x0,y1-y0);c.setLineDash([]);
  if(p>=1){for(const [cx,cy] of [[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){c.strokeStyle=INK;c.lineWidth=2*s;c.beginPath();c.moveTo(cx-9*s,cy);c.lineTo(cx+9*s,cy);c.moveTo(cx,cy-9*s);c.lineTo(cx,cy+9*s);c.stroke()}}
  const hp=clamp((t-1.6)/.9,0,1);if(hp>0){const hy=lerp(h*.20,(y0+y1)/2,ease(hp));gable(c,(x0+x1)/2,hy,s,INK)}
  const tags=[['Water',x0,y0-16*s,'left'],['Soil',x1,y0-16*s,'right'],['Sun',x1,y1+20*s,'right'],['Access',x0,y1+20*s,'left']];
  tags.forEach(([txt,x,y,al],k)=>{const a=clamp((t-2.5-k*.35)/.6,0,1);if(a<=0)return;c.globalAlpha=a;hl(c,txt,x,y,15*s,INK,al);c.globalAlpha=1});
  if(t>3.2){c.globalAlpha=clamp((t-3.2)/.5,0,1);hl(c,'the plot, marked on the sheet',w*.5,y1+40*s,14*s,MUT);c.globalAlpha=1}}

/* Scene 2 — Read the slope */
function S2(c,w,h,t,st,s){const pw=w*.34,px=w*.5-pw/2,py=h*.18;
  const ph=drawPhoto(c,'r000-topo',px,py,pw,s);
  if(t>1.0){const a=clamp((t-1.0)/.5,0,1);c.globalAlpha=a;hl(c,'a real USGS topo map',w*.5,py+ph+12*s,13*s,MUT);label(c,PICS['r000-topo'].credit,w*.5,py+ph+26*s,9.5*s,MUT);c.globalAlpha=1}
  const cx=w*.40,cy=h*.50,N=7;
  for(let i=0;i<N;i++){const f=(i+1)/N,ap=clamp((t-i*.42)/.9,0,1);if(ap<=0)continue;
    const rx=w*(.08+f*.22),ry=h*(.035+f*.095),shift=Math.pow(f,1.7)*w*.22;
    tracePoly(c,blobPts(cx+shift,cy,rx,ry),ap,BROWN,1.7*s)}
  hl(c,'steep',cx-w*.16,cy-h*.015,16*s,MUT);hl(c,'gentle',cx+w*.40,cy-h*.015,16*s,MUT);
  const prof=[[w*.08,h*.72],[w*.24,h*.66],[w*.36,h*.635],[w*.44,h*.645],[w*.60,h*.70],[w*.78,h*.745],[w*.92,h*.775]];
  c.strokeStyle='rgba(38,52,31,.35)';c.lineWidth=1.5*s;c.beginPath();c.moveTo(w*.06,h*.78);c.lineTo(w*.94,h*.78);c.stroke();
  tracePoly(c,prof,1,GREEN,2.2*s);
  const q=along(prof,((t*.45)%1)*plen(prof));c.fillStyle=INK;c.beginPath();c.arc(q[0],q[1],4.5*s,0,7);c.fill();
  hl(c,'side view',w*.09,h*.68,13*s,MUT,'left');
  const b=clamp((t-3.2)/.6,0,1);if(b>0){c.globalAlpha=b;hl(c,'lines close together = steep · far apart = gentle',w*.5,h*.86,15*s,GREEN);c.globalAlpha=1}}

/* Scene 3 — Where water goes */
function S3(c,w,h,t,st,s){const gY=h*.60;
  const ground=[[w*.06,gY-h*.05],[w*.24,gY-h*.12],[w*.36,gY-h*.13],[w*.50,gY-h*.10],[w*.62,gY+h*.00],[w*.74,gY+h*.10],[w*.88,gY+h*.06]];
  const gyAt=x=>{for(let i=1;i<ground.length;i++){if(x<=ground[i][0]){const[x0,y0]=ground[i-1],[x1,y1]=ground[i];return lerp(y0,y1,(x-x0)/(x1-x0))}}return ground[ground.length-1][1]};
  c.fillStyle='rgba(63,109,46,.16)';c.beginPath();c.moveTo(ground[0][0],ground[0][1]);ground.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(w*.88,gY+h*.24);c.lineTo(w*.06,gY+h*.24);c.closePath();c.fill();
  tracePoly(c,ground,clamp(t/.8,0,1),GREEN,2.4*s);
  const hx=w*.30,lx=w*.74,hy=gyAt(hx)-11*s,ly=gyAt(lx)-11*s;
  gable(c,hx,hy,s,INK);gable(c,lx,ly,s,INK);
  hl(c,'high plot stays dry',hx,hy-42*s,14*s,GREEN);
  const drops=[w*.16,w*.22,w*.28];
  drops.forEach((dx,k)=>{const cyc=((t*1.0+k*.33)%1);const yy=lerp(h*.26,gyAt(dx)-3*s,clamp(cyc/0.35,0,1));
    if(cyc<.35){c.globalAlpha=1-cyc/.35;c.fillStyle=BLUE;c.beginPath();c.arc(dx,yy,3*s,0,7);c.fill();c.globalAlpha=1}});
  flow(c,ground.slice(1,6),t,.22,30*s,3*s,BLUE);
  const lvl=clamp((t-1.6)/3.5,0,1);if(lvl>0){c.globalAlpha=.7;c.fillStyle=BLUE;c.beginPath();c.ellipse(lx,gyAt(lx)+h*.015,w*.16*lvl,h*.03,0,0,7);c.fill();c.globalAlpha=1}
  hl(c,'low plot collects water',lx,gyAt(lx)+h*.065,13*s,BLUE);
  arrow(c,w*.34,gY-h*.20,w*.58,gY-h*.06,BLUE,2.6*s);
  c.globalAlpha=clamp((t-1.2)/.5,0,1);hl(c,'Schematic, not to scale',w*.5,h*.86,13*s,MUT);c.globalAlpha=1}

/* Scene 4 — Flood maps and soil */
function S4(c,w,h,t,st,s){const bw=w*.43,y0=h*.30,gap=w*.05,xL=w*.5-bw-gap/2,xR=w*.5+gap/2;
  const hL=drawPhoto(c,'r000-flood',xL,y0,bw,s),hR=drawPhoto(c,'r000-clay',xR,y0,bw,s);
  const ty=y0+Math.max(hL,hR)+18*s;
  const a=clamp((t-.6)/.5,0,1);
  if(a>0){c.globalAlpha=a;hl(c,'Real flood map (example)',xL+bw/2,ty,14*s,INK);hl(c,'Dried clay (photo)',xR+bw/2,ty,14*s,INK);
    label(c,PICS['r000-flood'].credit,xL+bw/2,ty+15*s,7.5*s,MUT);label(c,PICS['r000-clay'].credit,xR+bw/2,ty+15*s,7.5*s,MUT);c.globalAlpha=1}
  const a2=clamp((t-2.2)/.5,0,1);
  if(a2>0){c.globalAlpha=a2;hl(c,'flood maps mark the risky zones',w*.5,h*.60,15*s,GREEN);hl(c,'clay swells when wet, shrinks when dry',w*.5,h*.65,15*s,GREEN);c.globalAlpha=1}}

/* Scene 5 — Sun and orientation */
function S5(c,w,h,t,st,s){const {x0,x1,y0,y1}=plotRect(w,h);
  c.strokeStyle=INK;c.lineWidth=2*s;c.strokeRect(x0,y0,x1-x0,y1-y0);
  const cx=(x0+x1)/2,cy=(y0+y1)/2;
  c.strokeStyle='rgba(38,52,31,.55)';c.lineWidth=1.5*s;c.beginPath();c.moveTo(cx,cy-24*s);c.lineTo(cx,cy+24*s);c.moveTo(cx-24*s,cy);c.lineTo(cx+24*s,cy);c.stroke();
  hl(c,'N',cx,cy-32*s,16*s,INK);hl(c,'S',cx,cy+32*s,16*s,INK);hl(c,'E',cx+32*s,cy,16*s,INK);hl(c,'W',cx-32*s,cy,16*s,INK);
  const sunY=h*.44,east=[w*.74,sunY],west=[w*.26,sunY],ctrl=[w*.50,h*.60];
  const pts=[];for(let k=0;k<=40;k++){const u=k/40;pts.push([(1-u)*(1-u)*east[0]+2*(1-u)*u*ctrl[0]+u*u*west[0],(1-u)*(1-u)*east[1]+2*(1-u)*u*ctrl[1]+u*u*west[1]])}
  tracePoly(c,pts,clamp((t-1.2)/1.4,0,1),BROWN,2*s);
  const q=along(pts,((t*.32)%1)*plen(pts));c.fillStyle=BROWN;c.beginPath();c.arc(q[0],q[1],5*s,0,7);c.fill();
  hl(c,"sun's path bulges south",w*.5,h*.66,13*s,MUT);
  const hor=h*.775;
  c.strokeStyle='rgba(38,52,31,.5)';c.lineWidth=1.5*s;c.beginPath();c.moveTo(w*.08,hor);c.lineTo(w*.92,hor);c.stroke();
  const arc=(x0,x1,top)=>{const pts=[];for(let k=0;k<=30;k++){const u=k/30,x=lerp(x0,x1,u);pts.push([x,hor-Math.sin(Math.PI*u)*(hor-top)])}return pts};
  const summer=arc(w*.12,w*.88,h*.46),winter=arc(w*.12,w*.88,h*.62);
  tracePoly(c,summer,1,GREEN,2.2*s);tracePoly(c,winter,1,BLUE,2.2*s);
  hl(c,'summer (higher)',w*.20,h*.585,13*s,GREEN,'left');hl(c,'winter (lower)',w*.20,h*.705,13*s,BLUE,'left');
  c.globalAlpha=clamp((t-3.4)/.5,0,1);hl(c,'a south-facing side gets the most winter sun',w*.5,h*.86,14*s,MUT);c.globalAlpha=1}

/* Scene 6 — Paperwork and practical checklist */
function S6(c,w,h,t,st,s){const x0=w*.16,x1=w*.62,y0=h*.27,y1=h*.50;
  const per=2*((x1-x0)+(y1-y0)),p=clamp(t/1.2,0,1);
  c.strokeStyle=INK;c.lineWidth=2.5*s;c.setLineDash([per*p,per]);c.strokeRect(x0,y0,x1-x0,y1-y0);c.setLineDash([]);
  const hp=clamp((t-1.4)/.9,0,1);if(hp>0){gable(c,(x0+x1)/2,lerp(h*.16,(y0+y1)/2,ease(hp)),s,INK)}
  const rp=clamp((t-1.6)/.9,0,1);if(rp>0){tracePoly(c,[[0,h*.40],[x0,h*.40]],rp,INK,3*s);hl(c,'road',w*.06,h*.365,12*s,MUT,'left')}
  const utils=[['water',h*.34],['power',h*.40],['sewer',h*.46]];
  utils.forEach(([nm,y],k)=>{const u=clamp((t-2.2-k*.5)/.8,0,1);if(u<=0)return;c.setLineDash([5*s,4*s]);tracePoly(c,[[x1,y],[w*.92,y]],u,BLUE,1.8*s);c.setLineDash([]);hl(c,nm,w*.93,y,12*s,BLUE,'right')});
  const items=[['Road access',w*.10],['Water and power',w*.10],['Sewer or septic',w*.10],['Zoning and boundaries (get a survey)',w*.10]];
  const listY=h*.60,rowH=h*.052;
  items.forEach(([txt,x],k)=>{const a=clamp((t-2.4-k*1.3)/.5,0,1);if(a<=0)return;const yy=listY+k*rowH;
    c.globalAlpha=a;c.fillStyle='rgba(255,255,255,.55)';c.fillRect(x,yy-8*s,14*s,14*s);c.strokeStyle=INK;c.lineWidth=1.6*s;c.strokeRect(x,yy-8*s,14*s,14*s);
    const tick=clamp((t-3.0-k*1.3)/.3,0,1);if(tick>0){c.strokeStyle=GREEN;c.lineWidth=2.2*s;c.beginPath();c.moveTo(x+3*s,yy);c.lineTo(x+6*s,yy+3*s);c.lineTo(x+11*s,yy-4*s);c.stroke()}
    label(c,txt,x+20*s,yy,13.5*s,INK,'left');c.globalAlpha=1});
  if(t>7.4){c.globalAlpha=clamp((t-7.4)/.5,0,1);hl(c,'get a survey for the boundaries',w*.5,h*.86,14*s,MUT);c.globalAlpha=1}}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r000={topic:'house',quiz:'house-2',voice:'am_michael',theme:'nature',audio:'r000',dur:[6.31, 8.45, 7.75, 7.06, 9.79, 9.24],scenes:[
{title:"Land is the first decision",say:"Before you pick a house design, pick the ground. You can change a house later, but you can't change the plot.",hold:1200,draw:S1},
{title:"Read the slope",say:"Contour lines join points of equal height. Lines close together mean a steep slope. Lines far apart mean gentle ground.",hold:1400,draw:S2},
{title:"Where water goes",say:"Water runs downhill and collects in low spots. Check where rain will go, and whether the plot sits above its surroundings.",hold:1300,draw:S3},
{title:"Flood maps and soil",say:"Look up the flood map for the area, and have the soil tested. Clay soil swells when wet and shrinks when dry.",hold:1400,draw:S4},
{title:"Sun and orientation",say:"In the northern hemisphere the midday sun sits in the southern sky, so a south-facing side gets the most winter sun. Check which way the plot faces.",hold:1300,draw:S5},
{title:"Paperwork and practical checklist",say:"Last, check access, utilities and local rules: a road in, water and power, a sewer or a septic system, and what the zoning allows.",hold:1500,draw:S6}
]};
})();
