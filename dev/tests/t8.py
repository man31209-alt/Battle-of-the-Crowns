from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':900,'height':700},device_scale_factor=1.5)
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(800)
    for st in ['west','east','mid','norse']:
        pg.evaluate(f"""()=>{{const B=__boc;B.newGame('{st}',1,false);B.setRun(true);document.querySelector('#title').hidden=true;document.querySelector('#hud').hidden=false;
        const tc=B.blds.find(b=>b.o===0&&b.type==='tc');const list=[['castle',6,0],['tower',-2,-1],['barracks',0,6],['range',4,6],['stable',-4,4],['smith',7,5],['workshop',-4,0],['mill',5,-3],['lumber',-3,-3],['mine',8,-2],['house',11,1],['gate',0,-3]];
        for(const [t,dx,dy] of list){{for(let k=0;k<6;k++){{const x=tc.x+dx+(k%3),y=tc.y+dy+Math.floor(k/3);if(B.canPlace(t,x,y,1,false)){{B.mkBld(t,0,x,y,true);break}}}}}}
        for(let k=0;k<6;k++){{const x=tc.x-2+k,y=tc.y-3;if(B.canPlace('wall',x,y,1,false))B.mkBld('wall',0,x,y,true)}}
        for(let k=0;k<5;k++){{const x=tc.x+5,y=tc.y+1+k;if(B.canPlace('palisade',x,y,1,false))B.mkBld('palisade',0,x,y,true)}}
        B.fast(5);B.cam.z=0.85;B.centerOn(tc.x+3,tc.y+3);}}""")
        pg.wait_for_timeout(1500);pg.evaluate("document.querySelector('#toasts').innerHTML=''")
        pg.screenshot(path=f'/home/claude/shots/show_{st}.png')
    b.close()
