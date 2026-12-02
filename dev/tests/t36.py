from playwright.sync_api import sync_playwright
import sys
styles=['english','japanese','saracens','vikings']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1200,'height':560})
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    for civ in styles:
      for tier in range(4):
        pg.evaluate(f"""()=>{{const B=__boc;B.newGame({{civ:'{civ}',map:'steppe',size:'s',rivals:1,diff:1,peace:0,wonder:1,res:'std',pop:200}},false);document.getElementById('title').style.display='none';
         B.P[0].phase={tier};const tc=B.blds.find(b=>b.o===0&&b.type==='tc');B.explored().fill(1);
         const list=[['house',-5,-2],['barracks',6,-3],['farmstead',-6,4],['storehouse',6,3],['market',-2,7],['tower',2,-6],['castle',8,8],['temple',-9,-7]];
         for(const [t,dx,dy] of list){{const x=tc.x+dx,y=tc.y+dy;for(let yy=y-1;yy<y+5;yy++)for(let xx=x-1;xx<x+5;xx++){{}}try{{B.mkBld(t,0,x,y,true)}}catch(e){{}}}}
         B.centerOn(tc.x+2,tc.y+2);B.cam.z=.75;B.setRun(false)}}""")
        pg.wait_for_timeout(600);pg.screenshot(path=f'/home/claude/shots/tier_{civ}_{tier}.png')
    b.close()
