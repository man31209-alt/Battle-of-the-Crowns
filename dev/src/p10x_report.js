/* ---------- stars, medals and the honour roll on the end-of-game report ---------- */
let STARS={};try{STARS=JSON.parse(localStorage.getItem('boc-stars')||'{}')}catch(e){}
// par times in minutes for the second star; missions with a clock use 70% of it
const PAR={c3:18,c4:25,c5:35,k3:22,k4:30,k5:40};
const starTxt=id=>{const s=STARS[id];return s?`<span style="color:#f2cf6a;letter-spacing:1px">${'★'.repeat(s.s)}${'☆'.repeat(3-s.s)}</span>`:(missDone[id]?'<span style="color:#f2cf6a">★☆☆</span>':'')};
const starTotal=()=>Object.values(STARS).reduce((a,s)=>a+(s.s||0),0);
function starScore(){const m=S.mission,p=P[0],held=m.id==='k2'||m.id==='hold';/* missions where you must last the whole time cannot be won early */const par=PAR[m.id]?PAR[m.id]*60:m.end?m.end*.7:20*60,quick=held?p.st.lost<=20:S.t<=par,cap=m.n0?Math.max(2,Math.floor(m.n0/3)):(held?10:12),few=p.st.lost<=cap;
 return {s:1+(quick?1:0)+(few?1:0),rows:[['Victory',true],[held?'Lost 20 units or fewer':'Finished within '+Math.round(par/60)+' minutes',quick],['Lost '+cap+' units or fewer',few]]}}
function medals(win){const p=P[0],st=p.st,out=[],t=S.t/60,add=(ic,n,d)=>out.push([ic,n,d]);
 if(win&&t<15)add('⚡','Lightning War','Won in under 15 minutes');if(t>=60)add('⏳','The Long War','Fought for more than an hour');
 if(st.kills>=20&&st.kills>=3*Math.max(1,st.lost))add('🛡','Iron Discipline','Three enemies fell for every soldier lost');if(win&&st.lost<5)add('🕊','Scarcely a Scratch','Won with fewer than five losses');
 if(st.razed>=20)add('🔥','Conqueror','Razed '+st.razed+' buildings');if((st.captured||0)>=3)add('🏳','Captor','Captured '+st.captured+' buildings');
 if(P.every(q=>q.i===0||Math.floor(q.st.gath)<=Math.floor(st.gath))&&P.length>1&&st.gath>3000)add('🌾','Richest Realm','Gathered the most of anyone');
 if((st.rail||0)>=1000)add('🚂','Railway Baron','Earned '+Math.round(st.rail)+' gold by train');if(p.phase>=9)add('🚀','Modern Power','Reached the Modern age');
 const ch=units.filter(u=>u.o===0&&!u.dead&&(u.rank||0)>=3).length;if(ch>=3)add('🎖','Old Guard',ch+' top-rank veterans still standing');return out}
function honourRoll(){return units.filter(u=>u.o===0&&!u.dead&&u.vn&&(u.kills||0)>0).sort((a,b)=>(b.kills||0)-(a.kills||0)).slice(0,5)}
function reportHook(win){replayHook();let box=$('#endRep');if(!box){box=document.createElement('div');box.id='endRep';const st=$('#endStats');st.parentNode.insertBefore(box,$('#chartTabs'))}let h='';if(!S||S.spectate||S.editor){box.innerHTML='';return}
 if(win&&S.mission&&MISS.some(m=>m.id===S.mission.id)){const sc=starScore(),old=STARS[S.mission.id];if(!old||sc.s>old.s||(sc.s===old.s&&S.t<old.t)){STARS[S.mission.id]={s:Math.max(sc.s,old?old.s:0),t:Math.floor(S.t)};try{localStorage.setItem('boc-stars',JSON.stringify(STARS))}catch(e){}}
  h+=`<div style="text-align:center;font-size:30px;color:#f2cf6a;letter-spacing:6px;margin:2px 0">${'★'.repeat(sc.s)}<span style="opacity:.35">${'★'.repeat(3-sc.s)}</span></div><div class="sub" style="text-align:center">${sc.rows.map(r=>(r[1]?'✅ ':'▫️ ')+r[0]).join(' &nbsp; ')}</div>`;
  const ci=typeof CAMP2!=='undefined'?CAMP2.findIndex(c=>c.id===S.mission.id):-1;if(ci>=0){const g=guardSave(ci);if(g.length)h+=`<div class="sub" style="text-align:center;margin-top:4px">🎖 <b>The Old Guard</b> marches on to the next chapter: ${g.map(x=>x.vn).join(', ')}</div>`}}
 const md=medals(win);if(md.length)h+=`<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0">${md.map(m=>`<div style="border:1.5px solid var(--edge);border-radius:9px;padding:5px 9px;background:#0004;text-align:center;min-width:104px"><div style="font-size:20px">${m[0]}</div><b style="color:var(--gold);font-size:13px">${m[1]}</b><div style="font-size:11px;color:var(--dim)">${m[2]}</div></div>`).join('')}</div>`;
 const hr=honourRoll();if(hr.length)h+=`<div class="sub" style="margin:4px 0 8px"><b style="color:var(--gold)">Honour roll</b> · ${hr.map(u=>`${vetName(u)} (${ud(u).n}, ${u.kills} kill${u.kills===1?'':'s'})`).join(' · ')}</div>`;
 box.innerHTML=h}
// marks on the timeline where you reached each new age
function chartAges(g,w,h,H0,n){if(!H0[0]||!H0[0][0]||H0[0][0][4]==null)return;let last=H0[0][0][4];g.save();g.font='700 10px Alegreya Sans,sans-serif';g.textAlign='center';for(let i=1;i<n;i++){const ph=H0[i][0]?H0[i][0][4]:last;if(ph>last){const x=6+(w-12)*i/(n-1);g.strokeStyle='#f2cf6a88';g.setLineDash([3,3]);g.beginPath();g.moveTo(x,16);g.lineTo(x,h-8);g.stroke();g.setLineDash([]);g.fillStyle='#f2cf6a';g.fillText(PHASE[ph]||'',clamp(x,30,w-30),26+(ph%2)*11);last=ph}}g.restore()}
