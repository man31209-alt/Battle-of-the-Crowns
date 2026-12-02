from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1400,'height':700},device_scale_factor=1)
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(800)
    pg.evaluate("""()=>{document.body.innerHTML='<canvas id=c width=1400 height=700 style="position:fixed;inset:0;background:#6a8f3e"></canvas>';const g=document.getElementById('c').getContext('2d');
     const rows=[['villager','idle',{vr:0}],['villager','idle',{vr:1}],['militia','idle',{vr:2}],['archer','idle',{vr:1}],['champ','idle',{vr:0}],['knight','idle',{vr:1}]];const _r=[['villager','idle',{vr:0}],['villager','walk',{vr:1}],['villager','work',{vr:2,tool:'axe'}],['villager','work',{vr:3,tool:'pick',carry:1,ct:'gold'}],['villager','work',{vr:4,tool:'hoe',ct:'food'}],['militia','atk',{vr:0,swing:.15}],['spear','idle',{vr:1}],['archer','idle',{vr:2}],['xbow','idle',{vr:0}],['champ','walk',{vr:1}],['scout','walk',{vr:2}],['knight','idle',{vr:0}]];
     rows.forEach(([t,st,u],k)=>{g.save();g.translate(60+k*230,330);g.scale(9,9);__boc.drawUnit(g,t,0,1,st==='walk'?1.2:st==='work'?1.4:0,st,u,false);g.restore();
      g.save();g.translate(-9999,0);__boc.drawUnit(g,t,1,-1,st==='walk'?3.5:0.4,st,u,false);g.restore()})}""")
    pg.wait_for_timeout(300);pg.screenshot(path='/home/claude/shots/closeup.png')
    b.close()
