from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1500)
    pg.evaluate("()=>{__boc.newGame({civ:'koreans',map:'mainland',size:'s',rivals:1,diff:1,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)}")
    pg.wait_for_timeout(5000)
    pg.evaluate("""()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');window._tc=tc;const tryB=(t,x,y)=>{for(let k=0;k<20;k++){try{const b=B.mkBld(t,0,x,y+k,true);if(b)return b}catch(e){}}};window._sm=tryB('smith',tc.x+6,tc.y-6);B.cam.z=1;B.centerOn(tc.x+2,tc.y+6)}""")
    pg.evaluate("document.querySelector('#toasts').innerHTML='';document.querySelectorAll('.screen').forEach(e=>e.hidden=true)")
    pg.wait_for_timeout(2500);pg.screenshot(path='shots/nature.png')
    for t in ['smith','tc']:
        pg.evaluate(f"()=>{{const b=__boc.blds.find(b=>b.o===0&&b.type==='{t}');__boc.showInside(b)}}");pg.wait_for_timeout(2500);pg.screenshot(path=f'shots/inside_{t}.png');pg.evaluate("document.getElementById('inScr').hidden=true")
    print('ERR',errs[:3]);b.close()
