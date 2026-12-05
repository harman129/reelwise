/* ===== FIRST CITIES OF MESOPOTAMIA (whist · parchment theme: brown ink line, terracotta + river-blue flat fills) ===== */
(()=>{
/* Schematic map only: two roughly parallel rivers NW->SE, approximate city dots in the south, no coastline.
   Drawn in a 400x700 space, scaled by s. K = extra scale when the map is shrunk (text sizes divide by it). */
const INK='#3b2a1a', TER='#b8532f', RIV='#3f7fa8', RIVD='#2c5f82', GRN='#5b8a3c', CLAY='#d8a56a', CLAY2='#c68a4e', MUT='#6b5640';
let K=1;
function ease(t){t=clamp(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ap(t,t0,d){return ease(clamp((t-t0)/d,0,1))}
function ink(c,txt,x,y,size,col,align){c.font=`700 ${size/K}px Caveat,cursive,sans-serif`;c.fillStyle=col||INK;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function cap(c,txt,x,y,size,col,align){c.font=`500 ${(size||11)/K}px Inter,system-ui,sans-serif`;c.fillStyle=col||MUT;c.textAlign=align||'center';c.textBaseline='middle';c.fillText(txt,x,y)}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha=a;fn();c.restore()}
function frame(c,w,s,fn){c.save();c.translate((w-400*s)/2,0);c.scale(s,s);fn();c.restore()}
function line(c,x0,y0,x1,y1,col,lw,dash){c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';if(dash)c.setLineDash(dash);c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.restore()}
const dur=i=>MOTIONS.r022.dur[i];

/* ---- schematic map ---- */
const EU=[[70,250],[140,330],[200,420],[260,500],[320,560]];
const TG=[[180,250],[238,320],[290,395],[335,465],[372,530]];
function pl(p){let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L}
function pt(p,f){let d=f*pl(p);for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=l||i===p.length-1){const u=clamp(d/l,0,1);return[p[i-1][0]+(p[i][0]-p[i-1][0])*u,p[i-1][1]+(p[i][1]-p[i-1][1])*u]}d-=l}}
function part(p,f){const out=[p[0]];let d=f*pl(p);for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d>=l){out.push(p[i]);d-=l}else{const u=d/l;out.push([p[i-1][0]+(p[i][0]-p[i-1][0])*u,p[i-1][1]+(p[i][1]-p[i-1][1])*u]);break}}return out}
function stroke(c,p,col,lw){c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.restore()}
function river(c,p,f){if(f<=0)return;const q=part(p,f);stroke(c,q,RIVD,9/K);stroke(c,q,RIV,5.5/K)}
function mapAt(c,k,tx,ty,fn){c.save();c.translate(tx,ty);c.scale(k,k);K=k;fn();K=1;c.restore()}
/* houses: [river, fraction along it, dx offset, grows into a walled city?] */
const HOUSES=[[EU,.06,12,0],[EU,.18,-12,0],[EU,.28,12,1],[EU,.4,-12,0],[EU,.5,12,0],[EU,.59,-14,1],[EU,.7,12,0],[EU,.79,14,1],[EU,.9,-12,0],
  [TG,.08,-12,0],[TG,.2,12,0],[TG,.34,-12,0],[TG,.5,12,1],[TG,.64,-12,0],[TG,.78,12,0],[TG,.9,-12,0]];
const ERIDU=[190,538];
function spot(h){const q=pt(h[0],h[1]);return[q[0]+h[2],q[1]]}
function house(c,x,y,g){
  const hw=(5+g*8);
  c.fillStyle=g>.5?CLAY2:CLAY;c.strokeStyle=INK;c.lineWidth=(1.6+g*1.4)/K;
  c.fillRect(x-hw,y-hw*.8,hw*2,hw*1.6);c.strokeRect(x-hw,y-hw*.8,hw*2,hw*1.6);
  if(g>.5){c.beginPath();for(let i=-1;i<=1;i++){c.rect(x+i*hw*.7-2,y-hw*.8-4,4,4)}c.stroke()}}

/* ===== Scene 1 — land between rivers ===== */
function S1(c,w,h,t,st,s){frame(c,w,s,()=>{
  const d=dur(0);
  river(c,EU,ap(t,.6,d*.28));river(c,TG,ap(t,.9,d*.28));
  fade(c,ap(t,d*.3,.5),()=>{ink(c,'EUPHRATES',72,230,16,RIVD);ink(c,'TIGRIS',208,230,16,RIVD)});
  /* the name runs along the channel between the rivers so it fits the gap */
  fade(c,ap(t,d*.5,.7),()=>{c.save();c.translate(221,372);c.rotate(.93);ink(c,'Mesopotamia',0,0,24,INK);c.restore()});
  fade(c,ap(t,d*.35,.6),()=>cap(c,'schematic map, not to scale',200,590,12,MUT));
  /* stamp pops in */
  const a=ap(t,.2,.45),sc=1.5-.5*a;
  c.save();c.translate(200,632);c.rotate(-.04);c.scale(sc,sc);c.globalAlpha=a;
  c.strokeStyle=TER;c.lineWidth=3;rr(c,-100,-18,200,36,6);c.stroke();ink(c,'BETWEEN THE RIVERS',0,1,16,TER);c.restore();
})}

/* ===== Scene 2 — farming needs water (side-on cross-section) ===== */
const gs=x=>x<=90?400:400+(x-90)*.1;
function S2(c,w,h,t,st,s){frame(c,w,s,()=>{
  const d=dur(1);
  /* sun, little rain */
  c.fillStyle=CLAY;c.strokeStyle=INK;c.lineWidth=2.5;c.beginPath();c.arc(320,270,22,0,7);c.fill();c.stroke();
  for(let i=0;i<10;i++){const a=i/10*6.283;line(c,320+Math.cos(a)*29,270+Math.sin(a)*29,320+Math.cos(a)*38,270+Math.sin(a)*38,INK,2.5)}
  cap(c,'little rain',320,322,12,MUT);
  /* ground */
  c.beginPath();c.moveTo(0,400);for(let x=0;x<=400;x+=10)c.lineTo(x,gs(x));c.lineTo(400,520);c.lineTo(0,520);c.closePath();
  c.fillStyle=CLAY2;c.fill();c.strokeStyle=INK;c.lineWidth=2.5;c.stroke();
  /* river (left) */
  c.fillStyle=RIV;c.fillRect(0,402,90,70);c.strokeStyle=INK;c.lineWidth=2.5;c.strokeRect(0,402,90,70);
  cap(c,'river',45,440,13,'#f4ead0');
  /* canal: water level follows the downhill ground slope, so it runs left to right */
  const CX0=90,CX1=250,pts=[];for(let x=CX0;x<=CX1;x+=10)pts.push([x,gs(x)+7]);
  const fill=ap(t,.3,d*.12);
  c.beginPath();for(let x=CX0;x<=CX0+(CX1-CX0)*fill;x+=5)c.lineTo(x,gs(x)+2);for(let x=CX0+(CX1-CX0)*fill;x>=CX0;x-=5)c.lineTo(x,gs(x)+12);c.closePath();c.fillStyle=RIV;c.fill();
  /* moving dashes show the flow */
  if(fill>=1){const L=pl(pts);for(let dd=(t*38)%26;dd<L;dd+=26){const q=pt(pts,dd/L);c.fillStyle='#f4ead0';c.fillRect(q[0]-5,q[1]-1.5,10,3)}}
  cap(c,'canal',170,gs(170)-16,13,INK);
  /* crop rows grow */
  const gr=ap(t,d*.3,d*.55);
  for(let i=0;i<8;i++){const x=268+i*14,y=gs(x),hh=3+gr*(18+(i%3)*4);
    line(c,x,y,x,y-hh,GRN,3);if(gr>.3){line(c,x,y-hh*.55,x-6,y-hh*.55-5,GRN,2.5);line(c,x,y-hh*.7,x+6,y-hh*.7-5,GRN,2.5)}}
  cap(c,'fields',322,gs(322)-44,13,INK);
  fade(c,ap(t,d*.5,.6),()=>cap(c,'water carried by canals to the fields',200,500+40,12,MUT));
  cap(c,'simplified',200,580,12,MUT);
})}

/* ===== Scene 3 — villages grow into cities (map + photo inset) ===== */
const P3={n:'r022-uruk',box:[.05,.7,.9,.25],kb:false};
function S3(c,w,h,t,st,s){frame(c,w,s,()=>{
  const d=dur(2),k=.72;
  mapAt(c,k,200-221*k,212-232*k,()=>{
    river(c,EU,1);river(c,TG,1);
    HOUSES.forEach((hh,i)=>{
      const a=ap(t,.2+i*.09,.35);if(a<=0)return;
      const gw=hh[3]?ap(t,d*.28,1.2):0;const p=spot(hh);
      c.save();c.globalAlpha=a;house(c,p[0],p[1],gw);c.restore()});
    /* Uruk highlighted */
    const UR=pt(EU,.59),ux=UR[0]-14,uy=UR[1],ua=ap(t,d*.5,.5);
    fade(c,ua,()=>{c.strokeStyle=TER;c.lineWidth=3.5/K;c.beginPath();c.arc(ux,uy,24+2*Math.sin(t*4),0,7);c.stroke();ink(c,'Uruk',ux-30,uy,24,TER,'right')});
    /* Sumer bracket */
    fade(c,ap(t,d*.72,.6),()=>{line(c,108,410,108,562,INK,2.5/K);line(c,108,410,118,410,INK,2.5/K);line(c,108,562,118,562,INK,2.5/K);ink(c,'SUMER',98,486,24,INK,'right')});
    /* other cities, no claim about which is oldest or biggest */
    fade(c,ap(t,d*.84,.5),()=>{const UP=pt(EU,.79);ink(c,'Ur',UP[0]+34,UP[1],22,INK,'left')});
    const ea=ap(t,d*.88,.5);
    fade(c,ea,()=>{house(c,ERIDU[0],ERIDU[1],1);ink(c,'Eridu',ERIDU[0],ERIDU[1]+26,22,INK)});
  });
  fade(c,ap(t,.4,.6),()=>{cap(c,'schematic map,',388,228,11,MUT,'right');cap(c,'not to scale',388,242,11,MUT,'right');cap(c,'places approximate',388,256,11,MUT,'right')});
  fade(c,ap(t,.6,.6),()=>cap(c,'Ruins at Uruk, photo',200,470,12,INK));
})}

/* ===== Scene 4 — temples at the centre ===== */
const TIERS=[[95,305,370,430],[130,270,322,370],[165,235,282,322]];
function brick(c,x0,x1,y0,y1,n,col){c.strokeStyle=col||INK;c.lineWidth=1.3;for(let i=0;i<n;i++){const y=y1-(i+1)*8;if(y<y0)break;c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke()}}
const P4={n:'r022-ziggurat',box:[.14,.7,.72,.22],kb:false};
function S4(c,w,h,t,st,s){frame(c,w,s,()=>{
  const d=dur(3),p=ap(t,.3,d*.55),total=30;let n=Math.floor(p*total);
  /* low brick houses either side */
  [[20,60],[62,100],[300,340],[342,380]].forEach(([a,b],i)=>{
    const hh=22+(i%2)*6;c.fillStyle=CLAY;c.fillRect(a,430-hh,b-a-3,hh);c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(a,430-hh,b-a-3,hh);
    const m=Math.min(n,6);brick(c,a,b-3,430-hh,430,m)});
  /* ziggurat tiers, courses draw bottom to top */
  let used=0;
  TIERS.forEach(([x0,x1,y0,y1],ti)=>{
    const rows=Math.ceil((y1-y0)/8),m=clamp(n-used,0,rows);used+=rows;if(m<=0)return;
    const top=y1-m*8<y0?y0:y1-m*8;
    c.fillStyle=ti===0?CLAY2:ti===1?CLAY:'#e2b97c';c.fillRect(x0,top,x1-x0,y1-top);
    brick(c,x0,x1,y0,y1,m);c.strokeStyle=INK;c.lineWidth=2.5;c.strokeRect(x0,top,x1-x0,y1-top)});
  /* shrine on top + stair */
  fade(c,ap(t,d*.62,.6),()=>{c.fillStyle=TER;c.fillRect(184,258,32,24);c.strokeStyle=INK;c.lineWidth=2.5;c.strokeRect(184,258,32,24);});
  line(c,20,430,380,430,INK,3);
  fade(c,ap(t,d*.25,.6),()=>cap(c,'artist’s sketch, simplified',200,452,12,MUT));
  fade(c,ap(t,d*.7,.6),()=>cap(c,'Ziggurat of Ur, photo. Partly reconstructed.',200,474,12,INK));
})}

/* ===== Scene 5 — marks pressed in clay ===== */
const P5={n:'r022-tablet',box:[.1,.6,.8,.3],kb:false};
const WROWS=4,WCOLS=8;
function wedge(c,x,y,a){c.save();c.translate(x,y);c.scale(a,a);c.fillStyle=INK;c.beginPath();c.moveTo(-5,-7);c.lineTo(5,-7);c.lineTo(0,2);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(0,2);c.lineTo(0,10);c.stroke();c.restore()}
function S5(c,w,h,t,st,s){frame(c,w,s,()=>{
  const d=dur(4),x0=74,y0=232,tw=252,th=112,N=WROWS*WCOLS,T0=.9,per=(d*.7-T0)/N;
  c.fillStyle=CLAY;c.strokeStyle=INK;c.lineWidth=3;rr(c,x0,y0,tw,th,16);c.fill();c.stroke();
  const pos=i=>[x0+24+(i%WCOLS)*((tw-48)/(WCOLS-1)),y0+22+Math.floor(i/WCOLS)*((th-44)/(WROWS-1))];
  const cur=clamp((t-T0)/per,0,N);
  for(let i=0;i<N;i++){const a=clamp((cur-i)*3,0,1);if(a>0){const q=pos(i);wedge(c,q[0],q[1],.55+.45*a)}}
  /* reed stylus: moves to the wedge being pressed, tilted, dips as it presses */
  if(cur>0&&cur<N){const i=Math.floor(cur),f=cur-i,q=pos(i),dip=Math.sin(f*Math.PI)*5;
    const sx=q[0]+26,sy=q[1]-34+dip*.6;line(c,sx+34,sy-40,sx,sy,'#7a5a2e',6);line(c,sx,sy,q[0]+3,q[1]-4+dip,INK,3)}
  fade(c,ap(t,d*.2,.6),()=>{cap(c,'illustration of wedge marks,',200,362,12,MUT);cap(c,'not a readable text',200,378,12,MUT)});
  fade(c,ap(t,d*.7,.6),()=>cap(c,'Clay tablet with early writing, photo.',200,408,12,INK));
})}

/* ===== Scene 6 — a pattern that spread ===== */
function icon(c,k,x,y,a){c.save();c.translate(x,y);c.scale(a,a);
  c.fillStyle='#f4ead0';c.strokeStyle=INK;c.lineWidth=2.5;c.beginPath();c.arc(0,0,30,0,7);c.fill();c.stroke();
  if(k===0){c.fillStyle=CLAY2;c.fillRect(-18,2,36,10);c.strokeRect(-18,2,36,10);c.fillStyle=RIV;c.fillRect(-14,5,28,5);for(let i=0;i<3;i++)line(c,-8+i*8,-6,-4+i*8,-2,RIVD,2)}
  if(k===1){c.fillStyle=CLAY;c.fillRect(-18,-8,36,22);c.strokeRect(-18,-8,36,22);for(let i=-1;i<=1;i++){c.fillRect(i*13-4,-14,8,6);c.strokeRect(i*13-4,-14,8,6)}line(c,-18,2,18,2,INK,1.3)}
  if(k===2){[[-18,18,4,14],[-12,12,-6,4],[-6,6,-14,-6]].forEach(([a0,a1,y0,y1],i)=>{c.fillStyle=[CLAY2,CLAY,TER][i];c.fillRect(a0,y0>y1?y1:y0,a1-a0,Math.abs(y1-y0)||10);});
    c.fillStyle=CLAY2;c.fillRect(-18,4,36,10);c.strokeRect(-18,4,36,10);c.fillStyle=CLAY;c.fillRect(-12,-6,24,10);c.strokeRect(-12,-6,24,10);c.fillStyle=TER;c.fillRect(-6,-14,12,8);c.strokeRect(-6,-14,12,8)}
  if(k===3){c.fillStyle=CLAY;rr(c,-17,-14,34,28,6);c.fill();c.stroke();for(let r=0;r<3;r++)for(let q=0;q<3;q++)wedge(c,-9+q*9,-6+r*8,.45)}
  c.restore()}
const NAMES=['canal','wall','temple','writing'];
function S6(c,w,h,t,st,s){frame(c,w,s,()=>{
  const d=dur(5),k=.72,pan=Math.sin(t*.5)*8-4;
  mapAt(c,k,200-221*k+pan,212-232*k,()=>{
    river(c,EU,1);river(c,TG,1);
    HOUSES.forEach(hh=>{if(hh[3]){const p=spot(hh);house(c,p[0],p[1],1)}});house(c,ERIDU[0],ERIDU[1],1)});
  /* icons pop onto the map, then settle in a row */
  const from=[[150,300],[255,330],[160,400],[285,425]];
  for(let i=0;i<4;i++){
    const t0=.5+i*.9,pop=ap(t,t0,.35),mv=ap(t,t0+1.0,.9);if(pop<=0)continue;
    const fx=200+(from[i][0]-221)*k+pan*.5*0,fy=212+(from[i][1]-232)*k;
    const tx=62+i*92,ty=530,x=fx+(tx-fx)*mv,y=fy+(ty-fy)*mv;
    icon(c,i,x,y,pop*(1+.15*Math.sin(clamp((t-t0)/.35,0,1)*3.14)));
    fade(c,mv,()=>cap(c,NAMES[i],tx,ty+44,12,INK))}
  fade(c,ap(t,d*.7,.8),()=>ink(c,'Between two rivers',200,622,32,TER));
})}

MOTIONS.r022={topic:'whist',quiz:'whist-2',voice:'bf_emma',theme:'parch',audio:'r022',dur:[8.47, 6.63, 7.01, 6.27, 8.74, 7.54],scenes:[
{title:"Cities between two rivers",say:"The name Mesopotamia comes from Greek, and it means 'between the rivers'. Those rivers are the Tigris and the Euphrates, in what is now mostly Iraq.",hold:1400,draw:S1},
{title:"Farming needs water",say:"In the south there is little rain, so farming depended on river water. People dug canals to carry it to their fields.",hold:1400,draw:S2},
{title:"Villages grow into cities",say:"Over centuries, some farming towns grew into cities. One of the best known is Uruk, in the south, in the region called Sumer.",hold:1400,draw:S3,pic:P3},
{title:"Temples at the centre",say:"These cities were built mainly of mud brick. Each had its own patron god, and temples stood at the heart of the city.",hold:1400,draw:S4,pic:P4},
{title:"Marks pressed in clay",say:"To keep track of goods, people in Mesopotamia pressed marks into wet clay with a reed. This became cuneiform, one of the earliest known forms of writing.",hold:1400,draw:S5,pic:P5},
{title:"A pattern that spread",say:"Canals, walled cities, temples and writing all appeared in Mesopotamia. Together they show how some of the world's first cities worked.",hold:1400,draw:S6}
]};
})();
