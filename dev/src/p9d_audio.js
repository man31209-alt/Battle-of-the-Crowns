
/* ---------- sound effects and music (all generated, no files) ---------- */
const AU={ctx:null,master:null,sfxG:null,musG:null,noise:null,last:{},voices:0,set:{sfx:1,music:1},mus:{next:0,bar:0,step:0,timer:0,deg:0,phrase:0}};
try{const s=JSON.parse(localStorage.getItem('boc-audio')||'null');if(s)Object.assign(AU.set,s)}catch(e){}
function auSave(){try{localStorage.setItem('boc-audio',JSON.stringify(AU.set))}catch(e){}}
function auInit(){if(AU.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C();AU.ctx=c;
 AU.master=c.createGain();AU.master.gain.value=.9;const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=6;AU.master.connect(comp);comp.connect(c.destination);
 AU.sfxG=c.createGain();AU.sfxG.gain.value=AU.set.sfx?1:0;AU.sfxG.connect(AU.master);AU.musG=c.createGain();AU.musG.gain.value=AU.set.music?.55:0;AU.musG.connect(AU.master);
 const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.noise=nb;
 try{const L=Math.floor(c.sampleRate*1.7),ir=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const dd=ir.getChannelData(ch);let lp=0;for(let i=0;i<L;i++){const k=1-i/L;lp=lp*.6+(Math.random()*2-1)*.4;dd[i]=lp*k*k*k*(i<c.sampleRate*.012?i/(c.sampleRate*.012):1)}}AU.rev=c.createConvolver();AU.rev.buffer=ir;AU.revG=c.createGain();AU.revG.gain.value=.22;AU.rev.connect(AU.revG);AU.revG.connect(AU.sfxG)}catch(e){AU.rev=null}
 AU.mus.next=c.currentTime+.3;AU.mus.timer=setInterval(musTick,150)}catch(e){AU.ctx=null}}
addEventListener('pointerdown',()=>{auInit();if(AU.ctx&&AU.ctx.state==='suspended')AU.ctx.resume()},{capture:true});
document.addEventListener('visibilitychange',()=>{if(!AU.ctx)return;if(document.hidden)AU.ctx.suspend();else AU.ctx.resume()});
function auApply(){if(!AU.ctx)return;const t=AU.ctx.currentTime;AU.sfxG.gain.setTargetAtTime(AU.set.sfx?1:0,t,.05);AU.musG.gain.setTargetAtTime(AU.set.music?.55:0,t,.3)}
function toggleSnd(k){AU.set[k]=AU.set[k]?0:1;auSave();auApply();updSndBtns()}
function updSndBtns(){document.querySelectorAll('[data-snd]').forEach(b=>{const k=b.dataset.snd;b.textContent=(k==='sfx'?'Sound: ':'Music: ')+(AU.set[k]?'On':'Off');b.classList.toggle('on',!!AU.set[k])})}
document.querySelectorAll('[data-snd]').forEach(b=>b.onclick=()=>toggleSnd(b.dataset.snd));updSndBtns();
/* building blocks */
function tone(dest,type,f,t,dur,vol,o={}){const c=AU.ctx,os=c.createOscillator(),g=c.createGain();os.type=type;os.frequency.setValueAtTime(f,t);if(o.slide)os.frequency.exponentialRampToValueAtTime(Math.max(20,o.slide),t+dur);
 if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.vib;lg.gain.value=f*.012;l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+dur+.05)}
 const at=o.at||.004;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0005,t+dur);
 let n=os;if(o.lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;fl.Q.value=o.q||.7;os.connect(fl);n=fl}else if(o.bp){const fl=c.createBiquadFilter();fl.type='bandpass';fl.frequency.value=o.bp;fl.Q.value=o.q||4;os.connect(fl);n=fl}
 n.connect(g);g.connect(dest);os.start(t);os.stop(t+dur+.05)}
