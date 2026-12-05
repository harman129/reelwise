const HYD=[
 function(c,w,h,t,st,s,dpr){const gy=h*.76;c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=2*dpr;c.beginPath();c.moveTo(0,gy);c.lineTo(w,gy);c.stroke();
   const S=s*.85,X=w*.48,boom=.25+.3*(.5-.5*Math.cos(t*1.2));exc(c,X,gy,S,boom,.3+.4*Math.sin(t*1.2),t*2);
   const r=(26+6*Math.sin(t*4))*S;c.strokeStyle=`rgba(255,210,74,${.5+.4*Math.sin(t*4)})`;c.lineWidth=3*dpr;c.setLineDash([6*dpr,6*dpr]);c.beginPath();c.arc(X+10*S,gy-62*S,r+12*S,0,7);c.stroke();c.setLineDash([]);
   drip(c,w*.1,gy-26*s,.75*s,t,{wave:true,happy:true});label(c,'the hydraulic cylinder',X+10*S,gy-62*S-r-26*S,13*s,'#ffd24a')},
 function(c,w,h,t,st,s,dpr){if(st.px!=null)st.rpm=800+1400*Math.max(0,Math.min(1,st.px*dpr/w));const rpm=st.rpm||1200;st.th=(st.th||0)+st.dt*rpm/60*Math.PI*2*.06;
   const cx=w*.5,cy=h*.47,N=12,R=46*s,hh=6*s,Ro=R+hh,Rr=R-hh,Rh=Ro+2.5*s,p=Math.PI*2/N,th=st.th,cL=cx-R,cR=cx+R,offR=p/2+Math.PI;
   const tooth=(x,y,a0,col)=>{c.beginPath();for(let k=0;k<N;k++){const a=a0+k*p;[[-.5,Rr],[-.26,Rr],[-.14,Ro],[.14,Ro],[.26,Rr]].forEach(([f,r],j)=>{const A=a+f*p;(k||j)?c.lineTo(x+Math.cos(A)*r,y+Math.sin(A)*r):c.moveTo(x+Math.cos(A)*r,y+Math.sin(A)*r)})}c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1.2*s;c.stroke();c.fillStyle='#1f2937';c.beginPath();c.arc(x,y,R*.28,0,7);c.fill();c.fillStyle='#9ca3af';c.beginPath();c.arc(x,y,R*.1,0,7);c.fill()};
   const tankY=cy+165*s;boxL(c,cx,tankY+22*s,220*s,56*s,'',null,s);c.fillStyle=AMB+'aa';c.beginPath();c.moveTo(cx-108*s,tankY+10*s);for(let x=0;x<=216;x+=8)c.lineTo(cx-108*s+x*s,tankY+8*s+Math.sin(x*.08+t*3)*2*s);c.lineTo(cx+108*s,tankY+48*s);c.lineTo(cx-108*s,tankY+48*s);c.fill();label(c,'TANK',cx+70*s,tankY+30*s,12*s,'#fff');
   const sp=rpm/1200*45*s,inl=[[cx,tankY+14*s],[cx,cy+Rh+18*s]],out=[[cx,cy-Rh-18*s],[cx,cy-150*s],[w*.93,cy-150*s]];pipe(c,inl,18*s,AMB);flow(c,inl,t,sp,16*s,3*s);pipe(c,out,18*s,RED);flow(c,out,t,sp,16*s,3*s);label(c,'to the valve →',w*.72,cy-170*s,12*s,'#fca5a5');
   c.fillStyle='#64748b';rr(c,cx-2*R-Rh+R-14*s,cy-Rh-20*s,4*R+2*(Rh-R)+28*s,2*Rh+40*s,22*s);c.fill();
   c.fillStyle='#0b1220';c.beginPath();c.arc(cL,cy,Rh,0,7);c.arc(cR,cy,Rh,0,7);c.fill();
   c.fillStyle=AMB;c.fillRect(cx-R*.75,cy+3*s,R*1.5,Rh+20*s);c.fillStyle=RED;c.fillRect(cx-R*.75,cy-Rh-20*s,R*1.5,Rh+17*s);
   const pocket=(x,y,a)=>{c.beginPath();c.arc(x,y,Rh-1*s,a-.36*p,a+.36*p);c.arc(x,y,Rr+1*s,a+.36*p,a-.36*p,true);c.closePath();c.fill()};
   for(let k=0;k<N;k++){const a=th+(k+.5)*p;const ca=Math.cos(a),sa=Math.sin(a);if(ca<.35){c.fillStyle=sa>0?AMB:(ca<-.2?AMB:RED);pocket(cL,cy,a)}
     const b=-th+offR+(k+.5)*p,cb=Math.cos(b),sb=Math.sin(b);if(cb>-.35){c.fillStyle=sb>0?AMB:(cb>.2?AMB:RED);pocket(cR,cy,b)}}
   tooth(cL,cy,th,'#a8b3c2');tooth(cR,cy,-th+offR,'#cbd5e1');
   const arcArrow=(x,y,r,a0,a1,col)=>{c.strokeStyle=col;c.lineWidth=3*s;c.beginPath();c.arc(x,y,r,a0,a1,a1<a0);c.stroke();const d=a1>a0?1:-1,ex=x+Math.cos(a1)*r,ey=y+Math.sin(a1)*r,tx=-Math.sin(a1)*d,ty=Math.cos(a1)*d;c.fillStyle=col;c.beginPath();c.moveTo(ex+tx*9*s,ey+ty*9*s);c.lineTo(ex-ty*6*s,ey+tx*6*s);c.lineTo(ex+ty*6*s,ey-tx*6*s);c.fill()};
   arcArrow(cL,cy,Rh+30*s,Math.PI*.62,Math.PI*1.38,'#fde68a');arcArrow(cR,cy,Rh+30*s,Math.PI*.38,-Math.PI*.38,'#fde68a');
   const a0=th+.5*p;if(Math.cos(a0)<.3)drip(c,cL+Math.cos(a0)*(R+1*s),cy+Math.sin(a0)*(R+1*s)-4*s,.2*s,t,{happy:true});
   label(c,'oil rides around the outside,',14*s,cy+Rh+40*s,11*s,'#fde68a','left');label(c,'sealed by the housing',14*s,cy+Rh+55*s,11*s,'#fde68a','left');
   label(c,'teeth part → suction',w-12*s,cy+Rh+48*s,11*s,'#fde68a','right');label(c,'teeth mesh → squeezed out',w-12*s,cy-Rh-48*s,11*s,'#fca5a5','right');
   const gpm=rpm*2.5/231;label(c,`${Math.round(rpm).toLocaleString()} rpm  →  ${gpm.toFixed(1)} gpm of flow`,cx,tankY+80*s,15*s,'#fff');label(c,'↔ drag to change engine speed',cx,tankY+104*s,12*s,'rgba(255,255,255,.6)')},
 function(c,w,h,t,st,s,dpr){st.n=st.n||1;if(st.down&&!st.wd)st.n=st.n%6+1;st.wd=st.down;const n=st.n,psiT=n*500;st.p=(st.p||0)+(psiT-(st.p||0))*.06;
   const cx=w*.5,cy=h*.55,px=w*.14,py=cy+70*s,cyX=w*.66,top=cy-40*s,bot=cy+70*s;
   gear(c,px,py,20*s,8,t*3,'#94a3b8',s);label(c,'pump',px,py+38*s,12*s,'#cbd5e1');
   const p=[[px+28*s,py],[cyX,py],[cyX,bot]];pipe(c,p,14*s,RED);flow(c,p,t,60*s,18*s,2.5*s);
   const lift=((t*.1)%1),py2=bot-10*s-lift*60*s;
   c.fillStyle='rgba(255,255,255,.06)';c.fillRect(cyX-30*s,top,60*s,bot-top);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;c.strokeRect(cyX-30*s,top,60*s,bot-top);
   c.fillStyle=RED;c.fillRect(cyX-28*s,py2,56*s,bot-py2);c.fillStyle=C.steel;c.fillRect(cyX-30*s,py2-8*s,60*s,8*s);c.fillRect(cyX-8*s,py2-60*s,16*s,52*s);
   for(let i=0;i<n;i++){const y=py2-60*s-(i+1)*20*s;c.fillStyle=i%2?'#475569':'#64748b';rr(c,cyX-40*s,y,80*s,18*s,4*s);c.fill();label(c,'5,000 lb',cyX,y+9*s,10*s,'#fff')}
   c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=3*s;c.beginPath();c.moveTo(w*.38,py);c.lineTo(w*.38,cy-10*s);c.stroke();gauge(c,w*.38,cy-40*s,34*s,st.p,4000,s);
   label(c,`${(n*5000).toLocaleString()} lb ÷ 10 in² = ${n*500} psi`,cx,bot+60*s,15*s,'#fff');label(c,'tap to add weight',cx,bot+86*s,12*s,'rgba(255,255,255,.6)')},
 function(c,w,h,t,st,s,dpr){
   if(st.down){st.touched=1;st.u=Math.max(-1,Math.min(1,(st.px*dpr-w*.5)/(70*s)))}else if(st.touched)st.u=(st.u||0)*.88;else{const k=(t%8)/8;st.u=k<.1?0:k<.4?Math.min(1,(k-.1)*6):k<.5?0:k<.8?-Math.min(1,(k-.5)*6):0}
   const u=st.u||0,cx=w*.5,cy=h*.56,U=s*.85,X=v=>cx+v*U,Y=v=>cy+v*U,off=u*30;
   /* body grooves (x centre, label) and spool lands (x centre) in valve units */
   const G={T1:-120,A:-60,P:0,B:60,T2:120},GW=30,LW=36,lands=[-178+off,-60+off,60+off,178+off];
   const gap=(g)=>[G[g]-GW/2,G[g]+GW/2];
   const ch=[];for(let i=0;i<3;i++)ch.push([lands[i]+LW/2,lands[i+1]-LW/2]);
   const ov=(a,b)=>Math.max(0,Math.min(a[1],b[1])-Math.max(a[0],b[0]));
   const conn={};const chamCol=[];
   ch.forEach((cc,i)=>{const open={};Object.keys(G).forEach(g=>{const o=ov(cc,gap(g));if(o>.5)open[g]=o});chamCol[i]=open.P?'P':(open.T1||open.T2)?'T':'X';
     ['A','B'].forEach(g=>{if(open[g]){if(open.P)conn[g]={to:'P',o:open[g]};else if(open.T1||open.T2)conn[g]={to:'T',o:open[g],via:open.T1?'T1':'T2'}}})});
   const portCol=g=>g==='P'?RED:g[0]==='T'?BLUE:conn[g]?(conn[g].to==='P'?RED:BLUE):'#92400e';
   /* cylinder: B -> cap end (right), A -> rod end (left); P->B extends rod to the left */
   const vB=conn.B&&conn.B.to==='P'?conn.B.o:0,vA=conn.A&&conn.A.to==='P'?conn.A.o:0,spd=(vB-vA)/GW;
   st.x=Math.max(0,Math.min(1,(st.x==null?.5:st.x)+spd*st.dt*.35));
   const cyY=Y(-170),b0=X(-110),b1=X(110),r=24*U,xp=b1-16*U-st.x*(b1-b0-40*U);
   const capC=portCol('B'),rodC=portCol('A');
   c.fillStyle=rodC;c.fillRect(b0+2*U,cyY-r+2*U,xp-b0-2*U,2*r-4*U);c.fillStyle=capC;c.fillRect(xp+10*U,cyY-r+2*U,b1-xp-12*U,2*r-4*U);
   c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2.5*U;c.strokeRect(b0,cyY-r,b1-b0,2*r);c.fillStyle=C.steel;c.fillRect(xp,cyY-r+2*U,10*U,2*r-4*U);c.fillRect(X(-170)+0,cyY-7*U,xp-X(-170),14*U);
   label(c,spd>.05?'rod extending ←':spd<-.05?'rod retracting →':'cylinder locked',cx,cyY-r-14*U,12*U,'#fff');
   const lA=[[X(-60),Y(-50)],[X(-60),Y(-110)],[X(-95),Y(-110)],[X(-95),cyY+r]],lB=[[X(60),Y(-50)],[X(60),Y(-110)],[X(95),Y(-110)],[X(95),cyY+r]];
   pipe(c,lA,10*U,rodC);pipe(c,lB,10*U,capC);
   const lP=[[X(-150),Y(95)],[X(0),Y(95)],[X(0),Y(50)]],lT=[[X(-120),Y(50)],[X(-120),Y(75)],[X(150),Y(75)],[X(150),Y(95)]],lT2=[[X(120),Y(50)],[X(120),Y(75)],[X(150),Y(75)],[X(150),Y(95)]];
   pipe(c,lP,10*U,RED);pipe(c,lT,10*U,BLUE);pipe(c,lT2,10*U,BLUE);
   c.fillStyle='#111827';c.beginPath();c.arc(X(-150),Y(95),16*U,0,7);c.fill();gear(c,X(-150),Y(95),9*U,8,t*4,'#94a3b8',U);label(c,'pump',X(-150),Y(122),11*U,'#cbd5e1');
   boxL(c,X(150),Y(110),60*U,28*U,'TANK',null,U);
   /* valve body */
   c.fillStyle='#64748b';rr(c,X(-195),Y(-50),390*U,100*U,10*U);c.fill();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.5*U;c.stroke();
   Object.keys(G).forEach(g=>{const x=G[g],up=g==='A'||g==='B';c.fillStyle=portCol(g);c.fillRect(X(x-GW/2),Y(-25),GW*U,50*U);c.fillRect(X(x-7),up?Y(-50):Y(25),14*U,25*U)});
   ch.forEach((cc,i)=>{c.fillStyle=chamCol[i]==='P'?RED:chamCol[i]==='T'?BLUE:'#92400e';c.fillRect(X(cc[0]),Y(-15),(cc[1]-cc[0])*U,30*U)});
   c.fillStyle='#0b1220';c.fillRect(X(-195),Y(-15),Math.max(0,X(lands[0]-LW/2)-X(-195)),30*U);c.fillRect(X(lands[3]+LW/2),Y(-15),Math.max(0,X(195)-X(lands[3]+LW/2)),30*U);
   /* flow particles through the valve */
   Object.entries(conn).forEach(([g,cn])=>{const sp=cn.o/GW*70*U,src=cn.to==='P'?'P':cn.via,xs=G[src],xg=G[g];
     let path=cn.to==='P'?[[X(xs),Y(45)],[X(xs),Y(0)],[X(xg),Y(0)],[X(xg),Y(-48)]]:[[X(xg),Y(-48)],[X(xg),Y(0)],[X(xs),Y(0)],[X(xs),Y(45)]];
     flow(c,path,t,sp,13*U,2.4*U);
     const line=g==='A'?lA:lB;flow(c,cn.to==='P'?line:line.slice().reverse(),t,sp,13*U,2.4*U);
     flow(c,cn.to==='P'?lP:(src==='T1'?lT:lT2),t,sp,13*U,2.4*U);
     const edge=cn.to==='P'?(xg>xs?xg-GW/2:xg+GW/2):(xg>xs?xg-GW/2:xg+GW/2);c.strokeStyle='#fff';c.lineWidth=2*U;c.beginPath();c.moveTo(X(edge),Y(-15));c.lineTo(X(edge),Y(15));c.stroke()});
   /* spool */
   c.fillStyle='#9ca3af';c.fillRect(X(-212+off),Y(-5),424*U,10*U);
   lands.forEach(x=>{c.fillStyle='#e5e7eb';c.fillRect(X(x-LW/2),Y(-15),LW*U,30*U);c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1*U;c.strokeRect(X(x-LW/2),Y(-15),LW*U,30*U)});
   [[-1],[1]].forEach(([d])=>{const a=X(d*196),b=X(d*(218)+off);c.strokeStyle='#facc15';c.lineWidth=2*U;c.beginPath();for(let i=0;i<=9;i++){c.lineTo(a+(b-a)*i/9,Y(i%2?-9:9))}c.stroke()});
   ['T','A','P','B','T'].forEach((n,i)=>{const x=[-120,-60,0,60,120][i];label(c,n,X(x),(n==='A'||n==='B')?Y(-60):Y(60)+(n==='P'?0:0),12*U,'#fff')});
   label(c,'land',X(lands[1]),Y(-28),10*U,'#0b1220');
   const msg=Math.abs(u)<.05?'Centred: lands cover A and B. Oil is trapped, cylinder held.':u>0?`Spool right: P → B, A → T (open ${Math.round(Math.min(1,(conn.B?conn.B.o:0)/GW)*100)}%)`:`Spool left: P → A, B → T (open ${Math.round(Math.min(1,(conn.A?conn.A.o:0)/GW)*100)}%)`;
   label(c,msg,cx,Y(142),12*U,'#fff');
   const jx=cx,jy=Y(228);c.fillStyle='#111827';c.beginPath();c.ellipse(jx,jy,36*U,10*U,0,0,7);c.fill();c.strokeStyle='#9ca3af';c.lineWidth=6*U;c.beginPath();c.moveTo(jx,jy);c.lineTo(jx+Math.sin(u*.6)*50*U,jy-Math.cos(u*.6)*50*U);c.stroke();
   c.fillStyle='#ef4444';c.beginPath();c.arc(jx+Math.sin(u*.6)*50*U,jy-Math.cos(u*.6)*50*U,11*U,0,7);c.fill();label(c,'↔ drag: a little = slow, all the way = fast',jx,jy+22*U,11*U,'rgba(255,255,255,.6)')},
 function(c,w,h,t,st,s,dpr){const T=6,ph=t%T,ext=ph<3.6,pos=ext?ph/3.6:1-(ph-3.6)/2.4;const cx=w*.5,cy=h*.5,b0=cx-150*s,b1=cx+90*s,r=40*s,xp=b0+10*s+pos*(b1-b0-40*s),rod=12*s;
   c.fillStyle=ext?RED:BLUE;c.fillRect(b0+3*s,cy-r+3*s,xp-b0-3*s,2*r-6*s);c.fillStyle=ext?BLUE:RED;c.fillRect(xp+14*s,cy-r+3*s,b1-xp-17*s,2*r-6*s);
   c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=4*s;c.strokeRect(b0,cy-r,b1-b0,2*r);
   c.fillStyle=C.steel;c.fillRect(xp,cy-r+3*s,14*s,2*r-6*s);c.fillStyle='#111';c.fillRect(xp+2*s,cy-r+3*s,3*s,2*r-6*s);c.fillRect(xp+9*s,cy-r+3*s,3*s,2*r-6*s);
   c.fillStyle='#d1d5db';c.fillRect(xp+14*s,cy-rod,(b1-xp)+80*s,2*rod);
   const pl=[[b0+12*s,cy-r-50*s],[b0+12*s,cy-r]],pr=[[b1-12*s,cy-r-50*s],[b1-12*s,cy-r]];pipe(c,pl,10*s,ext?RED:BLUE);pipe(c,pr,10*s,ext?BLUE:RED);
   flow(c,ext?pl:pl.slice().reverse(),t,50*s,12*s,2*s);flow(c,ext?pr.slice().reverse():pr,t,ext?40*s:70*s,12*s,2*s);
   c.fillStyle='#fff';const ys=ext?[-30,-18,-6,6,18,30]:[-30,-22,22,30];ys.forEach(y=>{const x=ext?xp-4*s:xp+18*s,d=ext?1:-1;c.beginPath();c.moveTo(x-d*12*s,cy+y*s);c.lineTo(x,cy+y*s);c.lineTo(x-d*5*s,cy+y*s-4*s);c.moveTo(x,cy+y*s);c.lineTo(x-d*5*s,cy+y*s+4*s);c.strokeStyle='#fff';c.lineWidth=1.8*s;c.stroke()});
   label(c,ext?'EXTEND: oil pushes the full piston face':'RETRACT: only the ring around the rod',cx,cy+r+28*s,13.5*s,'#fff');label(c,ext?'more force, slower':'less force, faster',cx,cy+r+48*s,12.5*s,'#ffd24a');
   const by=cy+r+95*s;c.fillStyle=AMB;c.fillRect(cx-100*s,by,200*s,16*s);c.fillRect(cx-100*s,by+36*s,198*s,16*s);label(c,'0 psi',cx-110*s,by+8*s,11*s,'#fff','right');label(c,'3,000 psi',cx-110*s,by+44*s,11*s,'#fff','right');label(c,'≈1% smaller',cx+108*s,by+44*s,11*s,'#ffd24a','left')},
 function(c,w,h,t,st,s,dpr){if(st.down)st.touched=1;const push=st.touched?st.down:(t%7)<4;const set=3500;st.p=st.p||300;st.p+=push?Math.min(60,(set+80-st.p)*.06):(300-st.p)*.05;st.p=Math.min(set+40,st.p);const open=st.p>set-30;
   const cx=w*.5,cy=h*.5,ry=cy-110*s,b0=w*.08,b1=b0+140*s;
   c.fillStyle=RED;c.fillRect(b0+3*s,ry-20*s,110*s,40*s);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2.5*s;c.strokeRect(b0,ry-22*s,b1-b0,44*s);
   const shake=push&&open?Math.sin(t*60)*1.5*s:0;c.fillStyle=C.steel;c.fillRect(b0+110*s,ry-20*s,10*s,40*s);c.fillRect(b0+120*s,ry-7*s,w*.6-b0-120*s+shake,14*s);
   c.fillStyle='#57534e';c.beginPath();const rx=w*.6+shake;c.moveTo(rx,ry-60*s);c.lineTo(rx+60*s,ry-75*s);c.lineTo(rx+95*s,ry-20*s);c.lineTo(rx+80*s,ry+40*s);c.lineTo(rx+10*s,ry+50*s);c.lineTo(rx-4*s,ry);c.closePath();c.fill();label(c,'rock',rx+45*s,ry-10*s,12*s,'#e7e5e4');
   const vx=cx-10*s,vy=cy+50*s;const inP=[[b0+20*s,ry+22*s],[b0+20*s,vy+40*s],[vx-30*s,vy+40*s]];pipe(c,inP,12*s,RED);
   c.fillStyle='#1e293b';rr(c,vx-30*s,vy-70*s,60*s,140*s,8*s);c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;c.stroke();
   const lift=open?Math.min(14,(st.p-(set-30))*.4)*s:0,pyy=vy+30*s-lift;c.fillStyle=RED+'cc';c.fillRect(vx-26*s,vy+30*s,52*s,36*s);
   c.fillStyle='#e5e7eb';c.beginPath();c.moveTo(vx-14*s,pyy-10*s);c.lineTo(vx+14*s,pyy-10*s);c.lineTo(vx,pyy+12*s);c.closePath();c.fill();
   c.strokeStyle='#facc15';c.lineWidth=2.5*s;c.beginPath();const sy0=pyy-10*s,sy1=vy-60*s;for(let i=0;i<=10;i++){const y=sy0+(sy1-sy0)*i/10;c.lineTo(vx+(i%2?-12:12)*s,y)}c.stroke();label(c,'spring',vx-50*s,vy-30*s,11*s,'#fde68a','right');label(c,'poppet',vx-50*s,pyy,11*s,'#fff','right');
   const outP=[[vx+30*s,pyy-4*s],[w*.82,pyy-4*s],[w*.82,vy+90*s]];pipe(c,outP,12*s,open?BLUE:'#334155');if(open)flow(c,outP,t,90*s,14*s,2.5*s);boxL(c,w*.82,vy+110*s,90*s,36*s,'TANK',null,s);
   gauge(c,w*.78,cy-30*s,32*s,st.p,4000,s);label(c,'relief set: 3,500 psi',cx,vy+150*s,13*s,'#fff');label(c,open?'CRACKED OPEN → dumping oil to tank':st.touched?'hold anywhere to push':'pushing… pressure rising',cx,vy+172*s,12.5*s,open?'#93c5fd':'rgba(255,255,255,.65)')},
 function(c,w,h,t,st,s,dpr){if(st.down&&!st.wd&&!st.bled){st.bled=t}st.wd=st.down;if(!st.bled&&t>9)st.bled=t;const bl=st.bled?Math.min(1,(t-st.bled)/2.5):0;
   const cx=w*.5,cy=h*.52,top=cy-60*s,bot=cy+110*s,amp=(1-bl)*16*s,bounce=Math.sin(t*8)*Math.exp(-(t%2.4)*1.4)*amp,py=cy+(1-bl)*10*s+bounce;
   c.fillStyle=AMB;c.fillRect(cx-38*s,py,76*s,bot-py);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2.5*s;c.strokeRect(cx-40*s,top,80*s,bot-top);
   const rng=mulberry(3);for(let i=0;i<12;i++){let bx=cx-28*s+rng()*56*s,by=py+14*s+rng()*(bot-py-24*s);const rr0=(4+rng()*6)*s;if(bl>0){const k=Math.min(1,bl*1.4-i*.03);if(k>0){bx+=(cx+34*s-bx)*k;by+=(top+10*s-by)*k}if(k>=1)continue}
     const sq=1+bounce/(30*s);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.5*s;c.beginPath();c.ellipse(bx,by,rr0*sq,rr0/sq,0,0,7);c.stroke()}
   c.fillStyle=C.steel;c.fillRect(cx-40*s,py-8*s,80*s,8*s);c.fillRect(cx-8*s,py-80*s,16*s,72*s);c.fillStyle='#64748b';rr(c,cx-55*s,py-112*s,110*s,32*s,5*s);c.fill();label(c,'boom load',cx,py-96*s,11*s,'#fff');
   c.fillStyle='#ffd24a';c.beginPath();c.arc(cx+34*s,top+10*s,5*s,0,7);c.fill();label(c,'bleed screw',cx+50*s,top+10*s,11*s,'#fde68a','left');
   drip(c,w*.14,bot-20*s,.6*s,t,{wave:bl>=1,happy:bl>=1});
   label(c,bl>=1?'Solid. No more bounce.':st.bled?'bleeding…':'tap to bleed the air',cx,bot+40*s,14*s,bl>=1?'#86efac':'rgba(255,255,255,.75)')},
 function(c,w,h,t,st,s,dpr){const cx=w*.5,cy=h*.54,L=cx-120*s,Rr=cx+120*s,T=cy-130*s,Bt=cy+130*s;
   const loop=[[cx,Bt],[L,Bt],[L,cy+10*s],[L,cy-20*s],[cx-40*s,cy-20*s],[cx-40*s,T],[cx+40*s,T],[cx+40*s,cy-20*s],[Rr,cy-20*s],[Rr,cy+40*s],[Rr,Bt],[cx,Bt]];
   pipe(c,loop.slice(0,3),12*s,AMB);pipe(c,loop.slice(2,6),12*s,RED);pipe(c,loop.slice(6,11),12*s,BLUE);pipe(c,loop.slice(10),12*s,BLUE);flow(c,loop,t,70*s,20*s,2.5*s);
   boxL(c,cx,Bt,110*s,40*s,'TANK',null,s);c.fillStyle='#111827';c.beginPath();c.arc(L,cy+30*s,24*s,0,7);c.fill();gear(c,L,cy+30*s,13*s,8,t*4,'#94a3b8',s);label(c,'PUMP',L-40*s,cy+30*s,11*s,'#fff','right');
   boxL(c,cx-40*s,cy-70*s,60*s,26*s,'VALVE','#334155',s);c.fillStyle='rgba(255,255,255,.08)';c.fillRect(cx-70*s,T-24*s,140*s,48*s);c.strokeStyle='rgba(255,255,255,.6)';c.strokeRect(cx-70*s,T-24*s,140*s,48*s);
   const pp=cx-60*s+(.5+.5*Math.sin(t))*80*s;c.fillStyle=C.steel;c.fillRect(pp,T-22*s,10*s,44*s);c.fillRect(pp+10*s,T-6*s,cx+110*s-pp,12*s);label(c,'CYLINDER',cx,T-40*s,11*s,'#fff');
   boxL(c,Rr,cy+40*s,44*s,56*s,'',null,s);for(let i=0;i<5;i++){c.strokeStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(Rr-16*s,cy+20*s+i*10*s);c.lineTo(Rr+16*s,cy+24*s+i*10*s);c.stroke()}label(c,'FILTER',Rr+30*s,cy+40*s,11*s,'#fff','left');
   const q=along(loop,(t*70*s)%plen(loop));drip(c,q[0],q[1]-10*s,.38*s,t,{happy:true});
   label(c,'Flow → speed',cx,Bt+46*s,15*s,'#ffd24a');label(c,'Load → pressure',cx,Bt+68*s,15*s,'#fca5a5')}
];

