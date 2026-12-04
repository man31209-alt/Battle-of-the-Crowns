const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  await Promise.all([4, 4, 5, 5, 6, 6, 4, 6].map(async (age, ix) => {
    const p = await b.newPage({ viewport: { width: 844, height: 390 } }); await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X("newGame({civ:'english',map:'fourcorners',size:'s',rivals:1,allies:0,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0,nofog:1,startAge:" + age + "},false);document.querySelectorAll('.screen').forEach(e=>e.hidden=true);beginPlay();paused=false");
    let seenGo = 0, out = '';
    for (let k = 0; k < 60; k++) {
      await p.evaluate(() => { __boc.X('paused=false'); __boc.fast(400) });
      const r = JSON.parse(await X("(()=>{const tc=blds.find(b=>b.o===1&&(b.type==='tc'||b.type==='castle'));if(!tc)return JSON.stringify({run:false});const hi=bIsle(tc);const away=units.filter(u=>u.o===1&&!u.nav&&!u.gar&&isMil(u)&&isleAt(u.x,u.y)!==hi).length;const go=units.filter(u=>u.o===1&&u.type==='cog'&&u.fer&&u.fer.st==='go').length;return JSON.stringify({run:running,away,go,t:Math.round(S.t)})})()"));
      if (!r.run) { out = 'ended t' + r.t + ' away ' + r.away; break }
      if (r.away > 0) { out = 'landed ok t' + r.t; break }
      if (r.go) seenGo++;
      if (seenGo >= 6) {
        out = 'FAIL ' + await X("(()=>{const c=units.find(u=>u.o===1&&u.type==='cog');const ai=P[1].ai,pt=ai.ferTgt.pt;const sp=shoreNear(pt.x,pt.y);const comp=new Int32Array(N).fill(-1);const q=[];const s=(c.y|0)*W+(c.x|0);comp[s]=1;q.push(s);let n=0;while(q.length){const i=q.pop();n++;const x=i%W,y=(i/W)|0;for(let k=0;k<4;k++){const nx=x+DX[k],ny=y+DY[k];if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(comp[j]>=0||!pass(j,1,mvNav(c)))continue;comp[j]=1;q.push(j)}}let wat=0;for(let i=0;i<N;i++)if(ter[i]===1)wat++;const si=sp?(sp.y|0)*W+(sp.x|0):-1;let map='';for(let y=(c.y|0)-9;y<=(c.y|0)+9;y++){for(let x=(c.x|0)-14;x<=(c.x|0)+14;x++){const i=y*W+x;if(x<0||y<0||x>=W||y>=H){map+=' ';continue}const bb=block[i]?blds.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h):null;map+=(x===(c.x|0)&&y===(c.y|0))?'C':bb?(bb.type==='pier'?'P':bb.type==='dock'?'D':'#'):comp[i]>=0?'~':ter[i]===1?'w':ter[i]===2?'s':'.'}map+='\\n'}const r=findPath(1,mvNav(c),c.x,c.y,sp.x|0,sp.y|0,sp.x|0,sp.y|0,false);return 'W'+W+' cog '+c.x.toFixed(1)+','+c.y.toFixed(1)+' nav '+mvNav(c)+' reach '+n+' of water '+wat+' target shore '+JSON.stringify(sp)+' reachable '+(si>=0&&comp[si]>=0)+' pt '+JSON.stringify(pt)+' findPath partial '+r.partial+' len '+r.pts.length+' task '+JSON.stringify(c.task)+'\\n'+map})()");
        break;
      }
    }
    console.log(ix, age, out);
  })); await b.close();
})();
