# Play every mode on autopilot and check the rules of the world as it runs.
from playwright.sync_api import sync_playwright
import json,sys,time
INV=r"""()=>{const B=__boc;return B.X(`(()=>{const bad=[];const add=(k,m)=>{if(bad.length<12)bad.push(k+': '+m)};
 if(!S)return['no S'];
 for(const p of P){for(const r in p.res){const v=p.res[r];if(!isFinite(v))add('res',p.i+' '+r+'='+v);else if(v<-1)add('res-neg',p.i+' '+r+'='+v.toFixed(1))}}
 const ids=new Set();for(const u of units){if(ids.has(u.id))add('dup',u.id);ids.add(u.id);if(!isFinite(u.x)||!isFinite(u.y)||!isFinite(u.hp))add('nan',u.type+' '+u.x+','+u.y+' hp'+u.hp);
  else if(!u.gar&&(u.x<0||u.y<0||u.x>W||u.y>H))add('oob',u.type+' '+u.x.toFixed(1)+','+u.y.toFixed(1));
  else if(!u.gar&&!u.nav&&!u.cargoIn&&U[u.type].tag!=='shp'){const t=ter[(u.y|0)*W+(u.x|0)];if(t===1&&!(S.frozen&&typeof iced==='function'&&iced((u.y|0)*W+(u.x|0)))&&!u.dockW&&!(S.t-(u._wt||0)<3)){u._ws=(u._ws||0)+1;if(u._ws>3)add('in-water',u.type+' o'+u.o+' '+u.x.toFixed(1)+','+u.y.toFixed(1))}else u._ws=0}
  if(u.hp>uMaxHp(u)+.5)add('overheal',u.type+' '+u.hp+'/'+uMaxHp(u));if(u.dead)add('dead-listed',u.type);if(!ents.has(u.id))add('no-ent',u.type);
  if(u.task&&!u.mv&&!u.work&&!(u.swing>0)&&!u.gar&&!(u.task.k==='atk'&&u.cd>0&&uRng(u)>0)){const k=u.task.k;u._idleT=(u._idleT||0)+1;if(u._idleT>8&&k!=='garrison'&&k!=='hold'&&k!=='guard'&&k!=='patrol'&&k!=='spy'&&k!=='heal')add('stuck',u.type+' o'+u.o+' task '+k+' at '+u.x.toFixed(1)+','+u.y.toFixed(1))}else u._idleT=0}
 for(const b of blds){if(!isFinite(b.hp))add('bnan',b.type);if(b.hp>bMaxHp(b)+1)add('b-overhp',b.type+' '+b.hp+'/'+bMaxHp(b));if(b.built>1.001)add('built>1',b.type);if(!ents.has(b.id))add('b-no-ent',b.type);if(b.hp<=0&&!b.dead)add('b-zero-hp',b.type)}
 for(const p of P){const n=units.filter(u=>u.o===p.i&&!u.dead).length;if(p.alive!==false&&p.popCap&&n>p.popCap+60)add('pop',p.i+' '+n+'/'+p.popCap)}
 for(const a of animals){if(!isFinite(a.x)||!isFinite(a.y))add('anan',a.type)}
 return bad})()`)}"""
STAT=r"""()=>__boc.X(`JSON.stringify({t:Math.round(S.t),run:running,end:!document.getElementById('end').hidden,endT:document.getElementById('endTitle').textContent,P:P.map(p=>({i:p.i,alive:p.alive!==false,ph:p.phase,u:units.filter(u=>u.o===p.i).length,b:blds.filter(b=>b.o===p.i).length,g:Math.round(p.res.gold)}))})`)"""
def autop(pg):
    pg.evaluate("()=>__boc.X(`if(P[0]&&!P[0].ai){aiInit(P[0],2);P[0]._auto=1}`)")
