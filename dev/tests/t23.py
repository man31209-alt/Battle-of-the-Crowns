from playwright.sync_api import sync_playwright
import time
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    pg.evaluate("()=>{__boc.newGame({civ:'english',map:'highlands',size:'l',rivals:3,diff:1,peace:0,wonder:1,res:'std',pop:200},true);__boc.setRun(true);__boc.fast(1200*16)}")
    r=pg.evaluate("""()=>{const B=__boc;let tot=0,mx=0;const t0=performance.now();for(let i=0;i<200;i++){B.tick();tot+=B.pathBudget;mx=Math.max(mx,B.pathBudget)}const ms=(performance.now()-t0)/200;
     const c={};for(const u of B.units){const k=u.task?u.task.k+(u.task.wave?'W':''):'idle';c[k]=(c[k]||0)+1}return {ms,avg:tot/200,mx,units:B.units.length,c}}""")
    print(r)
    b.close()
