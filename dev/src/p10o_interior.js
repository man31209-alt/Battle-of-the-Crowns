
/* ---------- building interiors: tap a building, look inside ---------- */
const INSIDE={house:'Home',tc:'Great Hall',castle:'Throne Room',barracks:'Training Yard',smith:'Forge',market:'Market Hall',temple:'Chapel',stable:'Stables',farmstead:'Granary',storehouse:'Storehouse',dock:'Boathouse',workshop:'Siege Workshop',range:'Archery Range',tower:'Tower Guardroom',sentry:'Watch Post',wonder:'Grand Hall',cathedral:'Cathedral'};
let inRAF=0,inB=null;
function showInside(b){inB=b;$('#inTitle').textContent=(INSIDE[b.type]||B[b.type].n)+(b.o===0&&PROF.name?' · '+PROF.name:'');$('#inScr').hidden=false;const cv=$('#inCv');const w=Math.min(innerWidth*.9,760),h=Math.min(innerHeight*.62,w*.56);cv.style.width=w+'px';cv.style.height=h+'px';cv.width=w*2;cv.height=h*2;
 cancelAnimationFrame(inRAF);const loop=t=>{if($('#inScr').hidden)return;drawInside(cv.getContext('2d'),cv.width,cv.height,b,t/1000);inRAF=requestAnimationFrame(loop)};inRAF=requestAnimationFrame(loop)}
$('#inClose').onclick=()=>{$('#inScr').hidden=true;cancelAnimationFrame(inRAF)};
function fig(g,x,y,s,o){const{body='#6a4a3a',skin='#e0b890',hat=null,t=0,act='idle',fem=false,hold=null,crown=false,beard=false}=o||{};g.save();g.translate(x,y);g.scale(s,s);
 const bob=act==='walk'?Math.abs(Math.sin(t*6))*1.5:0,arm=act==='hammer'?Math.sin(t*7)*0.9:act==='wave'?Math.sin(t*4)*.5:act==='stir'?Math.sin(t*3)*.4:0;
 g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,0,9,2.5,0,0,7);g.fill();g.fillStyle='#3a2a1a';if(act==='walk'){const st=Math.sin(t*6)*3;g.fillRect(-4+st,-12,3,12);g.fillRect(1-st,-12,3,12)}else{g.fillRect(-4,-12,3,12);g.fillRect(1,-12,3,12)}
 g.fillStyle=body;g.beginPath();if(fem){g.moveTo(-8,-2-bob);g.lineTo(8,-2-bob);g.lineTo(5,-26-bob);g.lineTo(-5,-26-bob)}else{g.moveTo(-6,-11-bob);g.lineTo(6,-11-bob);g.lineTo(6,-27-bob);g.lineTo(-6,-27-bob)}g.fill();
 g.save();g.translate(5,-25-bob);g.rotate(-.3+arm);g.fillStyle=body;g.fillRect(0,-1.5,3,13);g.fillStyle=skin;g.beginPath();g.arc(1.5,13,2,0,7);g.fill();if(hold==='hammer'){g.fillStyle='#5a3a20';g.fillRect(.5,12,2,9);g.fillStyle='#4a4a50';g.fillRect(-2,19,7,4)}else if(hold==='sword'){g.fillStyle='#c8ccd4';g.fillRect(.8,13,1.6,16)}else if(hold==='spoon'){g.fillStyle='#8a6a42';g.fillRect(.8,12,1.4,11)}else if(hold==='scroll'){g.fillStyle='#e8dcb8';g.fillRect(-2,11,8,4)}g.restore();
 g.save();g.translate(-5,-25-bob);g.rotate(.25);g.fillStyle=body;g.fillRect(-3,-1.5,3,12);g.fillStyle=skin;g.beginPath();g.arc(-1.5,11,2,0,7);g.fill();g.restore();
 g.fillStyle=skin;g.beginPath();g.arc(0,-32-bob,5.5,0,7);g.fill();g.fillStyle='#1a1410';g.fillRect(-2.5,-33-bob,1.3,1.3);g.fillRect(1.4,-33-bob,1.3,1.3);if(beard){g.fillStyle='#6a4a2a';g.beginPath();g.arc(0,-28.5-bob,4,0,Math.PI);g.fill()}
 if(fem){g.fillStyle='#e8dcc8';g.beginPath();g.arc(0,-34-bob,6,Math.PI,0);g.fill()}if(hat){g.fillStyle=hat;g.beginPath();g.arc(0,-34-bob,5.8,Math.PI,0);g.fill()}if(crown){g.fillStyle='#f2cf6a';g.beginPath();g.moveTo(-5,-36-bob);g.lineTo(-5,-41-bob);g.lineTo(-2.5,-38.5-bob);g.lineTo(0,-42-bob);g.lineTo(2.5,-38.5-bob);g.lineTo(5,-41-bob);g.lineTo(5,-36-bob);g.fill()}g.restore()}