SC={
 'conquest':"newGame({civ:'english',map:'mainland',size:'s',rivals:2,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1},false);beginPlay()",
 'wonder':"newGame({civ:'chinese',map:'rivers',size:'s',rivals:1,diff:2,peace:0,vmode:'wonder',res:'high',pop:200,seasons:0},false);beginPlay()",
 'hill':"newGame({civ:'mongols',map:'steppe',size:'s',rivals:2,diff:2,peace:0,vmode:'hill',res:'std',pop:200,seasons:0},false);beginPlay()",
 'regicide':"newGame({civ:'malians',map:'desert',size:'s',rivals:1,diff:2,peace:0,vmode:'regicide',res:'std',pop:200,seasons:0},false);beginPlay()",
 'castle':"newGame({civ:'ottomans',map:'highlands',size:'s',rivals:1,diff:2,peace:0,vmode:'castle',res:'std',pop:200,seasons:0},false);beginPlay()",
 'naval':"newGame({civ:'vikings',map:'nordic',size:'m',rivals:2,diff:2,peace:0,vmode:'conquest',res:'std',pop:200,seasons:1},false);beginPlay()",
 'islands':"newGame({civ:'koreans',map:'lakes',size:'s',rivals:1,diff:3,peace:0,vmode:'conquest',res:'low',pop:200,seasons:1},false);beginPlay()",
 'allies':"newGame({civ:'persians',map:'goldrush',size:'m',rivals:2,allies:1,diff:2,peace:5,vmode:'conquest',res:'std',pop:200,seasons:0},false);beginPlay()",
 'spectate':"startSpectate()",
 'sandbox':"startSandbox()",
 'tutorial':"startTutorial()",
 'daily':"startDaily()",
 'camp1':"startChapter(CAMP[0])",'camp2':"startChapter(CAMP[1])",'camp3':"startChapter(CAMP[2])",'camp4':"startChapter(CAMP[3]);document.getElementById('storyGo').click()",'camp5':"startChapter(CAMP[4])",
 'm_hold':"MISS.find(m=>m.id==='hold').start()",'m_rebuild':"MISS.find(m=>m.id==='rebuild').start()",'m_canyon':"MISS.find(m=>m.id==='canyon').start()",
 'conquestcamp':"cqNew();cqBattle(Object.keys(CQ.t||{}).find(k=>CQ.t[k].o!==0)||0,'attack')",
}
only=sys.argv[1:] or list(SC)
res={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for name in only:
        pg=b.new_page(viewport={'width':844,'height':390})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
        try:
            pg.evaluate("()=>__boc.X(`"+SC[name].replace('`','\\`')+"`)");pg.wait_for_timeout(1500)
        except Exception as e:
            print(name,'START-FAIL',str(e)[:300]);pg.close();continue
        if name not in ('spectate','tutorial'):autop(pg)
        probs=[];t0=time.time()
        for k in range(int(__import__('os').environ.get('CH','36'))):
            try:pg.evaluate("()=>{__boc.X(`for(const id of ['dipScr','mercScr','storyScr','tourScr','inScr']){const e=document.getElementById(id);if(e&&!e.hidden){const y=e.querySelector('#dipYes,.big');if(y)y.click();e.hidden=true}}paused=false`);__boc.fast(500)}")
            except Exception as e:probs.append('tick-exc '+str(e)[:200]);break
            if name not in ('spectate','tutorial'):autop(pg)
            inv=pg.evaluate(INV)
            for x in inv:
                if x not in probs:probs.append(x)
            st=json.loads(pg.evaluate(STAT))
            if not st['run']:break
        st=json.loads(pg.evaluate(STAT))
        print(f"== {name}: t={st['t']}s run={st['run']} end={st['end']} '{st['endT']}' wall={time.time()-t0:.0f}s players={[(q['i'],q['alive'],q['ph'],q['u'],q['b']) for q in st['P']]}")
        for x in probs[:14]:print('   ',x)
        for e in errs[:5]:print('   ERR',e)
        sys.stdout.flush();pg.close()
    b.close()
