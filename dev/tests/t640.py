from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.evaluate("()=>{__boc.newGame({civ:'french',map:'mainland',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)}")
    pg.wait_for_timeout(500)
    r=pg.evaluate("()=>{__boc.setTruce(0,1,300);__boc.checkEnd();return [__boc.running,document.getElementById('end').hidden]}")
    print('after truce: running,endHidden =',r,'ERR',errs[:2]);b.close()
