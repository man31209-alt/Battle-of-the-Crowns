
/* ---------- living towns: townsfolk, chickens, children, market stalls, lit windows ---------- */
const FOLK=[];let folkT=0,folkFor=null;const TUNIC=['#8a3a2a','#3a5a8a','#5a7a3a','#8a6a2a','#6a4a7a','#9a7a5a','#4a6a6a'];
const FSKIN=['#e8c4a0','#c89a72','#a8784e','#8a5a3a'];
function camTile(){const w=toWorld(innerWidth/2,innerHeight/2);return w}
function folkSpawn(){if(folkFor!==S){FOLK.length=0;folkFor=S}if(!S||S.editor)return;const c=camTile(),R=34/Math.max(.5,cam.z);
 for(let i=FOLK.length-1;i>=0;i--){const f=FOLK[i];const h=f.home&&ents.get(f.home);if(f.gone||f.home&&(!h||h.dead||h.built<1)||Math.abs(f.x-c.x)>R+12||Math.abs(f.y-c.y)>R+12)FOLK.splice(i,1)}
 if(SETS.gfx===0){FOLK.length=0;return}
 const have=new Map();for(const f of FOLK)if(f.home)have.set(f.home+f.kind,(have.get(f.home+f.kind)||0)+1);
 const want=(b,kind,n)=>{const k=b.id+kind;let h=have.get(k)||0;while(h<n&&FOLK.length<70){FOLK.push(mkFolk(kind,b));h++}};
 for(const b of blds){if(b.built<1||b.dead)continue;if(Math.abs(b.x-c.x)>R||Math.abs(b.y-c.y)>R)continue;if(b.o!==0&&!explored[b.y*W+b.x])continue;
  if(b.type==='house'&&b.id%3!==0)want(b,'chick',b.id%2?1:2);else if(b.type==='farmstead'||b.type==='corral')want(b,'chick',3);else if(b.type==='tc')want(b,'kid',S.t%240<200?3:2);else if(b.type==='market'){want(b,'stall',2);want(b,'shop',3)}else if(b.type==='temple')want(b,'monk',1)}
 let roads=0;for(const f of FOLK)if(f.kind==='walk')roads++;const target=Math.min(12,Math.floor(roadsNear(c,R)/9));
 for(let k=roads;k<target&&FOLK.length<70;k++){const t=randRoad(c,R);if(t)FOLK.push({kind:'walk',o:roadOwner(t[0],t[1]),x:t[0]+.5,y:t[1]+.5,tx:t[0]+.5,ty:t[1]+.5,c:TUNIC[(Math.random()*7)|0],sk:FSKIN[(Math.random()*4)|0],load:Math.random()<.5,ph:Math.random()*9,wait:0})}
 for(let i=FOLK.length-1;i>=0&&roads>target+2;i--)if(FOLK[i].kind==='walk'){FOLK.splice(i,1);roads--}}
function roadsNear(c,R){let n=0;const x0=Math.max(0,c.x-R|0),x1=Math.min(W-1,c.x+R|0),y0=Math.max(0,c.y-R|0),y1=Math.min(H-1,c.y+R|0);for(let y=y0;y<=y1;y+=1)for(let x=x0;x<=x1;x+=1)if(roadM&&roadM[y*W+x]===1)n++;return n}
function randRoad(c,R){for(let g=0;g<60;g++){const x=clamp((c.x+(Math.random()*2-1)*R)|0,0,W-1),y=clamp((c.y+(Math.random()*2-1)*R)|0,0,H-1);if(roadM&&roadM[y*W+x]===1&&(vis[y*W+x]||explored[y*W+x]))return [x,y]}return null}
/* v128: road walkers belong to whoever owns the road, so they are painted in that people's dress; nobody walks the railway */
function roadOwner(x,y){const e=occ[y*W+x]&&ents.get(occ[y*W+x]);return e&&e.k==='b'?e.o:0}
function mkFolk(kind,b){const ax=b.x+b.w/2,ay=b.y+b.h+.7;const f={kind,home:b.id,o:b.o,ax,ay,x:ax+(Math.random()-.5)*b.w,y:ay+Math.random()*.6,tx:ax,ty:ay,ph:Math.random()*9,wait:Math.random()*2,c:TUNIC[(Math.random()*7)|0],sk:FSKIN[(Math.random()*4)|0]};
 if(kind==='stall'){const k=FOLK.filter(q=>q.home===b.id&&q.kind==='stall').length;f.x=b.x+(k?b.w+.5:-.4);f.y=b.y+b.h-(k?.8:-.4);f.aw=k?'#c8443a':'#3a6aa8'}
 if(kind==='monk')f.c='#5a4a3a';return f}
