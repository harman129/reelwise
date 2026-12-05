/* ===== APPRENTICESHIP PATH (electr · transit theme: pale ground, one thick route line, round stops) ===== */
(()=>{
/* 400x700 design space. The route is a diagram of a sequence, not a map or a mechanism. */
const INK='#1d2430',MUT='#4f596b',RED='#d6452b',BLU='#1456c4',PALE='#fff',GREY='#b9bfc9';
const lift=(c,s)=>clamp((c.canvas.height/s-700)*.4,0,60);
function frame(c,w,s,fn){c.save();c.translate((w-400*s)/2,0);c.scale(s,s);c.translate(0,lift(c,s));fn();c.restore()}
const dur=i=>MOTIONS.r026.dur[i];
function ap(t,t0,d){const u=clamp((t-t0)/d,0,1);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2}
function fade(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=a;fn();c.restore()}
function tx(c,str,x,y,size,col,wt){c.font=`${wt||600} ${size}px Inter,system-ui,sans-serif`;c.fillStyle=col||INK;c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y)}
function box(c,x,y,w,h,fill,stroke){c.fillStyle=fill||PALE;rr(c,x-w/2,y-h/2,w,h,8);c.fill();c.strokeStyle=stroke||INK;c.lineWidth=2;c.stroke()}
function tag(c,str,x,y,col){c.font='700 14px Inter,system-ui,sans-serif';box(c,x,y,c.measureText(str).width+24,28,PALE,col);tx(c,str,x,y+1,14,INK,700)}
/* the route: draws the first fraction p of a polyline */
function route(c,pts,p,col,dash){if(p<=0)return;let left=plen(pts)*p;c.save();c.strokeStyle=col||RED;c.lineWidth=9;c.lineCap=dash?'butt':'round';c.lineJoin='round';c.setLineDash(dash||[]);c.beginPath();c.moveTo(...pts[0]);
  for(let i=1;i<pts.length&&left>0;i++){const a=pts[i-1],b=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),f=Math.min(1,left/l);c.lineTo(lerp(a[0],b[0],f),lerp(a[1],b[1],f));left-=l}c.stroke();c.restore()}
function stop(c,x,y,r,lit){c.fillStyle=lit?'#ffd24a':PALE;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke()}
/* "you are here" marker */
function here(c,x,y,t){c.fillStyle=BLU;c.beginPath();c.arc(x,y,6.5+Math.sin(t*4),0,7);c.fill();c.strokeStyle=PALE;c.lineWidth=2;c.stroke()}
/* design-space y of the bottom edge of the scene's photo box */
const under=(c,s,P)=>(P.box[1]+P.box[3])*c.canvas.height/s-lift(c,s);
const BOX=[.03,.24,.94,.28];

/* ===== Scene 1 — the route draws, first stop lights ===== */
const P1={n:'r026-apprentice',box:BOX,kb:false};
function S1(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(0),Y=under(c,s,P1),y=Y+100,X=[45,107,169,231,293,355];
  tx(c,'Electrical apprentice at work, photo',200,Y+14,12,MUT);
  const p=ap(t,.2,d*.4);route(c,[[20,y],[380,y]],p);
  X.forEach((x,i)=>fade(c,p>(x-20)/360?1:0,()=>stop(c,x,y,i?9:13,!i&&t>d*.4)));
  [['paid work',y-45,.5],['classes',y+45,.68]].forEach(([str,ty,k])=>fade(c,ap(t,d*k,.4),()=>{
    c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(X[0],y+(ty<y?-13:13));c.lineTo(X[0],ty);c.lineTo(80,ty);c.stroke();tag(c,str,125,ty,RED)}));
  fade(c,ap(t,d*.4,.4),()=>here(c,X[0],y,t));
  fade(c,ap(t,d*.8,.5),()=>tx(c,'typical US route, details vary',200,y+105,13,MUT));
})}

