/* ===== WHY JAPANESE SAWS PULL (jwood · woodblock theme) ===== */
(()=>{
/* 400x700 design space. The title cartouche sits at x<54 above y=325, so drawings there start at x>=58.
   Drawings are simplified: no chip formation, no tooth bevels. The user's side is always on the right. */
const INK='#17130f',PAPER='#f6f0e1',IND='#2b4a7e',OCH='#d9a03f',VER='#cc4129',STL='#c9ccd0',MUT='#5d5348';
const lift=(c,s)=>clamp((c.canvas.height/s-700)*.4,0,60);
function frame(c,w,s,fn){c.save();c.translate((w-400*s)/2,0);c.scale(s,s);c.translate(0,lift(c,s));fn();c.restore()}
const dur=i=>MOTIONS.r027.dur[i];
function ap(t,t0,d){const u=clamp((t-t0)/d,0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=a;fn();c.restore()}
function tx(c,str,x,y,size,col,wt){c.font=`${wt||600} ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||INK;c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)}
function poly(c,p){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()}
/* woodblock look: flat colour printed slightly off its heavy black key line */
function block(c,p,fill,lw){c.save();c.translate(3,3);poly(c,p);c.fillStyle=fill;c.fill();c.restore();poly(c,p);c.strokeStyle=INK;c.lineWidth=lw||3;c.lineJoin='round';c.stroke()}
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
/* one-way saw stroke: u runs 0..1, "work" is true on the first half of each cycle */
function stroke(t,T){const ph=(t%T)/T,work=ph<.5,k=work?ph*2:(ph-.5)*2;return{work,u:.5-.5*Math.cos(Math.PI*k),n:Math.floor(t/T)}}
/* saw teeth along y from x0 to x1; lean=+1 points lean toward the handle (right), -1 toward the toe */
function teeth(x0,x1,y0,y1,n,h,lean){const p=[],dx=(x1-x0)/n,dy=(y1-y0)/n;for(let i=0;i<n;i++){const a=[x0+i*dx,y0+i*dy],b=[x0+(i+1)*dx,y0+(i+1)*dy];
  p.push(a,lean>0?[b[0]+2,b[1]+h]:[a[0]-2,a[1]+h]);if(i===n-1)p.push(b)}return p}
function westSaw(c,x,y){block(c,[[x,y],[x+190,y-22],...teeth(x,x+190,y+14,y+30,19,8,-1).reverse()],STL,2);
  block(c,[[x+186,y-26],[x+232,y-24],[x+246,y+6],[x+236,y+34],[x+186,y+32]],OCH);block(c,[[x+201,y-9],[x+222,y-8],[x+229,y+8],[x+223,y+18],[x+201,y+17]],PAPER,2)}
function japSaw(c,x,y){block(c,[[x,y-14],[x+140,y-2],[x+150,y+6],...teeth(x,x+140,y+28,y+20,16,8,1).reverse()],STL,2);
  block(c,rect(x+148,y+2,22,8),STL,2);block(c,rect(x+168,y-3,88,19),OCH);c.strokeStyle=INK;c.lineWidth=1;for(let i=1;i<11;i++){c.beginPath();c.moveTo(x+174+i*7,y-3);c.lineTo(x+174+i*7,y+16);c.stroke()}}
function person(c,x,y){c.fillStyle=IND;c.beginPath();c.arc(x,y-14,9,0,7);c.fill();c.beginPath();c.arc(x,y+14,15,Math.PI,0);c.fill();tx(c,'user',x,y+26,12,IND,800)}
/* pictures drawn on the canvas (the engine shows only one <figure> per scene) */
const IM={};
function pic(n){if(!IM[n]){IM[n]=new Image();IM[n].src='img/'+n+'.jpg'}return IM[n]}
function photo(c,n,cx,y,w){const h=w/PICS[n].ar,im=pic(n);c.fillStyle=IND;c.fillRect(cx-w/2+4,y+4,w,h);
  if(im.complete&&im.naturalWidth)c.drawImage(im,cx-w/2,y,w,h);c.strokeStyle=INK;c.lineWidth=2.5;c.strokeRect(cx-w/2,y,w,h);return y+h}
const credit=(c,n,x,y)=>tx(c,PICS[n].credit,x,y,10,MUT,500);
/* design-space y of the bottom edge of an engine photo box */
const under=(c,s,P)=>(P.box[1]+P.box[3])*c.canvas.height/s-lift(c,s);

/* ===== 1 · push saw above, pull saw below ===== */
const P1={n:'r027-saw',box:[.08,.58,.84,.22],kb:false};
function S1(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(0),m=stroke(t,2.2);
  const row=(y,jap)=>{const x=68+(m.work?(jap?m.u:1-m.u):(jap?1-m.u:m.u))*22;
    block(c,rect(88,y+30,122,34),OCH);c.strokeStyle=INK;c.lineWidth=1.2;[40,53].forEach(k=>{c.beginPath();c.moveTo(94,y+k);c.lineTo(204,y+k+2);c.stroke()});
    (jap?japSaw:westSaw)(c,x,y);person(c,366,y+2);
    fade(c,m.work?1:.25,()=>{arrow(c,jap?160:250,y-38,jap?250:160,y-38,VER,5);tx(c,jap?'pull':'push',jap?278:132,y-38,17,VER,800)});};
  tx(c,'Western saw',108,120,13,INK,800);row(184,false);
  fade(c,ap(t,d*.4,.5),()=>{tx(c,'Japanese saw (nokogiri)',142,264,13,INK,800);row(316,true)});
  tx(c,'Japanese saw, photo (handle off)',200,under(c,s,P1)+14,12,MUT);
})}

/* ===== 2 · teeth lean toward the handle ===== */
const P2={n:'r027-teeth',box:[.07,.55,.86,.24],kb:false};
function S2(c,w,h,t,st,s){frame(c,w,s,()=>{const m=stroke(t,2.6),x=(m.work?m.u:1-m.u)*36-18,y=232,n=6,p=40;
  const edge=teeth(68+x,68+n*p+x,y,y,n,34,1);
  block(c,[[68+x,y-58],[68+n*p+x,y-58],...edge.slice().reverse()],STL);
  block(c,rect(68+n*p+x,y-42,62,30),OCH);tx(c,'to handle →',330,150,13,INK,800);
  /* highlight the faces that lead on the pull */
  if(m.work){c.strokeStyle=VER;c.lineWidth=7;c.lineCap='round';for(let i=0;i<n;i++){const bx=68+(i+1)*p+x;c.beginPath();c.moveTo(bx+2,y+34);c.lineTo(bx,y+3);c.stroke()}}
  if(m.work){arrow(c,150,300,270,300,VER,6);tx(c,'pull: teeth bite',210,328,18,VER,800)}
  else fade(c,.55,()=>{arrow(c,270,300,150,300,MUT,4);tx(c,'return stroke',210,328,17,MUT,800)});
  tx(c,'simplified tooth shape',210,355,12,MUT);
  tx(c,'Saw teeth, photo',200,under(c,s,P2)+14,12,MUT);
})}

/* ===== 3 · same snagged strip: pulled stays straight, pushed buckles ===== */
function hand(c,x,y){block(c,[[x-22,y],[x+16,y],[x+24,y+10],[x+22,y+40],[x-18,y+42],[x-24,y+26]],OCH);c.strokeStyle=INK;c.lineWidth=2;[12,22,32].forEach(k=>{c.beginPath();c.moveTo(x-22,y+k);c.lineTo(x+4,y+k);c.stroke()})}
function S3(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(2),L=200,top=196;
  const side=(cx,push,k)=>{const move=(push?-16:6)*k,end=top+L+move,a=push?2*Math.sqrt(-move*L)/Math.PI:0;
    const pts=[];for(let i=0;i<=40;i++){const f=i/40;pts.push([cx+a*(1-Math.cos(2*Math.PI*f))/2,lerp(top,end,f)])}
    c.lineCap='butt';[[INK,11],[STL,6]].forEach(([col,lw])=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()});
    c.fillStyle=INK;for(let i=0;i<4;i++)poly(c,[[cx-5,top+4+i*9],[cx-12,top+(push?4:13)+i*9],[cx-5,top+13+i*9]]),c.fill();
    block(c,rect(cx-34,top-26,68,34),IND);tx(c,'snagged',cx,top-9,12,PAPER,800);
    hand(c,cx,end);
    fade(c,k,()=>{arrow(c,cx+(push?-34:34),end+(push?40:4),cx+(push?-34:34),end+(push?4:40),VER,5);
      /* force in the strip: stretched = arrows apart, squeezed = arrows together */
      const ax=cx-30;if(push){arrow(c,ax,top+34,ax,top+74,INK,3);arrow(c,ax,top+158,ax,top+118,INK,3)}
      else{arrow(c,ax,top+84,ax,top+44,INK,3);arrow(c,ax,top+108,ax,top+148,INK,3)}});
    tx(c,push?'PUSH':'PULL',cx,146,18,push?VER:IND,800);
    fade(c,k>.9?1:0,()=>{tx(c,push?'squeezed:':'in tension:',cx,468,14,INK,800);tx(c,push?'it can buckle':'stays straight',cx,488,14,INK,800)})};
  c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(222,135);c.lineTo(222,495);c.stroke();
  side(142,false,ap(t,d*.08,d*.2));side(300,true,ap(t,d*.55,d*.22));
  tx(c,'simplified, bend exaggerated',210,525,12,MUT);
})}

/* ===== 4 · thicker blade, wider kerf, more dust ===== */
function S4(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(3),cut=ap(t,d*.1,d*.75),Y=250;
  [[137,18,'thicker blade'],[303,7,'thinner blade']].forEach(([cx,bw,name])=>{const kw=bw+4,dep=96*cut,L=cx-72,R=cx+72;
    block(c,rect(L,Y,144,140),OCH);c.save();poly(c,rect(L,Y,144,140));c.clip();c.strokeStyle='#7a4f17';c.lineWidth=2;for(let r=30;r<200;r+=19){c.beginPath();c.arc(cx-14,Y+168,r,0,7);c.stroke()}c.restore();
    c.fillStyle=PAPER;c.fillRect(cx-kw/2,Y-2,kw,dep+2);c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(cx-kw/2,Y);c.lineTo(cx-kw/2,Y+dep);c.lineTo(cx+kw/2,Y+dep);c.lineTo(cx+kw/2,Y);c.stroke();
    block(c,rect(cx-bw/2,Y-60,bw,60+dep),STL,2);
    tx(c,name,cx,150,15,INK,800);
    /* kerf = width of the slot */
    c.strokeStyle=VER;c.lineWidth=2;if(cut>.3)[-1,1].forEach(k=>{const ex=cx+k*kw/2;c.beginPath();c.moveTo(ex,Y+112);c.lineTo(ex,Y+130);c.stroke();arrow(c,ex+k*24,Y+121,ex,Y+121,VER,3)});
    fade(c,cut,()=>{const q=Math.sqrt(kw/22*cut);block(c,[[cx-52*q,480],[cx-14*q,480-34*q],[cx,480-40*q],[cx+18*q,480-30*q],[cx+52*q,480]],OCH,2);tx(c,'dust',cx,497,12,MUT)});
    fade(c,ap(t,d*.45,.5),()=>{c.fillStyle=PAPER;rr(c,cx-27,Y+136,54,24,4);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();tx(c,'kerf',cx,Y+149,14,VER,800)})});
  tx(c,'comparison, not to scale',220,530,12,MUT);
})}

/* ===== 5 · ryoba and dozuki, two photo cards ===== */
function card(c,y,hh,fn,k){if(k<=0)return;c.save();c.translate((1-k)*360,0);block(c,rect(58,y,326,hh),'#fffaf0');fn();c.restore()}
function S5(c,w,h,t,st,s){pic('r027-hokusai');frame(c,w,s,()=>{const d=dur(4);pic('r027-dozuki');
  card(c,132,126,()=>{const b=photo(c,'r027-ryoba',221,140,306);tx(c,'ryoba: teeth on both edges',221,b+18,14,INK,800);credit(c,'r027-ryoba',221,b+36)},ap(t,.2,.7));
  /* board with grain running left to right */
  fade(c,ap(t,d*.28,.5),()=>{block(c,rect(76,288,190,76),OCH);c.strokeStyle='#7a4f17';c.lineWidth=2;for(let i=1;i<6;i++){c.beginPath();c.moveTo(76,288+i*12.6);c.bezierCurveTo(140,283+i*12.6,200,293+i*12.6,266,288+i*12.6);c.stroke()}
    tx(c,'wood grain',171,277,12,MUT)});
  fade(c,ap(t,d*.34,.5),()=>{arrow(c,90,326,250,326,IND,6);tx(c,'along (rip)',171,383,14,IND,800)});
  fade(c,ap(t,d*.5,.5),()=>{arrow(c,288,292,288,362,VER,6);tx(c,'across',338,316,14,VER,800);tx(c,'(crosscut)',338,336,14,VER,800)});
  card(c,402,172,()=>{const b=photo(c,'r027-dozuki',221,410,288);tx(c,'dozuki: stiff spine along the back',221,b+18,14,INK,800);credit(c,'r027-dozuki',221,b+36)},ap(t,d*.64,.7));
})}

/* ===== 6 · the cut deepens only on pulls; end card ===== */
function S6(c,w,h,t,st,s){pic('r027-hokusai');frame(c,w,s,()=>{const d=dur(5),T=2.2,m=stroke(t,T),done=Math.min(4,m.work?m.n+m.u:m.n+1),dep=done*11;
  const x=60+(m.work?m.u:1-m.u)*30,top=232,bd=rect(102,top,88,76);
  block(c,bd,OCH);
  japSaw(c,x,top-36+dep);
  /* the part of the blade down in the cut is hidden inside the board: show the board with a faint blade */
  if(dep>0){c.save();poly(c,bd);c.clip();c.fillStyle='rgba(217,160,63,.72)';c.fillRect(102,top,88,76);c.restore()}
  c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(102,top);c.lineTo(190,top);c.stroke();
  if(dep>0){c.save();c.setLineDash([6,4]);c.strokeStyle=VER;c.lineWidth=2.5;c.beginPath();c.moveTo(102,top+dep);c.lineTo(190,top+dep);c.stroke();c.restore()}
  tx(c,'depth of cut',245,320,12,MUT);block(c,rect(104,325-10,84,10),PAPER,2);c.fillStyle=VER;c.fillRect(104,315,84*done/4,10);
  person(c,373,top+4);
  fade(c,m.work?1:.15,()=>{arrow(c,140,150,270,150,VER,7);tx(c,'pull: cut',205,172,17,VER,800)});
  fade(c,m.work?.15:.6,()=>{arrow(c,250,196,170,196,MUT,2.5);tx(c,'push: ease back',310,196,13,MUT,700)});
  fade(c,ap(t,d*.7,.6),()=>{block(c,rect(52,338,296,242),'#fffaf0');tx(c,'Cuts on the pull',200,358,21,VER,800);
    const b=photo(c,'r027-hokusai',200,374,232);tx(c,'Sawyers, woodblock print after Hokusai',200,b+16,12,INK,700);const q=PICS['r027-hokusai'].credit.split(' · ');tx(c,q[0],200,b+30,10,MUT,500);tx(c,q.slice(1).join(' · '),200,b+42,10,MUT,500)});
})}

MOTIONS.r027={topic:'jwood',quiz:'jwood-1',voice:'bm_george',theme:'woodblock',audio:'r027',dur:[7.15, 7.68, 8.19, 8.16, 10.42, 7.61],scenes:[
{title:"The other direction",say:"Most Western handsaws cut when you push. A typical Japanese saw, called a nokogiri, cuts when you pull.",hold:1200,draw:S1,pic:P1},
{title:"Look at the teeth",say:"The difference is in the teeth. On a Japanese pull saw, they are angled to bite as the blade comes back toward the handle.",hold:1200,draw:S2,pic:P2},
{title:"Pull and the blade stays straight",say:"Pulling puts the blade in tension, which helps keep it straight. Push a thin strip of steel hard against resistance, and it can buckle.",hold:1200,draw:S3},
{title:"Thinner blade, thinner cut",say:"So the blade can be made very thin. A thinner saw usually makes a narrower cut, called the kerf, which means less wood to remove.",hold:1200,draw:S4},
{title:"Two members of the family",say:"A ryoba has teeth on both edges: one for cutting along the grain, one for cutting across it. A dozuki has a stiff spine along its back, for fine joinery.",hold:1200,draw:S5},
{title:"Use a light touch",say:"The thin blade has a catch: force it on the push and it can bend or kink. So pull to cut, and ease it gently back.",hold:1200,draw:S6}
]};
})();
