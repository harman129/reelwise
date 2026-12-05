/* ===== ATOMS AND ELEMENTS (chem · neon theme) ===== */
(()=>{
/* Neon palette: the theme applies saturate/contrast/drop-shadow to the canvas,
   so meaning is carried by labels and signs (+/−/0) as well as colour. */
const PK='#ff2d95', CY='#00e5ff', YL='#fff04d', WH='#ffffff';
const MU='rgba(255,255,255,.72)', DI='rgba(255,255,255,.30)', FA='rgba(255,255,255,.10)';

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}          /* appear 0→1 */
function dp(t,t0,d){return 1-ease(clamp((t-t0)/d,0,1))}        /* disappear */
function rnd(i,seed){const x=Math.sin(i*127.1+(seed||0)*311.7+437.5)*43758.5453;return x-Math.floor(x)}
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||WH;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}

/* cached images */
const IMG={};
function imgFor(n){if(!IMG[n]){const im=new Image();im.src='img/'+n+'.jpg';IMG[n]=im}return IMG[n]}

/* photo drawn into the canvas (keeps the neon canvas filter); returns height */
function drawPhoto(c,n,x,y,bw,s){const p=PICS[n],H=bw/p.ar,im=imgFor(n);
  c.fillStyle='rgba(8,10,16,.6)';c.fillRect(x-3*s,y-3*s,bw+6*s,H+6*s);
  c.strokeStyle=PK;c.lineWidth=2*s;rr(c,x-3*s,y-3*s,bw+6*s,H+6*s,6*s);c.stroke();
  if(im.complete&&im.naturalWidth)c.drawImage(im,x,y,bw,H);
  else{c.fillStyle=FA;c.fillRect(x,y,bw,H)}
  return H}
function credit(c,n,x,y,s,align){const p=PICS[n].credit.split(' · ');
  label(c,p[0],x,y,8.5*s,MU,align);
  label(c,p.slice(1).join(' · '),x,y+12*s,7.5*s,'rgba(255,255,255,.5)',align)}

/* packed nucleus: Z protons (+) and N neutrons (0); returns cluster radius */
function nucleus(c,x,y,Z,N,r,s,seed,labels){
  const n=Z+N, R=r*Math.sqrt(n)*1.12;
  const types=[];for(let i=0;i<Z;i++)types.push('p');for(let i=0;i<N;i++)types.push('n');
  for(let i=types.length-1;i>0;i--){const j=Math.floor(rnd(i,seed)*(i+1));const t=types[i];types[i]=types[j];types[j]=t}
  for(let i=0;i<n;i++){
    const a=i*2.39996, d=R*Math.sqrt((i+.5)/n);
    const px=x+Math.cos(a)*d, py=y+Math.sin(a)*d, p=types[i]==='p';
    c.fillStyle=p?PK:CY;c.beginPath();c.arc(px,py,r,0,7);c.fill();
    c.strokeStyle='rgba(10,4,20,.55)';c.lineWidth=.8*s;c.stroke();
    if(labels&&r>=4.5*s){
      c.fillStyle='rgba(10,4,20,.9)';c.font=`700 ${Math.max(6,r*.9)}px Inter,sans-serif`;
      c.textAlign='center';c.textBaseline='middle';c.fillText(p?'+':'0',px,py+.5*s)}
  }
  return R}

/* soft glow + dots standing in for the electron cloud (no orbiting) */
function eCloud(c,x,y,R,s,t){
  const g=c.createRadialGradient(x,y,R*.15,x,y,R);
  g.addColorStop(0,'rgba(255,240,77,.20)');g.addColorStop(1,'rgba(255,240,77,0)');
  c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,7);c.fill();
  const n=18;
  for(let i=0;i<n;i++){
    const a=i*2*Math.PI/n + t*.22;
    const rr=R*(0.84+0.10*Math.sin(i*2.1+t*1.4));
    c.fillStyle=YL;c.beginPath();c.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr,2.2*s,0,7);c.fill()}
}