/* ===== HYDRAULICS: air + bleeding ===== */
const HYD_AIR=function(c,w,h,t,st,s,dpr){if(tapEdge(st))st.k=t;const ph=st.k!=null?t-st.k:(t%3.2);
  const cy=h*.55,top=cy-40*s,bot=cy+120*s,cw=74*s;
  [[w*.28,false],[w*.72,true]].forEach(([x,air])=>{const sag=air?10*s*(1-Math.exp(-ph*2)):0,b=air?20*s*Math.exp(-ph*1.1)*Math.sin(ph*8):1.5*s*Math.exp(-ph*4)*Math.sin(ph*22),py=cy+sag+b;
    c.fillStyle=AMB;c.fillRect(x-cw/2+2*s,py,cw-4*s,bot-py);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2.5*s;c.strokeRect(x-cw/2,top,cw,bot-top);
    if(air){const rng=mulberry(5),sq=clamp(1+b/(24*s)-sag/(60*s),.55,1.5);for(let i=0;i<11;i++){const bx=x-cw/2+12*s+rng()*(cw-24*s),by=py+14*s+rng()*(bot-py-26*s);bubble(c,bx,by,(4+rng()*5)*s,sq,s)}}
    c.fillStyle=C.steel;c.fillRect(x-cw/2,py-8*s,cw,8*s);c.fillRect(x-8*s,py-70*s,16*s,62*s);c.fillStyle='#64748b';rr(c,x-50*s,py-102*s,100*s,32*s,5*s);c.fill();label(c,'load',x,py-86*s,11*s,'#fff');
    label(c,air?'with air: spongy':'no air: solid',x,bot+26*s,14*s,air?'#fca5a5':'#86efac');label(c,air?'bounces and sinks':'barely moves',x,bot+46*s,12*s,'rgba(255,255,255,.7)')});
  label(c,'tap to drop the load again',w*.5,bot+80*s,12*s,'rgba(255,255,255,.6)')};

