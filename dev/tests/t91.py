from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1200)
    pg.evaluate("""()=>{const B=__boc;B.newGame({civ:'english',map:'steppe',size:'m',rivals:1,diff:1,peace:30,res:'high',pop:200,seasons:0},false);for(const e of document.querySelectorAll('#title,#loading'))e.style.display='none';B.setRun(true);
      const p=B.P[0];p.phase=1;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const X=tc.x+9,Y=tc.y-8;const put=(t,x,y)=>B.mkBld(t,0,x,y,true);
      for(let k=0;k<7;k++)put(k===3?'gate':'wall',X,Y+k);for(let k=0;k<7;k++)put(k===3?'pgate':'palisade',X+3+k,Y+9);
      for(let k=0;k<7;k++)put(k===3?'gate':'wall',X+4+k,Y+4);
      window.__X=X;window.__Y=Y;B.explored().fill(1);B.cam.z=1.25;B.centerOn(X+3,Y+5);for(const u of B.units.filter(u=>u.o===0))u.task=null}""")
    pg.wait_for_timeout(600);pg.evaluate("__boc.fast(60)");pg.wait_for_timeout(500);pg.screenshot(path='/home/claude/shots/gates_closed.png')
    pg.evaluate("""()=>{const B=__boc;const X=__X,Y=__Y;const a=B.mkUnit('spear',0,X+.5,Y+3.5);a.stance='hold';const c=B.mkUnit('spear',0,X+6.5,Y+9.5);c.stance='hold';const d=B.mkUnit('spear',0,X+7.5,Y+4.5);d.stance='hold';B.fast(50)}""")
    pg.wait_for_timeout(500);pg.screenshot(path='/home/claude/shots/gates_open.png')
    print(pg.evaluate("()=>__boc.blds.filter(b=>b.type==='gate'||b.type==='pgate').map(b=>b.type+' '+(b.open||0).toFixed(2)).join(', ')"))
    b.close()
