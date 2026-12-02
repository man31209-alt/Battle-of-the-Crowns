from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1000)
    r=pg.evaluate("__sfxTest()")
    for k,v in r.items(): print(f"{k:8s} peak/rms/len {v}")
    # live game: sounds with routing, footsteps
    pg.mouse.click(5,5)
    pg.evaluate("__boc.newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)")
    pg.evaluate("(()=>{const B=__boc;const v=B.units.filter(u=>u.o===0);const tc=B.blds.find(b=>b.o===0&&b.type==='tc');B.centerOn(tc.x+2,tc.y+2);B.moveTo(v,tc.x+12,tc.y+12)})()")
    pg.wait_for_timeout(4000)
    print('ERR',errs[:3]);b.close()