const HYD_BLEED=function(c,w,h,t,st,s,dpr){const P=5,cyc=Math.floor(t/P),done=cyc>=5,ph=(t%P)/P,pos=done?0:(ph<.5?ph*2:2-ph*2);
  const cy=h*.5,by0=cy-120*s,b0=w*.1,b1=w*.62,r=22*s,xp=b0+12*s+pos*(b1-b0-50*s);
  const left=Math.max(0,12-cyc*3);
  c.fillStyle=AMB;c.fillRect(b0+2*s,by0-r+2*s,b1-b0-4*s,2*r-4*s);
  const rng=mulberry(9);for(let i=0;i<left;i++){const fx=rng(),bx=b0+14*s+fx*(b1-b0-34*s);if(Math.abs(bx-xp-5*s)<12*s)continue;bubble(c,bx,by0-r+7*s+rng()*4*s,(3+rng()*3)*s,1,s)}
  c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=2.5*s;c.strokeRect(b0,by0-r,b1-b0,2*r);c.fillStyle=C.steel;c.fillRect(xp,by0-r+2*s,10*s,2*r-4*s);c.fillRect(xp+10*s,by0-6*s,b1-xp+30*s,12*s);
  c.fillStyle='#facc15';c.fillRect(b0+30*s,by0-r-8*s,10*s,8*s);label(c,'bleed point (if fitted)',b0+44*s,by0-r-16*s,10.5*s,'#fde68a','left');
  label(c,'↑ air collects at the highest point',(b0+b1)/2,by0+r+16*s,11*s,'#fff');
  const vx=w*.3,vy=cy+10*s;boxL(c,vx,vy,70*s,34*s,'VALVE','#334155',s);
  const hA=[[b0+14*s,by0+r],[b0+14*s,vy],[vx-35*s,vy]],hB=[[b1-14*s,by0+r],[b1-14*s,vy-8*s],[vx+35*s,vy-8*s]];pipe(c,hA,9*s,AMB);pipe(c,hB,9*s,AMB);
  const tx=w*.74,ty=cy+120*s,tw=120*s,th=80*s;const lvl=ty-th/2+14*s+(done?6*s:Math.min(cyc,5)*1.2*s);
  const ret=[[vx,vy+17*s],[vx,cy+70*s],[tx-30*s,cy+70*s],[tx-30*s,ty+th/2-12*s]];pipe(c,ret,9*s,AMB);
  c.fillStyle='#1e293b';rr(c,tx-tw/2,ty-th/2,tw,th,8*s);c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*s;c.stroke();c.fillStyle=AMB+'cc';c.fillRect(tx-tw/2+3*s,lvl,tw-6*s,ty+th/2-3*s-lvl);label(c,'TANK',tx+30*s,ty+20*s,11*s,'#fff');
  c.fillStyle='#94a3b8';rr(c,tx+10*s,ty-th/2-14*s,22*s,14*s,4*s);c.fill();label(c,'breather',tx+38*s,ty-th/2-8*s,10.5*s,'#cbd5e1','left');
  if(!done&&cyc<4){const path=[[b1-14*s,by0+r],[b1-14*s,vy-8*s],[vx+35*s,vy-8*s],[vx,vy+17*s],[vx,cy+70*s],[tx-30*s,cy+70*s],[tx-30*s,ty+th/2-12*s],[tx+21*s,lvl],[tx+21*s,ty-th/2-14*s]];const L=plen(path);
    for(let k=0;k<3;k++){const f=((ph+k*.18)%1);const q=along(path,f*L);bubble(c,q[0],q[1],4*s,1,s)}
    const puff=(ph*3)%1;if(puff<.35){c.strokeStyle=`rgba(255,255,255,${.7-puff*2})`;c.lineWidth=1.5*s;c.beginPath();c.arc(tx+21*s,ty-th/2-22*s-puff*30*s,4*s+puff*14*s,0,7);c.stroke()}}
  label(c,done?'Clear oil. Now top up the tank.':`cycle ${cyc+1} of 5 · low idle · slow, full strokes`,w*.5,ty+th/2+30*s,13.5*s,done?'#86efac':'#fff');
  label(c,done?'(the air was taking up space)':`${left} bubbles left in the cylinder`,w*.5,ty+th/2+50*s,12*s,'rgba(255,255,255,.7)');
  if(done)drip(c,tx-tw/2-34*s,ty,.55*s,t,{wave:true,happy:true})};

