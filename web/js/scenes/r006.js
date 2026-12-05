/* ===== WHY A TANK IS CALLED A TANK (ww1 · book theme) ===== */
(()=>{
/* Raw-ink palette: photo scenes draw with the canvas filter off (.pscene), dark ink on sepia. */
const INK='#3b2a1a', ACC='#8b2d1a', MUT='#6b5640', PAP='#f3e7cc', PAPD='#e8d7b0';
/* Inverted palette: drawing-only scenes draw light-on-dark and the book filter flips it. */
const LI='#f4f5f9', LM='#cbd5e1', LDP='#4a4030', LDM='#38301f';

function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}

/* schematic armoured tank: track loop + rhomboid hull + small gun */
function tankShape(c,x,y,w0,h0,s,col,fill){
  c.save();c.lineJoin='round';
  const tw=w0*.96, th=h0*.34, ty=y+h0*.26;
  c.strokeStyle=col;c.lineWidth=2.6*s;
  rr(c,x-tw/2,ty-th/2,tw,th,th*.45);c.stroke();
  c.lineWidth=1.3*s;
  for(let i=0;i<5;i++){const wx=x-tw/2+th*.5+i*(tw-th)/4;c.beginPath();c.arc(wx,ty,th*.14,0,7);c.stroke()}
  const hx0=x-w0*.44,hx1=x+w0*.44,htop=y-h0*.30,hbot=y+h0*.12;
  c.beginPath();c.moveTo(x-w0*.34,hbot);c.lineTo(hx0,htop);c.lineTo(hx1,htop);c.lineTo(x+w0*.34,hbot);c.closePath();
  if(fill){c.fillStyle=fill;c.fill()}
  c.strokeStyle=col;c.lineWidth=2.4*s;c.stroke();
  c.restore();
}
/* a water tank: box with a gentle water line */
function waterTank(c,x,y,bw,bh,s,col,fill){
  c.fillStyle=fill;rr(c,x-bw/2,y-bh/2,bw,bh,4*s);c.fill();
  c.strokeStyle=col;c.lineWidth=2*s;c.stroke();
  const wy=y-bh/2+bh*.60;
  c.lineWidth=1.5*s;c.beginPath();c.moveTo(x-bw/2+8*s,wy);
  for(let i=0;i<=5;i++){const px=x-bw/2+8*s+i*(bw-16*s)/5;c.lineTo(px,wy+(i%2?1.6*s:-1.6*s))}
  c.stroke();
}
/* tiny soldier: helmet + body */
function soldier(c,x,gy,s,col){
  c.strokeStyle=col;c.lineWidth=1.6*s;c.lineCap='round';
  c.beginPath();c.moveTo(x,gy-5*s);c.lineTo(x,gy-2*s);c.stroke();
  c.beginPath();c.arc(x,gy-7*s,2.2*s,0,7);c.stroke();
}
/* barbed wire between two posts */
function wire(c,x0,x1,y,s,col){
  c.strokeStyle=col;c.lineWidth=2*s;c.lineCap='round';
  c.beginPath();c.moveTo(x0,y+8*s);c.lineTo(x0,y);c.moveTo(x1,y+8*s);c.lineTo(x1,y);c.stroke();
  c.lineWidth=1.4*s;c.beginPath();c.moveTo(x0,y);
  for(let i=1;i<=8;i++){const px=x0+(x1-x0)*i/8;c.lineTo(px,y-(i%2?4*s:-4*s))}
  c.stroke();
}
/* trench: a V-notch cut down into the ground */
function trench(c,x,gy,s,col){
  c.strokeStyle=col;c.lineWidth=2*s;c.lineCap='round';
  c.beginPath();c.moveTo(x-11*s,gy);c.lineTo(x,gy+16*s);c.lineTo(x+11*s,gy);c.stroke();
  c.lineWidth=1.2*s;c.beginPath();c.moveTo(x-9*s,gy-2*s);c.lineTo(x+9*s,gy-2*s);c.stroke();
}
/* small ship sliding onto land */
function ship(c,x,landY,s,col){
  c.strokeStyle=col;c.lineWidth=1.8*s;c.lineJoin='round';
  c.beginPath();c.moveTo(x-20*s,landY-4*s);c.lineTo(x+20*s,landY-4*s);c.lineTo(x+12*s,landY);c.lineTo(x-12*s,landY);c.closePath();c.stroke();
  c.beginPath();c.moveTo(x-4*s,landY-4*s);c.lineTo(x-4*s,landY-19*s);c.stroke();
  c.beginPath();c.moveTo(x-4*s,landY-17*s);c.lineTo(x+13*s,landY-8*s);c.stroke();
}

/* ================= Scene 1 — the odd word ================= */
function S1(c,w,h,t,st,s){
  c.strokeStyle=LM;c.lineWidth=1.5*s;c.setLineDash([6*s,5*s]);
  c.beginPath();c.moveTo(w*.5,h*.30);c.lineTo(w*.5,h*.56);c.stroke();c.setLineDash([]);
  tankShape(c,w*.26,h*.40,w*.34,h*.22,s,LI,LDP);
  label(c,'armoured tank',w*.26,h*.55,12.5*s,LM);
  waterTank(c,w*.74,h*.40,w*.30,h*.22,s,LI,LDP);
  label(c,'water tank',w*.74,h*.55,12.5*s,LM);
  const a=t%2.6;
  const eq=1-ease(clamp((a-1.4)/.5,0,1));
  const qm=ease(clamp((a-1.9)/.5,0,1))*(1-ease(clamp((a-2.5)/.3,0,1)));
  if(eq>0){c.globalAlpha=eq;label(c,'=',w*.5,h*.68,30*s,LI);c.globalAlpha=1}
  if(qm>0){c.globalAlpha=qm;label(c,'?',w*.5,h*.68,32*s,LI);c.globalAlpha=1}
  label(c,'how did one word get both meanings?',w*.5,h*.90,13*s,LM);
}

/* ================= Scene 2 — a stalemate (raw ink + trench photo) ================= */
function S2(c,w,h,t,st,s){
  const gy=h*.38;
  c.strokeStyle=INK;c.lineWidth=2*s;c.beginPath();c.moveTo(w*.06,gy);c.lineTo(w*.94,gy);c.stroke();
  trench(c,w*.20,gy,s,INK);
  trench(c,w*.82,gy,s,INK);
  wire(c,w*.44,w*.60,gy-10*s,s,ACC);
  label(c,'barbed wire',w*.52,gy-26*s,10.5*s,ACC);
  for(let i=0;i<4;i++){
    const p=clamp((t-.5-i*.25)/1.6,0,1);
    soldier(c,w*.20+(w*.44-w*.20)*p,gy,s,INK);
  }
  const pv=clamp((t-2.2)/2.4,0,1);
  if(pv>0){const vx=w*.16+(w*.86-w*.16)*pv;
    c.save();c.globalAlpha=.85;c.setLineDash([6*s,4*s]);
    tankShape(c,vx,gy-h*.052,w*.18,h*.12,s,INK);c.setLineDash([]);c.restore();
  }
  label(c,'schematic, not to scale',w*.5,h*.44,11*s,MUT);
  label(c,'Real trenches (photo)',w*.5,h*.90,11.5*s,INK);
}
const PIC2={n:'r006-trench',box:[.10,.47,.80,.34]};

/* ================= Scene 3 — landships (raw ink + Little Willie photo) ================= */
function S3(c,w,h,t,st,s){
  const txt='LANDSHIPS COMMITTEE';
  const n=Math.min(txt.length,Math.floor(t/.07));
  const shown=txt.slice(0,n);
  c.fillStyle=PAP;rr(c,w*.06,h*.22,w*.66,h*.08,3*s);c.fill();
  c.strokeStyle=INK;c.lineWidth=1.6*s;c.stroke();
  c.fillStyle=INK;c.font=`600 ${12*s}px Inter,system-ui,sans-serif`;
  c.textAlign='left';c.textBaseline='middle';
  c.fillText(shown,w*.09,h*.26);
  if(n<txt.length){c.fillRect(w*.09+c.measureText(shown).width+2*s,h*.26-6*s,2*s,12*s)}
  label(c,'a committee under the Royal Navy',w*.34,h*.315,11*s,MUT);
  const landY=h*.38, landW=w*.60;
  c.fillStyle=PAPD;rr(c,w*.06,landY,landW,h*.03,2*s);c.fill();
  c.strokeStyle=INK;c.lineWidth=1.4*s;c.stroke();
  const sp=clamp((t-1.2)/1.2,0,1);
  ship(c,w*.06+landW*.14+(landW*.5)*sp,landY,s,INK);
  label(c,'Navy language: ships on land',w*.32,h*.425,11*s,MUT);
  label(c,'Early prototype (photo)',w*.5,h*.755,12*s,INK);
}
const PIC3={n:'r006-littlewillie',box:[.06,.45,.88,.24]};

/* ================= Scene 4 — a cover story ================= */
function S4(c,w,h,t,st,s){
  const cx=w*.33, cy=h*.42, cw=w*.46, chh=h*.24;
  c.fillStyle=LDP;rr(c,cx-cw/2,cy-chh/2,cw,chh,3*s);c.fill();
  c.strokeStyle=LI;c.lineWidth=2*s;c.stroke();
  /* cross-brace so it reads as a crate, not a ledger */
  c.strokeStyle=LM;c.lineWidth=1.3*s;
  c.beginPath();c.moveTo(cx-cw/2+6*s,cy-chh/2+6*s);c.lineTo(cx+cw/2-6*s,cy+chh/2-6*s);c.stroke();
  c.beginPath();c.moveTo(cx+cw/2-6*s,cy-chh/2+6*s);c.lineTo(cx-cw/2+6*s,cy+chh/2-6*s);c.stroke();
  c.strokeStyle=LI;c.lineWidth=1.6*s;
  c.beginPath();c.moveTo(cx-cw/2,cy-chh/2);c.lineTo(cx-cw/2-6*s,cy-chh/2-11*s);c.lineTo(cx+cw/2-6*s,cy-chh/2-11*s);c.lineTo(cx+cw/2,cy-chh/2);c.stroke();
  /* rubber stamp lands on the middle of the crate */
  const pa=ease(clamp((t-1.1)/.4,0,1));
  if(pa>0){c.globalAlpha=pa;c.save();c.translate(cx,cy);c.scale(pa,pa);
    c.fillStyle=LDM;rr(c,-40*s,-17*s,80*s,34*s,4*s);c.fill();
    c.strokeStyle=LM;c.lineWidth=2*s;c.stroke();
    label(c,'TANK',0,0,20*s,LI);
    c.restore();c.globalAlpha=1}
  label(c,'the cover name',cx,cy+chh/2+16*s,11.5*s,LM);
  /* thought bubble with a plain water container */
  const bx=w*.80, by=h*.42;
  const ba=ease(clamp((t-2.2)/.5,0,1))*(1-ease(clamp((t-3.8)/.5,0,1)));
  if(ba>0){c.globalAlpha=ba;
    c.fillStyle=LM;
    for(let k=0;k<3;k++){c.beginPath();c.arc(cx+cw/2+10*s+k*8*s,cy-6*s+k*6*s,2*s,0,7);c.fill()}
    bubble(c,bx-30*s,by,22*s,1.3,s);
    const wx=bx-42*s, wy=by-8*s, ww=24*s, wh=18*s;
    c.strokeStyle=LI;c.lineWidth=1.6*s;rr(c,wx,wy,ww,wh,2*s);c.stroke();
    c.fillStyle=LM;c.fillRect(wx+2*s,wy+wh*.45,ww-4*s,wh*.55-2*s);
    label(c,'water',bx-30*s,by+32*s,9.5*s,LM);
    c.globalAlpha=1}
  label(c,'so it sounded like water tanks, not weapons',w*.5,h*.76,12.5*s,LM);
  label(c,'cover story, late 1915',w*.5,h*.90,12*s,LM);
}

/* ================= Scene 5 — first used in battle (raw ink + Mark I photo) ================= */
function S5(c,w,h,t,st,s){
  const fade=1-ease(clamp((t-4.2)/.8,0,1));
  if(fade>0){c.globalAlpha=fade;
    /* calendar page */
    const cxl=w*.30, cyl=h*.30;
    c.fillStyle=PAP;rr(c,cxl-w*.24,cyl-h*.045,w*.48,h*.09,3*s);c.fill();
    c.strokeStyle=INK;c.lineWidth=1.5*s;c.stroke();
    label(c,'15 September 1916',cxl,cyl,12*s,INK);
    /* simple map of northern France */
    const mxx=w*.76, myy=h*.305, mw=w*.34, mh=h*.13;
    c.fillStyle=PAPD;c.beginPath();
    c.moveTo(mxx-mw/2,myy-mh*.2);c.lineTo(mxx+mw*.3,myy-mh*.5);c.lineTo(mxx+mw/2,myy);
    c.lineTo(mxx+mw*.3,myy+mh*.5);c.lineTo(mxx-mw*.2,myy+mh*.45);c.lineTo(mxx-mw*.5,myy+mh*.1);c.closePath();c.fill();
    c.strokeStyle=INK;c.lineWidth=1.5*s;c.stroke();
    label(c,'northern France',mxx,myy-mh*.32,9*s,MUT);
    c.fillStyle=ACC;c.beginPath();c.arc(mxx-mw*.06,myy+mh*.02,3*s,0,7);c.fill();
    label(c,'The Somme',mxx+mw*.05,myy+mh*.02,10*s,INK,'left');
    c.globalAlpha=1}
  label(c,'Real photo, a British Mark I tank',w*.5,h*.82,12.5*s,INK);
}
const PIC5={n:'r006-mark1',box:[.08,.40,.84,.36]};

/* ================= Scene 6 — take-away ================= */
function S6(c,w,h,t,st,s){
  tankShape(c,w*.26,h*.34,w*.32,h*.20,s,LI,LDP);
  label(c,'armoured tank',w*.26,h*.475,11.5*s,LM);
  waterTank(c,w*.74,h*.34,w*.28,h*.20,s,LI,LDP);
  label(c,'water tank',w*.74,h*.475,11.5*s,LM);
  const pa=ease(clamp((t-.8)/.4,0,1));
  if(pa>0){c.globalAlpha=pa;c.save();c.translate(w*.5,h*.64);c.scale(pa,pa);
    c.strokeStyle=LM;c.lineWidth=2*s;rr(c,-40*s,-18*s,80*s,36*s,4*s);c.stroke();
    label(c,'TANK',0,0,21*s,LI);
    c.restore();c.globalAlpha=1}
  const ca=ease(clamp((t-1.6)/.6,0,1));
  if(ca>0){c.globalAlpha=ca;label(c,'secret weapon → cover name → real name',w*.5,h*.88,14*s,LI);c.globalAlpha=1}
}

const D=[S1,S2,S3,S4,S5,S6];
MOTIONS.r006={topic:'ww1',quiz:'ww1-1',voice:'bf_emma',theme:'book',audio:'r006',dur:[7.27, 9.72, 9.77, 11.19, 10.08, 7.37],scenes:[
{title:"The odd word",say:"A tank is an armoured fighting vehicle. But the word tank also means a container for water. How did one word get both meanings?",hold:1300,draw:S1},
{title:"A stalemate",say:"In the First World War, machine guns and barbed wire made it very hard for soldiers to cross open ground. Britain looked for a machine that could drive across it and cross trenches.",hold:1400,draw:S2,pic:PIC2},
{title:"Landships",say:"The idea was developed in Britain in 1915. Early on, people called these machines landships, and the work was run by a committee tied to the Royal Navy.",hold:1400,draw:S3,pic:PIC3},
{title:"A cover story",say:"The project was secret. Late in 1915 the machines were given a cover name: tanks. A tank was simply a big container, so a shipment of them sounded like water tanks, not weapons.",hold:1400,draw:S4},
{title:"First used in battle",say:"Tanks were first used in battle on 15 September 1916, in the Battle of the Somme. The nickname had stuck, and it has been the word for these vehicles ever since.",hold:1500,draw:S5,pic:PIC5},
{title:"Take-away",say:"So a tank is called a tank because of a disguise. A secret weapon got the name of a water container, and the name outlived the secret.",hold:1500,draw:S6}
]};
})();
