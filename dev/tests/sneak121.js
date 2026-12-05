// stealth chapters: naive walk, careful walk, and waiting for the clock. usage: node sneak121.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const runs = []; for (const id of (process.env.IDS||'q1,q2').split(',')) for (const mode of (process.env.MODES||'naive,naive,naive,careful,careful,careful').split(',')) runs.push([id, mode]);
  await Promise.all(runs.map(async ([id, mode]) => {
    const p = await b.newPage({ viewport: { width: 844, height: 390 } }); const errs = []; p.on('pageerror', e => errs.push(String(e.stack || e).slice(0, 200))); await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
    const X = c => p.evaluate(c => __boc.X(c), c);
    await X(`MISS.find(m=>m.id==='${id}').start()`); await p.waitForTimeout(300); await p.evaluate(() => { const g = document.querySelector('#storyGo'); g && g.onclick && g.onclick() }); await p.waitForTimeout(800);
    await X(`document.querySelectorAll('.screen').forEach(e=>e.hidden=true);if(typeof beginPlay==='function')beginPlay();paused=false;window.__sp=[];const _h=hit;hit=function(t,d,ao,aid){if(t&&t.id===S.mission.a&&!(t.exposed>S.t)&&__sp.length<4){const e=ents.get(aid);__sp.push('HIDHIT t'+Math.round(S.t)+' '+Math.round(d)+' by '+(e?e.type+' '+(e.task?e.task.k:'idle')+' man'+(Math.abs(e.x-t.x)+Math.abs(e.y-t.y)).toFixed(1):ao+'/'+aid))}return _h(t,d,ao,aid)};const _s=sneakSeen;sneakSeen=function(m,a){const n0=m.alarms||0;const r=_s(m,a);if((m.alarms||0)>n0){const e=units.filter(e=>e.o===1&&isMil(e)&&e.id!==m.t).sort((p,q)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(q.x-a.x,q.y-a.y))[0];const t=ents.get(m.t);__sp.push('t'+Math.round(S.t)+' '+e.type+' '+(e.task?e.task.k:'idle')+' '+(e.x21&&e.x21.pat?'guard':'army')+' '+e.stance+' d'+Math.hypot(e.x-a.x,e.y-a.y).toFixed(1)+(t?' fromT'+Math.hypot(a.x-t.x,a.y-t.y).toFixed(0):''))}return r}`);
    const info = await X(`(()=>{const m=S.mission,a=ents.get(m.a);return JSON.stringify({a:!!a,type:a&&a.type,t:m.t?!!ents.get(m.t):null,tg:(m.tg||[]).length,guards:units.filter(u=>u.o===1&&isMil(u)).length})})()`);
    let r = '';
    for (let k = 0; k < 1500; k++) {
      r = await p.evaluate(mode => __boc.X(`(()=>{paused=false;const m=S.mission,a=ents.get(m.a);if(!running||!a)return 'END';
        let tx,ty;if(m.t){const t=ents.get(m.t);if(!t)return 'END';tx=t.x;ty=t.y}else{const tb=(m.tg||[]).map(i=>ents.get(i)).find(b=>b&&!b.dead);if(!tb)return 'END';tx=bcx(tb);ty=bcy(tb)}
        if('${mode}'==='naive'){if(!a.task){a.task={k:'move',x:tx,y:ty};a.path=null}}
        else if('${mode}'==='careful'){const foes=units.filter(u=>u.o===1&&isMil(u)&&!u.gar&&u.id!==m.t);const risk=(x,y)=>{let r=0;for(const f of foes){const d=Math.hypot(f.x-x,f.y-y);if(d<2.4)r+=100;else if(d<4)r+=(4-d)*6}return r};
          let gx=tx,gy=ty;const fp=findPath(0,0,a.x|0,a.y|0,tx|0,ty|0,tx|0,ty|0,1);if(fp&&fp.pts&&fp.pts.length>4){const q=fp.pts[Math.min(fp.pts.length-1,4)];gx=(q.x!=null?q.x:q[0])+.5;gy=(q.y!=null?q.y:q[1])+.5}
          let best=null,bv=1e9;const cands=[{x:gx,y:gy}];for(let k=0;k<16;k++){const an=k/16*6.283;for(const st of [1.5,3])cands.push({x:a.x+Math.cos(an)*st,y:a.y+Math.sin(an)*st})}
          for(const c of cands){const x=c.x,y=c.y;if(x<1||y<1||x>W-2||y>H-2||!pass((y|0)*W+(x|0),0,0))continue;const v=Math.hypot(gx-x,gy-y)+risk(x,y)+risk((a.x+x)/2,(a.y+y)/2);if(v<bv){bv=v;best={x,y}}}
          const stay=Math.hypot(gx-a.x,gy-a.y)+risk(a.x,a.y);if(Math.hypot(tx-a.x,ty-a.y)<2.6&&risk(tx,ty)<50&&!(a.exposed>S.t)){a.task={k:'move',x:tx,y:ty};a.path=null}else if(best&&bv<stay+.5){a.task={k:'move',x:best.x,y:best.y};a.path=null}else{a.task=null}}
        return 't'+Math.round(S.t)+' d'+Math.hypot(tx-a.x,ty-a.y).toFixed(1)+' hp'+Math.round(a.hp)})()`), mode);
      if (r === 'END') break;
      await p.evaluate(mode => __boc.fast(mode === 'wait' ? 400 : 10), mode);
      if (!(await X('running'))) break;
    }
    await p.evaluate(()=>__boc.fast(60));const end = await X(`(()=>{const m=S.mission||{},a=ents.get(m.a);const tg=m.t?(ents.get(m.t)?1:0):(m.tg||[]).filter(i=>ents.get(i)).length;const scr=[...document.querySelectorAll('.screen')].filter(e=>!e.hidden).map(e=>e.id).join(',');return (tg===0&&a?'WIN a'+(m.alarms||0):(!a||m.caught)?'CAUGHT a'+(m.alarms||0)+' g'+(m.grab||0).toFixed(1):S.t>=m.end?'TIMEOUT':'UNFINISHED')+' t'+Math.round(S.t)+' assassin '+(a?Math.round(a.hp):'dead')+' targets '+tg+' run '+running+' scr '+scr})()`);
    console.log(id, mode, info, '| last', r, '|', end, await X('JSON.stringify(__sp)'), '| errs', errs.length, errs[0] || '');
  })); await b.close();
})();
