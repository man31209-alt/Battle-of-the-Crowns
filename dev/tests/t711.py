from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':700,'height':360},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1500)
    pg.evaluate("()=>__boc.X(`newGame({civ:'english',map:'mainland',size:'s',rivals:1,diff:1,peace:0,vmode:'conquest',res:'high',pop:200,seasons:0},false);beginPlay()`)")
    pg.wait_for_timeout(1500)
    pg.evaluate("""()=>__boc.X(`(()=>{const tc=blds.find(b=>b.o===0&&b.type==='tc');const x=tc.x+8,y=tc.y+8;const A=[],Bs=[];
      for(let k=0;k<4;k++){A.push(mkUnit(['manatarms','knight','archer','champ'][k],0,x,y+k*1.2));Bs.push(mkUnit(['manatarms','spear','militia','longsword'][k],1,x+1.1,y+k*1.2))}
      for(let k=0;k<4;k++){A[k].task={k:'atk',id:Bs[k].id};Bs[k].task={k:'atk',id:A[k].id};A[k].hp*=4;Bs[k].hp*=4}
      cam.z=2.3;centerOn(x+.5,y+2)})()`)""")
    pg.evaluate("document.querySelector('#toasts').innerHTML='';document.querySelectorAll('.screen').forEach(e=>e.hidden=true)")
    pg.wait_for_timeout(1800);fr=[]
    for i in range(6):pg.wait_for_timeout(140);pg.screenshot(path=f'shots/fight_{i}.png');fr.append(Image.open(f'shots/fight_{i}.png').convert('RGB'))
    w,h=fr[0].width//2,fr[0].height//2;o=Image.new('RGB',(w*3,h*2))
    for i,f in enumerate(fr):o.paste(f.resize((w,h)),((i%3)*w,(i//3)*h))
    o.save('shots/fight_sheet.png');print('ERR',errs[:3]);b.close()
