/* ===== v103: gatehouses — one building, three wall pieces long, one big door, a painting for every age ===== */
/* which way should a gate lie at this tile? It follows the wall it is laid across. */
function gateTurn(type,x,y,o){const base=gateBase(type),wood=!!B[base].wood;
 const wl=(xx,yy)=>{if(xx<0||yy<0||xx>=W||yy>=H)return 0;const e=occ[yy*W+xx]&&ents.get(occ[yy*W+xx]);return e&&e.k==='b'&&e.o===o&&B[e.type].wall&&e.type!=='wire'?1:0};
 let sx=0,sy=0;for(let k=-2;k<=2;k++){sx+=wl(x+k,y);sy+=wl(x,y+k)}
 if(sy>sx)return base+'v';if(sx>sy)return base;
 const cur=B[type].rot?base+'v':base;if(canPlace(cur,cur===base?x-1:x,cur===base?y:y-1,o,false))return cur;
 const oth=cur===base?base+'v':base;return canPlace(oth,oth===base?x-1:x,oth===base?y:y-1,o,false)?oth:cur}
/* painted gatehouse (closed and open), flipped for gates that run down the map */
const GSPR=new Map();
function gateName(b){if(B[b.type].wood)return 'b_pgate';const er=eraOf(b.o);if(er)return 'b_gate_'+er;return P[b.o].style==='mid'&&ARTS.has('b_gate_sand')?'b_gate_sand':'b_gate'}
function gateCanvas(name,o,type){const k=name+'|'+o+'|'+type+'|'+(PCOL[o]||'');let c=GSPR.get(k);if(c)return c;const im=artImg(name);if(!im)return null;
 const d=B[type],v=d.h>d.w;let r=recolor(im,PCOL[o]!=null?PCOL[o]:null);
 if(v){const f=document.createElement('canvas');f.width=r.width;f.height=r.height;const g=f.getContext('2d');g.translate(f.width,0);g.scale(-1,1);g.drawImage(r,0,0);r=f}
 const Wt=(d.w+d.h)*HW*GATE_W,sc=im.width/Wt,Ht=im.height/sc;r.sc=sc;r.ox=Wt/2-(d.w-d.h)*HW/2;r.oy=Ht-(d.w+d.h)*HH-Wt*GATE_DY;r.art=1;GSPR.set(k,r);return r}
let GATE_W=1.0,GATE_DY=.02;
/* with paintings off (or still loading) the gate is drawn from three of the old code-drawn pieces */
function gateCode(b){const d=B[b.type],v=d.h>d.w,base=gateBase(b.type),sk=P[b.o].style,k='code|'+b.type+'|'+b.o+'|'+sk+'|'+bTier(b.o)+'|'+eraOf(b.o);let c=GSPR.get(k);if(c)return c;
 const s=bSprite(base,sk,b.o,bTier(b.o),v?5:10),S2=s.sc,Wt=(d.w+d.h)*HW+8,Ht=s.height/S2+(d.w+d.h)*HH;c=document.createElement('canvas');c.width=Math.ceil(Wt*S2);c.height=Math.ceil(Ht*S2);const g=c.getContext('2d');
 const ox=d.h*HW+4,oy=s.oy+2;for(let i=0;i<3;i++){const px=v?-i*HW:i*HW,py=i*HH;g.drawImage(s,(ox+px-s.ox)*S2,(oy+py-s.oy)*S2)}
 c.sc=S2;c.ox=ox;c.oy=oy;c.code=1;GSPR.set(k,c);return c}
function gateSprite(b,open){if(artOn()){const n=gateName(b);const c=gateCanvas(n+(open?'_open':''),b.o,b.type)||(open?null:gateCanvas(n,b.o,b.type));if(c||open)return c}return open?null:gateCode(b)}
function gateDraw(g,b,c,X,Y,w,h){const op=b.open||0;if(c.art&&op>.02){const o=gateSprite(b,true);if(o){const a=op<.5?2*op*op:1-2*(1-op)*(1-op);if(a<.98)g.drawImage(c,X,Y,w,h);g.globalAlpha=a;const p=PJ(b.x,b.y,0);g.drawImage(o,p[0]-o.ox,p[1]-o.oy,o.width/o.sc,o.height/o.sc);g.globalAlpha=1;return}}
 g.drawImage(g===ctx&&typeof mipOf==='function'?mipOf(c,h*cam.z*DPR):c,X,Y,w,h);
 if(b.locked){const p=PJ(b.x+b.w/2,b.y+b.h/2,26);g.fillStyle='#1a1410';g.fillRect(p[0]-5,p[1]-4,10,8);g.fillStyle='#e8c15a';g.fillRect(p[0]-4,p[1]-3,8,6);g.strokeStyle='#e8c15a';g.lineWidth=1.6;g.beginPath();g.arc(p[0],p[1]-4,3,Math.PI,0);g.stroke()}}
/* saves made before v103 hold one-tile gates: grow each into a gatehouse along its wall, or turn it back into wall */
function gateFix(old){for(const b of old){if(!ents.has(b.id))continue;const wood=b.type==='pgate';stampB(b,false);
  const tile=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return null;const i=y*W+x,e=occ[i]&&ents.get(occ[i]);if(e)return e.k==='b'&&e.o===b.o&&B[e.type].wall&&e.type!=='wire'&&e.w===1&&e.h===1?e:null;return block[i]||ter[i]===1||ter[i]===4?null:0};
  let best=null;for(const v of [0,1]){const a=tile(b.x-(v?0:1),b.y-(v?1:0)),c=tile(b.x+(v?0:1),b.y+(v?1:0));if(a===null||c===null)continue;const sc=(a?1:0)+(c?1:0);if(!best||sc>best.sc)best={v,a,c,sc}}
  if(!best){b.type=wood?'palisade':'wall';b.hp=Math.min(b.hp,B[b.type].hp);stampB(b,true);continue}
  for(const e of [best.a,best.c])if(e){stampB(e,false);ents.delete(e.id);const i=blds.indexOf(e);if(i>=0)blds.splice(i,1)}
  const f=b.hp/(wood?500:2200);b.type=(wood?'pgate':'gate')+(best.v?'v':'');const d=B[b.type];if(best.v)b.y-=1;else b.x-=1;b.w=d.w;b.h=d.h;b.hp=Math.max(1,Math.round(Math.min(1,f)*bMaxHp(b)));stampB(b,true)}}