function noiz(dest,ft,f,t,dur,vol,o={}){const c=AU.ctx,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.noise;s.loop=dur>.6;s.playbackRate.value=o.rate||1;fl.type=ft;fl.frequency.setValueAtTime(f,t);if(o.to)fl.frequency.exponentialRampToValueAtTime(o.to,t+dur);fl.Q.value=o.q||1;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(o.at||.003));g.gain.exponentialRampToValueAtTime(.0005,t+dur);s.connect(fl);fl.connect(g);g.connect(dest);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
/* realistic layers: inharmonic metal partials, modal resonators for wood and stone, filtered noise for air and debris */
function metal(d,t,v,f0,R,D,o={}){for(let k=0;k<R.length;k++){const f=f0*R[k]*(1+(Math.random()-.5)*.012);tone(d,'sine',f,t,D[k],(o.vol||.09)*v/(1+k*.35),{at:.001})}}
function knock(d,t,v,F,q,dur,vol){for(const f of F)noiz(d,'bandpass',f*(.95+Math.random()*.1),t,dur*(1-f/12000),vol*v,{q,at:.001})}
function grains(d,t,v,n,span,f,vol){for(let k=0;k<n;k++)noiz(d,'highpass',f*(.8+Math.random()*.5),t+Math.random()*span,.02+Math.random()*.03,vol*v*(.5+Math.random()*.6),{q:.8,at:.001})}
const SFX={
 clang:(d,t,v,p)=>{noiz(d,'highpass',2600,t,.035,.15*v,{at:.001});metal(d,t,v,(950+Math.random()*450)*p,[1,2.32,4.25,6.63,9.38],[.55,.38,.24,.16,.1],{vol:.08});noiz(d,'bandpass',3200,t+.01,.1,.05*v,{to:1700,q:3})},
 thud:(d,t,v,p)=>{knock(d,t,v,[170*p,410*p,880*p],6,.16,.32);noiz(d,'lowpass',300,t,.12,.3*v);tone(d,'sine',90*p,t,.14,.2*v,{slide:45});noiz(d,'bandpass',1300,t+.005,.05,.06*v,{q:1.2})},
 bow:(d,t,v,p)=>{tone(d,'triangle',175*p,t,.13,.12*v,{lp:1800,at:.001});tone(d,'sine',350*p,t,.08,.05*v);noiz(d,'bandpass',2600,t+.02,.3,.14*v,{to:650,q:1.3,at:.03})},
 gun:(d,t,v,p)=>{noiz(d,'highpass',1800,t,.03,.35*v,{at:.001});noiz(d,'bandpass',900*p,t,.16,.3*v,{to:260,q:.8});tone(d,'sine',150*p,t,.12,.22*v,{slide:50})},
 cannon:(d,t,v,p)=>{noiz(d,'lowpass',700,t,.5,.55*v,{to:120,at:.002});tone(d,'sine',95*p,t,.45,.5*v,{slide:32});noiz(d,'bandpass',1500,t,.06,.25*v,{q:.7})},
 sling:(d,t,v,p)=>{noiz(d,'bandpass',500,t,.22,.08*v,{to:1400,q:2,at:.08});noiz(d,'bandpass',1600,t+.22,.18,.12*v,{to:500,q:1.2});tone(d,'sine',70,t+.22,.15,.12*v,{slide:40})},
 chop:(d,t,v,p)=>{noiz(d,'highpass',3200,t,.014,.2*v,{at:.001});knock(d,t,v,[380*p,820*p,1450*p,2300*p],14,.2,.16);tone(d,'sine',120*p,t,.08,.14*v,{slide:80})},
 mine:(d,t,v,p)=>{metal(d,t,v,2200*p,[1,2.7,5.1],[.14,.09,.05],{vol:.05});knock(d,t,v,[1700*p,2600*p,3900*p],18,.1,.12);grains(d,t+.02,v,5,.16,2600,.05)},
 hammer:(d,t,v,p)=>{metal(d,t,v,1750*p,[1,2.6,4.9],[.12,.08,.04],{vol:.06});knock(d,t,v,[480*p,1050*p],10,.11,.16);noiz(d,'lowpass',400,t,.05,.1*v)},
 die:(d,t,v,p)=>{const f=(120+Math.random()*50)*p;tone(d,'sawtooth',f,t,.26,.11*v,{slide:f*.65,bp:620,q:5,at:.02});tone(d,'sawtooth',f,t,.26,.06*v,{slide:f*.65,bp:1150,q:6,at:.02});knock(d,t+.14,v,[110,260,520],5,.22,.25);noiz(d,'lowpass',500,t+.14,.18,.12*v)},
 crash:(d,t,v)=>{noiz(d,'lowpass',180,t,1.6,.45*v,{to:60,at:.02});tone(d,'sine',48,t,.9,.25*v,{slide:30});for(let k=0;k<11;k++){const tt=t+.05+Math.random()*1.1;Math.random()<.5?knock(d,tt,v,[300+Math.random()*200,700+Math.random()*300,1400],12,.18,.1):knock(d,tt,v,[1200+Math.random()*600,2500,3600],16,.12,.07)}noiz(d,'highpass',3000,t+.2,1.4,.06*v,{at:.3})},
 built:(d,t,v)=>{SFX.hammer(d,t,v,1);SFX.hammer(d,t+.17,v,1.06);metal(d,t+.38,v,660,[1,2,3.01,4.2],[1.2,.8,.5,.3],{vol:.035});metal(d,t+.5,v,990,[1,2,3.01],[1,.6,.4],{vol:.025})},
 ready:(d,t,v)=>{metal(d,t,v,660,[1,2,3.01,4.2],[1.1,.7,.45,.25],{vol:.05});metal(d,t+.08,v,990,[1,2.01],[.8,.5],{vol:.03})},
 ackS:(d,t,v,p)=>{noiz(d,'bandpass',2800,t,.06,.05*v,{q:5});tone(d,'sawtooth',135*p,t+.02,.16,.22*v,{bp:600,q:4,at:.025});tone(d,'sawtooth',135*p,t+.02,.16,.1*v,{bp:1150,q:5,at:.025})},
 ackV:(d,t,v,p)=>{tone(d,'sawtooth',230*p,t,.13,.12*v,{slide:200*p,bp:800,q:4,at:.02});tone(d,'sawtooth',230*p,t,.13,.07*v,{slide:200*p,bp:1700,q:5,at:.02})},
 chain:(d,t,v)=>{for(let k=0;k<10;k++){const tt=t+k*.065+Math.random()*.02;metal(d,tt,v,2400+Math.random()*900,[1,2.4],[.05,.03],{vol:.035});noiz(d,'bandpass',3000,tt,.04,.04*v,{q:4})}knock(d,t+.7,v,[90,200,420],6,.4,.3)},
 creak:(d,t,v)=>{for(let k=0;k<6;k++)tone(d,'sawtooth',150+k*12+Math.random()*20,t+k*.07,.12,.25*v,{slide:120+k*10,bp:900+k*80,q:10,at:.02});noiz(d,'lowpass',250,t,.5,.06*v,{at:.1})},
 thunder:(d,t,v)=>{noiz(d,'highpass',1500,t,.25,.3*v,{at:.002});noiz(d,'lowpass',900,t,.4,.3*v);noiz(d,'lowpass',220,t+.12,3,.45*v,{to:50,at:.15});noiz(d,'lowpass',120,t+.6,2.2,.3*v,{to:40,at:.3})},
 step:(d,t,v,p)=>{const sn=S&&S.biome==='snow',ds=S&&S.biome==='desert';if(sn){grains(d,t,v,4,.05,3000,.06);noiz(d,'lowpass',900,t,.06,.1*v)}else if(ds){noiz(d,'bandpass',2200*p,t,.07,.08*v,{q:.8})}else{noiz(d,'lowpass',420*p,t,.06,.16*v);noiz(d,'bandpass',1800*p,t,.035,.05*v,{q:1})}},
 hoof:(d,t,v,p)=>{for(const o of [0,.09,.27,.36])knock(d,t+o,v,[650*p,1250*p],9,.07,.45*(o%.27<.05?1:.7));noiz(d,'lowpass',300,t,.1,.05*v)},
 /* later ages: engines, propellers, rotors, automatic fire, shells, rockets, explosions, sirens, radio */
 engine:(d,t,v,p)=>{v*=1.2;noiz(d,'lowpass',160,t,.55,.3*v,{at:.08});for(let k=0;k<6;k++)tone(d,'sawtooth',(52+Math.random()*3)*p,t+k*.085,.09,.11*v,{lp:420,at:.01});noiz(d,'bandpass',2200,t,.5,.025*v,{q:2,at:.1})},
 prop:(d,t,v,p)=>{tone(d,'sawtooth',118*p,t,.7,.1*v,{lp:900,vib:19,at:.15});tone(d,'sawtooth',236*p,t,.7,.04*v,{lp:1600,vib:19,at:.15});noiz(d,'bandpass',700,t,.7,.05*v,{q:1.5,at:.2})},
 jet:(d,t,v,p)=>{v*=1.5;noiz(d,'bandpass',2600*p,t,.9,.14*v,{to:900,q:1.2,at:.25});noiz(d,'lowpass',300,t,.9,.16*v,{at:.3});tone(d,'sine',900*p,t,.8,.02*v,{slide:520,at:.2})},
 heli:(d,t,v,p)=>{v*=2;for(let k=0;k<5;k++){noiz(d,'lowpass',240,t+k*.11,.07,.34*v,{at:.004});noiz(d,'bandpass',1500,t+k*.11,.03,.05*v,{q:2})}tone(d,'sawtooth',88*p,t,.55,.05*v,{lp:500,at:.1})},
 mg:(d,t,v,p)=>{for(let k=0;k<4;k++){const tt=t+k*.062;noiz(d,'highpass',2000,tt,.022,.26*v,{at:.001});noiz(d,'bandpass',1000*p,tt,.07,.2*v,{to:320,q:.9});tone(d,'sine',170*p,tt,.05,.14*v,{slide:70})}},
 shell:(d,t,v,p)=>{noiz(d,'highpass',2400,t,.025,.4*v,{at:.001});noiz(d,'lowpass',900,t,.38,.55*v,{to:110,at:.002});tone(d,'sine',120*p,t,.3,.5*v,{slide:36});noiz(d,'bandpass',3000,t+.02,.25,.06*v,{to:800,q:1})},
 rocket:(d,t,v,p)=>{v*=1.8;noiz(d,'bandpass',700,t,.6,.2*v,{to:3200,q:1.4,at:.03});noiz(d,'lowpass',400,t,.25,.2*v);tone(d,'sawtooth',180*p,t,.5,.04*v,{slide:520,lp:1500,at:.03})},
 boom:(d,t,v,p)=>{noiz(d,'highpass',1800,t,.04,.35*v,{at:.001});noiz(d,'lowpass',1100,t,.7,.6*v,{to:70,at:.003});tone(d,'sine',72*p,t,.6,.55*v,{slide:28});noiz(d,'lowpass',160,t+.1,1.1,.3*v,{to:50,at:.08});grains(d,t+.15,v,6,.5,1800,.04)},
 siren:(d,t,v)=>{const c=AU.ctx;for(const dt of [0,.012]){const os=c.createOscillator(),g=c.createGain(),fl=c.createBiquadFilter();os.type='sawtooth';fl.type='lowpass';fl.frequency.value=1500;os.frequency.setValueAtTime(300,t);os.frequency.linearRampToValueAtTime(620+dt*400,t+1.3);os.frequency.linearRampToValueAtTime(330,t+2.6);os.frequency.linearRampToValueAtTime(620,t+3.8);os.frequency.linearRampToValueAtTime(260,t+5.2);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.075*v,t+.4);g.gain.setValueAtTime(.075*v,t+4.4);g.gain.linearRampToValueAtTime(.0005,t+5.3);os.connect(fl);fl.connect(g);g.connect(d);os.start(t);os.stop(t+5.4)}},
 alarm:(d,t,v)=>{for(let k=0;k<6;k++)metal(d,t+k*.22,v,1250,[1,2.76,5.4],[.3,.2,.1],{vol:.07})},
 ackR:(d,t,v,p)=>{v*=2.2;noiz(d,'bandpass',2200,t,.05,.07*v,{q:3});tone(d,'square',880*p,t+.04,.06,.035*v,{lp:2400});tone(d,'sawtooth',150*p,t+.1,.14,.16*v,{bp:1200,q:6,at:.02});noiz(d,'bandpass',2600,t+.26,.07,.06*v,{q:3})},
 whistle:(d,t,v)=>{tone(d,'sine',1180,t,.9,.05*v,{at:.06,vib:6});tone(d,'sine',1570,t,.9,.035*v,{at:.06,vib:6});noiz(d,'bandpass',3000,t,.9,.04*v,{q:1.5,at:.05})},
 click:(d,t,v)=>{tone(d,'sine',1250,t,.035,.05*v)},
 horn:(d,t,v)=>{tone(d,'sawtooth',196,t,.45,.1*v,{lp:1000,vib:4.5,at:.08});tone(d,'sawtooth',196.6,t,.45,.05*v,{lp:2200,at:.08});tone(d,'sawtooth',262,t+.48,.8,.1*v,{lp:1100,vib:4.5,at:.08});tone(d,'sawtooth',263,t+.48,.8,.05*v,{lp:2400,at:.08});noiz(d,'bandpass',900,t,.3,.02*v,{q:2})},
 fanfare:(d,t,v)=>{[[392,0,.2],[523,.2,.2],[659,.4,.2],[784,.6,.7]].forEach(([f,o,l])=>{tone(d,'sawtooth',f,t+o,l,.065*v,{lp:2200,at:.03});tone(d,'sawtooth',f*1.004,t+o,l,.03*v,{lp:3000,at:.03});tone(d,'square',f/2,t+o,l,.025*v,{lp:800,at:.03})})},
 win:(d,t,v)=>{[[392,0],[523,.25],[659,.5],[784,.75],[1047,1.1]].forEach(([f,o],i)=>{tone(d,'sawtooth',f,t+o,i===4?1.6:.3,.07*v,{lp:2200,at:.03,vib:i===4?5:0});tone(d,'sawtooth',f*1.005,t+o,i===4?1.6:.3,.03*v,{lp:3000,at:.03})})},
 lose:(d,t,v)=>{[[294,0],[262,.4],[220,.8],[147,1.3]].forEach(([f,o],i)=>tone(d,'sawtooth',f,t+o,i===3?1.8:.45,.07*v,{lp:900,at:.05}))}};
