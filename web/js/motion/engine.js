/* ============ MOTION ENGINE: playback, narration audio, scrubbing ============ */
/* Each video registers itself in MOTIONS from its file in js/scenes/. */
const MOTIONS={};
/* ---- LAYOUT ZONES ----
   header (topic chip + progress) · title (h2, the only title) · STAGE · caption (photo credit) · controls (never drawn into).
   Scenes draw in a fixed design space MV (400x700 for r-reels, 390x844 for the first videos), with w,h,s in design px and dpr=1.
   For each scene the engine measures the content's bounding box once (offscreen), then applies ONE uniform transform that
   fits that box into the stage, centred. The canvas is clipped to the stage. A scene may override the box with fit:[x,y,w,h]. */
const MV={w:400,h:700};
const refOf=key=>/^r\d{3}$/.test(key)?[400,700]:[390,844];
const sOf=(w,h)=>Math.min(w/400,h/700);
function measureScene(M,i,RW,RH){const sc=M.scenes[i];if(sc.fit)return{x:sc.fit[0],y:sc.fit[1],w:sc.fit[2],h:sc.fit[3]};if(sc.tpl)return{x:0,y:0,w:TPL.box[2],h:TPL.box[3]};
  const q=.5,cv=measureScene.cv||(measureScene.cv=document.createElement('canvas')),W=Math.round(RW*q),H=Math.round(RH*q);cv.width=W;cv.height=H;
  const c=cv.getContext('2d',{willReadFrequently:true}),d=M.dur[i]||8,st={dt:1/60},s=sOf(RW,RH);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const t of [.5,1.5,...Array.from({length:13},(_,k)=>d*(k+1)/13),d+.8]){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.setTransform(q,0,0,q,0,0);MV.w=RW;MV.h=RH;
    try{sc.draw(c,RW,RH,t,st,s,1)}catch(e){continue}
    const D=c.getImageData(0,0,W,H).data,rc=new Uint16Array(H),cc=new Uint16Array(W);for(let y=0;y<H;y++){const row=y*W*4;for(let x=0;x<W;x++)if(D[row+x*4+3]>24){rc[y]++;cc[x]++}}
    /* sparse rows/columns (stars, dust) are decoration, not content */
    for(let y=0;y<H;y++)if(rc[y]>=2){if(y<y0)y0=y;if(y>y1)y1=y}for(let x=0;x<W;x++)if(cc[x]>=2){if(x<x0)x0=x;if(x>x1)x1=x}}
  if(sc.pic&&PICS[sc.pic.n]){const r=picRect(RW,RH,sc.pic);x0=Math.min(x0,r.x*q);y0=Math.min(y0,r.y*q);x1=Math.max(x1,(r.x+r.W)*q);y1=Math.max(y1,(r.y+r.H)*q)}
  if(x1<x0)return{x:0,y:RH*.25,w:RW,h:RH*.55};
  const p=7;x0=Math.max(0,x0/q-p);y0=Math.max(0,y0/q-p);x1=Math.min(RW,x1/q+p);y1=Math.min(RH,y1/q+p);return{x:x0,y:y0,w:x1-x0,h:y1-y0}}
/* stage rect in CSS px, inside the reel element; stable for the whole video (title zone = tallest title of the video) */
function stageOf(it){const el=it.el,M=MOTIONS[it.key],h2=el.querySelector('.mhead h2'),bar=el.querySelector('.mbar'),cap=el.querySelector('.mcap');
  if(!it.titleH||it.titleW!==el.clientWidth){const keep=h2.textContent;let mx=0;M.scenes.forEach(sc=>{h2.textContent=sc.title;mx=Math.max(mx,h2.offsetHeight)});h2.textContent=keep;it.titleH=mx;it.titleW=el.clientWidth}
  const head=el.querySelector('.mhead'),top=head.offsetTop+h2.offsetTop+it.titleH+12,capH=28,bottom=bar.offsetTop-capH-6;
  cap.style.top=(bottom+4)+'px';return{x:0,y:top,w:el.clientWidth,h:Math.max(80,bottom-top)}}
