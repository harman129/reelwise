/* ===== ZERO (math · chalk theme) ===== */
(()=>{
/* Chalk on a dark green board. The theme desaturates the canvas, so meaning is
   carried by shape, labels and line style (solid vs dashed) plus a yellow accent. */
const CH='#f4f1e6', YL='#f6e27f', MU='rgba(244,241,230,.72)', CHM='#b7b09a', RD='#d9544f';

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}          /* appear 0→1 */

/* Caveat chalk handwriting */
function hl(c,txt,x,y,size,col,align){c.font=`700 ${size}px Caveat,cursive,sans-serif`;c.fillStyle=col||CH;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
/* filled chalk dot */
function dot(c,x,y,r,s,col){c.fillStyle=col||CH;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
/* chalk cross (red-ish when col=RD) */
function xmark(c,x,y,L,s,col){c.strokeStyle=col||CH;c.lineWidth=3*s;c.lineCap='round';c.beginPath();c.moveTo(x-L*.4,y-L*.4);c.lineTo(x+L*.4,y+L*.4);c.moveTo(x+L*.4,y-L*.4);c.lineTo(x-L*.4,y+L*.4);c.stroke()}
/* self-drawing arc (progress p 0..1) */
function traceArc(c,x,y,r,a0,a1,p,s,col,lw){if(p<=0)return;c.strokeStyle=col||CH;c.lineWidth=lw||3*s;c.lineCap='round';c.beginPath();c.arc(x,y,r,a0,a0+(a1-a0)*clamp(p,0,1));c.stroke()}
/* small chalk label (Inter, dim) */
function cap(c,txt,x,y,size){label(c,txt,x,y,size||13,CHM)}

/* one place-value column: kind 'h' hundreds→tens, 'm' empty tens, 'o' ones */
function column(c,x,yc,cw,ch,s,kind,f){
  const head=kind==='h'?(f<.5?'Hundreds':'Tens'):kind==='m'?'Tens':'Ones';
  hl(c,head,x,yc-ch/2-17*s,20*s,CH);
  c.strokeStyle=CH;c.lineWidth=2*s;c.lineCap='round';
  if(kind==='m')c.setLineDash([6*s,5*s]);
  rr(c,x-cw/2,yc-ch/2,cw,ch,8*s);c.stroke();c.setLineDash([]);
  if(kind==='h'){
    const bw=cw*.80, bh=40*s, by1=yc-24*s, by2=yc+24*s;
    [[by1],[by2]].forEach(([by])=>{
      c.strokeStyle=CH;c.lineWidth=2*s;
      rr(c,x-bw/2,by-bh/2,bw,bh,5*s);c.stroke();
      if(1-f>0.01){c.globalAlpha=1-f;hl(c,'100',x,by,21*s,CH);c.globalAlpha=1}
      if(f>0.01){c.globalAlpha=f;hl(c,'10',x,by,21*s,YL);c.globalAlpha=1}
    });
  }else if(kind==='m'){
    hl(c,'no tens',x,yc,21*s,CHM);
  }else{
    for(let k=0;k<5;k++)dot(c,x,yc-ch/2+ch*.15+k*ch*.18,6*s,s,CH);
  }
}

/* ================= Scene 1 — nothing that matters ================= */
function S1(c,w,h,t,st,s){
  const y=h*.42, size=110*s;
  const x2=w*.365, x5=lerp(w*.60,w*.64,ease(clamp((t-1.5)/.9,0,1)));
  const a0=ap(t,.3,.5);
  if(a0>0){c.globalAlpha=a0;hl(c,'2',x2,y,size,CH);hl(c,'5',x5,y,size,CH);c.globalAlpha=1}
  const az=ap(t,1.3,.5);
  if(az>0){c.globalAlpha=az;
    const pu=ap(t,2.5,.4)*(1-ap(t,3.2,.6));
    const zs=size*(1+.14*pu);
    hl(c,'0',w*.5,y,zs,YL);
    if(pu>0){c.globalAlpha=az*pu*.45;c.strokeStyle=YL;c.lineWidth=3*s;c.beginPath();c.arc(w*.5,y,size*.56*(1+.1*pu),0,7);c.stroke();}
    c.globalAlpha=1}
  const wy=h*.64;
  const w1=1-ap(t,1.6,.5);
  if(w1>0){c.globalAlpha=w1;hl(c,'twenty-five',w*.5,wy,30*s,MU);c.globalAlpha=1}
  const w2=ap(t,1.8,.5);
  if(w2>0){c.globalAlpha=w2;hl(c,'two hundred and five',w*.5,wy,30*s,CH);c.globalAlpha=1}
}

/* ================= Scene 2 — zero holds the place ================= */
function S2(c,w,h,t,st,s){
  const f=ease(clamp((t-3.0)/1.0,0,1));
  const yc=h*.46, ch=h*.28, cw=w*.17;
  const xL=lerp(w*.22,w*.30,f), xR=lerp(w*.78,w*.70,f), xM=w*.50;
  const aL=ap(t,.5,.5), aM=ap(t,.9,.5), aR=ap(t,.7,.5);
  if(aL>0){c.globalAlpha=aL;column(c,xL,yc,cw,ch,s,'h',f);c.globalAlpha=1}
  if(aM>0&&(1-f)>0.01){c.globalAlpha=aM*(1-f);column(c,xM,yc,cw,ch,s,'m',f);c.globalAlpha=1}
  if(aR>0){c.globalAlpha=aR;column(c,xR,yc,cw,ch,s,'o',f);c.globalAlpha=1}
  /* number 205 → 25 */
  const ny=h*.72, d2=w*.44, d0=w*.52, d5=lerp(w*.60,w*.52,f);
  if(aL>0){c.globalAlpha=aL;hl(c,'2',d2,ny,58*s,CH);c.globalAlpha=1}
  if(aM>0&&(1-f)>0.01){c.globalAlpha=aM*(1-f);hl(c,'0',d0,ny,58*s,CH);c.globalAlpha=1}
  if(aR>0){c.globalAlpha=aR;hl(c,'5',d5,ny,58*s,CH);c.globalAlpha=1}
  const c2=ap(t,2.0,.5)*(1-ap(t,3.0,.8));
  if(c2>0){c.globalAlpha=c2;cap(c,'the zero marks the empty tens place',w*.5,h*.82,13*s);c.globalAlpha=1}
}

/* ================= Scene 3 — empty places, long ago ================= */
function S3(c,w,h,t,st,s){
  const a1=ap(t,.4,.5);
  if(a1>0){c.globalAlpha=a1;hl(c,'Picture: Babylonian numerals',w*.5,h*.60,27*s,CH);c.globalAlpha=1}
  const a2=ap(t,1.1,.5);
  if(a2>0){c.globalAlpha=a2;cap(c,'a reference chart, not an animation',w*.5,h*.65,13*s);c.globalAlpha=1}
  const a3=ap(t,2.0,.5);
  if(a3>0){c.globalAlpha=a3;hl(c,'Babylon: base 60   ·   Maya: base 20',w*.5,h*.72,27*s,YL);c.globalAlpha=1}
  const a4=ap(t,3.0,.5);
  if(a4>0){c.globalAlpha=a4;cap(c,'both marked an empty place',w*.5,h*.78,13*s);c.globalAlpha=1}
}

/* ================= Scene 4 — a dot becomes a number ================= */
function S4(c,w,h,t,st,s){
  const a1=ap(t,.4,.5);
  if(a1>0){c.globalAlpha=a1;hl(c,'Bakhshali manuscript, India',w*.5,h*.60,27*s,CH);c.globalAlpha=1}
  const a2=ap(t,1.1,.5);
  if(a2>0){c.globalAlpha=a2;cap(c,'it uses dots as placeholders',w*.5,h*.65,13*s);c.globalAlpha=1}
  /* dot → circle */
  const dy=h*.78, dx=w*.14, cx=w*.42, R=32*s;
  const a3=ap(t,2.0,.5);
  if(a3>0){c.globalAlpha=a3;dot(c,dx,dy,9*s,s,CH);c.globalAlpha=1}
  const a4=ap(t,2.3,.5);
  if(a4>0){c.globalAlpha=a4;
    c.strokeStyle=CH;c.lineWidth=2.2*s;c.lineCap='round';
    c.beginPath();c.moveTo(w*.20,dy);c.lineTo(w*.32,dy);c.stroke();
    c.beginPath();c.moveTo(w*.32,dy);c.lineTo(w*.30,dy-5*s);c.lineTo(w*.30,dy+5*s);c.closePath();c.fillStyle=CH;c.fill();
    c.globalAlpha=1}
  const a5=ap(t,2.6,.9);
  if(a5>0){c.globalAlpha=a5;traceArc(c,cx,dy,R,0,Math.PI*2,ease(clamp((t-2.6)/.9,0,1)),s,YL,3*s);c.globalAlpha=1}
  const a6=ap(t,3.8,.6);
  if(a6>0){c.globalAlpha=a6;hl(c,'dot → zero',w*.76,dy,32*s,CH);c.globalAlpha=1}
}

/* ================= Scene 5 — the rules of zero ================= */
function S5(c,w,h,t,st,s){
  const a0=ap(t,.3,.5);
  if(a0>0){c.globalAlpha=a0;hl(c,'Brahmagupta · 628',w*.5,h*.24,24*s,CHM);c.globalAlpha=1}
  /* number line −5..5 */
  const nlY=h*.34;
  const a1=ap(t,.6,.6);
  if(a1>0){c.globalAlpha=a1;
    c.strokeStyle=CH;c.lineWidth=2*s;c.lineCap='round';
    c.beginPath();c.moveTo(w*.08,nlY);c.lineTo(w*.92,nlY);c.stroke();
    for(let i=-5;i<=5;i++){
      const x=w*.5+i*(w*.84/10);
      c.lineWidth=1.5*s;c.beginPath();c.moveTo(x,nlY-5*s);c.lineTo(x,nlY+5*s);c.stroke();
      if(i!==0)label(c,String(i),x,nlY+16*s,11*s,CHM);
    }
    c.globalAlpha=1}
  /* marker lands on 0 */
  const a2=ap(t,1.6,.6);
  if(a2>0){c.globalAlpha=a2;
    c.fillStyle=YL;c.beginPath();c.moveTo(w*.5,nlY-4*s);c.lineTo(w*.5-7*s,nlY-15*s);c.lineTo(w*.5+7*s,nlY-15*s);c.closePath();c.fill();
    hl(c,'0',w*.5,nlY+16*s,14*s,YL);
    c.globalAlpha=1}
  const a3=ap(t,2.3,.6);
  if(a3>0){c.globalAlpha=a3;label(c,'neither positive nor negative',w*.5,nlY-44*s,13*s,CH);c.globalAlpha=1}
  /* 7 + 0 = 7 */
  const a4=ap(t,3.2,.5);
  if(a4>0){c.globalAlpha=a4;hl(c,'7 + 0 = 7',w*.5,h*.49,36*s,CH);c.globalAlpha=1}
  /* 7 × 0 = 0 : seven dots shrink and vanish */
  const a5=ap(t,4.2,.5);
  if(a5>0){c.globalAlpha=a5;
    const r=6*s*(1-ease(clamp((t-5.1)/1.0,0,1)));
    for(let k=0;k<7;k++){if(r>0.2)dot(c,w*.5+(k-3)*13*s,h*.56,r,s,CH)}
    hl(c,'7 × 0 = 0',w*.5,h*.62,36*s,CH);
    c.globalAlpha=1}
  /* 0 is even */
  const a6=ap(t,5.9,.6);
  if(a6>0){c.globalAlpha=a6;
    const pat=[-2,-1,0,1,2];
    pat.forEach((v,k)=>{
      const x=w*.5+(k-2)*w*.11, y=h*.74;
      const even=(v%2===0);
      c.fillStyle=even?YL:CHM;c.beginPath();c.arc(x,y,5*s,0,7);c.fill();
      label(c,String(v),x,y-17*s,12*s,even?YL:CHM);
    });
    hl(c,'0 is even',w*.5,h*.82,24*s,YL);
    c.globalAlpha=1}
}

/* ================= Scene 6 — the one thing you can't do ================= */
function S6(c,w,h,t,st,s){
  /* left: 6 ÷ 2 */
  const a0=ap(t,.4,.5);
  if(a0>0){c.globalAlpha=a0;hl(c,'6 ÷ 2',w*.26,h*.26,36*s,CH);c.globalAlpha=1}
  const a1=ap(t,1.0,.5);
  if(a1>0){c.globalAlpha=a1;hl(c,'? × 2 = 6',w*.26,h*.32,26*s,MU);c.globalAlpha=1}
  for(let g=0;g<3;g++){
    const ga=ap(t,1.8+g*.6,.4);
    if(ga>0){c.globalAlpha=ga;
      const gx=w*.18+g*w*.10, gy=h*.42;
      dot(c,gx-5*s,gy,5*s,s,CH);dot(c,gx+5*s,gy,5*s,s,CH);
      label(c,String(g+1),gx,gy+18*s,12*s,MU);
      c.globalAlpha=1}
  }
  const a2=ap(t,4.0,.5);
  if(a2>0){c.globalAlpha=a2;hl(c,'= 3',w*.26,h*.55,44*s,YL);c.globalAlpha=1}
  /* right: 6 ÷ 0, cycling guesses */
  const a3=ap(t,.6,.5);
  if(a3>0){c.globalAlpha=a3;hl(c,'6 ÷ 0',w*.74,h*.26,36*s,CH);c.globalAlpha=1}
  const a4=ap(t,1.2,.5);
  if(a4>0){c.globalAlpha=a4;hl(c,'? × 0 = 6',w*.74,h*.32,26*s,MU);c.globalAlpha=1}
  const guesses=[1,2,3,10,100];
  if(t>=1.8){
    const idx=Math.floor((t-1.8)/1.05);
    const gv=guesses[idx%guesses.length];
    const ph=((t-1.8)/1.05)%1;
    const fade=clamp(Math.min(ph*4,(1-ph)*4+.001),0,1);
    c.globalAlpha=fade;
    hl(c,gv+' × 0 = 0',w*.74,h*.42,30*s,CH);
    xmark(c,w*.74,h*.50,15*s,s,RD);
    c.globalAlpha=1;
  }
  const a6=ap(t,6.3,.6);
  if(a6>0){c.globalAlpha=a6;hl(c,'no answer — undefined',w*.5,h*.80,32*s,CH);c.globalAlpha=1}
}

/* ================= Scene 7 — zero comes to Europe ================= */
function S7(c,w,h,t,st,s){
  const a1=ap(t,.4,.5);
  if(a1>0){c.globalAlpha=a1;hl(c,'Liber Abaci, 1202',w*.25,h*.68,24*s,CH);c.globalAlpha=1}
  const a2=ap(t,1.1,.5);
  if(a2>0){c.globalAlpha=a2;label(c,'Fibonacci helped spread these numerals',w*.07,h*.73,12*s,CHM,'left');c.globalAlpha=1}
  const a4=ap(t,1.6,.5);
  if(a4>0){c.globalAlpha=a4;label(c,'Unknown author · Public domain · Wikimedia Commons',w*.07,h*.76,11*s,CHM,'left');c.globalAlpha=1}
  /* digits written one after another, 0 last */
  const rows=[['1','2','3','4','5'],['6','7','8','9','0']];
  rows.forEach((row,r)=>{row.forEach((d,k)=>{
    const idx=r*5+k;
    const a=ap(t,.6+idx*.5,.4);
    if(a<=0)return;c.globalAlpha=a;
    const x=w*.56+k*w*.088, y=h*.32+r*h*.20;
    hl(c,d,x,y,40*s,d==='0'?YL:CH);
    if(d==='0'){
      c.strokeStyle=YL;c.lineWidth=3*s;c.lineCap='round';
      c.beginPath();c.moveTo(x-16*s,y+24*s);c.lineTo(x+16*s,y+24*s);c.stroke();
    }
    c.globalAlpha=1})});
  const a3=ap(t,6.0,.6);
  if(a3>0){c.globalAlpha=a3;hl(c,'the ten digits we still use',w*.62,h*.80,22*s,MU);c.globalAlpha=1}
}

const P3={n:'r010-babylon',box:[.08,.24,.84,.32]};
const P4={n:'r010-bakhshali',box:[.08,.24,.84,.32]};
const P7={n:'r010-liberabaci',box:[.06,.24,.36,.40]};

const D=[S1,S2,S3,S4,S5,S6,S7];
MOTIONS.r010={topic:'math',quiz:'math-2',voice:'bf_emma',theme:'chalk',audio:'r010',dur:[5.21, 5.57, 8.88, 5.31, 10.23, 7.68, 7.9],scenes:[
{title:"Nothing that matters",say:"Zero means nothing. So why do 25 and 205 mean such different things?",hold:1400,draw:S1},
{title:"Zero holds the place",say:"In 205 the zero says there are no tens, so the two counts hundreds instead of tens.",hold:1400,draw:S2},
{title:"Empty places, long ago",say:"Babylonian scribes counted in sixties, and later marked an empty place with a special sign. The Maya, who counted in twenties, had a shell-shaped zero.",hold:1400,draw:S3,pic:P3},
{title:"A dot becomes a number",say:"In India, a dot used as a placeholder turned, over time, into the number zero we use today.",hold:1400,draw:S4,pic:P4},
{title:"The rules of zero",say:"In 628, the Indian mathematician Brahmagupta wrote down rules for arithmetic with zero. Add it and nothing changes. Multiply by it and you get zero.",hold:1400,draw:S5},
{title:"The one thing you can't do",say:"You can't divide by zero. Six divided by two asks what number times two makes six. Divide by zero and nothing works.",hold:1400,draw:S6},
{title:"Zero comes to Europe",say:"Zero reached Europe in the Middle Ages, and a book by Fibonacci in 1202 helped spread the Hindu-Arabic numerals.",hold:1400,draw:S7,pic:P7}
]};
})();
