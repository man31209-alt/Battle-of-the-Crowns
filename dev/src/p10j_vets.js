
/* ---------- veteran units: ranks, names, kill tallies ---------- */
const VNAMES={english:['Aldric','Edmund','Godwin','Osric','Wystan','Leofric','Hugh','Ralf','Thomas','Walter'],french:['Gauthier','Renaud','Thibaut','Amaury','Bertrand','Guillaume','Hugues','Roland'],germans:['Konrad','Ulrich','Dietrich','Gottfried','Heinrich','Lothar','Rupert','Wolfram'],
 castilians:['Rodrigo','Alvar','Diego','Sancho','Fernán','Gonzalo','Íñigo','Pelayo'],byzantines:['Basil','Nikephoros','Leo','Theodore','Bardas','Isaac','Andronikos','Michael'],saracens:['Yusuf','Tariq','Khalid','Usama','Saif','Rashid','Faris','Zaid'],
 vikings:['Bjorn','Ragnar','Halvard','Sigurd','Eirik','Ulf','Torstein','Harald'],celts:['Brennus','Cathal','Fergus','Niall','Conall','Bran','Ewan','Donal'],japanese:['Takeshi','Masashige','Yoshitsune','Kagetora','Nobuyuki','Tadakatsu','Hideo','Kenshin'],
 chinese:['Wei','Zhao','Yue','Liang','Guan','Han','Feng','Jun'],mongols:['Temur','Batu','Subutai','Jebe','Arslan','Bor','Khasar','Chagan'],scots:['Angus','Duncan','Malcolm','Hamish','Ruaridh','Callum','Fergus','Iain'],
 poles:['Bolesław','Kazimierz','Mieszko','Zbigniew','Jarosław','Władysław','Przemysł','Sobiesław'],rus:['Yaroslav','Svyatoslav','Vsevolod','Mstislav','Dobrynya','Ilya','Oleg','Igor'],ottomans:['Osman','Orhan','Murad','Bayezid','Mehmed','Selim','Kemal','Turgut'],
 persians:['Rostam','Kaveh','Arash','Bahram','Darius','Kourosh','Babak','Mehrdad'],koreans:['Gwanggaeto','Eulji','Yi Sun','Gang Gam','Kim Yu','Seo Hui','Choe Young','Gyebaek'],malians:['Sundiata','Mansa','Fakoli','Tiramakhan','Kankan','Sumanguru','Bala','Sakura'],
 ethiopians:['Yekuno','Amda','Zara','Gebre','Tewodros','Lalibela','Dawit','Yohannes']};
const VEPI=['the Bold','the Unbroken','Ironhand','the Fearless','Lionheart','the Grim','Stormblade','the Wall','Oathkeeper','the Red'];
const RANKS=['','Veteran','Elite','Champion'],RANKXP=[0,60,160,320];
function vetName(u){if(!u.vn)return '';return RANKS[u.rank||1]+' '+u.vn+(u.rank>=3&&u.ve?' '+u.ve:'')}
function promote(u,r){if(!u.vn){const pool=VNAMES[P[u.o].civ]||VNAMES.english;u.vn=pool[(u.id*7+r)%pool.length]}if(r>=3&&!u.ve)u.ve=VEPI[(u.id*3)%VEPI.length];
 if(u.o===0){toast(`${U[u.type].n} ${u.vn} is promoted to ${RANKS[r]}${r>=3?': '+vetName(u)+'!':'.'}`,'good',{x:u.x,y:u.y});sfx('fanfare')}}
function vetDeath(u){if(!u.vn||u.o!==0)return;toast(`${vetName(u)} has fallen after ${u.kills||0} kill${u.kills===1?'':'s'}.`,'bad',{x:u.x,y:u.y});if(typeof chron==='function')chron(`${vetName(u)} fell in battle after ${u.kills||0} kills.`)}
function noteKill(a){if(!a||a.k!=='u')return;a.kills=(a.kills||0)+1;if(a.o===0&&a.vn&&(!CAREER.champ||a.kills>CAREER.champ.k)){CAREER.champ={n:vetName(a),k:a.kills,u:U[a.type].n,civ:P[0].civN}}}
