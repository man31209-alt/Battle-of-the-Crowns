let sprNew=0;const SPR_MAX=5;
/* ---------- unit drawing (people & horses) ---------- */
const SKIN=['#e8bd96','#c18c62','#8a573a'],HAIR=['#5a3a22','#2a1c12','#8a5a2a','#1a1410'];
function seg2(g,x0,y0,x1,y1,w,col){g.lineCap='round';g.strokeStyle=shade(col,-.42);g.lineWidth=w+.6;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
 const nx=-(y1-y0),ny=(x1-x0),l=Math.hypot(nx,ny)||1,ox=nx/l*w*.22,oy=ny/l*w*.22;const sx=ox<0||oy<0?1:-1;
 g.strokeStyle=shade(col,.32);g.globalAlpha=.75;g.lineWidth=w*.32;g.beginPath();g.moveTo(x0-Math.abs(ox)*.9,y0-Math.abs(oy)*.4);g.lineTo(x1-Math.abs(ox)*.9,y1-Math.abs(oy)*.4);g.stroke();
 g.strokeStyle=shade(col,-.3);g.globalAlpha=.5;g.lineWidth=w*.3;g.beginPath();g.moveTo(x0+Math.abs(ox),y0+Math.abs(oy)*.4);g.lineTo(x1+Math.abs(ox),y1+Math.abs(oy)*.4);g.stroke();g.globalAlpha=1}
function limb(g,x0,y0,a1,l1,a2,l2,w,col,col2){const x1=x0+Math.sin(a1)*l1,y1=y0+Math.cos(a1)*l1,x2=x1+Math.sin(a1+a2)*l2,y2=y1+Math.cos(a1+a2)*l2;
 if(w>0){seg2(g,x0,y0,x1,y1,w,col);seg2(g,x1,y1,x2,y2,w*.84,col2||col)}return[x2,y2,Math.atan2(x2-x1,y2-y1),x1,y1]}
function grad(g,x0,x1,c){const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,shade(c,.26));gr.addColorStop(.45,c);gr.addColorStop(1,shade(c,-.36));return gr}
function hand(g,x,y,sk){g.fillStyle=sk;g.beginPath();g.ellipse(x,y,.85,1,0,0,7);g.fill();g.strokeStyle=shade(sk,-.4);g.lineWidth=.35;g.stroke()}
function shoe(g,x,y,col){g.fillStyle=col;g.beginPath();g.moveTo(x-1.2,y-1.6);g.quadraticCurveTo(x+2.6,y-1.8,x+2.7,y-.3);g.lineTo(x-1.3,y-.1);g.closePath();g.fill();g.fillStyle='#120b06';g.fillRect(x-1.3,y-.45,4,.5);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-.6,y-1.55,1.8,.4)}
function weapon(g,k,h,col){const [x,y,a]=h;g.save();g.translate(x,y);g.rotate(-a);g.lineCap='round';
 const steel=(x0,y0,x1,y1,w)=>{g.strokeStyle='#6f767e';g.lineWidth=w+.5;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle='#e6eaee';g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=w*.3;g.beginPath();g.moveTo(x0-.25,y0);g.lineTo(x1-.25,y1);g.stroke()};
 const wood=(x0,y0,x1,y1,w)=>{g.strokeStyle='#3e2a18';g.lineWidth=w+.45;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle='#8a6440';g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
 switch(k){
 case 'sword':wood(0,-1,0,1.4,1.1);g.fillStyle='#c9a24a';g.beginPath();g.arc(0,-1.4,.6,0,7);g.fill();g.strokeStyle='#8a8f96';g.lineWidth=1.1;g.beginPath();g.moveTo(-2,1.6);g.lineTo(2,1.6);g.stroke();steel(0,1.9,0,10.5,1);g.fillStyle='#e6eaee';g.beginPath();g.moveTo(-.5,10.4);g.lineTo(0,11.8);g.lineTo(.5,10.4);g.fill();break;
 case 'bigsword':wood(0,-3,0,2,1.2);g.strokeStyle='#8a8f96';g.lineWidth=1.3;g.beginPath();g.moveTo(-2.8,2.1);g.lineTo(2.8,2.1);g.stroke();steel(0,2.4,0,14,1.3);break;
 case 'axe':wood(0,-2,0,9.5,1.05);g.fillStyle='#9aa1a8';g.beginPath();g.moveTo(-.4,6.4);g.lineTo(-3.9,5.4);g.quadraticCurveTo(-4.9,7.9,-3.9,10.6);g.lineTo(-.4,9.2);g.fill();g.strokeStyle='#e8ecef';g.lineWidth=.5;g.beginPath();g.moveTo(-3.9,5.6);g.quadraticCurveTo(-4.7,8,-3.9,10.4);g.stroke();break;
 case 'pick':wood(0,-2,0,9,1.05);g.strokeStyle='#5f666d';g.lineWidth=1.6;g.beginPath();g.moveTo(-4.6,7.3);g.quadraticCurveTo(0,10.6,4.6,7.3);g.stroke();g.strokeStyle='#c8cdd2';g.lineWidth=.6;g.beginPath();g.moveTo(-4.4,7.1);g.quadraticCurveTo(0,10,4.4,7.1);g.stroke();break;
 case 'ham':wood(0,-1,0,7,1.05);g.fillStyle='#7a8087';g.fillRect(-2.6,6.2,5.2,2.6);g.fillStyle='#b9bec4';g.fillRect(-2.6,6.2,5.2,.8);break;
 case 'hoe':wood(0,-5,0,10,1);g.fillStyle='#8a9096';g.fillRect(-.6,9.5,3.6,1.6);break;
 case 'basket':g.fillStyle='#9c7440';g.beginPath();g.ellipse(0,2.6,3.1,2.3,0,0,7);g.fill();g.strokeStyle='#c49a5a';g.lineWidth=.45;for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(k,1);g.lineTo(k*1.1,4.6);g.stroke()}g.strokeStyle='#5a3e1c';g.lineWidth=.6;g.beginPath();g.ellipse(0,2.6,3.1,2.3,0,0,7);g.stroke();
  for(const [bx,by,c] of [[-1.2,1.2,'#b02a40'],[.2,.8,'#d23a50'],[1.3,1.3,'#9a1f35']]){g.fillStyle=c;g.beginPath();g.arc(bx,by,.95,0,7);g.fill()}g.fillStyle='rgba(255,255,255,.5)';g.fillRect(.1,.4,.4,.4);break;
 case 'spear':wood(0,-9,0,15,1.05);g.fillStyle='#6f767e';g.beginPath();g.moveTo(0,20);g.lineTo(-1.5,15);g.lineTo(1.5,15);g.fill();g.fillStyle='#eef1f4';g.beginPath();g.moveTo(0,19.4);g.lineTo(-.9,15.3);g.lineTo(0,15.3);g.fill();break;
 case 'katana':g.strokeStyle='#1a1a1a';g.lineWidth=1.3;g.beginPath();g.moveTo(0,-2);g.lineTo(0,1.6);g.stroke();g.fillStyle='#c9a24a';g.fillRect(-1.4,1.4,2.8,.6);g.strokeStyle='#eef1f4';g.lineWidth=1;g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(.8,7,0,12.5);g.stroke();break;
 case 'axe2':wood(0,-1,0,9.5,1.1);g.fillStyle='#9aa1a8';g.beginPath();g.moveTo(-.4,5.6);g.quadraticCurveTo(-5.4,5,-4.6,11.4);g.lineTo(-.4,9.6);g.fill();g.strokeStyle='#e8ecef';g.lineWidth=.5;g.beginPath();g.moveTo(-4.4,6.4);g.quadraticCurveTo(-5.2,9,-4.5,11.2);g.stroke();break;
 case 'javelin':wood(0,-6,0,12,.9);g.fillStyle='#dfe3e7';g.beginPath();g.moveTo(0,15);g.lineTo(-.9,12);g.lineTo(.9,12);g.fill();break;
 case 'staff':wood(0,-9,0,11,1);g.fillStyle='#e8c15a';g.beginPath();g.arc(0,-9.6,1,0,7);g.fill();break;
 case 'lance':wood(0,-7,0,22,1.3);g.fillStyle='#e6eaee';g.beginPath();g.moveTo(0,25);g.lineTo(-1.2,21.5);g.lineTo(1.2,21.5);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(.6,19.5);g.quadraticCurveTo(3,18.8,5.2,16.4);g.lineTo(.6,15.6);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.fillRect(.6,15.8,1.4,3);break}
 g.restore()}
