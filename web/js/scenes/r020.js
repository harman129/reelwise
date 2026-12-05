/* ===== MEAN, MEDIAN, MODE (stats · graph-paper notebook: mean = red, median = blue, mode = green) ===== */
(()=>{
const INK='#243049', MU='#55627d', DI='rgba(36,48,73,.35)', RED='#d6332b', BLU='#2a6fdb', GRN='#2f9e44';
const DATA=[2,3,3,4,9];
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
function mk(c,txt,x,y,size,col,align){c.font=`700 ${size}px Caveat,"Comic Sans MS",cursive`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function cap(c,txt,x,y,size,col,align){c.font=`500 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||MU;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha=a;fn();c.restore()}
function line(c,x0,y0,x1,y1,col,lw,dash){c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.restore()}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function tri(c,x,y,sz,up,col){c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x-sz,y+(up?sz*1.5:-sz*1.5));c.lineTo(x+sz,y+(up?sz*1.5:-sz*1.5));c.closePath();c.fill()}
function sticker(c,x,y,sz,txt,col,s,fill){rr(c,x-sz/2,y-sz/2,sz,sz,6*s);c.fillStyle=fill||'#fffdf4';c.fill();c.strokeStyle=col;c.lineWidth=3*s;c.stroke();mk(c,txt,x,y+1*s,sz*.62,col)}
function cross(c,x,y,r,s){line(c,x-r,y-r,x+r,y+r,MU,3*s);line(c,x+r,y-r,x-r,y+r,MU,3*s)}
const dur=i=>MOTIONS.r020.dur[i];
/* number line 0..10 across the 400-wide canvas */
const NX=(v,s)=>(30+34*v)*s;
function nline(c,s,y,labels){line(c,26*s,y,374*s,y,INK,3*s);for(let v=0;v<=10;v++){line(c,NX(v,s),y-5*s,NX(v,s),y+5*s,INK,2*s);if(labels&&(v%2===0||v===3||v===9))cap(c,v,NX(v,s),y+18*s,11*s,MU)}}
function stackIdx(i){return DATA.slice(0,i).filter(v=>v===DATA[i]).length}

/* ===== Scene 1 — one number to describe many ===== */
function S1(c,w,h,t,st,s){
  const ly=350*s, r=9*s;
  fade(c,ap(t,.2,.7),()=>{mk(c,'Three ways to say “typical”',w/2,205*s,28*s,INK);line(c,60*s,222*s,340*s,222*s,DI,2*s,[2*s,5*s])});
  nline(c,s,ly,true);
  DATA.forEach((v,i)=>{const t0=.6+i*.45,u=clamp((t-t0)/.5,0,1);if(u<=0)return;
    const cy=ly-r-stackIdx(i)*2*r-2*s;dot(c,NX(v,s),cy-(1-u*u)*190*s,r,INK)});
  fade(c,ap(t,.6,.5),()=>cap(c,'five quiz scores',w/2,285*s,13*s,MU));
  const labs=[['mean',RED],['median',BLU],['mode',GRN]];
  labs.forEach(([n,col],i)=>{const a=ap(t,3+i*.5,.5);if(a<=0)return;const x=24*s+i*116*s;
    c.save();c.globalAlpha=a;c.setLineDash([6*s,5*s]);rr(c,x,445*s,104*s,76*s,10*s);c.strokeStyle=col;c.lineWidth=3*s;c.stroke();c.setLineDash([]);
    mk(c,n,x+52*s,470*s,26*s,col);mk(c,'?',x+52*s,503*s,30*s,DI);c.restore()});
}

/* ===== Scene 2 — mean: fair share ===== */
function S2(c,w,h,t,st,s){
  const d=dur(1), q=24*s, Y0=548*s, T=21/5, tm=d*.36, p=ease((t-tm)/(d*.34));
  DATA.forEach((v,i)=>{const cx=(56+i*72)*s, a=ap(t,.3+i*.15,.5);if(a<=0)return;
    const hh=(v+(T-v)*p)*a, full=Math.floor(hh+1e-9), fr=hh-full;
    for(let k=0;k<full;k++){rr(c,cx-q/2+1,Y0-(k+1)*q+1,q-2,q-2,3*s);c.fillStyle='rgba(214,51,43,.22)';c.fill();c.strokeStyle=RED;c.lineWidth=2.2*s;c.stroke()}
    if(fr>.02){const ph=fr*q;rr(c,cx-q/2+1,Y0-full*q-ph+1,q-2,Math.max(ph-2,1),2*s);c.fillStyle='rgba(214,51,43,.12)';c.fill();c.setLineDash([4*s,3*s]);c.strokeStyle=RED;c.lineWidth=2*s;c.stroke();c.setLineDash([])}
    mk(c,v,cx,Y0+22*s,24*s,INK)});
  line(c,24*s,Y0,376*s,Y0,INK,3*s);
  fade(c,ap(t,1.6,.5)*(1-p),()=>mk(c,'21 squares in 5 stacks',w/2,195*s,26*s,INK));
  if(p>0&&p<1){const tx=(56+4*72)*s, ty=Y0-(9+(T-9)*p)*q;
    [0,1,2,3].forEach(i=>{const x=(56+i*72)*s,y=Y0-(DATA[i]+(T-DATA[i])*p)*q;c.save();c.globalAlpha=.8;c.strokeStyle=RED;c.lineWidth=2.4*s;c.setLineDash([5*s,4*s]);c.beginPath();c.moveTo(tx-q/2,ty-6*s);c.quadraticCurveTo((tx+x)/2,Math.min(ty,y)-48*s,x+4*s,y-12*s);c.stroke();c.restore()})}
  const ly=Y0-T*q;
  fade(c,ap(t,tm+d*.34,.5),()=>{line(c,24*s,ly,376*s,ly,RED,2.4*s,[7*s,5*s]);mk(c,'level = 4.2',376*s,ly-14*s,22*s,RED,'right')});
  fade(c,ap(t,d*.74,.6),()=>mk(c,'mean = 21 ÷ 5 = 4.2',w/2,600*s,34*s,RED));
  fade(c,ap(t,d*.82,.6),()=>cap(c,'Same total, shared out evenly',w/2,634*s,12.5*s,MU));
}

/* ===== Scene 3 — mean as balance point ===== */
const P3={n:'r020-seesaw',box:[.2,.66,.6,.24],kb:false};
function S3(c,w,h,t,st,s){
  const d=dur(2), MEAN=4.2, cy=318*s;
  const seg=(a,b)=>clamp((t-d*a)/(d*(b-a)),0,1);
  let pv=7; pv+= (1.5-7)*ease(seg(.14,.40)); pv+=(MEAN-1.5)*ease(seg(.54,.80));
  const th=clamp((MEAN-pv)*.055,-.28,.28), px=NX(pv,s);
  cap(c,'diagram',24*s,196*s,12*s,MU,'left');
  fade(c,ap(t,.3,.5),()=>{mk(c,'pivot at '+pv.toFixed(1),w/2,222*s,26*s,pv>=MEAN-.05&&pv<=MEAN+.05?RED:INK)});
  /* triangle pivot (upright) */
  c.fillStyle=INK;c.beginPath();c.moveTo(px,cy+11*s);c.lineTo(px-20*s,cy+50*s);c.lineTo(px+20*s,cy+50*s);c.closePath();c.fill();
  c.save();c.translate(px,cy);c.rotate(th);
  rr(c,26*s-px,-11*s,348*s,22*s,4*s);c.fillStyle='#f3d99a';c.fill();c.strokeStyle=INK;c.lineWidth=2.4*s;c.stroke();
  for(let v=0;v<=10;v++){const lx=NX(v,s)-px;line(c,lx,5*s,lx,11*s,INK,1.6*s);if(v%2===0||v===3||v===9)cap(c,v,lx,-1*s,10*s,INK)}
  DATA.forEach((v,i)=>{dot(c,NX(v,s)-px,-11*s-8*s-stackIdx(i)*16*s,8*s,INK)});
  tri(c,NX(MEAN,s)-px,11*s,6*s,true,RED);
  c.restore();
  fade(c,ap(t,d*.82,.5),()=>mk(c,'level at the mean',w/2,395*s,28*s,RED));
  const lean=pv>MEAN+.05?'left side heavier':pv<MEAN-.05?'right side heavier':'';
  if(lean)cap(c,lean,w/2,392*s,12*s,MU);
  cap(c,'real-life analogy, not data',w/2,431*s,12.5*s,MU);
}

/* ===== Scene 4 — median ===== */
function S4(c,w,h,t,st,s){
  const d=dur(3), y1=270*s, sz=42*s, c1=i=>(56+i*72)*s;
  cap(c,'sorted scores: cross off one from each end',24*s,205*s,13*s,MU,'left');
  const x1=ap(t,d*.10,.4), x2=ap(t,d*.20,.4), ring=ap(t,d*.30,.5);
  DATA.forEach((v,i)=>{const gone=(i===0||i===4)?x1:(i===1||i===3)?x2:0;
    c.save();c.globalAlpha=1-.65*gone;sticker(c,c1(i),y1,sz,v,INK,s);c.restore();
    if(gone>0)fade(c,gone,()=>cross(c,c1(i),y1,16*s,s))});
  if(ring>0){c.save();c.globalAlpha=ring;c.strokeStyle=BLU;c.lineWidth=4*s;c.beginPath();c.ellipse(c1(2),y1,(sz/2+9*s)*(1.3-.3*ring),(sz/2+9*s)*(1.3-.3*ring),0,0,7);c.stroke();c.restore();
    mk(c,'median = 3',c1(2),y1+54*s,34*s,BLU)}
  /* second example */
  const e0=d*.50, y2=450*s, c2=i=>(80+i*80)*s;
  fade(c,ap(t,e0,.5),()=>cap(c,'even count: 2, 4, 6, 8',24*s,398*s,13*s,MU,'left'));
  const g=ap(t,e0+d*.12,.4), arr=ap(t,e0+d*.22,.5);
  [2,4,6,8].forEach((v,i)=>{const a=ap(t,e0+.1+i*.1,.4);if(a<=0)return;const out=(i===0||i===3)?g:0;
    c.save();c.globalAlpha=a*(1-.65*out);sticker(c,c2(i),y2,sz,v,INK,s);c.restore();if(out>0)fade(c,out,()=>cross(c,c2(i),y2,16*s,s))});
  fade(c,arr,()=>{const my=y2+sz/2+8*s;line(c,c2(1),my,c2(1),my+12*s,BLU,3*s);line(c,c2(2),my,c2(2),my+12*s,BLU,3*s);line(c,c2(1),my+12*s,c2(2),my+12*s,BLU,3*s);
    line(c,w/2,my+12*s,w/2,my+34*s,BLU,3*s);tri(c,w/2,my+44*s,6*s,false,BLU);
    sticker(c,w/2,my+68*s,sz,5,BLU,s);mk(c,'(4 + 6) ÷ 2 = 5',w/2+32*s,my+68*s,20*s,BLU,'left')});
}

/* ===== Scene 5 — one extreme score ===== */
const AX=(v,s)=>(30+3.4*v)*s;
function S5(c,w,h,t,st,s){
  const d=dur(4), ly=325*s, p=ease((t-d*.22)/(d*.34));
  const v=9+81*p, mean=(12+v)/5, med=3;
  line(c,26*s,ly,374*s,ly,INK,3*s);
  for(let k=0;k<=100;k+=10){line(c,AX(k,s),ly-4*s,AX(k,s),ly+4*s,INK,2*s);if(k%50===0)cap(c,k,AX(k,s),ly+17*s,11*s,MU)}
  [2,3,3,4].forEach((x,i)=>dot(c,AX(x,s),ly-7*s-i*7*s*.8,5*s,INK));
  const vx=AX(v,s);dot(c,vx,ly-7*s,6*s,INK);
  mk(c,Math.round(v),vx,ly-30*s,26*s,INK);
  /* median marker (above) stays; mean marker (below) flies out */
  tri(c,AX(med,s),ly-44*s,6*s,false,BLU);line(c,AX(med,s),ly-62*s,AX(med,s),ly-53*s,BLU,2*s);
  mk(c,'median',24*s,ly-82*s,24*s,BLU,'left');
  const mx=AX(mean,s);tri(c,mx,ly+26*s,6*s,true,RED);line(c,mx,ly+4*s,mx,ly+26*s,RED,2*s);
  mk(c,'mean',clamp(mx-14*s,24*s,300*s),ly+56*s,24*s,RED,'left');
  /* live numbers */
  [['mean',(Math.round(mean*10)/10).toFixed(1),RED,24],['median','3',BLU,206]].forEach(([n,val,col,x])=>{
    rr(c,x*s,430*s,170*s,92*s,10*s);c.fillStyle='rgba(255,253,244,.85)';c.fill();c.strokeStyle=col;c.lineWidth=3*s;c.stroke();
    mk(c,n,(x+85)*s,452*s,24*s,col);mk(c,val,(x+85)*s,494*s,50*s,col)});
  cap(c,'scores: 2, 3, 3, 4, '+Math.round(v),w/2,552*s,13*s,MU);
  fade(c,ap(t,d*.72,.6),()=>cap(c,'one extreme value drags the mean, not the median',w/2,596*s,12.5*s,INK));
}

/* ===== Scene 6 — mode ===== */
function S6(c,w,h,t,st,s){
  const d=dur(5), ly=300*s, r=9*s, col=ap(t,.5,.5);
  if(col>0){c.save();c.globalAlpha=.25*col;rr(c,NX(3,s)-16*s,ly-56*s,32*s,56*s,6*s);c.fillStyle=GRN;c.fill();c.restore();
    c.save();c.globalAlpha=col;rr(c,NX(3,s)-16*s,ly-56*s,32*s,56*s,6*s);c.strokeStyle=GRN;c.lineWidth=3*s;c.stroke();c.restore()}
  nline(c,s,ly,true);
  DATA.forEach((v,i)=>dot(c,NX(v,s),ly-r-stackIdx(i)*2*r-2*s,r,v===3&&col>0?GRN:INK));
  fade(c,col,()=>mk(c,'mode = 3',NX(3,s)+20*s,ly-82*s,32*s,GRN));
  fade(c,ap(t,d*.04,.4),()=>cap(c,'3 appears twice',NX(3,s)+80*s,ly-60*s,12*s,MU));
  /* colour tally */
  const t0=d*.38, cats=[['red',4],['blue',7],['green',3]], by=545*s, u=14*s;
  fade(c,ap(t,t0,.5),()=>cap(c,'favourite colour: how many people?',w/2,372*s,13*s,MU));
  cats.forEach(([n,k],i)=>{const a=ap(t,t0+.3+i*.3,.5),x=70*s+i*100*s,bh=k*u*a;if(a<=0)return;
    rr(c,x,by-bh,60*s,bh,4*s);c.fillStyle='rgba(36,48,73,.18)';c.fill();c.strokeStyle=INK;c.lineWidth=2.4*s;c.stroke();
    if(a>0){mk(c,n,x+30*s,by+18*s,22*s,INK);mk(c,k,x+30*s,by-bh-20*s,24*s,INK)}});
  const hi=ap(t,d*.58,.5);
  if(hi>0){c.save();c.globalAlpha=hi;rr(c,166*s,by-7*u-4*s,68*s,7*u+8*s,6*s);c.strokeStyle=GRN;c.lineWidth=4*s;c.stroke();c.restore();
    mk(c,'mode = blue',w/2,402*s,26*s,GRN)}
  fade(c,ap(t,d*.68,.5),()=>cap(c,'no average of colours exists',w/2,596*s,12.5*s,INK));
  fade(c,ap(t,d*.80,.5),()=>{cap(c,'Data can have more than one mode,',w/2,618*s,12*s,MU);cap(c,'or none that stands out.',w/2,634*s,12*s,MU)});
}

/* ===== Scene 7 — which to use ===== */
function icon(c,k,x,y,s){
  if(k===0){[0,1,2].forEach(i=>{for(let j=0;j<3;j++){rr(c,x-24*s+i*17*s,y+14*s-j*12*s,14*s,11*s,2*s);c.fillStyle='rgba(214,51,43,.25)';c.fill();c.strokeStyle=RED;c.lineWidth=1.8*s;c.stroke()}})}
  else if(k===1){[0,1,2,3,4].forEach(i=>dot(c,x-26*s+i*13*s,y,5*s,i===2?BLU:DI));c.strokeStyle=BLU;c.lineWidth=2.5*s;c.beginPath();c.arc(x,y,9*s,0,7);c.stroke()}
  else{[0,1,2,3,4].forEach(j=>{rr(c,x-8*s,y+16*s-j*10*s,16*s,9*s,2*s);c.fillStyle='rgba(47,158,68,.3)';c.fill();c.strokeStyle=GRN;c.lineWidth=1.8*s;c.stroke()})}
}
function S7(c,w,h,t,st,s){
  const d=dur(6), cards=[['Mean',RED,'even, balanced data'],['Median',BLU,'a few extremes would distort'],['Mode',GRN,'categories, most common choice']];
  cards.forEach(([n,col,txt],i)=>{const a=ap(t,.3+i*d*.2,.5);if(a<=0)return;const y=182*s+i*86*s;
    c.save();c.globalAlpha=a;c.translate(0,(1-a)*14*s);
    rr(c,24*s,y,352*s,76*s,10*s);c.fillStyle='rgba(255,253,244,.88)';c.fill();c.strokeStyle=col;c.lineWidth=3.2*s;c.stroke();
    icon(c,i,62*s,y+38*s,s);mk(c,n,112*s,y+24*s,30*s,col,'left');cap(c,txt,112*s,y+54*s,12.5*s,INK,'left');c.restore()});
  const a=ap(t,d*.66,.6), ly=565*s;
  fade(c,a,()=>{nline(c,s,ly,true);DATA.forEach((v,i)=>dot(c,NX(v,s),ly-9*s-stackIdx(i)*18*s-2*s,9*s,INK));
    tri(c,NX(3,s),ly-52*s,6*s,true,BLU);mk(c,'median 3',NX(3,s),ly-70*s,22*s,BLU);
    line(c,NX(3,s)-12*s,ly+34*s,NX(3,s)+12*s,ly+34*s,GRN,4*s);mk(c,'mode 3',NX(3,s)-18*s,ly+50*s,22*s,GRN,'right');
    tri(c,NX(4.2,s),ly+9*s,6*s,false,RED);mk(c,'mean 4.2',NX(4.2,s)+4*s,ly+50*s,22*s,RED,'left')});
}

MOTIONS.r020={topic:'stats',quiz:'stats-2',voice:'am_michael',theme:'graph',audio:'r020',dur:[8.52, 7.66, 5.52, 8.26, 9.79, 11.26, 9.31],scenes:[
{title:"One number to describe many",say:"You have five quiz scores. How do you describe them with one number? There are three common answers: the mean, the median and the mode.",hold:1400,draw:S1},
{title:"Mean: share it out evenly",say:"The mean adds everything up, then divides by how many there are. Twenty-one divided by five is four point two.",hold:1400,draw:S2},
{title:"Mean as the balance point",say:"Another way to see it: the mean is where the data would balance, like weights along a ruler.",hold:1400,draw:S3,pic:P3},
{title:"Median: the middle one",say:"The median is the middle value once you line them up in order. Here that's three. With an even number of values, you average the middle two.",hold:1400,draw:S4},
{title:"When one score is extreme",say:"Change the nine to ninety. The mean jumps to twenty point four, but the median stays at three. The median isn't pulled by one extreme value.",hold:1400,draw:S5},
{title:"Mode: the most common",say:"The mode is the value that appears most often. Here, the three appears twice. Mode is the only one of the three that also works for categories, like favourite colour.",hold:1400,draw:S6},
{title:"Which one to use?",say:"So: mean for even, balanced data, median when a few extreme values would distort it, and mode for categories or the most common choice.",hold:1400,draw:S7}
]};
})();
