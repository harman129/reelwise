/* ============ PICTURE PUZZLE (6x6 and 7x7) ============
   Drag pieces from the tray onto the board. A piece dropped on its own square snaps in; anywhere else it goes back.
   Press and hold the board or the button to peek. The photos are square crops
   (credits in data/pics.js); tools/test_picture.mjs checks that no two pieces of a puzzle look alike. */
addGames('picture',[
  {title:'Picture puzzle 6x6: harbour',n:6,img:'picture-harbour'},
  {title:'Picture puzzle 6x6: mountain',n:6,img:'picture-mountain'},
  {title:'Picture puzzle 6x6: bridge',n:6,img:'picture-bridge'},
  {title:'Picture puzzle 7x7: city',n:7,img:'picture-city'},
  {title:'Picture puzzle 7x7: engine',n:7,img:'picture-engine'}]);
GAME_TYPES.picture=ctx=>{
  const{n,img}=ctx.data,{credit}=PICS[img],help='Drag pieces up. Hold the board to peek.',LIFT=34;
  /* square i of an m x m cut of the picture (the files are square) */
  const cut=(el,i,m)=>{const at=k=>m>1?k/(m-1)*100:0;el.style.backgroundImage=`url(img/${img}.jpg)`;
    el.style.backgroundSize=`${m*100}% ${m*100}%`;el.style.backgroundPosition=`${at(i%m)}% ${at(i/m|0)}%`};
  ctx.body.innerHTML=`<div class="jig"><div class="jboard" role="group" aria-label="Puzzle board" style="--n:${n}">${'<i class="jc"></i>'.repeat(n*n)}<div class="jpeek" hidden></div></div>
<div class="jtray" role="group" aria-label="Pieces">${'<div class="jslot"></div>'.repeat(6)}</div><p class="jcredit">Photo: ${esc(credit)}</p></div>`;
  const q=s=>ctx.body.querySelector(s),board=q('.jboard'),tray=q('.jtray'),peek=q('.jpeek'),cells=[...board.querySelectorAll('.jc')],slots=[...tray.children];
  cut(peek,0,1);
  let pile,placed,done=false,drag=null,timer=0,holder=null;
  function deal(slot){slot.textContent='';if(!pile.length)return;const i=pile.pop(),p=document.createElement('div');
    p.className='jp';p.dataset.i=i;p.setAttribute('aria-label','Puzzle piece');cut(p,i,n);slot.appendChild(p)}
  function place(i){cut(cells[i],i,n);cells[i].classList.add('in');placed++}
  function hide(){clearTimeout(timer);holder=null;peek.hidden=true}
  function drop(){if(drag){drag.p.style.transform='';drag.p.classList.remove('drag');drag=null}}
  /* the lifted piece sits above the finger so it can be seen; its centre picks the square */
  function move(e){const{p,x,y,s}=drag;p.style.transform=`translate(${e.clientX-x}px,${e.clientY-LIFT-y}px) scale(${s})`}
  tray.addEventListener('pointerdown',e=>{const p=e.target.closest('.jp');if(!p||done||drag)return;
    const b=p.getBoundingClientRect();drag={p,id:e.pointerId,x:b.left+b.width/2,y:b.top+b.height/2,s:board.clientWidth/n/b.width};
    p.classList.add('drag');move(e)});
  tray.addEventListener('pointermove',e=>{if(drag&&e.pointerId===drag.id)move(e)});
  tray.addEventListener('pointercancel',drop);
  tray.addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;
    const b=board.getBoundingClientRect(),c=Math.floor((e.clientX-b.left)/b.width*n),r=Math.floor((e.clientY-LIFT-b.top)/b.height*n),p=drag.p,i=+p.dataset.i;
    drop();if(c<0||c>=n||r<0||r>=n)return;
    ctx.engage();ctx.tone(r*n+c===i?660:196);
    if(r*n+c!==i){ctx.say(cells[r*n+c].classList.contains('in')?'That square is filled.':'Not there. Try another spot.');return}
    place(i);deal(p.parentNode);ctx.say(help);
    if(placed===n*n){done=true;hide();ctx.win();ctx.say('Done! The picture is complete.');ctx.button('Play again',reset)}});
  /* press and hold to peek */
  function hold(e){if(done||holder!==null)return;holder=e.pointerId;timer=setTimeout(()=>{peek.hidden=false;ctx.engage()},250)}
  const release=e=>{if(e.pointerId===holder)hide()};
  for(const el of[board,ctx.btn]){el.addEventListener('pointerdown',hold);el.addEventListener('pointerup',release);
    el.addEventListener('pointercancel',release);el.addEventListener('contextmenu',e=>e.preventDefault())}
  tray.addEventListener('contextmenu',e=>e.preventDefault());
  /* keyboard: Enter on the button toggles the peek */
  ctx.btn.addEventListener('click',e=>{if(e.detail===0&&!done)peek.hidden=!peek.hidden});
  function reset(){drop();hide();done=false;placed=0;ctx.el.classList.remove('won');
    pile=shuffle([...Array(n*n).keys()]);cells.forEach(c=>{c.className='jc';c.removeAttribute('style')});slots.forEach(deal);
    ctx.say(help);ctx.button('Hold to peek')}
  function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  reset();
  return{start:reset,stop:()=>{drop();hide()},
    preview:s=>{reset();if(s!=='idle'){for(const sl of slots.slice(0,6)){place(+sl.firstChild.dataset.i);deal(sl)}ctx.say('Not there. Try another spot.')}}}};
