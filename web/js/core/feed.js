/* ============ FEED ============ */
const feed=document.getElementById('feed');
const items=[];let active=null,reelCount=0,sinceQuiz=0,sincePat=0,patN=0,sinceGame=0;const watched=[],quizzed=new Set();let sessRight=0,sessQ=0;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function bg(gid,alt){const c=GROUPS[gid].c;return`radial-gradient(120% 70% at ${alt?'15%':'85%'} 0%,${c[1]}d9,transparent 62%),radial-gradient(90% 60% at 50% 110%,${c[1]}55,transparent 70%),linear-gradient(165deg,${c[0]},#07080c 80%)`}

/* The feed is videos only, with a quick quiz after every 3 videos (about one you just watched)
   and a pattern breather every 6; a mind game every 8–10 videos. Which video comes next is decided by pickVideo() in algorithm.js. */
function nextItem(){
  if(sincePat>=6){sincePat=0;return{type:'pat',seed:(patN++*7919+Date.now())%100000}}
  if(sinceQuiz>=3){const cands=watched.slice(-6).filter(k=>!quizzed.has(k)&&RBYID[MOTIONS[k].quiz]);if(cands.length){sinceQuiz=0;const k=cands[Math.floor(Math.random()*cands.length)];quizzed.add(k);return{type:'quiz',data:RBYID[MOTIONS[k].quiz],vkey:k}}}
  if(sinceGame>=gameGap()){const g=pickGame(items.filter(i=>i.type==='game'&&!i.scored).map(i=>i.key));if(g){sinceGame=0;return{type:'game',key:g,why:'🧠 A mind game. Finish it and you’ll get more; skip it and you’ll get fewer.'}}}
  const p=pickVideo();recent.push(p.k);if(recent.length>30)recent.shift();
  reelCount++;sinceQuiz++;sincePat++;sinceGame++;return{type:'motion',key:p.k,why:p.why};
}
function append(n){for(let i=0;i<n;i++){const it=nextItem();it.acc=0;it.el=render(it);it.el._it=it;items.push(it);feed.appendChild(it.el);io.observe(it.el)}}

function render(it){
  if(it.type==='motion')return motionEl(it);
  if(it.type==='game')return gameEl(it);
  const el=document.createElement('section');el.className='reel '+it.type;
  if(it.type==='reel'){const r=it.data,T=TOP[r.t];
    el.innerHTML=`<div class="bgx" style="background:${bg(T.g[0],r.id.length%2)}"></div>
<div class="inner"><div class="chip">${T.e} ${esc(T.n)} <span class="tier">· ${TIERN[T.tier]}</span></div>
<div class="front" style="display:flex;flex-direction:column;gap:14px"><div class="big" aria-hidden="true">${T.e}</div><h2>${esc(r.h)}</h2><p class="body">${esc(r.b)}</p><div class="take"><b>Takeaway</b>${esc(r.k)}</div></div>
<div class="back"><div class="dlabel">📖 Deep dive</div><h2>${esc(r.h)}</h2><p class="body">${esc(r.d)}</p><div class="take"><b>Takeaway</b>${esc(r.k)}</div></div>
<button class="why">why this reel?</button></div>
<div class="rail"><button data-a="like" class="${S.liked.includes(r.id)?'on':''}"><span>❤️</span><i>Like</i></button><button data-a="save" class="${S.saved.includes(r.id)?'on':''}"><span>🔖</span><i>Save</i></button><button data-a="deep"><span>📖</span><i>Deep</i></button><button data-a="nope"><span>👎</span><i>Not for me</i></button></div>
<div class="hint">swipe up ↑</div>`;
    el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
      if(b.classList.contains('why')){toast(it.why);return}
      if(a==='like'){const on=toggleList(S.liked,r.id);b.classList.toggle('on',on);if(on&&!it.likedOnce){it.likedOnce=1;sig(r.t,1.5,0)}}
      if(a==='save'){const on=toggleList(S.saved,r.id);b.classList.toggle('on',on);if(on&&!it.savedOnce){it.savedOnce=1;sig(r.t,1.5,0)}toast(on?'Saved 🔖':'Removed from saved')}
      if(a==='deep'){el.classList.toggle('flipped');b.classList.toggle('on',el.classList.contains('flipped'));if(!it.flipOnce){it.flipOnce=1;sig(r.t,1,0)}}
      if(a==='nope'){it.nope=1;sig(r.t,0,2);rs(r.id).cool=Date.now()+30*DAY;save();toast('Got it — less of “'+TOP[r.t].n+'”');feed.scrollBy({top:innerHeight,behavior:'smooth'})}
      save()});
  }else if(it.type==='quiz'){const r=it.data,T=TOP[r.t];const opts=shuffle(r.o);
    el.innerHTML=`<div class="bgx" style="background:${bg('fun')}"></div><div class="inner"><div class="chip">🧩 Quick check · ${esc(T.n)}</div><h2>${esc(r.q)}</h2><div class="opts">${opts.map(o=>`<button class="opt">${esc(o)}</button>`).join('')}</div><p class="res"></p></div><div class="hint">answer, then swipe up ↑</div>`;
    el.querySelector('.opts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||it.done)return;it.done=1;const ok=b.textContent===r.o[0];
      el.querySelectorAll('.opt').forEach(x=>{if(x.textContent===r.o[0])x.classList.add('right')});
      const s=rs(it.vkey?vid(it.vkey):r.id);sessQ++;
      if(ok){sessRight++;S.stats.right++;sig(r.t,.3,0);s.due=0;el.querySelector('.res').textContent='✅ Nice! '+r.k}
      else{b.classList.add('wrong');S.stats.wrong++;s.due=Date.now()+10*60*1000;s.cool=0;el.querySelector('.res').textContent='❌ Not quite — this one will come back soon for review.'}
      save()});
  }else if(it.type==='pat'){it.n=patN;
    el.innerHTML=`<canvas aria-label="Animated pattern"></canvas><div class="inner"><div class="chip">✨ Breather · Pattern ${(it.seed%28)+1} of 28</div><p class="sub" style="color:#dfe3ee">Tap anywhere to play with it.</p></div><div class="hint">swipe up ↑</div>`;
    const cv=el.querySelector('canvas');cv.addEventListener('pointerdown',e=>{const rc=cv.getBoundingClientRect();it.ps=it.ps||{};it.ps.touch={x:e.clientX-rc.left,y:e.clientY-rc.top,t:performance.now()};touchNote(1-(e.clientY-rc.top)/rc.height)});
  }
  return el;
}
function toggleList(arr,id){const i=arr.indexOf(id);if(i>=0){arr.splice(i,1);return false}arr.push(id);return true}