const walkable=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return false;const i=(y|0)*W+(x|0);return ter[i]!==1&&ter[i]!==4&&!block[i]};
function folkUpdate(dt){if(!S||paused||!FOLK.length)return;for(const f of FOLK){f.ph+=dt;if(f.kind==='stall')continue;
 if(f.wait>0){f.wait-=dt;continue}const dx=f.tx-f.x,dy=f.ty-f.y,d=Math.hypot(dx,dy);const sp=f.kind==='kid'?1.5:f.kind==='chick'?.55:f.kind==='walk'?.75:.45;
 if(d<.06){if(f.kind==='walk'){const x=f.x|0,y=f.y|0;const n=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>{const xx=x+a,yy=y+b;return xx>=0&&yy>=0&&xx<W&&yy<H&&roadM&&roadM[yy*W+xx]===1});
   if(!roadM||roadM[y*W+x]!==1){f.gone=1;continue}
   if(n.length){let pick=n[(Math.random()*n.length)|0];if(f.dx!=null&&n.length>1){const fw=n.find(([a,b])=>a===f.dx&&b===f.dy);if(fw&&Math.random()<.75)pick=fw}f.dx=pick[0];f.dy=pick[1];f.tx=x+pick[0]+.5;f.ty=y+pick[1]+.5}if(Math.random()<.04)f.wait=1+Math.random()*2}
  else{const r=f.kind==='kid'?2.6:f.kind==='chick'?1.8:1.2;for(let g=0;g<6;g++){const nx=f.ax+(Math.random()*2-1)*r,ny=f.ay+(Math.random()*2-1)*r*.8;if(walkable(nx,ny)){f.tx=nx;f.ty=ny;break}}f.wait=f.kind==='kid'?Math.random()*.6:f.kind==='chick'?.5+Math.random()*2.5:1+Math.random()*3}continue}
 const s=Math.min(d,sp*dt);f.x+=dx/d*s;f.y+=dy/d*s;f.fl=dx-dy<0}}
// townsfolk are painted too, in everyday colours so they read as townspeople, not your units
const FOLKC=new Map();
function folkSprite(f){const P0=P[f.o];if(!P0||typeof artOn!=='function'||!artOn())return null;const civ=P0.civ,reg=PEOPLE[civ]||'west',fb=REGFB[reg],t=f.kind==='monk'?'monk':'villager';
 const er=eraOf(f.o),L=[er?'u_'+t+'_'+er:null,er==='e3'||(er==='e1'&&t==='monk')?'u_'+t+'_e2':null,'u_'+t+'_'+civ,'u_'+t+'_'+reg,fb?'u_'+t+'_'+fb:null].filter(Boolean),key=L.join()+f.c;let c=FOLKC.get(key);if(c!==undefined)return c;const [n,im]=artPick(L);if(!n||!im){if(!n)FOLKC.set(key,null);return null}
 c=recolor(im,f.c);c.bf=(typeof ARTMETA!=='undefined'&&ARTMETA[n])||1;c.lc=legCentre(c);FOLKC.set(key,c);return c}
