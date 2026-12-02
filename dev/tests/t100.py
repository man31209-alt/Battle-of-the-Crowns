from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390})
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1200)
    print(pg.evaluate("""()=>{const B=__boc;B.newGame({civ:'english',map:'mainland',size:'m',rivals:2,allies:1,diff:1,peace:0,res:'std',pop:200,seasons:0,vmode:'conquest'},false);document.getElementById('title').style.display='none';B.setRun(true);
     return 'players '+B.P.map(p=>p.i+':'+p.civN+' team '+p.team).join(', ')}"""))
    print(pg.evaluate("""()=>{const B=__boc;const me=B.P[0];me.res.wood=500;const ally=B.P[1];const w0=ally.res.wood;
     const m=B.units.filter(u=>u.o===1&&u.type==='villager')[0];const vis=B.vis?'':'';return 'ally gift test skipped in hooks'}"""))
    # let P0 be played by the AI too so the game develops
    pg.evaluate("()=>{const B=__boc;B.aiInit?B.aiInit(B.P[0],1):0}")
    for m in range(16):
        r=pg.evaluate("()=>{const B=__boc;B.fast(1200);let ff=0;for(const u of B.units){if(u.task&&u.task.k==='atk'){const t=B.units.find(e=>e.id===u.task.id)||B.blds.find(e=>e.id===u.task.id);if(t&&B.P[t.o]&&B.P[u.o].team===B.P[t.o].team)ff++}}return Math.round(B.S.t/60)+'min alive '+B.P.map(p=>p.alive?1:0).join('')+' friendly-fire tasks '+ff+' end '+(document.getElementById('end').hidden?'-':document.getElementById('endTitle').textContent)}")
        print(r)
        if 'end V' in r or 'end D' in r: break
    b.close()