/* enter / leave */
function enter(it){it.t0=performance.now();
  if(it.type==='reel'){if(it.visited&&!it.rewatch){it.rewatch=1;sig(it.data.t,1,0)}it.visited=1}
  if(it.type==='game')enterGame(it);
  if(it.type==='pat'){startPat(it);if(soundOn)startMusic(it.seed)}
  if(it.type==='motion'){startMotion(it);S.recent=(S.recent||[]).filter(k=>k!==it.key).concat(it.key).slice(-8);save()}
  const idx=items.indexOf(it);if(idx>=items.length-3)append(4);
}
function leave(it){if(it.t0==null)return;const dwell=(it.acc+(performance.now()-it.t0))/1000;it.acc=0;it.t0=null;
  if(it.type==='pat'){stopPat(it);stopMusic()}
  if(it.type==='game'){leaveGame(it,dwell);return}
  if(it.type==='motion'){stopMotion(it);scoreVideo(it,dwell);return}
  if(it.type!=='reel'||it.scored||it.nope)return;it.scored=1;
  const r=it.data,s=rs(r.id),now=Date.now();s.seen++;S.stats.seen++;
  if(dwell<2){s.skips++;sig(r.t,0,1);s.cool=now+(s.skips>=3?30:7)*DAY}
  else{watched.push(r.id);if(dwell<r.exp*.5){sig(r.t,0,.3);s.cool=now+3*DAY}else{sig(r.t,.5,0);if(dwell>r.exp*1.5)sig(r.t,.5,0);s.cool=now+4*DAY}}
  save();
}
/* Video signals: skip (<2 s) = less of this topic + cooldown; short look = slight minus;
   watched most or all = more of this topic. Coming back to a video later is a small plus. */
function scoreVideo(it,dwell){const M=MOTIONS[it.key],tp=M.topic,s=rs(vid(it.key)),now=Date.now();
  const done=it.m&&it.m.ended&&it.m.i===M.scenes.length-1,frac=dwell/(M._tot||60);
  if(it.scored){if(dwell>=2)sig(tp,.3,0);save();return}
  it.scored=1;s.seen++;S.stats.seen++;
  if(dwell<2&&!done){s.skips++;sig(tp,0,1);s.cool=now+(s.skips>=3?30:7)*DAY}
  else{watched.push(it.key);if(frac<.25&&!done){sig(tp,0,.3);s.cool=now+DAY}else{sig(tp,.5,0);if(done||frac>.8)sig(tp,.5,0);s.cool=now+3*DAY}}
  save()}
const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting&&e.intersectionRatio>=.6){const it=e.target._it;if(active===it)continue;if(active)leave(active);active=it;enter(it)}}},{root:feed,threshold:[.6]});
document.addEventListener('visibilitychange',()=>{if(!active)return;if(document.hidden){if(active.t0!=null){active.acc+=performance.now()-active.t0;active.t0=null}stopMusic();if(active.type==='game')active.api.stop();if(voiceOK)try{speechSynthesis.cancel()}catch(e){}
    /* leaving the app mid-video: pause through the player so it shows ▶ and resumes with one tap */
    const m=active.m;if(active.type==='motion'&&m&&m.i>=0&&!m.paused&&!(m.ended&&m.i===MOTIONS[active.key].scenes.length-1))togglePause(active);else try{AUD.pause()}catch(e){}}else{active.t0=performance.now();if(active.type==='pat'&&soundOn)startMusic(active.seed)}});
addEventListener('keydown',e=>{if(document.querySelector('.sheet.open'))return;if(e.key==='ArrowDown'||e.key==='j'){e.preventDefault();feed.scrollBy({top:innerHeight,behavior:'smooth'})}if(e.key==='ArrowUp'||e.key==='k'){e.preventDefault();feed.scrollBy({top:-innerHeight,behavior:'smooth'})}});
