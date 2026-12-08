
/* ---------- frozen winters ---------- */
let iceM=null,iceFor=null,iceCv=null;
function iceMap(){if(iceFor===S&&iceM&&iceM.length===N)return iceM;iceFor=S;iceCv=null;iceM=new Uint8Array(N);const land=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&ter[y*W+x]!==1&&ter[y*W+x]!==2;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ter[i]===2){iceM[i]=1;continue}if(ter[i]!==1)continue;
  /* v133: on the Frozen North map whole lakes freeze, not only narrow water */const lim=S&&S.mapType==='frozen'?16:6;const span=(dx,dy)=>{let a=0,b=0;for(let k=1;k<=lim-2;k++){if(!a&&land(x+dx*k,y+dy*k))a=k;if(!b&&land(x-dx*k,y-dy*k))b=k}return a&&b&&a+b<=lim};
  if(span(1,0)||span(0,1)||span(1,1)||span(1,-1))iceM[i]=1}return iceM}
const iced=i=>S&&S.frozen&&iceM&&iceM[i]===1;
function iceTick(){if(!S||S.editor)return;const fz=S.mapType==='frozen';/* v133: the Frozen North is iced over except in summer (always, with seasons off) */const want=fz?!(seasonsOn()&&seasonIx()===1&&(S.t%SEAS_LEN)>15):seasonsOn()&&seasonIx()===3&&S.biome!=='desert'&&(S.t%SEAS_LEN)>15;if(!!S.frozen===want){/* the map can grow under a standing freeze (space worlds added): redo the mask */if(want&&(!iceM||iceM.length!==N||iceFor!==S)){iceMap();iceCv=null}return}iceMap();
 let any=false;for(let i=0;i<N;i++)if(iceM[i]&&ter[i]===1){any=true;break}if(!any&&!iceM.some(v=>v)){S.frozen=want;return}
 S.frozen=want;iceCv=null;
 if(want)toast(fz?'The lakes are frozen hard. Armies can march across the ice, but ships cannot sail through it.'+(seasonsOn()?' It melts in summer.':''):'The rivers have frozen! Armies can march across the ice, but ships cannot sail through it.','good');
 else{let n=0;for(const u of units){if(u.gar||u.nav)continue;const i=(u.y|0)*W+(u.x|0);if(ter[i]===1&&iceM[i]){const sp=spotsNear({x:u.x,y:u.y},1,false)[0];if(sp){u.x=sp.x;u.y=sp.y}else{u.hp=0;hit(u,1,-1,0)}u.path=null;n++}}
  toast((fz?'Summer thaw':'Spring thaw')+': the ice breaks up'+(n?' and troops scramble ashore.':'.'))}}
function ICE(){if(!S||!S.frozen)return;if(iceCv&&(iceCv.width!==W||iceFor!==S))iceCv=null;if(!iceCv){iceMap();iceCv=document.createElement('canvas');iceCv.width=W;iceCv.height=H;const g=iceCv.getContext('2d');const d=g.createImageData(W,H);
  for(let i=0;i<N;i++)if(iceM[i]){const h=(i*2654435761>>>0)%40;d.data.set([214+h%20,232+h%14,246,ter[i]===2?215:230],i*4)}g.putImageData(d,0,0)}
 ctx.save();ctx.transform(HW,HH,-HW,HH,0,0);ctx.imageSmoothingEnabled=true;{const v=viewTiles();ctx.drawImage(iceCv,v[0],v[1],v[2],v[3],v[0],v[1],v[2],v[3])}ctx.restore()}
/* ---------- screen shake, debris and haptics ---------- */
let SHAKE=0;const DEB=[];
function onScreen(x,y){const p=PJ(x,y,0);return p[0]>cam.x-60&&p[0]<cam.x+VW/cam.z+60&&p[1]>cam.y-60&&p[1]<cam.y+VH/cam.z+60}
function impact(x,y,amt,deb,col,buzz){if(!onScreen(x,y))return;/* v124: the screen no longer shakes */for(let k=0;k<deb&&DEB.length<260;k++){const a=Math.random()*6.283,s=.6+Math.random()*2.2;DEB.push({x,y,z:4+Math.random()*10,vx:Math.cos(a)*s,vy:Math.sin(a)*s,vz:30+Math.random()*60,r:1.2+Math.random()*2.4,c:col[(Math.random()*col.length)|0],rot:Math.random()*6,vr:(Math.random()-.5)*14,t:0})}
 if(buzz&&SETS.vib&&navigator.vibrate)try{navigator.vibrate(buzz)}catch(e){}}