/* ================= Scene 1 — the hook ================= */
function cup(c,x,y,s){
  const bw=64*s, bh=74*s;
  c.strokeStyle=WH;c.lineWidth=3*s;c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.moveTo(x-bw/2,y-bh/2);c.lineTo(x-bw*.35,y+bh/2);c.lineTo(x+bw*.35,y+bh/2);c.lineTo(x+bw/2,y-bh/2);c.stroke();
  c.beginPath();c.arc(x+bw/2,y+4*s,16*s,-Math.PI/2,Math.PI/2);c.stroke();
  c.lineWidth=2*s;c.strokeStyle='rgba(255,255,255,.6)';
  c.beginPath();c.moveTo(x-12*s,y-bh/2-4*s);c.quadraticCurveTo(x-17*s,y-bh/2-20*s,x-7*s,y-bh/2-30*s);c.stroke();
  c.beginPath();c.moveTo(x+10*s,y-bh/2-4*s);c.quadraticCurveTo(x+15*s,y-bh/2-20*s,x+5*s,y-bh/2-30*s);c.stroke();
}
function material(c,x,y,s){
  for(let r=-2;r<=2;r++)for(let q=-2;q<=2;q++){
    const px=x+q*26*s, py=y+r*23*s;
    c.strokeStyle=(q+r+10)%2?PK:CY;c.lineWidth=1.6*s;
    c.beginPath();c.arc(px,py,(4+1.6*Math.sin(q*2.1+r*1.7))*s,0,7);c.stroke();
  }
}
function atoms(c,x,y,s,t){
  for(let i=0;i<26;i++){
    const a=rnd(i,3)*Math.PI*2, d=(24+58*Math.sqrt(rnd(i,7)))*s;
    const px=x+Math.cos(a)*d*1.35, py=y+Math.sin(a)*d;
    const cols=[PK,CY,YL], col=cols[Math.floor(rnd(i,11)*3)];
    const r=(2.2+1.5*Math.sin(t*2+i))*s;
    c.fillStyle=col;c.shadowColor=col;c.shadowBlur=6*s;
    c.beginPath();c.arc(px,py,r,0,7);c.fill();c.shadowBlur=0;
  }
}
function S1(c,w,h,t,st,s){
  const fw=w*.58, fx=w*.5, fy=h*.42, fh=h*.30;
  const stage=t<2.9?0:t<5.1?1:2;
  const tl=ap(t,.4,.5);
  if(tl>0){c.globalAlpha=tl;hl(c,'everything is made of a little over 100 kinds',w*.5,h*.255,13*s,MU);c.globalAlpha=1}
  c.strokeStyle=DI;c.lineWidth=1.4*s;
  rr(c,fx-fw/2,fy-fh/2,fw,fh,12*s);c.stroke();
  const aa=[ap(t,.7,.5),ap(t,2.9,.5),ap(t,5.1,.5)][stage];
  c.globalAlpha=aa;
  if(stage===0)cup(c,fx,fy,s);else if(stage===1)material(c,fx,fy,s);else atoms(c,fx,fy,s);
  c.globalAlpha=1;
  ['cup','material','atoms'].forEach((n,k)=>{
    const x=w*.5+(k-1)*w*.24, y=h*.60;
    label(c,n,x,y,k===stage?13*s:11*s,k===stage?WH:'rgba(255,255,255,.42)');
    c.fillStyle=k===stage?PK:'rgba(255,255,255,.18)';
    c.beginPath();c.arc(x,y-22*s,4*s,0,7);c.fill();
  });
  const za=ap(t,1.0,.5);
  if(za>0){c.globalAlpha=za;label(c,'zoom in →',fx+fw*.44,fy-fh*.5+16*s,11*s,'rgba(255,255,255,.6)','right');c.globalAlpha=1}
  const ca=ap(t,1.2,.5);
  if(ca>0){c.globalAlpha=ca;label(c,'Zoom in: schematic',w*.5,h*.80,12*s,'rgba(255,255,255,.55)');c.globalAlpha=1}
}

