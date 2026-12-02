from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:print('PAGEERR',e.stack[:900] if hasattr(e,'stack') else e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    b.close()
