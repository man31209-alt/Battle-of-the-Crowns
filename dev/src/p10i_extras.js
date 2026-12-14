
/* ---------- civilization voices ---------- */
const VLANG={english:'en-GB',french:'fr-FR',germans:'de-DE',castilians:'es-ES',byzantines:'el-GR',saracens:'ar-SA',vikings:'nb-NO',celts:'en-IE',japanese:'ja-JP',chinese:'zh-CN',mongols:'mn-MN',scots:'en-GB',poles:'pl-PL',rus:'ru-RU',ottomans:'tr-TR',persians:'fa-IR',koreans:'ko-KR',malians:'fr-FR',ethiopians:'am-ET'};
const VTXT={en:{sel:['Yes?','My lord?','Ready.'],selM:['Ready!','At your command.','Sir!'],move:['On my way.','Moving.','Right away.'],atk:['To arms!','Attack!','For the crown!'],work:['I will see to it.','Right away.','Aye.']},
 fr:{sel:['Oui ?','Mon seigneur ?'],selM:['Prêt !','À vos ordres !'],move:['J\'y vais.','En route.'],atk:['Aux armes !','À l\'attaque !'],work:['Tout de suite.','D\'accord.']},
 de:{sel:['Ja?','Mein Herr?'],selM:['Bereit!','Zu Befehl!'],move:['Ich gehe.','Unterwegs.'],atk:['Zu den Waffen!','Angriff!'],work:['Sofort.','Jawohl.']},
 es:{sel:['¿Sí?','¿Mi señor?'],selM:['¡Listo!','¡A sus órdenes!'],move:['En camino.','Voy.'],atk:['¡A las armas!','¡Al ataque!'],work:['Enseguida.','De acuerdo.']},
 el:{sel:['Ναι;','Κύριε;'],selM:['Έτοιμος!','Διατάξτε!'],move:['Πηγαίνω.','Αμέσως.'],atk:['Στα όπλα!','Επίθεση!'],work:['Αμέσως.','Μάλιστα.']},
 ar:{sel:['نعم؟','سيدي؟'],selM:['جاهز!','أمرك!'],move:['في الطريق.','حاضر.'],atk:['إلى السلاح!','هجوم!'],work:['حالا.','حاضر.']},
 nb:{sel:['Ja?','Herre?'],selM:['Klar!','Som du befaler!'],move:['Jeg går.','På vei.'],atk:['Til våpen!','Angrip!'],work:['Straks.','Ja vel.']},
 ja:{sel:['はい？','殿？'],selM:['準備完了！','御意！'],move:['参ります。','移動します。'],atk:['かかれ！','突撃！'],work:['承知しました。','すぐに。']},
 zh:{sel:['是？','大人？'],selM:['准备好了！','遵命！'],move:['这就去。','出发。'],atk:['进攻！','杀！'],work:['马上。','好的。']},
 mn:{sel:['Тийм үү?','Ноёнтон?'],selM:['Бэлэн!','Тушаал!'],move:['Явлаа.','Одоо.'],atk:['Дайр!','Урагшаа!'],work:['Одоо.','За.']},
 pl:{sel:['Tak?','Panie?'],selM:['Gotowy!','Rozkaz!'],move:['Już idę.','W drogę.'],atk:['Do broni!','Do ataku!'],work:['Zaraz.','Dobrze.']},
 ru:{sel:['Да?','Государь?'],selM:['Готов!','Слушаюсь!'],move:['Иду.','Выдвигаюсь.'],atk:['К оружию!','В атаку!'],work:['Сейчас.','Хорошо.']},
 tr:{sel:['Evet?','Efendim?'],selM:['Hazırım!','Emredersiniz!'],move:['Gidiyorum.','Yoldayım.'],atk:['Silah başına!','Saldırın!'],work:['Hemen.','Tamam.']},
 fa:{sel:['بله؟','سرورم؟'],selM:['آماده‌ام!','به فرمان!'],move:['می‌روم.','در راهم.'],atk:['به سلاح!','حمله!'],work:['فوراً.','چشم.']},
 ko:{sel:['네?','주군?'],selM:['준비됐습니다!','명령만 내리십시오!'],move:['가겠습니다.','이동합니다.'],atk:['공격하라!','돌격!'],work:['바로 하겠습니다.','알겠습니다.']},
 am:{sel:['አዎ?','ጌታዬ?'],selM:['ዝግጁ ነኝ!','እሺ ጌታዬ!'],move:['እሄዳለሁ።','በመንገድ ላይ።'],atk:['ወደ ጦር!','ውጉ!'],work:['አሁኑኑ።','እሺ።']}};
