from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1100,'height':760},device_scale_factor=1.3)
    pg.on('pageerror',lambda e:print('PAGEERR',e.stack[:500] if hasattr(e,'stack') else e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    for civ in ['english','saracens','vikings','japanese']:
        pg.evaluate(f"""()=>{{const B=__boc;B.newGame({{civ:'{civ}',map:'mainland',size:'s',rivals:1,diff:1,peace:0,wonder:1,res:'std',pop:200}},false);B.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false;
        const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const list=['wonder','temple','market','castle','corral','sentry','outpost','smith','workshop','stable','range','tower'];
        for(const t of list){{let done=false;for(let r=3;r<16&&!done;r++)for(let k=0;k<40&&!done;k++){{const a=k/40*6.28;const x=Math.round(tc.x+2+Math.cos(a)*r),y=Math.round(tc.y+2+Math.sin(a)*r);if(B.canPlace(t,x,y,0,true)){{B.mkBld(t,0,x,y,true);done=true}}}}}}
        B.cam.z=.62;B.centerOn(tc.x+2,tc.y+3);B.setSel([]);document.querySelector('#fogoff')}}""")
        pg.evaluate("()=>{const B=__boc;B.S.t=1}")
        pg.wait_for_timeout(2000);pg.evaluate("document.querySelector('#toasts').innerHTML=''")
        pg.screenshot(path=f'/home/claude/shots/v2_bld_{civ}.png')
    # units lineup
    pg.evaluate("""()=>{document.body.innerHTML='<canvas id=c width=1400 height=760 style="position:fixed;inset:0;background:#6a8f3e"></canvas>';const g=document.getElementById('c').getContext('2d');
     const rows=['monk','trader','mangonel','longbow','gendarme','landsknecht','jinete','cataphract','mameluke','berserker','woad','samurai','chukonu','mangudai','h_english','h_vikings','h_mongols','fishboat','galley'];
     rows.forEach((t,k)=>{const col=k%7,row=Math.floor(k/7);g.save();g.translate(90+col*190,200+row*230);g.scale(3.4,3.4);__boc.drawUnit(g,t,0,1,0,'idle',{vr:k%3},false);g.restore();g.fillStyle='#fff';g.font='16px sans-serif';g.fillText(t,40+col*190,240+row*230)})}""")
    pg.wait_for_timeout(300);pg.screenshot(path='/home/claude/shots/v2_units.png')
    b.close()