function face_(g,hx,hy,sk,o){const {fem,hair,beard,hat}=o;
 g.fillStyle=shade(sk,-.18);g.beginPath();g.moveTo(hx-1,hy+1.4);g.lineTo(hx+.8,hy+1.6);g.lineTo(hx+.7,hy+3.4);g.lineTo(hx-1,hy+3.4);g.fill();
 const gr=g.createRadialGradient(hx+.4,hy-.8,.3,hx,hy,2.6);gr.addColorStop(0,shade(sk,.18));gr.addColorStop(.7,sk);gr.addColorStop(1,shade(sk,-.3));g.fillStyle=gr;
 g.beginPath();g.ellipse(hx,hy,1.95,2.3,0,0,7);g.fill();
 g.fillStyle=sk;g.beginPath();g.moveTo(hx+1.6,hy-1.2);g.quadraticCurveTo(hx+2.25,hy-.6,hx+2.15,hy+.1);g.lineTo(hx+2.7,hy+.75);g.lineTo(hx+2,hy+.95);g.quadraticCurveTo(hx+2.1,hy+1.5,hx+1.7,hy+1.75);g.quadraticCurveTo(hx+1.2,hy+2.3,hx+.4,hy+2.25);g.lineTo(hx+.2,hy+1);g.closePath();g.fill();
 g.strokeStyle=shade(sk,-.38);g.lineWidth=.3;g.beginPath();g.moveTo(hx+2.6,hy+.75);g.lineTo(hx+2,hy+.95);g.stroke();g.beginPath();g.moveTo(hx+1.55,hy+1.45);g.lineTo(hx+1.95,hy+1.4);g.stroke();
 g.fillStyle=shade(sk,-.28);g.beginPath();g.ellipse(hx-.45,hy+.3,.5,.75,0,0,7);g.fill();
 g.fillStyle='#f4efe6';g.beginPath();g.ellipse(hx+1.35,hy-.25,.42,.28,0,0,7);g.fill();g.fillStyle='#2a1a10';g.beginPath();g.arc(hx+1.5,hy-.25,.2,0,7);g.fill();
 g.strokeStyle=hair;g.lineWidth=.42;g.beginPath();g.moveTo(hx+.9,hy-.82);g.lineTo(hx+1.95,hy-.72);g.stroke();
 g.fillStyle='rgba(200,90,80,.25)';g.beginPath();g.arc(hx+1,hy+.85,.6,0,7);g.fill();
 if(beard){g.fillStyle=hair;g.beginPath();g.moveTo(hx-.3,hy+.6);g.quadraticCurveTo(hx+.3,hy+2.9,hx+1.6,hy+2.25);g.quadraticCurveTo(hx+2.1,hy+1.6,hx+2,hy+1.25);g.lineTo(hx+1.2,hy+1.25);g.quadraticCurveTo(hx+.8,hy+.8,hx+.2,hy+.3);g.fill()}
 if(!hat){g.fillStyle=hair;g.beginPath();g.moveTo(hx+1.7,hy-1.1);g.quadraticCurveTo(hx+1.2,hy-2.75,hx-.4,hy-2.55);g.quadraticCurveTo(hx-2.3,hy-2.2,hx-2.15,hy+.2);g.quadraticCurveTo(hx-2,hy+1.4,hx-1.1,hy+1.5);g.lineTo(hx-.9,hy-.6);g.quadraticCurveTo(hx+.3,hy-1.7,hx+1.7,hy-1.1);g.fill();
  g.strokeStyle=shade(hair,.3);g.lineWidth=.25;g.beginPath();for(let k=0;k<4;k++){g.moveTo(hx-1.5+k*.7,hy-2.2);g.quadraticCurveTo(hx-1.8+k*.5,hy-1,hx-1.9+k*.3,hy+.3)}g.stroke()}}
