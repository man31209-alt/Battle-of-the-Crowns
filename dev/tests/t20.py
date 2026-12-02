from playwright.sync_api import sync_playwright
import sys
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
    pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)))
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(2500)
    pg.screenshot(path='/home/claude/shots/v2_title.png',full_page=False)
    print('ERRS',errs[:5])
    pg.evaluate("document.querySelector('#setupScr').hidden=false");pg.tap('#newBtn');pg.wait_for_timeout(2500)
    pg.screenshot(path='/home/claude/shots/v2_start.png')
    print('ERRS',errs[:5])
    b.close()
