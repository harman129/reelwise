/* ============ TEMPLATE SCENES: reels made of data, no drawing code ============
   A scene sets tpl:'<type>' plus its content; the engine fits the 400x500 template box into the stage,
   so templates can never reach the title or the controls. Every text is wrapped to its width and shrunk
   if needed. Colours and the heading font come from the reel's theme (CSS --ink/--mut/--acc/--line/--glass).
   Pictures are Wikimedia files in web/img with a PICS credit; the credit shows in the caption line.
   Timing: items appear one by one over the first ~75% of the scene; give at:[seconds,…] to time them to the narration.

   photo       img, crop:[u0,v0,u1,v1] (optional, fractions of the picture), callouts:[[u,v,'label'],…] (u,v = 0..1 on the picture), caption, sub
   diagram     shapes:[…] in a 0..100 grid (see DIAGRAM SHAPES below), labels:[[x,y,'text',lx,ly],…], caption, note
   steps       steps:[['Title','detail'],…] (2–6), caption
   timeline    events:[['1799','what happened'],…] (2–6), caption
   map         img (a real map), pins:[[u,v,'label'],…], caption, sub
   number      value, from, dec, prefix, suffix, label, sub, note
   bars        items:[['label',value,'shown value'],…] (2–6), caption, note
   beforeafter before:{label,img?,lines?:[…]}, after:{…}, caption
   table       cols:['','A','B'], rows:[['row','a','b'],…], hi:[[row,col],…], caption, note
   card        big, body, note (a plain statement) */
