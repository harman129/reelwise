/* ===== CHEMISTRY FROM BASICS: protons, neutrons, electrons ===== */
(()=>{
const PR='#f87171',NE='#94a3b8',EL='#38bdf8',WH='#ffffff',MU='#c7d2fe',GO='#fbbf24';
const P1={n:'chem-gold',box:[.03,.3,.94,.3],kb:1},P5={n:'chem-halite',box:[.2,.3,.6,.28]};
const EL20=[['H','Hydrogen',0],['He','Helium',2],['Li','Lithium',4],['Be','Beryllium',5],['B','Boron',6],['C','Carbon',6],['N','Nitrogen',7],['O','Oxygen',8],['F','Fluorine',10],['Ne','Neon',10],['Na','Sodium',12],['Mg','Magnesium',12],['Al','Aluminium',14],['Si','Silicon',14],['P','Phosphorus',16],['S','Sulfur',16],['Cl','Chlorine',18],['Ar','Argon',22],['K','Potassium',20],['Ca','Calcium',20]];
/* packed nucleus: Z protons + N neutrons in a sunflower-style disc */
const NUC={};function nucleus(c,x,y,Z,N,r,s,seed){const n=Z+N,R=r*Math.sqrt(n)*1.05,key=Z+'/'+N+'/'+seed;if(!NUC[key]){const hsh=i=>{const v=Math.sin((i+1)*12.9898+(seed||0)*78.233)*43758.5453;return v-Math.floor(v)},ord=[...Array(n).keys()].sort((p,q)=>hsh(p)-hsh(q)),rank=[];ord.forEach((v,j)=>rank[v]=j);NUC[key]=rank}const rank=NUC[key];for(let i=0;i<n;i++){const a=i*2.39996,d=R*Math.sqrt((i+.5)/n);c.fillStyle=rank[i]<Z?PR:NE;c.beginPath();c.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,r,0,7);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.8*s;c.stroke()}return R}
function shells(c,x,y,cfg,R0,dR,s,t,skip){cfg.forEach((ne,k)=>{const R=R0+k*dR;c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=1.2*s;c.beginPath();c.arc(x,y,R,0,7);c.stroke();
  for(let i=0;i<ne;i++){if(skip&&skip(k,i))continue;const a=t*(.9-k*.18)+i*2*Math.PI/ne;c.fillStyle=EL;c.beginPath();c.arc(x+Math.cos(a)*R,y+Math.sin(a)*R,4*s,0,7);c.fill()}})}
const cfgOf=Z=>{const o=[];let r=Z;for(const cap of[2,8,8,2]){if(r<=0)break;o.push(Math.min(cap,r));r-=cap}return o};
const D=[
 /* 1 · gold vs lead */
 function(c,w,h,t,st,s){const y=h*.7,a=clamp((t-2)/1,0,1);c.globalAlpha=a;
   nucleus(c,w*.28,y,79,118,2.6*s,s,3);nucleus(c,w*.72,y,82,126,2.6*s,s,5);c.globalAlpha=1;
   if(a>0){label(c,'gold: 79 protons',w*.28,h*.785,14*s,GO);label(c,'lead: 82 protons',w*.72,h*.785,14*s,'#cbd5e1');label(c,'● proton   ● neutron',w*.5,h*.815,11*s,MU)}},
 /* 2 · build an atom (tap) */
 function(c,w,h,t,st,s){if(tapEdge(st)){st.touched=1;st.Z=((st.Z||1)%20)+1}const Z=st.touched?(st.Z||1):(Math.floor(t/1.5)%20)+1,[sym,name,N]=EL20[Z-1];
   const x=w*.5,y=h*.49;shells(c,x,y,cfgOf(Z),34*s,24*s,s,t);nucleus(c,x,y,Z,N,3.6*s,s,1);
   label(c,sym,w*.5,h*.69,34*s,WH);label(c,`${name} · ${Z} proton${Z>1?'s':''} · ${N} neutron${N===1?'':'s'}`,w*.5,h*.735,13.5*s,MU);
   label(c,'electron shells: '+cfgOf(Z).join(', ')+'  (simplified)',w*.5,h*.765,11.5*s,EL);label(c,'tap to add a proton',w*.5,h*.795,11.5*s,'rgba(255,255,255,.65)')},
 /* 3 · isotopes and radiocarbon */
 function(c,w,h,t,st,s){const y=h*.4;nucleus(c,w*.27,y,6,6,4.2*s,s,0);nucleus(c,w*.73,y,6,8,4.2*s,s,2);
   label(c,'carbon-12',w*.27,y+40*s,14*s,WH);label(c,'6 p + 6 n · stable',w*.27,y+58*s,11.5*s,MU);label(c,'carbon-14',w*.73,y+40*s,14*s,GO);label(c,'6 p + 8 n · slowly decays',w*.73,y+58*s,11.5*s,MU);
   const T=(t%12)/11,hl=T*3,x0=w*.14,y0=h*.56,n=48;let left=0;
   for(let i=0;i<n;i++){const life=-Math.log(1-((Math.sin(i*91.7)*43758.5453)%1+1)%1*.999)/Math.LN2,dec=hl>life;if(!dec)left++;const xx=x0+(i%12)*w*.065,yy=y0+Math.floor(i/12)*17*s;c.fillStyle=dec?'#a3e635':GO;c.beginPath();c.arc(xx,yy,5*s,0,7);c.fill()}
   label(c,`${Math.round(hl*5730).toLocaleString()} years: ${left} of ${n} carbon-14 left`,w*.5,h*.665,13.5*s,WH);
   label(c,'● carbon-14   ● turned into nitrogen-14',w*.5,h*.7,11.5*s,MU);label(c,'half-life ≈ 5,730 years → dates wood, bone, cloth',w*.5,h*.735,12*s,GO)},
 /* 4 · sodium gives chlorine an electron */
 function(c,w,h,t,st,s){const ph=t%11,hop=clamp((ph-3)/1.6,0,1),pull=clamp((ph-5.5)/1.5,0,1),y=h*.49,xa=lerp(w*.27,w*.33,pull),xb=lerp(w*.73,w*.67,pull);
   shells(c,xa,y,[2,8,1],22*s,16*s,s,t,(k,i)=>k===2&&hop>0);shells(c,xb,y,[2,8,7],22*s,16*s,s,t);
   nucleus(c,xa,y,11,12,2.4*s,s,1);nucleus(c,xb,y,17,18,2.4*s,s,2);
   if(hop>0){const a0=t*.54,sx=xa+Math.cos(a0)*54*s,sy=y+Math.sin(a0)*54*s,ex=xb-54*s,ey=y,e=hop<1?[lerp(sx,ex,hop),lerp(sy,ey,hop)-Math.sin(hop*Math.PI)*40*s]:[ex+Math.cos(t*.54+3)*0,ey];c.fillStyle=GO;c.shadowColor=GO;c.shadowBlur=10*s;c.beginPath();c.arc(e[0],e[1],5*s,0,7);c.fill();c.shadowBlur=0}
   label(c,hop<1?'Na  2, 8, 1':'Na⁺  2, 8',xa,y+80*s,14*s,hop<1?WH:GO);label(c,hop<1?'Cl  2, 8, 7':'Cl⁻  2, 8, 8',xb,y+80*s,14*s,hop<1?WH:GO);
   label(c,hop<1?'sodium: 1 lonely outer electron · chlorine: 1 short':pull>.5?'opposite charges attract → sodium chloride':'both now have full outer shells',w*.5,h*.7,13*s,hop<1?MU:GO);
   label(c,'simplified shell model',w*.5,h*.74,11*s,'rgba(255,255,255,.55)')},
 /* 5 · halite + lattice */
 function(c,w,h,t,st,s){callouts(c,w,h,t,s,P5,[[.12,.22,'flat faces at right angles',.5,.615]],GO);
   const cx=w*.5,cy=h*.72,a=t*.5,b=.5,S=26*s,pts=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){const x1=i*Math.cos(a)-k*Math.sin(a),z1=i*Math.sin(a)+k*Math.cos(a),y1=j*Math.cos(b)-z1*Math.sin(b),z2=j*Math.sin(b)+z1*Math.cos(b);pts.push([cx+x1*S,cy+y1*S,z2,(i+j+k+3)%2])}
   pts.sort((p,q)=>p[2]-q[2]).forEach(([x,y,z,na])=>{const r=(na?5:8)*s*(1+z*.08);c.fillStyle=na?'#a78bfa':'#4ade80';c.globalAlpha=.75+z*.1;c.beginPath();c.arc(x,y,r,0,7);c.fill()});c.globalAlpha=1;
   label(c,'● Na⁺',w*.2,h*.7,12*s,'#a78bfa');label(c,'● Cl⁻',w*.8,h*.7,12*s,'#4ade80');label(c,'a repeating cube of ions → cube-shaped crystals',w*.5,h*.8,12*s,MU)}
];
MOTIONS.chem={topic:'chem',quiz:'chem-1',voice:'af_heart',audio:'chem',dur:[15.05, 16.2, 18.39, 16.73, 15.17],scenes:[
{title:"Gold vs lead",say:"What makes gold different from lead? They look and behave nothing alike, yet the difference is tiny. A gold atom has seventy nine protons in its nucleus. Lead has eighty two. That one number, the atomic number, decides which element an atom is.",hold:1500,draw:D[0],pic:P1},
{title:"Build an atom",say:"Let's build some atoms. One proton makes hydrogen. Two make helium. Six make carbon, and eight make oxygen. Every proton you add gives a completely different element, and its electrons arrange themselves around it in shells. Tap to add a proton.",hold:1500,draw:D[1]},
{title:"Neutrons change the weight",say:"Neutrons change the mass, but not the element. Most carbon has six protons and six neutrons: carbon twelve. A rare form, carbon fourteen, has eight neutrons, and slowly decays. Half of it is gone after about fifty seven hundred years, which lets scientists date ancient wood and bone.",hold:1500,draw:D[2]},
{title:"Electrons decide the chemistry",say:"Electrons decide how an atom reacts. Sodium has one lonely electron in its outer shell. Chlorine is one electron short of a full shell. So sodium hands its electron over. Now one is positive and one is negative, and they cling together as sodium chloride.",hold:1500,draw:D[3]},
{title:"Why salt makes cubes",say:"Countless pairs of them stack into a repeating grid, alternating sodium and chlorine. That's why salt crystals, like this natural halite, grow as cubes. So remember: protons give an atom its identity, and electrons give it its behaviour.",hold:1500,draw:D[4],pic:P5}
]};
})();
