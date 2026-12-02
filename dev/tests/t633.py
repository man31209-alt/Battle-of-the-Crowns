from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1200,'height':700})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1500)
    pg.evaluate("()=>{__boc.newGame({civ:'japanese',map:'mainland',size:'s',rivals:1,diff:1,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0},false)}")
    pg.wait_for_timeout(1500)
    pg.evaluate("()=>['u_knight_west','u_lightcav_mid','u_h_ottomans','u_knight_west_b','u_scout_east'].forEach(n=>__boc.artSprite([n],0))");pg.wait_for_timeout(2500)
    pg.evaluate("""()=>{const cv=document.createElement('canvas');cv.width=1200;cv.height=700;cv.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#6a8a3a';document.body.appendChild(cv);const g=cv.getContext('2d');
     const rows=[['u_knight_west',1,0],['u_lightcav_mid',1,0],['u_h_ottomans',1,0],['u_knight_west_b',1,1],['u_scout_east',1,0]];
     rows.forEach(([n,q,bk],r)=>{const c=__boc.artSprite([n],0);if(!c)return;const H=120/(c.bf||1),w=c.width*H/c.height;for(let i=0;i<8;i++){g.save();g.translate(80+i*145,130+r*135);__boc.walkDraw(g,c,w,H,-H*.97,!!q,!!bk,i/8*6.2832,true);g.restore()}})}""")
    pg.wait_for_timeout(300);pg.screenshot(path='shots/horse_cycle.png');print('ERR',errs[:3]);b.close()
