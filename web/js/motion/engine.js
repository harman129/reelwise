/* ============ MOTION ENGINE: playback, narration audio, scrubbing ============ */
/* Each video registers itself in MOTIONS from its file in js/scenes/. */
const MOTIONS={};
const AUD=new Audio();AUD.preload='auto';AUD.muted=!soundOn;let audOwner=null;
const fmt=x=>{x=Math.max(0,Math.round(x));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')};
function mStarts(M){if(!M._st){let a=0;M._st=M.dur.map(d=>{const v=a;a+=d;return v});M._tot=a}return M._st}
function gTime(it){const M=MOTIONS[it.key],m=it.m,st=mStarts(M);if(m.i<0)return 0;const off=m.ended?M.dur[m.i]:(audOwner===it?(AUD.currentTime||0):(m.off||0));return st[m.i]+Math.min(off,M.dur[m.i])}
function seekMotion(it,g){const M=MOTIONS[it.key],st=mStarts(M);g=Math.max(0,Math.min(M._tot-.1,g));let i=0;while(i<st.length-1&&g>=st[i+1])i++;playMotion(it,i,g-st[i])}
function setPic(it,i){const M=MOTIONS[it.key],sc=M.scenes[i],el=it.el,f=el.querySelector('.mpic'),p=sc.pic;el.classList.toggle('pscene',!!p);if(!p){f.hidden=true;return}
  const im=f.querySelector('img');f.hidden=false;f.style.left=p.box[0]*100+'%';f.style.top=p.box[1]*100+'%';f.style.width=p.box[2]*100+'%';f.style.height=p.box[3]*100+'%';
  if(!im.src.endsWith('img/'+p.n+'.jpg'))im.src='img/'+p.n+'.jpg';im.alt=sc.title;f.querySelector('figcaption').textContent=PICS[p.n].credit;im.style.animation='none';void im.offsetWidth;im.style.animation=p.kb?`kb ${M.dur[i]+2}s ease-in-out forwards`:'none'}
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
<div class="mbar" hidden><input class="scrub" type="range" min="0" max="1000" step="1" value="0" aria-label="Timeline"><div class="mrow"><button data-m="back" aria-label="Back 5 seconds">« 5s</button><button data-m="pp" aria-label="Play or pause">⏸</button><button data-m="fwd" aria-label="Forward 5 seconds">5s »</button><span class="mrail"><button data-a="like" aria-label="Like" class="${S.liked.includes('m:'+it.key)?'on':''}">♥</button><button data-a="save" aria-label="Save" class="${S.saved.includes('m:'+it.key)?'on':''}">🔖</button></span><span class="mtime">0:00 / ${fmt(M._tot)}</span></div></div><div class="hint">swipe up ↑</div>`;
  it.m={i:-1,t:0,st:{},tok:0};
  el.querySelector('.play button').addEventListener('click',()=>{motionUnlocked=true;try{ensureAC();AC.resume()}catch(e){}if(it.m.i<0)playMotion(it,0);else seekMotion(it,gTime(it))});
  el.querySelector('.mrow').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.dataset.m)return;const a=b.dataset.m;if(a==='pp')togglePause(it);else seekMotion(it,gTime(it)+(a==='fwd'?5:-5))});
  el.querySelector('.mrail').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const id='m:'+it.key;if(b.dataset.a==='like'){const on=toggleList(S.liked,id);b.classList.toggle('on',on);if(on)sig(M.topic,1.5,0)}else{const on=toggleList(S.saved,id);b.classList.toggle('on',on);if(on)sig(M.topic,1.5,0);toast(on?'Saved 🔖':'Removed from saved')}save()});
  const sc=el.querySelector('.scrub'),tm=el.querySelector('.mtime');
  sc.addEventListener('input',()=>{it.m.drag=true;tm.textContent=fmt(sc.value/1000*M._tot)+' / '+fmt(M._tot)});
  sc.addEventListener('change',()=>{it.m.drag=false;seekMotion(it,sc.value/1000*M._tot)});
  const cv=el.querySelector('canvas');const pos=e=>{const r=cv.getBoundingClientRect();it.m.st.px=e.clientX-r.left;it.m.st.py=e.clientY-r.top};
  cv.addEventListener('pointerdown',e=>{it.m.st.down=true;it.m.st.touched=1;pos(e)});cv.addEventListener('pointermove',e=>{if(it.m.st.down)pos(e)});
  ['pointerup','pointercancel','pointerleave'].forEach(n=>cv.addEventListener(n,()=>{it.m.st.down=false}));
  el.querySelector('.mhead .chip').addEventListener('click',()=>toast(it.why||'🎬 Picked for you.'));
  setHead(it,0,true);setTimeout(()=>setPic(it,0),0);return el}
function setHead(it,i,instant){const M=MOTIONS[it.key],h=it.el?it.el.querySelector('.mhead h2'):null;
  const apply=()=>{const hh=(it.el||{}).querySelector?it.el.querySelector('.mhead h2'):null;if(hh){hh.textContent=M.scenes[i].title;hh.classList.remove('out')}};
  if(instant||!h){setTimeout(apply,0)}else{h.classList.add('out');setTimeout(apply,300)}
  if(it.el)setSegs(it,i)}
function startMotion(it){const cv=it.el.querySelector('canvas'),c=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),M=MOTIONS[it.key],sc=it.el.querySelector('.scrub'),tm=it.el.querySelector('.mtime');let last=performance.now();
  const frame=now=>{const w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    const dt=Math.min(50,now-last)/1000;last=now;if(!it.m.paused)it.m.t+=dt;it.m.st.dt=dt;c.clearRect(0,0,w,h);const s=Math.min(w/400,h/700);
    M.scenes[Math.max(0,it.m.i)].draw(c,w,h,it.m.t,it.m.st,s,dpr);
    if(!it.m.drag&&it.m.i>=0){const g=gTime(it);sc.value=Math.round(g/M._tot*1000);tm.textContent=fmt(g)+' / '+fmt(M._tot)}
    it.raf=requestAnimationFrame(frame)};
  it.raf=requestAnimationFrame(frame);if(it.m.i>=0)seekMotion(it,it.m.g||0);else if(motionUnlocked)playMotion(it,0)}
function stopMotion(it){cancelAnimationFrame(it.raf);if(it.m.i>=0)it.m.g=gTime(it);it.m.tok++;try{AUD.pause()}catch(e){}audOwner=null;if(voiceOK)try{speechSynthesis.cancel()}catch(e){}}