/* ================= Scene 2 — inside an atom ================= */
function S2(c,w,h,t,st,s){
  const cx=w*.32, cy=h*.42;
  const a0=ap(t,.6,.6);
  if(a0>0){c.globalAlpha=a0;nucleus(c,cx,cy,4,4,8*s,s,2,true);c.globalAlpha=1}
  const a1=ap(t,1.7,.5);
  if(a1>0){c.globalAlpha=a1;label(c,'nucleus',cx,cy+44*s,12.5*s,MU);c.globalAlpha=1}
  const a2=ap(t,3.2,.6);
  if(a2>0){c.globalAlpha=a2;eCloud(c,cx,cy,88*s,s,t);c.globalAlpha=1}
  const a3=ap(t,4.0,.5);
  if(a3>0){c.globalAlpha=a3;
    hl(c,'electrons −',w*.80,h*.30,14*s,YL);
    c.strokeStyle='rgba(255,240,77,.6)';c.lineWidth=1.5*s;c.setLineDash([4*s,4*s]);
    c.beginPath();c.moveTo(w*.76,h*.32);c.lineTo(cx+Math.cos(-.7)*88*s,cy+Math.sin(-.7)*88*s);c.stroke();c.setLineDash([]);
    c.globalAlpha=1}
  const lg=[[PK,'+  proton'],[CY,'0  neutron'],[YL,'−  electron']];
  lg.forEach(([col,txt],k)=>{
    const a=ap(t,4.8+k*.35,.5);
    if(a<=0)return;c.globalAlpha=a;
    const y=h*.58+k*22*s;
    c.fillStyle=col;c.beginPath();c.arc(w*.60,y,4.5*s,0,7);c.fill();
    label(c,txt,w*.64,y,13*s,col,'left');
    c.globalAlpha=1});
  const a5=ap(t,5.6,.5);
  if(a5>0){c.globalAlpha=a5;label(c,'Simplified diagram, not to scale',w*.5,h*.90,11.5*s,'rgba(255,255,255,.5)');c.globalAlpha=1}
}

/* ================= Scene 3 — mostly nucleus ================= */
function S3(c,w,h,t,st,s){
  const cx=w*.5, cy=h*.30, R=90*s;
  const a0=ap(t,.5,.6);
  if(a0>0){c.globalAlpha=a0;
    c.strokeStyle='rgba(255,255,255,.34)';c.lineWidth=1.6*s;
    c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();
    label(c,'atom',cx,cy-R-12*s,12*s,MU);
    c.globalAlpha=1}
  const pu=1+.18*Math.sin(t*3.2);
  c.fillStyle=PK;c.shadowColor=PK;c.shadowBlur=14*s;
  c.beginPath();c.arc(cx,cy,6*s*pu,0,7);c.fill();c.shadowBlur=0;
  const a1=ap(t,1.0,.5);
  if(a1>0){c.globalAlpha=a1;label(c,'nucleus',cx,cy+16*s,11*s,MU);c.globalAlpha=1}
  const a2=ap(t,1.4,.5);
  if(a2>0){c.globalAlpha=a2;
    label(c,'Not to scale: the real dot would be far too small to see',w*.5,h*.475,11*s,'rgba(255,255,255,.55)');
    c.globalAlpha=1}
  const bx=w*.16, bw=w*.68;
  const a3=ap(t,2.2,.6);
  if(a3>0){c.globalAlpha=a3;
    c.fillStyle='rgba(255,45,149,.22)';rr(c,bx,h*.585,bw,16*s,6*s);c.fill();
    c.fillStyle=PK;rr(c,bx,h*.585,bw*.92,16*s,6*s);c.fill();
    label(c,'nucleus — nearly all the mass',w*.5,h*.585-14*s,12*s,PK);
    c.fillStyle='rgba(255,240,77,.20)';rr(c,bx,h*.665,bw,8*s,4*s);c.fill();
    c.fillStyle=YL;rr(c,bx,h*.665,bw*.03,8*s,4*s);c.fill();
    label(c,'all the electrons — a hairline',w*.5,h*.665-12*s,11.5*s,YL);
    c.globalAlpha=1}
  const a4=ap(t,3.6,.6);
  if(a4>0){c.globalAlpha=a4;
    const gx=w*.5, gy=h*.775, gr=26*s;
    const g=c.createRadialGradient(gx,gy,2*s,gx,gy,gr);
    g.addColorStop(0,'rgba(255,240,77,.5)');g.addColorStop(1,'rgba(255,240,77,0)');
    c.fillStyle=g;c.beginPath();c.arc(gx,gy,gr,0,7);c.fill();
    label(c,'Electron cloud: where electrons are likely to be found',w*.5,h*.845,11.5*s,YL);
    c.globalAlpha=1}
}