function person(g,o){const {an=0,state='idle',col,fem=false,skin=0,kind='vil',swing=0,tool=null,carry=0,ct=null,mounted=false}=o;const ov=o.ov||{};
 const walk=state==='walk',work=state==='work',atk=state==='atk';const s=Math.sin(an),c=Math.cos(an);
 const sk=SKIN[skin%3],hair=HAIR[(skin*3+(fem?1:0))%4];const armored=ov.armored??(kind!=='vil'&&kind!=='archer'&&kind!=='monk');const mail='#8f959c',tunic=ov.tunic||(kind==='vil'?shade(col,.12):col);
 const pants=kind==='vil'?(fem?'#6a4a34':'#6b5238'):armored?'#5c6168':'#5b4a34',boots=armored?'#3a2c20':'#4a3322',sleeve=armored?mail:kind==='archer'?'#5e6b3a':(kind==='vil'?shade(col,.3):tunic);
 const hipY=mounted?-14:-11.2,shY=mounted?-21.5:-18.1,bob=walk&&!mounted?Math.abs(c)*.35:0;g.translate(0,-bob);
 if(mounted){const e=limb(g,-.4,hipY,-1.25,4.6,1.35,4.9,2.2,pants);shoe(g,e[0],e[1]+.6,boots)}
 else{const la=walk?s*.5:0,lb=walk?-s*.5:0,ka=walk?Math.max(0,c)*.75:.04,kb=walk?Math.max(0,-c)*.75:.04;
  for(const [a,k,dk] of [[lb,kb,-.2],[la,ka,0]]){const pc=dk?shade(pants,-.25):pants;const e=limb(g,dk,hipY,a,5.45,-k,4.6,2.15,pc,pc);if(armored||kind==='vil'&&!fem){g.strokeStyle=dk?shade(boots,-.3):boots;g.lineWidth=2;g.lineCap='round';g.beginPath();const t=.62;g.moveTo(e[0]+(e[3]-e[0])*t,e[1]+(e[4]-e[1])*t);g.lineTo(e[0],e[1]-.4);g.stroke()}shoe(g,e[0]-.3,e[1]+1.05,dk?shade(boots,-.3):boots)}}
 let fa=walk?-s*.45:.12,fe=-.3;if(work){fa=2.2-Math.max(0,Math.sin(an))*1.3;fe=-.3}if(kind==='archer'){fa=1.45;fe=-.55}if(kind==='xbow'){fa=1.3;fe=-.9}if(kind==='spear'){fa=1.0+(atk?swing*.6:0);fe=-.7}
 const farH=limb(g,-.9,shY+.8,fa,4.1,fe,3.9,1.75,shade(sleeve,-.28),armored?shade(mail,-.28):shade(sleeve,-.28));hand(g,farH[0],farH[1],shade(sk,-.15));
 if(carry&&ct){const cc={wood:'#8a5c32',gold:'#f0c43c',stone:'#a9a9a9',food:'#c23a3a'}[ct]||'#aaa';g.fillStyle='#a88a5c';g.beginPath();g.ellipse(-3.3,shY+3.8,2.4,3.3,-.2,0,7);g.fill();g.strokeStyle='#6a5232';g.lineWidth=.4;g.stroke();g.fillStyle=cc;g.beginPath();g.ellipse(-3.3,shY+1.5,2,1.4,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.arc(-3.8,shY+1.2,.6,0,7);g.fill()}
 if(kind==='archer'||kind==='xbow'){g.save();g.translate(-2.7,shY+2.8);g.rotate(-.35);g.fillStyle='#5a3b22';g.fillRect(-1.25,-3,2.5,6.8);g.fillStyle='#7a5432';g.fillRect(-1.25,-3,.8,6.8);for(let k=0;k<3;k++){g.fillStyle=k===1?'#e8e0cc':'#c8b890';g.fillRect(-1+k*.8,-4.4,.6,1.6)}g.restore()}
 if(ov.cape){g.fillStyle=shade(col,-.3);g.beginPath();g.moveTo(-2.4,shY);g.quadraticCurveTo(-5.6,hipY,-4.8,mounted?hipY+2.5:-1);g.lineTo(-.8,mounted?hipY+2.5:-1.4);g.lineTo(1.4,shY);g.closePath();g.fill();g.strokeStyle='#e8c15a';g.lineWidth=.4;g.stroke()}
 const bot=fem&&!mounted?-1.3:hipY+3.2;const base=armored?mail:tunic;
 g.fillStyle=grad(g,-3,3,base);g.beginPath();g.moveTo(-2.9,shY+.2);g.quadraticCurveTo(-1.4,shY-.9,0,shY-.8);g.quadraticCurveTo(1.6,shY-.9,2.9,shY+.3);g.quadraticCurveTo(2.6,shY+3.4,2.05,hipY-.4);g.lineTo(fem?3.6:3,bot);g.quadraticCurveTo(0,bot+.7,fem?-3.6:-3,bot);g.lineTo(-2.05,hipY-.4);g.quadraticCurveTo(-2.6,shY+3.4,-2.9,shY+.2);g.closePath();g.fill();
 g.save();g.clip();const rg=g.createRadialGradient(-1.6,shY+1.4,.4,-.5,shY+3,7);rg.addColorStop(0,'rgba(255,255,255,.22)');rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(-4,shY-2,8,bot-shY+3);
 g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=.35;g.beginPath();g.moveTo(-1,hipY+.8);g.quadraticCurveTo(-1.3,bot-1,-1.8,bot);g.moveTo(1,hipY+.8);g.quadraticCurveTo(1.4,bot-1,1.7,bot);g.moveTo(-1.4,shY+2.2);g.quadraticCurveTo(0,shY+3,1.6,shY+2.2);g.stroke();
 if(armored){g.fillStyle='rgba(40,44,50,.35)';for(let yy=shY+.8;yy<bot;yy+=.9)for(let xx=-2.8+((yy*10|0)%2)*.45;xx<2.9;xx+=.9)g.fillRect(xx,yy,.42,.42);g.fillStyle='rgba(255,255,255,.18)';for(let yy=shY+1.1;yy<hipY;yy+=.9)g.fillRect(-2.2,yy,.4,.3)}
 g.restore();g.strokeStyle='rgba(20,12,6,.55)';g.lineWidth=.45;g.stroke();
 if(armored){g.fillStyle=grad(g,-1.9,1.9,col);g.beginPath();g.moveTo(-1.9,shY+.5);g.lineTo(1.9,shY+.5);g.lineTo(1.7,bot+.8);g.lineTo(0,bot+1.3);g.lineTo(-1.7,bot+.8);g.closePath();g.fill();g.strokeStyle='rgba(20,12,6,.5)';g.lineWidth=.4;g.stroke();
  g.strokeStyle='#e8cf7a';g.lineWidth=.55;g.beginPath();g.moveTo(0,shY+1.6);g.lineTo(0,shY+4.4);g.moveTo(-1,shY+2.6);g.lineTo(1,shY+2.6);g.stroke();
  if(kind==='champ'){g.fillStyle='#b9c0c7';g.beginPath();g.ellipse(-2.4,shY+.6,1.5,1.1,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-3,shY,.8,.6)}}
 else if(kind==='vil'){g.fillStyle=sk;g.beginPath();g.moveTo(-.9,shY-.6);g.lineTo(.9,shY-.6);g.lineTo(0,shY+1.3);g.closePath();g.fill();
  if(!fem){g.fillStyle='#8a6a45';g.beginPath();g.moveTo(-1.7,hipY-1.4);g.lineTo(2.3,hipY-1.4);g.lineTo(2.5,bot+.2);g.lineTo(-1.3,bot+.2);g.closePath();g.fill();g.strokeStyle='rgba(40,25,10,.4)';g.lineWidth=.35;g.stroke()}
  else{g.fillStyle='#f1ead8';g.beginPath();g.moveTo(-1.3,hipY-1.4);g.lineTo(1.9,hipY-1.4);g.lineTo(2.5,bot-.4);g.lineTo(-1,bot-.4);g.closePath();g.fill();g.strokeStyle='rgba(120,100,70,.4)';g.lineWidth=.35;g.stroke()}}
 g.fillStyle='#3a2716';g.fillRect(-2.2,hipY-1,4.4,1.1);g.fillStyle='#d8b45a';g.fillRect(.4,hipY-1.05,1,1.2);g.fillStyle='#6a4a2a';g.beginPath();g.ellipse(-1.6,hipY+.6,.9,1.1,0,0,7);g.fill();
 const hx=.3,hy=shY-2.8;g.save();g.translate(hx,hy+2);g.scale(.85,.85);g.translate(-hx,-hy-2);const hatK=ov.hat!==undefined?ov.hat:(kind==='vil'?(fem?'scarf':null):kind);const beard=!fem&&(skin===0||skin===3||kind==='knight');
 face_(g,hx,hy,sk,{fem,hair,beard,hat:!!hatK&&hatK!=='crown'});
 if(ov.paint){g.strokeStyle='#2f5fb8';g.lineWidth=.45;g.beginPath();g.moveTo(hx+.4,hy-1.6);g.lineTo(hx+1.8,hy+.2);g.moveTo(hx-.4,hy-.8);g.lineTo(hx+1,hy+1.6);g.stroke()}
 const steelG=(x0,x1)=>{const gr2=g.createLinearGradient(x0,0,x1,0);gr2.addColorStop(0,'#e8ecef');gr2.addColorStop(.4,'#a7adb4');gr2.addColorStop(1,'#5c6269');return gr2};
 if(hatK==='hood'){g.fillStyle=ov.tunic||'#6b4a2e';g.beginPath();g.moveTo(hx+1.6,hy-1.6);g.quadraticCurveTo(hx+.6,hy-3.4,hx-1,hy-3);g.quadraticCurveTo(hx-3,hy-2.2,hx-2.8,hy+1);g.quadraticCurveTo(hx-2.6,hy+3,hx-1,hy+3.4);g.lineTo(hx-.4,hy+1.6);g.quadraticCurveTo(hx-.8,hy-1,hx+1.6,hy-1.6);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.35;g.stroke()}
 else if(hatK==='crown'){g.fillStyle='#e8c15a';g.beginPath();g.moveTo(hx-2,hy-2);g.lineTo(hx-2,hy-3.6);g.lineTo(hx-1.2,hy-2.8);g.lineTo(hx-.2,hy-4);g.lineTo(hx+.8,hy-2.8);g.lineTo(hx+1.8,hy-3.6);g.lineTo(hx+1.9,hy-2);g.closePath();g.fill();g.strokeStyle='#8a6a20';g.lineWidth=.3;g.stroke();g.fillStyle='#d23a3a';g.beginPath();g.arc(hx,hy-2.6,.4,0,7);g.fill()}
 else if(hatK==='kabuto'){g.fillStyle='#2a2a30';g.beginPath();g.arc(hx,hy-.7,2.5,Math.PI,0);g.fill();g.fillStyle='#3a3a44';g.beginPath();g.moveTo(hx-3.2,hy+.2);g.lineTo(hx+2.4,hy-.4);g.lineTo(hx+2.2,hy+.3);g.lineTo(hx-3,hy+1.4);g.closePath();g.fill();g.strokeStyle='#d8b04a';g.lineWidth=.6;g.beginPath();g.moveTo(hx+.4,hy-2.8);g.quadraticCurveTo(hx+2.2,hy-4.6,hx+3,hy-5.4);g.moveTo(hx-.2,hy-2.8);g.quadraticCurveTo(hx-1.6,hy-4.6,hx-2.4,hy-5.4);g.stroke()}
 else if(hatK==='turban'){g.fillStyle='#efe8d6';g.beginPath();g.ellipse(hx-.1,hy-1.6,2.7,1.8,0,0,7);g.fill();g.strokeStyle='rgba(120,100,70,.5)';g.lineWidth=.35;g.beginPath();g.moveTo(hx-2.5,hy-1.8);g.quadraticCurveTo(hx,hy-.6,hx+2.5,hy-2);g.stroke();g.fillStyle='#a7adb4';g.beginPath();g.arc(hx,hy-3,1,0,7);g.fill()}
 else if(hatK==='fur'){g.fillStyle='#6a5038';g.beginPath();g.moveTo(hx+1.8,hy-1.2);g.quadraticCurveTo(hx+.6,hy-3.6,hx-1.2,hy-3.2);g.quadraticCurveTo(hx-3.4,hy-2.4,hx-3,hy+1.6);g.quadraticCurveTo(hx-3.4,hy+4,hx-2.2,hy+5);g.lineTo(hx-1,hy+1.4);g.quadraticCurveTo(hx-.8,hy-1.2,hx+1.8,hy-1.2);g.fill();g.strokeStyle='#8a6e50';g.lineWidth=.4;for(let k=0;k<5;k++){g.beginPath();g.moveTo(hx-2.8+k*.9,hy-2.8);g.lineTo(hx-3+k*.9,hy-1.6);g.stroke()}}
 else if(hatK==='cap'){g.fillStyle='#7a4a2a';g.beginPath();g.arc(hx,hy-.9,2.45,Math.PI,0);g.fill();g.fillStyle='#c9a87a';g.fillRect(hx-2.6,hy-1.1,5.2,1);g.fillStyle=col;g.beginPath();g.moveTo(hx,hy-3.3);g.lineTo(hx+.6,hy-4.6);g.lineTo(hx+1,hy-3.2);g.fill()}
 else if(hatK==='cap2'){g.fillStyle='#3f5a2a';g.beginPath();g.moveTo(hx-2.6,hy-.6);g.quadraticCurveTo(hx-1,hy-3.8,hx+2.8,hy-1.4);g.lineTo(hx+2.6,hy-.8);g.closePath();g.fill();g.strokeStyle='#c83a3a';g.lineWidth=.55;g.beginPath();g.moveTo(hx-1.4,hy-2.4);g.lineTo(hx-3.6,hy-4.6);g.stroke()}
 else if(hatK==='cap3'){g.fillStyle=col;g.beginPath();g.ellipse(hx-.2,hy-2,3,1.2,-.15,0,7);g.fill();g.strokeStyle='#efe6d0';g.lineWidth=.7;g.beginPath();g.moveTo(hx-1,hy-2.6);g.quadraticCurveTo(hx-3.6,hy-5,hx-4.6,hy-2.6);g.stroke()}
 else if(hatK==='scarf'){g.fillStyle='#ece3cc';g.beginPath();g.moveTo(hx+1.75,hy-1.3);g.quadraticCurveTo(hx+.9,hy-3.1,hx-.6,hy-2.9);g.quadraticCurveTo(hx-2.6,hy-2.4,hx-2.5,hy+.4);g.quadraticCurveTo(hx-2.6,hy+2.8,hx-1.6,hy+3.4);g.lineTo(hx-.6,hy+1.6);g.quadraticCurveTo(hx-.9,hy-.6,hx+1.75,hy-1.3);g.fill();g.strokeStyle='rgba(110,90,60,.45)';g.lineWidth=.35;g.stroke();g.beginPath();g.moveTo(hx-1.6,hy-1.8);g.quadraticCurveTo(hx-2,hy+.5,hx-1.4,hy+2.6);g.stroke()}
 else if(hatK==='archer'){g.fillStyle='#4e5a2e';g.beginPath();g.moveTo(hx-2.7,hy+2.8);g.lineTo(hx-2.6,hy-1.2);g.quadraticCurveTo(hx-1,hy-4.4,hx+2.4,hy-1.6);g.lineTo(hx+2,hy-1);g.quadraticCurveTo(hx,hy-1.8,hx-.9,hy+2.8);g.closePath();g.fill();g.fillStyle='rgba(255,255,255,.15)';g.beginPath();g.moveTo(hx-1.8,hy-2);g.quadraticCurveTo(hx-.5,hy-3.4,hx+1.2,hy-2.2);g.lineTo(hx-1.4,hy-1.2);g.fill();g.strokeStyle='#e8e0cc';g.lineWidth=.55;g.beginPath();g.moveTo(hx-1,hy-2.8);g.lineTo(hx-3.4,hy-5.6);g.stroke()}
 else if(hatK==='spear'||hatK==='xbow'){g.fillStyle=steelG(hx-2.4,hx+2.4);g.beginPath();g.arc(hx,hy-.9,2.35,Math.PI,0);g.fill();g.fillStyle=steelG(hx-3.8,hx+3.8);g.beginPath();g.ellipse(hx,hy-.8,3.8,.85,0,0,7);g.fill();g.strokeStyle='#4a5056';g.lineWidth=.35;g.stroke();g.fillStyle='#8f959c';g.fillRect(hx-2.2,hy-.2,1.2,2.6)}
 else if(hatK==='champ'||hatK==='knight'){g.fillStyle=steelG(hx-2.5,hx+2.6);rr(g,hx-2.45,hy-2.9,5.1,5.3,1.1);g.fill();g.strokeStyle='#4a5056';g.lineWidth=.35;g.stroke();g.fillStyle='#16161a';g.fillRect(hx+.2,hy-.9,2.4,.6);g.fillStyle='#22222a';for(let k=0;k<3;k++)g.fillRect(hx+1.2+k*.5,hy+.5,.25,.8);
  g.fillStyle=col;g.beginPath();g.moveTo(hx-.2,hy-2.9);g.quadraticCurveTo(hx-3.6,hy-6.2,hx-4.6,hy-1.6);g.quadraticCurveTo(hx-2.2,hy-4,hx+.5,hy-2.9);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.moveTo(hx-.6,hy-3.2);g.quadraticCurveTo(hx-2.6,hy-5,hx-3.4,hy-3.8);g.lineTo(hx-.6,hy-3);g.fill()}
 else if(hatK){g.fillStyle=steelG(hx-2.5,hx+2.5);g.beginPath();g.arc(hx,hy-.6,2.5,Math.PI*1.02,Math.PI*1.98);g.lineTo(hx+2.45,hy+.1);g.lineTo(hx-2.45,hy+.1);g.closePath();g.fill();g.strokeStyle='#4a5056';g.lineWidth=.35;g.stroke();g.fillStyle='#8f959c';g.fillRect(hx+1.6,hy-.7,.7,2.6);
  g.fillStyle='#8a9097';g.beginPath();g.moveTo(hx-2.5,hy);g.lineTo(hx-1,hy);g.lineTo(hx-.6,hy+3.2);g.lineTo(hx-2.6,hy+3.4);g.closePath();g.fill();g.fillStyle='rgba(40,44,50,.35)';for(let yy=hy+.3;yy<hy+3.2;yy+=.8)for(let xx=hx-2.4;xx<hx-.9;xx+=.8)g.fillRect(xx,yy,.38,.38)}
 g.restore();
 if(ov.shield??(kind==='militia'||kind==='champ'||kind==='scout')){g.save();g.translate(-.3,shY+4.6);const sg=g.createLinearGradient(-3,0,3,0);sg.addColorStop(0,shade(col,.3));sg.addColorStop(.5,col);sg.addColorStop(1,shade(col,-.35));g.fillStyle=sg;g.beginPath();g.moveTo(-2.9,-3.4);g.quadraticCurveTo(0,-4.1,2.9,-3.4);g.quadraticCurveTo(3,2,0,4.9);g.quadraticCurveTo(-3,2,-2.9,-3.4);g.fill();g.strokeStyle='#c9ae72';g.lineWidth=.75;g.stroke();
  g.strokeStyle='rgba(255,240,200,.8)';g.lineWidth=.6;g.beginPath();g.moveTo(0,-3.2);g.lineTo(0,4.2);g.moveTo(-2.4,-1);g.lineTo(2.4,-1);g.stroke();g.fillStyle='#d8c08a';g.beginPath();g.arc(0,-1,.8,0,7);g.fill();g.fillStyle='#fff';g.fillRect(-.3,-1.3,.35,.35);g.restore()}
 let na=walk?s*.45:-.1,ne=-.3,item=null;
 if(kind==='vil'){item=tool==='hoe'&&ct==='food'&&!work?null:tool;if(work){const k=Math.max(0,Math.sin(an));na=tool==='hoe'?1.0+k*.8:2.6-k*1.6;ne=-.5}if(tool==='hoe'&&ct==='food'){item='basket';na=.9;ne=-.9}}
 else if(kind==='militia'||kind==='champ'){item=kind==='champ'?'bigsword':'sword';na=atk?2.7-swing*2.1:.5;ne=atk?-.4:-1.1}
 else if(kind==='spear'){item='spear';na=atk?1.2+swing*.5:1.0;ne=-.9}
 else if(kind==='archer'){na=1.5;ne=0}else if(kind==='xbow'){na=1.35;ne=-.8}
 else if(kind==='scout'){item='sword';na=atk?2.6-swing*2:.6;ne=-1}else if(kind==='knight'){item='lance';na=1.1+(atk?swing*.3:0);ne=-1}
 const nh=limb(g,.6,shY+.8,na,4.1,ne,3.9,1.95,sleeve,armored?mail:(kind==='vil'?sk:sleeve));
 if(ov.wpn){item=ov.wpn;if(item==='javelin'){na=atk?2.5-swing*1.6:1.1;ne=-1}else if(item==='spear'){na=1;ne=-.9}else if(item==='staff'){na=.35;ne=-.7}else{na=atk?2.7-swing*2.1:.5;ne=atk?-.4:-1.1}}
 if(item){const lv=kind==='spear'||kind==='knight'||item==='spear'||item==='lance';weapon(g,item,[nh[0],nh[1],lv?Math.PI/2+.05:nh[2]],col)}
 hand(g,nh[0],nh[1],armored?'#6e737a':sk);
 if(kind==='archer'){const x=nh[0]+.6,y=nh[1],BR=ov.longbow?8.8:6.6;g.lineCap='round';g.strokeStyle='#3e2a18';g.lineWidth=1.7;g.beginPath();g.arc(x-3,y,BR,-1.15,1.15);g.stroke();g.strokeStyle='#8a6440';g.lineWidth=1.1;g.beginPath();g.arc(x-3,y,BR,-1.15,1.15);g.stroke();
  g.strokeStyle='#efe6d0';g.lineWidth=.4;g.beginPath();g.moveTo(x-3+6.6*Math.cos(-1.15),y+6.6*Math.sin(-1.15));g.lineTo(farH[0],farH[1]);g.lineTo(x-3+6.6*Math.cos(1.15),y+6.6*Math.sin(1.15));g.stroke();
  if(!atk||swing>.3){g.strokeStyle='#7a5a34';g.lineWidth=.7;g.beginPath();g.moveTo(farH[0],farH[1]);g.lineTo(x+3.6,y);g.stroke();g.fillStyle='#c8cdd2';g.beginPath();g.moveTo(x+4.6,y);g.lineTo(x+3.4,y-.6);g.lineTo(x+3.4,y+.6);g.fill()}}
 if(kind==='xbow'){g.save();g.translate(nh[0],nh[1]);g.fillStyle='#5a3b22';g.fillRect(-6,-.8,9,1.6);g.fillStyle='#8a6440';g.fillRect(-6,-.8,9,.6);g.strokeStyle='#3e2a18';g.lineWidth=1.3;g.beginPath();g.moveTo(2.6,-4);g.quadraticCurveTo(4.2,0,2.6,4);g.stroke();g.strokeStyle='#efe6d0';g.lineWidth=.4;g.beginPath();g.moveTo(2.6,-4);g.lineTo(-1,0);g.lineTo(2.6,4);g.stroke();g.restore()}
 g.translate(0,bob)}
function horse(g,o){const {an=0,walk=false,coat='#7a5232',col,knight=false}=o;const s=Math.sin(an*1.2);const dk=shade(coat,-.38),mane=shade(coat,-.6),lt=shade(coat,.25);
 const leg=(x,y,p,far,front)=>{const a=walk?p*.55:0,k=walk?Math.max(0,p)*.85:.06;const lc=far?dk:coat;const e=limb(g,x,y,a,5,front?-k:k,4.8,far?2:2.4,lc,lc);g.fillStyle='#1c140d';g.beginPath();g.moveTo(e[0]-1.2,e[1]+.2);g.lineTo(e[0]+1.4,e[1]+.2);g.lineTo(e[0]+1.1,e[1]-1.2);g.lineTo(e[0]-1,e[1]-1.2);g.fill();if(!far){g.fillStyle='rgba(255,255,255,.22)';g.fillRect(e[0]-.9,e[1]-2.4,1.8,.9)}};
 leg(-6.2,-9.6,s,true,false);leg(5,-10,-s,true,true);
 g.strokeStyle=mane;g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(-8.8,-13.2);g.quadraticCurveTo(-12.4,-11+(walk?s:0),-11.4,-4.6);g.stroke();g.strokeStyle=shade(mane,.25);g.lineWidth=.6;g.beginPath();g.moveTo(-9.6,-12.6);g.quadraticCurveTo(-12,-10,-11.2,-5.6);g.stroke();
 const gr=g.createLinearGradient(0,-16.5,0,-6.5);gr.addColorStop(0,lt);gr.addColorStop(.5,coat);gr.addColorStop(1,dk);g.fillStyle=gr;
 g.beginPath();g.moveTo(-9.2,-12);g.quadraticCurveTo(-9.4,-16,-5,-15.8);g.quadraticCurveTo(0,-15,4.6,-16);g.quadraticCurveTo(7.5,-20,10.4,-22.6);g.lineTo(13.4,-21.2);g.quadraticCurveTo(11.2,-17.5,9.6,-12.5);g.quadraticCurveTo(9,-8.4,5.6,-8);g.quadraticCurveTo(0,-7,-5,-7.6);g.quadraticCurveTo(-9.2,-8,-9.2,-12);g.closePath();g.fill();g.strokeStyle='rgba(20,12,6,.55)';g.lineWidth=.5;g.stroke();
 g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(-5.6,-12.6,3,2.4,-.2,0,7);g.fill();g.beginPath();g.ellipse(5.6,-12.4,2.4,2.6,.3,0,7);g.fill();
 g.fillStyle=gr;g.beginPath();g.moveTo(10,-23.3);g.quadraticCurveTo(14.6,-22.7,16.9,-18.7);g.quadraticCurveTo(16.6,-16.9,14.8,-17.3);g.quadraticCurveTo(12.6,-18.8,10.4,-19.6);g.closePath();g.fill();g.strokeStyle='rgba(20,12,6,.55)';g.stroke();
 g.fillStyle=dk;g.beginPath();g.moveTo(10.5,-23.1);g.lineTo(11.2,-25.9);g.lineTo(12.2,-22.7);g.fill();g.fillStyle='#0e0a08';g.beginPath();g.arc(12.7,-21.3,.6,0,7);g.fill();g.fillStyle='#fff';g.fillRect(12.6,-21.6,.25,.25);g.beginPath();g.fillStyle='#0e0a08';g.arc(16.1,-18.1,.42,0,7);g.fill();
 g.strokeStyle=mane;g.lineWidth=1.9;g.beginPath();g.moveTo(10.2,-23.1);g.quadraticCurveTo(7,-20,4.8,-15.8);g.stroke();
 if(knight){g.fillStyle=grad(g,-9,9,col);g.beginPath();g.moveTo(-8.6,-14);g.quadraticCurveTo(-1,-16.6,7.2,-15);g.lineTo(9,-8.4);for(let k=0;k<6;k++)g.lineTo(7.8-k*3.3,-6.6+(k%2)*1);g.lineTo(-9.2,-8.4);g.closePath();g.fill();g.strokeStyle='#e8d090';g.lineWidth=.6;g.stroke();
  g.strokeStyle='rgba(255,240,200,.7)';g.lineWidth=.5;g.beginPath();g.moveTo(-1,-15);g.lineTo(-1,-8);g.moveTo(-3,-12);g.lineTo(1,-12);g.stroke();
  g.fillStyle='#b9bec4';g.beginPath();g.moveTo(10,-23.3);g.quadraticCurveTo(14.6,-22.6,16.5,-19.3);g.lineTo(13,-20.6);g.closePath();g.fill()}
 else{g.fillStyle=grad(g,-4,3,col);g.fillRect(-4.2,-15.6,6.8,4.4);g.strokeStyle='#e8d090';g.lineWidth=.5;g.strokeRect(-4.2,-15.6,6.8,4.4);g.fillStyle='#4a2f1a';g.beginPath();g.moveTo(-3.6,-15.6);g.quadraticCurveTo(-1,-17.2,2,-15.6);g.lineTo(2,-15);g.lineTo(-3.6,-15);g.fill()}
 g.strokeStyle='#3a2716';g.lineWidth=.55;g.beginPath();g.moveTo(15.8,-18.5);g.lineTo(2.2,-17.4);g.stroke();
 leg(-4.2,-9.4,-s,false,false);leg(7,-10,s,false,true)}

const LOOK={spy:{k:'monk',ov:{hat:'hood',tunic:'#2a2a30',armored:false,wpn:'sword',shield:false}},villager:{k:'vil'},spear:{k:'spear'},archer:{k:'archer'},militia:{k:'militia'},xbow:{k:'xbow'},champ:{k:'champ'},
 king:{k:'champ',ov:{hat:'crown',cape:1,wpn:'sword',shield:true,tunic:'#6a2a7a'}},
 monk:{k:'monk',fem:1,ov:{hat:'hood',tunic:'#6b4a2e',armored:false,wpn:'staff',shield:false}},
 longbow:{k:'archer',ov:{longbow:1,hat:'cap2'}},landsknecht:{k:'champ',ov:{hat:'cap3',armored:false,tunic:null,wpn:'bigsword',shield:false}},
 berserker:{k:'militia',ov:{hat:'fur',armored:false,wpn:'axe2',shield:true}},woad:{k:'militia',ov:{hat:null,armored:false,paint:1,wpn:'sword',shield:true}},
 samurai:{k:'champ',ov:{hat:'kabuto',wpn:'katana',shield:false}},chukonu:{k:'xbow',ov:{hat:'cap'}},arquebus:{k:'xbow',ov:{hat:'kettle',armored:true}},musketeer:{k:'xbow',ov:{hat:'cap2',armored:false,tunic:null}},dragoon:{rider:'archer',ov:{hat:'cap2'}},heroinf:{k:'champ',ov:{hat:'crown',cape:1,wpn:'bigsword',shield:false}},
 scout:{rider:'scout'},knight:{rider:'knight',kn:1},gendarme:{rider:'knight',kn:1,coat:['#2e2a28','#3a3330','#4a3f38']},cataphract:{rider:'knight',kn:1,barding:1},
 jinete:{rider:'scout',ov:{wpn:'javelin',hat:'cap',shield:true}},mameluke:{rider:'scout',camel:1,ov:{hat:'turban',wpn:'sword',shield:false}},mangudai:{rider:'archer',ov:{hat:'cap'}},
 pikeman:{k:'spear',ov:{hat:'cap3',armored:true}},halberd:{k:'spear',ov:{hat:'kettle',armored:true,cape:1}},manatarms:{k:'militia',ov:{armored:true,hat:'cap3'}},longsword:{k:'champ',ov:{wpn:'bigsword',shield:false}},elitearcher:{k:'archer',ov:{hat:'cap3',armored:true}},
 lightcav:{rider:'scout',ov:{hat:'cap3',wpn:'sword',shield:true}},cavalier:{rider:'knight',kn:1,barding:1},paladin:{rider:'knight',kn:1,barding:1,ov:{cape:1}},
 highlander:{k:'champ',ov:{hat:null,armored:false,tunic:'#2f5a3a',wpn:'bigsword',shield:false}},druzhina:{k:'champ',ov:{hat:'cap3',wpn:'axe2',shield:true,tunic:'#8a2a22'}},
 janissary:{k:'xbow',ov:{hat:'turban',tunic:'#3a4f8a',armored:false}},hwarang:{k:'archer',ov:{hat:'cap',tunic:'#9a3a3a'}},gbeto:{k:'militia',ov:{hat:null,armored:false,wpn:'javelin',shield:true,tunic:'#c08a2a'}},shotel:{k:'militia',ov:{hat:null,armored:false,wpn:'katana',shield:true,tunic:'#f0e6d0'}},
 hussar:{rider:'knight',kn:1,ov:{cape:1,wpn:'javelin'}},savaran:{rider:'knight',kn:1,barding:1,ov:{hat:'turban'}},
 herocav:{rider:'knight',kn:1,ov:{hat:'crown',cape:1}},heroarc:{rider:'archer',ov:{hat:'crown',cape:1}}};
function camelHump(g,coat){g.fillStyle=shade(coat,.1);g.beginPath();g.ellipse(-2.2,-16.2,4,2.6,0,Math.PI,0);g.fill();g.strokeStyle='rgba(20,12,6,.5)';g.lineWidth=.5;g.stroke()}
function cart(g,col,an,walk){const s=walk?Math.sin(an):0;horse(g,{an,walk,coat:'#7a5a3a',col:'#6b4a2c',knight:false});
 g.save();g.translate(-12,0);g.fillStyle='#7a5634';g.fillRect(-9,-12,14,5);g.strokeStyle='#4a3020';g.lineWidth=.6;g.strokeRect(-9,-12,14,5);
 g.fillStyle=shade(col,.15);g.beginPath();g.moveTo(-9,-12);g.quadraticCurveTo(-2,-21,5,-12);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.stroke();
 g.fillStyle='#9a6a3a';g.beginPath();g.ellipse(-5,-13.5,1.8,2,0,0,7);g.fill();g.strokeStyle='#4a3020';g.lineWidth=1.6;g.beginPath();g.moveTo(5,-9);g.lineTo(13,-11);g.stroke();
 for(const wx of [-6,2]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-4,3.2,0,7);g.fill();g.strokeStyle='#8a6a40';g.lineWidth=.6;g.beginPath();for(let a=0;a<3;a++){const r=a+s*.3;g.moveTo(wx+Math.cos(r)*3,-4+Math.sin(r)*3);g.lineTo(wx-Math.cos(r)*3,-4-Math.sin(r)*3)}g.stroke()}g.restore()}