function drawFolk(g,f){if(f.kind!=='stall'&&f.kind!=='chick'){const c=folkSprite(f);if(c){const p=PJ(f.x,f.y,0),H=(f.kind==='kid'?17:27)/(c.bf||1),w=c.width*H/c.height;
  if(f._px!=null){const dx=(f.x-f._px)-(f.y-f._py);if(Math.abs(dx)>.0005)f._f=dx<0?-1:1}f._px=f.x;f._py=f.y;const mv=f.wait<=0;
  g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(p[0],p[1],w*.28,2,0,0,7);g.fill();g.save();g.translate(p[0],p[1]);g.scale(f._f||1,1);
  if(mv&&SETS.gfx>0)walkDraw(g,c,w,H,-H*.97,false,false,f.ph*7,false);else g.drawImage(mipOf(c,H*cam.z*DPR),-w/2,-H*.97,w,H);g.restore();return}}
 if(f.kind==='walk')return;/* no painting, no figure: the old drawn walkers are gone */
 const p0=PJ(f.x,f.y,0);g.save();g.translate(p0[0],p0[1]);g.scale(1.45,1.45);drawFolk2(g,f);g.restore()}
function drawFolk2(g,f){const x=0,y=0,mv=f.wait<=0&&f.kind!=='stall';const t=f.ph;
 if(f.kind==='stall'){g.fillStyle='#6b4a2c';g.fillRect(x-7,y-9,1.6,9);g.fillRect(x+5.4,y-9,1.6,9);g.fillStyle='#8a6a42';g.fillRect(x-7,y-4,14,3.5);g.fillStyle='#d8b060';g.beginPath();g.arc(x-3,y-4.4,1.6,0,7);g.arc(x+1,y-4.6,1.4,0,7);g.fill();g.fillStyle='#b8442a';g.beginPath();g.arc(x+4,y-4.4,1.3,0,7);g.fill();
  for(let k=0;k<5;k++){g.fillStyle=k%2?'#f0e6d0':f.aw;g.beginPath();g.moveTo(x-8+k*3.2,y-12);g.lineTo(x-4.8+k*3.2,y-12);g.lineTo(x-4.4+k*3.2,y-8.6);g.lineTo(x-7.6+k*3.2,y-8.6);g.fill()}return}
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y,f.kind==='chick'?2.6:3.4,1.2,0,0,7);g.fill();
 if(f.kind==='chick'){const peck=!mv&&Math.sin(t*6)>.6;const sx=f.fl?-1:1;
  // painted hen: bobs while walking, tips forward to peck
  const ci=typeof artOn==='function'&&artOn()&&ARTS.has('a_chicken')?artImg('a_chicken'):null;if(ci){const H=8,w=ci.width*H/ci.height;g.save();g.translate(x,y);g.scale(sx,1);if(peck)g.rotate(.35);g.drawImage(ci,-w/2,-H+(mv?Math.abs(Math.sin(t*14))*-.6:0),w,H);g.restore();return}g.fillStyle='#f4efe4';g.beginPath();g.ellipse(x,y-2.4,2.4,1.8,0,0,7);g.fill();g.beginPath();g.arc(x+sx*1.9,y-(peck?2.2:4.2),1.2,0,7);g.fill();g.fillStyle='#d8302a';g.fillRect(x+sx*1.6,y-(peck?3.6:5.6),1,1);g.fillStyle='#e8a030';g.fillRect(x+sx*(peck?2.8:2.9),y-(peck?2.2:4.2),1,.7);return}
 const sc=f.kind==='kid'?.62:1;const step=mv?Math.sin(t*(f.kind==='kid'?16:9))*1.6*sc:0;g.strokeStyle='#3a2a1a';g.lineWidth=1.1*sc;g.beginPath();g.moveTo(x-1*sc,y-5*sc);g.lineTo(x-1*sc+step,y);g.moveTo(x+1*sc,y-5*sc);g.lineTo(x+1*sc-step,y);g.stroke();
 g.fillStyle=f.c;g.beginPath();g.moveTo(x-2.6*sc,y-5*sc);g.lineTo(x+2.6*sc,y-5*sc);g.lineTo(x+2*sc,y-12*sc);g.lineTo(x-2*sc,y-12*sc);g.fill();
 g.fillStyle=f.sk;g.beginPath();g.arc(x,y-14*sc,2.2*sc,0,7);g.fill();if(f.kind==='monk'){g.fillStyle=f.c;g.beginPath();g.arc(x,y-14.6*sc,2.4*sc,Math.PI,0);g.fill()}
 if(f.kind==='walk'&&f.load){g.fillStyle='#a8823a';g.fillRect(x+(f.fl?-5:2.4),y-10,3,3)}if(f.kind==='shop'){g.fillStyle='#8a6a3a';g.beginPath();g.arc(x+(f.fl?-3:3),y-7,1.8,0,7);g.fill()}}