function shk(){if(SHAKE<.15){SHAKE=0;return [0,0]}const s=SHAKE;SHAKE*=.86;return [(Math.random()*2-1)*s,(Math.random()*2-1)*s]}
function debUpdate(dt){if(!DEB.length||paused)return;for(let i=DEB.length-1;i>=0;i--){const d=DEB[i];d.t+=dt;d.x+=d.vx*dt*.5;d.y+=d.vy*dt*.5;d.vz-=140*dt;d.z+=d.vz*dt;d.rot+=d.vr*dt;if(d.z<0){d.z=0;d.vz=-d.vz*.3;d.vx*=.5;d.vy*=.5;d.vr*=.5}if(d.t>2.6)DEB.splice(i,1)}}
function DEBRIS(){for(const d of DEB){const p=PJ(d.x,d.y,d.z);ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(d.rot);ctx.globalAlpha=Math.min(1,(2.6-d.t)*1.5);ctx.fillStyle=d.c;ctx.fillRect(-d.r,-d.r*.7,d.r*2,d.r*1.4);ctx.restore()}ctx.globalAlpha=1}
const DEBC_STONE=['#8a8478','#6a645a','#a8a294','#5a4a3a'],DEBC_WOOD=['#8a6a42','#6b4a2c','#a8823a','#5a3a20'];
const debCol=b=>/wall|tower|castle|gate|wonder/.test(b.type)||(b.tier||P[b.o]&&P[b.o].phase)>=2?DEBC_STONE:DEBC_WOOD;
/* ---------- banner-bearers and drummers ---------- */
function markBanner(grp,w){if(grp.length<6)return;const mel=grp.filter(u=>{const d=ud(u);return d.tag!=='sie'&&!(uRng(u)>0)});if(!mel.length)return;
 let f=null,fd=1e9,dr=null,dd=-1;for(const u of mel){const d=Math.hypot(u.task.x-w.x,u.task.y-w.y);if(d<fd){fd=d;f=u}}for(const u of grp){if(u===f||ud(u).tag==='sie')continue;const d=Math.hypot(u.task.x-w.x,u.task.y-w.y);if(d>dd){dd=d;dr=u}}
 for(const u of grp){u.flagB=0;u.drumB=0}if(f)f.flagB=1;if(dr&&grp.length>=10)dr.drumB=1}
function drawBanner(g,u,p){const marching=u.mv;const t=performance.now()/1000;if(u.flagB){const top=p[1]-64;g.strokeStyle='#3a2a18';g.lineWidth=2;g.beginPath();g.moveTo(p[0]+5,p[1]-6);g.lineTo(p[0]+5,top);g.stroke();
  const col=PCOL[u.o];g.fillStyle=col;g.beginPath();g.moveTo(p[0]+5,top+1);for(let k=0;k<=6;k++)g.lineTo(p[0]+5+k*3.4,top+1+Math.sin(t*(marching?7:3)+k*.9)*1.3);for(let k=6;k>=0;k--)g.lineTo(p[0]+5+k*3.4,top+19+Math.sin(t*(marching?7:3)+k*.9)*1.3);g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=.6;g.stroke();
  if(u.o===0&&typeof armsCanvas==='function')g.drawImage(armsCanvas(18,22),p[0]+10,top+3.5,10,12.2)}
 if(u.drumB){const by=p[1]-10+(marching&&Math.sin(t*9)>.7?-.6:0);g.fillStyle='#8a3a2a';g.fillRect(p[0]-9,by,6,5);g.fillStyle='#e8dcc0';g.beginPath();g.ellipse(p[0]-6,by,3,1.2,0,0,7);g.fill();g.strokeStyle='#e8c050';g.lineWidth=.5;g.beginPath();g.moveTo(p[0]-9,by);g.lineTo(p[0]-3,by+5);g.moveTo(p[0]-3,by);g.lineTo(p[0]-9,by+5);g.stroke()}}
let drumT=0;
function drumTick(){const c=AU.ctx;if(!c||!AU.set.sfx||!S||!running||paused)return;const d=units.find(u=>u.drumB&&u.mv&&!u.dead&&onScreen(u.x,u.y)&&(u.o===0||vis[(u.y|0)*W+(u.x|0)]));if(!d)return;const t=c.currentTime+.02;drumT++;
 const v=clamp(cam.z,.4,1.2);noiz(AU.sfxG,'lowpass',180,t,.16,.09*v);tone(AU.sfxG,'sine',95,t,.16,.07*v,{slide:55});if(drumT%4===2){noiz(AU.sfxG,'lowpass',260,t+.21,.1,.05*v);tone(AU.sfxG,'sine',120,t+.21,.1,.04*v,{slide:70})}}
setInterval(drumTick,430);