/* ===== Scene 2 — three branches merge into the main line ===== */
function S2(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(1),M=[200,330];
  const br=[[60,'employer'],[171,'trade group'],[308,'union + contractors']];
  br.forEach(([x,str],i)=>{const k=.04+i*.12,p=ap(t,d*k,d*.18);route(c,[[x,215],[x,260],M],p,[RED,'#c4381f','#e0624a'][i]);
    fade(c,ap(t,d*k,.4),()=>{stop(c,x,215,9);tag(c,str,x,184,INK)})});
  const m=ap(t,d*.38,d*.12);route(c,[M,[200,430]],m);
  fade(c,m,()=>{stop(c,200,390,13,true);tx(c,'apply',250,390,15,INK,800);here(c,200,lerp(330,390,ap(t,d*.44,d*.12)),t)});
  fade(c,ap(t,d*.56,.5),()=>{
    box(c,200,508,310,112,'#fff6d6',INK);c.save();c.setLineDash([4,4]);c.strokeStyle=MUT;c.beginPath();c.moveTo(60,486);c.lineTo(340,486);c.stroke();c.restore();
    tx(c,'check each program’s requirements',200,470,14,INK,800);
    tx(c,'often: high school diploma or equivalent',200,509,13,INK);
    fade(c,ap(t,d*.75,.5),()=>tx(c,'some: aptitude test or interview',200,537,13,INK))});
})}

/* ===== Scene 3 — years and hours ===== */
const P3={n:'r026-install',box:BOX,kb:false};
function hat(c,x,y,col){c.fillStyle=col;c.beginPath();c.arc(x,y,20,Math.PI,0);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();rr(c,x-27,y,54,6,3);c.fill();c.stroke();c.beginPath();c.moveTo(x,y-20);c.lineTo(x,y-8);c.stroke()}
function S3(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(2),Y=under(c,s,P3),y=Y+47,X=[40,110,180,250,345];
  tx(c,'Electrical installation, photo',200,Y+14,12,MUT);
  const p=ap(t,.2,d*.35);route(c,[[X[0],y],[X[3],y]],p);
  fade(c,ap(t,d*.38,.5),()=>route(c,[[X[3]+12,y],[X[4]-12,y]],1,RED,[8,6]));
  X.forEach((x,i)=>fade(c,i<4?(p>=i/3-.01?1:0):ap(t,d*.38,.5),()=>{
    if(i===4){c.save();c.setLineDash([4,3]);stop(c,x,y,13);c.restore()}else stop(c,x,y,13);
    tx(c,String(i+1),x,y+1,13,INK,800);tx(c,i<4?'year '+(i+1):'some programs',x,y+27,11.5,MUT)}));
  fade(c,ap(t,.2,.4),()=>here(c,X[0],y-22,t));
  const k=ap(t,d*.5,d*.3),n=Math.round(2000*k/50)*50;
  fade(c,ap(t,d*.48,.4),()=>{tx(c,'about '+n.toLocaleString('en-US')+' paid work hours per year',200,Y+105,14,INK,800);
    box(c,200,Y+127,300,14,PALE);if(k>0){c.fillStyle=RED;rr(c,52,Y+122,296*k,10,5);c.fill()}});
  fade(c,ap(t,d*.7,.5),()=>{hat(c,150,Y+174,'#ffd24a');hat(c,250,Y+174,'#fff');tx(c,'apprentice',150,Y+196,13,INK,700);tx(c,'supervisor',250,Y+196,13,INK,700);
    tx(c,'work is supervised',200,Y+219,12,MUT)});
})}

/* ===== Scene 4 — classroom subjects; pay staircase has no values on purpose ===== */
const P4={n:'r026-class',box:BOX,kb:false};
function S4(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(3),Y=under(c,s,P4),cy=Y+82;
  tx(c,'Electrical theory class in England, photo',200,Y+14,12,MUT);
  const T=[['theory',112,cy-30,.3],['blueprints',288,cy-30,.45],['safety',112,cy+30,.62],['code',288,cy+30,.76]];
  T.forEach(([str,x,y,k])=>fade(c,ap(t,d*k-.2,.3),()=>route(c,[[200,cy],[x,y]],1,RED)));
  T.forEach(([str,x,y,k])=>{const f=ap(t,d*k,.45);if(f<=0)return;c.save();c.translate(x,y);c.scale(f,1);box(c,0,0,128,42,PALE,INK);tx(c,str,0,1,16,INK,800);c.restore()});
  stop(c,200,cy,13,true);here(c,200,cy,t);
  const q=ap(t,d*.82,d*.14);
  fade(c,ap(t,d*.8,.3),()=>{for(let i=0;i<5;i++){const g=clamp(q*5-i,0,1),H=(10+i*8)*g;c.fillStyle='#2f7d57';c.fillRect(142+i*24,Y+182-H,20,H)}
    tx(c,'pay usually rises as you progress',200,Y+202,13,INK,700)});
})}