const GAP={engine:.5,prop:.6,jet:.8,heli:.5,mg:.16,shell:.2,rocket:.25,boom:.22,siren:6,alarm:2,ackR:.25,whistle:3,gun:.07,cannon:.25,step:.09,hoof:.25,thunder:3,chain:.6,creak:.6,clang:.07,thud:.1,bow:.08,sling:.2,chop:.22,mine:.22,hammer:.18,die:.12,crash:.5,built:.4,ready:.3,ackS:.25,ackV:.25,click:.06,horn:2,fanfare:1,win:1,lose:1};
function sfx(name,x,y){if(name==='ackS'&&typeof viewPhase==='function'&&S&&viewPhase()>=7)name='ackR';if(!SFX[name]||!AU.ctx||!AU.set.sfx||!running&&name!=='win'&&name!=='lose'&&name!=='click')return;const c=AU.ctx,t=c.currentTime;if((AU.last[name]||0)+GAP[name]>t)return;let v=1;
 if(x!=null){const p=PJ(x,y,0),sx=(p[0]-cam.x)*cam.z,sy=(p[1]-cam.y)*cam.z;if(sx<-80||sy<-80||sx>VW+80||sy>VH+80)return;v=clamp(cam.z,.45,1.15);const dx=sx/VW-.5;v*=1-Math.abs(dx)*.3}
 if(AU.voices>14)return;AU.last[name]=t;AU.voices++;setTimeout(()=>AU.voices--,250);let dest=AU.sfxG;
 try{if(x!=null&&c.createStereoPanner){const p=PJ(x,y,0),sx=(p[0]-cam.x)*cam.z/VW-.5,sy=(p[1]-cam.y)*cam.z/VH-.5;const inp=c.createGain(),lp=c.createBiquadFilter(),pn=c.createStereoPanner();lp.type='lowpass';lp.frequency.value=clamp(2200+15000*clamp((cam.z-.45)/.8,0,1)*(1-Math.min(1,Math.hypot(sx,sy))*.7),1500,18000);pn.pan.value=clamp(sx*1.5,-.85,.85);inp.connect(lp);lp.connect(pn);pn.connect(AU.sfxG);if(AU.rev){const sd=c.createGain();sd.gain.value=.35+.4*clamp(1-cam.z,0,1);pn.connect(sd);sd.connect(AU.rev);setTimeout(()=>{try{sd.disconnect()}catch(e){}},4000)}dest=inp;setTimeout(()=>{try{inp.disconnect();lp.disconnect();pn.disconnect()}catch(e){}},4000)}else if(AU.rev){const inp=c.createGain(),sd=c.createGain();sd.gain.value=.25;inp.connect(AU.sfxG);inp.connect(sd);sd.connect(AU.rev);dest=inp;setTimeout(()=>{try{inp.disconnect();sd.disconnect()}catch(e){}},4000)}}catch(e){dest=AU.sfxG}
 SFX[name](dest,t+.005,v,.92+Math.random()*.16)}
