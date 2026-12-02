import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'steppe',size:'s',rivals:1,diff:0,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false;__boc.explored().fill(1)")
    # enemy wall: closed ring around point
    r=await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const cx=tc.x+14,cy=tc.y;const ws=[];
      for(let k=-4;k<=4;k++)for(const [x,y] of [[cx+k,cy-4],[cx+k,cy+4],[cx-4,cy+k],[cx+4,cy+k]]){try{const w=B.mkBld('wall',1,x,y,true);if(w)ws.push(w.id)}catch(e){}}
      const st=B.mkUnit('stower',0,cx-7,cy);const sw=[];for(let k=0;k<4;k++)sw.push(B.mkUnit('militia',0,cx-8,cy+1+k*.4));window._st=st;window._sw=sw;window._c=[cx,cy];
      const w=B.blds.find(b=>b.type==='wall'&&b.x===cx-4&&b.y===cy);window._w=w;st.task={k:'dock',id:w.id};B.cam.z=1.4;B.centerOn(cx-3,cy);return [ws.length,!!w]})()""")
    print('walls',r)
    await pg.evaluate("__boc.fast(400)")
    print('dock',await pg.evaluate("[_st.dockW===_w.id,_st.x.toFixed(1),_st.y.toFixed(1)]"))
    await pg.evaluate("__boc.moveTo(_sw,_c[0],_c[1])");await pg.evaluate("__boc.fast(400)")
    print("inside",await pg.evaluate("_sw.map(u=>[u.x.toFixed(1),u.y.toFixed(1),JSON.stringify(u.task)])"),await pg.evaluate("_c"))
    await pg.evaluate("document.querySelector('#toasts').innerHTML=''");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/stower.png')
    # ladders
    await pg.evaluate("""(()=>{const B=__boc;_st.hp=0;B.fast(5);B.P[0].techs.add?B.P[0].techs.add('ladders'):B.P[0].techs.push('ladders');B.P[0].m.ladders=1;const ls=[];for(let k=0;k<3;k++)ls.push(B.mkUnit('spear',0,_c[0]+8,_c[1]+k*.5));window._ls=ls;B.moveTo(ls,_c[0],_c[1])})()""")
    await pg.evaluate("__boc.fast(20)")
    print('dbg',await pg.evaluate("[JSON.stringify(_ls[0].task),JSON.stringify(_ls[0].path),_ls[0].partial,__boc.P[0].m.ladders]"))
    await pg.evaluate("__boc.fast(480)")
    print('ladder inside',await pg.evaluate("_ls.map(u=>[u.x.toFixed(1),u.y.toFixed(1)])"),await pg.evaluate("_c"))
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
