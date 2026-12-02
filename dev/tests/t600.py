import sys
from playwright.sync_api import sync_playwright
tag=sys.argv[1] if len(sys.argv)>1 else 'before'
port=sys.argv[2] if len(sys.argv)>2 else '8765'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(f'http://localhost:{port}/');pg.wait_for_timeout(1200)
    pg.evaluate("()=>{Math.random=(()=>{let s=11;return()=>(s=(s*16807)%2147483647)/2147483647})();__boc.newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0,seed:3},false);document.getElementById('title').hidden=true;document.getElementById('hud').hidden=false;__boc.setRun(true)}")
    pg.evaluate("""()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');B.P[0].phase=2;
      const tryB=(t,x,y)=>{for(let k=0;k<20;k++){try{const b=B.mkBld(t,0,x,y+k,true);if(b)return b}catch(e){}}};
      tryB('house',tc.x-4,tc.y-5);tryB('house',tc.x+5,tc.y-6);tryB('barracks',tc.x+6,tc.y);tryB('market',tc.x-7,tc.y+2);tryB('temple',tc.x+1,tc.y+6);
      for(let k=0;k<6;k++)B.mkUnit(['knight','archer','spear','militia','monk','scout'][k],0,tc.x+5+k*.7,tc.y+5);B.fast(200);window._tc=tc}""")
    pg.evaluate("document.querySelector('#toasts').innerHTML='';document.querySelectorAll('.screen').forEach(e=>e.hidden=true)")
    for z,name,dx,dy in [(1.0,'town',2,2),(2.2,'close',6,5.5),(0.7,'wide',2,2)]:
        pg.evaluate(f"(()=>{{const B=__boc;B.cam.z={z};B.centerOn(_tc.x+{dx},_tc.y+{dy})}})()");pg.wait_for_timeout(500)
        pg.screenshot(path=f'shots/gx_{tag}_{name}.png')
    # forest + water
    pos=pg.evaluate("(()=>{const B=__boc,W=B.W,t=B.ter();const T=B.resT();for(let i=0;i<W*W;i++){if(t[i]===4){const x=i%W,y=i/W|0;let tr=0;for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const j=(y+dy)*W+x+dx;if(T[j]===1)tr++}if(tr>8)return [x,y]}}return [W/2,W/2]})()")
    pg.evaluate(f"(()=>{{const B=__boc;B.cam.z=1.3;B.centerOn({pos[0]},{pos[1]});const e=B.explored();e.fill(1)}})()");pg.wait_for_timeout(500)
    pg.screenshot(path=f'shots/gx_{tag}_nature.png')
    print(tag,'ERR',errs[:3]);b.close()
