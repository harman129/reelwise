/* ============ SHEETS ============ */
const open=id=>{document.getElementById(id).classList.add('open')};
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('.sheet').classList.remove('open')));
function renderSaved(){const L=document.getElementById('savedList');
  L.innerHTML=S.saved.length?S.saved.slice().reverse().map(id=>{if(id.startsWith('m:')){const M=MOTIONS[id.slice(2)];if(!M)return'';const T=TOP[M.topic];return`<article class="savedcard"><small class="sub">${T.e} ${esc(T.n)} · Video</small><h3>${esc(M.scenes[0].title)}</h3><p>${M.scenes.map(x=>esc(x.title)).join(' → ')}</p><button class="btn ghost" data-go="${esc(id.slice(2))}">▶ Watch</button></article>`}const r=RBYID[id];if(!r)return'';const T=TOP[r.t];return`<article class="savedcard"><small class="sub">${T.e} ${esc(T.n)}</small><h3>${esc(r.h)}</h3><p>${esc(r.b)}</p><div class="take"><b>Takeaway</b>${esc(r.k)}</div></article>`}).join(''):'<p class="sub">Nothing saved yet. Tap 🔖 on any reel.</p>'}
document.getElementById('savedBtn').addEventListener('click',()=>{renderSaved();open('saved')});
/* ▶ Watch in Saved: jump to the video if it's already in the feed, otherwise insert it right after the current one */
document.getElementById('savedList').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const key=b.dataset.go;if(!MOTIONS[key])return;
  let it=items.find(i=>i.type==='motion'&&i.key===key);document.getElementById('saved').classList.remove('open');
  if(!it){it={type:'motion',key,why:'🔖 From your Saved list.',acc:0};it.el=render(it);it.el._it=it;const at=active?items.indexOf(active)+1:items.length;items.splice(at,0,it);if(active)active.el.after(it.el);else feed.appendChild(it.el);io.observe(it.el)}
  it.el.scrollIntoView({behavior:'smooth'})});
let tt;function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),3200)}
