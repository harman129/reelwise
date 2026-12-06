/* ============ MAZE ============
   Drag the dot (or tap a cell in a straight open line) from the start to the ring-shaped goal.
   Every maze is a tree built from a fixed seed, so there is exactly one route and each level looks the same every time. */
addGames('maze',[
  {title:'Maze: warm-up',size:7,kind:'warm'},
  {title:'Maze: the long way',size:9,kind:'long'},
  {title:'Maze: dead-end trap',size:11,kind:'trap'},
  {title:'Maze: spiral',size:13,kind:'spiral'},
  {title:'Maze: big grid',size:17,kind:'big'}]);
/* open[c] is a bit mask of open sides: 1 up, 2 right, 4 down, 8 left */
function mazeBuild(n,kind){
  const D=[[1,-n,4],[2,1,8],[4,n,1],[8,-1,2]];
  const near=c=>D.filter((d,i)=>[c>=n,c%n<n-1,c<n*n-n,c%n>0][i]);
  const link=(o,a,b)=>{const d=near(a).find(d=>a+d[1]===b);o[a]|=d[0];o[b]|=d[2]};
  const route=(o,from,to)=>{const prev=Array(n*n).fill(-1),q=[from];prev[from]=from;
    for(const c of q)for(const d of near(c))if(o[c]&d[0]&&prev[c+d[1]]<0){prev[c+d[1]]=c;q.push(c+d[1])}
    const p=[to];while(p[0]!==from)p.unshift(prev[p[0]]);return p};
  /* growing tree: always extending the newest cell gives long corridors, picking older ones gives more branches */
  const grow=(rnd,newest)=>{const o=Array(n*n).fill(0),seen=new Set([0]),live=[0];
    while(live.length){const i=rnd()<newest?live.length-1:Math.floor(rnd()*live.length),c=live[i],f=near(c).filter(d=>!seen.has(c+d[1]));
      if(!f.length){live.splice(i,1);continue}const t=c+f[Math.floor(rnd()*f.length)][1];link(o,c,t);seen.add(t);live.push(t)}
    return o};
  /* square rings, each a loop with one wall closed and one door inwards */
  const rings=rnd=>{const o=Array(n*n).fill(0),mid=(n-1)/2;
    for(let r=0;r<mid;r++){const e=n-1-r,L=[];
      for(let x=r;x<e;x++)L.push(r*n+x);for(let y=r;y<e;y++)L.push(y*n+e);for(let x=e;x>r;x--)L.push(e*n+x);for(let y=e;y>r;y--)L.push(y*n+r);
      const shut=Math.floor(rnd()*L.length);L.forEach((c,i)=>{if(i!==shut)link(o,c,L[(i+1)%L.length])});
      const len=e-r,side=Math.floor(rnd()*4),k=r+1+Math.floor(rnd()*(len-1));
      const [a,b]=[[r*n+k,(r+1)*n+k],[k*n+e,k*n+e-1],[e*n+k,(e-1)*n+k],[k*n+r,k*n+r+1]][side];link(o,a,b)}
    return o};
  const start=kind==='spiral'?0:n*(n-1),goal=kind==='spiral'?(n*n-1)/2:kind==='long'?n*(n-1)+2:n-1;
  let best=null,top=-1e9;
  for(let seed=1;seed<=80;seed++){let a=seed*7919+n;const rnd=()=>{a=(a*48271)%2147483647;return a/2147483647};
    const o=kind==='spiral'?rings(rnd):grow(rnd,kind==='trap'?.45:.95),p=route(o,start,goal);
    /* side turnings along the route */
    const forks=p.reduce((s,c,i)=>s+near(c).filter(d=>o[c]&d[0]&&c+d[1]!==p[i-1]&&c+d[1]!==p[i+1]).length,0);
    const score=kind==='warm'?-Math.abs(p.length-17):kind==='trap'?forks*3+p.length:p.length;
    if(score>top){top=score;best=o}}
  return{n,open:best,start,goal}}
GAME_TYPES.maze=ctx=>{
  const M=mazeBuild(ctx.data.size,ctx.data.kind),n=M.n,xy=c=>[c%n+.5,Math.floor(c/n)+.5];
  let walls=`M0 0H${n}V${n}H0Z`;
  M.open.forEach((o,c)=>{const x=c%n,y=Math.floor(c/n);if(x<n-1&&!(o&2))walls+=`M${x+1} ${y}v1`;if(y<n-1&&!(o&4))walls+=`M${x} ${y+1}h1`});
  const [gx,gy]=xy(M.goal);
  ctx.body.innerHTML=`<svg class="maze" viewBox="-.1 -.1 ${n+.2} ${n+.2}" role="img" aria-label="Maze" data-size="${n}" data-open="${M.open.join()}" data-goal="${M.goal}">
<circle class="mgoal" cx="${gx}" cy="${gy}" r=".3"/><polyline class="mtrail"/><path class="mwall" d="${walls}"/><circle class="mdot" r=".34"/></svg>`;
  const svg=ctx.body.querySelector('svg'),trail=svg.querySelector('.mtrail'),dot=svg.querySelector('.mdot');
  let path=[M.start],done=false,finger=null;
  const draw=()=>{const at=path[path.length-1],[x,y]=xy(at);dot.setAttribute('cx',x);dot.setAttribute('cy',y);svg.dataset.at=at;trail.setAttribute('points',path.map(c=>xy(c).join()).join(' '))};
  const bit=s=>s===-n?1:s===1?2:s===n?4:8;
  const isOpen=(c,s)=>!!(M.open[c]&bit(s));
  /* cells walked to reach t: a straight open line, or one turn to a diagonal neighbour. No path finding. */
  function way(t){const c=path[path.length-1],dx=t%n-c%n,dy=Math.floor(t/n)-Math.floor(c/n);if(!dx&&!dy)return null;
    if(!dx||!dy){const s=dx?Math.sign(dx):Math.sign(dy)*n,out=[];for(let k=c;k!==t;k+=s){if(!isOpen(k,s))return null;out.push(k+s)}return out}
    if(Math.abs(dx)===1&&Math.abs(dy)===1)for(const [a,b] of [[dx,dy*n],[dy*n,dx]])if(isOpen(c,a)&&isOpen(c+a,b))return[c+a,t];
    return null}
  function go(e){if(done)return;const m=svg.getScreenCTM(),x=Math.floor((e.clientX-m.e)/m.a),y=Math.floor((e.clientY-m.f)/m.d);
    if(x<0||y<0||x>=n||y>=n)return;const w=way(y*n+x);if(!w)return;ctx.engage();
    for(const c of w){if(c===path[path.length-2])path.pop();else path.push(c);if(c===M.goal)break}
    draw();
    if(path[path.length-1]===M.goal){done=true;finger=null;ctx.win();ctx.say('Solved! You found the way out.');ctx.button('Play again',reset)}
    else ctx.button('Restart',reset)}
  svg.addEventListener('pointerdown',e=>{finger=e.pointerId;go(e)});
  svg.addEventListener('pointermove',e=>{if(e.pointerId===finger)go(e)});
  ['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{finger=null}));
  svg.addEventListener('contextmenu',e=>e.preventDefault());
  function reset(){path=[M.start];done=false;finger=null;ctx.el.classList.remove('won');draw();ctx.say('Drag the dot to the ring.');ctx.button('Restart',null,true)}
  reset();
  return{start:reset,stop:()=>{finger=null},preview:s=>{reset();if(s!=='idle')ctx.button('Restart',null)}}};
