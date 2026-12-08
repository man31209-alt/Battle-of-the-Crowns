/* ================= v133: sixteen more maps ================= */
/* Each map hangs its own steps on genMap (p5_map.js) through MAP2[type]:
   ter(X)   shapes land, water and rock before the towns are placed;      want(k,np,X) says where town k would like to be;
   post(X)  runs once the towns are known (X.starts, X.nearStart);         elev(X) sets heights after the usual hills;
   res(X)   adds deposits and herds (X.blob, X.herd, X.scatter);           fin(X) last touches.
   Numbers: rad (ring the towns sit on, as a share of the map), sep (least gap between towns), thr (forest: higher is thinner), amp (hills), rich.
   Flags: sea (not every town can be walked to), cliff, cut/cutN (trails cut between towns), ford (a trail fords water it meets).
   Rock with cliffM 2 is old masonry: it blocks like rock and is drawn as a ruined wall (ruinSprite). */
const MAP2={};
function m2fill(t){for(let i=0;i<N;i++)ter[i]=t}
function m2set(x,y,t,c){x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;ter[i]=t;cliffM[i]=t===4?(c||0):0;if(t===1||t===4){resT[i]=0;resA[i]=0;block[i]=0}}
function m2disc(cx,cy,r,t,c){for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++)if(Math.hypot(x+.5-cx,y+.5-cy)<r)m2set(x,y,t,c)}
/* which side of a two-sided map town k is on, its place among that side's towns and how many there are */
function m2side(k,np){const nAl=(S&&S.allies)||0,side=i=>nAl?(i<=nAl?0:1):i%2;const s=side(k);let j=0,n=0;for(let i=0;i<np;i++)if(side(i)===s){if(i<k)j++;n++}return{side:s,j,n}}
const m2spread=(q,a,b)=>q.n===1?.5:a+(b-a)*q.j/(q.n-1);
function m2clearTrees(f){for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(resT[i]===1&&f(x,y))clearRes(i)}}
/* a ring of cliff round the middle with ramps through it */
function m2ring(X,R0,ramps,wid){const C=X.C;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=x+.5-C,dy=y+.5-C,r=Math.hypot(dx,dy)+(X.n1(x/5,y/5)-.5)*1.6;if(r<R0||r>R0+2.4)continue;const a=Math.atan2(dy,dx);let open=false;for(const ra of ramps){let d=Math.abs(a-ra)%6.2832;if(d>3.1416)d=6.2832-d;if(d*R0<wid){open=true;break}}if(open){if(ter[y*W+x]===4)m2set(x,y,0)}else m2set(x,y,4,1)}X.ramps=ramps;X.R0=R0}

/* every town on these maps is topped up to a fair start: wood, food, gold and stone within reach */
function m2topup(X){for(const s of X.starts){const cx=s[0]+2,cy=s[1]+2,n=[0,0,0,0,0,0,0];for(let y=cy-16;y<=cy+16;y++)for(let x=cx-16;x<=cx+16;x++){if(x<2||y<2||x>=W-2||y>=H-2||Math.hypot(x-cx,y-cy)>16)continue;const t=resT[y*W+x];if(t>0&&t<7)n[t]++}
  for(const [t,min,c] of [[2,7,9],[3,6,8],[4,7,8],[1,48,40]]){if(n[t]>=min)continue;let done=false;for(let tr=0;tr<60&&!done;tr++){const a=X.rnd()*6.283,r=8+X.rnd()*6,x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r);if(x<3||y<3||x>=W-3||y>=H-3)continue;let ok=true;for(let dy=-1;dy<=1&&ok;dy++)for(let dx=-1;dx<=1;dx++){const i=(y+dy)*W+x+dx;if(ter[i]!==0||(resT[i]&&resT[i]!==1)){ok=false;break}}if(ok){const got=X.blob(t,x,y,c,5);/* count again: a blob can replant trees that were already there */let m=0;for(let yy=cy-16;yy<=cy+16;yy++)for(let xx=cx-16;xx<=cx+16;xx++)if(xx>=2&&yy>=2&&xx<W-2&&yy<H-2&&Math.hypot(xx-cx,yy-cy)<=16&&resT[yy*W+xx]===t)m++;n[t]=m;if(got>=3&&n[t]>=min)done=true}}}}}