/* ================= Scene 4 — what makes an element ================= */
function S4(c,w,h,t,st,s){
  const seq=[{z:1,sym:'H',name:'hydrogen',t:.8},{z:2,sym:'He',name:'helium',t:3.2},{z:6,sym:'C',name:'carbon',t:5.6},{z:8,sym:'O',name:'oxygen',t:7.8},{z:79,sym:'Au',name:'gold',t:9.6}];
  let cur=seq.length-1;for(let k=0;k<seq.length;k++){if(t<seq[k].t){cur=Math.max(0,k-1);break}}
  const el=seq[cur], aa=ap(t,el.t,.4);
  const cxb=w*.20, cyb=h*.26;
  if(aa>0){
    c.fillStyle='rgba(255,255,255,.06)';rr(c,cxb-w*.15,cyb-h*.05,w*.30,h*.10,10*s);c.fill();
    c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1.5*s;c.stroke();
    c.globalAlpha=aa;
    c.font=`700 ${30*s}px Inter,system-ui,sans-serif`;c.fillStyle=WH;c.textAlign='center';c.textBaseline='middle';
    c.fillText(String(el.z),cxb,cyb-h*.004);
    label(c,'atomic number',cxb,cyb+h*.062,10.5*s,MU);
    c.globalAlpha=1;
    const nx=w*.44, ny=h*.40;
    c.globalAlpha=aa;
    if(el.z===79){
      nucleus(c,nx,ny,79,0,2.6*s,s,5,false);
      label(c,'79 protons',nx,ny+40*s,12*s,PK);
      c.font=`700 ${11*s}px Inter,sans-serif`;c.fillStyle=WH;c.textAlign='center';c.fillText('+79',nx+34*s,ny-30*s);
    }else{
      nucleus(c,nx,ny,el.z,0,8*s,s,3,true);
    }
    c.font=`700 ${26*s}px Inter,system-ui,sans-serif`;c.fillStyle=WH;c.textAlign='center';c.textBaseline='middle';
    c.fillText(el.sym,nx,h*.545);
    label(c,el.name+' · '+el.z+' proton'+(el.z>1?'s':''),nx,h*.595,12*s,MU);
    c.globalAlpha=1;
  }
  if(el.z===79){
    const pa=ap(t,10.6,.6);
    if(pa>0){c.globalAlpha=pa;
      const bw=w*.30, px=w*.64, py=h*.30;
      const ph=drawPhoto(c,'r008-gold',px,py,bw,s);
      label(c,'a real gold nugget (photo)',px+bw/2,py+ph+12*s,11*s,WH);
      credit(c,'r008-gold',px+bw/2,py+ph+26*s,s);
      c.globalAlpha=1}
  }
  const ca=ap(t,1.4,.5);
  if(ca>0){c.globalAlpha=ca;label(c,'schematic: protons only, neutrons not shown',w*.5,h*.90,11*s,'rgba(255,255,255,.5)');c.globalAlpha=1}
}

