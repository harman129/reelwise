/* ===== AI: learning by walking downhill (neon) ===== */
(()=>{
const PK='#ff2d95',CYN='#00e5ff',YL='#fff04d',WH='#ffffff';
const P1={n:'ai-perceptron',box:[.03,.3,.94,.38],kb:1};
const rnd=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const PTS=Array.from({length:14},(_,i)=>{const x=-1+2*i/13;return[x,.55*x+.15+(rnd(i)-.5)*.5]});
const LR=[.06,.3,.85,1.04],LRN=['slow crawl','just right','overshoots, then settles','overshoots and blows up'];
const D=[
 /* 1 · Mark I Perceptron */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P1,[[.24,.4,'camera “eye”: a grid of 400 light cells',.42,.735]],YL);
   label(c,'Mark I Perceptron · Cornell, around 1960',w*.5,h*.785,12*s,'#f5d0fe')},
 /* 2 · guess, measure the miss */
 function(c,w,h,t,st,s){const k=1-Math.exp(-Math.max(0,t-2)/3.5),p=lerp(.3,.96,k),loss=-Math.log(p);
   const ix=w*.14,iy=h*.47,px=6*s,CAT=['0100010','0111110','1101011','1111111','0111110','0011100'];
   CAT.forEach((r,j)=>[...r].forEach((b,i)=>{c.fillStyle=b==='1'?'#f5d0fe':'rgba(255,255,255,.08)';c.fillRect(ix-21*s+i*px,iy-18*s+j*px,px-1,px-1)}));label(c,'input',ix,iy+34*s,11*s,'#f5d0fe');
   const L=[[w*.32,4],[w*.52,5],[w*.72,2]],pos=(li,i)=>{const [x,n]=L[li];return[x,iy+(i-(n-1)/2)*40*s]};
   for(let li=0;li<2;li++)for(let i=0;i<L[li][1];i++)for(let j=0;j<L[li+1][1];j++){const a=pos(li,i),b=pos(li+1,j),wv=Math.sin(i*3.1+j*1.7+li+t*.8*(1-k)+k*2.3);c.strokeStyle=wv>0?`rgba(0,229,255,${.25+.5*Math.abs(wv)})`:`rgba(255,45,149,${.25+.5*Math.abs(wv)})`;c.lineWidth=(1+2.5*Math.abs(wv))*s;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
   for(let i=0;i<4;i++){const a=pos(0,i);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1*s;c.beginPath();c.moveTo(ix+22*s,iy);c.lineTo(a[0],a[1]);c.stroke()}
   L.forEach(([x,n],li)=>{for(let i=0;i<n;i++){const [X,Y]=pos(li,i);c.fillStyle='#1a0530';c.beginPath();c.arc(X,Y,10*s,0,7);c.fill();c.strokeStyle=WH;c.lineWidth=2*s;c.stroke()}});
   const ox=w*.82;[['cat',p],['dog',1-p]].forEach(([n,v],i)=>{const [X,Y]=pos(2,i);label(c,n,ox,Y-8*s,12*s,WH,'left');c.fillStyle='rgba(255,255,255,.12)';c.fillRect(ox,Y+2*s,w*.15,8*s);c.fillStyle=i?PK:CYN;c.fillRect(ox,Y+2*s,w*.15*v,8*s);label(c,Math.round(v*100)+'%',ox+w*.15,Y-8*s,11*s,WH,'right')});
   label(c,'answer: cat',w*.5,h*.63,13*s,'#f5d0fe');
   label(c,'loss',w*.12,h*.68,13*s,YL,'left');c.fillStyle='rgba(255,255,255,.12)';c.fillRect(w*.24,h*.672,w*.5,14*s);c.fillStyle=YL;c.fillRect(w*.24,h*.672,w*.5*clamp(loss/1.3,0,1),14*s);label(c,loss.toFixed(2),w*.78,h*.68,13*s,YL,'left');
   label(c,'loss = one number for how wrong the guess was',w*.5,h*.725,12.5*s,WH);label(c,k>.6?'weights nudged → loss shrinking':'random weights → bad guess',w*.5,h*.76,12*s,k>.6?CYN:PK)},
 /* 3 · the loss valley (interactive learning rate) */
 function(c,w,h,t,st,s,dpr){let lr;if(st.touched)lr=lerp(.02,1.1,dragV(st,w,dpr,.3));else{const run=Math.floor(t/6.5)%4;lr=LR[run]}
   if(st.lr!==lr||st.run==null||t-st.t0>6.5||t<st.t0){st.lr=lr;st.t0=Math.floor(t/6.5)*6.5;if(st.touched)st.t0=t;st.run=1}
   const n=Math.min(14,Math.floor((t-st.t0)/.42)),xs=[-1.25];for(let i=0;i<n;i++){const x=xs[xs.length-1];xs.push(x-lr*2*x);if(Math.abs(xs[xs.length-1])>2.2)break}
   const cx=w*.5,by=h*.64,sx=w*.3,sy=h*.2,P=x=>[cx+x*sx,by-Math.min(x*x,2.6)/1.6*sy];
   c.strokeStyle=CYN;c.lineWidth=3*s;c.beginPath();for(let x=-1.6;x<=1.6;x+=.04){const q=P(x);x<-1.59?c.moveTo(q[0],q[1]):c.lineTo(q[0],q[1])}c.stroke();
   for(let i=1;i<xs.length;i++){const a=P(clamp(xs[i-1],-1.6,1.6)),b=P(clamp(xs[i],-1.6,1.6));c.strokeStyle='rgba(255,240,77,.55)';c.lineWidth=1.5*s;c.setLineDash([4*s,4*s]);c.beginPath();c.moveTo(a[0],a[1]-8*s);c.quadraticCurveTo((a[0]+b[0])/2,Math.min(a[1],b[1])-40*s,b[0],b[1]-8*s);c.stroke();c.setLineDash([])}
   const x=clamp(xs[xs.length-1],-1.6,1.6),q=P(x);c.fillStyle=PK;c.shadowColor=PK;c.shadowBlur=14*s;c.beginPath();c.arc(q[0],q[1]-8*s,8*s,0,7);c.fill();c.shadowBlur=0;
   label(c,'lowest loss',cx,by+22*s,11*s,'#f5d0fe');label(c,'loss ↑',w*.05,h*.34,12*s,CYN,'left');label(c,'← one weight →',cx,by+40*s,11*s,'rgba(255,255,255,.55)');
   const nm=lr<.15?LRN[0]:lr<.5?LRN[1]:lr<=1?LRN[2]:LRN[3];
   label(c,`learning rate ${lr.toFixed(2)}: ${nm}`,w*.5,h*.725,15*s,lr>1?PK:YL);label(c,'step size = learning rate × slope',w*.5,h*.76,12*s,WH);label(c,'↔ drag to change the learning rate',w*.5,h*.79,11*s,'rgba(255,255,255,.6)')},
 /* 4 · live line fit */
 function(c,w,h,t,st,s){if(st.m==null||st.n>=240){st.m=-.9;st.b=.7;st.n=0;st.acc=0;st.hist=[]}st.acc+=st.dt||0;
   while(st.acc>.05&&st.n<240){st.acc-=.05;let gm=0,gb=0;for(const[x,y]of PTS){const e=st.m*x+st.b-y;gm+=2*e*x/PTS.length;gb+=2*e/PTS.length}st.m-=.05*gm;st.b-=.05*gb;st.n++;let L=0;for(const[x,y]of PTS)L+=(st.m*x+st.b-y)**2;st.hist.push(L/PTS.length)}
   const cx=w*.5,cy=h*.46,S=w*.36,P=(x,y)=>[cx+x*S,cy-y*S*.62];
   c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1*s;c.strokeRect(cx-S*1.05,cy-S*.62*1.2,S*2.1,S*.62*2.4);
   for(const[x,y]of PTS){const q=P(x,y),f=P(x,st.m*x+st.b);c.strokeStyle='rgba(255,45,149,.6)';c.lineWidth=1.5*s;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(f[0],f[1]);c.stroke();c.fillStyle=WH;c.beginPath();c.arc(q[0],q[1],4.5*s,0,7);c.fill()}
   const a=P(-1.05,-1.05*st.m+st.b),b=P(1.05,1.05*st.m+st.b);c.strokeStyle=YL;c.lineWidth=3.5*s;c.shadowColor=YL;c.shadowBlur=10*s;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.shadowBlur=0;
   const L=st.hist.length?st.hist[st.hist.length-1]:0,gx=w*.12,gy=h*.7,gw=w*.76,gh=h*.06;c.strokeStyle='rgba(255,255,255,.3)';c.strokeRect(gx,gy-gh,gw,gh);c.strokeStyle=CYN;c.lineWidth=2*s;c.beginPath();st.hist.forEach((v,i)=>{const X=gx+i/240*gw,Y=gy-clamp(v/st.hist[0],0,1)*gh;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke();
   label(c,`step ${st.n} · loss ${L.toFixed(3)}`,w*.5,h*.6,14*s,WH);label(c,'pink lines = errors · loss = their average squared size',w*.5,h*.735,11.5*s,'#f5d0fe');label(c,'real gradient descent, running live',w*.5,h*.765,12*s,CYN)},
 /* 5 · next-word prediction */
 function(c,w,h,t,st,s){const W=[['mat',.41],['floor',.18],['sofa',.11],['bed',.08],['roof',.05]],ph=t%9,g=clamp((ph-.8)/1.5,0,1),pick=ph>4;
   label(c,'“The cat sat on the …”',w*.5,h*.36,19*s,WH);
   W.forEach(([wd,p],i)=>{const y=h*.42+i*h*.05,bw=w*.55*p/.41*g;label(c,wd,w*.26,y,14*s,i===0&&pick?YL:WH,'right');c.fillStyle=i===0&&pick?YL:i%2?PK:CYN;rr(c,w*.29,y-9*s,Math.max(1,bw),18*s,5*s);c.fill();if(g>.9)label(c,Math.round(p*100)+'%',w*.29+bw+8*s,y,12*s,WH,'left')});
   if(pick)label(c,'“The cat sat on the mat.”',w*.5,h*.69,17*s,YL);
   label(c,'predict the next word, check, adjust the weights, repeat',w*.5,h*.735,12*s,'#f5d0fe');label(c,'illustrative probabilities',w*.5,h*.765,11*s,'rgba(255,255,255,.55)')}
];
MOTIONS.ai={topic:'ai',quiz:'ai-1',voice:'af_bella',theme:'neon',audio:'ai',dur:[18.39, 15.77, 15.36, 16.23, 15.19],scenes:[
{title:"A machine that learns",say:"In 1958, psychologist Frank Rosenblatt described the perceptron: a machine that learned from examples, instead of following rules someone wrote for it. This is the Mark One, which used a camera eye to learn to tell simple shapes apart. Today's AI learns in much the same way.",hold:1500,draw:D[0],pic:P1},
{title:"Guess, then measure the miss",say:"A neural network starts with random weights, so its first guesses are nonsense. Shown a cat, it might say seventy percent dog. We measure how wrong it was with a single number, called the loss. Training means turning that loss down, one small nudge at a time.",hold:1500,draw:D[1]},
{title:"Walking downhill",say:"Picture the loss as a valley. Calculus tells each weight which way is downhill, and the model takes a step. The step size is called the learning rate. Too small, and it crawls. Too big, and it overshoots, or even bounces right out. Drag to try it.",hold:1500,draw:D[2]},
{title:"Watch it learn",say:"Here's real training, running live. The line starts in a bad spot. After each step, it moves a little to shrink its errors to the dots. Repeat a couple of hundred times, and it settles on the best fit. Big models do exactly this, with billions of weights.",hold:1500,draw:D[3]},
{title:"Predicting the next word",say:"Large language models are trained the same way, on a simple task: predict the next word, across huge amounts of text. Every wrong guess nudges the weights. Repeat that trillions of times, and the model picks up grammar, facts, and patterns.",hold:1500,draw:D[4]}
]};
})();