/* open ground round the ramps of a cliff ring, so trees never plug them */
function m2rampClear(X){const C=X.C;m2clearTrees((x,y)=>{const dx=x+.5-C,dy=y+.5-C,r=Math.hypot(dx,dy);if(Math.abs(r-X.R0-1)>7)return false;const a=Math.atan2(dy,dx);for(const ra of X.ramps){let d=Math.abs(a-ra)%6.2832;if(d>3.1416)d=6.2832-d;if(d*X.R0<3.4)return true}return false})}

Object.assign(MAPS,{
 delta:{n:'River Delta',d:'A great river fans out into many channels on its way to the sea. Rich islands of farmland, joined by fords.',biome:'temp'},
 greatwall:{n:'Great Wall',d:'An ancient wall cuts the land in two. There are only a few gaps: hold them.',biome:'temp'},
 crater:{n:'Crater',d:'Towns stand on the rim of a huge basin. The floor is open and full of riches, and only a few ramps lead down.',biome:'temp'},
 peninsula:{n:'Peninsula',d:'Each kingdom sits at the tip of its own finger of land. One narrow neck leads to the middle.',biome:'temp'},
 plateau:{n:'Plateau',d:'A high tableland in the middle, cliffs all round and a few roads up. On top the ground is rich and your shots carry further.',biome:'steppe'},
 ringroad:{n:'Ring Road',d:'Solid mountain fills the middle. You can only march round it, one way or the other.',biome:'temp'},
 archipelago:{n:'Archipelago',d:'Dozens of small islands and deep water between. One island will not hold a kingdom: spread out by boat.',biome:'temp'},
 lagoon:{n:'Lagoon',d:'A ring of land with a calm sea inside and the ocean outside. A gold island lies in the middle.',biome:'temp'},
 twinrivers:{n:'Twin Rivers',d:'Two wide rivers with no fords. Only bridges and boats cross, and the land between is the richest.',biome:'temp'},
 oasis:{n:'Oasis Trail',d:'Bare desert, and a chain of green oases that hold nearly all the wood, food and water.',biome:'desert'},
 ruins:{n:'Ruined City',d:'An abandoned stone city fills the middle: streets, broken walls and loot among the ruins.',biome:'temp'},
 valley:{n:"King's Valley",d:'One long valley between mountain walls. Everyone is in a line, with a neighbour on each side.',biome:'temp'},
 nomans:{n:"No Man's Land",d:'Two sides face each other across a strip of craters, behind lines that are already dug.',biome:'temp'},
 wetland:{n:'Wetland in Flood',d:'Low ground laced with shallows. Each spring they flood too deep to wade; by summer you can cross again.',biome:'temp'},
 continents:{n:'Two Continents',d:'Your side on one landmass, the enemy on another, and the sea between. Everything crosses by ship or by air.',biome:'temp'},
 maze:{n:'Maze',d:'Old stone walls make a great labyrinth, with treasure at the dead ends and an open field in the middle.',biome:'temp'}});
for(const k of ['delta','greatwall','crater','peninsula','plateau','ringroad','archipelago','lagoon','twinrivers','oasis','ruins','valley','nomans','wetland','continents','maze'])if(MKEYS.indexOf(k)<0)MKEYS.push(k);

MAP2.delta={thr:.64,amp:.25,
 ter(X){const{rnd,river,n1}=X;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(y>H*(.86+(n1(x/9,y/9)-.5)*.07))ter[y*W+x]=1;
  const ax=W*(.42+rnd()*.16),ay=H*.3;river(ax+(rnd()-.5)*W*.1,-2,ax,ay,2.3);const n=W>200?5:4;for(let k=0;k<n;k++)river(ax,ay,W*(.08+.84*(k+.5)/n),H*.9,1.7)},
 res(X){X.scatter(Math.round(W*H/2600),(x,y)=>X.blob(4,x,y,5+((X.rnd()*3)|0)))}};

