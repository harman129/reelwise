/* ============ MINI SUDOKU 6x6 ============
   Tap a cell then a number, or drag a number onto a cell. Hold a cell to clear it.
   Boxes are 2 rows x 3 columns; 0 = empty. tools/test_sudoku.mjs checks that every puzzle has one solution. */
addGames('sudoku',[
  {title:'Mini sudoku 6x6: easy',grid:'400600260043053260624001310400042136'},
  {title:'Mini sudoku 6x6: steady',grid:'051463006500010200005601003026002054'},
  {title:'Mini sudoku 6x6: tricky',grid:'102000400200200130001020000502000341'},
  {title:'Mini sudoku 6x6: harder',grid:'200400006000304500001030000340030001'},
  {title:'Mini sudoku 6x6: tough',grid:'000160600500003004040001000000024000'}]);
GAME_TYPES.sudoku=ctx=>{
  const given=[...ctx.data.grid].map(Number),help='Tap a cell, then a number. Hold to clear.';
  ctx.body.innerHTML=`<div class="sdk"><div class="sgrid" role="grid" aria-label="Sudoku">${given.map((v,i)=>
    `<button class="scell${v?' given':''}" data-i="${i}" aria-label="Row ${(i/6|0)+1} column ${i%6+1}"></button>`).join('')}</div>
<div class="spad">${[1,2,3,4,5,6].map(v=>`<button class="skey" data-v="${v}">${v}</button>`).join('')}</div></div>`;
  const cells=[...ctx.body.querySelectorAll('.scell')],keys=[...ctx.body.querySelectorAll('.skey')];
  let g,sel=-1,done=false,hold=0,from=null;
  const peers=(a,b)=>a!==b&&((a/6|0)===(b/6|0)||a%6===b%6||((a/12|0)===(b/12|0)&&(a%6/3|0)===(b%6/3|0)));
  const clash=i=>!!g[i]&&g.some((v,j)=>v===g[i]&&peers(i,j));
  const draw=()=>cells.forEach((c,i)=>{c.textContent=g[i]||'';c.classList.toggle('sel',i===sel);c.classList.toggle('bad',clash(i))});
  const unhold=()=>clearTimeout(hold);
  function set(i,v){if(done||i<0||given[i])return;ctx.engage();sel=i;g[i]=v;draw();
    ctx.button('Restart',reset);
    if(g.every((x,j)=>x&&!clash(j))){done=true;sel=-1;draw();ctx.win();ctx.say('Solved! Every row, column and box.');ctx.button('Play again',reset)}
    else ctx.say(g.every(Boolean)?'Something repeats. Check the red cells.':help)}
  cells.forEach((c,i)=>{
    onTap(c,()=>{if(done||given[i])return;ctx.engage();sel=i;draw()});
    c.addEventListener('pointerdown',e=>{unhold();from=[e.clientX,e.clientY];hold=setTimeout(()=>{if(g[i])set(i,0)},500)});
    c.addEventListener('pointermove',e=>{if(from&&Math.hypot(e.clientX-from[0],e.clientY-from[1])>=12)unhold()});
    ['pointerup','pointercancel'].forEach(t=>c.addEventListener(t,unhold))});
  keys.forEach(k=>{const v=+k.dataset.v;let p=null;
    k.addEventListener('pointerdown',e=>{p=[e.clientX,e.clientY]});
    k.addEventListener('pointercancel',()=>{p=null});
    k.addEventListener('pointerup',e=>{if(!p)return;const moved=Math.hypot(e.clientX-p[0],e.clientY-p[1])>=12;p=null;
      if(!moved)return set(sel,g[sel]===v?0:v);
      const t=document.elementFromPoint(e.clientX,e.clientY),c=t&&t.closest('.scell');
      if(c&&cells.includes(c))set(+c.dataset.i,v)});
    k.addEventListener('click',e=>{if(e.detail===0)set(sel,v)});
    k.addEventListener('contextmenu',e=>e.preventDefault())});
  function reset(){unhold();g=given.slice();sel=-1;done=false;ctx.el.classList.remove('won');draw();ctx.say(help);ctx.button('Restart',null,true)}
  reset();
  return{start:reset,stop:unhold,
    preview:s=>{reset();if(s!=='idle'){g=g.map(v=>v||1);sel=g.length-1;draw();ctx.say('Something repeats. Check the red cells.');ctx.button('Restart',null)}}}};
