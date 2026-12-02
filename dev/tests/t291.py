import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'fortress',size:'m',rivals:2,diff:3,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},true);__boc.setRun(true);for(const p of __boc.P){p.phase=2;for(const k in p.res)p.res[k]=5000}")
    for k in range(6):
      await pg.evaluate("__boc.fast(1600)")
      print(await pg.evaluate("[__boc.P.map(p=>p.ai?[p.phase,p.ai.seen&&p.ai.seen.walls,p.ai.saving,__boc.blds.some(b=>b.o===p.i&&b.type==='workshop'),__boc.blds.some(b=>b.o===p.i&&b.type==='barracks')].join('/'):'-').join(' '),Math.floor(__boc.S.t/60),__boc.units.filter(u=>u.type==='stower').map(u=>u.o+':'+(u.dockW?'docked':(u.task&&u.task.k))).join(','),__boc.P.map(p=>p.techs&&(p.techs.has?p.techs.has('ladders'):p.techs.includes('ladders'))).join(','),__boc.P.map(p=>p.alive).join(',')]"))
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
