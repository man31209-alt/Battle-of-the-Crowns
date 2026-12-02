from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    pg.evaluate("()=>{Math.random=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();__boc.newGame({civ:'english',map:'fortress',size:'m',rivals:3,diff:1,peace:0,wonder:1,res:'std',pop:200,seed:5},true);__boc.setRun(true)}")
    for k in range(4):
        r=pg.evaluate("""()=>{__boc.fast(1200*4);const B=__boc;return B.P.map(p=>{const my=B.units.filter(u=>u.o===p.i&&u.type==='villager');const tasks={};for(const u of my){const k=u.task?(u.task.k+(u.task.rt?':'+u.task.rt:'')):'idle';tasks[k]=(tasks[k]||0)+1}
          const bt={};for(const b of B.blds.filter(b=>b.o===p.i&&!['wall','palisade','gate','pgate'].includes(b.type)))bt[b.type+(b.built<1?'*':'')]=(bt[b.type+(b.built<1?'*':'')]||0)+1;
          return p.civ+' ph'+p.phase+' '+JSON.stringify(p.res,(k,v)=>typeof v==='number'?Math.floor(v):v)+' '+JSON.stringify(tasks)+' '+JSON.stringify(bt)+' q:'+JSON.stringify(B.blds.filter(b=>b.o===p.i&&b.type==='tc').map(b=>b.queue))}).join('\\n')}""")
        print((k+1)*4,'min\n'+r)
    b.close()
