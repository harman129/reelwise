/* ============ SLIDING PUZZLE 5x5 ============
   Put 1 to 24 in order with the gap last. Tap or swipe a tile in line with the gap; every tile between moves too.
   Boards are rows left to right, 0 = gap; each was made by legal slides from the solved board,
   and tools/test_sliding.mjs solves each one again. */
addGames('sliding',[
  {title:'Sliding puzzle 5x5: first',board:[1,2,3,4,5,6,12,7,8,10,0,11,13,9,24,16,18,23,15,14,17,21,22,20,19]},
  {title:'Sliding puzzle 5x5: second',board:[12,1,2,9,4,11,3,22,5,14,6,8,15,7,13,17,21,16,20,10,23,19,0,18,24]}]);
GAME_TYPES.sliding=ctx=>{
  const help='Put 1 to 24 in order, gap last.';
  ctx.body.innerHTML=`<div class="slide" role="group" aria-label="Sliding puzzle">${Array.from({length:24},(_,i)=>
    `<button class="tile" data-v="${i+1}"><span>${i+1}</span></button>`).join('')}</div>`;
  const board=ctx.body.firstChild,tiles=[...board.children];
  let B,done=false,p=null;
  const draw=()=>B.forEach((v,i)=>{if(!v)return;const t=tiles[v-1];t.style.transform=`translate(${i%5*100}%,${(i/5|0)*100}%)`;
    t.setAttribute('aria-label',`Tile ${v}, row ${(i/5|0)+1} column ${i%5+1}`)});
  /* step from the gap towards tile v: ±1 in its row, ±5 in its column, 0 when not in line */
  function line(v){const i=B.indexOf(v),z=B.indexOf(0),dx=i%5-z%5,dy=(i/5|0)-(z/5|0);return{i,z,d:!dy?Math.sign(dx):!dx?5*Math.sign(dy):0}}
  function slide(v){if(done)return;const{i,z,d}=line(v);
    if(!d){ctx.say('Pick a tile in line with the gap.');return}
    for(let j=z;j!==i;j+=d)B[j]=B[j+d];
    B[i]=0;ctx.engage();draw();ctx.button('Restart',reset);
    if(B.every((x,j)=>x===(j+1)%25)){done=true;ctx.win();ctx.say('Solved! All in order.');ctx.button('Play again',reset)}
    else ctx.say(help)}
  const tileAt=t=>{const el=t&&t.closest('.tile');return el&&tiles.includes(el)?+el.dataset.v:0};
  board.addEventListener('pointerdown',e=>{const v=tileAt(e.target);p=v?{x:e.clientX,y:e.clientY,id:e.pointerId,v}:null});
  board.addEventListener('pointerup',e=>{if(!p||e.pointerId!==p.id)return;const dx=e.clientX-p.x,dy=e.clientY-p.y,v=p.v;p=null;
    if(Math.hypot(dx,dy)<12)return slide(v);
    /* a swipe counts only when it points at the gap */
    const{d}=line(v),way=Math.abs(dx)>Math.abs(dy)?Math.sign(dx):5*Math.sign(dy);
    if(d&&way===-d)slide(v)});
  board.addEventListener('pointercancel',()=>{p=null});
  board.addEventListener('click',e=>{if(e.detail===0&&tileAt(e.target))slide(tileAt(e.target))}); /* keyboard */
  board.addEventListener('contextmenu',e=>e.preventDefault());
  function reset(){p=null;B=ctx.data.board.slice();done=false;ctx.el.classList.remove('won');draw();ctx.say(help);ctx.button('Restart',null,true)}
  reset();
  return{start:reset,stop:()=>{p=null},
    preview:s=>{reset();if(s!=='idle'){ctx.say('Pick a tile in line with the gap.');ctx.button('Restart',null)}}}};
