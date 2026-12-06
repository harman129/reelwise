/* ============ SCHULTE TABLE ============
   Tap the numbers in order, 1 to n². The numbers stay hidden until Start, and found cells are not marked
   (that is the exercise). A wrong tap only flashes. A level with `limit` (seconds) shows a draining bar. */
addGames('schulte',[
  {title:'Schulte table 3x3',n:3},
  {title:'Schulte table 4x4',n:4},
  {title:'Schulte table 5x5',n:5},
  {title:'Schulte table 5x5 timed',n:5,limit:60}]);
GAME_TYPES.schulte=ctx=>{
  const D=ctx.data,N=D.n*D.n;
  ctx.body.innerHTML=`<div class="sch">${D.limit?`<div class="stime" aria-hidden="true"><i style="animation-duration:${D.limit}s"></i></div>`:''}
<div class="schg" style="--n:${D.n}">${'<button class="schc"></button>'.repeat(N)}</div></div>`;
  const box=ctx.body.firstChild,cells=[...box.querySelectorAll('.schc')];let next=1,running=false;
  const intro=`Tap 1 to ${N} in order${D.limit?` within ${D.limit} seconds`:''}.`;
  const fill=nums=>cells.forEach((c,i)=>{c.textContent=nums?nums[i]:'';c.classList.remove('hit','miss')});
  const shuffled=()=>{const a=Array.from({length:N},(_,i)=>i+1);for(let i=N-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const reset=()=>{ctx.clear();running=false;next=1;box.classList.remove('run');ctx.el.classList.remove('won')};
  function idle(text){reset();fill();ctx.say(text||intro);ctx.button('Start',start)}
  function start(){reset();ctx.engage();running=true;fill(shuffled());ctx.say('Find 1');ctx.button('New grid',start);
    if(D.limit){void box.offsetWidth;box.classList.add('run');ctx.later(()=>idle("Time's up. Try a new grid."),D.limit*1000)}}
  const flash=(c,k)=>{c.classList.remove('hit','miss');void c.offsetWidth;c.classList.add(k)};
  cells.forEach(c=>onTap(c,()=>{if(!running)return;ctx.engage();
    if(+c.textContent!==next)return flash(c,'miss');
    flash(c,'hit');
    if(next<N)return ctx.say('Find '+ ++next);
    ctx.clear();running=false;box.classList.remove('run');box.classList.add('done');ctx.win();ctx.say('Solved! All in order.');ctx.button('Play again',()=>{box.classList.remove('done');start()})}));
  idle();
  return{start,stop:()=>{if(running)idle()},
    preview:s=>{reset();fill(s==='idle'?null:shuffled());ctx.say(s==='idle'?intro:'Find 1');ctx.button(s==='idle'?'Start':'New grid',null)}}};