function room(g,w,h,o){const{wall='#7a6a58',floor='#6a4a2e',stone=true,win=true,t=0}=o;const fy=h*.66;g.fillStyle=wall;g.fillRect(0,0,w,fy);
 if(stone){g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;for(let y=0;y<fy;y+=h*.07){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();const off=(y/(h*.07))%2?w*.05:0;for(let x=off;x<w;x+=w*.1){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h*.07);g.stroke()}}}
 else{g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=3;for(let x=0;x<w;x+=w*.06){g.beginPath();g.moveTo(x,0);g.lineTo(x,fy);g.stroke()}g.fillStyle='#4a3020';g.fillRect(0,h*.08,w,h*.04)}
 const fg=g.createLinearGradient(0,fy,0,h);fg.addColorStop(0,floor);fg.addColorStop(1,shade(floor,-.35));g.fillStyle=fg;g.fillRect(0,fy,w,h-fy);g.strokeStyle='rgba(0,0,0,.15)';for(let x=-w;x<w*2;x+=w*.08){g.beginPath();g.moveTo(x,h);g.lineTo(w/2+(x-w/2)*.45,fy);g.stroke()}
 if(win){const wx=w*.72,wy=h*.12,ww=w*.1,wh=h*.24;const day=nightF?1-nightF():1;g.fillStyle=day>.5?'#a8d0f0':'#1a2a4a';g.beginPath();g.moveTo(wx,wy+wh);g.lineTo(wx,wy+ww/2);g.arc(wx+ww/2,wy+ww/2,ww/2,Math.PI,0);g.lineTo(wx+ww,wy+wh);g.fill();g.strokeStyle='#3a2a18';g.lineWidth=4;g.stroke();g.beginPath();g.moveTo(wx+ww/2,wy);g.lineTo(wx+ww/2,wy+wh);g.moveTo(wx,wy+wh*.55);g.lineTo(wx+ww,wy+wh*.55);g.stroke();
  if(day>.5){g.fillStyle='rgba(255,240,200,.12)';g.beginPath();g.moveTo(wx,wy+wh);g.lineTo(wx+ww,wy+wh);g.lineTo(wx+ww*2.4,h*.95);g.lineTo(wx-ww*.6,h*.95);g.fill()}}}
function hearth(g,x,y,s,t){g.fillStyle='#5a5048';g.fillRect(x-s*1.2,y-s*1.6,s*2.4,s*1.6);g.fillStyle='#1a1410';g.beginPath();g.arc(x,y-s*.5,s*.8,Math.PI,0);g.fillRect(x-s*.8,y-s*.5,s*1.6,s*.5);g.fill();
 for(let k=0;k<6;k++){const ph=(t*1.8+k/6)%1;g.globalAlpha=1-ph;g.fillStyle=ph<.4?'#ffd860':'#ff7a2a';g.beginPath();g.ellipse(x+Math.sin(t*5+k)*s*.25,y-s*.15-ph*s*.7,s*.18*(1-ph)+2,s*.28*(1-ph)+3,0,0,7);g.fill()}g.globalAlpha=1;
 const gl=g.createRadialGradient(x,y-s*.4,0,x,y-s*.4,s*4);gl.addColorStop(0,'rgba(255,170,80,.28)');gl.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=gl;g.fillRect(x-s*4,y-s*4.4,s*8,s*8)}