MAP2.greatwall={far:3,sep:.26,amp:.35,thr:.63,
 ter(X){const{rnd}=X,y0=H*(.47+rnd()*.06),sl=(rnd()-.5)*.1,ph=rnd()*9,wy=x=>y0+(x-X.C)*sl+Math.sin(x/11+ph)*2.5;for(let x=0;x<W;x++){const y=wy(x);m2set(x,y,4,2);m2set(x,y+1,4,2)}
  const n=3+(W>200?1:0)+(W>260?1:0);X.gaps=[];for(let k=0;k<n;k++){const gx=Math.round(W*(k+.5)/n+(rnd()-.5)*W*.06);X.gaps.push([gx,wy(gx)]);for(let x=gx-2;x<=gx+2;x++){const y=wy(x);for(let d=-2;d<=3;d++)if(ter[Math.floor(y+d)*W+x]===4)m2set(x,y+d,0)}}},
 want(k,np){const q=m2side(k,np);return[W*m2spread(q,.24,.76),H*(q.side?.8:.2)]},
 res(X){m2clearTrees((x,y)=>X.gaps.some(g=>Math.abs(x-g[0])<4&&Math.abs(y-g[1])<9))}};

MAP2.crater={far:3,rad:.41,amp:0,thr:.66,
 post(X){const R0=W*.27,ang=[];for(const s of X.starts){ang.push(Math.atan2(s[1]+2-X.C,s[0]+2-X.C))}const n=ang.length;const srt=ang.slice().sort((a,b)=>a-b);for(let k=0;k<n;k++){const a=srt[k],b=k+1<n?srt[k+1]:srt[0]+6.2832;ang.push((a+b)/2)}if(n===2){ang.push(srt[0]+.9,srt[1]+.9)}m2ring(X,R0,ang,3.2)},
 elev(X){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ter[i]===1||ter[i]===2||ter[i]===3)continue;elevL[i]=Math.hypot(x+.5-X.C,y+.5-X.C)<X.R0+1?0:1}},
 res(X){const{rnd,C}=X,R=X.R0;m2clearTrees((x,y)=>Math.hypot(x-C,y-C)<R+5);m2rampClear(X);X.blob(2,C|0,C|0,34,0);const put=(t,n,c)=>{for(let k=0;k<n;k++){const a=rnd()*6.283,r=R*(.3+rnd()*.55);X.blob(t,Math.round(C+Math.cos(a)*r),Math.round(C+Math.sin(a)*r),c,0)}};put(2,5,12);put(3,5,11);put(6,3,6);put(4,4,7);for(let k=0;k<4;k++){const a=rnd()*6.283,r=R*(.3+rnd()*.5);X.herd('deer',C+Math.cos(a)*r,C+Math.sin(a)*r,5)}}};

MAP2.peninsula={far:3,rad:.37,sep:.28,thr:.6,amp:.3,
 ter(X){const{rnd,blobT,C,np}=X;m2fill(1);blobT(C,C,W*.17,5,0);X.pa=rnd()*6.283;for(let k=0;k<np;k++){const a=X.pa+k/np*6.2832;for(let t=.1;t<=.37;t+=.008){const hw=t<.2?W*.06:t<.27?Math.max(5.5,W*.03):t<.31?W*.05:W*.1;blobT(C+Math.cos(a)*t*W,C+Math.sin(a)*t*W,hw,2,0)}}},
 want(k,np,X){const a=X.pa+k/np*6.2832;return[X.C+Math.cos(a)*W*.37,X.C+Math.sin(a)*W*.37]},
 res(X){const C=X.C;/* a clear track down the spine of every finger */m2clearTrees((x,y)=>{const dx=x+.5-C,dy=y+.5-C;for(let k=0;k<X.np;k++){const a=X.pa+k/X.np*6.2832,t=dx*Math.cos(a)+dy*Math.sin(a),p=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));if(t>0&&t<W*.37&&p<1.6)return true}return false});/* and nothing at all may plug a neck */for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(!resT[i])continue;const dx=x+.5-C,dy=y+.5-C;for(let k=0;k<X.np;k++){const a=X.pa+k/X.np*6.2832,t=dx*Math.cos(a)+dy*Math.sin(a),p=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));if(t>=0&&t<W*.3&&p<(t>W*.17?2.6:1.6)){clearRes(i);break}}}/* the riches of the middle sit beside the crossroads, not on it */{const a=X.pa+3.1416/X.np;X.blob(2,Math.round(C+Math.cos(a)*9),Math.round(C+Math.sin(a)*9),26,0);X.blob(3,Math.round(C-Math.cos(a)*9),Math.round(C-Math.sin(a)*9),14,0)}}};