function ship(g,type,col,an,u){if(type==='carrack'||type==='shipline'||type==='ironclad'||type==='dreadnought'||type==='biplane'||type==='fighter'||type==='bomber'||type==='transport'||type==='submarine'||type==='jet'||type==='heli'||type==='destroyer'||type==='carrier'){const k=type==='carrack'||type==='biplane'||type==='fighter'||type==='submarine'?1.25:1.45;g.scale(k,k);type='galley'}if(type==='merchant'){ship2(g,'cog',col,an,u);g.fillStyle='#b8823a';g.strokeStyle='#3a2410';g.lineWidth=.6;for(const [x,y,s] of [[3,-14,5],[9,-13,4.4],[-5,-13,4]]){g.fillRect(x,y,s,s);g.strokeRect(x,y,s,s)}g.fillStyle='#e8c050';g.beginPath();g.arc(12,-15,1.8,0,7);g.fill();return}if(type==='cog'||type==='fireship'||type==='demoship')return ship2(g,type,col,an,u);const bob=Math.sin(an*.6)*.6;g.translate(0,bob);const L=type==='galley'?22:14;
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(0,1,L+3,3.2,0,0,7);g.fill();
 const hull=type==='galley'?'#5a3a22':'#7a5634';const gr=g.createLinearGradient(0,-8,0,2);gr.addColorStop(0,shade(hull,.25));gr.addColorStop(1,shade(hull,-.35));g.fillStyle=gr;
 g.beginPath();g.moveTo(-L,-6);g.quadraticCurveTo(-L+2,1.5,-L*.4,2);g.lineTo(L*.5,2);g.quadraticCurveTo(L+1,1,L+3,-7);g.lineTo(L-1,-6);g.lineTo(-L,-6);g.closePath();g.fill();g.strokeStyle='#2a1a0e';g.lineWidth=.6;g.stroke();
 g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.4;g.beginPath();g.moveTo(-L+1,-3.5);g.lineTo(L,-3.5);g.stroke();
 if(type==='galley'){for(let k=-L+5;k<L-3;k+=3.2){g.strokeStyle='#4a3020';g.lineWidth=.6;const a=Math.sin(an*1.4+k)*1.5;g.beginPath();g.moveTo(k,-3);g.lineTo(k-2+a,3.5);g.stroke()}
  for(let k=-L+4;k<L-2;k+=3.4){g.fillStyle=k%2?col:'#d8c08a';g.beginPath();g.arc(k,-6.4,1.3,0,7);g.fill()}
  g.strokeStyle='#3a2716';g.lineWidth=1.3;g.beginPath();g.moveTo(0,-6);g.lineTo(0,-34);g.moveTo(-11,-30);g.lineTo(11,-30);g.stroke();
  const sg=g.createLinearGradient(-11,0,11,0);sg.addColorStop(0,shade(col,.25));sg.addColorStop(1,shade(col,-.25));g.fillStyle=sg;g.beginPath();g.moveTo(-11,-30);g.quadraticCurveTo(0,-26,11,-30);g.lineTo(10,-13);g.quadraticCurveTo(0,-10,-10,-13);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.5;g.stroke();
  g.strokeStyle='#f0e6cc';g.lineWidth=1.1;g.beginPath();g.moveTo(0,-28);g.lineTo(0,-14);g.moveTo(-5,-21);g.lineTo(5,-21);g.stroke();
  g.fillStyle='#e8c15a';g.beginPath();g.moveTo(L+3,-7);g.quadraticCurveTo(L+5,-11,L+3,-12);g.lineTo(L+1.5,-7);g.fill()}
 else{g.strokeStyle='#3a2716';g.lineWidth=1;g.beginPath();g.moveTo(-2,-6);g.lineTo(-2,-24);g.stroke();g.fillStyle='#efe6cf';g.beginPath();g.moveTo(-1.6,-23);g.lineTo(9,-9);g.lineTo(-1.6,-8);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.4;g.stroke();
  g.fillStyle=col;g.beginPath();g.moveTo(-1.6,-14);g.lineTo(4.6,-14);g.lineTo(3.2,-12);g.lineTo(-1.6,-12);g.fill();
  g.strokeStyle='rgba(220,210,180,.7)';g.lineWidth=.4;for(let k=0;k<4;k++){g.beginPath();g.moveTo(-L+1+k*2,-5);g.lineTo(-L-2+k*2.4,1);g.stroke()}
  if(u&&u.carry>0){g.fillStyle='#8ab4d8';g.beginPath();g.ellipse(6,-7,2.6,1.2,0,0,7);g.fill()}}}