/* work sounds, called from the game tick */
function stepSfx(u){if(!AU.ctx||!AU.set.sfx||!u.mv)return;u.stT=(u.stT||Math.random()*.5)-DT;if(u.stT>0)return;const D=ud(u),cav=D.tag==='cav';if(u.air){u.stT=.75;sfx(u.type==='heli'?'heli':u.type==='fighter'||D.jet?'jet':'prop',u.x,u.y);return}if(D.ph>=7&&(D.tag==='sie'||D.legs===false||u.type==='armcar')&&u.type!=='mgun'){u.stT=.62;sfx('engine',u.x,u.y);return}u.stT=cav?.75:.42+Math.random()*.1;if(Math.random()<.5)sfx(cav?'hoof':'step',u.x,u.y)}
function workSfx(u){if(!AU.ctx||!AU.set.sfx)return;u.wsT=(u.wsT||Math.random())-DT;if(u.wsT>0)return;u.wsT=.75+Math.random()*.3;const t=u.task;if(!t)return;
 if(t.k==='build')sfx('hammer',u.x,u.y);else if(t.k==='gather'){const r=t.rt;sfx(r===1?'chop':r===2||r===3?'mine':null,u.x,u.y)}}
/* music (v134): one fighting theme for the whole game, in D minor. War drums carry it and the band changes with the age:
   horns and lyre, then trumpets and harpsichord, then a marching band, then strings over a driving bass. */
