/* ===== JAPANESE WOODWORKING: saws that pull (wood) ===== */
(()=>{
const WD='#d6a96a',WDK='#a8743a',ST='#cbd5e1',WH='#fbecd2',MU='#d6c3a5',AC='#e8b86b',RD='#f87171',GR='#86efac';
const P1={n:'jwood-ryoba',box:[.03,.31,.94,.15],kb:1},P4={n:'jwood-kanawa',box:[.03,.3,.94,.37]};
function board(c,x,y,w,h,s){c.fillStyle=WD;c.fillRect(x,y,w,h);c.strokeStyle='rgba(120,70,20,.35)';c.lineWidth=1.2*s;for(let i=1;i<6;i++){c.beginPath();c.moveTo(x,y+i*h/6+Math.sin(i)*2*s);c.bezierCurveTo(x+w*.3,y+i*h/6-3*s,x+w*.6,y+i*h/6+4*s,x+w,y+i*h/6);c.stroke()}}
function blade(c,x0,x1,y,s,bend,th,teeth){c.fillStyle=ST;c.beginPath();const n=40;for(let i=0;i<=n;i++){const f=i/n,X=lerp(x0,x1,f),Y=y+Math.sin(f*Math.PI)*bend-th/2;i?c.lineTo(X,Y):c.moveTo(X,Y)}for(let i=n;i>=0;i--){const f=i/n,X=lerp(x0,x1,f),Y=y+Math.sin(f*Math.PI)*bend+th/2+(teeth&&i%1===0?(i%2?5*s:0):0);c.lineTo(X,Y)}c.closePath();c.fill()}
const D=[
 /* 1 · the ryoba */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P1,[[.2,.17,'fine teeth: across the grain',.3,.5],[.24,.72,'coarse teeth: along the grain',.62,.545]],AC);
   const ph=(t*.8)%2,pull=ph<1,f=pull?ph:2-ph,bx=w*.12,by=h*.66,bw=w*.5;board(c,bx,by,bw,h*.09,s);
   const sx=lerp(w*.56,w*.36,f);c.save();c.translate(sx,by+4*s);c.rotate(-.18);c.fillStyle=ST;c.fillRect(-90*s,-10*s,150*s,14*s);c.fillStyle='#e7dcc2';rr(c,60*s,-8*s,90*s,12*s,5*s);c.fill();c.restore();
   if(pull)for(let i=0;i<6;i++){const q=(t*3+i*.3)%1;c.fillStyle=`rgba(240,210,160,${1-q})`;c.beginPath();c.arc(w*.4-q*30*s+i*4*s,by+h*.09+q*30*s,2.5*s,0,7);c.fill()}
   arrow(c,pull?w*.82:w*.62,h*.62,pull?w*.62:w*.82,h*.62,pull?GR:MU,2.5*s);label(c,pull?'pull: it cuts':'push: just the return',w*.72,h*.6,12*s,pull?GR:MU);
   label(c,'Japanese saws cut on the pull stroke',w*.5,h*.8,13*s,WH)},
 /* 2 · push vs pull (tap) */
 function(c,w,h,t,st,s){if(tapEdge(st)){st.touched=1;st.push=!st.push}const push=st.touched?!!st.push:Math.floor(t/3.2)%2===0,k=st.touched?1:clamp((t%3.2)/1,0,1);
   const x0=w*.24,x1=w*.82,y=h*.48,bend=push?(18+10*Math.sin(t*4))*s*k:0;
   c.fillStyle='#7c5a3a';rr(c,x1,y-34*s,30*s,68*s,4*s);c.fill();label(c,'wood',x1+15*s,y+46*s,11*s,MU);
   blade(c,x0,x1,y,s,bend,8*s,true);c.fillStyle='#e7dcc2';rr(c,x0-70*s,y-9*s,76*s,18*s,8*s);c.fill();
   const ay=y-48*s;if(push){arrow(c,x0-20*s,ay,x0+40*s,ay,RD,4*s);arrow(c,x1+10*s,ay,x1-50*s,ay,RD,4*s)}else{arrow(c,x0+40*s,ay,x0-20*s,ay,GR,4*s);arrow(c,x1-50*s,ay,x1+10*s,ay,GR,4*s)}
   label(c,push?'PUSH: the blade is squeezed':'PULL: the blade is stretched',w*.5,h*.62,17*s,push?RD:GR);
   label(c,push?'a thin blade bends and buckles, like pushing a rope':'it stays straight, so it can be much thinner',w*.5,h*.66,12.5*s,WH);
   label(c,'compression needs thickness · tension lets you go thin',w*.5,h*.71,12*s,MU);label(c,'tap to switch push / pull',w*.5,h*.75,11.5*s,'rgba(251,236,210,.6)')},
 /* 3 · the kerf */
 function(c,w,h,t,st,s){const by=h*.36,bh=h*.26,bx=w*.1,bw=w*.8;board(c,bx,by,bw,bh,s);const cut=clamp((t%8)/5,0,1);
   [[w*.32,9*s,'thick push-saw blade'],[w*.68,4*s,'thin pull-saw blade']].forEach(([x,kw,n],i)=>{c.fillStyle='#1b120a';c.fillRect(x-kw/2,by,kw,bh*cut);c.fillStyle=ST;c.fillRect(x-kw/2,by+bh*cut-20*s,kw,20*s);
     const pile=(i?.45:1)*cut;c.fillStyle='rgba(240,210,160,.9)';c.beginPath();c.ellipse(x,by+bh+10*s,34*s*pile+2*s,10*s*pile+1*s,0,Math.PI,0);c.fill();label(c,n,x,by-14*s,11.5*s,WH);
     c.strokeStyle=AC;c.lineWidth=1.5*s;c.beginPath();c.moveTo(x-kw/2,by+bh+24*s);c.lineTo(x-kw/2,by+bh+34*s);c.moveTo(x+kw/2,by+bh+24*s);c.lineTo(x+kw/2,by+bh+34*s);c.stroke();label(c,i?'narrow kerf':'wide kerf',x,by+bh+46*s,12*s,AC)});
   label(c,'kerf = the slot of wood the saw turns into dust',w*.5,h*.72,13*s,WH);label(c,'less wood removed → less effort, easier to steer',w*.5,h*.755,12*s,MU);label(c,'illustrative widths',w*.5,h*.785,10.5*s,'rgba(251,236,210,.55)')},
 /* 4 · kanawa tsugi */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P4,[[.46,.51,'wooden peg locks it',.42,.735],[.19,.51,'interlocking cut',.16,.775]],AC);
   label(c,'kanawa tsugi: a splice joining two beams end to end',w*.5,h*.815,11.5*s,MU)}
];
MOTIONS.jwood={topic:'jwood',quiz:'jwood-1',voice:'bm_george',theme:'wood',audio:'jwood',dur:[14.28, 14.91, 14.09, 18.75],scenes:[
{title:"A saw with two edges",say:"This is a ryoba, a Japanese saw with teeth on both edges: fine teeth for cutting across the grain, and coarser teeth for cutting along it. And unlike most Western saws, it cuts when you pull it towards you, not when you push.",hold:1500,draw:D[0],pic:P1},
{title:"Why pull?",say:"Why pull? Push on a thin blade, and it's squeezed, so it bends and buckles, like pushing a rope. Pull it, and the blade is stretched tight, so it stays straight. That's why a pull saw can be so much thinner. Tap to switch between pushing and pulling.",hold:1500,draw:D[1]},
{title:"A thinner cut",say:"A thinner blade turns less wood into dust, leaving a narrower slot, called the kerf. Less wood to chew through means less effort, and the cut is easier to steer. It's one big reason these saws are prized for fine joinery.",hold:1500,draw:D[2]},
{title:"Joints without nails",say:"Traditional Japanese carpenters often join timbers with interlocking cuts and wooden pegs, instead of nails or screws. This splice, the kanawa tsugi, joins two beams end to end, locked by a single peg. Joints like this can move slightly as the wood swells and shrinks, without cracking.",hold:1500,draw:D[3],pic:P4}
]};
})();
