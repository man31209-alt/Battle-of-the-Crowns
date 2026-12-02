from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=3,has_touch=True,is_mobile=True)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.tap('#setupBtn');pg.wait_for_timeout(200);pg.tap('#newBtn');pg.wait_for_timeout(2500)
    print('start units',pg.evaluate("__boc.units.filter(u=>u.o===0).map(u=>u.type).join(',')"))
    def t(js,l):
        pg.evaluate(js);pg.wait_for_timeout(400);print(l,pg.evaluate("[document.querySelectorAll('#panel [data-a^=\"build\"]').length,document.querySelectorAll('#panel [data-a^=\"stance\"],#panel [data-a^=\"form\"]').length]"))
    t("__boc.setSel(__boc.units.filter(u=>u.o===0).map(u=>u.id))","all starting units")
    t("(()=>{const B=__boc;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const a=[];for(let k=0;k<8;k++)a.push(B.mkUnit('spear',0,tc.x+5,tc.y+5+k*.3).id);a.push(B.units.find(u=>u.o===0&&u.type==='villager').id);B.setSel(a)})()","army + 1 villager")
    pg.evaluate("__boc.setSel(__boc.units.filter(u=>u.o===0&&u.type!=='spear').map(u=>u.id))");pg.wait_for_timeout(300)
    pg.tap('[data-a="build:house"]');pg.wait_for_timeout(300);print('placing ok',pg.evaluate("!!document.querySelector('[data-a=pok]')"))
    print('ERR',errs);b.close()