function mangonel(g,col,u){g.strokeStyle='#5a3b20';g.lineWidth=2.2;g.beginPath();g.moveTo(-11,-3);g.lineTo(11,-3);g.moveTo(-9,-3);g.lineTo(-9,-9);g.lineTo(9,-9);g.lineTo(9,-3);g.moveTo(4,-9);g.lineTo(4,-17);g.stroke();
 const a=-.5-((u&&u.cd>0)?Math.min(1,u.cd/5)*1.6:0);g.save();g.translate(-4,-9);g.rotate(a);g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(-16,0);g.stroke();g.fillStyle='#4a3a2a';g.beginPath();g.arc(-17,0,2.6,0,Math.PI);g.fill();g.restore();
 for(const wx of [-8,8]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-1,3,0,7);g.fill();g.fillStyle='#8a6a40';g.beginPath();g.arc(wx,-1,1.1,0,7);g.fill()}g.fillStyle=col;g.fillRect(-2,-11,4,2)}
function drawUnit(g,type,o,face,an,state,u,noSh){const col=PCOL[o]||'#888',d=U[type];u=u||{};g.save();g.scale(face,1);const swing=state==='atk'?Math.sin((1-(u.swing||0)/.3)*Math.PI):0;const walk=state==='walk';
 if(d.tag==='shp'){ship(g,type,col,an+(u.id||0),u);g.restore();return}
 if(d.tag==='sie'||(type==='trader'||type==='wagon')){if(!noSh){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,0,15,4.5,0,0,7);g.fill()}
  if((type==='trader'||type==='wagon')){cart(g,col,an,walk);g.restore();return}
  if(type==='mangonel'){mangonel(g,col,u);g.restore();return}
  if(type==='bombard'||type==='fieldgun'||type==='artillery'||type==='gatling'||type==='mgun'||type==='howitzer'||type==='tank'||type==='mtank'||type==='aagun'||type==='mbt'||type==='rocket'||type==='armcar'||type==='ifv'){for(const wx of [-7,7]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-3,4.2,0,7);g.fill();g.fillStyle='#8a6a40';g.beginPath();g.arc(wx,-3,1.5,0,7);g.fill()}g.fillStyle='#5a3b20';g.fillRect(-11,-7,20,3);g.save();g.translate(-2,-9);g.rotate(-.22);g.fillStyle='#2a2a2e';g.fillRect(-7,-3,22,6);g.fillStyle='#3c3c42';g.fillRect(-7,-3,22,1.6);g.fillStyle='#17171a';g.fillRect(13,-3.6,2.4,7.2);g.fillRect(-1,-3.4,1.4,6.8);g.restore();g.fillStyle=col;g.fillRect(-10,-9,4,2);g.restore();return}
  if(type==='stower'){const wl=Math.sin(an*2)*.6;for(const wx of [-8,8]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-3,4,0,7);g.fill();g.fillStyle='#8a6a40';g.beginPath();g.arc(wx,-3,1.5,0,7);g.fill()}
   g.fillStyle='#6d4b2c';g.beginPath();g.moveTo(-11,-6);g.lineTo(11,-6);g.lineTo(9,-40);g.lineTo(-9,-40);g.fill();g.fillStyle='#8a6a40';for(let y=-38;y<-7;y+=5){g.fillRect(-10+(y+40)*.06,y,20-(y+40)*.12,1.2)}
   g.fillStyle='#9a7a52';g.beginPath();g.moveTo(-9,-38);g.lineTo(-11,-8);g.lineTo(-6,-8);g.lineTo(-5,-38);g.fill();g.strokeStyle='#4a3020';g.lineWidth=.7;g.strokeRect(-9,-40,18,34);
   g.fillStyle='#5a3b20';g.fillRect(-11,-44,22,4);for(let k=-11;k<11;k+=5)g.fillRect(k,-47,3,3);g.fillStyle='#7a5634';g.fillRect(-4,-34,8,14);g.strokeStyle='#4a3020';g.strokeRect(-4,-34,8,14);
   g.strokeStyle='#3a2716';g.lineWidth=1.2;g.beginPath();g.moveTo(0,-47);g.lineTo(0,-56);g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(0,-56);g.lineTo(7,-54+wl);g.lineTo(0,-51);g.fill();g.fillStyle=col;g.fillRect(-9,-12,18,2);g.restore();return}
  if(type==='ram'){const lg=Math.sin(an)*2.2;g.strokeStyle='#3a2a1a';g.lineWidth=1.5;for(const lx of [-6,-1,4]){g.beginPath();g.moveTo(lx-1,-5);g.lineTo(lx-1+lg,0);g.moveTo(lx+1,-5);g.lineTo(lx+1-lg,0);g.stroke()}g.fillStyle='#6d4b2c';g.fillRect(-13,-15,26,12);g.strokeStyle='#4a3020';g.lineWidth=.6;for(let k=-13;k<13;k+=3){g.beginPath();g.moveTo(k,-15);g.lineTo(k,-3);g.stroke()}g.fillStyle='#57391f';g.beginPath();g.moveTo(-15,-14);g.lineTo(0,-23);g.lineTo(15,-14);g.fill();
   g.fillStyle='#7a6a50';g.beginPath();g.moveTo(-14,-14.5);g.lineTo(0,-22.5);g.lineTo(0,-19);g.lineTo(-11,-13);g.fill();g.fillStyle=col;g.fillRect(-13,-8,26,2);
   g.fillStyle='#8a8070';g.fillRect(12+Math.max(0,swing)*3,-11.5,6,5);g.fillStyle='#5a5248';g.fillRect(17+Math.max(0,swing)*3,-12,2,6);for(const wx of [-9,0,9]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-2,3.5,0,7);g.fill();g.fillStyle='#8a6a40';g.beginPath();g.arc(wx,-2,1.4,0,7);g.fill()}}
  else{g.strokeStyle='#5a3b20';g.lineWidth=2.5;g.beginPath();g.moveTo(-12,-2);g.lineTo(12,-2);g.moveTo(-8,-2);g.lineTo(0,-20);g.lineTo(8,-2);g.stroke();const a=-.9+((u.cd||0)>0?Math.min(1,u.cd/4)*1.6:0);g.save();g.translate(0,-20);g.rotate(a);g.lineWidth=2;g.beginPath();g.moveTo(-8,0);g.lineTo(20,0);g.stroke();g.fillStyle='#4a4038';g.fillRect(-12,-2,6,8);g.restore();
   for(const wx of [-10,10]){g.fillStyle='#3a2716';g.beginPath();g.arc(wx,-1,3,0,7);g.fill()}g.fillStyle=col;g.fillRect(-2,-24,4,3)}
  g.restore();return}
 if(!noSh){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,0,d.tag==='cav'?11:5.5,d.tag==='cav'?3.2:2.2,0,0,7);g.fill()}
 const v=u.vr||0,lk=LOOK[d.look]||LOOK[type]||{k:'vil'};
 if(lk.rider){const coat=lk.camel?'#c9a36a':(lk.coat||(lk.kn?['#d9d4c8','#4a3a2c','#8a8a8a']:['#7a5232','#5a3a22','#9a6a3a']))[v%3];
  horse(g,{an,walk,coat,col:lk.barding?'#9aa0a8':col,knight:!!lk.kn});if(lk.camel)camelHump(g,coat);g.translate(.5,lk.camel?-1.5:0);person(g,{an,state,col,skin:v,kind:lk.rider,swing,mounted:true,ov:lk.ov});g.restore();return}
 person(g,{an,state,col,fem:lk.fem||(type==='villager'&&v%2===1),skin:v%3,kind:lk.k,swing,tool:u.tool||null,carry:u.carry,ct:u.ct,ov:lk.ov});g.restore()}
