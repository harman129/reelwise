/* ============ MUSIC (generated live — no recordings) ============ */
let AC=null,master=null,soundOn=!(S.muted),mTimer=null,scale=[0,2,4,7,9,12,14,16,19,21],root=220;
function ensureAC(){if(AC)return;AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=soundOn?.22:0;master.connect(AC.destination)}
function note(f,t,dur,type,vol){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(dur>1?.6:.012));g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05)}
function startMusic(seed){if(!AC||!soundOn)return;stopMusic();const rng=mulberry(seed+3);root=110*Math.pow(2,Math.floor(rng()*7)/12)*2;const bpm=72+Math.floor(rng()*36),step=60/bpm/2;
  const pat=Array.from({length:16},()=>rng()<.55?Math.floor(rng()*scale.length):-1);let i=0,nt=AC.currentTime+.08;
  mTimer=setInterval(()=>{while(nt<AC.currentTime+.2){const s=i%16;if(pat[s]>=0)note(root*Math.pow(2,scale[pat[s]]/12),nt,.5,'triangle',.28);
    if(s===0){const ch=[0,4,7].map(x=>root/2*Math.pow(2,(scale[(Math.floor(i/16)%3)*2]+[0,4,7][[0,4,7].indexOf(x)])/12));ch.forEach(f=>note(f,nt,step*16,'sine',.09))}
    if(s%4===0)note(root/4,nt,.25,'sine',.25);i++;nt+=step}},40)}
function stopMusic(){if(mTimer){clearInterval(mTimer);mTimer=null}}
function touchNote(y){if(!AC||!soundOn)return;const idx=Math.max(0,Math.min(scale.length-1,Math.floor(y*scale.length)));note(root*2*Math.pow(2,scale[idx]/12),AC.currentTime,.7,'sine',.3)}
function applyMute(){const b=document.getElementById('sndBtn');b.textContent=soundOn?'🔊':'🔇';b.setAttribute('aria-label',soundOn?'Mute':'Unmute');try{AUD.muted=!soundOn}catch(e){}if(master&&AC)master.gain.setTargetAtTime(soundOn?.22:0,AC.currentTime,.02);if(!soundOn){stopMusic();if(voiceOK)try{speechSynthesis.cancel()}catch(e){}}else if(active&&active.type==='pat'&&AC)startMusic(active.seed)}
document.getElementById('sndBtn').addEventListener('click',()=>{try{ensureAC();AC.resume()}catch(e){}soundOn=!soundOn;S.muted=!soundOn;save();applyMute();toast(soundOn?'Sound on':'Muted')});
/* iOS: Web Audio may only start inside a real tap, and iOS doesn't always treat pointerdown as one,
   so also try on touchend/click. audioSession 'playback' makes music and effects follow the same rule
   as narration with the ring/silent switch (in-app mute still controls everything). */
function unlockAudio(){try{ensureAC();if(AC.state!=='running')AC.resume()}catch(e){}try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}}
['pointerdown','touchend','click'].forEach(n=>document.addEventListener(n,unlockAudio,{capture:true}));
