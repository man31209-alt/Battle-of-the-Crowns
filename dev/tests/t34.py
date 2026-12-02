from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390})
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    pg.evaluate("""()=>{const B=__boc;B.newGame({civ:'english',map:'mainland',size:'m',rivals:1,diff:1,peace:0,wonder:1,res:'high',pop:200},false);document.getElementById('title').style.display='none';B.setRun(true);B.explored().fill(1);
      const tc=B.blds.find(b=>b.o===0&&b.type==='tc');B.centerOn(tc.x+12,tc.y+2);const vs=B.units.filter(u=>u.o===0&&u.type==='villager').slice(0,3);B.setSel(vs.map(v=>v.id));
      const wt=Object.keys(B.B||{}).length;window.__wt=['wall','palisade'];}""")
    pg.wait_for_timeout(300)
    # open wall placement through act
    print(pg.evaluate("()=>{const t=['palisade','wall'].find(k=>1);__boc.act('build:palisade');return JSON.stringify(__boc.placing)}"))
    pg.mouse.move(300,150);pg.mouse.down();pg.mouse.move(400,200,steps=8);pg.mouse.move(520,230,steps=8)
    pg.wait_for_timeout(200);pg.screenshot(path='shots/wall_drag.png')
    pg.mouse.up();pg.wait_for_timeout(300)
    print(pg.evaluate("()=>{const B=__boc;return 'walls '+B.blds.filter(b=>b.o===0&&(b.type==='palisade'||b.type==='wall')).length+' placing '+JSON.stringify(B.placing)}"))
    # far-away house outside territory
    print(pg.evaluate("""()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');B.act('build:house');const pl=B.placing;for(let r=25;r<45;r++){pl.tx=tc.x+r;pl.ty=tc.y;const n=B.blds.length;B.confirmPlace();if(B.blds.length>n)return 'house placed '+r+' tiles away';if(!B.placing){B.act('build:house')}}return 'failed'}"""))
    pg.wait_for_timeout(1500);pg.screenshot(path='shots/wall_done.png')
    b.close()