function drawAnimal(g,type,face,an,mv,carc){g.save();g.scale(face,1);const s=mv?Math.sin(an):0;
 if(carc){g.rotate(0);g.translate(0,-1)}
 const coat=type==='wolf'?'#7a7670':type==='deer'?'#9a6a3a':type==='boar'?'#4a3a30':'#ece6d8',dk=shade(coat,-.35);
 const leg=(x,p,far)=>{if(carc)return;g.strokeStyle=far?dk:shade(coat,-.15);g.lineWidth=type==='sheep'?1.3:1.1;g.lineCap='round';g.beginPath();g.moveTo(x,-5);g.lineTo(x+p*1.4,-.3);g.stroke()};
 if(carc){g.fillStyle=coat;g.beginPath();g.ellipse(0,-2,type==='boar'?6:5.5,2.2,0,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.5;g.stroke();g.fillStyle='#7a1a1a';g.beginPath();g.ellipse(1.5,-.8,2.4,.9,0,0,7);g.fill();g.restore();return}
 leg(-3,s,true);leg(3,-s,true);
 const gr=g.createLinearGradient(0,-9,0,-3);gr.addColorStop(0,shade(coat,.2));gr.addColorStop(1,dk);g.fillStyle=gr;
 if(type==='sheep'){const wl=g.fillStyle;g.fillStyle=shade('#e8e2d4',-.25);g.beginPath();g.ellipse(.2,-5.6,5.3,3.4,0,0,7);g.fill();const P2=[[-4,-6.2,1.7],[-2.6,-8,1.8],[-.6,-8.8,1.9],[1.5,-8.6,1.8],[3.3,-7.6,1.6],[-3.2,-4.6,1.6],[-1,-4.4,1.7],[1.4,-4.5,1.7],[3.4,-5.2,1.5],[0.4,-6.6,2]];for(const [x,y,r] of P2){g.fillStyle=wl;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.arc(x-r*.35,y-r*.4,r*.45,0,7);g.fill()}g.fillStyle='#3a3430';g.beginPath();g.ellipse(5.4,-7,1.7,1.25,.35,0,7);g.fill();g.fillStyle='#2a2420';g.beginPath();g.ellipse(4.6,-7.9,.9,.45,-.6,0,7);g.fill();g.fillStyle='#111';g.fillRect(5.8,-7.4,.5,.5)}
 else if(type==='wolf'){g.beginPath();g.ellipse(0,-6.5,5.4,2.6,0,0,7);g.fill();g.beginPath();g.moveTo(3.6,-8.4);g.lineTo(7.4,-9.4);g.lineTo(9.6,-7.6);g.lineTo(7,-6.4);g.lineTo(4,-5.6);g.fill();g.fillStyle=shade(coat,-.25);g.beginPath();g.moveTo(6,-9.2);g.lineTo(6.4,-11.6);g.lineTo(7.4,-9.4);g.fill();g.beginPath();g.moveTo(-5,-7.6);g.quadraticCurveTo(-8.6,-7.4,-9.4,-4.2);g.lineTo(-8.2,-4.6);g.quadraticCurveTo(-7.4,-6.6,-4.8,-5.8);g.fill();g.fillStyle='#d8d2c6';g.beginPath();g.ellipse(1,-5,3,1,0,0,7);g.fill()}
 else if(type==='boar'){g.beginPath();g.ellipse(0,-5.5,6,3.2,0,0,7);g.fill();g.beginPath();g.moveTo(4,-8);g.lineTo(8.6,-5.4);g.lineTo(8,-3.6);g.lineTo(4,-3.4);g.fill();g.fillStyle='#f0e8d0';g.beginPath();g.moveTo(7,-4.2);g.lineTo(8.4,-6);g.lineTo(7.6,-4);g.fill();g.strokeStyle='#2a201a';g.lineWidth=.8;g.beginPath();g.moveTo(-5,-8);g.lineTo(3,-8.6);g.stroke()}
 else{g.beginPath();g.ellipse(0,-7,5,2.6,0,0,7);g.fill();g.beginPath();g.moveTo(3,-8.4);g.lineTo(5.4,-12.4);g.lineTo(6.6,-12);g.lineTo(5,-7.4);g.fill();g.beginPath();g.ellipse(6.6,-12.6,2,1.2,.4,0,7);g.fill();g.fillStyle='#f4ece0';g.beginPath();g.ellipse(-4.4,-7.2,1,1.2,0,0,7);g.fill();
  g.strokeStyle='#6a4a2a';g.lineWidth=.6;g.beginPath();g.moveTo(6,-13.4);g.lineTo(5,-16);g.lineTo(3.8,-17);g.moveTo(5,-16);g.lineTo(6.2,-17.2);g.moveTo(6.8,-13.4);g.lineTo(7.8,-16);g.stroke()}
 g.fillStyle='#111';g.beginPath();g.arc(type==='wolf'?7.4:type==='deer'?7:type==='boar'?6.4:5.6,type==='wolf'?-8.4:type==='deer'?-12.8:type==='boar'?-6.4:-7.3,.4,0,7);g.fill();
 leg(-2,-s,false);leg(4,s,false);g.restore()}
const US=1.6,uC=new Map();
function toolOf(u){const t=u.task;if(!t||!canBuild(u))return null;return t.k==='build'?'ham':t.rt==='wood'?'axe':t.rt==='gold'||t.rt==='stone'||t.rt==='iron'?'pick':t.k==='field'||t.rt==='food'||t.k==='hunt'?'hoe':null}
function unitSprite(u,st){const TAU=Math.PI*2;const d=ud(u);const fr=st==='walk'||st==='work'||d.tag==='shp'?Math.floor(((u.an%TAU)+TAU)%TAU/TAU*8)%8:0;const sw=st==='atk'?Math.round(clamp(u.swing/.3,0,1)*4):0;
 const tool=ud(u).tag==='vil'?toolOf(u):null,ct=u.carry>0&&(d.tag==='vil'||d.tag==='shp')?u.ct:'',cd=d.tag==='sie'?Math.round(Math.min(1,Math.max(0,u.cd)/5)*4):0;
 const vr=d.tag==='vil'?u.id%6:u.id%3;const hi=cam.z>=HI_Z;const key=u.type+u.o+u.face+st+fr+sw+tool+ct+cd+'v'+vr+(hi?'H':'');let c=uC.get(key);if(c){uC.delete(key);uC.set(key,c);u._sp=c;return c}if(u._sp&&sprNew>=SPR_MAX)return u._sp;sprNew++;if(uC.size>(hi?180:420)){let n=0;for(const k of uC.keys()){uC.delete(k);if(++n>=60)break}}
 const big=d.tag==='shp';const sc=hi?4:2,W0=big?120:84,H0=big?100:88,ox=W0/2,oy=big?66:74;c=document.createElement('canvas');c.width=W0*sc;c.height=H0*sc;const g=c.getContext('2d',{willReadFrequently:true});g.scale(sc,sc);g.translate(ox,oy);g.scale(US,US);
 drawUnit(g,u.type,u.o,u.face,fr/8*TAU,st,{swing:sw/4*.3,carry:ct?1:0,ct,tool,cd:cd*1.25,vr,id:0},true);defineEdges(c,1,'#22160c');if(SETS.gfx>0)grainPass(lightPass(c,{k:sc+1,rim:.2,sh:.14,top:.05,bot:.15,sat:1.06}),{fine:.05,med:.05,grime:.06,sc});c.ox=ox;c.oy=oy;c.w=W0;c.h=H0;uC.set(key,c);u._sp=c;return c}
const aC=new Map();
function animalSprite(a){const TAU=Math.PI*2;const fr=a.mv?Math.floor(((a.an%TAU)+TAU)%TAU/TAU*8)%8:0;const key=a.type+a.face+fr+(a.carc?1:0);let c=aC.get(key);if(c){a._sp=c;return c}if(a._sp&&sprNew>=SPR_MAX)return a._sp;sprNew++;
 if(a.type==='bandit'){const sc=2,W0=84,H0=88,ox=42,oy=74;c=document.createElement('canvas');c.width=W0*sc;c.height=H0*sc;const g=c.getContext('2d',{willReadFrequently:true});g.scale(sc,sc);g.translate(ox,oy);g.scale(US,US);drawUnit(g,(a.id%3)?'militia':'woad',9,a.face,fr/8*TAU,a.mv?'walk':'idle',{swing:0,vr:a.id%3,id:0},true);defineEdges(c,1,'#22160c');if(SETS.gfx>0)lightPass(c,{k:3,rim:.2,sh:.14,top:.05,bot:.15,sat:1.1});c.ox=ox;c.oy=oy;c.w=W0;c.h=H0;aC.set(key,c);a._sp=c;return c}
 const sc=2,W0=44,H0=40,ox=22,oy=30;c=document.createElement('canvas');c.width=W0*sc;c.height=H0*sc;const g=c.getContext('2d',{willReadFrequently:true});g.scale(sc,sc);g.translate(ox,oy);g.scale(US,US);drawAnimal(g,a.type,a.face,fr/8*TAU,a.mv,a.carc);defineEdges(c,1,'#22160c');if(SETS.gfx>0)lightPass(c,{k:3,rim:.18,sh:.14,top:.04,bot:.14,sat:1.08});c.ox=ox;c.oy=oy;c.w=W0;c.h=H0;aC.set(key,c);a._sp=c;return c}

function hullShape(g,L,top,bot,hull){const gr=g.createLinearGradient(0,top,0,bot);gr.addColorStop(0,shade(hull,.25));gr.addColorStop(1,shade(hull,-.35));g.fillStyle=gr;
 g.beginPath();g.moveTo(-L,top);g.quadraticCurveTo(-L+2,bot,-L*.4,bot+.5);g.lineTo(L*.5,bot+.5);g.quadraticCurveTo(L+1,bot-1,L+3,top-1);g.lineTo(L-1,top);g.closePath();g.fill();g.strokeStyle='#2a1a0e';g.lineWidth=.6;g.stroke()}
function ship2(g,type,col,an,u){const bob=Math.sin(an*.6)*.6;g.translate(0,bob);
 if(type==='cog'){const L=18;g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(0,1,L+3,3.6,0,0,7);g.fill();hullShape(g,L,-9,2,'#6a4a2c');
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.5;for(const y of [-6,-3]){g.beginPath();g.moveTo(-L+1,y);g.lineTo(L,y);g.stroke()}
  g.fillStyle='#7a5634';g.fillRect(-L+1,-15,9,6);g.strokeStyle='#2a1a0e';g.strokeRect(-L+1,-15,9,6);g.fillStyle='#d8c08a';for(let k=0;k<3;k++)g.fillRect(-L+2+k*3,-16.5,1.6,1.6);
  g.strokeStyle='#3a2716';g.lineWidth=1.4;g.beginPath();g.moveTo(2,-9);g.lineTo(2,-40);g.moveTo(-10,-36);g.lineTo(14,-36);g.stroke();
  const sw=Math.sin(an*.3)*1.2;g.fillStyle='#efe6cf';g.beginPath();g.moveTo(-10,-36);g.lineTo(14,-36);g.quadraticCurveTo(16+sw,-24,13,-14);g.lineTo(-9,-14);g.quadraticCurveTo(-7+sw,-24,-10,-36);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.5;g.stroke();
  g.fillStyle=col;g.fillRect(-9.5,-28,23,5);return}
 if(type==='fireship'){const L=15;g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(0,1,L+3,3,0,0,7);g.fill();hullShape(g,L,-6,2,'#4a2e1a');
  g.strokeStyle='#3a2716';g.lineWidth=1.1;g.beginPath();g.moveTo(-1,-6);g.lineTo(-1,-28);g.stroke();g.fillStyle='#b8402a';g.beginPath();g.moveTo(-.6,-27);g.lineTo(11,-12);g.lineTo(-.6,-9);g.closePath();g.fill();g.fillStyle=col;g.fillRect(-.6,-20,6,2.4);
  g.fillStyle='#4a4a50';g.beginPath();g.moveTo(L-2,-8);g.lineTo(L+5,-10);g.lineTo(L+5,-8.5);g.lineTo(L-2,-6.5);g.fill();const f=(Math.sin(an*7)+1)/2;
  for(let k=0;k<3;k++){g.fillStyle=['#ffd24a','#ff8a2a','#e0401a'][k];g.globalAlpha=.85;g.beginPath();g.ellipse(L+6+k*1.6,-9.5-k*.3,2.6-k*.6+f*.8,1.6-k*.3,0,0,7);g.fill()}g.globalAlpha=1;return}
 const L=12;g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(0,1,L+3,2.8,0,0,7);g.fill();hullShape(g,L,-5,2,'#5a3a22');
 for(const [x,y] of [[-6,-8],[-1,-8],[4,-8],[-3.5,-11],[1.5,-11]]){g.fillStyle='#7a4a24';g.beginPath();g.ellipse(x,y,2.4,2.8,0,0,7);g.fill();g.strokeStyle='#2a1a0e';g.lineWidth=.5;g.stroke();g.strokeStyle='#3a3a40';g.beginPath();g.moveTo(x-2.3,y-1);g.lineTo(x+2.3,y-1);g.moveTo(x-2.3,y+1);g.lineTo(x+2.3,y+1);g.stroke()}
 g.strokeStyle='#3a2716';g.lineWidth=1;g.beginPath();g.moveTo(-8,-5);g.lineTo(-8,-22);g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(-7.6,-21);g.lineTo(-1,-17);g.lineTo(-7.6,-14);g.fill();
 const sp=(Math.sin(an*9)+1)/2;g.fillStyle='#ffd24a';g.beginPath();g.arc(-3.5+sp,-14.5,1.2,0,7);g.fill()}
