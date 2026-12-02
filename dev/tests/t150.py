import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'mediterranean',size:'m',rivals:3,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    await pg.evaluate("__boc.fast(200)")
    # make P1 weak and P2 strong, force envoy
    await pg.evaluate("""(()=>{const B=__boc;const t2=B.blds.find(b=>b.o===2&&b.type==='tc');for(let k=0;k<20;k++)B.mkUnit('militia',2,t2.x+5,t2.y+5+k*.2);B.P[1].ai.dipT=0;const R=Math.random;Math.random=()=>0.1;setTimeout(()=>Math.random=R,1);B.P[2].ai.dipT=1e9;B.P[3].ai.dipT=1e9;})()""")
    await pg.evaluate("__boc.fast(400)")
    print('dip open',await pg.evaluate("!document.querySelector('#dipScr').hidden"), repr(await pg.inner_text('#dipTxt')))
    await pg.screenshot(path='shots/envoy.png')
    await pg.click('#dipYes');await pg.wait_for_timeout(200)
    print('teams',await pg.evaluate("__boc.P.map(p=>p.team)"))
    # merchant: two docks
    r=await pg.evaluate("""(()=>{const B=__boc;const ter=B.ter();B.explored().fill(1);const W=B.W;let spots=[];
      for(let y=4;y<W-4;y+=1)for(let x=4;x<W-4;x+=1){if(B.canPlace&&B.canPlace('dock',x,y,0))spots.push([x,y])}
      if(spots.length<2)return 'nospots '+spots.length;spots.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);const a=spots[0],c=spots[spots.length-1];
      const d1=B.mkBld('dock',0,a[0],a[1],true),d2=B.mkBld('dock',0,c[0],c[1],true);
      let wx=null;for(let r=1;r<5&&!wx;r++)for(let y=d1.y-r;y<=d1.y+2+r;y++)for(let x=d1.x-r;x<=d1.x+2+r;x++)if(!wx&&ter[y*W+x]===1&&!(x>=d1.x&&x<d1.x+2&&y>=d1.y&&y<d1.y+2))wx=[x+.5,y+.5];
      const m=B.mkUnit('merchant',0,wx[0],wx[1]);window._m=m;return [a,c,B.P[0].res.gold]})()""")
    print('docks',r)
    for k in range(6):
      await pg.evaluate("__boc.fast(300)");print(await pg.evaluate("[_m.x.toFixed(1),_m.y.toFixed(1),_m.path&&_m.path.length,_m.task&&_m.task.leg,_m.rp]"))
    print('merchant',await pg.evaluate("[_m.dead,_m.task&&_m.task.k,__boc.P[0].res.gold,__boc.P[0].st.gath]"))
    await pg.click('#allyBtn');await pg.wait_for_timeout(300);await pg.screenshot(path='shots/diplo.png')
    await pg.click('[data-truce="3"]');await pg.wait_for_timeout(200)
    print('toasts',await pg.inner_text('#toasts'))
    print('ERR',errs[:5])
    await b.close()
asyncio.run(main())
