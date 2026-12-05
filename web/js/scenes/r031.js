/* ===== ESTIMATE WHAT YOU DON'T KNOW: piano tuners (fermi · pianoroll theme) ===== */
(()=>{
/* 400x700 design space; drawings stay between y=160 and y=598. Aged piano-roll paper scrolling slowly
   upward, brass tracker bar as the divider, tally strip on the right. Perforations are decoration only. */
const INK='#2a211a',MUT='#6e5c46',CARD='#fbf3dc',BRASS='#b08d3c',BRASS_L='#e2c77a',BRASS_D='#6f561f',RED_='#a8322a';
const CX=150; /* centre of the main column, left of the bar */
const lift=(c,s)=>clamp((c.canvas.height/s-700)*.4,0,60);
const dur=i=>MOTIONS.r031.dur[i];
function ap(t,t0,d){const u=clamp((t-t0)/(d||.5),0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=a;fn();c.restore()}
function tx(c,str,x,y,size,col,wt){c.font=`${wt||700} ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||INK;c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)}
/* typewriter numbers */
function ty(c,str,x,y,size,col){c.font=`700 ${size}px "Courier New",Courier,monospace`;c.fillStyle=col||INK;c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)}
function box(c,x,y,w,h,col,r,line,lw){rr(c,x,y,w,h,r==null?4:r);c.fillStyle=col;c.fill();if(line){c.lineWidth=lw||1.5;c.strokeStyle=line;c.stroke()}}
/* text punched into the roll: slots flash, then the characters are left behind one by one */
function punch(c,str,x,y,size,u,col){if(u<=0)return;c.font=`700 ${size}px "Courier New",Courier,monospace`;
  const w=c.measureText(str).width,cw=w/str.length,n=Math.min(str.length,Math.floor(u*str.length+.001));
  c.textAlign='left';c.textBaseline='middle';c.fillStyle=col||INK;c.fillText(str.slice(0,n),x-w/2,y);
  if(n<str.length){c.fillStyle=INK;c.fillRect(x-w/2+n*cw+1,y-size*.45,cw-2,size*.9)}}
/* red rubber stamp on every assumed number; u = 0..1 drop-in */
function stamp(c,x,y,u,word){if(u<=0)return;const w=word==='EXAMPLE'?62:50;c.save();c.translate(x,y);c.rotate(-.1);const k=1+(1-u)*.8;c.scale(k,k);c.globalAlpha*=u;
  rr(c,-w/2,-9,w,18,3);c.fillStyle='rgba(251,243,220,.9)';c.fill();c.lineWidth=2;c.strokeStyle=RED_;c.stroke();tx(c,word||'GUESS',0,1,11,RED_,900);c.restore()}
/* decorative perforations drifting upward, then the brass tracker bar */
function roll(c,t){
  c.fillStyle='rgba(42,33,26,.72)';
  const off=(t*9)%240;
  [[3,0,22],[9,70,12],[3,130,9],[9,185,30]].forEach(([x,y0,h])=>{for(let k=0;k<4;k++){const y=150+y0+k*240-off;if(y>158&&y+h<600)c.fillRect(x,y,4,h)}});
  const g=c.createLinearGradient(293,0,301,0);g.addColorStop(0,BRASS_D);g.addColorStop(.45,BRASS_L);g.addColorStop(1,BRASS);
  box(c,293,158,8,440,g,3,BRASS_D,1);[170,586].forEach(y=>{c.beginPath();c.arc(297,y,2.4,0,7);c.fillStyle=BRASS_D;c.fill()});
}
/* tally strip: each step's result, kept for the whole reel. on[i] = 0..1 */
const TALLY=[['3,000,000','example city'],['1,500,000','homes'],['75,000','pianos'],['75','tuners']],OPS=['÷ 2','÷ 20','÷ 1,000'],TY=[212,292,372,452];
function strip(c,on,note){
  tx(c,'TALLY',350,171,12,MUT,900);
  TALLY.forEach(([n,l],i)=>{const y=TY[i],u=on[i]||0;
    box(c,305,y-26,90,52,u>0?CARD:'rgba(251,243,220,.35)',5,u>0?INK:'rgba(42,33,26,.3)');
    if(u>0){punch(c,n,350,y-8,i===3?19:15,u);tx(c,l,350,y+13,11.5,MUT)}else tx(c,'· · ·',350,y,16,MUT);
    if(i<3)ty(c,OPS[i],350,y+40,12.5,(on[i+1]||0)>0?INK:'rgba(42,33,26,.35)')});
  tx(c,'estimates',350,496,11,MUT,600);tx(c,'from guesses',350,510,11,MUT,600);
  if(note)tx(c,note,350,530,11,RED_,800);
}
function frame(c,w,s,t,on,fn,note){c.save();c.translate((w-400*s)/2,0);c.scale(s,s);c.translate(0,lift(c,s));roll(c,t);strip(c,on,note);fn();c.restore()}
/* pictures: the engine places the photo; this returns the design-space y of the bottom of its box */
const under=(c,s,P)=>(P.box[1]+P.box[3])*c.canvas.height/s-lift(c,s);
function person(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=INK;c.beginPath();c.arc(0,-13,5,0,7);c.fill();rr(c,-6,-7,12,17,5);c.fill();c.restore()}
function house(c,x,y,w,h,col){c.beginPath();c.moveTo(x-w/2,y-h*.1);c.lineTo(x,y-h/2);c.lineTo(x+w/2,y-h*.1);c.lineTo(x+w/2-3,y-h*.1);c.lineTo(x+w/2-3,y+h/2);c.lineTo(x-w/2+3,y+h/2);c.lineTo(x-w/2+3,y-h*.1);c.closePath();
  c.fillStyle=col;c.fill();c.lineWidth=1.5;c.lineJoin='round';c.strokeStyle=INK;c.stroke()}
/* tiny upright piano icon */
function piano(c,x,y){c.fillStyle=INK;c.fillRect(x-9,y-8,18,15);c.fillStyle='#fff';c.fillRect(x-8,y-1,16,4);c.fillStyle=INK;for(let i=-5;i<8;i+=4)c.fillRect(x+i,y-1,1.5,2.5)}

/* ===== 1 · the question ===== */
const SKY=[[28,46],[56,74],[88,52],[116,96],[152,64],[180,84],[212,50],[240,68]];
function S1(c,w,h,t,st,s){const d=dur(0);frame(c,w,s,t,[ap(t,d*.28,.7)],()=>{
  punch(c,'PIANO TUNERS',CX,184,27,clamp((t-.1)/1.2,0,1));
  SKY.forEach(([x,ht],i)=>{const v=ht*ap(t,.3+i*.08,.8),base=338;if(v<1)return;box(c,x,base-v,26,v,i%2?'#8a7659':'#5c4d3b',1,INK);
    c.fillStyle=CARD;for(let yy=base-v+8;yy<base-8;yy+=14){c.fillRect(x+5,yy,5,6);c.fillRect(x+16,yy,5,6)}});
  c.fillStyle=INK;c.fillRect(20,338,260,2.5);
  const a=ap(t,d*.22,.6);fade(c,a,()=>{ty(c,'3,000,000 people',CX,366,21);tx(c,'(our example city)',CX,390,13.5,MUT)});
  fade(c,ap(t,d*.45,.6),()=>{box(c,50,425,200,100,CARD,8,INK,2);ty(c,'?',CX,463,54,RED_);ty(c,'tuners',CX,504,22)});
})}

/* ===== 2 · Fermi ===== */
const P2={n:'r031-fermi',box:[.04,.256,.68,.30],kb:false};
function S2(c,w,h,t,st,s){const d=dur(1);frame(c,w,s,t,[1],()=>{
  const y=Math.max((P2.box[1]+P2.box[3])*700,under(c,s,P2));
  tx(c,'Enrico Fermi, physicist',CX,y+22,16,INK,800);
  punch(c,'Fermi estimate',CX,y+72,24,clamp((t-d*.5)/1.2,0,1));
  fade(c,ap(t,d*.72,.6),()=>{tx(c,'a quick, rough estimate',CX,y+106,13.5,MUT);tx(c,'built from small guesses',CX,y+124,13.5,MUT)});
})}

/* ===== 3 · people to pianos ===== */
const P3={n:'r031-upright',box:[.04,.668,.68,.16],kb:false};
function S3(c,w,h,t,st,s){const d=dur(2),homes=ap(t,d*.3,.7),pianos=ap(t,d*.76,.8);
frame(c,w,s,t,[1,homes,pianos],()=>{
  /* six people pair up into three houses */
  const m=ap(t,d*.08,d*.18),HX=[62,150,238];
  fade(c,ap(t,d*.08,d*.1),()=>HX.forEach(x=>house(c,x,192,56,54,CARD)));
  for(let i=0;i<6;i++){const to=HX[Math.floor(i/2)]+(i%2?10:-10);person(c,lerp(35+i*46,to,m),lerp(194,204,m),1)}
  ty(c,'2 people per home',126,236,14);stamp(c,252,236,ap(t,d*.14,.35));
  /* a block of twenty homes, exactly one with a piano */
  const g=ap(t,d*.36,.5),lit=ap(t,d*.52,.4);
  fade(c,g,()=>{for(let i=0;i<20;i++){const x=62+(i%5)*44,y=270+Math.floor(i/5)*32,on=i===7&&lit>.5;house(c,x,y,36,29,on?'#f3c64a':CARD);if(on)piano(c,x,y+4)}});
  fade(c,g,()=>ty(c,'1 home in 20 has a piano',121,400,13));stamp(c,258,400,ap(t,d*.55,.35));
  punch(c,'3,000,000 ÷ 2 = 1,500,000 homes',CX,430,13,clamp((t-d*.3)/.9,0,1));
  punch(c,'1,500,000 ÷ 20 = 75,000 pianos',CX,452,13,clamp((t-d*.76)/.9,0,1));
})}

/* ===== 4 · work to be done ===== */
const P4={n:'r031-tuner',box:[.04,.668,.68,.165],kb:false};
function S4(c,w,h,t,st,s){const d=dur(3);frame(c,w,s,t,[1,1,1],()=>{
  const need=ap(t,d*.08,.6),a=ap(t,d*.38,.5),b=ap(t,d*.55,.5),e=ap(t,d*.74,.5);
  fade(c,need,()=>{box(c,22,161,256,48,CARD,6,INK);ty(c,'75,000 tunings needed',CX,176,15);tx(c,'per year',CX,196,12,MUT);
    tx(c,'each piano once a year',112,224,12.5)});
  stamp(c,222,224,ap(t,d*.14,.35));
  /* one tuner's week: 5 days of 4 tunings */
  fade(c,a,()=>{['Mon','Tue','Wed','Thu','Fri'].forEach((n,i)=>{const x=74+i*38,col=ap(t,d*.55+i*.09,.2);tx(c,n,x,243,11,MUT);
    for(let j=0;j<4;j++){const on=i===0?t>=d*.38+j*.1:col>.5;box(c,x-17,252+j*14,34,11,on?INK:CARD,2,INK,1)}})});
  fade(c,a,()=>ty(c,'4 a day',51,320,13));stamp(c,112,320,a);
  fade(c,b,()=>ty(c,'× 5 days',196,320,13));stamp(c,262,320,b);
  /* fifty working weeks */
  fade(c,e,()=>{for(let i=0;i<50;i++)if(t>=d*.74+i*.012)box(c,26+(i%25)*10,334+Math.floor(i/25)*12,8,9,INK,1);ty(c,'× 50 weeks a year',118,368,13)});
  stamp(c,238,368,e);
  const f=clamp((t-d*.84)/.7,0,1);
  punch(c,'4 × 5 × 50 = 1,000',CX,398,18,f);fade(c,f,()=>tx(c,'tunings per tuner per year',CX,420,12.5,MUT));
  const y=(P4.box[1])*700;
  tx(c,'Tuning adjusts the tension',CX,y-26,12.5,INK,800);tx(c,'of the strings',CX,y-10,12.5,INK,800);
})}

/* ===== 5 · the answer ===== */
function S5(c,w,h,t,st,s){const d=dur(4),res=ap(t,d*.7,.7);frame(c,w,s,t,[1,1,1,res],()=>{
  const m=ap(t,d*.04,1),n=ap(t,d*.34,.9);
  /* 75,000 slides out of the tally; 1,000 slides in from the left */
  const x=lerp(350,CX,m),y=lerp(TY[2],205,m);
  box(c,x-lerp(45,95,m),y-26,lerp(90,190,m),52,CARD,6,INK,2);ty(c,'75,000',x,y-6,lerp(15,24,m));tx(c,'tunings needed',x,y+15,11.5,MUT);
  fade(c,n,()=>{ty(c,'÷',CX,256,28);const nx=lerp(100,CX,n);box(c,nx-95,281,190,52,CARD,6,INK,2);ty(c,'1,000',nx,301,24);tx(c,'tunings per tuner',nx,322,11.5,MUT)});
  fade(c,res,()=>{c.fillStyle=INK;c.fillRect(55,347,190,3);ty(c,'= 75',CX,386,52,RED_);ty(c,'tuners',CX,428,24)});
  fade(c,ap(t,d*.8,.6),()=>{tx(c,'An estimate from our guesses,',CX,478,13,MUT);tx(c,'not a count. Homes only.',CX,496,13,MUT)});
})}

/* ===== 6 · how much to trust it ===== */
const NOTCH=[[62,'1 in 10','150'],[150,'1 in 20','75'],[238,'1 in 40','about 38']];
function S6(c,w,h,t,st,s){const d=dur(5);frame(c,w,s,t,[1,1,1,1],()=>{
  /* starts at 1 in 20, moves to 1 in 10, then to 1 in 40 */
  const a=ap(t,d*.18,.8),b=ap(t,d*.4,1.1),kx=lerp(lerp(150,62,a),238,b);
  const at=Math.abs(kx-62)<2?0:Math.abs(kx-150)<2?1:Math.abs(kx-238)<2?2:-1;
  tx(c,'share of homes with a piano',122,174,12.5,INK,800);stamp(c,260,174,1);
  box(c,62,220,176,7,BRASS,3,BRASS_D,1);
  NOTCH.forEach(([x,l],i)=>{c.fillStyle=INK;c.fillRect(x-1.5,213,3,21);ty(c,l,x,250,13,at===i?RED_:INK)});
  box(c,kx-9,207,18,33,BRASS_L,4,INK,2);
  box(c,50,272,200,88,CARD,8,INK,2);
  if(at>=0){ty(c,NOTCH[at][2],CX,307,at===2?30:42,RED_);ty(c,'tuners',CX,342,17)}else ty(c,'…',CX,314,30,MUT);
  /* results stay listed once the slider has visited them */
  const seen=[a>=1,true,b>=1];
  NOTCH.forEach(([x,l,r],i)=>{const y=392+i*28;if(!seen[i])return;box(c,45,y-12,210,24,i===1?'#f1e2b8':CARD,4,INK,1);ty(c,`${l} → ${r}`,CX,y+1,14)});
  tx(c,'Other guesses stay fixed:',CX,488,12.5,INK,800);
  tx(c,'3,000,000 (example), 2 per home,',CX,508,12,MUT);
  tx(c,'1 tuning a year, 1,000 per tuner',CX,524,12,MUT);
},'at 1 in 20')}

/* ===== 7 · the takeaway ===== */
const CHAIN=['people','homes','pianos','tunings','tuners'],LINKS=['2 per home','pianos per home','1 a year each','1,000 per tuner'];
function S7(c,w,h,t,st,s){const d=dur(6);frame(c,w,s,t,[1,1,1,1],()=>{
  CHAIN.forEach((n,i)=>{const y=182+i*76,u=clamp((t-.15-i*d*.09)/.45,0,1);if(u<=0)return;
    box(c,45,y-17,130,34,CARD,5,INK,2);punch(c,n,110,y+1,17,u);
    if(i<4)fade(c,u,()=>{arrow(c,30,y+19,30,y+57,INK,2.5);tx(c,LINKS[i],110,y+38,12.5,i===1?INK:MUT,i===1?900:700);if(i!==1)stamp(c,222,y+38,u)})});
  /* magnifying glass settles on the piano share */
  const m=ap(t,d*.55,1.1);
  fade(c,Math.min(1,m*3),()=>{const x=lerp(220,110,m),y=lerp(480,296,m);
    c.lineCap='round';c.beginPath();c.moveTo(x+58,y+13);c.lineTo(x+84,y+34);c.strokeStyle=BRASS_D;c.lineWidth=9;c.stroke();
    c.beginPath();c.ellipse(x,y,66,19,0,0,7);c.fillStyle='rgba(255,255,255,.16)';c.fill();c.strokeStyle=BRASS;c.lineWidth=5;c.stroke()});
  fade(c,ap(t,d*.7,.5),()=>{tx(c,'check this one',242,268,13,RED_,900);tx(c,'our 1 in 20',242,314,12,MUT);tx(c,'is very rough',242,330,12,MUT)});
  stamp(c,238,290,ap(t,d*.76,.35));
})}

MOTIONS.r031={topic:'fermi',quiz:'fermi-1',voice:'bm_george',theme:'pianoroll',audio:'r031',dur:[6.48, 6.41, 6.91, 7.42, 6.7, 7.18, 4.97],scenes:[
{title:"The question",say:"How many piano tuners work in a city of three million people? You can estimate it without looking it up.",hold:1200,draw:S1},
{title:"Fermi",say:"This puzzle is famously linked to the physicist Enrico Fermi, who was known for quick, rough estimates.",hold:1200,draw:S2,pic:P2},
{title:"People to pianos",say:"Guess two people per home, and one home in twenty with a piano. That gives seventy-five thousand pianos.",hold:1400,draw:S3,pic:P3},
{title:"Work to be done",say:"Say each piano is tuned once a year, and one tuner handles four a day, five days a week, fifty weeks a year.",hold:1400,draw:S4,pic:P4},
{title:"The answer",say:"Seventy-five thousand tunings, divided by a thousand per tuner, gives about seventy-five tuners.",hold:1400,draw:S5},
{title:"How much to trust it",say:"Change one guess to one home in ten, or one in forty, and you get about a hundred and fifty, or about forty.",hold:1600,draw:S6},
{title:"The takeaway",say:"Break a big unknown into small guesses, and you can see which one to check first.",hold:1400,draw:S7}
]};
})();
