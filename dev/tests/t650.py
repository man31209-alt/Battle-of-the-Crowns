from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.evaluate("()=>{__boc.newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:1,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)}")
    pg.evaluate("""()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');window._tc=tc;
      const tryB=(t,x,y,f)=>{for(let k=0;k<20;k++){try{const b=B.mkBld(t,0,x,y+k,true);if(b){b.built=f;b.hp=Math.max(1,b.hp*f);return b}}catch(e){}}};
      tryB('barracks',tc.x+5,tc.y-6,.15);tryB('barracks',tc.x+10,tc.y-3,.5);tryB('barracks',tc.x+5,tc.y+3,.85);}""")
    pg.evaluate("document.querySelector('#toasts').innerHTML='';document.querySelectorAll('.screen').forEach(e=>e.hidden=true)")
    pg.evaluate("(()=>{const B=__boc;B.cam.z=1.25;B.centerOn(_tc.x+8,_tc.y)})()");pg.wait_for_timeout(1800)
    pg.screenshot(path='shots/build_stages.png')
    pg.evaluate("(()=>{const B=__boc;const u=B.units.find(u=>u.o===0&&u.type==='villager');B.S;window.__sel=u})()")
    print('ERR',errs[:3]);b.close()
