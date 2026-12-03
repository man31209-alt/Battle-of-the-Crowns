
/* ---------- veteran units: ranks, names, kill tallies ---------- */
const VNAMES={english:['Aldric','Edmund','Godwin','Osric','Wystan','Leofric','Hugh','Ralf','Thomas','Walter'],french:['Gauthier','Renaud','Thibaut','Amaury','Bertrand','Guillaume','Hugues','Roland'],germans:['Konrad','Ulrich','Dietrich','Gottfried','Heinrich','Lothar','Rupert','Wolfram'],
 castilians:['Rodrigo','Alvar','Diego','Sancho','Fernán','Gonzalo','Íñigo','Pelayo'],byzantines:['Basil','Nikephoros','Leo','Theodore','Bardas','Isaac','Andronikos','Michael'],saracens:['Yusuf','Tariq','Khalid','Usama','Saif','Rashid','Faris','Zaid'],
 vikings:['Bjorn','Ragnar','Halvard','Sigurd','Eirik','Ulf','Torstein','Harald'],celts:['Brennus','Cathal','Fergus','Niall','Conall','Bran','Ewan','Donal'],japanese:['Takeshi','Masashige','Yoshitsune','Kagetora','Nobuyuki','Tadakatsu','Hideo','Kenshin'],
 chinese:['Wei','Zhao','Yue','Liang','Guan','Han','Feng','Jun'],mongols:['Temur','Batu','Subutai','Jebe','Arslan','Bor','Khasar','Chagan'],scots:['Angus','Duncan','Malcolm','Hamish','Ruaridh','Callum','Fergus','Iain'],
 poles:['Bolesław','Kazimierz','Mieszko','Zbigniew','Jarosław','Władysław','Przemysł','Sobiesław'],rus:['Yaroslav','Svyatoslav','Vsevolod','Mstislav','Dobrynya','Ilya','Oleg','Igor'],ottomans:['Osman','Orhan','Murad','Bayezid','Mehmed','Selim','Kemal','Turgut'],
 persians:['Rostam','Kaveh','Arash','Bahram','Darius','Kourosh','Babak','Mehrdad'],koreans:['Gwanggaeto','Eulji','Yi Sun','Gang Gam','Kim Yu','Seo Hui','Choe Young','Gyebaek'],malians:['Sundiata','Mansa','Fakoli','Tiramakhan','Kankan','Sumanguru','Bala','Sakura'],
 ethiopians:['Yekuno','Amda','Zara','Gebre','Tewodros','Lalibela','Dawit','Yohannes']};
const VEPI=['the Bold','the Unbroken','Ironhand','the Fearless','Lionheart','the Grim','Stormblade','the Wall','Oathkeeper','the Red'];
const VEPI2=['the Bold','the Unbroken','Ironside','the Fearless','Lionheart','the Grim','the Steady','the Wall','Old Reliable','the Ace'];
/* later ages: period first names and army ranks */
const VNAMES2={english:['Arthur','George','Harold','Albert','Frederick','Stanley','Walter','Edward'],french:['Marcel','Lucien','Henri','Émile','Gaston','Pierre','René','Jules'],germans:['Friedrich','Wilhelm','Otto','Karl','Ernst','Hermann','Ludwig','Paul'],
 castilians:['Manuel','Francisco','Antonio','Ramón','Joaquín','Emilio','Vicente','Rafael'],byzantines:['Nikolaos','Georgios','Dimitrios','Ioannis','Konstantinos','Spyros','Petros','Andreas'],saracens:['Ahmad','Mahmud','Hassan','Ibrahim','Mustafa','Omar','Jamal','Karim'],
 vikings:['Lars','Erik','Nils','Anders','Olaf','Gustav','Sven','Knut'],celts:['Seán','Pádraig','Liam','Cormac','Declan','Eamon','Brendan','Kieran'],japanese:['Hiroshi','Kenji','Takeo','Isamu','Saburo','Minoru','Shigeru','Tadashi'],
 chinese:['Wei','Jian','Ming','Hai','Guo','Zhi','Ping','Bao'],mongols:['Bat','Ganbold','Dorj','Sukh','Tömör','Bayar','Erdene','Naran'],scots:['Alasdair','Hamish','Douglas','Gordon','Ewan','Fraser','Murdo','Angus'],
 poles:['Stanisław','Józef','Tadeusz','Jan','Władysław','Kazimierz','Henryk','Zygmunt'],rus:['Ivan','Dmitri','Nikolai','Alexei','Sergei','Pavel','Mikhail','Grigori'],ottomans:['Mustafa','İsmet','Kâzım','Fevzi','Ali','Hüseyin','Cemal','Refik'],
 persians:['Reza','Ali','Hossein','Mohammad','Dariush','Jamshid','Farhad','Bijan'],koreans:['Min-ho','Sung','Jin','Hyun','Dong','Yong','Chul','Tae'],malians:['Modibo','Moussa','Amadou','Seydou','Bakary','Ibrahim','Oumar','Souleymane'],
 ethiopians:['Haile','Tekle','Mengistu','Abebe','Kebede','Desta','Girma','Tesfaye']};
const RANKS2=['','Corporal','Sergeant','Captain'];
const rankN=u=>(P[u.o]&&P[u.o].phase>=6?RANKS2:RANKS)[u.rank||1];
const RANKS=['','Veteran','Elite','Champion'],RANKXP=[0,60,160,320];
function vetName(u){if(!u.vn)return '';return rankN(u)+' '+u.vn+(u.rank>=3&&u.ve?' '+u.ve:'')}
function promote(u,r){if(!u.vn){const pool=(P[u.o].phase>=6?VNAMES2:VNAMES)[P[u.o].civ]||VNAMES.english;u.vn=pool[(u.id*7+r)%pool.length]}if(r>=3&&!u.ve){const ep=P[u.o].phase>=6?VEPI2:VEPI;u.ve=ep[(u.id*3)%ep.length]}
 /* at most one promotion notice every few seconds (champions always announce), so a big battle does not bury the screen */
 if(u.o===0&&(r>=3||!(promote.t>S.t)||promote.t>S.t+30)){promote.t=S.t+6;const d=U[u.type],veh=d.tag==='sie'||d.air||d.nav;toast(veh?`${d.n} crew under ${u.vn} is promoted to ${(P[u.o].phase>=6?RANKS2:RANKS)[r]}${r>=3?': '+vetName(u)+'!':'.'}`:`${d.n} ${u.vn} is promoted to ${(P[u.o].phase>=6?RANKS2:RANKS)[r]}${r>=3?': '+vetName(u)+'!':'.'}`,'good',{x:u.x,y:u.y});sfx('fanfare')}}
function vetDeath(u){if(!u.vn||u.o!==0)return;if((u.rank||1)>=3||!(vetDeath.t>S.t)||vetDeath.t>S.t+30){vetDeath.t=S.t+8;toast(`${vetName(u)} has fallen${u.kills>0?' after '+u.kills+' kill'+(u.kills===1?'':'s'):''}.`,'bad',{x:u.x,y:u.y})}if(typeof chron==='function')chron(`${vetName(u)} fell in battle after ${u.kills||0} kills.`)}
function noteKill(a){if(!a||a.k!=='u')return;a.kills=(a.kills||0)+1;if(a.o===0&&a.vn&&(!CAREER.champ||a.kills>CAREER.champ.k)){CAREER.champ={n:vetName(a),k:a.kills,u:U[a.type].n,civ:P[0].civN}}}
