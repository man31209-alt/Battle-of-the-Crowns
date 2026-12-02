from playwright.sync_api import sync_playwright
import json
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    pg.screenshot(path='/home/claude/shots/title.png')
    pg.evaluate("document.querySelector('#setupScr').hidden=false");pg.click('#newBtn');pg.wait_for_timeout(1200)
    pg.screenshot(path='/home/claude/shots/start.png')
    # select villagers via api and open panel
    pg.evaluate("__boc.setSel(__boc.units.filter(u=>u.o===0&&u.type==='villager').map(u=>u.id))");pg.wait_for_timeout(500)
    pg.screenshot(path='/home/claude/shots/vils.png')
    # AI vs AI simulation
    r=pg.evaluate("""()=>{__boc.demo(1);const out=[];for(let m=1;m<=30;m++){__boc.fast(1200);const P=__boc.P;out.push([m,P.map(p=>[p.age,__boc.units.filter(u=>u.o===p.i&&u.type==='villager').length,__boc.units.filter(u=>u.o===p.i&&u.type!=='villager').length,__boc.blds.filter(b=>b.o===p.i).length,Object.values(p.res).map(Math.floor).join('/')])]);if(!__boc.S)break}return out}""")
    for row in r: print(row)
    pg.screenshot(path='/home/claude/shots/sim.png')
    b.close()
print('ERRORS',errs[:10])
