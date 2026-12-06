/* ============ CHESS PUZZLES ============
   Tap a piece then a square, or drag it. Positions and answers come from chess-data.js (Lichess puzzles, CC0),
   which also lists the legal moves for each of your turns, so there is no move generator here.
   The opponent's moves are played for you; a wrong move is not made on the board. */
addGames('chess',CHESS_PUZZLES);
GAME_TYPES.chess=ctx=>{
  const D=ctx.data,[rows,turn]=D.fen.split(' '),me=turn==='w'?'b':'w',side=me==='w'?'White':'Black';
  const mine=p=>!!p&&(p===p.toUpperCase())===(me==='w');
  /* square name <-> screen cell (your side at the bottom) */
  const cell=s=>{const f=s.charCodeAt(0)-97,r=+s[1]-1;return me==='w'?[f,7-r]:[7-f,r]};
  const name=(x,y)=>me==='w'?'abcdefgh'[x]+(8-y):'abcdefgh'[7-x]+(y+1);
  let squares='';
  for(let i=0;i<64;i++){const x=i%8,y=i>>3;squares+=`<rect class="${(x+y)%2?'dk':'lt'}" x="${x}" y="${y}" width="1" height="1"/>`}
  ctx.body.innerHTML=`<svg class="chess" viewBox="0 0 8 8" role="img" aria-label="Chess board, ${side} to move">${squares}<g class="marks"></g><g class="men"></g></svg>`;
  const svg=ctx.body.querySelector('svg'),marks=svg.querySelector('.marks'),men=svg.querySelector('.men');
  let board,ply,sel,last,hint,open,done,finger=null;
  const at=(s,x,y)=>`translate(${x} ${y}) scale(${1/45})`;
  const sq=(s,cls)=>{const [x,y]=cell(s);return `<rect class="${cls}" x="${x}" y="${y}" width="1" height="1"/>`};
  const targets=s=>(D.legal[(ply-1)/2]||'').split(' ').filter(u=>u.slice(0,2)===s).map(u=>u.slice(2));
  function draw(){
    let m=last?sq(last.slice(0,2),'mlast')+sq(last.slice(2,4),'mlast'):'';
    if(hint){const u=D.moves[ply];m+=sq(u.slice(0,2),'mhint');if(hint>1)m+=sq(u.slice(2,4),'mhint')}
    if(sel){m+=sq(sel,'msel');for(const t of targets(sel)){const [x,y]=cell(t);m+=`<circle class="${board[t]?'mtake':'mto'}" cx="${x+.5}" cy="${y+.5}" r="${board[t]?.45:.15}"/>`}}
    marks.innerHTML=m;
    men.innerHTML=Object.entries(board).map(([s,p])=>`<g data-sq="${s}" data-p="${p}" transform="${at(s,...cell(s))}">${CHESS_PIECES[p]}</g>`).join('');
    svg.dataset.ply=ply;svg.dataset.open=open?1:0}
  function apply(u){const from=u.slice(0,2),to=u.slice(2,4);board[to]=board[from];delete board[from];last=u;ply++;sel=null;hint=0}
  const hintBtn=()=>ctx.button('Show hint',()=>{if(!open)return;ctx.engage();hint=Math.min(2,hint+1);sel=null;draw()});
  function yourTurn(){open=true;draw();hintBtn()}
  function reply(){apply(D.moves[ply]);yourTurn()}
  function move(from,to){
    const u=from+to,mate=ply===D.moves.length-1&&D.mates.includes(u);
    ctx.engage();
    if(u!==D.moves[ply]&&!mate){sel=null;draw();ctx.say('Not that one. Try again.');return}
    apply(u);open=false;
    if(ply===D.moves.length){done=true;draw();ctx.win();
      ctx.say(D.mates.length?'Solved! Checkmate.':D.kind==='opposition'?(D.goal.includes('draw')?'Solved! You held the draw.':'Solved! Your king leads the pawn home.'):'Solved! '+D.goal.replace(/\.$/,'')+': done.');
      ctx.button('Play again',reset);return}
    draw();ctx.say('Good. Keep going.');ctx.button('Show hint',null,true);ctx.later(reply,650)}
  const where=e=>{const m=svg.getScreenCTM(),x=Math.floor((e.clientX-m.e)/m.a),y=Math.floor((e.clientY-m.f)/m.d);return x<0||y<0||x>7||y>7?null:name(x,y)};
  svg.addEventListener('pointerdown',e=>{const s=where(e);if(!open||!s){enter();return}
    if(mine(board[s])){const was=sel===s;sel=s;draw();finger={id:e.pointerId,from:s,was,x:e.clientX,y:e.clientY,moved:false}}
    else finger={id:e.pointerId,from:null,to:s}});
  svg.addEventListener('pointermove',e=>{if(!finger||e.pointerId!==finger.id||!finger.from)return;
    if(!finger.moved&&Math.hypot(e.clientX-finger.x,e.clientY-finger.y)<8)return;finger.moved=true;
    const m=svg.getScreenCTM(),g=men.querySelector(`[data-sq="${finger.from}"]`);
    if(g){men.appendChild(g);g.setAttribute('transform',at(finger.from,(e.clientX-m.e)/m.a-.5,(e.clientY-m.f)/m.d-.8))}});
  svg.addEventListener('pointerup',e=>{const f=finger;finger=null;if(!f||e.pointerId!==f.id||!open)return;const s=where(e);
    if(f.from){if(s&&s!==f.from&&targets(f.from).includes(s))return move(f.from,s);
      if(!f.moved&&f.was)sel=null;else if(f.moved)sel=null;draw()}
    else if(sel&&s===f.to){if(targets(sel).includes(s))return move(sel,s);sel=null;draw()}});
  svg.addEventListener('pointercancel',()=>{finger=null;if(board){sel=null;draw()}});
  svg.addEventListener('contextmenu',e=>e.preventDefault());
  function place(){ctx.clear();ctx.el.classList.remove('won');board={};ply=0;sel=null;last=null;hint=0;open=false;done=false;finger=null;
    rows.split('/').forEach((row,i)=>{let f=0;for(const c of row){if(+c)f+=+c;else board['abcdefgh'[f++]+(8-i)]=c}});
    draw();ctx.say(`${side} to move. ${D.goal}`);ctx.button('Show hint',null,true)}
  /* the opponent's move is played after a short look, once the screen is the one being watched */
  function enter(){if(!done&&ply%2===0){ctx.clear();ctx.later(reply,700)}}
  function reset(){place();enter()}
  place();
  return{start:reset,enter,stop:()=>{ctx.clear();finger=null},preview:s=>{place();if(s!=='idle')reply()}}};