MAP2.plateau={far:3,rad:.37,amp:.3,thr:.74,
 post(X){const n=Math.max(3,X.np),ang=[];for(let k=0;k<n;k++)ang.push(X.off+(k+.5)/n*6.2832);m2ring(X,W*.19,ang,3.2)},
 elev(X){for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ter[i]===1||ter[i]===2||ter[i]===3)continue;elevL[i]=Math.hypot(x+.5-X.C,y+.5-X.C)<X.R0+1?2:Math.min(1,elevL[i])}},
 res(X){const{rnd,C}=X,R=X.R0;m2rampClear(X);X.blob(2,C|0,C|0,20,0);const put=(t,n,c)=>{for(let k=0;k<n;k++){const a=rnd()*6.283,r=R*(.35+rnd()*.5);X.blob(t,Math.round(C+Math.cos(a)*r),Math.round(C+Math.sin(a)*r),c,0)}};put(2,4,12);put(3,3,11);put(6,2,6)}};

MAP2.ringroad={far:3,rad:.37,thr:.62,amp:.4,
 ter(X){X.blobT(X.C,X.C,W*.2,6,4)},
 res(X){const{rnd,C}=X;/* the road itself: a clear track all the way round */m2clearTrees((x,y)=>Math.abs(Math.hypot(x+.5-C,y+.5-C)-W*.2-9)<1.6);const o=rnd()*6.283;for(let k=0;k<6;k++){const a=o+k/6*6.2832,r=W*.2+5;X.blob(k%2?3:2,Math.round(C+Math.cos(a)*r),Math.round(C+Math.sin(a)*r),12,3)}}};

MAP2.archipelago={sea:1,rad:.34,sep:.3,thr:.6,amp:.2,
 ter(X){const{rnd,blobT,C,np}=X;m2fill(1);X.pa=rnd()*6.283;for(let k=0;k<np;k++){const a=X.pa+k/np*6.2832;blobT(C+Math.cos(a)*W*.34,C+Math.sin(a)*W*.34,18.5,3,0)}
  const n=Math.round(W*W/640);for(let k=0;k<n;k++)blobT(W*(.06+rnd()*.88),H*(.06+rnd()*.88),4+rnd()*4.5,3,0)},
 want(k,np,X){const a=X.pa+k/np*6.2832;return[X.C+Math.cos(a)*W*.34,X.C+Math.sin(a)*W*.34]},
 res(X){const{rnd}=X;X.scatter(Math.round(W*H/1000),(x,y)=>{const r=rnd();X.blob(r<.4?2:r<.7?3:r<.85?4:6,x,y,5+((rnd()*4)|0))})}};

MAP2.lagoon={far:3,rad:.345,sep:.3,thr:.6,amp:.25,
 ter(X){const{rnd,n1,C,np}=X;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const r=Math.hypot(x+.5-C,y+.5-C)/W+(n1(x/8,y/8)-.5)*.05;if(r<.25||r>.44)ter[y*W+x]=1}X.blobT(C,C,W*.065,3,0);X.pa=rnd()*6.283;
  /* two shallow channels, between towns, let ships through the ring and are still waded on foot */for(const j of [0,Math.max(1,np>>1)]){const a=X.pa+j/np*6.2832;for(let t=.2;t<=.5;t+=.004)for(let d=-1;d<=1;d++){const x=Math.floor(C+Math.cos(a)*t*W-Math.sin(a)*d),y=Math.floor(C+Math.sin(a)*t*W+Math.cos(a)*d);if(x>=0&&y>=0&&x<W&&y<H&&ter[y*W+x]!==1)ter[y*W+x]=2}}},
 want(k,np,X){const a=X.pa+(k+.5)/np*6.2832;return[X.C+Math.cos(a)*W*.345,X.C+Math.sin(a)*W*.345]},
 res(X){const C=X.C;m2clearTrees((x,y)=>Math.abs(Math.hypot(x+.5-C,y+.5-C)-W*.345)<1.6);X.blob(2,C|0,C|0,40,0)}};

MAP2.twinrivers={sea:1,sep:.26,thr:.62,amp:.3,
 ter(X){const{rnd,blobW}=X;for(const f of [.37,.63]){const y0=H*f,ph=rnd()*9;for(let x=-3;x<W+3;x+=.5)blobW(x,y0+Math.sin(x/17+ph)*W*.025,2.7,1)}},
 want(k,np){const q=m2side(k,np);return[W*m2spread(q,.24,.76),H*(q.side?.85:.15)]},
 res(X){const{rnd}=X;const n=5+Math.round(W/50);for(let k=0;k<n;k++){const x=Math.round(W*(.08+.84*(k+rnd())/n)),y=Math.round(H*(.45+rnd()*.1));X.blob(k%3===0?3:k%3===1?2:4,x,y,k%3===2?7:14,0)}for(let k=0;k<3;k++)X.blob(6,Math.round(W*(.2+.3*k)),Math.round(H*.5),6,0)}};

