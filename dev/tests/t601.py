from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    for mp,bio in [('lakes','temp'),('islands','temp')]:
      pg.evaluate(f"()=>{{__boc.newGame({{civ:'english',map:'{mp}',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0}},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)}}")
      pos=pg.evaluate("(()=>{const B=__boc,W=B.W,t=B.ter();for(let i=W*20;i<W*W;i++){if(t[i]===1&&t[i-1]!==1&&t[i+1]===1){return [i%W,i/W|0]}}return [W/2,W/2]})()")
      pg.evaluate(f"(()=>{{const B=__boc;B.explored().fill(1);B.cam.z=1.4;B.centerOn({pos[0]},{pos[1]})}})()");pg.evaluate("document.querySelectorAll('.screen').forEach(e=>e.hidden=true);document.querySelector('#toasts').innerHTML=''");pg.wait_for_timeout(600)
      pg.screenshot(path=f'shots/gx_water_{mp}.png')
    print('ERR',errs[:3]);b.close()
