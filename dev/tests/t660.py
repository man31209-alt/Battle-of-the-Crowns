from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.evaluate("()=>{__boc.newGame({civ:'english',map:'coast',size:'s',rivals:1,diff:1,peace:1,vmode:'conquest',res:'high',pop:200,seasons:1},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)}")
    pg.wait_for_timeout(1500)
    pg.evaluate("()=>{const B=__boc;const u=B.units.find(u=>u.o===0&&u.type==='villager');B.setSel([u.id]);B.cam.z=1.4;B.centerOn(u.x,u.y)}")
    pg.wait_for_timeout(1800);pg.evaluate("document.querySelector('#toasts').innerHTML=''")
    pg.screenshot(path='shots/ui_frame.png')
    # golden hour and night
    for nm,t in [('golden',100),('night',180)]:
        pg.evaluate(f"()=>{{__boc.S.t={t};__boc.setSel([])}}");pg.wait_for_timeout(900);pg.screenshot(path=f'shots/light_{nm}.png')
    print('ERR',errs[:3]);b.close()
