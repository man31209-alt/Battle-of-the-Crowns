from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':700,'height':360},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1500)
    pg.evaluate("()=>__boc.X(`newGame({civ:'vikings',map:'mainland',size:'s',rivals:1,diff:1,peace:1,vmode:'conquest',res:'high',pop:200,seasons:0},false);beginPlay()`)")
    pg.wait_for_timeout(1500)
    pg.evaluate("""()=>__boc.X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');window._tc=tc;const vs=units.filter(u=>u.o===0&&u.type==='villager');
      // wood: nearest tree
      let best=-1,bd=1e9;for(let i=0;i<N;i++)if(resT[i]===1){const x=i%W,y=(i/W)|0,d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;best=i}}
      const tx=best%W,ty=(best/W)|0;
      const mk=(k,t)=>{const u=mkUnit('villager',0,tx+.5+k*.9-1,ty+1.6);u.task=t;return u};
      window._vs=[mk(0,{k:'gather',rt:'wood',tx,ty}),mk(1,{k:'gather',rt:'wood',tx,ty}),mk(2,{k:'gather',rt:'wood',tx,ty})];
      const h=mkBld('house',0,tx+3,ty+3,false);for(let k=0;k<2;k++){const u=mkUnit('villager',0,tx+3.2+k*1.6,ty+5.4);u.task={k:'build',id:h.id};_vs.push(u)}
      cam.z=2.4;centerOn(tx+2,ty+3)})()`)""")
    pg.evaluate("document.querySelector('#toasts').innerHTML='';document.querySelectorAll('.screen').forEach(e=>e.hidden=true)")
    pg.wait_for_timeout(2500);fr=[]
    for i in range(10):
        pg.wait_for_timeout(90);pg.screenshot(path=f'shots/work_{i}.png');fr.append(Image.open(f'shots/work_{i}.png').convert('RGB'))
    w,h=fr[0].width//2,fr[0].height//2;o=Image.new('RGB',(w*3,h*2))
    for i,f in enumerate(fr[:6]):o.paste(f.resize((w,h)),((i%3)*w,(i//3)*h))
    o.save('shots/work_sheet.png');print('ERR',errs[:3]);b.close()