let vLast=0,vVoices=null;
function pickVoice(lang){try{if(!vVoices||!vVoices.length)vVoices=speechSynthesis.getVoices();const base=lang.split('-')[0];return vVoices.find(v=>v.lang.replace('_','-')===lang)||vVoices.find(v=>v.lang.toLowerCase().startsWith(base))||null}catch(e){return null}}
function voice(kind,u){if(!u||SETS.voice===0||!AU.set.sfx||!window.speechSynthesis||(S&&S.spectate))return;const now=performance.now();if(now-vLast<1100)return;vLast=now;
 const p=P[u.o];if(!p)return;let lang=VLANG[p.civ]||'en-GB';let vc=pickVoice(lang);let tbl=VTXT[lang.split('-')[0]];if(!vc||!tbl){lang='en-GB';vc=pickVoice('en-GB')||pickVoice('en-US');tbl=VTXT.en}
 const mil=isMil(u);const k=kind==='sel'&&mil?'selM':kind;const arr=tbl[k]||tbl.sel;const txt=arr[Math.floor(Math.random()*arr.length)];
 try{speechSynthesis.cancel();const ut=new SpeechSynthesisUtterance(txt);ut.lang=vc?vc.lang:lang;if(vc)ut.voice=vc;ut.rate=1.12;ut.pitch=ud(u).tag==='vil'?(u.id%2?1.25:1.0):ud(u).tag==='cav'?.8:.9;ut.volume=.85;speechSynthesis.speak(ut)}catch(e){}}
try{if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{vVoices=speechSynthesis.getVoices()}}catch(e){}
/* ---------- photo mode ---------- */
const PFILT=[['none','Natural',''],['warm','Warm','sepia(.25) saturate(1.25) brightness(1.05)'],['sepia','Old print','sepia(.85) contrast(1.05)'],['dusk','Dusk','hue-rotate(-12deg) saturate(1.3) brightness(.85) contrast(1.1)'],['noir','Noir','grayscale(1) contrast(1.25)'],['vivid','Vivid','saturate(1.6) contrast(1.08)']];
let photo=null;
function startPhoto(){if(!running)return;photo={f:0,wasPaused:paused,hud:$('#hud').hidden};paused=true;$('#pause').hidden=true;$('#hud').hidden=true;$('#photoBar').hidden=false;photoUI()}
function photoUI(){$('#photoF').innerHTML=PFILT.map((f,i)=>`<button data-pfi="${i}" class="${photo.f===i?'on':''}">${f[1]}</button>`).join('');$('#photoF').querySelectorAll('[data-pfi]').forEach(b=>b.onclick=()=>{photo.f=+b.dataset.pfi;$('#game').style.filter=PFILT[photo.f][2];photoUI()});$('#game').style.filter=PFILT[photo.f][2]}
function endPhoto(){if(!photo)return;$('#game').style.filter='';$('#photoBar').hidden=true;$('#hud').hidden=false;paused=photo.wasPaused;photo=null}
function snapPhoto(){const src=$('#game');const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const g=c.getContext('2d');g.filter=PFILT[photo.f][2]||'none';g.drawImage(src,0,0);g.filter='none';
 const vg=g.createRadialGradient(c.width/2,c.height/2,Math.min(c.width,c.height)*.35,c.width/2,c.height/2,Math.max(c.width,c.height)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=vg;g.fillRect(0,0,c.width,c.height);
 const s=c.height/420;const a=armsCanvas(18,22);g.drawImage(a,14*s,c.height-44*s,24*s,30*s);g.font=`700 ${15*s}px Cinzel,serif`;g.fillStyle='rgba(255,240,210,.92)';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=4*s;g.fillText((PROF.name||'Battle of the Crowns')+' · '+PHASE[P[0].phase]+' · '+fmt(S.t),44*s,c.height-22*s);g.shadowBlur=0;
 const name='crowns-'+new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')+'.png';flashPhoto();
 c.toBlob(async bl=>{if(!bl){toast('Could not save the photo.','bad');return}const file=new File([bl],name,{type:'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Battle of the Crowns'});return}}catch(e){if(e&&e.name==='AbortError')return}
  const url=URL.createObjectURL(bl);const l=document.createElement('a');l.href=url;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast('Photo saved to your downloads.','good')},'image/png')}
