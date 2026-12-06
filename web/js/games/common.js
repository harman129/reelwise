/* ============ MIND GAMES: shared helpers ============
   Each web/js/games/TYPE.js registers GAME_TYPES[TYPE]=ctx=>({start,stop,preview,enter?}) and its levels with addGames().
   A game screen uses the reel zones: heading (chip + title), stage, control bar in the safe zone. No scores or stats.
   Signals to the algorithm (topic 'games'): finish = up; quick skip or quitting = down. The next level of a
   type is offered only after the current one is solved. */
const GAMES={},GAME_TYPES={};
TOPICS.push(['games','Mind Games','P','🧠',['mind']]);TOP.games={id:'games',n:'Mind Games',tier:'P',e:'🧠',g:['mind']};
function addGames(type,list){list.forEach((d,i)=>{const id=type+'-'+(i+1);GAMES[id]={id,type,level:i+1,...d}})}
const gid=k=>'g:'+k;
/* videos between games: 8 when you finish them, up to 10 when you skip them */
const gameGap=()=>{const m=mean('games');return m>=.6?8:m>=.4?9:10};
/* next level of each type (easiest unsolved; once all are solved, the least played), one type at random */
function pickGame(queued){const now=Date.now(),by={};Object.values(GAMES).forEach(g=>(by[g.type]=by[g.type]||[]).push(g));
  const cands=[];for(const t in by){const L=by[t].sort((a,b)=>a.level-b.level);
    const g=L.find(x=>!rs(gid(x.id)).solved)||L.slice().sort((a,b)=>rs(gid(a.id)).seen-rs(gid(b.id)).seen)[0];
    if(rs(gid(g.id)).cool<=now&&!queued.includes(g.id))cands.push(g)}
  if(!cands.length)return null;const other=cands.filter(g=>g.type!==S.lastGame),P=other.length?other:cands;
  return P[Math.floor(Math.random()*P.length)].id}
function gameWon(it){const s=rs(gid(it.key));if(!it.scored){it.scored=1;s.seen++}s.solved=(s.solved||0)+1;s.skips=0;s.cool=Date.now()+7*DAY;sig('games',.5,0);save()}
function enterGame(it){S.lastGame=GAMES[it.key].type;save();if(it.api.enter)it.api.enter()}
function leaveGame(it,dwell){it.api.stop();if(it.scored)return;it.scored=1;const s=rs(gid(it.key)),now=Date.now();s.seen++;
  if(!it.engaged&&dwell<3){s.skips++;sig('games',0,1);s.cool=now+(s.skips>=3?30:7)*DAY}else{sig('games',0,.3);s.cool=now+DAY}
  save()}
function gameEl(it){const G=GAMES[it.key],el=document.createElement('section');el.className='reel game '+G.type;
  el.innerHTML=`<div class="bgx" style="background:${bg('mind')}"></div>
<div class="mhead"><div class="chip">🧠 Mind Games <span class="whyi" aria-label="Why this game?">ⓘ</span></div><h2>${esc(G.title)}</h2></div>
<div class="gstage"><p class="gmsg" role="status"></p><div class="gbody"></div></div>
<div class="gbar"><button class="gbtn"></button></div><div class="hint">swipe up ↑</div>`;
  const msg=el.querySelector('.gmsg'),btn=el.querySelector('.gbtn');let timers=[];
  const ctx={el,data:G,body:el.querySelector('.gbody'),btn,
    say:t=>{msg.textContent=t},
    button:(label,fn,off)=>{btn.textContent=label;btn.onclick=fn||null;btn.disabled=!!off},
    later:(fn,ms)=>timers.push(setTimeout(fn,ms)),
    clear:()=>{timers.forEach(clearTimeout);timers=[]},
    engage:()=>{it.engaged=true},
    win:()=>{el.classList.add('won');gameWon(it)},
    tone:f=>{if(AC&&soundOn)note(f,AC.currentTime,.35,'sine',.3)}};
  el.querySelector('.chip').addEventListener('click',()=>toast(it.why||'🧠 A short game between videos.'));
  it.api=GAME_TYPES[G.type](ctx);return el}
/* a tap that also works after a long press, and is dropped when the finger moves (feed swipe) */
function onTap(el,fn){let p=null;el.addEventListener('pointerdown',e=>{p=[e.clientX,e.clientY,e.pointerId]});
  el.addEventListener('pointercancel',()=>{p=null});
  el.addEventListener('pointerup',e=>{if(p&&p[2]===e.pointerId&&Math.hypot(e.clientX-p[0],e.clientY-p[1])<12)fn(e);p=null});
  el.addEventListener('click',e=>{if(e.detail===0)fn(e)}); /* keyboard */
  el.addEventListener('contextmenu',e=>e.preventDefault())}
