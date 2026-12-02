from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:print('PAGEERR',e.stack[:600] if hasattr(e,'stack') else e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    for d in (0,1,2):
        r=pg.evaluate(f"""()=>{{__boc.newGame({{civ:'french',map:'mainland',size:'s',rivals:2,diff:{d},peace:5,wonder:1,res:'std',pop:200}},false);__boc.setRun(true);const out=[];let firstHit=null;
         for(let m=1;m<=26;m++){{__boc.fast(1200);const me=__boc.units.filter(u=>u.o===0).length,tc=__boc.blds.find(b=>b.o===0&&b.type==='tc');const dmg=__boc.units.filter(u=>u.o===0&&u.dmgT>0).length;
          if(firstHit===null&&(dmg||(tc&&tc.hp<tc.hp+0&&0)))firstHit=m;out.push(m+':'+me+'/'+(tc?Math.round(tc.hp)+'/'+Math.round(tc.cp):'X'));if(!__boc.S||!tc)break}}return 'firstHit '+firstHit+' | '+out.join(' ')}}""")
        print('diff',d,r)
    b.close()
