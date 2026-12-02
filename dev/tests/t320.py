import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:1,peace:30,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    types=['house','tc','castle','barracks','smith','market','temple','stable','farmstead','dock','workshop','range','storehouse']
    ids=await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const out={};for(const t of %s){if(t==='tc'){out[t]=tc.id;continue}let b=null;for(let k=0;k<40&&!b;k++){try{b=B.mkBld(t,0,tc.x-20+(k%%8)*5,tc.y-14+(k/8|0)*5,true)}catch(e){}}if(b)out[t]=b.id}return out})()"""%str(types))
    print(ids)
    for t in ['house','tc','castle','smith','market','temple','stable','barracks']:
      if t not in ids: continue
      await pg.evaluate(f"__boc.setSel([{ids[t]}])");await pg.wait_for_timeout(250)
      ok=await pg.evaluate("!!document.querySelector('[data-a=\"inside\"]')")
      await pg.evaluate("__boc.act('inside')");await pg.wait_for_timeout(500)
      await pg.screenshot(path=f'shots/in_{t}.png');await pg.click('#inClose')
      print(t,ok)
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