function inBanner(g,x,y,s,col,arms,t){g.fillStyle='#3a2a18';g.fillRect(x-s*.6,y,s*1.2,s*.12);g.fillStyle=col;g.beginPath();g.moveTo(x-s*.5,y+s*.1);g.lineTo(x+s*.5,y+s*.1);g.lineTo(x+s*.5,y+s*1.6+Math.sin(t*2)*s*.03);g.lineTo(x,y+s*1.35);g.lineTo(x-s*.5,y+s*1.6);g.fill();if(arms&&typeof armsCanvas==='function')g.drawImage(armsCanvas(18,22),x-s*.3,y+s*.35,s*.6,s*.73)}
function table(g,x,y,w,h){g.fillStyle='#6b4a2c';g.fillRect(x,y,w,h*.18);g.fillStyle='#4a3020';g.fillRect(x+w*.06,y+h*.18,w*.06,h*.82);g.fillRect(x+w*.88,y+h*.18,w*.06,h*.82)}
// Painted interiors: a painted backdrop per building, with the game's own painted people moving in it.
const INCAST={smith:[['villager','strike',.4,.8],['manatarms','idle',.72,.84],['villager','walk',.12,.93,.88]],
 house:[['villager','gentle',.33,.84],['villager','idle',.66,.87],['villager','walk',.2,.95,.8]],
 tc:[['king','idle',.5,.78],['spear','idle',.2,.86],['spear','idle',.8,.86],['villager','walk',.15,.95,.85]],
 castle:[['king','idle',.5,.76],['champ','idle',.28,.84],['champ','idle',.72,.84],['villager','walk',.2,.95,.8]],
 wonder:[['king','walk',.6,.82,.3],['monk','gentle',.25,.86],['champ','idle',.78,.86]],
 barracks:[['militia','melee',.4,.84],['spear','melee',.56,.84,-1],['longsword','idle',.82,.88],['manatarms','walk',.1,.95,.6]],
 range:[['archer','shoot',.3,.84],['archer','shoot',.48,.88],['elitearcher','idle',.82,.86]],
 stable:[['knight','walk',.2,.84,.7],['scout','idle',.75,.86],['villager','gentle',.4,.92]],
 market:[['villager','gentle',.3,.84],['villager','idle',.62,.86],['villager','walk',.1,.94,.9]],
 temple:[['monk','gentle',.5,.8],['villager','idle',.3,.88],['villager','idle',.7,.88]],cathedral:[['monk','gentle',.5,.8],['monk','idle',.3,.86],['villager','idle',.7,.88]],
 farmstead:[['villager','gentle',.35,.84],['villager','walk',.15,.94,.85]],storehouse:[['villager','strike',.4,.84],['villager','walk',.15,.94,.85]],
 dock:[['villager','gentle',.4,.84],['villager','walk',.15,.94,.8]],workshop:[['villager','strike',.35,.84],['villager','strike',.65,.86,-1]],
 tower:[['spear','idle',.35,.84],['archer','idle',.65,.86]],sentry:[['archer','idle',.45,.84]]};
function paintedInside(g,w,h,b,t){const ty=b.type==='cathedral'?'temple':b.type,civ=P[b.o]&&P[b.o].civ,reg=(typeof PEOPLE!=='undefined'&&PEOPLE[civ])||'west';
 const nm=['i_'+ty+'_'+reg,'i_'+ty].find(n=>typeof ARTS!=='undefined'&&ARTS.has(n));if(!nm)return false;const bg=artImg(nm);if(!bg)return false;
 const iw=bg.width,ih=bg.height,sc=Math.max(w/iw,h/ih);g.drawImage(bg,(w-iw*sc)/2,(h-ih*sc)/2,iw*sc,ih*sc);
 const cast=(INCAST[b.type]||[['villager','walk',.15,.92,.85]]).map((r,k)=>{const [type,mode,x0,y,x1]=r;let x=x0,f=1,ph=0;
  if(mode==='walk'){const span=Math.abs(x1-x0),T=span*w/(h*.3),q=((t+k*1.7)/T)%2;x=x0+(x1-x0)*(q<1?q:2-q);f=((q<1)===(x1>x0))?1:-1;ph=(t+k)*6.2832*.8}else{f=(x1===-1||x0>.55)?-1:1;ph=((t*1.1+k*.37)%1)}
  return{type,mode,x,y,f,ph}}).sort((a,c)=>a.y-c.y);
 for(const r of cast){const c=artSprite(unitArtName({type:r.type,o:b.o}),b.o);if(!c)continue;const H=h*.34*(r.type==='king'?1.08:1)*(ud({type:r.type}).tag==='cav'?1.25:1)*(r.y/.85),Hf=H/(c.bf||1),wd=c.width*Hf/c.height,x=r.x*w,y=r.y*h;
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y,wd*.32,H*.05,0,0,7);g.fill();
  g.save();g.translate(x,y);g.scale(r.f,1);const quad=ud({type:r.type}).tag==='cav';
  if(r.mode==='walk')walkDraw(g,c,wd,Hf,-Hf*.97,quad,false,r.ph,true);else if(r.mode==='idle')g.drawImage(c,-wd/2,-Hf*.97,wd,Hf);else actDraw(g,c,wd,Hf,-Hf*.97,quad,r.mode,r.ph);g.restore()}
 const gl=g.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,h*.95);gl.addColorStop(0,'rgba(0,0,0,0)');gl.addColorStop(1,'rgba(10,5,0,.45)');g.fillStyle=gl;g.fillRect(0,0,w,h);return true}
