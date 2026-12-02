import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420})
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'marsh',size:'m',rivals:1,diff:0,peace:30,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true)")
    print(await pg.evaluate("""(()=>{const B=__boc,t=B.ter(),W=B.W;let sh=-1;for(let i=0;i<W*W;i++)if(t[i]===2){const x=i%W,y=(i/W)|0;if(t[y*W+x-1]===1){sh=i;break}}
     const x=sh%W,y=(sh/W)|0;const s=B.mkUnit('galley',0,x-.5,y+.5);B.moveTo([s],x+.5,y+.5);window._s=s;return [x,y,JSON.stringify(s.task),s.nav]})()"""))
    await pg.evaluate("__boc.fast(60)")
    print(await pg.evaluate("[_s.x,_s.y,JSON.stringify(_s.task)]"))
    await b.close()
asyncio.run(main())