const SCALE=[0,2,3,5,7,8,10],ROOTS=[0,5,3,4,0,5,4,0];
/* the theme, bar by bar: step -> [degree, length in steps] */
const THEME=[{0:[0,3],3:[0,1],4:[4,4]},{0:[5,2],2:[4,2],4:[2,4]},{0:[3,3],3:[2,1],4:[1,2],6:[0,2]},{0:[1,4],4:[-3,4]},{0:[0,3],3:[0,1],4:[4,4]},{0:[7,3],3:[6,1],4:[5,2],6:[4,2]},{0:[5,2],2:[4,2],4:[2,2],6:[1,2]},{0:[0,8]}];
const nf=(deg,oct)=>{const o=Math.floor(deg/7);const s=SCALE[((deg%7)+7)%7];return 146.83*Math.pow(2,(s+12*(o+oct))/12)};
function pluck(t,f,vol,len=.9){tone(AU.musG,'triangle',f,t,len,vol,{lp:2400,at:.003});tone(AU.musG,'sine',f*2,t,len*.5,vol*.35,{at:.002});tone(AU.musG,'square',f,t,.05,vol*.12,{lp:1800})}
function warDrum(t,v){noiz(AU.musG,'lowpass',240,t,.22,v);tone(AU.musG,'sine',86,t,.24,v*.8,{slide:38})}
function musLead(era,f,t,d,v){if(era===0){tone(AU.musG,'sawtooth',f,t,d,v,{lp:1100,at:.06});tone(AU.musG,'sawtooth',f*.5,t,d,v*.6,{lp:700,at:.08})}
 else if(era===1){tone(AU.musG,'sawtooth',f*2,t,d,v*.8,{lp:2600,at:.02,vib:5});tone(AU.musG,'sawtooth',f,t,d,v*.6,{lp:1400,at:.04})}
 else if(era===2){tone(AU.musG,'sawtooth',f*2,t,d,v*.7,{lp:2300,at:.03,vib:5.5});tone(AU.musG,'sawtooth',f*2.008,t,d,v*.35,{lp:3200,at:.03});tone(AU.musG,'square',f,t,d,v*.35,{lp:900,at:.03})}
 else{tone(AU.musG,'sawtooth',f,t,d,v,{lp:1500,at:.09,vib:5});tone(AU.musG,'sawtooth',f*2.006,t,d,v*.45,{lp:2200,at:.1,vib:5});tone(AU.musG,'sawtooth',f*.5,t,d,v*.5,{lp:800,at:.1})}}
