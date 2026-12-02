from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(800)
    r=pg.evaluate("""()=>{__boc.demo(1);const out=[];for(let m=1;m<=12;m++){__boc.fast(1200);const P=__boc.P;
     out.push(m+' '+P.map(p=>{const vs=__boc.units.filter(u=>u.o===p.i&&u.type==='villager');const c={};for(const v of vs){const t=v.task;const k=!t?'idle':t.k==='gather'?t.rt+(t.ph==='ret'?'R':''):t.k+(t.ph==='ret'?'R':'');c[k]=(c[k]||0)+1}
      return `p${p.i} pop ${p.pop}/${p.popCap} sav ${p.ai.saving} ${JSON.stringify(c)} bl ${__boc.blds.filter(b=>b.o===p.i).map(b=>b.type+(b.built<1?'*':'')).join(',')}`}).join(' || '))}return out}""")
    print('\n'.join(r))
    b.close()
