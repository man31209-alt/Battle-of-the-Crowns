// usage: node stuck.js CH mode [mode...]  -- runs a mode and dumps detail on any unit flagged stuck
const { chromium } = require('playwright');
const fs = require('fs');
const H = fs.readFileSync('/home/user/battle-of-the-crowns/dev/tests/t700_browser.js', 'utf8');
const DUMP = id => `(()=>{const u=ents.get(${id});if(!u)return 'gone';const t=u.task||{};const e=t.id?ents.get(t.id):null;
 return JSON.stringify({type:u.type,o:u.o,x:+u.x.toFixed(2),y:+u.y.toFixed(2),mv:u.mv,cd:u.cd,rp:u.rp,path:u.path?u.path.length:null,task:t,
  tgt:e?{task:e.task,fer:e.fer,cargo:(e.cargo||[]).length,path:e.path?e.path.length:null,mv:e.mv,k:e.k,type:e.type,o:e.o,x:+e.x.toFixed(2),y:+e.y.toFixed(2),gar:e.gar,dead:e.dead,nav:e.nav,blk:block[(e.y|0)*W+(e.x|0)],ter:ter[(e.y|0)*W+(e.x|0)]}:null,
  d:e?+Math.hypot(e.x-u.x,e.y-u.y).toFixed(2):null,bfs:e?(()=>{const nv=mvNav(u),seen=new Uint8Array(N),q=[(u.y|0)*W+(u.x|0)];seen[q[0]]=1;const ew=e.w||1,eh=e.h||1,ex=e.x|0,ey=e.y|0;let h=0,steps=0;const dist=new Int32Array(N);while(h<q.length){const i=q[h++],x=i%W,y=(i/W)|0;if(x>=ex-1&&x<=ex+ew&&y>=ey-1&&y<=ey+eh)return 'reach@'+dist[i]+' visited '+h;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(seen[j]||!pass(j,u.o,nv))continue;seen[j]=1;dist[j]=dist[i]+1;q.push(j)}}return 'NO visited '+h})():null,lc:[landAt(u.x,u.y),e?landAt(e.x,e.y):null],season:[S.frozen||0,S.flood>S.t?1:0],rng:uRng(u),myblk:block[(u.y|0)*W+(u.x|0)],stance:u.stance})})()`;
(async () => {
  const [CH, ...modes] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  await Promise.all(modes.map(async (m, ix) => {
    const p = await b.newPage({ viewport: { width: 844, height: 390 } });
    await p.goto('http://localhost:8765/');
    await p.waitForTimeout(1500);
    await p.evaluate(H);
    await p.evaluate(([m,cfg]) => { if(cfg)__SC[m]='newGame('+cfg+',false);beginPlay()'; __boc.X(__SC[m]); }, [m, process.env['CFG_'+m]||null]);
    await p.waitForTimeout(3000);
    const seen = new Set();
    for (let k = 0; k < +CH; k++) {
      const probs = await p.evaluate((m) => {
        const X = __boc.X;
        X(`for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}paused=false`);
        if (m !== 'spectate') X(`if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}`);
        __boc.fast(500);
        return [...__INV(), ...__INV2()];
      }, m);
      for (const x of probs) {
        const mm = /id(\d+)/.exec(x);
        if (!seen.has(x)) { seen.add(x); console.log(m + '#' + ix, 'k' + k, x); }
        if (mm) {
          const tr = [];
          for (let j = 0; j < 4; j++) { tr.push(await p.evaluate(c => __boc.X(c), DUMP(mm[1]))); await p.evaluate(() => __boc.fast(20)); }
          console.log('   ', tr.join('\n    '));
        }
      }
    }
    console.log(m + '#' + ix, 'done', seen.size);
    await p.close();
  }));
  await b.close();
})();
