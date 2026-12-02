import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(800)
    await pg.tap('#setupBtn');await pg.wait_for_timeout(200);await pg.tap('#newBtn');await pg.wait_for_timeout(2500)
    print(await pg.evaluate("(()=>{const B=__boc,r=B.resT();let c=[0,0,0,0,0,0,0,0];for(const v of r)c[v]++;return [c,JSON.stringify(B.P[0].res)]})()"))
    # costs
    print(await pg.evaluate("(()=>{const B=__boc;return 1})()"))
    # villagers gather iron
    r=await pg.evaluate("""(()=>{const B=__boc,r=B.resT(),W=B.W;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');let best=-1,bd=1e9;for(let i=0;i<r.length;i++)if(r[i]===6){const d=Math.hypot(i%W-tc.x,(i/W|0)-tc.y);if(d<bd){bd=d;best=i}}
      let hb=-1,hd=1e9;for(let i=0;i<r.length;i++)if(r[i]===7){const d=Math.hypot(i%W-tc.x,(i/W|0)-tc.y);if(d<hd){hd=d;hb=i}}
      const vs=B.units.filter(u=>u.o===0&&u.type==='villager');vs[0].task={k:'gather',rt:'iron',tx:best%W,ty:best/W|0};vs[1].task={k:'gather',rt:'horse',tx:hb%W,ty:hb/W|0};B.explored().fill(1);B.cam.z=1.4;B.centerOn(best%W,best/W|0);return [bd|0,hd|0]})()""")
    print('dist',r)
    await pg.evaluate("__boc.fast(1500)")
    print('res',await pg.evaluate("[__boc.P[0].res.iron|0,__boc.P[0].res.horse|0]"))
    await pg.wait_for_timeout(300);await pg.screenshot(path='shots/iron.png')
    # tech/unit cost display: select barracks? check costOf via panel of TC
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
