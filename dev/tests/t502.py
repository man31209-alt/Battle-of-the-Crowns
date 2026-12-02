from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2,has_touch=True,is_mobile=True)
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.tap('#setupBtn');pg.wait_for_timeout(200);pg.tap('#newBtn');pg.wait_for_timeout(2500)
    pg.evaluate("document.querySelector('#toasts').innerHTML=''");pg.screenshot(path='shots/start_def.png')
    print(pg.evaluate("[...document.elementsFromPoint(560,150)].map(e=>e.tagName+'#'+e.id+'.'+e.className).slice(0,5)"))
    print(pg.evaluate("__boc.cam.z"))
    b.close()