/* ----- scene list: titles, narration, timings ----- */
MOTIONS.hyd={topic:'hyd',quiz:'hyd-1',voice:'am_michael',theme:'cartoon',audio:'hyd',dur:[10.68, 28.15, 15.43, 20.04, 18.17, 18.87, 16.51, 29.33, 14.4],scenes:[
{a:"hyd-1",title:"Follow one drop of oil",say:"A thirty tonne excavator lifts its arm using nothing but oil under pressure. Let's follow one drop of oil through the whole system, and see exactly how it happens.",hold:600,draw:HYD[0]},
{a:"hyd-2",title:"The pump makes flow",say:"It starts in the tank. This is the simplest pump, a gear pump. You'll find them on tractors, loaders, and as the pilot pump on excavators. Big excavators use piston pumps for the main work, but the job is the same. Oil gets trapped in the pockets between the teeth, carried around the outside of each gear, and squeezed out where the teeth mesh. And here's the key: a pump makes flow, not pressure. Spin it faster, and you get more flow. Drag sideways to change the engine speed.",hold:2500,draw:HYD[1]},
{a:"hyd-3",title:"Pressure comes from resistance",say:"Pressure only shows up when the oil hits resistance. With a light load, the gauge barely moves. Add weight to the cylinder, and pressure climbs until it can lift it. Pressure equals force divided by area. Tap to stack on more weight.",hold:3000,draw:HYD[2]},
{a:"hyd-4",title:"The valve decides where it goes",say:"Your joystick moves a spool inside the control valve. Push one way, and pump oil goes to one end of the cylinder, while oil from the other end drains back to the tank. Push the other way, and it all reverses. Let go, and springs center the spool, holding the cylinder in place. Drag the joystick to try it.",hold:3000,draw:HYD[3]},
{a:"hyd-5",title:"Inside the cylinder",say:"Inside the cylinder, oil pushes on the full face of the piston to extend. To retract, it only pushes on the ring around the rod. Less area means less force, but the cylinder moves faster. And the oil itself? At three thousand psi, it only shrinks by about one percent.",hold:800,draw:HYD[4]},
{a:"hyd-6",title:"The relief valve keeps it alive",say:"When the bucket hits something it can't move, pressure keeps rising. The relief valve's spring holds a poppet shut until the pressure beats it. Then it cracks open, and dumps oil back to the tank. That groan you hear from a stalled machine? That's the relief valve working. Hold the screen to push against the rock.",hold:3000,draw:HYD[5]},
{a:"hyd-7",title:"Air is the enemy",say:"Air is the enemy. Oil barely squeezes, but air squeezes easily. Bubbles act like little springs, so the boom bounces and the controls feel spongy. Air also makes the pump noisy, and can damage it. Tap to drop the load on both cylinders.",hold:2500,draw:HYD_AIR},
{a:"hyd-8",title:"How bleeding works",say:"So how do you get the air out? Air always rises to the highest point. On most machines, you run the engine at low idle, and slowly cycle each cylinder all the way out and all the way in, four or five times. The moving oil carries the bubbles back to the tank, where they float up and escape through the breather. Some systems also have a bleed point up high. Crack it open until clear, bubble free oil comes out, then close it. Finally, top up the tank, because the air was taking up space.",hold:1500,draw:HYD_BLEED},
{a:"hyd-9",title:"Flow = speed. Load = pressure.",say:"So the loop is: tank, pump, valve, cylinder, and back through the filter to the tank. Remember two rules. Flow sets the speed. Load sets the pressure. With those two, you can troubleshoot almost any hydraulic system.",hold:600,draw:HYD[7]}
]};
