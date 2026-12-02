import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=1,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'fourcorners',size:'m',rivals:3,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    t=await pg.evaluate("(()=>{const t=__boc.ter();let c=[0,0,0,0,0];for(const v of t)c[v]++;return c})()");print('ter counts',t)
    # minimap-like dump
    img=await pg.evaluate("""(()=>{const B=__boc,t=B.ter(),W=B.W,r=B.resT();const c=document.createElement('canvas');c.width=W;c.height=W;const g=c.getContext('2d');const d=g.createImageData(W,W);
      for(let i=0;i<W*W;i++){const v=t[i];let col=v===1?[30,70,160]:v===2?[90,160,200]:v===3?[200,190,120]:v===4?[90,90,90]:[70,130,50];if(r[i]===1)col=[20,70,20];if(r[i]===2)col=[240,200,40];if(r[i]===3)col=[180,180,190];if(r[i]===4)col=[220,40,60];d.data.set([...col,255],i*4)}
      for(const b of B.blds){for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++)d.data.set([255,255,255,255],(y*W+x)*4)}g.putImageData(d,0,0);return c.toDataURL()})()""")
    import base64;open('shots/fc_map.png','wb').write(base64.b64decode(img.split(',')[1]))
    for k in range(int(sys.argv[1]) if len(sys.argv)>1 else 6):
      await pg.evaluate("__boc.fast(2400)")
      print(await pg.evaluate("""(()=>{const B=__boc;return [Math.floor(B.S.t/60)+'m',B.P.map(p=>p.civ.slice(0,4)+' ph'+p.phase+' cog'+B.units.filter(u=>u.o===p.i&&u.type==='cog').length+' army'+B.units.filter(u=>u.o===p.i&&!u.nav&&u.type!=='villager').length+' ovs'+(p.ai?p.ai.overseas:'-')+' away'+B.units.filter(u=>u.o===p.i&&!u.nav&&B.blds.some(t=>t.o===p.i&&t.type==='tc')&&Math.hypot(u.x-B.blds.find(t=>t.o===p.i&&t.type==='tc').x,u.y-B.blds.find(t=>t.o===p.i&&t.type==='tc').y)>40).length+' alive'+p.alive).join(' | ')]})()"""))
    print('ERR',errs[:5])
    await b.close()
asyncio.run(main())
