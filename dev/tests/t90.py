from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1200)
    for sk,civ in [('west','english'),('mid','saracens')]:
        print(pg.evaluate("""()=>{const B=__boc;B.newGame({civ:'%s',map:'steppe',size:'m',rivals:1,diff:1,peace:30,res:'high',pop:200,seasons:0},false);for(const e of document.querySelectorAll('#title,#loading'))e.style.display='none';B.setRun(true);
         const p=B.P[0];p.phase=1;p.res.stone=5000;p.res.wood=5000;const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const vs=B.units.filter(u=>u.o===0&&u.type==='villager');B.setSel(vs.map(v=>v.id));
         const X=tc.x+7,Y=tc.y-6;
         // L-shaped stone wall with a T junction and a diagonal run, all instant
         const put=(t,x,y)=>B.mkBld(t,0,x,y,true);for(let k=0;k<8;k++)put('wall',X,Y+k);for(let k=1;k<6;k++)put('wall',X+k,Y+7);for(let k=1;k<4;k++)put('wall',X-k,Y+3);
         for(let k=0;k<6;k++)put('palisade',X-6+k,Y+9);for(let k=1;k<4;k++)put('palisade',X-6,Y+9-k);
         // now place a gate on top of an existing wall piece and a palisade gate on a palisade, through the normal build flow
         B.act('build:gate');const pl=B.placing;pl.tx=X;pl.ty=Y+5;pl.ax=X;pl.ay=Y+5;B.confirmPlace();
         B.act('build:pgate');const pl2=B.placing;pl2.tx=X-3;pl2.ty=Y+9;pl2.ax=X-3;pl2.ay=Y+9;B.confirmPlace();
         const g=B.blds.filter(b=>b.o===0&&(b.type==='gate'||b.type==='pgate'));B.fast(300);for(const b of g)if(b.built<1){b.built=1;b.hp=1e4}
         B.explored().fill(1);B.cam.z=1.15;B.centerOn(X,Y+5);return 'gates placed '+g.map(b=>b.type+'@'+(b.x-X)+','+(b.y-Y)+' built '+b.built.toFixed(2)).join(' ')+' walls '+B.blds.filter(b=>b.o===0&&b.type==='wall').length}"""%civ))
        pg.wait_for_timeout(900);pg.screenshot(path=f'/home/claude/shots/walls_{sk}.png')
    b.close()
