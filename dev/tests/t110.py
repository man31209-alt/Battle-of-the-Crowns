from playwright.sync_api import sync_playwright
import sys
tier=int(sys.argv[1])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1600,'height':2000})
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    url=pg.evaluate("""(tier)=>{const B=__boc;const civs=Object.keys(B.CIVS);const types=['house','tc','temple','castle','wonder'];const cw=300,ch=250;const cv=document.createElement('canvas');cv.width=types.length*cw*.62+160;cv.height=civs.length*ch*.42+20;const g=cv.getContext('2d');g.fillStyle='#6a7a3a';g.fillRect(0,0,cv.width,cv.height);g.font='bold 15px sans-serif';
      civs.forEach((c,i)=>{g.fillStyle='#fff';g.fillText(B.CIVS[c].n,6,i*ch*.42+60);types.forEach((t,j)=>{const sp=B.bSprite(t,B.CIVS[c].style,0,tier,undefined,c);const w=sp.width/sp.sc,h=sp.height/sp.sc;const s=Math.min(180/w,100/h);g.drawImage(sp,150+j*cw*.62,i*ch*.42+(100-h*s),w*s,h*s)})});return cv.toDataURL()}""",tier)
    pg.set_content(f'<img src="{url}">');pg.wait_for_timeout(300);pg.screenshot(path=f'/home/claude/shots/civarch_{tier}.png',full_page=True)
    b.close()
