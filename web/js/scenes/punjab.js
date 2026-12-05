/* ===== PUNJAB (parchment) ===== */
const INK='#3b2a1a',RIV='#2f6f9c',PIC_P1={n:'punjab-map',box:[.04,.2,.92,.32],kb:1},PIC_P2={n:'punjab-harappa',box:[.03,.24,.94,.46]};
function fiveRivers(c,x0,y0,W,H,s,t){const P=(fx,fy)=>[x0+fx*W,y0+fy*H];
  const R=[['Jhelum',[[.12,.0],[.2,.3],[.3,.52]]],['Chenab',[[.3,.0],[.32,.3],[.3,.52],[.42,.78],[.5,.9]]],['Ravi',[[.5,.0],[.48,.35],[.38,.66]]],['Beas',[[.72,.0],[.7,.28],[.66,.45]]],['Sutlej',[[.9,.0],[.84,.3],[.66,.45],[.56,.75],[.5,.9]]]];
  R.forEach(([n,pts],i)=>{const q=pts.map(([a,b])=>P(a,b));c.strokeStyle=RIV;c.lineWidth=3.5*s;c.lineCap='round';c.lineJoin='round';c.beginPath();q.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
    c.setLineDash([3*s,9*s]);c.lineDashOffset=-t*20*s;c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.5*s;c.stroke();c.setLineDash([]);label(c,n,q[0][0],q[0][1]-10*s,12*s,INK)});
  const ind=[P(.5,.9),P(.36,1.0)];c.strokeStyle='#1f4e75';c.lineWidth=6*s;c.beginPath();c.moveTo(ind[0][0],ind[0][1]);c.lineTo(ind[1][0],ind[1][1]);c.stroke();label(c,'→ Indus',ind[1][0]-34*s,ind[1][1],12*s,INK);
  label(c,'N ↑',x0-10*s,y0+H*.2,11*s,INK,'right')}
const PUN=[
 function(c,w,h,t,st,s){if(t>2.5){c.globalAlpha=clamp((t-2.5)/.8,0,1);fiveRivers(c,w*.14,h*.58,w*.72,h*.2,s,t);label(c,'simplified diagram (not to scale)',w*.5,h*.83,10.5*s,'#6b5640');c.globalAlpha=1}label(c,'map: Edinburgh, 1859',w*.5,h*.545,11*s,'#6b5640')},
 function(c,w,h,t,st,s){callouts(c,w,h,t+1,s,PIC_P2,[[.27,.45,'brick well',.2,.76],[.55,.87,'drain channel',.7,.78]],'#8b2d1a');note2(c,'Harappa, Punjab (Pakistan) · c. 2600–1900 BCE',w*.5,h*.84,11*s,INK)},
 function(c,w,h,t,st,s){const E=[['c. 2600 BCE','Harappa flourishes on the Ravi'],['326 BCE','Alexander fights Porus on the Jhelum'],['1500s–1700s','Mughals rule from Lahore'],['1799','Ranjit Singh takes Lahore'],['1849','British annex Punjab'],['1947','Partition']];
   const x=w*.2,y0=h*.27,dy=h*.085;c.strokeStyle=INK;c.lineWidth=2.5*s;c.beginPath();c.moveTo(x,y0-10*s);c.lineTo(x,y0+dy*5+10*s);c.stroke();
   E.forEach(([d,txt],i)=>{const a=clamp((t-.5-i*2.6)/.6,0,1);if(a<=0)return;c.globalAlpha=a;const y=y0+i*dy;c.fillStyle=i===3?'#8b2d1a':INK;c.beginPath();c.arc(x,y,7*s,0,7);c.fill();label(c,d,x+16*s,y-9*s,13*s,i===3?'#8b2d1a':INK,'left');label(c,txt,x+16*s,y+9*s,12.5*s,'#5a4632','left');c.globalAlpha=1})},
 function(c,w,h,t,st,s){const x=w*.5,top=h*.28,bot=h*.68;c.fillStyle='rgba(59,42,26,.08)';c.fillRect(w*.08,top,w*.84,bot-top);c.strokeStyle='#8b2d1a';c.lineWidth=3*s;c.setLineDash([10*s,7*s]);const a=clamp(t/2.5,0,1);c.beginPath();c.moveTo(x,top);c.lineTo(x+8*s,top+(bot-top)*.5*a);c.lineTo(x-6*s,top+(bot-top)*a);c.stroke();c.setLineDash([]);
   label(c,'Punjab, Pakistan',w*.29,top+18*s,13*s,INK);label(c,'Punjab, India',w*.71,top+18*s,13*s,INK);label(c,'border, 1947 (schematic)',x,bot+16*s,11*s,'#8b2d1a');
   if(t>2.5)for(let i=0;i<26;i++){const f=((t*.25+i*.137)%1),y=top+30*s+((i*37)%100)/100*(bot-top-50*s),dir=i%2?1:-1,xx=x+dir*(-90*s+f*180*s);c.fillStyle=dir>0?'#2f6f9c':'#8b2d1a';c.globalAlpha=Math.sin(f*Math.PI);c.beginPath();c.arc(xx,y,3.2*s,0,7);c.fill()}c.globalAlpha=1;
   label(c,'millions crossed in both directions',w*.5,bot+40*s,14*s,INK)}
];

/* ----- scene list: titles, narration, timings ----- */
MOTIONS.punjab={topic:'punjab',quiz:'punjab-1',voice:'af_heart',theme:'parch',audio:'punjab',dur:[16.35, 12.53, 20.19, 16.61],scenes:[
{a:"punjab-1",title:"Five waters",say:"Punjab means five waters, from the Persian words panj, five, and ab, water. On this map printed in 1859, you can follow them: the Jhelum, the Chenab, the Ravi, the Beas, and the Sutlej, all flowing southwest to join the Indus.",hold:1500,draw:PUN[0],pic:PIC_P1},
{a:"punjab-2",title:"One of the first cities",say:"About forty five hundred years ago, one of the world's first great cities, Harappa, grew up beside the Ravi river. It had planned streets, brick houses, and covered drains, long before most of the world had cities at all.",hold:1500,draw:PUN[1],pic:PIC_P2},
{a:"punjab-3",title:"A crossroads of empires",say:"Rich land made Punjab a crossroads. Alexander the Great fought King Porus on the Jhelum river in 326 BCE. The Mughals ruled from Lahore. Then Maharaja Ranjit Singh's Sikh Empire held Punjab from 1799, until the British annexed it in 1849.",hold:1500,draw:PUN[2]},
{a:"punjab-4",title:"1947: Partition",say:"In 1947, the new border between India and Pakistan was drawn right through Punjab. Millions of people crossed it in both directions, in one of the largest migrations in history. Today there is a Punjab in India, and a Punjab in Pakistan.",hold:1500,draw:PUN[3]}
]};