/* lit windows at night */
function WINDOWS(n){const t=performance.now()/1000;ctx.fillStyle='#ffd27a';for(const b of blds){if(b.built<1||b.dead)continue;const d=B[b.type];if(d.flat||d.wall||b.type==='field'||b.type==='sentry'||b.type==='well')continue;if(b.o!==0&&!vis[b.y*W+b.x])continue;
 const isArt=typeof bSprite==='function'&&(()=>{try{return bSprite(b.type,P[b.o].style,b.o,bTier(b.o)).art}catch(_){return 0}})();
 if(isArt){for(const [wx,wy,k] of [[b.x+b.w*.5,b.y+b.h+.05,0],[b.x+b.w+.05,b.y+b.h*.5,1]]){const p=PJ(wx,wy,13);const sx=(p[0]-cam.x)*cam.z,sy=(p[1]-cam.y)*cam.z;if(sx<-30||sy<-30||sx>VW+30||sy>VH+30)continue;const s=cam.z,fl=.8+.2*Math.sin(t*9+b.id*3+k*2)+.1*Math.sin(t*23+k);
   ctx.globalAlpha=Math.min(1,n*1.5)*.7*fl;ctx.drawImage(glowSp,sx-16*s,sy-14*s,32*s,26*s);ctx.globalAlpha=Math.min(1,n*1.6);ctx.fillStyle='#ff8a2a';ctx.beginPath();ctx.ellipse(sx,sy-2*s,1.8*s*fl,3.6*s*fl,0,0,7);ctx.fill();ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.ellipse(sx,sy-1.3*s,.9*s,1.8*s*fl,0,0,7);ctx.fill()}ctx.fillStyle='#ffd27a';continue}
 const zh=Math.min(16,(ZMX[b.type]||60)*.18);for(const [wx,wy] of [[b.x+b.w*.3,b.y+b.h],[b.x+b.w*.7,b.y+b.h],[b.x+b.w,b.y+b.h*.35],[b.x+b.w,b.y+b.h*.72]]){const on=((b.id*7+(wx*13|0)+(wy*5|0))%5)!==0;if(!on)continue;const p=PJ(wx,wy,zh);const sx=(p[0]-cam.x)*cam.z,sy=(p[1]-cam.y)*cam.z;if(sx<-20||sy<-20||sx>VW+20||sy>VH+20)continue;
  const fl=.75+.25*Math.sin(t*3+b.id+wx);const s=cam.z;ctx.globalAlpha=Math.min(1,n*1.4)*fl*.5;ctx.drawImage(glowSp,sx-9*s,sy-8*s,18*s,16*s);ctx.globalAlpha=Math.min(1,n*1.4)*fl;ctx.fillRect(sx-2.4*s,sy-3.4*s,4.8*s,6*s)}}ctx.globalAlpha=1}
/* ---------- combat tracking for adaptive music ---------- */
const COMBAT=[];let musLvl=0;
function noteHit(t){if(!S)return;COMBAT.push({x:t.x,y:t.y,t:S.t});if(COMBAT.length>240)COMBAT.splice(0,60)}
function musLevel(){if(!S||!running)return 0;const c=camTile(),R=22/Math.max(.5,cam.z);let n=0,mine=0;for(const h of COMBAT){if(S.t-h.t>6)continue;if(Math.abs(h.x-c.x)<R&&Math.abs(h.y-c.y)<R)n++;else mine+=.25}
 const lv=n+mine>=26?3:n+mine>=7?2:(lastAtk&&S.t-lastAtk.t<25)||n>0?1:0;return lv}