MAP2.oasis={rad:.33,amp:.5,cliff:1,thr:.975,rich:1.2,
 ter(X){const{rnd,blobW,C,np}=X;X.pa=rnd()*6.283;X.oa=[];const add=(x,y)=>{blobW(x,y,2.7,2);X.oa.push([x,y])};for(let k=0;k<np;k++){const a=X.pa+k/np*6.2832;add(C+Math.cos(a)*(W*.33+13),C+Math.sin(a)*(W*.33+13));const b=a+3.1416/np;add(C+Math.cos(b)*W*.36,C+Math.sin(b)*W*.36);add(C+Math.cos(b)*W*.17,C+Math.sin(b)*W*.17)}add(C,C)},
 want(k,np,X){const a=X.pa+k/np*6.2832;return[X.C+Math.cos(a)*W*.33,X.C+Math.sin(a)*W*.33]},
 res(X){const{rnd}=X;for(const [ox,oy] of X.oa){for(let y=Math.floor(oy-8);y<=oy+8;y++)for(let x=Math.floor(ox-8);x<=ox+8;x++){if(x<2||y<2||x>=W-2||y>=H-2)continue;const d=Math.hypot(x+.5-ox,y+.5-oy),i=y*W+x;if(d<3.4||d>7.6||ter[i]!==0&&ter[i]!==3||resT[i]||X.nearStart(x,y,7)||rnd()>.5)continue;setRes(x,y,1)}
   X.blob(4,Math.round(ox+5),Math.round(oy+1),6,5);X.herd('deer',ox-5,oy+4,4)}}};

MAP2.ruins={far:2,rad:.38,thr:.62,amp:.3,
 ter(X){const{rnd,C}=X,cs=Math.round(W*.16),st=9,x0=Math.round(C-cs),nb=Math.floor(2*cs/st);X.city=[x0,x0,nb*st];X.blocks=[];for(let by=0;by<nb;by++)for(let bx=0;bx<nb;bx++){const mid=(nb-1)/2;if(Math.abs(bx-mid)<1.1&&Math.abs(by-mid)<1.1)continue;const px=x0+bx*st+1,py=x0+by*st+1;X.blocks.push([px,py]);
   for(let k=0;k<6;k++)for(const [x,y] of [[px+k,py],[px+k,py+5],[px,py+k],[px+5,py+k]]){if(rnd()<.7)m2set(x,y,4,2)}
   /* every block keeps a doorway */const side=(rnd()*4)|0,d=1+((rnd()*4)|0);const dq=side===0?[px+d,py]:side===1?[px+d,py+5]:side===2?[px,py+d]:[px+5,py+d];m2set(dq[0],dq[1],0)}},
 res(X){const{rnd,C}=X,c=X.city;m2clearTrees((x,y)=>x>=c[0]-2&&y>=c[1]-2&&x<c[0]+c[2]+2&&y<c[1]+c[2]+2);X.blob(2,C|0,C|0,30,0);for(const [px,py] of X.blocks)if(rnd()<.5)X.blob(rnd()<.6?2:3,px+2+((rnd()*2)|0),py+2+((rnd()*2)|0),5,0)}};

MAP2.valley={far:2,cut:1,cutN:1,sep:.2,thr:.64,amp:.35,
 ter(X){const{n1,C}=X;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.abs(y+.5-C)+(n1(x/10,3.7)-.5)*W*.07;if(d>W*.2)m2set(x,y,4,0)}},
 want(k,np,X){return[W*(np===1?.5:.13+.74*k/(np-1)),X.C]}};

