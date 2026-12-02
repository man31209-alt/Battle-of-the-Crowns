from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390})
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.on('console',lambda m:print('LOG',m.text))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    print(pg.evaluate("""()=>{const B=__boc;B.newGame({civ:'english',map:'mainland',size:'m',rivals:1,diff:1,peace:0,wonder:1,res:'high',pop:200},false);document.getElementById('title').style.display='none';B.setRun(true);B.explored().fill(1);
     const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const vs=B.units.filter(u=>u.o===0&&u.type==='villager');B.setSel(vs.map(v=>v.id));const terr=B.terr();const out=[];
     for(let r=20;r<60;r+=2){for(const [dx,dy] of [[r,0],[0,r],[-r,0],[0,-r]]){B.act('build:house');const pl=B.placing;if(!pl)return 'no placing';pl.tx=tc.x+dx;pl.ty=tc.y+dy;const n=B.blds.length;B.confirmPlace();if(B.blds.length>n){const nb=B.blds[B.blds.length-1];return 'placed at dist '+r+' terr='+terr[nb.y*B.W+nb.x]}}}return 'failed'}"""))
    b.close()
