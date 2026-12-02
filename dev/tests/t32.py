from playwright.sync_api import sync_playwright
import sys
maps=sys.argv[1].split(',')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    for m in maps:
        pg.evaluate(f"()=>{{__boc.newGame({{civ:'english',map:'{m}',size:'m',rivals:1,diff:1,peace:0,wonder:1,res:'std',pop:200}},false);for(const e of document.querySelectorAll('#title,#loading'))e.style.display='none';__boc.setRun(true);__boc.fast(400);const tc=__boc.blds.find(b=>b.o===0&&b.type==='tc');__boc.explored().fill(1);__boc.centerOn(tc.x+4,tc.y+5);__boc.cam.z=1}}")
        pg.wait_for_timeout(1500);pg.screenshot(path=f'/home/claude/shots/d_{m}.png')
    b.close()
