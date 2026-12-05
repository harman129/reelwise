/* ============ STATE ============ */
const DAY=864e5,KEY='reelwise_v1';
const PRIOR_TIER={A:1.5,B:.8,C:0,D:.3,P:.3};
function load(){try{const v=localStorage.getItem(KEY);return v?JSON.parse(v):null}catch(e){return null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let S=load()||{topics:{},reels:{},saved:[],liked:[],lastDecay:Date.now(),goal:true,stats:{seen:0,right:0,wrong:0}};
function initTopics(){TOPICS.forEach(([id,,tier])=>{if(S.topics[id])return;const a=1+PRIOR_TIER[tier],b=1;S.topics[id]={a,b,pa:a,pb:b}});save()}
function decay(){const days=(Date.now()-S.lastDecay)/DAY;if(days<.5)return;const f=Math.pow(.95,days);for(const t of Object.values(S.topics)){t.a=t.pa+(t.a-t.pa)*f;t.b=t.pb+(t.b-t.pb)*f}S.lastDecay=Date.now();save()}
const rs=id=>S.reels[id]||(S.reels[id]={seen:0,skips:0,cool:0,due:0});
const mean=id=>{const t=S.topics[id];return t.a/(t.a+t.b)};
function sig(tid,da,db){const t=S.topics[tid];if(!t)return;t.a+=da;t.b+=db;save()}

/* ============ RANDOM ============ */
function randn(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function gamma(k){if(k<1)return gamma(k+1)*Math.pow(Math.random(),1/k);const d=k-1/3,c=1/Math.sqrt(9*d);for(;;){let x,v;do{x=randn();v=1+c*x}while(v<=0);v=v*v*v;const u=Math.random();if(u<1-.0331*x**4)return d*v;if(Math.log(u)<.5*x*x+d*(1-v+Math.log(v)))return d*v}}
function betaS(a,b){const x=gamma(a),y=gamma(b);return x/(x+y)}
function mulberry(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
