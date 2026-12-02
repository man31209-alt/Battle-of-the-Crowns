from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    pg.evaluate("()=>{__boc.newGame({civ:'english',map:'fortress',size:'m',rivals:3,diff:1,peace:0,wonder:1,res:'std',pop:200,seed:5},true);__boc.setRun(true)}")
    pg.evaluate("()=>__boc.fast(1200*8)")
    for k in range(3):
      print(pg.evaluate("()=>JSON.stringify(__boc.units.find(u=>u.task&&u.task.rt==='wood').task)"));print(pg.evaluate("""()=>{const B=__boc;return B.P.map(p=>{const w=B.units.filter(u=>u.o===p.i&&u.type==='villager'&&u.task&&u.task.rt==='wood');
       const drops=B.blds.filter(b=>b.o===p.i&&b.built>=1&&(b.type==='tc'||b.type==='storehouse'));
       const st=w.map(u=>{const t=u.task.x!=null?u.task:{x:u.x,y:u.y};const dd=t?Math.min(...drops.map(d=>Math.hypot(d.x+d.w/2-t.x,d.y+d.h/2-t.y))):-1;return [Math.round(dd),u.carry|0,u.task.ph||'-',u.path?u.path.length:0,Math.round(u.x)+','+Math.round(u.y)]});
       const avg=st.reduce((a,s)=>a+s[0],0)/Math.max(1,st.length);return p.civ+' n'+w.length+' avgDist '+avg.toFixed(1)+' '+JSON.stringify(st.slice(0,8))}).join('\\n')}"""))
      pg.evaluate("()=>__boc.fast(200)")
    b.close()
