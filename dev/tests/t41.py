from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    print(pg.evaluate("""async()=>{const B=__boc;B.newGame({civ:'english',map:'mainland',size:'l',rivals:3,diff:2,peace:0,wonder:1,res:'std',pop:300},false);document.getElementById('title').style.display='none';B.setRun(true);B.fast(9000);
      const tc=B.blds.find(b=>b.o===0&&b.type==='tc');for(let k=0;k<120;k++){const u=B.mkUnit('spear',0,tc.x+5+(k%10)*.5,tc.y+5+(k/10|0)*.5);u.hp=100}
      const mine=B.units.filter(u=>u.o===0&&!u.nav);B.centerOn(tc.x+6,tc.y+8);B.cam.z=.8;B.moveTo(mine,tc.x+30,tc.y+30);
      const cv=document.getElementById('game'),g=cv.getContext('2d');const T=()=>{const a=performance.now();B.render();g.getImageData(0,0,1,1);return performance.now()-a};
      for(let k=0;k<30;k++){B.fast(1);T()}
      let s=0;for(let k=0;k<30;k++){B.fast(1);s+=T()}const full=s/30;
      return 'render+flush avg ms '+full.toFixed(1)+' units '+B.units.length}"""))
    b.close()