/* ===== Scene 5 — interchange, then the licence gate ===== */
function S5(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(4),J=[125,315];
  const p=ap(t,.2,d*.28);route(c,[[40,200],[J[0],J[1]]],1,RED);
  tx(c,'apprenticeship',117,196,13,MUT,700);stop(c,40,200,9);
  const o=ap(t,d*.62,d*.18);route(c,[J,[385,315]],ap(t,d*.45,d*.15));
  stop(c,J[0],J[1],25,p>=1);stop(c,J[0],J[1],15,p>=1);
  here(c,lerp(40,J[0],p),lerp(200,J[1],p),t);
  fade(c,ap(t,d*.28,.4),()=>{tx(c,'journeyworker',J[0],367,19,INK,800);tx(c,'(often called journeyman)',J[0],391,13,MUT)});
  fade(c,ap(t,d*.5,.4),()=>{c.fillStyle=INK;c.fillRect(281,272,9,68);c.fillRect(273,336,25,6);
    c.save();c.translate(285,282);c.rotate(Math.PI/2-o*Math.PI*.85);c.fillStyle='#ffd24a';c.fillRect(0,-5,56,10);c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(0,-5,56,10);c.restore();
    tx(c,'licence exam,',300,202,15,INK,800);tx(c,'where required',300,222,15,INK,800)});
  fade(c,ap(t,d*.75,.5),()=>{box(c,200,500,330,70,'#eef3fb',BLU);tx(c,'Canada: Red Seal exam, for recognition',200,488,13.5,INK,700);tx(c,'across provinces and territories',200,511,13.5,INK,700)});
})}

/* ===== Scene 6 — camera pulls back over the whole route ===== */
function S6(c,w,h,t,st,s){frame(c,w,s,()=>{const d=dur(5),X=80,Y=[200,285,370,455];
  const ext=ap(t,.2,d*.22),z=lerp(1.3,1,ap(t,d*.4,d*.25));
  c.save();c.beginPath();c.rect(-200,168,800,900);c.clip();
  c.translate(X,Y[3]);c.scale(z,z);c.translate(-X,-Y[3]);
  route(c,[[X,Y[0]],[X,Y[2]]],1);route(c,[[X,Y[2]],[X,Y[3]]],ext);
  const name=(str,sub,i)=>{c.font='800 17px Inter,system-ui,sans-serif';c.fillStyle=INK;c.textAlign='left';c.textBaseline='middle';c.fillText(str,X+30,Y[i]-(sub?9:0));
    if(sub){c.font='600 12.5px Inter,system-ui,sans-serif';c.fillStyle=MUT;c.fillText(sub,X+30,Y[i]+11)}};
  [0,1,2].forEach(i=>stop(c,X,Y[i],i===2?17:12));
  name('apply','find a program near you',0);name('apprentice','paid work + classes',1);name('journeyworker',null,2);
  fade(c,ext>=1?1:0,()=>{stop(c,X,Y[3],17,true);name('master electrician','(where offered)',3)});
  fade(c,ap(t,d*.65,.4),()=>{c.font='600 12px Inter,system-ui,sans-serif';c.fillStyle=RED;c.textAlign='left';c.fillText('more experience, usually another exam',X+30,(Y[2]+Y[3])/2-3)});
  here(c,X,lerp(Y[2],Y[3],ext),t);c.restore();
  fade(c,ap(t,d*.72,.5),()=>{box(c,200,535,290,54,INK,INK);tx(c,'Check your local rules',200,536,19,'#fff',800)});
})}

MOTIONS.r026={topic:'electr',quiz:'electr-1',voice:'af_bella',theme:'transit',audio:'r026',dur:[6.22, 11.91, 7.73, 8.16, 7.08, 9.19],scenes:[
{title:"Earn while you learn",say:"Many electricians learn the trade through an apprenticeship: you work for pay, and you study at the same time.",hold:1200,draw:S1,pic:P1},
{title:"Getting in",say:"Programs are run by employers, trade groups, or unions working with contractors. They often ask for a high school diploma or equivalent, and some give an aptitude test or interview.",hold:1200,draw:S2},
{title:"On the job",say:"Most programs take about four or five years. A typical year includes around two thousand hours of paid, supervised work.",hold:1200,draw:S3,pic:P3},
{title:"In the classroom",say:"Alongside the job, apprentices study subjects such as electrical theory, reading blueprints, safety, and the electrical code.",hold:1200,draw:S4,pic:P4},
{title:"Journeyworker and licence",say:"Finish the program and you reach journeyworker level. Many states also require you to pass an exam for a licence.",hold:1200,draw:S5},
{title:"Further down the line",say:"With more experience, and usually another exam, many places let you become a master electrician. The first step is finding a program near you.",hold:1200,draw:S6}
]};
})();
