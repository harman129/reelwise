/* ===== CAESAR CIPHER (codes · mosaic theme) ===== */
(()=>{
/* 400x700 design space; drawings stay between y=160 and y=598. Roman floor mosaic: square tiles, pale grout,
   letters built from dark tiles, changes happen by tiles flipping. No glow or gradients. */
const GROUT='#d9ccae',STONE='#f3ecda',DARK='#2f2a26',TERRA='#b4573a',OCHRE='#c8912f',SLATE='#4f6577',GOLD='#e3b23c';
const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const shift=(str,k)=>str.replace(/[A-Z]/g,ch=>A[(A.indexOf(ch)+k+26)%26]);
/* short screens (under 760 design px tall) get an extra drop so the title does not cover the drawings */
const lift=(c,s)=>{const H=c.canvas.height/s;return clamp((H-700)*.4,0,60)+(H<760?18:0)};
const dur=i=>MOTIONS.r032.dur[i];
function ap(t,t0,d){const u=clamp((t-t0)/(d||.5),0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=a;fn();c.restore()}
function tx(c,str,x,y,size,col,wt){c.font=`${wt||700} ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||DARK;c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)}
function box(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
/* text set on a pale stone slab so it reads over the floor */
function slab(c,str,x,y,size,col,wt){c.font=`${wt||700} ${size}px Inter,system-ui,sans-serif`;const w=c.measureText(str).width+16,h=size+10;
  box(c,x-w/2,y-h/2,w,h,STONE);c.lineWidth=1.5;c.strokeStyle=DARK;c.strokeRect(x-w/2,y-h/2,w,h);tx(c,str,x,y+1,size,col,wt)}
/* 5x7 tile letters */
const F={A:'01110 10001 10001 11111 10001 10001 10001',B:'11110 10001 10001 11110 10001 10001 11110',C:'01110 10001 10000 10000 10000 10001 01110',D:'11110 10001 10001 10001 10001 10001 11110',
E:'11111 10000 10000 11110 10000 10000 11111',F:'11111 10000 10000 11110 10000 10000 10000',G:'01110 10001 10000 10111 10001 10001 01110',H:'10001 10001 10001 11111 10001 10001 10001',
I:'11111 00100 00100 00100 00100 00100 11111',J:'00111 00010 00010 00010 00010 10010 01100',K:'10001 10010 10100 11000 10100 10010 10001',L:'10000 10000 10000 10000 10000 10000 11111',
M:'10001 11011 10101 10101 10001 10001 10001',N:'10001 11001 10101 10011 10001 10001 10001',O:'01110 10001 10001 10001 10001 10001 01110',P:'11110 10001 10001 11110 10000 10000 10000',
Q:'01110 10001 10001 10001 10101 10010 01101',R:'11110 10001 10001 11110 10100 10010 10001',S:'01111 10000 10000 01110 00001 00001 11110',T:'11111 00100 00100 00100 00100 00100 00100',
U:'10001 10001 10001 10001 10001 10001 01110',V:'10001 10001 10001 10001 10001 01010 00100',W:'10001 10001 10001 10101 10101 10101 01010',X:'10001 10001 01010 00100 01010 10001 10001',
Y:'10001 10001 01010 00100 00100 00100 00100',Z:'11111 00001 00010 00100 01000 10000 11111'};
/* one letter tile centred on x,y. cell = size of one small square. sx = horizontal squash while flipping */
function tile(c,ch,x,y,cell,bg,sx){const w=cell*7,h=cell*9;c.save();c.translate(x,y);c.scale(sx==null?1:Math.max(.04,sx),1);
  box(c,-w/2,-h/2,w,h,GROUT);const g=Math.max(.35,cell*.1),rows=F[ch].split(' ');
  for(let r=0;r<9;r++)for(let k=0;k<7;k++){const on=r>0&&r<8&&k>0&&k<6&&rows[r-1][k-1]==='1';
    box(c,-w/2+k*cell+g/2,-h/2+r*cell+g/2,cell-g,cell-g,on?DARK:(bg||((r*3+k*5)%7===0?'#e9dfc6':STONE)))}
  c.restore()}
/* a tile turning over from one letter to another, u = 0..1 */
function flip(c,a,b,u,x,y,cell,bgA,bgB){tile(c,u<.5?a:b,x,y,cell,u<.5?bgA:bgB,Math.abs(Math.cos(u*Math.PI)))}
const wx=(i,pitch)=>200+(i-2)*pitch; /* x of letter i in a five-letter word */
function word(c,str,y,cell,pitch,bg){[...str].forEach((ch,i)=>tile(c,ch,wx(i,pitch),y,cell,bg))}
/* border of small squares drawn clockwise, u = 0..1 */
function border(c,x,y,w,h,u){const q=10,pts=[];for(let i=0;i<w/q;i++)pts.push([x+i*q,y]);for(let i=0;i<h/q;i++)pts.push([x+w,y+i*q]);for(let i=0;i<w/q;i++)pts.push([x+w-i*q,y+h]);for(let i=0;i<h/q;i++)pts.push([x,y+h-i*q]);
  const n=Math.floor(pts.length*u);for(let i=0;i<n;i++)box(c,pts[i][0]-4,pts[i][1]-4,8.5,8.5,[TERRA,OCHRE,SLATE,OCHRE][i%4])}
function frame(c,w,s,fn){c.save();c.translate((w-400*s)/2,0);c.scale(s,s);c.translate(0,lift(c,s));fn();c.restore()}

/* ===== 1 · a scrambled word ===== */
function S1(c,w,h,t,st,s){const d=dur(0);frame(c,w,s,()=>{
  border(c,30,260,340,160,ap(t,d*.35,d*.4));
  [...'KHOOR'].forEach((ch,i)=>{const u=clamp((t-.2-i*.28)/.55,0,1);if(u<=0)return;fade(c,Math.min(1,u*3),()=>tile(c,ch,wx(i,60),lerp(200,340,u*u),7.6))});
  fade(c,ap(t,d*.72,.6),()=>slab(c,'What does it say?',200,466,17,DARK,800));
})}

/* ===== 2 · Caesar's habit ===== */
const P2={n:'r032-caesar',box:[.04,.256,.60,.46],kb:false};
function S2(c,w,h,t,st,s){const d=dur(1);frame(c,w,s,()=>{
  const yb=(P2.box[1]+P2.box[3])*c.canvas.height/s-lift(c,s);
  /* a marker slides three places down the column A → D */
  const X=332,Y=i=>222+i*70,m=clamp((t-d*.5)/(d*.36),0,1)*3,n=Math.floor(m),mm=n+ap(m-n,0,1);
  ['A','B','C','D'].forEach((ch,i)=>tile(c,ch,X,Y(i),5.6,i===3&&mm>=2.99?GOLD:null));
  c.lineWidth=4;c.strokeStyle=TERRA;c.strokeRect(X-24,Y(mm)-30,48,60);
  for(let k=1;k<=3;k++)if(mm>=k-.01)slab(c,String(k),X-42,Y(k)-35,13,TERRA,900);
  fade(c,ap(t,d*.86,.4),()=>slab(c,'A → D',X,Y(3)+52,17,DARK,900));
  slab(c,'Julius Caesar',128,Math.max(yb+18,532),15,DARK,800);
  fade(c,ap(t,d*.12,.6),()=>slab(c,'Suetonius, Life of Julius Caesar',200,Math.max(yb+48,564),14,DARK,700));
})}

/* ===== 3 · shift by three ===== */
const px=i=>12.5+i*15,CL=2;
function row(c,y,off,hi){c.save();c.beginPath();c.rect(5,y-12,390,24);c.clip();
  for(let i=-1;i<30;i++){const slot=i-off;if(slot<-1||slot>26)continue;const L=((i%26)+26)%26;tile(c,A[L],px(slot),y,CL,hi&&hi(L,slot))}c.restore()}
function S3(c,w,h,t,st,s){const d=dur(2);frame(c,w,s,()=>{
  const off=3*ap(t,d*.05,d*.22),done=off>=2.999;
  const steps=[[0,d*.32,TERRA],[1,d*.48,SLATE],[23,d*.66,OCHRE]],tint={[TERRA]:'#eba58c',[SLATE]:'#a9c1d4',[OCHRE]:'#efc669'};
  const col=slot=>{if(!done)return null;const q=steps.find(p=>p[0]===slot&&t>=p[1]);return q?tint[q[2]]:null};
  slab(c,'message',50,214,13,DARK,800);row(c,244,0,(L,slot)=>col(slot));
  row(c,284,off,(L,slot)=>col(Math.round(slot)));
  slab(c,'code',38,314,13,DARK,800);
  /* the letters pushed off the left end come back in on the right */
  fade(c,done?1:ap(t,d*.08,.4),()=>slab(c,'A B C wrap to the end →',282,314,12,DARK,700));
  steps.forEach(([slot,t0,k])=>{if(!done||t<t0)return;c.lineWidth=2.5;c.strokeStyle=k;c.strokeRect(px(slot)-8.5,231,17,66)});
  steps.forEach(([slot,t0,k],i)=>{fade(c,ap(t,t0,.4),()=>{const y=356+i*61;box(c,105,y-30,190,60,STONE);c.lineWidth=3;c.strokeStyle=k;c.strokeRect(105,y-30,190,60);
    tile(c,A[slot],140,y,5.4);arrow(c,175,y,222,y,DARK,3.5);tile(c,A[(slot+3)%26],260,y,5.4,tint[k])})});
  slab(c,'Modern English alphabet;',200,532,12.5,DARK,700);slab(c,'Caesar wrote with the Latin one',200,555,12.5,DARK,700);
})}

/* ===== 4 · unlocking it ===== */
function S4(c,w,h,t,st,s){const d=dur(3);frame(c,w,s,()=>{
  slab(c,'step each letter 3 back',200,200,16,DARK,800);
  const T=i=>d*.2+i*d*.13,code='KHOOR',plain=shift(code,-3);
  [...code].forEach((ch,i)=>{const u=clamp((t-T(i))/.55,0,1);flip(c,ch,plain[i],u,wx(i,68),340,8.4,null,'#efc669')});
  /* the −3 marker hops from tile to tile */
  let k=0;for(let i=1;i<5;i++)if(t>=T(i)-.3)k=i;
  const u=k?ap(t,T(k)-.3,.3):1,mx=lerp(wx(Math.max(0,k-1),68),wx(k,68),u),my=272-Math.sin(u*Math.PI)*26;
  slab(c,'−3',mx,my,18,TERRA,900);
  [...code].forEach((ch,i)=>{if(t>=T(i)+.55)slab(c,`${ch}→${plain[i]}`,wx(i,68),406,13,DARK,800)});
  fade(c,ap(t,T(4)+.6,.5),()=>{border(c,60,450,280,60,1);tx(c,'KHOOR = HELLO',200,481,22,DARK,900)});
})}

/* ===== 5 · only 25 keys ===== */
function S5(c,w,h,t,st,s){const d=dur(4);frame(c,w,s,()=>{
  const T=[d*.28,d*.5,d*.72],k=T.filter(v=>t>=v).length,gold=k===3&&t>=T[2]+.5;
  slab(c,k?`back ${k}`:'try every shift',200,206,24,DARK,900);
  const prev=shift('KHOOR',-Math.max(0,k-1)),cur=shift('KHOOR',-k),u=k?clamp((t-T[k-1])/.45,0,1):1;
  [...cur].forEach((ch,i)=>flip(c,prev[i],ch,u,wx(i,66),290,8,null,gold?GOLD:null));
  if(gold)[...cur].forEach((ch,i)=>tile(c,ch,wx(i,66),290,8,GOLD));
  ['JGNNQ','IFMMP','HELLO'].forEach((str,i)=>{if(k>i)slab(c,`back ${i+1} = ${str}`,200,362+i*30,15,i===2?TERRA:DARK,800)});
  /* the 25 useful shifts */
  slab(c,'25 useful shifts',200,468,14,DARK,800);
  for(let i=0;i<25;i++){const x=44+(i%13)*26,y=494+Math.floor(i/13)*28;box(c,x-11,y-11,22,22,i<k?(i===2?GOLD:TERRA):STONE);c.lineWidth=1;c.strokeStyle=DARK;c.strokeRect(x-11,y-11,22,22);tx(c,String(i+1),x,y+1,11,i<k&&i!==2?STONE:DARK,800)}
})}

/* ===== 6 · counting letters ===== */
const PLAIN=['MEET ME NEAR THE GREEN GATE.','WE LEAVE BEFORE SEVEN.'];
const CODED=PLAIN.map(l=>shift(l,3)),LET=CODED.join('').replace(/[^A-Z]/g,'');
const TOTAL=[...A].map(ch=>LET.split(ch).length-1),MAX=Math.max(...TOTAL),TOP_=A[TOTAL.indexOf(MAX)];
function S6(c,w,h,t,st,s){const d=dur(5);frame(c,w,s,()=>{
  const n=Math.floor(clamp((t-d*.06)/(d*.55),0,1)*LET.length);
  box(c,20,164,360,66,STONE);c.lineWidth=2;c.strokeStyle=DARK;c.strokeRect(20,164,360,66);
  /* coded text; letters light up as they are counted */
  let seen=0;c.font='700 16px "Courier New",Courier,monospace';c.textAlign='center';c.textBaseline='middle';
  CODED.forEach((line,r)=>{const x0=200-(line.length-1)*5.9;[...line].forEach((ch,i)=>{const x=x0+i*11.8,y=183+r*27;
    if(/[A-Z]/.test(ch)){if(seen<n)box(c,x-5.6,y-10,11.2,20,ch===TOP_?'#efc669':GROUT);seen++}c.fillStyle=DARK;c.fillText(ch,x,y+1)})});
  const cnt=[...A].map(ch=>LET.slice(0,n).split(ch).length-1),done=n===LET.length;
  box(c,12,282,376,226,STONE);slab(c,'Illustration',60,282,12,DARK,800);
  [...A].forEach((ch,i)=>{const x=18+i*14;for(let j=0;j<cnt[i];j++)box(c,x,478-(j+1)*11,12,10,ch===TOP_&&done?TERRA:SLATE);
    tx(c,ch,x+6,492,11,ch===TOP_&&done?TERRA:DARK,ch===TOP_&&done?900:700)});
  box(c,16,479,368,2,DARK);
  fade(c,ap(t,d*.68,.5),()=>{const x=18+A.indexOf(TOP_)*14+6,top=478-MAX*11;
    arrow(c,x+56,top+12,x+11,top+12,TERRA,3.5);slab(c,`${TOP_} may stand for E`,x+132,top+12,14,DARK,800);
    slab(c,`→ shift ${A.indexOf(TOP_)-A.indexOf('E')}`,x+132,top+40,14,TERRA,900)});
  fade(c,ap(t,d*.82,.5),()=>slab(c,'a clue, not a proof',200,544,14,DARK,700));
})}

/* ===== 7 · still around: ROT13 ===== */
const CX=200,CY=368,R=148;
const ang=i=>-Math.PI/2+i*Math.PI*2/26;
function S7(c,w,h,t,st,s){const d=dur(6);frame(c,w,s,()=>{
  const a=ap(t,d*.16,d*.22),b=ap(t,d*.62,d*.22),turn=13*(a+b);
  slab(c,'ROT13: turn 13 of 26 places',200,178,15,DARK,800);
  c.beginPath();c.arc(CX,CY,R,0,7);c.lineWidth=32;c.strokeStyle=SLATE;c.stroke();
  /* fixed pointers where H, E, L, O start; after half a turn the letters under them are the code letters */
  [...'HELO'].forEach(ch=>{const q=ang(A.indexOf(ch)),co=Math.cos(q),si=Math.sin(q);
    arrow(c,CX+co*(R+36),CY+si*(R+36),CX+co*(R+17),CY+si*(R+17),TERRA,3.5)});
  for(let i=0;i<26;i++){const q=ang(i-turn),hit=[...'HELO'].some(ch=>Math.abs((((A.indexOf(ch)-(i-turn))%26)+26)%26)<.05);
    tile(c,A[i],CX+Math.cos(q)*R,CY+Math.sin(q)*R,3.4,hit?'#efc669':null)}
  const f=clamp((t-d*.38)/.45,0,1),g=clamp((t-d*.84)/.45,0,1);
  [...'HELLO'].forEach((ch,i)=>{const x=CX+(i-2)*38,r=shift(ch,13);
    if(g>0)flip(c,r,ch,g,x,CY,4.6);else flip(c,ch,r,f,x,CY,4.6,null,'#efc669')});
  if(f>=1)slab(c,'HELLO → URYYB',CX,CY-48,14,DARK,800);
  if(g>=1)slab(c,'URYYB → HELLO',CX,CY+48,14,TERRA,900);
  slab(c,'Our own drawing, not a Roman device',200,562,12,DARK,700);
})}

MOTIONS.r032={topic:'codes',quiz:'codes-2',voice:'am_michael',theme:'mosaic',audio:'r032',dur:[6.29, 9.27, 6.0, 4.71, 7.44, 9.7, 8.93],scenes:[
{title:"A scrambled word",say:"KHOOR looks like nonsense, but it's an ordinary English word hiding behind a very old trick.",hold:1200,draw:S1},
{title:"Caesar's habit",say:"The Roman historian Suetonius wrote that Julius Caesar hid private messages by swapping each letter for the one three places further along.",hold:1400,draw:S2,pic:P2},
{title:"Shift by three",say:"So, A, becomes D, B becomes E, and at the end of our alphabet, X wraps around to A.",hold:1600,draw:S3},
{title:"Unlocking it",say:"To read it, step each letter three places back, and KHOOR turns into HELLO.",hold:1600,draw:S4},
{title:"Only 25 keys",say:"The weakness is that there are only twenty-five useful shifts, so anyone who knows the method can simply try them all.",hold:1400,draw:S5},
{title:"Counting letters",say:"In longer messages, letter counts give it away too: E is usually the most common letter in English, so the most common code letter is a good clue.",hold:1600,draw:S6},
{title:"Still around: ROT13",say:"A shift of thirteen, called rot thirteen, has been used online to hide spoilers, and doing it twice brings the original text back.",hold:1600,draw:S7}
]};
})();
