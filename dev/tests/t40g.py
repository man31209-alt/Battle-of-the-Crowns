from playwright.sync_api import sync_playwright
import sys
thr=int(sys.argv[1]) if len(sys.argv)>1 else 4
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.evaluate("localStorage.setItem('boc-settings',JSON.stringify({gfx:1}))");pg.reload();pg.wait_for_timeout(1500)
    pg.evaluate("""()=>{const B=__boc;B.newGame({civ:'english',map:'mainland',size:'l',rivals:3,diff:2,peace:0,wonder:1,res:'std',pop:300},false);document.getElementById('title').style.display='none';B.setRun(true);B.fast(9000);}""")
    for _ in range(3):
        pg.evaluate("(()=>{for(const id of ['dipNo','mercNo']){const e=document.getElementById(id);if(e&&e.offsetParent)e.click()}document.querySelectorAll('.screen').forEach(e=>{if(e.id!=='title')e.hidden=true})})()")
    cdp=pg.context.new_cdp_session(pg);cdp.send('Emulation.setCPUThrottlingRate',{'rate':thr})
    r=pg.evaluate("""async()=>{const B=__boc;const W=B.W;const tc=B.blds.find(b=>b.o===0&&b.type==='tc')||B.blds.find(b=>b.o===0);
      for(let k=0;k<120;k++){{const u=B.mkUnit('spear',0,tc.x+5+(k%10)*.5,tc.y+5+(k/10|0)*.5);u.hp=100}}
      const mine=B.units.filter(u=>u.o===0&&!u.nav);B.setSel(mine.map(u=>u.id));B.centerOn(tc.x+2,tc.y+2);B.cam.z=.8;
      const meas=async(label)=>{const ts=[];let last=performance.now();for(let k=0;k<90;k++){await new Promise(r=>requestAnimationFrame(r));const n=performance.now();ts.push(n-last);last=n}const s=[...ts].sort((a,b)=>a-b);return label+': median '+s[45].toFixed(0)+' p90 '+s[81].toFixed(0)+' max '+s[89].toFixed(0)};
      const out=[await meas('idle '+B.units.length+' units')];
      const t0=performance.now();B.moveTo(mine,W*.75,W*.75);const t1=performance.now();out.push('order cost '+(t1-t0).toFixed(0)+'ms');
      out.push(await meas('moving '+mine.length));
      B.moveTo(mine,W*.25,W*.7);const tt=[];for(let k=0;k<120;k++){const a=performance.now();B.fast(1);tt.push(performance.now()-a)}tt.sort((a,b)=>a-b);out.push('ticks after 2nd order: median '+tt[60].toFixed(1)+' max '+tt[119].toFixed(1));
      return out.join('\\n')}""")
    print(r)
    b.close()
