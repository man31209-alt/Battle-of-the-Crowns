
/* ---------- battle aftermath: fallen gear, banners and crows ---------- */
const AFTER=[],CROWS=[];let afterFor=null;
function noteFallen(u){if(!S||u.nav||ud(u).tag==='sie')return;if(afterFor!==S){AFTER.length=0;CROWS.length=0;afterFor=S}if(AFTER.length>260)AFTER.splice(0,40);const h=(u.id*2654435761)>>>0;
 AFTER.push({x:u.x+((h%7)-3)*.05,y:u.y+((h>>3)%7-3)*.05,t:S.t,k:ud(u).gun?(h%3?'rifle':'helm'):ud(u).tag==='cav'&&h%3===0?'horse':['sword','shield','spear','helm','arrow','shield'][h%6],rot:(h%628)/100,c:PCOL[u.o]||'#888',flag:u.flagB})}
function afterTick(){if(!S||afterFor!==S)return;for(let i=AFTER.length-1;i>=0;i--)if(S.t-AFTER[i].t>200)AFTER.splice(i,1);
 for(let i=CROWS.length-1;i>=0;i--)if(S.t>CROWS[i].until)CROWS.splice(i,1);if(CROWS.length>=10||Math.random()>.25)return;
 const fresh=AFTER.filter(a=>S.t-a.t<150);if(fresh.length<8)return;const a=fresh[(Math.random()*fresh.length)|0];const n=fresh.filter(b=>Math.abs(b.x-a.x)<4&&Math.abs(b.y-a.y)<4).length;if(n<6||CROWS.some(c=>Math.abs(c.x-a.x)<4&&Math.abs(c.y-a.y)<4))return;
 for(let k=0;k<2+(Math.random()*3|0);k++)CROWS.push({x:a.x+(Math.random()-.5)*3,y:a.y+(Math.random()-.5)*3,until:S.t+60+Math.random()*60,ph:Math.random()*9,hop:0})}
function AFTERMATH(cull){if(!S||afterFor!==S)return;const t=performance.now()/1000;for(const a of AFTER){const i=(a.y|0)*W+(a.x|0);if(!explored[i])continue;const p=PJ(a.x,a.y,0);if(!cull(p[0],p[1],20))continue;const age=S.t-a.t;ctx.globalAlpha=Math.min(1,(200-age)/30);ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(a.rot);
  if(a.k==='rifle'){ctx.fillStyle='#5a3a20';ctx.fillRect(-8,-1,7,2);ctx.fillStyle='#2c2c30';ctx.fillRect(-1,-.6,9,1.2)}else if(a.k==='sword'){ctx.fillStyle='#b8bcc4';ctx.fillRect(-6,-.6,10,1.2);ctx.fillStyle='#5a3a20';ctx.fillRect(-8,-1.4,2.4,2.8)}else if(a.k==='spear'){ctx.fillStyle='#6b4a2c';ctx.fillRect(-9,-.5,16,1);ctx.fillStyle='#b8bcc4';ctx.fillRect(7,-1,3,2)}
  else if(a.k==='shield'){ctx.fillStyle=a.c;ctx.beginPath();ctx.ellipse(0,0,4,2.4,0,0,7);ctx.fill();ctx.strokeStyle='#3a2a18';ctx.lineWidth=.7;ctx.stroke()}else if(a.k==='helm'){ctx.fillStyle='#8a8e96';ctx.beginPath();ctx.arc(0,0,2.6,Math.PI,0);ctx.fill()}
  else if(a.k==='arrow'){ctx.strokeStyle='#5a3a20';ctx.lineWidth=.8;for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(-4+k*3,-2+k);ctx.lineTo(-1+k*3,-7+k);ctx.stroke()}}
  else if(a.k==='horse'){ctx.fillStyle='rgba(70,45,28,.85)';ctx.beginPath();ctx.ellipse(0,0,8,3,0,0,7);ctx.fill()}
  ctx.restore();if(a.flag){ctx.strokeStyle='#3a2a18';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]+10,p[1]-22);ctx.stroke();ctx.fillStyle=a.c;ctx.beginPath();ctx.moveTo(p[0]+10,p[1]-22);ctx.lineTo(p[0]+18,p[1]-18);ctx.lineTo(p[0]+9,p[1]-15);ctx.fill()}}ctx.globalAlpha=1;
 for(const c of CROWS){const p=PJ(c.x,c.y,0);if(!cull(p[0],p[1],20)||!vis[(c.y|0)*W+(c.x|0)])continue;const peck=Math.sin(t*5+c.ph)>.5,hop=Math.max(0,Math.sin(t*1.7+c.ph*3))>.97?3:0;
  ctx.fillStyle='#141418';ctx.beginPath();ctx.ellipse(p[0],p[1]-3-hop,3.2,2,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(p[0]+(peck?3.6:2.6),p[1]-(peck?2.6:5.4)-hop,1.5,0,7);ctx.fill();ctx.fillStyle='#d8a020';ctx.fillRect(p[0]+(peck?4.8:3.8),p[1]-(peck?2.6:5.6)-hop,1.6,.8);ctx.fillStyle='#141418';ctx.fillRect(p[0]-5,p[1]-4-hop,2.6,1.4)}}