function drawInside(g,w,h,b,t){g.clearRect(0,0,w,h);if(typeof SETS!=='undefined'&&paintedInside(g,w,h,b,t))return;const col=PCOL[b.o]||'#888',mine=b.o===0,s=h/120,fy=h*.66,ty=b.type,ph=P[b.o]?P[b.o].phase:0;const stone=ph>=2||['castle','tc','temple','tower','wonder','cathedral','smith'].includes(ty);
 const pal=['#c89a72','#e8c4a0','#a8784e','#8a5a3a'];const sk=k=>pal[(b.id+k)%4];const civ=P[b.o]?P[b.o].civ:'english';const tun=['#6a3a2a','#3a5a7a','#4a6a3a','#7a6a3a','#5a4a6a'];
 room(g,w,h,{wall:stone?'#8a8274':'#7a5c3c',floor:stone?'#6a6258':'#6a4a2e',stone,t});
 if(ty==='house'){hearth(g,w*.25,fy+4,s*14,t);table(g,w*.48,fy+s*2,w*.2,s*16);fig(g,w*.3,fy+s*30,s*1.05,{body:tun[1],skin:sk(0),fem:1,act:'stir',hold:'spoon',t});fig(g,w*.55,fy+s*26,s*1.1,{body:tun[0],skin:sk(1),beard:1,t});fig(g,w*.66,fy+s*32,s*.62,{body:tun[2],skin:sk(2),act:'walk',t});
  g.fillStyle='#8a6a42';g.fillRect(w*.8,fy+s*18,w*.1,s*8);g.fillStyle='#e8dcc8';g.fillRect(w*.81,fy+s*16,w*.08,s*3);g.fillStyle='#d8c090';for(let k=0;k<3;k++){g.beginPath();g.arc(w*.52+k*w*.05,fy+s*1.5,s*2,0,7);g.fill()}}
 else if(ty==='tc'||ty==='wonder'){for(let k=0;k<3;k++)inBanner(g,w*(.18+k*.2),h*.04,s*22,col,mine,t+k);hearth(g,w*.88,fy+4,s*12,t);table(g,w*.3,fy+s*4,w*.36,s*16);g.fillStyle='#f2cf6a';for(let k=0;k<6;k++){g.beginPath();g.arc(w*.38+k*w*.035,fy+s*3,s*1.6,0,7);g.fill()}
  fig(g,w*.36,fy+s*28,s*1.05,{body:tun[3],skin:sk(0),hold:'scroll',beard:1,t});fig(g,w*.6,fy+s*28,s*1.05,{body:col,skin:sk(1),act:'wave',t});fig(g,w*.78,fy+s*36,s*1,{body:tun[1],skin:sk(2),act:'walk',t})}
 else if(ty==='castle'){g.fillStyle='#7a1a1a';g.fillRect(w*.42,fy-s*2,w*.16,h-fy+s*2);for(let k=0;k<4;k++)inBanner(g,w*(.1+k*.24),h*.03,s*24,col,mine,t+k);g.fillStyle='#6b4a2c';g.fillRect(w*.45,fy-s*26,w*.1,s*30);g.fillStyle='#f2cf6a';g.fillRect(w*.45,fy-s*28,w*.1,s*3);
  fig(g,w*.5,fy+s*4,s*1.2,{body:'#7a1a2a',skin:sk(0),crown:1,beard:1,t});const ct=S&&S.court&&mine?courtTitle():'';if(ct){g.font=`700 ${s*6}px Cinzel,serif`;g.textAlign='center';g.fillStyle='#f2cf6a';g.fillText(ct,w*.5,h*.97)}
  for(const x of [.28,.72])fig(g,w*x,fy+s*30,s*1.1,{body:'#8a8e96',skin:sk(2),hat:'#9a9ea6',hold:'sword',t})}
 else if(ty==='barracks'||ty==='range'||ty==='tower'||ty==='sentry'){g.fillStyle='#6b4a2c';g.fillRect(w*.08,fy-s*30,w*.18,s*4);for(let k=0;k<5;k++){g.fillStyle='#8a8e96';g.fillRect(w*(.09+k*.034),fy-s*44,s*1.4,s*14)}
  if(ty==='range'){for(const x of [.7,.85]){g.fillStyle='#e8dcc8';g.beginPath();g.arc(w*x,fy-s*10,s*9,0,7);g.fill();g.fillStyle='#c0302a';g.beginPath();g.arc(w*x,fy-s*10,s*5,0,7);g.fill();g.fillStyle='#e8dcc8';g.beginPath();g.arc(w*x,fy-s*10,s*2,0,7);g.fill()}}
  else{g.fillStyle='#8a6a42';g.fillRect(w*.72,fy-s*4,s*3,s*30);g.fillStyle='#c8a870';g.beginPath();g.ellipse(w*.72+s*1.5,fy-s*10,s*6,s*9,0,0,7);g.fill()}
  for(let k=0;k<3;k++)fig(g,w*(.36+k*.12),fy+s*(26+k*4),s*1.05,{body:col,skin:sk(k),hat:'#8a8e96',hold:'sword',act:k===1?'hammer':'idle',t:t+k})}
 else if(ty==='smith'){g.fillStyle='#4a4440';g.fillRect(w*.08,fy-s*40,w*.22,s*44);const gl=.6+.4*Math.sin(t*3);g.fillStyle=`rgba(255,${120+60*gl|0},40,1)`;g.fillRect(w*.12,fy-s*14,w*.14,s*10);hearth(g,w*.19,fy-s*4,s*8,t);
  g.fillStyle='#3a3a40';g.fillRect(w*.48,fy+s*6,w*.12,s*6);g.fillRect(w*.51,fy+s*12,w*.06,s*10);fig(g,w*.44,fy+s*30,s*1.15,{body:'#5a4030',skin:sk(0),beard:1,act:'hammer',hold:'hammer',t});
  if(Math.sin(t*7)>.85)for(let k=0;k<8;k++){g.fillStyle='#ffd860';g.fillRect(w*.53+Math.cos(k)*s*10*Math.random(),fy+s*4-Math.random()*s*10,s*1.2,s*1.2)}
  for(let k=0;k<4;k++){g.fillStyle='#9a9ea6';g.fillRect(w*(.7+k*.05),fy-s*30,s*2,s*22)}}
 else if(ty==='market'){for(let k=0;k<3;k++){const x=w*(.12+k*.3);g.fillStyle='#6b4a2c';g.fillRect(x,fy-s*2,w*.2,s*12);for(let j=0;j<5;j++){g.fillStyle=j%2?'#f0e6d0':['#c8443a','#3a6aa8','#d8a020'][k];g.fillRect(x+j*w*.04,fy-s*24,w*.04,s*8)}
   for(let j=0;j<4;j++){g.fillStyle=['#d8a020','#c0302a','#7aa04a','#e8dcc8'][j];g.beginPath();g.arc(x+w*.03+j*w*.045,fy-s*3,s*2.6,0,7);g.fill()}fig(g,x+w*.1,fy+s*22,s*1,{body:tun[k],skin:sk(k),fem:k===1,act:'wave',t:t+k})}
  fig(g,w*.5,fy+s*38,s*1.05,{body:tun[3],skin:sk(3),act:'walk',t})}
 else if(ty==='temple'||ty==='cathedral'){g.fillStyle='#2a3a6a';g.beginPath();g.arc(w*.5,h*.22,h*.14,Math.PI,0);g.fillRect(w*.5-h*.14,h*.22,h*.28,h*.22);g.fill();const sg=['#c0302a','#3a6ad8','#d8a020','#3aa060'];for(let k=0;k<8;k++){g.fillStyle=sg[k%4];g.globalAlpha=.75;g.fillRect(w*.5-h*.12+(k%4)*h*.06,h*.12+(k>>2)*h*.13,h*.055,h*.12)}g.globalAlpha=1;
  for(let k=0;k<6;k++){const x=w*(.2+k*.12);g.fillStyle='#e8dcc8';g.fillRect(x,fy-s*8,s*2,s*8);const f=Math.sin(t*6+k)*.5;g.fillStyle='#ffd860';g.beginPath();g.ellipse(x+s,fy-s*10,s*1.2,s*2.2+f,0,0,7);g.fill()}
  for(let k=0;k<3;k++)fig(g,w*(.3+k*.2),fy+s*30,s*1,{body:'#5a4a3a',skin:sk(k),hat:'#5a4a3a',t:t+k*2})}
 else if(ty==='stable'||ty==='farmstead'||ty==='corral'){for(let k=0;k<3;k++){const x=w*(.08+k*.3);g.fillStyle='#5a3b20';g.fillRect(x,fy-s*18,s*2,s*28);g.fillRect(x+w*.24,fy-s*18,s*2,s*28);g.fillRect(x,fy-s*2,w*.24,s*2)}
  if(ty==='farmstead'){for(let k=0;k<7;k++){g.fillStyle='#c8a870';g.beginPath();g.ellipse(w*(.15+k*.1),fy+s*8,s*6,s*8,0,0,7);g.fill()}fig(g,w*.5,fy+s*32,s*1.05,{body:tun[2],skin:sk(0),act:'walk',t})}
  else for(let k=0;k<3;k++){const x=w*(.2+k*.3),y=fy+s*12;g.save();g.translate(x,y);g.scale(s*2.2*(k%2?-1:1),s*2.2);g.fillStyle=['#6a4428','#d8d0c0','#2a2220'][k];g.beginPath();g.ellipse(0,-8,7,3.6,0,0,7);g.fill();g.beginPath();g.moveTo(5,-10);g.lineTo(10+Math.sin(t*2+k),-16);g.lineTo(12+Math.sin(t*2+k),-14);g.lineTo(8,-8);g.fill();g.fillRect(-6,-6,1.6,7);g.fillRect(-3,-6,1.6,7);g.fillRect(3,-6,1.6,7);g.fillRect(5.4,-6,1.6,7);g.restore()}}
 else if(ty==='dock'){g.fillStyle='#3a6a9a';g.fillRect(0,fy,w,h-fy);g.fillStyle='#6b4a2c';g.fillRect(0,fy-s*2,w*.35,s*6);g.save();g.translate(w*.62,fy+s*12+Math.sin(t*1.5)*s*1.5);g.fillStyle='#6d4b2c';g.beginPath();g.moveTo(-w*.18,0);g.lineTo(w*.18,0);g.lineTo(w*.14,s*10);g.lineTo(-w*.14,s*10);g.fill();g.fillStyle='#e8dcc8';g.fillRect(-s,-s*44,s*2,s*44);g.beginPath();g.moveTo(s,-s*42);g.lineTo(w*.12,-s*14);g.lineTo(s,-s*12);g.fill();g.restore();fig(g,w*.15,fy+s*2,s*1,{body:tun[1],skin:sk(0),act:'stir',t})}
 else{for(let k=0;k<6;k++){g.fillStyle='#8a6a42';g.fillRect(w*(.1+k*.13),fy-s*(10+k%2*10),w*.1,s*(14+k%2*10));g.strokeStyle='#4a3020';g.lineWidth=2;g.strokeRect(w*(.1+k*.13),fy-s*(10+k%2*10),w*.1,s*(14+k%2*10))}
  if(ty==='workshop'){g.fillStyle='#5a3b20';g.fillRect(w*.3,fy+s*6,w*.4,s*6);g.fillRect(w*.45,fy-s*26,s*4,s*34);g.fillStyle='#3a2716';g.beginPath();g.arc(w*.33,fy+s*14,s*6,0,7);g.arc(w*.67,fy+s*14,s*6,0,7);g.fill()}
  fig(g,w*.4,fy+s*32,s*1.05,{body:tun[0],skin:sk(0),act:ty==='workshop'?'hammer':'walk',hold:ty==='workshop'?'hammer':null,t});fig(g,w*.62,fy+s*30,s*1.05,{body:tun[4],skin:sk(1),t})}
 const vg=g.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,w*.7);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=vg;g.fillRect(0,0,w,h)}