function musTick(until,force){const c=AU.ctx;const off=typeof until==='number';if(!c||(!off&&(!AU.set.music||document.hidden)))return;const M=AU.mus;let war,era;
 if(off){war=!!force.war;era=force.era|0}else{const lv=musEdge(c.currentTime+.05);war=lv>=2||!!(running&&typeof lastAtk!=='undefined'&&lastAtk&&S&&S.t-lastAtk.t<25);
  const vp=running&&S&&typeof viewPhase==='function'?viewPhase():0;era=vp>=8?3:vp>=6?2:vp>=4?1:0}
 const beat=(war?.46:.56)*(era===2?.92:1),end=off?until:c.currentTime+.6;while(M.next<end){const t=M.next,st=M.step%8,bar=M.bar%8,r=ROOTS[bar],ch=[r,r+2,r+4];
  /* the ground under everything: a low fifth, held for the bar */
  if(st===0){tone(AU.musG,'sawtooth',nf(r,-2),t,beat*4.1,.024,{lp:320,at:.3});tone(AU.musG,'triangle',nf(r+4,-2),t,beat*4.1,.014,{lp:500,at:.4});if(era===3)for(const k of ch)tone(AU.musG,'sawtooth',nf(k,0),t,beat*4.1,.008,{lp:1200,at:.6,vib:5})}
  /* war drums: DUM . . DUM DUM . . . and more of them in a battle */
  if(st===0||st===3||st===4)warDrum(t,st===0?(war?.2:.14):(war?.15:.1));else if(war&&(st===6||st===7))warDrum(t,.1);
  if(st===2||st===6||(war&&st%2===1))noiz(AU.musG,'bandpass',2400,t,.05,war?.05:.035,{q:3});
  if(era>=2){if(st===2||st===6||st===5)noiz(AU.musG,'bandpass',1900,t,.07,era===2?.05:.04,{q:1.2});if(st===7&&bar%2===1)for(let k=1;k<4;k++)noiz(AU.musG,'bandpass',1900,t+k*beat/8,.04,.03,{q:1.2})}
  /* the middle of the band */
  if(era===2){if(st%4===0)tone(AU.musG,'square',nf(ch[st===0?0:2],-2),t,beat*.9,.04,{lp:420,at:.02});else if(st%2===0)for(const k of ch)tone(AU.musG,'sawtooth',nf(k,0),t,beat*.4,.011,{lp:1500,at:.02})}
  else if(era===3)tone(AU.musG,'triangle',nf(st%4===3?r+4:r,-1),t,beat*.4,st%2?.026:.04,{lp:800,at:.004});
  else if(st%2===0||(war&&st!==7)){const pick=[r,r+4,r+2,r+4,r+7,r+4,r+2,r+4][st];if(era===1){const f=nf(pick,0),vv=st===0?.028:.018;tone(AU.musG,'sawtooth',f,t,.45,vv,{lp:4800,at:.002});tone(AU.musG,'square',f*2,t,.2,vv*.3,{lp:6000,at:.002})}else pluck(t,nf(pick,0),st===0?.042:.028,.7)}
  /* the theme: every other time round in peace, always in a battle */
  if(war||M.phrase%2===1){const n=THEME[bar][st];if(n)musLead(era,nf(n[0],0),t,n[1]*beat/2*.95,war?.034:.027)}
  else if(st===0&&bar%4===0)musLead(era,nf(0,0),t,beat*1.8,.016);
  M.next+=beat/2;M.step++;if(M.step%8===0){M.bar++;if(M.bar%8===0)M.phrase++}}}