/* ---------- weather events: lightning, fog, floods ---------- */
let LFLASH=0,BOLT=null;
function wxEventTick(){if(!S||!S.wx||S.editor)return;const w=S.wx;
 if(w.k==='storm'&&Math.random()<.06){const vb=blds.filter(b=>b.built>=1&&!B[b.type].flat&&!B[b.type].wall&&!(S.space&&wAt(b.x,b.y)>0)/* v131: no storms off Earth */);if(vb.length&&Math.random()<.4){const b=vb[(Math.random()*vb.length)|0];BOLT={x:b.x+b.w/2,y:b.y+b.h/2,t:performance.now()};b.burn=1;hit(b,bMaxHp(b)*.08,-1,0);LFLASH=1;sfx('thunder');if(b.o===0)toast(`Lightning strikes your ${B[b.type].n.toLowerCase()}! It is on fire.`,'bad',{x:b.x+1,y:b.y+1});if(typeof chron==='function'&&b.o===0)chron(`Lightning struck our ${B[b.type].n.toLowerCase()} ${where(b.x,b.y)} and set it ablaze.`)}}
 if(w.k==='clear'&&S.t>=w.next-1&&!w.fogDone&&seasonsOn()&&Math.random()<.35&&(seasonIx()===2||seasonIx()===0)){w.k='fog';w.until=S.t+70+Math.random()*50;w.fogDone=1;if(running)toast('A thick fog rolls in: everyone sees much less.')}
 if(w.k==='clear')w.fogDone=0;
 if(w.k==='storm'&&seasonIx()===0&&!S.flood&&S.t>(S.floodNext||0)){S.flood=S.t+80;S.floodNext=S.t+600;let n=0;for(const u of units){if(u.gar||u.nav)continue;const i=(u.y|0)*W+(u.x|0);if(ter[i]===2&&!(S.frozen)){const sp=spotsNear({x:u.x,y:u.y},1,false)[0];if(sp){u.x=sp.x;u.y=sp.y;u.path=null;n++}}}
  if(running)toast('Spring floods! The fords and shallows are too deep to wade for a while.','bad');if(typeof chron==='function')chron('Spring floods swelled the rivers and drowned the fords.')}
 if(S.flood&&S.t>S.flood){S.flood=0;if(running)toast('The floodwaters recede. The fords can be crossed again.')}}
const flooded=i=>S&&S.flood>S.t&&ter[i]===2&&!(S.frozen&&iceM&&iceM[i]);
function WXFX(){if(!S)return;const t=performance.now();
 if(S.flood>S.t){ctx.save();ctx.transform(HW,HH,-HW,HH,0,0);if(!WXFX.cv||WXFX.for!==S){WXFX.for=S;WXFX.cv=document.createElement('canvas');WXFX.cv.width=W;WXFX.cv.height=H;const g=WXFX.cv.getContext('2d'),d=g.createImageData(W,H);for(let i=0;i<N;i++)if(ter[i]===2)d.data.set([40,80,140,170],i*4);g.putImageData(d,0,0)}ctx.imageSmoothingEnabled=true;{const v=viewTiles();ctx.drawImage(WXFX.cv,v[0],v[1],v[2],v[3],v[0],v[1],v[2],v[3])}ctx.restore()}
 if(BOLT&&t-BOLT.t<350){const p=PJ(BOLT.x,BOLT.y,0);ctx.save();ctx.strokeStyle='rgba(235,240,255,.95)';ctx.lineWidth=3;ctx.shadowColor='#bcd4ff';ctx.shadowBlur=14;ctx.beginPath();let x=p[0]+(Math.random()-.5)*40,y=p[1]-420;ctx.moveTo(x,y);while(y<p[1]-30){y+=30+Math.random()*30;x+=(Math.random()-.5)*36;ctx.lineTo(x,y)}ctx.lineTo(p[0],p[1]-30);ctx.stroke();ctx.restore()}}
function WXSCREEN(){if(!S)return;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);if(S.wx&&S.wx.k==='fog'){const t=performance.now()/1000;for(let k=0;k<6;k++){const x=((t*14+k*230)%(VW+400))-200,y=(k*97)%VH;const gr=ctx.createRadialGradient(x,y,0,x,y,260);gr.addColorStop(0,'rgba(225,228,232,.32)');gr.addColorStop(1,'rgba(225,228,232,0)');ctx.fillStyle=gr;ctx.fillRect(x-260,y-260,520,520)}ctx.fillStyle='rgba(210,214,220,.22)';ctx.fillRect(0,0,VW,VH)}
 if(LFLASH>0){ctx.fillStyle=`rgba(240,244,255,${LFLASH*.55})`;ctx.fillRect(0,0,VW,VH);LFLASH=Math.max(0,LFLASH-.08)}ctx.restore()}
/* ---------- close-ups: sharper sprites, names and colors at high zoom ---------- */
const HI_Z=1.7;
function closeUpFx(g,u,p){if(cam.z<HI_Z)return;const d=ud(u);if(u.o===0&&(d.tag==='inf'||d.tag==='cav')&&typeof armsCanvas==='function'&&!S.hot){const y=p[1]-(d.tag==='cav'?50:32);g.drawImage(armsCanvas(18,22),p[0]-3.2,y,6.4,7.8)}
 if(u.vn&&(u.o===0||vis[(u.y|0)*W+(u.x|0)])){g.font='700 7px Cinzel,serif';g.textAlign='center';g.fillStyle='rgba(0,0,0,.6)';g.fillText(vetName(u),p[0]+.6,p[1]-62.4);g.fillStyle=u.rank>=3?'#f2cf6a':'#f0e6d0';g.fillText(vetName(u),p[0],p[1]-63)}}