MAP2.nomans={sep:.24,thr:.66,amp:.2,
 ter(X){const{rnd,blobT}=X;const n=Math.round(W*W/300);for(let k=0;k<n;k++)blobT(W*(.4+rnd()*.2),H*(.04+rnd()*.92),.9+rnd()*1.1,1,2)},
 want(k,np){const q=m2side(k,np);return[W*(q.side?.84:.16),H*m2spread(q,.22,.78)]},
 res(){m2clearTrees(x=>x>W*.36&&x<W*.64)},
 /* each kingdom starts behind a line already dug: trenches and wire from the Great War on, a palisade before that */
 start(starts){const late=P.some(p=>p.phase>=7);starts.forEach((s,o)=>{if(!P[o])return;const cx=s[0]+2,cy=s[1]+2,sg=cx<W/2?1:-1;const lay=(t,x,y)=>{if(x<2||y<2||x>=W-2||y>=H-2)return;const i=y*W+x;if(ter[i]!==0||occ[i]||block[i]||resT[i])return;const b=mkBld(t,o,x,y,true);b.hp=bMaxHp(b)};
   for(let y=cy-11;y<=cy+11;y++){if(late){if((y-cy+11)%3!==2)lay('trench',cx+sg*15,y);lay('wire',cx+sg*18,y)}else if(Math.abs(y-cy)%8>1)lay('palisade',cx+sg*15,y)}})}};

MAP2.wetland={thr:.66,amp:0,
 post(X){for(const s of X.starts)for(let y=s[1]-8;y<=s[1]+12;y++)for(let x=s[0]-8;x<=s[0]+12;x++){if(x<1||y<1||x>=W-1||y>=H-1)continue;const i=y*W+x;if(ter[i]!==0&&Math.hypot(x-s[0]-2,y-s[1]-2)<10.5)ter[i]=0}},
 ter(X){const{rnd,blobT,blobW}=X;for(let k=0;k<Math.round(W*W/430);k++)blobT(W*(.05+rnd()*.9),H*(.05+rnd()*.9),2+rnd()*4.5,3,2);for(let k=0;k<Math.round(W*W/2600);k++)blobW(W*(.1+rnd()*.8),H*(.1+rnd()*.8),2+rnd()*2.5,3)}};

MAP2.continents={sea:1,sep:.22,thr:.6,amp:.4,
 ter(X){const{rnd,blobT}=X;m2fill(1);X.ax=rnd()<.5?0:1;for(const u of [.24,.76])for(const v of [.2,.5,.8]){const a=W*(u+(rnd()-.5)*.03),b=H*v;X.ax?blobT(b,a,W*.2,8,0):blobT(a,b,W*.2,8,0)}
  /* keep a clear channel down the middle */for(let y=0;y<H;y++)for(let x=0;x<W;x++){const m=X.ax?y:x;if(Math.abs(m+.5-W/2)<W*.045)ter[y*W+x]=1}},
 want(k,np,X){const q=m2side(k,np),u=q.side?.76:.24,v=m2spread(q,.24,.76);return X.ax?[W*v,H*u]:[W*u,H*v]}};

MAP2.maze={far:3,rad:.36,thr:.72,amp:0,
 ter(X){const{rnd,C}=X,cell=14,n=Math.floor((W-8)/cell),o=Math.floor((W-n*cell)/2);X.mz={cell,n,o};const seen=new Uint8Array(n*n),R=new Uint8Array(n*n),D=new Uint8Array(n*n);/* R: the wall to the right of the cell is open; D: the wall below it */
  const stack=[((rnd()*n)|0)+((rnd()*n)|0)*n];seen[stack[0]]=1;while(stack.length){const c=stack[stack.length-1],cx=c%n,cy=(c/n)|0,opt=[];if(cx>0&&!seen[c-1])opt.push(0);if(cx<n-1&&!seen[c+1])opt.push(1);if(cy>0&&!seen[c-n])opt.push(2);if(cy<n-1&&!seen[c+n])opt.push(3);if(!opt.length){stack.pop();continue}const d=opt[(rnd()*opt.length)|0];
   if(d===0){R[c-1]=1;seen[c-1]=1;stack.push(c-1)}else if(d===1){R[c]=1;seen[c+1]=1;stack.push(c+1)}else if(d===2){D[c-n]=1;seen[c-n]=1;stack.push(c-n)}else{D[c]=1;seen[c+n]=1;stack.push(c+n)}}
  for(let c=0;c<n*n;c++){if(rnd()<.22)R[c]=1;if(rnd()<.22)D[c]=1}
  for(let cy=0;cy<n;cy++)for(let cx=0;cx<n;cx++){const c=cy*n+cx,x0=o+cx*cell,y0=o+cy*cell;
   if(cx<n-1)for(let k=0;k<cell;k++){if(R[c]&&k>=4&&k<10)continue;m2set(x0+cell-1,y0+k,4,2);m2set(x0+cell,y0+k,4,2)}
   if(cy<n-1)for(let k=0;k<cell;k++){if(D[c]&&k>=4&&k<10)continue;m2set(x0+k,y0+cell-1,4,2);m2set(x0+k,y0+cell,4,2)}}
  X.mz.R=R;X.mz.D=D;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(Math.hypot(x+.5-C,y+.5-C)<W*.1&&ter[y*W+x]===4)m2set(x,y,0)},
 post(X){for(const s of X.starts)for(let y=s[1]-11;y<=s[1]+15;y++)for(let x=s[0]-11;x<=s[0]+15;x++){if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;if(ter[i]===4&&cliffM[i]===2&&Math.hypot(x-s[0]-2,y-s[1]-2)<13.5)m2set(x,y,0)}},
 res(X){const{rnd,C}=X,{cell,n,o,R,D}=X.mz;m2clearTrees((x,y)=>{const a=(x-o+cell*9)%cell,b=(y-o+cell*9)%cell;return a>=cell-4||a<=2||b>=cell-4||b<=2});X.blob(2,C|0,C|0,30,0);for(let cy=0;cy<n;cy++)for(let cx=0;cx<n;cx++){const c=cy*n+cx;const open=(cx<n-1&&R[c]?1:0)+(cx>0&&R[c-1]?1:0)+(cy<n-1&&D[c]?1:0)+(cy>0&&D[c-n]?1:0);if(open!==1)continue;const x=o+cx*cell+(cell>>1),y=o+cy*cell+(cell>>1);if(X.nearStart(x,y,16)||Math.hypot(x-C,y-C)<W*.12)continue;X.blob(rnd()<.6?2:3,x,y,9,0)}}};

