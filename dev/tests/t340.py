import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'steppe',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    print(await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');let h=null;for(let k=0;k<30&&!h;k++){try{h=B.mkBld('house',0,tc.x-5,tc.y-3+k,true)}catch(e){}}window._h=h;const pop0=B.P[0].popCap;B.P[0].phase=1;B.setSel([h.id]);return [pop0,!!h]})()"""))
    await pg.wait_for_timeout(300);print('btn',await pg.evaluate("[...document.querySelectorAll('[data-a=\"bupg\"]')].map(b=>b.textContent)"))
    await pg.evaluate("__boc.act('bupg')");await pg.evaluate("__boc.fast(600)")
    print('manor',await pg.evaluate("[_h.lvl,__boc.P[0].popCap,document.querySelector('#info h4').textContent]"))
    await pg.evaluate("(()=>{const B=__boc;B.cam.z=1.5;B.centerOn(_h.x+1,_h.y+1)})()");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/manor.png')
    # capture: enemy hero killed by our units
    print(await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');let got=0;for(let k=0;k<6;k++){const h=B.mkUnit('h_french',1,tc.x+8,tc.y+8);h.hp=1;const a=B.mkUnit('knight',0,tc.x+8.5,tc.y+8);a.task={k:'atk',id:h.id}}return 1})()"""))
    await pg.evaluate("__boc.fast(100)")
    print('prisoners',await pg.evaluate("JSON.stringify((__boc.P[0].prisoners||[]).map(p=>p.type))"))
    await pg.evaluate("__boc.P[1].res.gold=2000");await pg.evaluate("document.querySelector('#allyBtn').click()");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/prison.png')
    await pg.click('[data-ransom="0"]');await pg.wait_for_timeout(200)
    print('after ransom',await pg.evaluate("[(__boc.P[0].prisoners||[]).length,__boc.P[0].res.gold]"))
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
