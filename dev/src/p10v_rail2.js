/* ---------- armoured trains, railway guns, bridges ---------- */
// Armed rail units ("free" trains) go wherever the track goes: an order to move or attack sends them to the rail tile nearest that point.
function railNear(x,y,R){if(roadDirty)roadSync();let best=-1,bd=R;const x0=Math.max(0,Math.floor(x-R)),x1=Math.min(W-1,Math.ceil(x+R)),y0=Math.max(0,Math.floor(y-R)),y1=Math.min(H-1,Math.ceil(y+R));
 for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){const i=yy*W+xx;if(roadM[i]!==2)continue;const d=Math.hypot(xx+.5-x,yy+.5-y);if(d<bd){bd=d;best=i}}return best}
function railGo(u,tx,ty){const from=railNear(u.x,u.y,2.6);if(from<0)return false;const prev=new Map([[from,-1]]),q=[from];let best=from,bd=Math.hypot(from%W+.5-tx,((from/W)|0)+.5-ty);
 for(let h=0;h<q.length&&h<9000;h++){const c=q[h],cx=c%W,cy=(c/W)|0;for(let k=0;k<8;k++){const x=cx+RDX[k],y=cy+RDY[k];if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(roadM[i]!==2||prev.has(i))continue;prev.set(i,c);q.push(i);const d=Math.hypot(x+.5-tx,y+.5-ty);if(d<bd-.01){bd=d;best=i}}}
 const path=[];let c=best;while(c!==-1){path.push(c);c=prev.get(c)}path.reverse();
 if(path.length<2){/* already there: keep the old route so the wagons stay strung out behind */return true}
 /* keep a little of the old route behind the engine so the wagons do not jump */u.rt={route:path,s:0,dir:1,free:1};trainPlace(u);return true}
function freeRun(u,dt){const d=U[u.type],t=u.task;u.path=null;u.task=null;
 if(!u.rt){const i=railNear(u.x,u.y,7);if(i<0){if(u.o===0)toastOnce('norail','The '+d.n+' needs railway track beside the station.',60);return}u.x=i%W+.5;u.y=((i/W)|0)+.5;u.rt={route:[i],s:0,dir:1,free:1};railGo(u,u.x+(u.id%2?5:-5),u.y+((u.id%3)-1)*5);return}
 if(t){if(t.k==='move'){u.aim=0;railGo(u,t.x,t.y)}else if(t.k==='atk'){const e=ents.get(t.id);if(e&&!e.dead){u.aim=e.id;const c=ec(e);railGo(u,c.x,c.y)}}}
 const r=u.rt,n=r.route.length-1;let moving=false;
 if(n>=1&&r.s<n){let s=Math.min(n,r.s+uSpd(u)*dt);const look=r.route[clamp(Math.round(s+.6),0,n)];if(roadDirty)roadSync();
  if(roadM[look]!==2){/* the line is cut ahead: stop here */r.route=r.route.slice(0,Math.max(2,Math.floor(r.s)+1));r.s=Math.min(r.s,r.route.length-1)}
  else{r.s=s;moving=true;u.mv=1;u.an+=dt*8;u.setT=S.t+1.6;if(SETS.gfx>0&&(u.puff=(u.puff||0)-dt)<=0&&vis[(u.y|0)*W+(u.x|0)]){u.puff=.4;fx.push({k:'smoke',x:u.x,y:u.y-.5,t:0,life:1.3,s:.42})}}
  }
 if(n>=1)trainPlace(u);
 if(u.cd>0||peaceO(u.o))return;if(d.still&&(moving||u.setT>S.t)){u.cd=.3;return}
 const rng=uRng(u),dist=e=>e.k==='b'?rectDist(u.x,u.y,e.x,e.y,e.w,e.h):Math.hypot(e.x-u.x,e.y-u.y),ok=e=>e&&!e.dead&&isEnemy(u.o,e.o)&&dist(e)<=rng&&dist(e)>=(d.minR||0)&&!(e.k==='u'&&(e.air||e.gar||camoOn(e)));
 let e=u.aim?ents.get(u.aim):null;if(u.aim&&(!e||e.dead||!isEnemy(u.o,e.o)))u.aim=0;
 if(!ok(e)){e=null;if(d.still){/* the big gun looks for buildings first */let bd=1e9;for(const b of blds){if(B[b.type].flat||B[b.type].wall||!ok(b))continue;const dd=dist(b);if(dd<bd){bd=dd;e=b}}if(!e)for(const x of units){if(!ok(x)||x.nav&&0)continue;const dd=dist(x);if(dd<bd){bd=dd;e=x}}}
  else{const x=nearestEnemy(u,rng,true);if(ok(x))e=x}}
 if(!e){u.cd=.5;return}const c=ec(e);u.face=c.x<u.x?-1:1;shoot(u.x,u.y-.6,e,dmgTo(uAtk(u),'p',d.bon||null,e),u.o,u.id,'ball',d.splash||0);u.cd=uRate(u);u.swing=.3;if(e.o===0&&e.k==='b')alertAttack(e)}
