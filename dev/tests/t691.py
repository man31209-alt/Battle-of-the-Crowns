from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390})
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(2000);pg.click('#cqBtn');pg.wait_for_timeout(500)
    print(pg.evaluate("""()=>{const s=document.getElementById('cqScr');const i=document.getElementById('cqInfo');const r=i.getBoundingClientRect();return [s.outerHTML.slice(0,600),i.innerText.slice(0,80),JSON.stringify(r),getComputedStyle(i).display,getComputedStyle(s.firstElementChild).cssText.slice(0,10)]}"""))
    b.close()
