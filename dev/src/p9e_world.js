
/* ---------- seasons, day and night ---------- */
const SEAS=['Spring','Summer','Autumn','Winter'],SEAS_LEN=240,DAY_LEN=360;
const seasonsOn=()=>!!(S&&S.opts&&S.opts.seasons!==0);
function seasonIx(){return seasonsOn()?Math.floor(S.t/SEAS_LEN)%4:1}
function nightF(){if(!seasonsOn())return 0;const c=-Math.cos(S.t/DAY_LEN*Math.PI*2);return clamp((c-.25)/.75,0,1)}
function seasonRate(k){const s=seasonIx();if(k==='farm')return s===3?.75:s===2?1.1:1;if(k==='berry')return s===3?.75:1;return 1}
let glowSp=null,flakes=null;
function mkGlow(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,190,90,.9)');gr.addColorStop(.35,'rgba(255,150,50,.35)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return c}
function SEASONTINT(){const s=seasonIx();if(!seasonsOn()||s<2)return;const t=(S.t%SEAS_LEN)/SEAS_LEN,edge=Math.min(1,t*8,(1-t)*8);
 const vw=VW/cam.z,vh=VH/cam.z;if(s===3){const a=(S.biome==='desert'?.1:S.biome==='snow'?.25:.42)*edge;ctx.fillStyle=`rgba(236,242,250,${a})`;ctx.fillRect(cam.x,cam.y,vw,vh)}
 else{ctx.fillStyle=`rgba(205,120,40,${.13*edge})`;ctx.fillRect(cam.x,cam.y,vw,vh)}}
function goldenF(){if(!seasonsOn())return 0;const c=-Math.cos(S.t/DAY_LEN*Math.PI*2);return clamp(1-Math.abs(c-.12)/.38,0,1)}
function NIGHT(){const n=nightF();const s=seasonIx();const snowing=seasonsOn()&&s===3&&S.biome!=='desert';const gold=SETS.gfx>0?goldenF():0;if(n<.02&&!snowing&&gold<.02)return;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
 if(gold>=.02){ctx.globalCompositeOperation='soft-light';ctx.fillStyle=`rgba(255,128,40,${.55*gold})`;ctx.fillRect(0,0,VW,VH);ctx.globalCompositeOperation='source-over';const gr=ctx.createLinearGradient(0,0,0,VH);gr.addColorStop(0,`rgba(255,170,90,${.16*gold})`);gr.addColorStop(1,'rgba(255,170,90,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,VW,VH)}
 if(n>=.02){ctx.fillStyle=`rgba(12,20,52,${.48*n})`;ctx.fillRect(0,0,VW,VH);if(!glowSp)glowSp=mkGlow();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,n*1.3)*.55;
  for(const b of blds){if(b.built<1||B[b.type].flat||B[b.type].wall)continue;if(b.o!==0&&!vis[b.y*W+b.x])continue;const c=PJ(b.x+b.w/2,b.y+b.h/2,10);const sx=(c[0]-cam.x)*cam.z,sy=(c[1]-cam.y)*cam.z;if(sx<-120||sy<-120||sx>VW+120||sy>VH+120)continue;
   const r=(30+b.w*16)*cam.z*(1+.05*Math.sin(performance.now()/180+b.id));ctx.drawImage(glowSp,sx-r,sy-r*.7,r*2,r*1.4)}WINDOWS(n);NIGHTX(n);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
 if(snowing){const t=performance.now()/1000;if(!flakes)flakes=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),s:.6+Math.random()*1.6,v:.04+Math.random()*.06,p:Math.random()*6}));
  const edge=Math.min(1,(S.t%SEAS_LEN)/SEAS_LEN*6,(1-(S.t%SEAS_LEN)/SEAS_LEN)*6);ctx.fillStyle=`rgba(255,255,255,${.75*edge})`;
  for(const f of flakes){const y=(f.y+t*f.v)%1,x=(f.x+Math.sin(t*.8+f.p)*.01+t*.008)%1;ctx.beginPath();ctx.arc(x*VW,y*VH,f.s*1.4,0,7);ctx.fill()}}
 ctx.restore()}
