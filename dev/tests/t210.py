import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    for tries in range(8):
      await pg.evaluate("__boc.newGame({civ:'english',map:'rivers',size:'s',rivals:1,diff:0,peace:60,vmode:'conquest',res:'high',pop:200,seasons:1})")
      r=await pg.evaluate("""(()=>{const B=__boc,t=B.ter(),W=B.W;for(let y=10;y<W-10;y++)for(let x=10;x<W-10;x++){const i=y*W+x;if(t[i]===1&&t[i-2]!==1&&t[i-2]!==2&&t[i+2]!==1&&t[i+2]!==2&&t[i-1]!==4){return [x,y]}}return null})()""")
      if r: break
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false;__boc.explored().fill(1)")
    sl=await pg.evaluate("(()=>{for(const k of [180,240,300,360,420,480,600,720])window['_']=k;return 0})()")
    # find a deep river tile with land both sides
    r=await pg.evaluate("""(()=>{const B=__boc,t=B.ter(),W=B.W;for(let y=10;y<W-10;y++)for(let x=10;x<W-10;x++){const i=y*W+x;if(t[i]===1&&t[i-2]!==1&&t[i-2]!==2&&t[i+2]!==1&&t[i+2]!==2&&t[i-1]!==4){return [x,y]}}return null})()""")
    print('river',r)
    await pg.evaluate(f"(()=>{{const B=__boc;const u=B.mkUnit('militia',0,{r[0]}-2.5,{r[1]}+.5);window._u=u;B.cam.z=1.2;B.centerOn({r[0]},{r[1]})}})()")
    await pg.evaluate("__boc.S.t=3*SEAS_LEN_GUESS".replace("SEAS_LEN_GUESS","__SL__"))  if False else None
    sl=await pg.evaluate("(()=>{let t=0;const B=__boc;return 0})()")
    for k in range(40):
      await pg.evaluate("__boc.S.t+=30;__boc.fast(20)")
      if await pg.evaluate("!!__boc.S.frozen"):break
    print('frozen',await pg.evaluate("[__boc.S.frozen,__boc.S.t|0]"))
    await pg.evaluate(f"__boc.moveTo([_u],{r[0]}+2.5,{r[1]}+.5)");await pg.evaluate("__boc.fast(200)")
    print('crossed',await pg.evaluate(f"[_u.x.toFixed(1),_u.y.toFixed(1),JSON.stringify(_u.task),__boc.ter()[{r[1]}*__boc.W+{r[0]}-3],__boc.ter()[{r[1]}*__boc.W+{r[0]}-2],__boc.ter()[{r[1]}*__boc.W+{r[0]}-1],__boc.ter()[{r[1]}*__boc.W+{r[0]}],__boc.ter()[{r[1]}*__boc.W+{r[0]}+1],__boc.ter()[{r[1]}*__boc.W+{r[0]}+2]]"))
    await pg.wait_for_timeout(400);await pg.screenshot(path='shots/ice.png')
    # banner + catapult impact
    await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const us=[];for(let k=0;k<12;k++)us.push(B.mkUnit(k<9?'militia':'archer',0,tc.x+5+(k%4),tc.y+6+(k/4|0)));B.setSel(us.map(u=>u.id));window._g=us;B.centerOn(tc.x+8,tc.y+10)})()""")
    await pg.evaluate("(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');B.S.form='line';B.groupTask(_g,{x:tc.x+14,y:tc.y+16},'move')})()")
    print('flags',await pg.evaluate("[_g.filter(u=>u.flagB).length,_g.filter(u=>u.drumB).length,JSON.stringify(_g[0].task)]"))
    await pg.evaluate("__boc.fast(30)");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/banner.png')
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