function fitScene(it,i){const M=MOTIONS[it.key],[RW,RH]=refOf(it.key);M._box=M._box||[];if(!M._box[i])M._box[i]=measureScene(M,i,RW,RH);
  const B=M._box[i],S=stageOf(it),k=Math.min(S.w/B.w,S.h/B.h,1.6);
  it.fit={i,k,RW,RH,ox:S.x+(S.w-B.w*k)/2-B.x*k,oy:S.y+(S.h-B.h*k)/2-B.y*k,S,W:it.el.clientWidth,H:it.el.clientHeight};placePic(it,i);return it.fit}
function placePic(it,i){const f=it.fit,sc=MOTIONS[it.key].scenes[i],p=sc.pic,fig=it.el.querySelector('.mpic');if(!f||!p||fig.hidden)return;
  fig.style.left=(f.ox+p.box[0]*f.RW*f.k)+'px';fig.style.top=(f.oy+p.box[1]*f.RH*f.k)+'px';fig.style.width=(p.box[2]*f.RW*f.k)+'px';fig.style.height=(p.box[3]*f.RH*f.k)+'px'}
const AUD=new Audio();AUD.preload='auto';AUD.muted=!soundOn;let audOwner=null;
const fmt=x=>{x=Math.max(0,Math.round(x));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};
function mStarts(M){if(!M._st){let a=0;M._st=M.dur.map(d=>{const v=a;a+=d;return v});M._tot=a}return M._st}
function gTime(it){const M=MOTIONS[it.key],m=it.m,st=mStarts(M);if(m.i<0)return 0;const off=m.ended?M.dur[m.i]:(audOwner===it?(AUD.currentTime||0):(m.off||0));return st[m.i]+Math.min(off,M.dur[m.i])}
function seekMotion(it,g){const M=MOTIONS[it.key],st=mStarts(M);g=Math.max(0,Math.min(M._tot-.1,g));let i=0;while(i<st.length-1&&g>=st[i+1])i++;playMotion(it,i,g-st[i])}
function setPic(it,i){const M=MOTIONS[it.key],sc=M.scenes[i],el=it.el,f=el.querySelector('.mpic'),p=sc.pic,cap=el.querySelector('.mcap');const tp=sc.tpl?TPL.pics(sc).filter(n=>PICS[n]):[];el.classList.toggle('pscene',!!p||tp.length>0);
  if(!p){f.hidden=true;cap.textContent=tp.length?(new Set(tp.map(n=>PICS[n].credit)).size>1?'Pictures: ':'Photo: ')+[...new Set(tp.map(n=>PICS[n].credit))].join(' ; '):'';return}
  const im=f.querySelector('img');f.hidden=false;if(it.fit&&it.fit.i===i)placePic(it,i);
  if(!im.src.endsWith('img/'+p.n+'.jpg'))im.src='img/'+p.n+'.jpg';im.alt=sc.title;cap.textContent='Photo: '+PICS[p.n].credit;im.style.animation='none';void im.offsetWidth;im.style.animation=p.kb?`kb ${M.dur[i]+2}s ease-in-out forwards`:'none'}
function setSegs(it,i){it.el.querySelectorAll('.segs i').forEach((s,k)=>{s.className=k<i?'done':k===i?'now':''})}
function playMotion(it,i,off=0){const M=MOTIONS[it.key],m=it.m,tok=++m.tok,same=m.i===i,el=it.el;m.i=i;m.ended=false;m.paused=false;m.pend=false;m.off=off;m.t=off;if(!same)m.st={A2:m.st.A2};
  el.querySelector('.play').hidden=true;el.querySelector('.mbar').hidden=false;el.querySelector('[data-m=pp]').textContent='⏸';if(!same)setHead(it,i);else setSegs(it,i);setPic(it,i);
  const done=()=>{if(tok!==m.tok)return;m.ended=true;if(i<M.scenes.length-1)setTimeout(()=>{if(tok!==m.tok)return;if(m.paused){m.pend=true;return}playMotion(it,i+1)},M.scenes[i].hold||900);else{el.querySelectorAll('.segs i').forEach(s=>s.className='done');el.querySelector('[data-m=pp]').textContent='↺'}};
  if(M.audio){audOwner=it;AUD.onended=done;AUD.onerror=()=>{if(tok===m.tok)speak(M.scenes[i].say,done)};const src=`audio/${M.scenes[i].a||(M.audio+'-'+(i+1))}.mp3`;if(!AUD.src.endsWith(src))AUD.src=src;
    const go=()=>{if(tok!==m.tok)return;try{AUD.currentTime=off}catch(e){}const p=AUD.play();if(p&&p.catch)p.catch(()=>{if(tok===m.tok){m.paused=true;el.querySelector('.play').hidden=false}})};
    if(AUD.readyState>=1)go();else AUD.addEventListener('loadedmetadata',go,{once:true})}
  else speak(M.scenes[i].say,done)}
