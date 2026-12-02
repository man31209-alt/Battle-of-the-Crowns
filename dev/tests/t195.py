import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    for m in ['rivers','marsh','islands']:
      await pg.evaluate(f"__boc.newGame({{civ:'english',map:'{m}',size:'m',rivals:1,diff:0,peace:30,vmode:'conquest',res:'high',pop:200,seasons:0}})")
      await pg.evaluate("__boc.setRun(true)")
      r=await pg.evaluate("""(()=>{const B=__boc,t=B.ter(),W=B.W,rr=B.resT();let sh=-1;for(let i=0;i<W*W;i++)if(t[i]===2&&!rr[i]){const x=i%W,y=(i/W)|0;let wn=0;for(const[dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(t[(y+dy)*W+x+dx]===1)wn++;if(wn>=1){sh=i;break}}
        if(sh<0)return 'no shallow';const x=sh%W,y=(sh/W)|0;let w=null;for(let r=1;r<6&&!w;r++)for(const[dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(!w&&t[(y+dy*r)*W+x+dx*r]===1)w=[x+dx*r,y+dy*r];
        const s=B.mkUnit('galley',0,w[0]+.5,w[1]+.5);B.moveTo([s],x+.5,y+.5);window._s=s;window._g=[x,y];return [x,y,w]})()""")
      await pg.evaluate("__boc.fast(80)")
      print(m,r,await pg.evaluate("[_s.x.toFixed(1),_s.y.toFixed(1),Math.hypot(_s.x-_g[0]-.5,_s.y-_g[1]-.5).toFixed(2),JSON.stringify(_s.task),_s.hp]"))
    print('ERR',errs[:3]);await b.close()
asyncio.run(main())
