/* ============ ALGORITHM ============ */
const recent=[];let warnedExhaust=false;
function thompson(ids){let best=null,bv=-1;for(const id of ids){const t=S.topics[id],v=betaS(t.a,t.b);if(v>bv){bv=v;best=id}}return best}
function pickReel(){
  const now=Date.now(),win=Math.min(20,REELS.length-5);
  let pool=REELS.filter(r=>!recent.includes(r.id)&&rs(r.id).cool<=now);
  if(pool.length<4){pool=REELS.filter(r=>!recent.slice(-win).includes(r.id));if(!warnedExhaust){warnedExhaust=true;toast('You’ve been through the starter batch — repeats show up until more reels are added.')}}
  if(!pool.length)pool=REELS.slice();
  const due=pool.filter(r=>{const s=S.reels[r.id];return s&&s.due&&s.due<=now});
  if(due.length&&Math.random()<.3)return{r:due[0],why:'🔁 Review: you missed this one’s quiz, so it came back sooner.'};
  const by={};pool.forEach(r=>(by[r.t]=by[r.t]||[]).push(r));
  const tids=Object.keys(by);let tid,why;const roll=Math.random();
  if(roll<.7){tid=thompson(tids);why=`🎯 Your interests (70%): “${TOP[tid].n}” won the weighted luck roll. Score ${Math.round(mean(tid)*100)}.`}
  else if(roll<.9){
    const top3=Object.keys(S.topics).sort((a,b)=>mean(b)-mean(a)).slice(0,3);
    const adj=tids.filter(t=>!top3.includes(t)&&top3.some(x=>TOP[x].g.some(g=>TOP[t].g.includes(g))));
    if(adj.length){tid=thompson(adj);const from=top3.find(x=>TOP[x].g.some(g=>TOP[tid].g.includes(g)));why=`🧭 Related (20%): picked because you rate “${TOP[from].n}” highly.`}
    else{tid=thompson(tids);why='🎯 Your interests: top luck roll.'}
  }else{tid=tids[Math.floor(Math.random()*tids.length)];why='🎲 Wildcard (10%): fully random, to discover new interests.'}
  const list=by[tid].sort((a,b)=>rs(a.id).seen-rs(b.id).seen||Math.random()-.5);
  return{r:list[0],why};
}
