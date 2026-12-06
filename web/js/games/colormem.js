/* ============ COLOR MEMORY ============
   Watch the pads light up, then tap them in the same order. The pattern starts at 2 and grows to `steps`.
   A wrong tap just replays the current pattern. Every pad has its own shape and tone, not only a color. */
addGames('colormem',[
  {title:'Color memory: 4 steps',steps:4,pads:4,on:520,off:240},
  {title:'Color memory: 6 steps',steps:6,pads:4,on:440,off:200},
  {title:'Color memory: 8 steps',steps:8,pads:6,on:400,off:180},
  {title:'Color memory: 10 steps',steps:10,pads:6,on:340,off:160}]);
GAME_TYPES.colormem=ctx=>{
  const D=ctx.data,P=[['Red','#e5484d','●',262],['Blue','#3b82f6','▲',330],['Green','#22a861','■',392],['Yellow','#eab308','★',523],['Purple','#9d5cf0','◆',440],['Orange','#f2762e','✚',294]].slice(0,D.pads);
  ctx.body.innerHTML=`<div class="pads">${P.map((p,i)=>`<button class="pad" data-i="${i}" aria-label="${p[0]}" style="--c:${p[1]}">${p[2]}</button>`).join('')}</div>`;
  const pads=[...ctx.body.querySelectorAll('.pad')];let seq=[],len=2,at=0,turn=false,running=false;
  const flash=(i,ms)=>{pads[i].classList.add('lit');ctx.tone(P[i][3]);ctx.later(()=>pads[i].classList.remove('lit'),ms)};
  const reset=()=>{ctx.clear();pads.forEach(b=>b.classList.remove('lit'));turn=false;running=false;ctx.el.classList.remove('turn','won')};
  function show(){ctx.clear();pads.forEach(b=>b.classList.remove('lit'));turn=false;at=0;ctx.el.classList.remove('turn');ctx.say('Watch…');ctx.button('Show again',null,true);
    seq.slice(0,len).forEach((p,k)=>ctx.later(()=>flash(p,D.on),700+k*(D.on+D.off)));
    ctx.later(()=>{turn=true;ctx.el.classList.add('turn');ctx.say('Your turn');ctx.button('Show again',show)},700+len*(D.on+D.off))}
  function start(){reset();ctx.engage();running=true;len=2;
    /* never three of the same pad in a row */
    seq=[];while(seq.length<D.steps){const p=Math.floor(Math.random()*D.pads),n=seq.length;if(n>1&&seq[n-1]===p&&seq[n-2]===p)continue;seq.push(p)}
    show()}
  pads.forEach((b,i)=>onTap(b,()=>{if(!turn)return;ctx.engage();flash(i,220);
    if(i!==seq[at]){turn=false;ctx.el.classList.remove('turn');ctx.say('Not that one. Watch again.');ctx.button('Show again',null,true);ctx.later(show,900);return}
    if(++at<len)return;turn=false;ctx.el.classList.remove('turn');ctx.button('Show again',null,true);
    if(len===D.steps){running=false;ctx.win();ctx.say('Solved! Every color in order.');ctx.button('Play again',start);return}
    len++;ctx.say('Good. One more…');ctx.later(show,600)}));
  const idle=()=>{reset();ctx.say('Watch the pads, then tap them in order.');ctx.button('Start',start)};
  idle();
  return{start,stop:()=>{if(running)idle()},
    preview:s=>{reset();ctx.say(s==='idle'?'Watch the pads, then tap them in order.':'Not that one. Watch again.');ctx.button(s==='idle'?'Start':'Show again',null)}}};
