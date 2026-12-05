/* ===== WHO GETS A SAY?: democracy (pol · collage theme) ===== */
(()=>{
/* 400x700 design space; drawings stay between y=158 and y=600. Cut paper: torn edges, small hard shadow.
   All people are the same paper figure. No party colours; grey only means "had no vote". */
const BLUE_='#1f3a73',TOM='#d94a35',MUS='#dba522',CHAR='#2b2b30',PAPER='#fffdf6',GREY='#a9a6a0',MUT='#55525a';
const lift=(c,s)=>clamp((c.canvas.height/s-700)*.4,0,60);
function frame(c,w,s,fn){c.save();c.translate((w-400*s)/2,0);c.scale(s,s);c.translate(0,lift(c,s));fn();c.restore()}
const dur=i=>MOTIONS.r029.dur[i];
function ap(t,t0,d){const u=clamp((t-t0)/d,0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=a;fn();c.restore()}
function tx(c,str,x,y,size,col,wt){c.font=`${wt||800} ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||CHAR;c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)}
/* same jitter every frame, so torn edges do not shimmer */
const jit=(i,k)=>{const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return (v-Math.floor(v))*2-1};
function poly(c,p,col){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=col;c.fill()}
function cut(c,p,col){poly(c,p.map(q=>[q[0]+3,q[1]+3]),'rgba(43,43,48,.35)');poly(c,p,col)}
function torn(c,x,y,wd,ht,col,seed){const p=[],x0=x-wd/2,y0=y-ht/2,n=Math.max(3,Math.round(wd/14));
  for(let i=0;i<=n;i++)p.push([x0+wd*i/n,y0+jit(i,seed)*1.8]);
  for(let i=n;i>=0;i--)p.push([x0+wd*i/n,y0+ht+jit(i,seed+9)*1.8]);cut(c,p,col)}
function strip(c,str,x,y,size,col,fg,seed,wd){c.font=`900 ${size}px Inter,system-ui,sans-serif`;const W=wd||c.measureText(str).width+size*1.1;torn(c,x,y,W,size*1.75,col,seed||1);tx(c,str,x,y+1,size,fg||PAPER,900)}
/* paper person, feet at (x,y); up = raised hand 0..1 */
function person(c,x,y,k,col,up){c.save();c.translate(x,y);c.scale(k,k);
  if(up>0){c.save();c.translate(8,-25);c.rotate(lerp(2.7,.25,up));cut(c,[[-2.5,0],[2.5,0],[2.5,-20],[-2.5,-20]],col);c.restore()}
  cut(c,[[-7,-29],[7,-29],[12,-14],[11,0],[-11,0],[-12,-14]],col);
  const head=[];for(let i=0;i<10;i++){const a=i*Math.PI/5,r=7.5+jit(i,3)*.5;head.push([Math.cos(a)*r,-38+Math.sin(a)*r])}cut(c,head,col);c.restore()}
const mix=(a,b,f)=>{const h=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),p=h(a),q=h(b);return `rgb(${p.map((v,i)=>Math.round(lerp(v,q[i],f))).join(',')})`};
function ring(c,x,y,r,seed){const pts=(rad)=>{const p=[];for(let i=0;i<48;i++){const a=i*Math.PI/24;p.push([x+Math.cos(a)*(rad+jit(i,seed)*2),y+Math.sin(a)*(rad+jit(i,seed)*2)])}return p};
  cut(c,pts(r+7),TOM);poly(c,pts(r),PAPER)}
/* pictures: the engine places the photo; this returns the design-space y of the bottom of its box */
const under=(c,s,P)=>(P.box[1]+P.box[3])*c.canvas.height/s-lift(c,s);
const shift=(c,s,P)=>c.translate(0,Math.max(0,under(c,s,P)-(P.box[1]+P.box[3])*700));

/* ===== 1 · the word ===== */
function S1(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(0),a=ap(t,d*.3,.7),b=ap(t,d*.52,.7),m=ap(t,d*.72,.6),f=ap(t,d*.82,.5);
  const y1=lerp(235,290,m),y2=lerp(345,310,m);
  strip(c,'DEMOS',lerp(-130,200,a),y1,34,BLUE_,PAPER,2,200);
  strip(c,'KRATOS',lerp(530,200,b),y2,34,TOM,PAPER,5,200);
  fade(c,a*(1-m),()=>tx(c,'= the people',200,y1+46,18));
  fade(c,b*(1-m),()=>tx(c,'= power',200,y2+46,18));
  if(f>0){c.save();c.translate(200,300);c.scale(1,f);strip(c,'DEMOCRACY',0,0,38,MUS,CHAR,8,320);c.restore()}
  fade(c,f,()=>{tx(c,'demos = the people',200,368,16,BLUE_);tx(c,'kratos = power',200,392,16,TOM)});
  for(let i=0;i<11;i++){const g=ap(t,d*.45+i*.18,.8),x=45+i*31,from=i<5?-40:440;
    if(g>0)person(c,lerp(from,x,g),i%2?500:530,1.1,BLUE_)}
})}

/* ===== 2 · Athens votes directly ===== */
const P2={n:'r029-pnyx',box:[.04,.235,.92,.31],kb:false};
function S2(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(1),y=(P2.box[1]+P2.box[3])*700;
  shift(c,s,P2);
  tx(c,'The Pnyx, meeting place of the assembly',200,y+14,13);tx(c,'(as it looks today)',200,y+31,12,MUT,600);
  for(let r=0;r<2;r++)for(let i=0;i<7-r;i++){const k=r*7+i;person(c,50+i*50+r*25,r?545:490,1.05,BLUE_,ap(t,d*.35+k*.22,.4))}
  fade(c,ap(t,d*.55,.6),()=>strip(c,'VOTING ON LAWS AND WAR',200,578,15,MUS,CHAR,4));
})}

/* ===== 3 · who was left out ===== */
const OUT=[['WOMEN',72,462,.3],['ENSLAVED PEOPLE',200,530,.5],['RESIDENT FOREIGNERS',320,462,.68]];
const start=(g,i)=>[200+(i-1)*36+(g-1)*7,[322,356,388][g]+(i===1?4:0)];
function S3(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(2);
  ring(c,200,300,98,4);strip(c,'VOTE',200,188,22,TOM,PAPER,6);
  /* inside the circle: only some adult men */
  for(let i=0;i<3;i++)person(c,164+i*36,288,.8,BLUE_);
  OUT.forEach((o,g)=>{const m=ap(t,d*o[3],1);for(let i=0;i<3;i++){const p=start(g,i),q=[o[1]+(i-1)*27,o[2]];
    person(c,lerp(p[0],q[0],m),lerp(p[1],q[1],m),.8,mix(BLUE_,GREY,m))}
    fade(c,m,()=>strip(c,o[0],o[1],o[2]+18,10,PAPER,CHAR,g+11))});
  fade(c,ap(t,d*.15,.6),()=>strip(c,'ONLY SOME ADULT MEN',200,232,11,MUS,CHAR,13));
  fade(c,ap(t,d*.82,.5),()=>tx(c,'no vote',200,578,16,MUT));
  tx(c,'groups not to scale',335,188,11,MUT,600);
})}

/* ===== 4 · chosen by lottery ===== */
const P4={n:'r029-kleroterion',box:[.04,.23,.92,.33],kb:false};
function S4(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(3),y=(P4.box[1]+P4.box[3])*700;
  shift(c,s,P4);
  tx(c,'Kleroterion: a stone device used in',200,y+13,13);tx(c,'Athenian lotteries (surviving fragment)',200,y+30,13);
  /* blank name slips shuffle on a table, then one lifts out */
  const shuf=1-ap(t,d*.5,.5),pick=ap(t,d*.6,.8);
  for(let i=0;i<7;i++){const chosen=i===3,k=Math.sin(t*7+i*2.1)*18*shuf,up=chosen?pick:0;
    c.save();c.translate(lerp(116+i*14+k,200,up),lerp(505+jit(i,2)*8,470,up));c.rotate(lerp(jit(i,7)*.5+Math.sin(t*6+i)*.2*shuf,0,up));
    torn(c,0,0,66,26,chosen&&up>0?MUS:PAPER,i+3);c.fillStyle=CHAR;c.fillRect(-20,-1,40,2.5);c.restore()}
  tx(c,'choosing by lot (symbolic)',200,540,13,MUT);
  fade(c,ap(t,d*.7,.6),()=>strip(c,'INCLUDING A COUNCIL OF 500',200,575,14,BLUE_,PAPER,9));
})}

/* ===== 5 · representatives ===== */
const P5={n:'r029-ballot',box:[.52,.625,.45,.2],kb:false};
const SEATS=[0,1,2,3,4,5,6].map(i=>{const a=Math.PI+(i+.5)*Math.PI/7;return[200+Math.cos(a)*135,322+Math.sin(a)*112]});
const FROM=[[120,405],[200,405],[280,405]],TO=[1,3,5];
function S5(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(4),rise=ap(t,d*.45,1.2),link=ap(t,d*.7,.8);
  SEATS.forEach((p,i)=>torn(c,p[0],p[1]+4,34,12,MUS,i+20));
  fade(c,link,()=>{c.save();c.setLineDash([6,5]);c.strokeStyle=TOM;c.lineWidth=2.5;TO.forEach((k,j)=>{c.beginPath();c.moveTo(FROM[j][0],372);c.lineTo(SEATS[k][0],SEATS[k][1]+14);c.stroke()});c.restore()});
  /* the crowd of voters, and three who step up */
  for(let i=0;i<9;i++)if(i!==2&&i!==4&&i!==6)person(c,40+i*40,405,.85,BLUE_);
  TO.forEach((k,j)=>person(c,lerp(FROM[j][0],SEATS[k][0],rise),lerp(405,SEATS[k][1],rise),.85,BLUE_));
  strip(c,'LAWMAKERS',200,292,17,CHAR,PAPER,3);
  tx(c,'voters',200,424,13,MUT);
  /* ballots fall (speeding up) through the slot */
  c.save();c.beginPath();c.rect(0,440,400,62);c.clip();
  for(let i=0;i<3;i++){const q=(t*.8+i/3)%1;torn(c,105,lerp(462,515,q*q),30,18,PAPER,i+30)}c.restore();
  torn(c,105,536,110,70,BLUE_,15);c.fillStyle=CHAR;c.fillRect(82,501,46,5);tx(c,'BALLOTS',105,540,14,PAPER,900);
  tx(c,'wooden ballot box,',292,under(c,s,P5)+12,12);tx(c,'US, about 1870',292,under(c,s,P5)+28,12);
})}

/* ===== 6 · the vote widens ===== */
const P6={n:'r029-petition',box:[.04,.23,.92,.27],kb:false};
function S6(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(5),drop=ap(t,d*.28,.7),y=P6.box[1]*700+P6.box[3]*700;
  shift(c,s,P6);
  tx(c,'1893 Women’s Suffrage Petition rolls',200,y+13,13);tx(c,'(a petition, not a photo of voting)',200,y+30,12,MUT,600);
  ring(c,258,492,82,4);strip(c,'VOTE',258,410,17,TOM,PAPER,6);
  for(let i=0;i<3;i++)person(c,226+i*32,484,.85,BLUE_);
  for(let i=0;i<3;i++){const m=ap(t,d*.55+i*.45,1),q=[226+i*32,544];
    person(c,lerp(40+i*34,q[0],m),lerp(544,q[1],m),.85,mix(GREY,BLUE_,m))}
  strip(c,'WOMEN',lerp(74,258,ap(t,d*.55,1.4)),566,11,PAPER,CHAR,12);
  if(drop>0){const ty=lerp(400,440,drop);fade(c,drop,()=>{strip(c,'1893',88,ty,34,MUS,CHAR,17);strip(c,'NEW ZEALAND',88,ty+48,15,BLUE_,PAPER,18)})}
})}

/* ===== 7 · losing and leaving ===== */
function bubbleP(c,x,y){cut(c,[[x-17,y-12],[x+17,y-12],[x+18,y+9],[x+2,y+10],[x-5,y+19],[x-6,y+10],[x-17,y+9]],PAPER)}
function S7(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(6),off=ap(t,d*.18,1.2),on=ap(t,d*.34,1.2),talk=ap(t,d*.55,.6);
  strip(c,'AFTER A VOTE',200,188,17,CHAR,PAPER,5);
  /* outgoing leader steps down to the left, the new one steps up from the right */
  torn(c,200,326,150,12,MUS,22);
  person(c,lerp(200,92,off),lerp(320,394,off),1.45,BLUE_);
  person(c,lerp(310,200,on),lerp(404,320,on),1.45,BLUE_);
  cut(c,[[178,292],[222,292],[216,320],[184,320]],TOM);torn(c,200,290,56,8,CHAR,23);
  fade(c,off,()=>tx(c,'steps down',80,318,14));fade(c,on,()=>tx(c,'steps up',320,318,14));
  for(let i=0;i<3;i++){const x=48+i*44;person(c,x,486,1,BLUE_);fade(c,talk,()=>bubbleP(c,x+6,i===1?414:424))}
  for(let i=0;i<3;i++)person(c,264+i*44,486,1,BLUE_);
  fade(c,talk,()=>tx(c,'lost, and still speaking',96,499,12));
  const end=ap(t,d*.72,.7);
  fade(c,end,()=>{torn(c,200,lerp(580,547,end),340,76,BLUE_,25);tx(c,'WHO GETS A SAY?',200,lerp(580,544,end)-14,22,PAPER,900);tx(c,'CAN THEY CHANGE THEIR MINDS?',200,lerp(580,544,end)+17,15,MUS,900)});
})}

MOTIONS.r029={topic:'pol',quiz:'pol-2',voice:'af_heart',theme:'collage',audio:'r029',dur:[4.73, 5.57, 6.22, 5.21, 5.59, 10.27, 6.12],scenes:[
{title:"The word",say:"Democracy comes from two Greek words: demos, the people, and kratos, power.",hold:1200,draw:S1},
{title:"Athens votes directly",say:"In ancient Athens, citizens could gather in an assembly and vote on laws and war themselves.",hold:1200,draw:S2,pic:P2},
{title:"Who was left out",say:"But citizen meant only some adult men. Women, enslaved people and resident foreigners had no vote.",hold:1200,draw:S3},
{title:"Chosen by lottery",say:"Athens also filled many public posts by lottery, including a council of five hundred.",hold:1200,draw:S4,pic:P4},
{title:"Representatives",say:"Most democracies today are representative: voters elect people to make laws on their behalf.",hold:1200,draw:S5,pic:P5},
{title:"The vote widens",say:"Voting rights widened slowly. In 1893, New Zealand became the first self-governing country to let women vote in parliamentary elections.",hold:1200,draw:S6,pic:P6},
{title:"Losing and leaving",say:"One key test: can voters remove their leaders peacefully, and can people still speak up after losing?",hold:1200,draw:S7}
]};
})();