function togglePause(it){const M=MOTIONS[it.key],m=it.m,b=it.el.querySelector('[data-m=pp]');
  if(m.i<0||(m.ended&&m.i===M.scenes.length-1)){playMotion(it,0);return}
  if(m.paused){m.paused=false;b.textContent='⏸';if(m.pend)playMotion(it,m.i+1);else if(!m.ended){const p=AUD.play();if(p&&p.catch)p.catch(()=>{})}}
  else{m.paused=true;b.textContent='▶';try{AUD.pause()}catch(e){}}}
let voiceOK='speechSynthesis' in window,voice=null,motionUnlocked=false;
function pickVoice(){if(!voiceOK)return;const v=speechSynthesis.getVoices();voice=v.find(x=>/en-CA/i.test(x.lang))||v.find(x=>/en/i.test(x.lang)&&/google|natural|neural/i.test(x.name))||v.find(x=>/^en/i.test(x.lang))||null}
if(voiceOK){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function speak(text,done){const est=text.split(/\s+/).length/2.6*1000;let fired=false;const fin=()=>{if(!fired){fired=true;done()}};
  if(voiceOK&&soundOn){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);if(voice)u.voice=voice;u.rate=1.02;u.pitch=1.05;u.onend=fin;u.onerror=()=>setTimeout(fin,300);speechSynthesis.speak(u)}catch(e){}}
  setTimeout(fin,est+(voiceOK?5000:0))}
function motionEl(it){const M=MOTIONS[it.key],T=TOP[M.topic];mStarts(M);const el=document.createElement('section');el.className='reel motion';if(M.theme)el.dataset.theme=M.theme;
  el.innerHTML=`<div class="bgx" style="background:${bg(T.g[0])}"></div><figure class="mpic" hidden><img alt=""><figcaption></figcaption></figure><canvas aria-label="Animated lesson"></canvas>
<div class="mhead"><div class="segs">${M.scenes.map(()=>'<i></i>').join('')}</div><div class="chip">${T.e} ${esc(T.n)} <span class="tier">· Video</span> <span class="whyi" aria-label="Why this video?">ⓘ</span></div><h2></h2></div>
<div class="play"><button aria-label="Play">▶</button><p>Tap to play · turn your sound up</p></div>
<div class="mcap"></div><div class="mbar" hidden><input class="scrub" type="range" min="0" max="1000" step="1" value="0" aria-label="Timeline"><div class="mrow"><button data-m="back" aria-label="Back 5 seconds">« 5s</button><button data-m="pp" aria-label="Play or pause">⏸</button><button data-m="fwd" aria-label="Forward 5 seconds">5s »</button><span class="mrail"><button data-a="like" aria-label="Like" class="${S.liked.includes('m:'+it.key)?'on':''}">♥</button><button data-a="save" aria-label="Save" class="${S.saved.includes('m:'+it.key)?'on':''}">🔖</button></span><span class="mtime">0:00 / ${fmt(M._tot)}</span></div></div><div class="hint">swipe up ↑</div>`;
  it.m={i:-1,t:0,st:{},tok:0};
  el.querySelector('.play button').addEventListener('click',()=>{motionUnlocked=true;try{ensureAC();AC.resume()}catch(e){}if(it.m.i<0)playMotion(it,0);else seekMotion(it,gTime(it))});
  el.querySelector('.mrow').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.dataset.m)return;const a=b.dataset.m;if(a==='pp')togglePause(it);else seekMotion(it,gTime(it)+(a==='fwd'?5:-5))});
  el.querySelector('.mrail').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id='m:'+it.key;if(b.dataset.a==='like'){const on=toggleList(S.liked,id);b.classList.toggle('on',on);if(on)sig(M.topic,1.5,0)}else{const on=toggleList(S.saved,id);b.classList.toggle('on',on);if(on)sig(M.topic,1.5,0);toast(on?'Saved 🔖':'Removed from saved')}save()});
  const sc=el.querySelector('.scrub'),tm=el.querySelector('.mtime');
  sc.addEventListener('input',()=>{it.m.drag=true;tm.textContent=fmt(sc.value/1000*M._tot)+' / '+fmt(M._tot)});
  sc.addEventListener('change',()=>{it.m.drag=false;seekMotion(it,sc.value/1000*M._tot)});
  const cv=el.querySelector('canvas');const pos=e=>{const r=cv.getBoundingClientRect(),f=it.fit||{ox:0,oy:0,k:1};it.m.st.px=(e.clientX-r.left-f.ox)/f.k;it.m.st.py=(e.clientY-r.top-f.oy)/f.k};
  cv.addEventListener('pointerdown',e=>{it.m.st.down=true;it.m.st.touched=1;pos(e)});cv.addEventListener('pointermove',e=>{if(it.m.st.down)pos(e)});
  ['pointerup','pointercancel','pointerleave'].forEach(n=>cv.addEventListener(n,()=>{it.m.st.down=false}));
  el.querySelector('.mhead .chip').addEventListener('click',()=>toast(it.why||'🎬 Picked for you.'));
  setHead(it,0,true);setTimeout(()=>setPic(it,0),0);return el}
