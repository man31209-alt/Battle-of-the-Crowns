from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    r=pg.evaluate("""()=>{const B=__boc;B.newGame({civ:'english',map:'mainland',size:'m',rivals:1,diff:1,peace:0,wonder:1,res:'std',pop:200},false);B.setRun(true);
     const tc=B.blds.find(b=>b.o===0&&b.type==='tc');B.centerOn(tc.x+2,tc.y+2);
     const scr=(x,y)=>[((x-y)*32-B.cam.x)*B.cam.z,((x+y)*16-B.cam.y)*B.cam.z];const out=[];
     for(const ut of ['villager','spear']){const u=B.units.find(u=>u.o===0&&u.type===ut);B.setSel([u.id]);const s=scr(tc.x+2,tc.y+2);s[1]-=20;B.tap(s[0],s[1],'smart');const sel=B.sel();out.push(ut+' -> '+(sel.length===1?B.blds.find(b=>b.id===sel[0])?.type||'unit':sel.join(','))+' task '+(u.task&&u.task.k))}
     return out.join(' | ')}""")
    print(r)
    b.close()
