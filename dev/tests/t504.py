from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=1,has_touch=True,is_mobile=True)
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.tap('#setupBtn');pg.wait_for_timeout(200);pg.tap('#newBtn');pg.wait_for_timeout(2500)
    def blue():
        pg.wait_for_timeout(300);return pg.evaluate("(()=>{const c=document.querySelector('#game');const g=c.getContext('2d');const d=g.getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]<70&&d[i+1]>90&&d[i+1]<140&&d[i+2]>200)n++;return n})()")
    print('base',blue())
    for f in ['ARMSFX','upgFx','revoltFx','drawBanner','RELICS','AFTER','WXSCREEN','FOLK','WINDOWS','ICE','drawRubble','blessFx','supplyFx','abilFx','DEBRIS','CROWS','WXFX']:
        ok=pg.evaluate(f"(()=>{{try{{if(typeof {f}!=='function')return 'nf';window._o={f};{f}=function(){{}};return 1}}catch(e){{return 'err '+e}}}})()")
        n=blue();print(f,ok,n)
        pg.evaluate(f"(()=>{{try{{if(window._o){f}=window._o;window._o=null}}catch(e){{}}}})()")
    b.close()