function flashPhoto(){const f=$('#photoFlash');f.hidden=false;f.style.opacity=1;setTimeout(()=>{f.style.opacity=0},60);setTimeout(()=>{f.hidden=true},400);sfx('click')}
$('#photoBtn').onclick=startPhoto;$('#photoSnap').onclick=snapPhoto;$('#photoExit').onclick=endPhoto;
$('#photoHide').onclick=()=>{$('#photoBar').classList.toggle('mini')};
/* ---------- encyclopedia ---------- */
let encTab='units';
function encIcon(k,t){const key=(k==='u'?'u_':'b_')+t;return ICON&&ICON[key]?`<img src="${ICON[key]}" alt="">`:''}
const costTxt=c=>Object.entries(c||{}).filter(e=>e[1]).map(([r,v])=>v+' '+r).join(', ')||'free';
function showEnc(){if(typeof picEverything==='function')picEverything();const q=($('#encQ').value||'').toLowerCase();const M=s=>!q||s.toLowerCase().includes(q);let h='';
 if(encTab==='units'){const hide=new Set(['sheep','king']);h=Object.entries(U).filter(([k,d])=>!hide.has(k)&&!k.startsWith('h_')&&M(d.n+' '+(d.d||''))).sort((a,b)=>a[1].ph-b[1].ph||a[1].n.localeCompare(b[1].n)).map(([k,d])=>{const uu=Object.values(CIVS).find(c=>c.uu===k);
  return `<div class="ent">${encIcon('u',k)}<div><b>${d.n}</b>${uu?` <small>(${uu.n} only)</small>`:''}<span>${d.d||''}</span><small>${PHASE[d.ph]} · ${costTxt(d.cost)} · HP ${d.hp} · attack ${d.atk}${d.rng?' · range '+d.rng:''} · armor ${d.arm[0]}/${d.arm[1]} · speed ${d.spd}</small></div></div>`}).join('')}
 else if(encTab==='heroes'){h=Object.entries(U).filter(([k,d])=>k.startsWith('h_')&&M(d.n+' '+(d.d||''))).map(([k,d])=>{const cv=Object.values(CIVS).find(c=>c.hero===k);return `<div class="ent">${encIcon('u',k)}<div><b>${d.n}</b>${cv?` <small>(${cv.n})</small>`:''}<span>${d.d||''}</span><small>${PHASE[d.ph]} · ${costTxt(d.cost)} · HP ${d.hp} · attack ${d.atk}</small></div></div>`}).join('')}
 else if(encTab==='buildings'){h=Object.entries(B).filter(([k,d])=>!d.hidden&&M(d.n+' '+(d.d||''))).sort((a,b)=>(a[1].ph||0)-(b[1].ph||0)).map(([k,d])=>`<div class="ent">${encIcon('b',k)}<div><b>${d.n}</b><span>${d.d||''}</span><small>${PHASE[d.ph||0]} · ${costTxt(d.cost)} · HP ${d.hp} · ${d.w}×${d.h}${d.train?' · trains '+d.train.filter(t=>U[t]).map(t=>U[t].n).join(', '):''}</small></div></div>`).join('')}
 else if(encTab==='techs'){h=Object.entries(TECH).filter(([k,d])=>M(d.n+' '+(d.d||''))).sort((a,b)=>(a[1].ph||0)-(b[1].ph||0)).map(([k,d])=>`<div class="ent"><div><b>${d.n}</b><span>${d.d||''}</span><small>${PHASE[d.ph||0]} · ${costTxt(d.cost)}${d.tm?' · '+d.tm+' s':''}</small></div></div>`).join('')}
 else{h=Object.entries(CIVS).filter(([k,c])=>M(c.n+' '+(c.bonus||''))).map(([k,c])=>`<div class="ent"><div><b>${c.n}</b><span>${c.bonus||''}</span><small>Unique unit: ${U[c.uu]?U[c.uu].n:'—'} · Hero: ${U[c.hero]?U[c.hero].n:'—'} · Building style: ${({west:'Western',east:'Eastern',mid:'Middle Eastern',norse:'Northern'})[c.style]||c.style}</small></div></div>`).join('')}
 $('#encList').innerHTML=h||'<p class="sub">Nothing matches.</p>';$('#encTabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.et===encTab))}
$('#encTabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{encTab=b.dataset.et;showEnc();$('#encList').scrollTop=0});$('#encQ').oninput=showEnc;
const openEnc=()=>{if(!ICON||!ICON.u_villager)try{makeIcons(SETUP&&CIVS[SETUP.civ]?CIVS[SETUP.civ].style:'west')}catch(e){}showEnc();$('#encScr').hidden=false};
$('#encBtn').onclick=openEnc;$('#encBtn2').onclick=openEnc;$('#encClose').onclick=()=>{$('#encScr').hidden=true};
