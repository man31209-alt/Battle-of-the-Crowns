from playwright.sync_api import sync_playwright
import sys,time
maps=sys.argv[1].split(',');size=sys.argv[2];riv=int(sys.argv[3]);mins=int(sys.argv[4])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:print('PAGEERR',e.stack[:600] if hasattr(e,'stack') else e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    for m in maps:
        t0=time.time()
        pg.evaluate(f"()=>{{__boc.newGame({{civ:'english',map:'{m}',size:'{size}',rivals:{riv},diff:1,peace:0,wonder:1,res:'std',pop:200}},true);__boc.setRun(true)}}")
        print('MAP',m,'gen',round(time.time()-t0,2),'s')
        for k in range(mins):
            t1=time.time()
            r=pg.evaluate("""()=>{__boc.fast(1200);const B=__boc;return B.P.map(p=>{const my=B.units.filter(u=>u.o===p.i);const v=my.filter(u=>u.type==='villager').length;const arm=my.length-v;const bl=B.blds.filter(b=>b.o===p.i).length;
             return `${p.civ.slice(0,4)} ph${p.phase} v${v} a${arm} b${bl} ${p.alive?'':'DEAD'} ${Object.values(p.res).map(Math.floor).join('/')} cap${p.st.captured||0}`}).join(' | ')+' running='+(B.S&&true)}""")
            if k%4==3 or k==mins-1: print(k+1,'min',round(time.time()-t1,2),'s |',r)
    b.close()
