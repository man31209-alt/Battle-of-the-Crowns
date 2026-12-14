/* v133 map checker: node maps133.js OUTDIR [map ...]   (server on :8765)
   For every map (or the ones named), in three sizes and with 2, 3 and 4 players: every town has room, wood, food, gold and stone in reach,
   every town can be reached from every other by land (or the map is marked as a sea map), and nothing throws. Saves a picture of each. */
const { chromium } = require('playwright'); const fs = require('fs');
const SEA = { fortress: 1, /* walled starts: the way in is through the wall */ islands: 1, fourcorners: 1, archipelago: 1, continents: 1, lagoon: 0, twinrivers: 1 };
(async () => {
  const dir = process.argv[2] || '.'; const only = process.argv.slice(3);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 900, height: 600 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 300)));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(3000);
  const X = c => p.evaluate(c => __boc.X(c), c);
  const keys = only.length ? only : JSON.parse(await X('JSON.stringify(MKEYS)')); let fails = 0;
  for (const k of keys) for (const [size, rivals, allies, seed] of [['s', 1, 0, 11], ['s', 3, 0, 12], ['m', 2, 1, 13], ['l', 3, 0, 14], ['m', 1, 2, 15]]) {
    let r;
    try {
      r = JSON.parse(await X(`(()=>{newGame({civ:'english',map:'${k}',size:'${size}',rivals:${rivals},allies:${allies},diff:1,peace:30,vmode:'conquest',res:'std',pop:200,seasons:0,seed:${seed},wild:true},false);document.querySelectorAll('.screen').forEach(s=>s.hidden=true);
       const tcs=blds.filter(b=>b.type==='tc');const out={W,np:P.length,tcs:tcs.length,t:[]};
       for(const tc of tcs){const cx=tc.x+2,cy=tc.y+2;let free=0,wood=0,food=0,gold=0,stone=0;for(let y=cy-18;y<=cy+18;y++)for(let x=cx-18;x<=cx+18;x++){if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x,d=Math.hypot(x-cx,y-cy);if(d>18)continue;const t=resT[i];if(d<=10&&ter[i]===0&&!t&&!block[i])free++;if(t===1)wood++;else if(t===4)food++;else if(t===2)gold++;else if(t===3)stone++}
        const an=animals.filter(a=>Math.hypot(a.x-cx,a.y-cy)<18&&(a.type==='sheep'||a.type==='deer')).length;out.t.push({o:tc.o,x:cx,y:cy,free,wood,food:food+an,gold,stone})}
       out.reach=[];for(let i=0;i<tcs.length;i++)for(let j=i+1;j<tcs.length;j++){const a=tcs[i],c=tcs[j];const pa=findPath(a.o,false,a.x-1,a.y+2,c.x-1,c.y-1,c.x+4,c.y+4,true);out.reach.push(pa.partial?0:1)}
       let w=0,rk=0,tr=0;for(let i=0;i<N;i++){if(ter[i]===1||ter[i]===2)w++;else if(ter[i]===4)rk++;if(resT[i]===1)tr++}out.water=Math.round(w/N*100);out.rock=Math.round(rk/N*100);out.trees=Math.round(tr/N*100);
       out.dist=[];for(let i=0;i<tcs.length;i++)for(let j=i+1;j<tcs.length;j++)out.dist.push(Math.round(Math.hypot(tcs[i].x-tcs[j].x,tcs[i].y-tcs[j].y)));
       return JSON.stringify(out)})()`));
    } catch (e) { fails++; console.log('FAIL ' + k + ' ' + size + ' ' + (1 + rivals + allies) + 'p  threw ' + String(e).slice(0, 300)); continue }
    const bad = [];
    if (r.tcs !== r.np) bad.push('towns ' + r.tcs + '/' + r.np);
    for (const t of r.t) { if (t.free < 150) bad.push('p' + t.o + ' cramped ' + t.free); if (t.wood < 25) bad.push('p' + t.o + ' wood ' + t.wood); if (t.food < 6) bad.push('p' + t.o + ' food ' + t.food); if (t.gold < 5) bad.push('p' + t.o + ' gold ' + t.gold); if (t.stone < 4) bad.push('p' + t.o + ' stone ' + t.stone) }
    if (!SEA[k] && r.reach.some(v => !v)) bad.push('towns cut off by land ' + r.reach.join(''));
    if (r.dist.some(d => d < r.W * .22)) bad.push('towns too close ' + r.dist.join(','));
    if (bad.length) fails++;
    console.log((bad.length ? 'FAIL ' : 'ok   ') + k + ' ' + size + ' ' + r.np + 'p  water ' + r.water + '% rock ' + r.rock + '% trees ' + r.trees + '% reach ' + r.reach.join('') + (bad.length ? '  ' + bad.join('; ') : ''));
    if (seed === 13 || seed === 12) { /* a picture: one pixel a tile, scaled up */
      const url = await X(`(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),im=g.createImageData(W,H),d=im.data;const bio=S.biome;for(let i=0;i<N;i++){const t=resT[i];let col=ter[i]===1?[44,92,150]:ter[i]===2?[110,160,190]:ter[i]===4?(cliffM[i]===2?[200,190,170]:[110,100,95]):t===1?[30,80,30]:t===2?[240,200,40]:t===3?[190,190,185]:t===4?[220,80,110]:t===6?[70,70,90]:t===5?[120,200,230]:bio==='snow'?[225,230,238]:bio==='desert'?[205,180,120]:bio==='steppe'?[170,165,85]:[110,150,60];if(elevL[i]&&ter[i]!==4&&!t)col=col.map(v=>Math.min(255,v+elevL[i]*14));d[i*4]=col[0];d[i*4+1]=col[1];d[i*4+2]=col[2];d[i*4+3]=255}g.putImageData(im,0,0);g.fillStyle='#000';for(const b of blds){g.fillStyle=b.type==='tc'?(myTeam(b.o)?'#00f':'#f00'):'#333';g.fillRect(b.x,b.y,b.w,b.h)}for(const a of animals){g.fillStyle='#fff';g.fillRect(a.x|0,a.y|0,1,1)}if(S.sites)for(const s of S.sites){g.fillStyle='#f0f';g.fillRect(s.x,s.y,4,4)}return c.toDataURL()})()`);
      fs.writeFileSync(dir + '/' + k + '_' + size + r.np + '.png', Buffer.from(url.split(',')[1], 'base64'));
    }
  }
  console.log('ERRS ' + errs.length, errs.slice(0, 3)); console.log(fails ? 'FAILS ' + fails : 'ALL OK'); await b.close(); process.exit(fails || errs.length ? 1 : 0);
})();