// the computer: one armoured train on a linked line from the Great War, sent to wherever the enemy is nearest its track
function aiArmTrain(p,ai,st){aiRailGun(p,ai,st);const o=p.i;if(p.phase<7||ai.diff<1)return;const mine=units.filter(u=>u.o===o&&u.type==='atrain');
 for(const u of mine){const r=u.rt;if(!r||r.s<r.route.length-1)continue;let best=null,bd=34;for(const e of units){if(!isEnemy(o,e.o)||e.gar||e.air)continue;const dd=Math.hypot(e.x-u.x,e.y-u.y);if(dd<bd&&dd>uRng(u)*.7){bd=dd;best=e}}if(best)u.task={k:'move',x:best.x,y:best.y}}
 if(mine.length<(ai.diff>2?2:1)&&!ai.saving&&p.popCap-p.pop>2&&!st.queue.length&&unitOk(p,'atrain',st)){const c=costOf(p,U.atrain.cost,'u','atrain');if(afford(p,c)&&p.res.gold>c.gold+300){pay(p,c);st.queue.push({u:'atrain',p:0})}}}
/* ---- bridges: a road or railway dragged across water stands on piers ---- */
function bridgeOk(x,y){/* next to dry land or another piece of road, and never more than 7 tiles from a bank */let near=false;for(let k=0;k<4;k++){const nx=x+DX[k],ny=y+DY[k];if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if((ter[j]!==1&&ter[j]!==4)||(occ[j]&&ents.get(occ[j])&&B[ents.get(occ[j]).type].road)){near=true;break}}if(!near)return false;
 for(let r=1;r<=7;r++)for(let k=0;k<4;k++){const nx=x+DX[k]*r,ny=y+DY[k]*r;if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(ter[j]!==1&&ter[j]!==4&&!(brM&&brM[j]))return true}return false}
function bridgeSync(){if(!brM||brM.length!==N)brM=new Uint8Array(N);else brM.fill(0);for(const b of blds){if(!B[b.type].road)continue;const i=b.y*W+b.x;if(ter[i]===1)b.br=1;if(!b.br)continue;if(b.built>=1){if(ter[i]!==2){ter[i]=2;/* land joined: the island map must be worked out again */isleFor=null;if(typeof shoreDirty==='function')shoreDirty()}brM[i]=1}else brM[i]=2}}
function bridgeGone(b){const i=b.y*W+b.x;ter[i]=1;isleFor=null;if(typeof shoreDirty==='function')shoreDirty();if(brM)brM[i]=0;for(const u of units.slice()){if(u.dead||u.gar||u.nav||u.air||U[u.type].rail||(u.x|0)!==b.x||(u.y|0)!==b.y)continue;let spot=null;for(let r=1;r<=4&&!spot;r++)for(let dy=-r;dy<=r&&!spot;dy++)for(let dx=-r;dx<=r&&!spot;dx++){const x=b.x+dx,y=b.y+dy;if(x<0||y<0||x>=W||y>=H)continue;if(pass(y*W+x,u.o,0))spot={x:x+.5,y:y+.5}}
  if(spot){u.x=spot.x;u.y=spot.y;u.path=null}else kill(u,-1)}}
function bridgeDraw(g,b,p){const e=eraOf(b.o),deck=e==='e2'||e==='e3'?'#6a6e74':e==='e1'?'#9c968a':'#8a6a42',side=e==='e2'||e==='e3'?'#3c4046':e==='e1'?'#6e695f':'#5a4228',x=p[0],y=p[1],d=6;
 g.fillStyle=side;g.beginPath();g.moveTo(x-HW-3,y+HH);g.lineTo(x,y+2*HH+2);g.lineTo(x+HW+3,y+HH);g.lineTo(x+HW+3,y+HH+d);g.lineTo(x,y+2*HH+2+d);g.lineTo(x-HW-3,y+HH+d);g.closePath();g.fill();
 g.fillStyle='#2e2a26';for(const [px,py] of [[x-HW*.5,y+HH*1.5],[x+HW*.5,y+HH*1.5]]){g.fillRect(px-2.5,py+d-1,5,9)}
 g.fillStyle=deck;g.beginPath();g.moveTo(x,y-2);g.lineTo(x+HW+3,y+HH);g.lineTo(x,y+2*HH+2);g.lineTo(x-HW-3,y+HH);g.closePath();g.fill()}
// the computer guards its harbour with one coastal battery from the Great War
function aiCoast(p,ai,mb){if(ai.t%45!==23||p.phase<7||ai.diff<1||ai.saving)return;if(mb.some(b=>b.type==='coastgun'))return;const dk=mb.find(b=>b.type==='dock'&&b.built>=1);if(!dk||!afford(p,B.coastgun.cost)||p.res.gold<700)return;aiBuild(p,'coastgun',dk.x,dk.y,2,7)}