function musEdge(t){const lv=musLevel();const M=AU.mus;if(lv>=2&&(M.lvl||0)<2)hornCall(t);if(lv<2&&(M.lvl||0)>=2&&S&&running)resolveChord(t);M.lvl=lv;
 if(lv>=3&&M.rollBar!==M.bar){M.rollBar=M.bar;for(let k=0;k<6;k++)noiz(AU.musG,'lowpass',150,t+k*.07,.12,.1)}return lv}
function hornCall(t){for(const [f,d,o] of [[196,.45,0],[294,.45,.5],[392,1.1,1]])tone(AU.musG,'sawtooth',f,t+o,d,.035,{lp:1100,at:.06});tone(AU.musG,'sawtooth',98,t,2,.02,{lp:500,at:.3})}
function resolveChord(t){for(const f of [262,330,392,523])tone(AU.musG,'triangle',f,t,2.6,.02,{lp:2000,at:.2})}
/* ---------- ambient soundscape ---------- */
let ambLast={};
function ambTick(){const c=AU.ctx;if(!c||!AU.set.sfx||document.hidden||!S||!running||paused||S.editor)return;const t=c.currentTime+.02;const ct=camTile(),R=Math.min(30,16/Math.max(.45,cam.z));const zv=clamp(cam.z,.4,1.3);
 let water=0,grass=0,rock=0,n=0;for(let k=0;k<36;k++){const x=clamp((ct.x+(Math.random()*2-1)*R)|0,0,W-1),y=clamp((ct.y+(Math.random()*2-1)*R)|0,0,H-1);const v=ter[y*W+x];n++;if(v===1||v===2)water++;else if(v===4||elevL[y*W+x]>=2)rock++;else grass++}
 const nt=typeof nightF==='function'?nightF():0,sea=seasonsOn()?seasonIx():1;const near=ty=>blds.some(b=>b.type===ty&&b.built>=1&&Math.abs(b.x-ct.x)<R&&Math.abs(b.y-ct.y)<R&&(b.o===0||vis[b.y*W+b.x]));const due=(k,s)=>{if(S.t-(ambLast[k]||-99)<s)return false;ambLast[k]=S.t;return true};const v=x=>x*zv;
 if(water/n>.2&&due('wave',2.6))noiz(AU.sfxG,'lowpass',380,t,2.8,v(.05*Math.min(1,water/n*1.5)),{at:1.1,to:220});
 if(grass/n>.3&&nt<.3&&sea!==3&&Math.random()<.3&&due('bird',1.2)){const b=2600+Math.random()*1600;for(let k=0;k<2+(Math.random()*3|0);k++)tone(AU.sfxG,'sine',b+Math.random()*500,t+k*.11,.08,v(.012),{slide:b*1.25})}
 if(nt>.5&&grass/n>.2&&Math.random()<.55)for(let k=0;k<3;k++)noiz(AU.sfxG,'bandpass',4600,t+k*.05,.03,v(.012),{q:12});
 if((S.biome==='snow'||rock/n>.15||sea===3)&&Math.random()<.2&&due('wind',3))noiz(AU.sfxG,'bandpass',360,t,3.2,v(.035),{at:1.3,to:780,q:2});
 if((near('smith')||near('barracks')||near('workshop'))&&Math.random()<.4&&due('forge',.9)){tone(AU.sfxG,'triangle',1180+Math.random()*80,t,.18,v(.03));tone(AU.sfxG,'sine',2360,t,.1,v(.015))}
 if(near('market')&&Math.random()<.6)for(let k=0;k<3;k++)noiz(AU.sfxG,'bandpass',700+Math.random()*900,t+k*.09+Math.random()*.1,.07,v(.014),{q:6});
 if(FOLK.some(f=>f.kind==='chick')&&Math.random()<.12&&due('cluck',1.5))for(let k=0;k<2;k++)tone(AU.sfxG,'square',620+k*40,t+k*.12,.05,v(.008),{lp:1400});
 if(FOLK.some(f=>f.kind==='kid')&&Math.random()<.08&&due('kid',4))tone(AU.sfxG,'sine',900,t,.25,v(.012),{slide:1300,vib:8})}
setInterval(ambTick,420);setInterval(()=>{if(running&&!paused)folkSpawn()},1800);
