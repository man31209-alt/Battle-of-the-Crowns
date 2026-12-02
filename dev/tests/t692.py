from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=1.5)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(2000);pg.click('#encBtn');pg.wait_for_timeout(4000);pg.screenshot(path='shots/enc.png')
    pg.evaluate("()=>{document.querySelectorAll('.screen').forEach(e=>e.hidden=true);__boc.newGame({civ:'malians',map:'mainland',size:'s',rivals:1,diff:1,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)}")
    pg.wait_for_timeout(1500)
    pg.evaluate("()=>{const B=__boc;const u=B.units.find(u=>u.o===0&&u.type==='villager');B.setSel([u.id])}");pg.wait_for_timeout(3000);pg.screenshot(path='shots/panel_vil.png')
    pg.evaluate("()=>{const B=__boc;const t=B.blds.find(b=>b.o===0&&b.type==='tc');B.setSel([t.id])}");pg.wait_for_timeout(1500);pg.screenshot(path='shots/panel_tc.png')
    print('ERR',errs[:3]);b.close()
