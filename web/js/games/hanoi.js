/* ============ TOWER OF HANOI ============
   Move the whole tower to the green peg, one disc at a time, never a bigger disc on a smaller one.
   Tap a peg to lift its top disc and tap another to put it down, or drag it there. */
addGames('hanoi',[3,4,5,6].map(n=>({title:`Tower of Hanoi: ${n} discs`,discs:n})));
GAME_TYPES.hanoi=ctx=>{
  const N=ctx.data.discs,NAMES=['Left','Middle','Right'],COL=['#e5484d','#f2762e','#eab308','#22a861','#3b82f6','#9d5cf0'];
  const help='Move the tower to the green peg. Never big on small.';
  ctx.body.innerHTML=`<div class="hboard">${NAMES.map((n,i)=>`<button class="peg${i===2?' goal':''}" data-i="${i}"></button>`).join('')}</div>`;
  const board=ctx.body.firstChild,pegs=[...board.children];
  let T,sel=-1,done=false,p=null;
  function draw(){pegs.forEach((el,i)=>{
    el.innerHTML=T[i].map(d=>`<span class="disc" data-d="${d}" style="width:${38+60*(d-1)/5}%;--c:${COL[d-1]}"></span>`).join('');
    el.classList.toggle('sel',i===sel);
    el.setAttribute('aria-label',`${NAMES[i]} peg${i===2?' (goal)':''}: ${T[i].length?'discs '+T[i].join(', ')+' from the bottom':'empty'}`)})}
  function move(a,b){sel=-1;const d=T[a][T[a].length-1],under=T[b][T[b].length-1];
    if(a===b){draw();return}
    if(under<d){draw();ctx.say('A bigger disc cannot go on a smaller one.');return}
    ctx.engage();T[b].push(T[a].pop());draw();ctx.button('Restart',reset);
    if(T[2].length===N){done=true;ctx.win();ctx.say('Solved! The whole tower moved.');ctx.button('Play again',reset)}
    else ctx.say(help)}
  function tap(i){if(done)return;
    if(sel>=0)return move(sel,i);
    if(T[i].length){ctx.engage();sel=i;draw();ctx.say(help)}}
  const drop=()=>{p=null;const d=board.querySelector('.drag');if(d){d.classList.remove('drag');d.style.transform=''}};
  const pegAt=t=>{const el=t&&t.closest('.peg');return el&&pegs.includes(el)?+el.dataset.i:-1};
  board.addEventListener('pointerdown',e=>{drop();const i=pegAt(e.target);if(i>=0)p={x:e.clientX,y:e.clientY,id:e.pointerId,i,moved:false}});
  board.addEventListener('pointermove',e=>{if(!p||e.pointerId!==p.id||done)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;
    if(!p.moved&&Math.hypot(dx,dy)<12)return;
    if(!p.moved){p.moved=true;if(sel>=0){sel=-1;draw()}}
    const d=pegs[p.i].lastElementChild;if(d){d.classList.add('drag');d.style.transform=`translate(${dx}px,${dy}px)`}});
  board.addEventListener('pointerup',e=>{if(!p||e.pointerId!==p.id)return;const{x,y,i}=p,moved=Math.hypot(e.clientX-x,e.clientY-y)>=12;drop();
    if(!moved)return tap(i);
    const to=pegAt(document.elementFromPoint(e.clientX,e.clientY));
    if(!done&&to>=0&&T[i].length)move(i,to)});
  board.addEventListener('pointercancel',drop);
  board.addEventListener('click',e=>{if(e.detail===0&&pegAt(e.target)>=0)tap(pegAt(e.target))}); /* keyboard */
  board.addEventListener('contextmenu',e=>e.preventDefault());
  function reset(){drop();T=[Array.from({length:N},(_,k)=>N-k),[],[]];sel=-1;done=false;ctx.el.classList.remove('won');draw();ctx.say(help);ctx.button('Restart',null,true)}
  reset();
  return{start:reset,stop:()=>{drop();if(sel>=0){sel=-1;draw()}},
    preview:s=>{reset();if(s!=='idle'){T[1].push(T[0].pop());sel=0;draw();ctx.say('A bigger disc cannot go on a smaller one.');ctx.button('Restart',null)}}}};
