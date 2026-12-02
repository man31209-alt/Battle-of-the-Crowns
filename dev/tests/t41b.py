from playwright.sync_api import sync_playwright
import sys
port=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    pg.goto(f'http://localhost:{port}/index.html');pg.wait_for_timeout(1500)
    pg.evaluate("""()=>{const B=__boc;B.newGame({civ:'english',map:'mainland',size:'l',rivals:3,diff:2,peace:0,wonder:1,res:'std',pop:300},false);document.getElementById('title').style.display='none';B.setRun(true);B.fast(9000);}""")
    print(pg.evaluate("[...document.querySelectorAll('.screen')].filter(e=>!e.hidden).map(e=>e.id).join(',')+' | '+(document.querySelector('#dipTxt')||{}).textContent"))
    b.close()
