import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':900,'height':420},device_scale_factor=2,has_touch=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/');await pg.wait_for_timeout(1000)
    await pg.evaluate("__boc.newGame({civ:'english',map:'steppe',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0})")
    await pg.evaluate("__boc.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false")
    await pg.evaluate("""(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const mk=(t,n,o,dx)=>{const a=[];for(let k=0;k<n;k++)a.push(B.mkUnit(t,o,tc.x+dx+(k%3),tc.y+8+(k/3|0)));return a};
     window._k=mk('knight',3,0,6);window._s=mk('manatarms',3,0,6);window._a=mk('archer',3,0,6);window._m=mk('monk',1,0,6);window._h=mk('h_english',1,0,6);window._e=mk('militia',8,1,14);
     B.setSel([..._k,..._s,..._a,..._m,..._h].map(u=>u.id));B.cam.z=1.3;B.centerOn(tc.x+10,tc.y+9)})()""")
    await pg.wait_for_timeout(400)
    print('buttons',await pg.evaluate("[...document.querySelectorAll('#cmds [data-a^=\"abil\"], [data-a^=\"abil\"]')].map(b=>b.dataset.a+'='+b.textContent.trim())"))
    for k in ['charge','wall','volley','heal','inspire']:
      await pg.evaluate(f"__boc.act('abil:{k}')")
    print('active',await pg.evaluate("[_k[0].ab&&_k[0].ab.k,_s[0].ab&&_s[0].ab.k,_a[0].ab&&_a[0].ab.k,_m[0].ab&&_m[0].ab.k,_h[0].ab&&_h[0].ab.k,_s[0].insp>0]"))
    print('stats',await pg.evaluate("(()=>{const B=__boc;return [_k[0].ab.until>0]})()"))
    await pg.evaluate("__boc.act('abil:charge')");print('toast',await pg.inner_text('#toasts'))
    await pg.evaluate("__boc.fast(10)");await pg.evaluate("document.querySelector('#toasts').innerHTML=''");await pg.wait_for_timeout(300);await pg.screenshot(path='shots/abil.png')
    # AI uses abilities in a fight
    await pg.evaluate("(()=>{const B=__boc;const ek=[];for(let k=0;k<6;k++)ek.push(B.mkUnit('knight',1,_e[0].x+3,_e[0].y+k*.4));B.groupTask(_e.concat(ek),{x:_k[0].x,y:_k[0].y},'amove');window._ek=ek})()")
    await pg.evaluate("__boc.fast(200)")
    print('ai used',await pg.evaluate("__boc.units.filter(u=>u.o===1&&u.abCd>0).length"))
    print('ERR',errs[:5]);await b.close()
asyncio.run(main())
