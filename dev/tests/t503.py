from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2,has_touch=True,is_mobile=True)
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.tap('#setupBtn');pg.wait_for_timeout(200);pg.tap('#newBtn');pg.wait_for_timeout(2500)
    print(pg.evaluate("""(()=>{const c=document.querySelector('#game');const g=c.getContext('2d');const calls=[];const di=g.drawImage.bind(g);g.drawImage=function(img,...a){if(a.length>=4&&(a[2]>30||a[3]>30)&&img.width<400)calls.push([img.width,img.height,a.map(v=>Math.round(v)).join(','),new Error().stack.split('\\n').slice(2,4).join(' ').trim().slice(0,90)]);return di(img,...a)};window._calls=calls;return 1})()"""))
    pg.wait_for_timeout(300);print(pg.evaluate("JSON.stringify(window._calls.slice(0,8))"))
    pg.wait_for_timeout(500)
    print(pg.evaluate("(()=>{return 0})()"))
    b.close()
