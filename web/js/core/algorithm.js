/* ============ ALGORITHM ============ */
/* Picks the next video. Each topic has a Beta(a,b) score that is sampled fresh on every pick
   (Thompson sampling), so higher-rated topics win more often but never always:
     70% your interests · 20% topics related to your top 3 · 10% wildcard.
   Watched videos cool down for a few days, skipped ones for longer (7 days, 30 after 3 skips),
   and a video whose quiz you missed comes back sooner. The last videos you watched are
   remembered across launches (S.recent), so the app never opens on the same video twice in a row.
   Everything runs on the device. */
const recent=[];let warnedExhaust=false;
function thompson(ids){let best=null,bv=-1;for(const id of ids){const t=S.topics[id],v=betaS(t.a,t.b);if(v>bv){bv=v;best=id}}return best}
const vid=k=>'m:'+k;
function pickVideo(){
  const now=Date.now(),keys=Object.keys(MOTIONS),last=S.recent||[],win=Math.max(1,Math.min(8,keys.length-4));
  let pool=keys.filter(k=>!recent.includes(k)&&!last.includes(k)&&rs(vid(k)).cool<=now);
  if(pool.length<3){pool=keys.filter(k=>!recent.slice(-win).includes(k)&&!last.slice(-3).includes(k));if(!warnedExhaust&&S.stats.seen>keys.length/2){warnedExhaust=true;toast('You’ve seen most of the videos — repeats show up until more are added.')}}
  if(!pool.length)pool=keys.filter(k=>k!==recent[recent.length-1]);
  if(!pool.length)pool=keys.slice();
  const due=pool.filter(k=>{const s=S.reels[vid(k)];return s&&s.due&&s.due<=now});
  if(due.length&&Math.random()<.3)return{k:due[0],why:'🔁 Review: you missed this video’s quiz, so it came back sooner.'};
  const by={};pool.forEach(k=>{const t=MOTIONS[k].topic;(by[t]=by[t]||[]).push(k)});
  const tids=Object.keys(by);let tid,why;const roll=Math.random();
  if(roll<.7){tid=thompson(tids);why=`🎯 Your interests (70%): “${TOP[tid].n}” won the weighted luck roll. Score ${Math.round(mean(tid)*100)}.`}
  else if(roll<.9){
    const top3=Object.keys(S.topics).sort((a,b)=>mean(b)-mean(a)).slice(0,3);
    const adj=tids.filter(t=>!top3.includes(t)&&top3.some(x=>TOP[x].g.some(g=>TOP[t].g.includes(g))));
    if(adj.length){tid=thompson(adj);const from=top3.find(x=>TOP[x].g.some(g=>TOP[tid].g.includes(g)));why=`🧭 Related (20%): picked because you rate “${TOP[from].n}” highly.`}
    else{tid=thompson(tids);why='🎯 Your interests: top luck roll.'}
  }else{tid=tids[Math.floor(Math.random()*tids.length)];why='🎲 Wildcard (10%): fully random, to discover new interests.'}
  const list=by[tid].sort((a,b)=>rs(vid(a)).seen-rs(vid(b)).seen||Math.random()-.5);
  return{k:list[0],why};
}
