from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':844,'height':390})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.evaluate("()=>__boc.X(`startChapter(CAMP[3])`)");pg.wait_for_timeout(800)
    print(pg.evaluate("()=>[...document.querySelectorAll('.screen')].filter(e=>!e.hidden).map(e=>e.id+': '+e.innerText.slice(0,200).replace(/\\n/g,' | '))"))
    print(pg.evaluate("()=>[...document.querySelectorAll('#storyScr button')].map(b=>b.id+':'+b.textContent+':'+b.hidden)"))
    pg.click('#storyGo');pg.wait_for_timeout(4000);print(pg.evaluate("()=>[__boc.running,__boc.S&&__boc.S.t,[...document.querySelectorAll('.screen')].filter(e=>!e.hidden).map(e=>e.id)]"));pg.screenshot(path='shots/camp4.png');print(errs);b.close()