/* ================= Scene 5 — same element, different neutrons ================= */
function S5(c,w,h,t,st,s){
  const at=ap(t,3.4,.5);
  if(at>0){c.globalAlpha=at;
    c.fillStyle='rgba(255,255,255,.06)';rr(c,w*.5-w*.26,h*.235,w*.52,h*.062,8*s);c.fill();
    c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1.5*s;c.stroke();
    label(c,'6 protons → carbon',w*.5,h*.266,13*s,PK);
    c.globalAlpha=1}
  const y1=h*.40;
  const a0=ap(t,1.0,.6);
  if(a0>0){c.globalAlpha=a0;
    nucleus(c,w*.27,y1,6,6,7*s,s,0,true);
    label(c,'carbon-12',w*.27,y1+48*s,13.5*s,WH);
    label(c,'6 p + 6 n',w*.27,y1+63*s,11*s,MU);
    c.globalAlpha=1}
  const a1=ap(t,2.2,.6);
  if(a1>0){c.globalAlpha=a1;
    nucleus(c,w*.73,y1,6,8,7*s,s,2,true);
    label(c,'carbon-14',w*.73,y1+48*s,13.5*s,WH);
    label(c,'6 p + 8 n',w*.73,y1+63*s,11*s,MU);
    c.globalAlpha=1}
  c.strokeStyle='rgba(255,255,255,.15)';c.lineWidth=1*s;c.setLineDash([6*s,6*s]);
  c.beginPath();c.moveTo(w*.10,h*.56);c.lineTo(w*.90,h*.56);c.stroke();c.setLineDash([]);
  const a2=ap(t,5.0,.6);
  if(a2>0){c.globalAlpha=a2;
    nucleus(c,w*.5,h*.68,7,7,7*s,s,4,true);
    label(c,'7 protons → nitrogen',w*.5,h*.815,14*s,CY);
    label(c,'a different element',w*.5,h*.815+17*s,11.5*s,MU);
    c.globalAlpha=1}
}

