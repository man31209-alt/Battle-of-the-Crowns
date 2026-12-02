from playwright.sync_api import sync_playwright
import base64
maps='mountainpass,canyon,alpine,steppe'.split(',')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390})
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1500)
    html='<body style="background:#222;color:#fff;font:14px sans-serif;display:flex;flex-wrap:wrap">'
    for m in maps:
        pg.evaluate(f"()=>{{__boc.newGame({{civ:'english',map:'{m}',size:'m',rivals:3,diff:1,peace:0,wonder:1,res:'std',pop:200}},false);__boc.setRun(true)}}")
        url=pg.evaluate("""()=>{const B=__boc,W=B.W,t=B.ter(),r=B.resT();const c=document.createElement('canvas');c.width=W;c.height=W;const g=c.getContext('2d');const id=g.createImageData(W,W);
          for(let i=0;i<W*W;i++){let col=t[i]===1?[44,92,150]:t[i]===2?[110,150,150]:t[i]===4?[120,110,100]:t[i]===3?[200,180,120]:[96,132,58];const q=r[i];if(q===1)col=[30,70,28];if(q===2)col=[240,200,40];if(q===3)col=[190,190,190];if(q===4)col=[200,60,90];if(q===5)col=[120,170,220];id.data.set([...col,255],i*4)}
          g.putImageData(id,0,0);for(const b of B.blds){g.fillStyle=['#36f','#f33','#ff0','#0f0'][b.o];g.fillRect(b.x,b.y,b.w,b.h)}return c.toDataURL()}""")
        html+=f'<div style="margin:6px"><div>{m}</div><img src="{url}" width=256 style="image-rendering:pixelated"></div>'
        pg.evaluate("""()=>{for(const e of document.querySelectorAll('.card,#title,#loading,#overlay'))e.style.display='none';const B=__boc,W=B.W,t=B.ter();const tc=B.blds.find(b=>b.o===0&&b.type==='tc');let best=null,bd=1e9;for(let i=0;i<W*W;i++)if(t[i]===4){const x=i%W,y=(i/W)|0;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;best=[x,y]}}if(best&&bd<30)B.centerOn((best[0]+tc.x)/2,(best[1]+tc.y)/2);else B.centerOn(tc.x+2,tc.y+9);B.cam.z=.7;B.explored().fill(1)}""");pg.wait_for_timeout(700);pg.screenshot(path=f'/home/claude/shots/{m}.png')
    open('/home/claude/shots/overview.html','w').write(html+'</body>')
    pg2=b.new_page(viewport={'width':1400,'height':620});pg2.goto('file:///home/claude/shots/overview.html');pg2.screenshot(path='/home/claude/shots/overview.png',full_page=True)
    b.close()