/* test hook: render the music to samples without playing it. era 0-3, war true/false */
window.__musTest=async(secs,era,war)=>{const sr=22050,c=new OfflineAudioContext(1,sr*secs,sr),save=AU.ctx,sn=AU.noise,sg=AU.musG,sm=AU.mus;const nb=c.createBuffer(1,sr,sr),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 AU.ctx=c;AU.noise=nb;AU.musG=c.createGain();AU.musG.gain.value=.55;AU.musG.connect(c.destination);AU.mus={next:.1,bar:0,step:0,timer:0,deg:0,phrase:1};/* the live sound state is put back before the wait, so nothing else ever sees the offline one */try{musTick(secs-.5,{era,war})}finally{AU.ctx=save;AU.noise=sn;AU.musG=sg;AU.mus=sm}const buf=await c.startRendering();
 const a=buf.getChannelData(0);let pk=0;for(let i=0;i<a.length;i++)pk=Math.max(pk,Math.abs(a[i]));return {pk,sr,a:Array.from(a,x=>Math.round(x*32767))}};
window.__sfxTest=async()=>{const out={};const save=AU.ctx,sn=AU.noise;for(const k of Object.keys(SFX)){const c=new OfflineAudioContext(1,44100*3,44100);AU.ctx=c;const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.noise=nb;
 try{SFX[k](c.destination,0.01,1,1);const buf=await c.startRendering();const a=buf.getChannelData(0);let pk=0,ss=0,last=0;for(let i=0;i<a.length;i++){const q=Math.abs(a[i]);if(q>pk)pk=q;ss+=a[i]*a[i];if(q>.003)last=i}out[k]=[+pk.toFixed(2),+Math.sqrt(ss/a.length).toFixed(3),+(last/44100).toFixed(2)]}catch(e){out[k]='ERR '+e.message}}AU.ctx=save;AU.noise=sn;return out};