/* ================= Scene 6 — organising the elements ================= */
function S6(c,w,h,t,st,s){
  /* Mendeleev portrait (public domain) */
  const pa=ap(t,.9,.6);
  if(pa>0){c.globalAlpha=pa;
    const bw=w*.26, px=w*.08, py=h*.50;
    const ph=drawPhoto(c,'r008-mendeleev',px,py,bw,s);
    label(c,'Dmitri Mendeleev, 1869',px+bw/2,py-10*s,11*s,WH);
    credit(c,'r008-mendeleev',px+bw/2,py+ph+14*s,s);
    c.globalAlpha=1}
  /* periodic table outline (simplified, 18 columns × 7 periods) */
  const cols=18, rows=7, tx0=w*.06, tx1=w*.94, ty0=h*.25;
  const cw=(tx1-tx0)/cols, ch=15*s;
  const a0=ap(t,6.5,.6);
  if(a0>0){c.globalAlpha=a0;
    c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=.8*s;
    for(let r=0;r<rows;r++)for(let cc=0;cc<cols;cc++)c.strokeRect(tx0+cc*cw,ty0+r*ch,cw,ch);
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.2*s;
    c.strokeRect(tx0,ty0,cols*cw,rows*ch);
    label(c,'periodic table (simplified) — ordered by atomic number',w*.5,ty0+rows*ch+13*s,10.5*s,MU);
    c.globalAlpha=1}
  const cells=[['H',1,1],['He',18,1],['C',14,2],['O',16,2],['Au',11,6]];
  const when=[6.5,7.4,8.3,9.2,10.1];
  cells.forEach((cell,k)=>{
    const a=ap(t,when[k],.45);
    if(a<=0)return;c.globalAlpha=a;
    const [sym,col,row]=cell;
    const x=tx0+(col-1)*cw+cw/2, y=ty0+(row-1)*ch+ch/2;
    c.fillStyle='rgba(255,240,77,.30)';rr(c,x-cw/2,y-ch/2,cw,ch,3*s);c.fill();
    c.strokeStyle=YL;c.lineWidth=1.4*s;rr(c,x-cw/2,y-ch/2,cw,ch,3*s);c.stroke();
    c.font=`700 ${9*s}px Inter,sans-serif`;c.fillStyle=WH;c.textAlign='center';c.textBaseline='middle';
    c.fillText(sym,x,y+1*s);
    c.globalAlpha=1});
  const al=ap(t,10.3,.5);
  if(al>0){c.globalAlpha=al;label(c,'1 H · 2 He · 6 C · 8 O · 79 Au',w*.5,ty0+rows*ch+29*s,11*s,MU);c.globalAlpha=1}
  /* water diagram */
  const wa=ap(t,12.0,.6);
  if(wa>0){c.globalAlpha=wa;
    const ox=w*.62, oy=h*.58;
    const h1={x:ox-44*s,y:oy-24*s}, h2={x:ox-44*s,y:oy+24*s};
    c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2*s;c.lineCap='round';
    c.beginPath();c.moveTo(h1.x,h1.y);c.lineTo(ox,oy);c.lineTo(h2.x,h2.y);c.stroke();
    c.fillStyle=PK;c.beginPath();c.arc(ox,oy,11*s,0,7);c.fill();hl(c,'O',ox,oy,9*s,'#1a0520');
    [h1,h2].forEach(p=>{c.fillStyle=CY;c.beginPath();c.arc(p.x,p.y,9*s,0,7);c.fill();hl(c,'H',p.x,p.y,8*s,'#05202a')});
    hl(c,'H₂O: a compound, not an element',w*.62,h*.72,12.5*s,WH);
    label(c,'two H + one O, bonded',w*.62,h*.72+16*s,11*s,MU);
    c.globalAlpha=1}
  const cl=ap(t,15.5,.6);
  if(cl>0){c.globalAlpha=cl;hl(c,'Atoms → elements → compounds',w*.5,h*.88,19*s,YL);c.globalAlpha=1}
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r008={topic:'chem',quiz:'chem-1',voice:'af_bella',theme:'neon',audio:'r008',dur:[9.19, 12.29, 8.74, 12.89, 9.53, 18.24],scenes:[
{title:"The hook",say:"Everything around you, from air to water to this phone, is built from tiny pieces called atoms. And there are only a little over a hundred different kinds.",hold:1400,draw:S1},
{title:"Inside an atom",say:"An atom has a tiny, dense centre called the nucleus. It holds protons, which have a positive charge, and neutrons, which have no charge. Around it are electrons, which have a negative charge.",hold:1400,draw:S2},
{title:"Mostly nucleus",say:"The nucleus is tens of thousands of times narrower than the whole atom, yet it holds almost all of its mass. Electrons are much, much lighter.",hold:1400,draw:S3},
{title:"What makes an element",say:"What makes an atom a particular element is the number of protons in its nucleus. One proton is hydrogen. Two is helium. Six is carbon. Eight is oxygen. And seventy-nine is gold.",hold:1400,draw:S4},
{title:"Same element, isotopes",say:"Change the number of protons and you get a different element. Change the number of neutrons and it's still the same element, just a different version, called an isotope.",hold:1400,draw:S5},
{title:"Organising the elements",say:"In 1869, Dmitri Mendeleev published a table that arranged the known elements in a pattern. Today's periodic table is ordered by number of protons. And when atoms join together, they make compounds, like water, which is hydrogen and oxygen bonded together.",hold:1500,draw:S6}
]};
})();
