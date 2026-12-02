from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('PAGEERR',e))
    pg.goto('http://localhost:8765/index.html');pg.wait_for_timeout(1200)
    print(pg.evaluate("""()=>{const B=__boc;B.newGame({civ:'vikings',map:'lakes',size:'m',rivals:1,diff:1,peace:0,res:'high',pop:200,seasons:0},false);for(const e of document.querySelectorAll('#title,#loading'))e.style.display='none';B.setRun(true);B.explored().fill(1);
     const W=B.W,t=B.ter();const tc=B.blds.find(b=>b.o===0&&b.type==='tc');
     // find a water tile next to land near the town
     let best=null,bd=1e9;for(let y=2;y<W-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(t[i]!==1)continue;let coast=0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(t[(y+dy)*W+x+dx]!==1)coast=1;if(!coast)continue;const d=Math.hypot(x-tc.x,y-tc.y);if(d<bd){bd=d;best=[x,y]}}
     if(!best)return 'no water';const cog=B.mkUnit('cog',0,best[0]+.5,best[1]+.5);window.__cog=cog;
     const sold=[];for(let k=0;k<6;k++){const u=B.mkUnit(k%2?'spear':'archer',0,tc.x+5+k*.4,tc.y+5);u.hp=60;sold.push(u)}
     B.setSel(sold.map(u=>u.id));B.cam.z=1;B.centerOn(cog.x,cog.y);const sx=((cog.x-cog.y)*32-B.cam.x)*B.cam.z,sy=((cog.x+cog.y)*16-B.cam.y)*B.cam.z-12;B.tap(sx,sy,'smart');
     const tasks=sold.map(u=>u.task&&u.task.k).join(',');B.fast(1200);const aboard=sold.filter(u=>u.gar===cog.id).length;
     // find a far shore point across the lake
     let far=null,fd=0;for(let y=2;y<W-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(t[i]===1||t[i]===4)continue;let coast=0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(t[(y+dy)*W+x+dx]===1)coast=1;if(!coast)continue;const d=Math.hypot(x-cog.x,y-cog.y);if(d>fd&&d<30){fd=d;far=[x,y]}}
     B.setSel([cog.id]);B.centerOn(far[0],far[1]);const s2x=((far[0]+.5-far[1]-.5)*32-B.cam.x)*B.cam.z,s2y=((far[0]+far[1]+1)*16-B.cam.y)*B.cam.z;B.tap(s2x,s2y,'smart');const ct=cog.task&&cog.task.k;
     B.fast(1500);const landed=sold.filter(u=>!u.gar&&Math.hypot(u.x-far[0],u.y-far[1])<6).length;
     return 'board tasks '+tasks+' | aboard '+aboard+'/6 | cog task '+ct+' | landed near target '+landed+'/6 (dist '+fd.toFixed(0)+')'}"""))
    print(pg.evaluate("""()=>{const B=__boc;const c=window.__cog;const f=B.mkUnit('fireship',0,c.x,c.y);const g=B.mkUnit('galley',1,c.x+1.5,c.y);g.hp=220;f.task={k:'atk',id:g.id};B.fast(400);const gh=g.hp;
      const d=B.mkUnit('demoship',0,c.x,c.y);const g2=B.mkUnit('galley',1,c.x+1,c.y+.5);d.task={k:'atk',id:g2.id};B.fast(200);return 'galley hp after 20s of fire ship: '+(B.units.includes(g)?Math.round(gh):'sunk')+' | demo ship alive '+B.units.includes(d)+', target galley '+(B.units.includes(g2)?Math.round(g2.hp)+'hp':'sunk')}"""))
    pg.evaluate("()=>{const B=__boc;const c=window.__cog;B.cam.z=1.4;B.centerOn(c.x,c.y)}");pg.wait_for_timeout(600);pg.screenshot(path='/home/claude/shots/navy.png')
    b.close()