const TPL={};
(()=>{
const W=400,H=470,PAD=16,IW=W-2*PAD;TPL.box=[0,0,W,H];
const IM={};
function img(n){if(!IM[n]){const im=new Image();im.decoding='async';im.src='img/'+n+'.jpg';IM[n]=im}return IM[n]}
const loaded=im=>im.complete&&im.naturalWidth>0;
TPL.pics=sc=>[...new Set([sc.img,sc.before&&sc.before.img,sc.after&&sc.after.img,...(sc.shapes||[]).map(q=>q.img)].filter(Boolean))];
TPL.load=sc=>Promise.all(TPL.pics(sc).map(n=>{const im=img(n);return loaded(im)?0:new Promise(r=>{im.addEventListener('load',r,{once:true});im.addEventListener('error',r,{once:true});setTimeout(r,4000)})}));
let P={ink:'#f4f5f9',mut:'#aab0c2',acc:'#ffd24a',line:'rgba(255,255,255,.18)',glass:'rgba(255,255,255,.09)',hf:'"Space Grotesk",Inter,sans-serif',dark:true};
TPL.palette=el=>{const cs=getComputedStyle(el),v=k=>cs.getPropertyValue(k).trim(),h2=el.querySelector('.mhead h2'),ink=v('--ink')||'#f4f5f9';
  const m=ink.match(/^#(..)(..)(..)$/),lum=m?(parseInt(m[1],16)*.3+parseInt(m[2],16)*.59+parseInt(m[3],16)*.11):200;
  return{ink,mut:v('--mut')||'#aab0c2',acc:v('--acc')||'#ffd24a',line:v('--line')||'rgba(255,255,255,.18)',glass:v('--glass')||'rgba(255,255,255,.09)',hf:h2?getComputedStyle(h2).fontFamily:P.hf,dark:lum>128}};
TPL.use=p=>{if(p)P=p};
const BF='Inter,system-ui,sans-serif';
const col=k=>k==null?P.ink:(P[k]||k);
const ease=x=>{x=clamp(x,0,1);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
/* reveal of item k of n: from sc.at, else spread over the scene */
function rev(sc,t,d,k,n){const t0=sc.at&&sc.at[k]!=null?sc.at[k]:.35+k*((d||6)*.72/Math.max(1,n));return ease((t-t0)/.45)}
function setFont(c,size,w,fam){c.font=`${w||600} ${size}px ${fam||BF}`}
function toks(par){const T=[];par.split(/\s+/).filter(Boolean).forEach(wd=>wd.split(/(?<=-)/).forEach((p,i)=>T.push({t:p,sp:i===0})));return T}
function wrap(c,txt,maxW){const out=[];String(txt).split('\n').forEach(par=>{let cur='';toks(par).forEach(({t:wd,sp})=>{const tr=cur?cur+(sp?' ':'')+wd:wd;if(!cur||c.measureText(tr).width<=maxW)cur=tr;else{out.push(cur);cur=wd}});out.push(cur)});
  return out.flatMap(l=>{if(c.measureText(l).width<=maxW)return[l];const r=[];let s='';for(const ch of l){if(s&&c.measureText(s+ch).width>maxW){r.push(s);s=ch}else s+=ch}if(s)r.push(s);return r})}
/* text block: o={w,fam,col,align:'center'|'left'|'right',lh,draw:false} ; x is the centre (center) or the left edge (left) or right edge (right) */
function text(c,txt,x,y,maxW,size,o={}){if(txt==null||txt==='')return 0;setFont(c,size,o.w,o.fam);const L=wrap(c,txt,maxW),lh=size*(o.lh||1.22);
  if(o.draw!==false){c.fillStyle=col(o.col);c.textAlign=o.align||'center';c.textBaseline='middle';L.forEach((l,i)=>c.fillText(l,x,y+lh*i+lh/2))}return L.length*lh}
const textH=(c,txt,maxW,size,o={})=>text(c,txt,0,0,maxW,size,{...o,draw:false});
const tokW=(c,txt,size,w)=>{setFont(c,size,w);return Math.max(0,...toks(String(txt)).map(q=>c.measureText(q.t).width))};
/* label on its own box (never sits loose on a picture) */
function tag(c,txt,x,y,o={}){const size=o.size||13;setFont(c,size,600);const tw=Math.min(c.measureText(txt).width,o.maxW||IW-12),pw=tw+18,ph=size+13;
  let x0=o.align==='left'?x:o.align==='right'?x-pw:x-pw/2;x0=clamp(x0,2,W-pw-2);
  c.fillStyle=P.dark?'rgba(8,10,16,.86)':'rgba(255,255,255,.94)';rr(c,x0,y-ph/2,pw,ph,7);c.fill();c.strokeStyle=col(o.col||'acc');c.lineWidth=1.5;c.stroke();
  if(window.__boxed!=null)window.__boxed++;c.fillStyle=P.dark?'#fff':P.ink;c.textAlign='left';c.textBaseline='middle';c.fillText(txt,x0+9,y+.5,pw-18);if(window.__boxed!=null)window.__boxed--;
  return{x0,x1:x0+pw,y0:y-ph/2,y1:y+ph/2,w:pw,h:ph}}
function tagW(c,txt,size){setFont(c,size||13,600);return Math.min(c.measureText(txt).width,IW-12)+18}
/* picture, contain-fit in a box; slow zoom when kb; returns the drawn rect */
function pic(c,n,x,y,w,h,t,o={}){const cr=o.crop||[0,0,1,1],ar=((PICS[n]||{}).ar||1.5)*(cr[2]-cr[0])/(cr[3]-cr[1]);let dw=w,dh=w/ar;if(dh>h){dh=h;dw=h*ar}const dx=x+(w-dw)/2,dy=y+(h-dh)/2,im=img(n);
  c.save();rr(c,dx,dy,dw,dh,6);c.clip();
  if(loaded(im)){const NW=im.naturalWidth,NH=im.naturalHeight,z=o.kb?1+.05*clamp(t/12,0,1):1,cw=(cr[2]-cr[0])*NW,ch=(cr[3]-cr[1])*NH,sw=cw/z,sh=ch/z;c.drawImage(im,cr[0]*NW+(cw-sw)/2,cr[1]*NH+(ch-sh)/2,sw,sh,dx,dy,dw,dh)}
  else{c.fillStyle=P.glass;c.fillRect(dx,dy,dw,dh)}
  c.restore();if(o.frame!==false){c.strokeStyle=P.line;c.lineWidth=2;rr(c,dx,dy,dw,dh,6);c.stroke()}return{x:dx,y:dy,w:dw,h:dh}}
/* caption + sub at the bottom of the box; returns the height used (measure with draw=false) */
function caption(c,sc,draw,a){let h=0;const cs=sc.caption?textH(c,sc.caption,IW,18,{w:700}):0,ss=sc.sub?textH(c,sc.sub,IW,13.5,{w:500}):0;h=cs+ss+(cs&&ss?4:0);
  if(draw&&h){c.globalAlpha=a==null?1:a;let y=H-h;if(cs){text(c,sc.caption,W/2,y,IW,18,{w:700});y+=cs+4}if(ss)text(c,sc.sub,W/2,y,IW,13.5,{w:500,col:'mut'});c.globalAlpha=1}
  return h?h+12:0}
function dot(c,x,y,r,cl){c.fillStyle=col(cl);c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function lead(c,x0,y0,x1,y1,t,k){c.strokeStyle=P.acc;c.lineWidth=1.6;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();dot(c,x1,y1,3,'acc');c.strokeStyle=P.acc;c.lineWidth=1.5;c.beginPath();c.arc(x1,y1,6+2*Math.sin(t*4+k),0,7);c.stroke()}
/* place tags in rows without overlap; items:{w,cx}; returns rows of items with x0 */
function packRows(items,maxW){const rows=[];let row=[],used=0;items.forEach(it=>{if(row.length&&used+it.w+8>maxW){rows.push(row);row=[];used=0}row.push(it);used+=it.w+8});if(row.length)rows.push(row);
  rows.forEach(r=>{let x=PAD;r.forEach(it=>{it.x0=Math.max(x,clamp(it.cx-it.w/2,PAD,W-PAD-it.w));x=it.x0+it.w+8});let over=x-8-(W-PAD);for(let i=r.length-1;i>=0&&over>0;i--){const it=r[i],lim=i?r[i-1].x0+r[i-1].w+8:PAD,mv=Math.min(over,it.x0-lim);it.x0-=mv;over-=mv;for(let j=i+1;j<r.length;j++)r[j].x0=Math.min(r[j].x0,r[j-1].x0+r[j-1].w+8)}});return rows}

/* ---------- photo ---------- */
TPL.photo=function(c,w,h,t,st,s,dpr,sc,d){const L=(sc.callouts||[]).map((q,k)=>({u:q[0],v:q[1],txt:q[2],k,w:tagW(c,q[2])}));
  const capH=caption(c,sc,false),top=L.filter(q=>q.v<.5).sort((a,b)=>a.u-b.u),bot=L.filter(q=>q.v>=.5).sort((a,b)=>a.u-b.u);
  const est=q=>({...q,cx:PAD+q.u*IW}),rT=packRows(top.map(est),IW),rB=packRows(bot.map(est),IW),band=n=>n?n*34+16:0;
  const y0=band(rT.length),y1=H-capH-band(rB.length),R=pic(c,sc.img,PAD,y0,IW,y1-y0,t,{kb:!L.length,crop:sc.crop});
  const place=(rows,yy)=>rows.forEach((r,ri)=>r.forEach(q=>{const a=rev(sc,t,d,q.k,L.length);if(a<=0)return;c.globalAlpha=a;const cx=R.x+q.u*R.w,cy=R.y+q.v*R.h;q.cx=cx;
    const ty=yy(ri),b={x0:q.x0,x1:q.x0+q.w};const lx=clamp(cx,b.x0+10,b.x1-10);lead(c,lx,ty+(ty<cy?14:-14),cx,cy,t,q.k);tag(c,q.txt,q.x0,ty,{align:'left'});c.globalAlpha=1}));
  /* re-pack with the real picture position */
  const rT2=packRows(top.map(q=>({...q,cx:0})).map(q=>({...q,cx:R.x+q.u*R.w})),IW),rB2=packRows(bot.map(q=>({...q,cx:R.x+q.u*R.w})),IW);
  place(rT2,ri=>R.y-16-(rT2.length-1-ri)*34-1);place(rB2,ri=>R.y+R.h+18+ri*34);
  caption(c,sc,true,rev(sc,t,d,0,1))};

/* ---------- diagram ----------
   DIAGRAM SHAPES (coordinates 0..100 across the width and down the diagram area; r in x units):
   {box:[x,y,w,h],label,col,fill}  {circle:[x,y,r],label,col,fill}  {line:[x0,y0,x1,y1,…],col,dash}
   {arrow:[x0,y0,x1,y1],col}  {flow:[x0,y0,x1,y1,…],col}  {text:[x,y,'words'],size,col}  {img:'name',rect:[x,y,w,h]}
   each may have at:seconds; col is 'ink'|'mut'|'acc' or a colour */
TPL.diagram=function(c,w,h,t,st,s,dpr,sc,d){const capH=caption(c,sc,false),nH=sc.note?textH(c,sc.note,IW,12,{w:500})+8:0,AH=H-capH-nH,X=x=>PAD+x/100*IW,Y=y=>y/100*AH,U=r=>r/100*IW;
  const S=sc.shapes||[],n=S.length+(sc.labels||[]).length;
  S.forEach((q,k)=>{const a=q.at!=null?ease((t-q.at)/.45):rev(sc,t,d*.6,k,S.length);if(a<=0)return;c.globalAlpha=a;const cl=col(q.col||'ink');c.strokeStyle=cl;c.lineWidth=q.lw||2.5;c.setLineDash(q.dash?[6,5]:[]);
    if(q.box){const[x,y,bw,bh]=q.box;rr(c,X(x),Y(y),U(bw),bh/100*AH,8);if(q.fill){c.fillStyle=q.fill===true?P.glass:col(q.fill);c.fill()}c.stroke();if(q.label){const fs=q.size||14,th=textH(c,q.label,U(bw)-10,fs);text(c,q.label,X(x+bw/2),Y(y+bh/2)-th/2,U(bw)-10,fs,{col:q.tcol||'ink'})}}
    if(q.circle){const[x,y,r]=q.circle;c.beginPath();c.arc(X(x),Y(y),U(r),0,7);if(q.fill){c.fillStyle=q.fill===true?P.glass:col(q.fill);c.fill()}c.stroke();if(q.label){const fs=q.size||13,th=textH(c,q.label,U(r)*1.7,fs);text(c,q.label,X(x),Y(y)-th/2,U(r)*1.7,fs,{col:q.tcol||'ink'})}}
    const pts=a=>{const p=[];for(let i=0;i<a.length;i+=2)p.push([X(a[i]),Y(a[i+1])]);return p};
    if(q.line||q.flow){const p=pts(q.line||q.flow);c.beginPath();p.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.stroke();if(q.flow){c.setLineDash([]);flow(c,p,t,40,22,3.2,cl)}}
    if(q.arrow){const[x0,y0,x1,y1]=q.arrow;c.setLineDash([]);arrow(c,X(x0),Y(y0),X(x1),Y(y1),cl,q.lw||2.5)}
    if(q.text){const[x,y,str]=q.text;text(c,str,X(x),Y(y)-(q.size||14)*.6,q.maxW?U(q.maxW):IW,q.size||14,{col:q.col||'ink',w:q.w||600})}
    if(q.img){const[x,y,iw,ih]=q.rect;pic(c,q.img,X(x),Y(y),U(iw),ih/100*AH,t,{frame:q.frame,crop:q.crop})}
    c.setLineDash([]);c.globalAlpha=1});
  (sc.labels||[]).forEach((q,k)=>{const[x,y,txt,lx,ly]=q,a=rev(sc,t,d,S.length*.6+k,n);if(a<=0)return;c.globalAlpha=a;const b=tag(c,txt,X(lx),Y(ly));if(x!=null)lead(c,clamp(X(x),b.x0+8,b.x1-8),Y(ly)+(Y(y)>Y(ly)?b.h/2:-b.h/2),X(x),Y(y),t,k);c.globalAlpha=1});
  if(nH)text(c,sc.note,W/2,AH+2,IW,12,{w:500,col:'mut'});caption(c,sc,true,rev(sc,t,d,0,1))};

/* ---------- steps ---------- */
TPL.steps=function(c,w,h,t,st,s,dpr,sc,d){const L=sc.steps||[],n=L.length,capH=caption(c,sc,false),avail=H-capH-8,tx=PAD+48,tw=W-PAD-tx;let f=1.3,hs;
  for(let k=0;k<9;k++){hs=L.map(([a,b])=>textH(c,a,tw,18*f,{w:700})+(b?4+textH(c,b,tw,14*f,{w:500}):0));if(hs.reduce((A,B)=>A+B,0)+(n-1)*18*f<=avail)break;f*=.9}
  const tot=hs.reduce((A,B)=>A+B,0)+(n-1)*18*f;let y=Math.max(0,(avail-tot)/2);const cx=PAD+18,ys=[];
  L.forEach((q,k)=>{ys.push(y);y+=hs[k]+18*f});
  let cur=-1;L.forEach((q,k)=>{if(rev(sc,t,d,k,n)>0)cur=k});
  if(n>1){c.strokeStyle=P.line;c.lineWidth=3;c.beginPath();c.moveTo(cx,ys[0]+14);c.lineTo(cx,ys[n-1]+14);c.stroke();if(cur>0){c.strokeStyle=P.acc;c.beginPath();c.moveTo(cx,ys[0]+14);c.lineTo(cx,ys[cur]+14);c.stroke()}}
  L.forEach(([a,b],k)=>{const al=rev(sc,t,d,k,n);if(al<=0)return;c.globalAlpha=al;const y0=ys[k];
    c.fillStyle=k===cur?P.acc:(P.dark?'#0b0e16':'#fff');c.beginPath();c.arc(cx,y0+14,15,0,7);c.fill();c.strokeStyle=P.acc;c.lineWidth=2;c.stroke();
    setFont(c,15,800);c.fillStyle=k===cur?(P.dark?'#111':'#fff'):P.acc;c.textAlign='center';c.textBaseline='middle';c.fillText(String(k+1),cx,y0+14.5);
    const th=text(c,a,tx,y0,tw,18*f,{w:700,align:'left'});if(b)text(c,b,tx,y0+th+4,tw,14*f,{w:500,align:'left',col:'mut'});c.globalAlpha=1});
  caption(c,sc,true,rev(sc,t,d,n-1,n))};

/* ---------- timeline ---------- */
TPL.timeline=function(c,w,h,t,st,s,dpr,sc,d){const L=sc.events||[],n=L.length,capH=caption(c,sc,false),avail=H-capH-8;
  setFont(c,20,700,P.hf);const dw=Math.min(130,Math.max(...L.map(q=>c.measureText(q[0]).width))+4),lx=PAD+dw+16,tx=lx+18,tw=W-PAD-tx;let f=1.25,hs;
  for(let k=0;k<9;k++){hs=L.map(q=>Math.max(24*f,textH(c,q[1],tw,15.5*f,{w:500})));if(hs.reduce((A,B)=>A+B,0)+(n-1)*22*f<=avail)break;f*=.9}
  const tot=hs.reduce((A,B)=>A+B,0)+(n-1)*22*f;let y=Math.max(0,(avail-tot)/2);const ys=L.map((q,k)=>{const v=y;y+=hs[k]+22*f;return v});
  const shown=L.reduce((m,q,k)=>rev(sc,t,d,k,n)>0?k:m,-1);
  c.strokeStyle=P.line;c.lineWidth=3;c.beginPath();c.moveTo(lx,ys[0]);c.lineTo(lx,ys[n-1]+hs[n-1]);c.stroke();
  if(shown>=0){c.strokeStyle=P.acc;c.beginPath();c.moveTo(lx,ys[0]);c.lineTo(lx,ys[shown]+12*f);c.stroke()}
  L.forEach(([dt,tx2],k)=>{const a=rev(sc,t,d,k,n);if(a<=0)return;c.globalAlpha=a;const y0=ys[k];dot(c,lx,y0+12*f,7,k===shown?'acc':'ink');
    setFont(c,Math.min(20,20*f),700,P.hf);c.fillStyle=P.acc;c.textAlign='right';c.textBaseline='middle';c.fillText(dt,lx-14,y0+12*f,dw);
    const th=textH(c,tx2,tw,15.5*f,{w:500});text(c,tx2,tx,y0+12*f-Math.min(th,24*f)/2,tw,15.5*f,{w:500,align:'left'});c.globalAlpha=1});
  caption(c,sc,true,rev(sc,t,d,n-1,n))};

/* ---------- map: a real map with pins; pin labels sit in bands above/below the map (never on top of its own printed names) ---------- */
TPL.map=function(c,w,h,t,st,s,dpr,sc,d){if(!sc._ph)sc._ph={...sc,callouts:sc.pins||[],kb:false};TPL.photo(c,w,h,t,st,s,dpr,sc._ph,d)};

/* ---------- number ---------- */
const fmtN=(v,dec)=>v.toLocaleString('en-US',{minimumFractionDigits:dec||0,maximumFractionDigits:dec||0});
TPL.number=function(c,w,h,t,st,s,dpr,sc,d){const p=ease((t-.4)/1.6),v=lerp(sc.from||0,sc.value,p),str=(sc.prefix||'')+fmtN(v,sc.dec)+(sc.suffix||''),fin=(sc.prefix||'')+fmtN(sc.value,sc.dec)+(sc.suffix||'');
  let fs=78;setFont(c,fs,700,P.hf);while(c.measureText(fin).width>IW&&fs>28){fs-=2;setFont(c,fs,700,P.hf)}
  const lh=sc.label?textH(c,sc.label,IW,21,{w:700}):0,sh=sc.sub?textH(c,sc.sub,IW,15,{w:500}):0,nh=sc.note?textH(c,sc.note,IW,12,{w:500}):0,tot=fs+16+lh+(sh?10+sh:0);
  let y=(H-nh-tot)/2;setFont(c,fs,700,P.hf);c.fillStyle=P.acc;c.textAlign='center';c.textBaseline='middle';c.fillText(str,W/2,y+fs/2);y+=fs+16;
  const a=ease((t-1.6)/.5);c.globalAlpha=a;y+=text(c,sc.label,W/2,y,IW,21,{w:700});if(sh){y+=10;text(c,sc.sub,W/2,y,IW,15,{w:500,col:'mut'})}c.globalAlpha=1;
  if(nh)text(c,sc.note,W/2,H-nh,IW,12,{w:500,col:'mut'})};

/* ---------- bars ---------- */
TPL.bars=function(c,w,h,t,st,s,dpr,sc,d){const L=sc.items||[],n=L.length,capH=caption(c,sc,false),nh=sc.note?textH(c,sc.note,IW,12,{w:500})+8:0,avail=H-capH-nh,mx=Math.max(...L.map(q=>q[1]));
  const rowH=Math.min(96,avail/n),bh=Math.min(34,rowH*.36);setFont(c,17,700);const vw=Math.max(...L.map(q=>c.measureText(q[2]!=null?String(q[2]):fmtN(q[1])).width))+12;let y=(avail-rowH*n)/2;
  L.forEach(([lb,val,disp],k)=>{const a=rev(sc,t,d,k,n),yy=y+k*rowH;if(a<=0)return;c.globalAlpha=Math.min(1,a*2);text(c,lb,PAD,yy+rowH*.1,IW,16.5,{w:600,align:'left'});
    const by=yy+rowH*.1+25,bw=(IW-vw)*val/mx*a;c.fillStyle=k===(sc.hi==null?-1:sc.hi)?P.acc:P.dark?'rgba(255,255,255,.75)':P.ink;c.globalAlpha=Math.min(1,a*2)*(k===sc.hi?1:.85);rr(c,PAD,by,Math.max(2,bw),bh,5);c.fill();c.globalAlpha=Math.min(1,a*2);
    setFont(c,17,700);c.fillStyle=P.acc;c.textAlign='left';c.textBaseline='middle';c.fillText(disp!=null?String(disp):fmtN(val),PAD+bw+8,by+bh/2);c.globalAlpha=1});
  if(nh)text(c,sc.note,W/2,avail+2,IW,12,{w:500,col:'mut'});caption(c,sc,true,rev(sc,t,d,n-1,n))};

/* ---------- before / after: two pictures, or two text panels ---------- */
TPL.beforeafter=function(c,w,h,t,st,s,dpr,sc,d){const A=sc.before||{},B=sc.after||{},capH=caption(c,sc,false),avail=H-capH-6,ar=q=>q.img?((PICS[q.img]||{}).ar||1.5):1;
  const a1=rev(sc,t,d,0,2),a2=rev(sc,t,d,1,2),imgs=A.img||B.img,stack=sc.stack!=null?sc.stack:(!imgs||(ar(A)>1.15&&ar(B)>1.15));
  const tpanel=(q,x,y,pw,f,draw,k)=>{const lh=textH(c,q.label,pw-24,19*f,{w:700,fam:P.hf}),rows=(q.lines||[]).map(l=>textH(c,l,pw-44,16*f,{w:500})),hh=14+lh+10+rows.reduce((a,b)=>a+b+10*f,0)+4;
    if(!draw)return hh;c.fillStyle=P.glass;rr(c,x,y,pw,hh,12);c.fill();c.strokeStyle=k?P.acc:P.line;c.lineWidth=k?2:1.5;c.stroke();
    let yy=y+14;text(c,q.label,x+pw/2,yy,pw-24,19*f,{w:700,fam:P.hf,col:k?'acc':'ink'});yy+=lh+10;
    (q.lines||[]).forEach((l,i)=>{dot(c,x+22,yy+8*f,3.5,k?'acc':'mut');text(c,l,x+34,yy,pw-44,16*f,{w:500,align:'left'});yy+=rows[i]+10*f});return hh};
  const ipanel=(q,x,y,pw,ph,k)=>{let yy=y;const lh=textH(c,q.label,pw,17,{w:700,fam:P.hf});text(c,q.label,x+pw/2,yy,pw,17,{w:700,fam:P.hf,col:k?'acc':'ink'});yy+=lh+6;
    const lines=(q.lines||[]).join('\n'),th=lines?textH(c,lines,pw-8,14,{w:500}):0;pic(c,q.img,x,yy,pw,ph-lh-6-(th?th+8:0),t,{crop:q.crop});if(lines)text(c,lines,x+pw/2,y+ph-th,pw-8,14,{w:500,col:'mut'})};
  if(!imgs){let f=1.15,h1,h2;for(let g=0;g<8;g++){h1=tpanel(A,PAD,0,IW,f,false);h2=tpanel(B,PAD,0,IW,f,false);if(h1+h2+40<=avail)break;f*=.92}
    const y0=Math.max(0,(avail-h1-h2-40)/2);if(a1>0){c.globalAlpha=a1;tpanel(A,PAD,y0,IW,f,true,0)}
    if(a2>0){c.globalAlpha=a2;arrow(c,W/2,y0+h1+6,W/2,y0+h1+34,P.acc,3);tpanel(B,PAD,y0+h1+40,IW,f,true,1)}c.globalAlpha=1}
  else if(stack){const ph=(avail-30)/2;if(a1>0){c.globalAlpha=a1;ipanel(A,PAD,0,IW,ph,0)}if(a2>0){c.globalAlpha=a2;arrow(c,W/2,ph+4,W/2,ph+26,P.acc,3);ipanel(B,PAD,ph+30,IW,ph,1)}c.globalAlpha=1}
  else{const pw=(IW-34)/2;if(a1>0){c.globalAlpha=a1;ipanel(A,PAD,0,pw,avail,0)}if(a2>0){c.globalAlpha=a2;arrow(c,PAD+pw+5,avail/2,PAD+pw+29,avail/2,P.acc,3);ipanel(B,W-PAD-pw,0,pw,avail,1)}c.globalAlpha=1}
  caption(c,sc,true,a2)};

/* ---------- table ---------- */
TPL.table=function(c,w,h,t,st,s,dpr,sc,d){const cols=sc.cols||[],rows=sc.rows||[],nc=cols.length,capH=caption(c,sc,false),nh=sc.note?textH(c,sc.note,IW,12,{w:500})+8:0,avail=H-capH-nh;
  setFont(c,14,600);const need=cols.map((q,k)=>Math.max(tokW(c,q,14.5,700),...rows.map(r=>Math.max(tokW(c,r[k],14,k?500:700),Math.sqrt(c.measureText(r[k]).width*90))))+16),tot0=need.reduce((a,b)=>a+b,0);
  const CW=need.map(v=>Math.max(IW*.12,v/tot0*IW)),cs=CW.reduce((a,b)=>a+b,0),cw=k=>CW[k]*IW/cs,cx=k=>{let x=PAD;for(let i=0;i<k;i++)x+=cw(i);return x};let f=1.3,hh,rh;
  for(let g=0;g<9;g++){const fit=cols.every((q,k)=>tokW(c,q,14.5*f,700)<=cw(k)-10&&rows.every(r=>tokW(c,r[k],14*f,k?500:700)<=cw(k)-12));hh=Math.max(...cols.map((q,k)=>textH(c,q,cw(k)-10,14.5*f,{w:700})))+14;rh=rows.map(r=>Math.max(...r.map((q,k)=>textH(c,q,cw(k)-12,14*f,{w:k?500:700})))+16*f);if(fit&&hh+rh.reduce((A,B)=>A+B,0)<=avail)break;f*=.92}
  const tot=hh+rh.reduce((A,B)=>A+B,0);let y=Math.max(0,(avail-tot)/2);
  cols.forEach((q,k)=>text(c,q,cx(k)+cw(k)/2,y+7,cw(k)-10,14.5*f,{w:700,col:'acc'}));c.strokeStyle=P.acc;c.lineWidth=2;c.beginPath();c.moveTo(PAD,y+hh);c.lineTo(W-PAD,y+hh);c.stroke();y+=hh;
  const hi=new Set((sc.hi||[]).map(q=>q.join(',')));
  rows.forEach((r,ri)=>{const a=rev(sc,t,d,ri,rows.length);if(a>0){c.globalAlpha=a;if(ri%2===0){c.fillStyle=P.glass;c.fillRect(PAD,y,IW,rh[ri])}
    r.forEach((q,k)=>{if(hi.has(ri+','+k)){c.strokeStyle=P.acc;c.lineWidth=2;rr(c,cx(k)+3,y+3,cw(k)-6,rh[ri]-6,6);c.stroke()}const th=textH(c,q,cw(k)-12,14*f,{w:k?500:700});text(c,q,k?cx(k)+cw(k)/2:cx(k)+6,y+(rh[ri]-th)/2,cw(k)-12,14*f,{w:k?500:700,align:k?'center':'left'})});c.globalAlpha=1}y+=rh[ri]});
  if(nh)text(c,sc.note,W/2,avail+2,IW,12,{w:500,col:'mut'});caption(c,sc,true,rev(sc,t,d,rows.length-1,rows.length))};

/* ---------- card ---------- */
TPL.card=function(c,w,h,t,st,s,dpr,sc,d){let fs=38,bh;for(;fs>18;fs-=2){bh=textH(c,sc.big,IW,fs,{w:700,fam:P.hf});if(bh<=H*.5)break}
  const body=sc.body?textH(c,sc.body,IW-20,16.5,{w:500}):0,nh=sc.note?textH(c,sc.note,IW,12,{w:500}):0,tot=bh+(body?22+body:0);let y=(H-nh-tot)/2;
  c.globalAlpha=ease((t-.2)/.6);text(c,sc.big,W/2,y,IW,fs,{w:700,fam:P.hf});y+=bh+22;c.fillStyle=P.acc;c.fillRect(W/2-26,y-13,52,3);
  c.globalAlpha=rev(sc,t,d,1,2);if(body)text(c,sc.body,W/2,y,IW-20,16.5,{w:500,col:'mut'});c.globalAlpha=1;if(nh)text(c,sc.note,W/2,H-nh,IW,12,{w:500,col:'mut'})};
})();