/* after the towns are placed (called from newGame) */
function map2Start(mt,starts){const M=MAP2[mt];if(M&&M.start)M.start(starts);if(mt==='plateau'&&typeof v33==='function'){/* the cliff ring is drawn at W*.19 (m2ring in MAP2.plateau.post) */const c=W>>1;v33().hi={x:c+.5,y:c+.5,r:W*.19}}}
/* on the Plateau map, ranged units standing on top shoot one tile further */
{const r0=uRng;uRng=function(u){const r=r0(u);if(r<2||!S||!S.v133||!S.v133.hi)return r;const h=S.v133.hi;return Math.hypot(u.x-h.x,u.y-h.y)<h.r?r+1:r}}

/* old masonry: a ruined wall block in place of the usual rock */
const ruinC=[];
function ruinSprite(v){const im=typeof artImg==='function'&&typeof artOn==='function'&&artOn()?artImg('e_ruin_'+v):null;const c0=ruinC[v];if(c0&&(c0.art||!im))return c0;const w=70,h=54,c=document.createElement('canvas');c.width=w*3;c.height=h*3;const g=c.getContext('2d');g.scale(3,3);
 if(im){const sc=Math.min(66/im.width,52/im.height),dw=im.width*sc,dh=im.height*sc;g.drawImage(im,35-dw/2,h-3-dh,dw,dh);c.art=1}
 else{const r=mulberry(911+v*37),top=14+v*3;g.fillStyle='#6f6a60';g.beginPath();g.moveTo(35,h-2);g.lineTo(5,h-17);g.lineTo(5,h-17-top);g.lineTo(35,h-2-top);g.fill();g.fillStyle='#8d877b';g.beginPath();g.moveTo(35,h-2);g.lineTo(65,h-17);g.lineTo(65,h-17-top);g.lineTo(35,h-2-top);g.fill();g.fillStyle='#a8a295';g.beginPath();g.moveTo(35,h-2-top);g.lineTo(5,h-17-top);g.lineTo(35,h-32-top);g.lineTo(65,h-17-top);g.fill();g.strokeStyle='rgba(40,36,30,.45)';g.lineWidth=.6;for(let k=0;k<5;k++){const y=h-6-k*(top/4)-r()*2;g.beginPath();g.moveTo(35,y);g.lineTo(5,y-15);g.moveTo(35,y);g.lineTo(65,y-15);g.stroke()}g.fillStyle='rgba(70,110,50,.5)';for(let k=0;k<6;k++)g.fillRect(8+r()*54,h-20-r()*top,3,1.5)}
 c.w=w;c.h=h;ruinC[v]=c;return c}
