/* ===== WW1 TANK (newsreel) ===== */
const PIC_W1={n:'ww1-mother',box:[.03,.3,.94,.32],kb:1},PIC_W2={n:'ww1-mark1',box:[.03,.25,.94,.48]},PIC_W4={n:'ww1-trench',box:[.03,.25,.94,.5],kb:1};
const WW1=[
 function(c,w,h,t,st,s){note2(c,'“Mother”: the 1915 prototype',w*.5,h*.69,14*s,'#eee');if(t>4)note2(c,'cover name for workers: “water tanks”',w*.5,h*.73,12.5*s,'#bbb')},
 function(c,w,h,t,st,s){callouts(c,w,h,t+2,s,PIC_W2,[[.12,.38,'rear steering wheels',.24,.76],[.55,.22,'anti-grenade roof frame',.5,.285],[.79,.31,'tracks run all the way round',.72,.8]],'#f5f5f5');note2(c,'Mark I, Somme, 25 September 1916',w*.5,h*.86,11*s,'#aaa')},
 function(c,w,h,t,st,s,dpr){const L=lerp(1,6,dragV(st,w,dpr,.6)),W=28000*9.81,wheelA=4*0.25*0.2,trackA=2*L*0.52,pW=W/wheelA/1000,pT=W/trackA/1000;
   const gy=h*.5,mud=(y)=>{c.fillStyle='#4a3f35';c.fillRect(0,y,w,h*.12);c.fillStyle='#5c4f43';for(let i=0;i<20;i++)c.fillRect((i*53)%w,y+8*s+(i%3)*10*s,22*s,3*s)};
   const sink=p=>clamp(Math.log10(p/10)*14,0,48)*s;
   label(c,'4 wheels',w*.25,h*.3,14*s,'#ddd');label(c,'2 tracks',w*.75,h*.3,14*s,'#ddd');
   mud(gy);const s1=sink(pW),s2=sink(pT);c.fillStyle='#9a9a9a';c.beginPath();c.arc(w*.18,gy-24*s+s1,24*s,0,7);c.arc(w*.32,gy-24*s+s1,24*s,0,7);c.fill();c.fillStyle='#bbb';c.fillRect(w*.12,gy-70*s+s1,w*.26,26*s);
   const tl=L/6*w*.38;c.fillStyle='#777';rr(c,w*.75-tl/2,gy-30*s+s2,tl,30*s,14*s);c.fill();c.fillStyle='#bbb';c.fillRect(w*.75-tl/2+8*s,gy-70*s+s2,tl-16*s,40*s);
   c.strokeStyle='#ddd';c.lineWidth=1.5*s;c.setLineDash([4*s,4*s]);c.beginPath();c.moveTo(0,gy);c.lineTo(w,gy);c.stroke();c.setLineDash([]);
   label(c,`≈ ${Math.round(pW).toLocaleString()} kPa`,w*.25,gy+h*.16,16*s,'#fff');label(c,`≈ ${Math.round(pT)} kPa`,w*.75,gy+h*.16,16*s,'#fff');
   label(c,'pressure = weight ÷ contact area',w*.5,gy+h*.22,13.5*s,'#ddd');label(c,`same 28 t · track contact ${L.toFixed(1)} m each`,w*.5,gy+h*.255,12*s,'#aaa');label(c,'↔ drag to change track length (illustrative numbers)',w*.5,gy+h*.29,11*s,'#888')},
 function(c,w,h,t,st,s){note2(c,'a Mark I crossing a trench, 1916',w*.5,h*.8,12*s,'#ccc');if(t>4)note2(c,'top speed ≈ 6 km/h',w*.5,h*.84,14*s,'#fff')}
];

/* ----- scene list: titles, narration, timings ----- */
MOTIONS.ww1={topic:'ww1',quiz:'ww1-1',voice:'bm_george',theme:'news',audio:'ww1',dur:[14.43, 16.54, 16.47, 14.62],scenes:[
{a:"ww1-1",title:"Mother: the secret machine",say:"In 1915, Britain secretly built a new kind of armoured war machine. To hide what it was, workers were told they were building water tanks for the desert, and the name tank stuck. The first prototype was nicknamed Mother.",hold:1500,draw:WW1[0],pic:PIC_W1},
{a:"ww1-2",title:"The Somme, 1916",say:"On the fifteenth of September, 1916, during the Battle of the Somme, tanks went into battle for the first time. This photo shows a Mark One later that same month. Notice the steering wheels at the back, and the sloped frame on the roof to deflect grenades.",hold:1500,draw:WW1[1],pic:PIC_W2},
{a:"ww1-3",title:"Why tracks?",say:"Why tracks? A wheel presses its weight onto a small patch of ground, so in mud it sinks. A track spreads the same weight over a long strip, so the pressure drops. It's the same reason excavators and dozers run on tracks today. Drag to change the track length.",hold:1500,draw:WW1[2]},
{a:"ww1-4",title:"Slow, hot, and unstoppable",say:"The Mark One crawled at about six kilometres an hour, and its crew worked in heat, noise, and engine fumes. Many broke down. But they could cross trenches and barbed wire that stopped everything else, and warfare was never the same.",hold:1500,draw:WW1[3],pic:PIC_W4}
]};