function setHead(it,i,instant){const M=MOTIONS[it.key],h=it.el?it.el.querySelector('.mhead h2'):null;
  const apply=()=>{const hh=(it.el||{}).querySelector?it.el.querySelector('.mhead h2'):null;if(hh){hh.textContent=M.scenes[i].title;hh.classList.remove('out')}};
  if(instant||!h){setTimeout(apply,0)}else{h.classList.add('out');setTimeout(apply,300)}
  if(it.el)setSegs(it,i)}
/* draw scene i of a video at its current time, fitted into the stage and clipped to it */
function drawMotion(it,c,i,dpr){const M=MOTIONS[it.key];let f=it.fit;if(!f||f.i!==i||f.W!==it.el.clientWidth||f.H!==it.el.clientHeight)f=fitScene(it,i);
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.save();c.beginPath();c.rect(f.S.x*dpr,f.S.y*dpr,f.S.w*dpr,f.S.h*dpr);c.clip();
  c.setTransform(dpr*f.k,0,0,dpr*f.k,dpr*f.ox,dpr*f.oy);MV.w=f.RW;MV.h=f.RH;
  const sc=M.scenes[i];if(sc.tpl){if(!it.pal)it.pal=TPL.palette(it.el);TPL.use(it.pal);TPL[sc.tpl](c,f.RW,f.RH,it.m.t,it.m.st,1,1,sc,M.dur[i])}
  else sc.draw(c,f.RW,f.RH,it.m.t,it.m.st,sOf(f.RW,f.RH),1);c.restore()}
function startMotion(it){const cv=it.el.querySelector('canvas'),c=cv.getContext('2d'),dpr=Math.min(3,devicePixelRatio||1),M=MOTIONS[it.key],sc=it.el.querySelector('.scrub'),tm=it.el.querySelector('.mtime');let last=performance.now();
  const frame=now=>{const w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    const dt=Math.min(50,now-last)/1000;last=now;if(!it.m.paused)it.m.t+=dt;it.m.st.dt=dt;const i=Math.max(0,it.m.i);
    drawMotion(it,c,i,dpr);
    if(!it.m.drag&&it.m.i>=0){const g=gTime(it);sc.value=Math.round(g/M._tot*1000);tm.textContent=fmt(g)+' / '+fmt(M._tot)}
    it.raf=requestAnimationFrame(frame)};
  it.raf=requestAnimationFrame(frame);if(it.m.i>=0)seekMotion(it,it.m.g||0);else if(motionUnlocked)playMotion(it,0)}
function stopMotion(it){cancelAnimationFrame(it.raf);if(it.m.i>=0)it.m.g=gTime(it);it.m.tok++;try{AUD.pause()}catch(e){}audOwner=null;if(voiceOK)try{speechSynthesis.cancel()}catch(e){}}