/* farmstead next to a field makes it better */
function nearMill(f){if(f.millT>S.t)return f.mill;f.millT=S.t+5;f.mill=blds.some(b=>b.o===f.o&&b.type==='farmstead'&&b.built>=1&&rectDist(b.x+b.w/2,b.y+b.h/2,f.x,f.y,f.w,f.h)<=3.2);return f.mill}
/* player color and roof choices */
const COLORS={blue:'#2f6fe0',red:'#d6392b',green:'#3a9a46',gold:'#d9a521',purple:'#8a4ad0',teal:'#1fa3a3',orange:'#e0742a'};
const ROOFS={red:{roof:'#a8492e',roofTex:'tile'},blue:{roof:'#3e5a8a',roofTex:'slate'},green:{roof:'#2e6a58',roofTex:'slate'},slate:{roof:'#585e6c',roofTex:'slate'},gold:{roof:'#c89a3a',roofTex:'tile'},black:{roof:'#33302e',roofTex:'slate'}};
function applyColors(o){const pick=COLORS[o&&o.color]||COLORS.blue;const rest=['blue','red','green','gold','purple','teal','orange'].map(k=>COLORS[k]).filter(c=>c!==pick);PCOL[0]=pick;for(let i=1;i<PCOL.length;i++)PCOL[i]=rest[i-1];sprC.clear();uC.clear()}

/* ---------- morale: badly beaten soldiers run for home ---------- */
let fleeToastT=-99;
function moraleTick(){return;/* v126: no more fleeing when hurt and outnumbered */if(peace())return;for(const u of units){if(u.gar||u.nav||!isMil(u))continue;const d=ud(u);if(d.hero||d.tag==='sie'||d.tag==='kng'||u.stance==='hold'||u.flee>S.t)continue;if(u.hp>uMaxHp(u)*.2)continue;
 let foe=0,friend=0;for(const e of units){if(e.gar||!isMil(e))continue;const dd=Math.abs(e.x-u.x)+Math.abs(e.y-u.y);if(dd>8)continue;if(isEnemy(u.o,e.o))foe++;else friend++}
 if(foe<2*Math.max(1,friend))continue;let home=null,hd=1e9;for(const b of blds){if(b.o!==u.o||b.built<1||!(b.type==='tc'||b.type==='castle'||b.type==='tower'))continue;const dd=Math.hypot(b.x-u.x,b.y-u.y);if(dd<hd){hd=dd;home=b}}if(!home)continue;
 u.flee=S.t+7;u.task={k:'move',x:home.x+home.w/2,y:home.y+home.h+.6};u.path=null;if(u.o===0&&S.t-fleeToastT>20){fleeToastT=S.t;toast('Some of your soldiers are fleeing!','bad',{x:u.x,y:u.y})}}}
/* ---------- weather: rain and storms ---------- */
const wxWet=()=>!!(S&&S.wx&&(S.wx.k==='rain'||S.wx.k==='storm'));
let flash=0,rainDrops=null;
function weatherTick(){if(!S)return;if(!S.wx)S.wx={k:'clear',until:0,next:S.t+200+Math.random()*200};const w=S.wx;if(!seasonsOn()){w.k='clear';return}
 if(w.k!=='clear'&&S.t>=w.until){w.k='clear';w.next=S.t+150+Math.random()*180;if(running)toast('The weather clears.')}
 else if(w.k==='clear'&&S.t>=w.next){if(seasonIx()===3){w.next=S.t+120;return}w.k=w.nk||(Math.random()<.3?'storm':'rain');w.nk=null;w.told=0;w.until=S.t+60+Math.random()*70;if(running)toast(w.k==='storm'?'A storm rolls in: everyone moves slower, ships much slower, and arrows fly poorly.':'It starts to rain: units move a little slower and arrows do less damage.')}
 if(w.k==='storm'&&Math.random()<.12){flash=1;sfx('thunder')}}
function WEATHER(){if(!wxWet())return;const storm=S.wx.k==='storm';ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle=storm?'rgba(18,24,40,.28)':'rgba(30,40,60,.16)';ctx.fillRect(0,0,VW,VH);
 if(!rainDrops)rainDrops=Array.from({length:160},()=>({x:Math.random(),y:Math.random(),l:.6+Math.random()*.8,v:.9+Math.random()*.6}));const t=performance.now()/1000;ctx.strokeStyle=storm?'rgba(200,215,235,.55)':'rgba(190,205,230,.45)';ctx.lineWidth=1;ctx.beginPath();
 const n=(storm?160:100)>>(SETS.gfx===0?2:0);for(let k=0;k<n;k++){const d=rainDrops[k];const y=((d.y+t*d.v*(storm?1.6:1.2))%1)*VH,x=((d.x+t*.05*(storm?3:1))%1)*VW;ctx.moveTo(x,y);ctx.lineTo(x-(storm?5:2.5)*d.l,y+12*d.l)}ctx.stroke();
 if(flash>0){ctx.fillStyle=`rgba(235,240,255,${flash*.55})`;ctx.fillRect(0,0,VW,VH);flash=Math.max(0,flash-.08)}ctx.restore()}
