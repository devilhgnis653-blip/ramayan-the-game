/* ======== Mission 9: The Messenger Arrives (Maharshi Vishwamitra ka Ayodhya mein swagat) ======== */
const M9=(()=>{
const {mat,sh,human}=M4,{say,toast,blip}=MM,GN='Maharshi Vishwamitra',CL=T.ClampToEdgeWrapping;
const M={on:false,step:0,hold:false,wi:0,warn:0,burst:0,k:0,mv:false};
const rs=(()=>{let s=9009;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const CT=new T.Group();CT.position.set(YX,YH,YZ);sc.add(CT);
const add=(o,x,y,z)=>{o.position.set(x,y,z);CT.add(o);return o},col=(x,z,r)=>cols.push([YX+x,YZ+z,r]);
const bx=(w,h,d,x,y,z,m)=>add(new T.Mesh(new T.BoxGeometry(w,h,d),m),x,y,z),cy=(a,b,h,x,y,z,m,s=10)=>add(new T.Mesh(new T.CylinderGeometry(a,b,h,s),m),x,y,z);
const gold=mat(0xf1c232,.4,{metalness:.5}),red=mat(0x8a1a14,.8),marble=mat(0xd9d3c4,.7),sand=mat(0xe2cfa0,.9),stD=mat(0x6e685e,1),wood=mat(0x8a6a3a,.9),wh=mat(0xeeeeee,1);
const po=(map,n,tr)=>mat(0xffffff,1,{map,polygonOffset:true,polygonOffsetFactor:-n,polygonOffsetUnits:-n,transparent:!!tr,depthWrite:!tr});
const fl=(w,d,m,x,y,z)=>{const o=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),m);o.receiveShadow=true;return add(o,x,y,z)};
/* ---- textures ---- */
const bnT=txt=>{const t=cvs(512,96,(c,w,h)=>{c.fillStyle='#8a1a14';c.fillRect(0,0,w,h);c.strokeStyle='#f1c232';c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#ffe9b0';c.font='bold 46px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2+3)});t.wrapS=t.wrapT=CL;return t};
const rdT=cvs(128,128,(c,w,h)=>{c.fillStyle='#c9bfa6';c.fillRect(0,0,w,h);c.strokeStyle='#8f836a';c.lineWidth=2;for(let y=0;y<4;y++)for(let x=0;x<5;x++)c.strokeRect(x*32+(y%2?16:0)-16,y*32,32,32);for(let i=0;i<300;i++){const v=170+rs()*50|0;c.fillStyle=`rgba(${v},${v-10},${v-35},.35)`;c.fillRect(rs()*w,rs()*h,3,3)}});
const cpT=cvs(64,128,(c,w,h)=>{c.fillStyle='#8a1014';c.fillRect(0,0,w,h);c.strokeStyle='#f1c232';c.lineWidth=4;c.strokeRect(4,-4,w-8,h+8);c.lineWidth=2;c.strokeRect(10,-4,w-20,h+8);c.fillStyle='#f1c232';for(let y=8;y<h;y+=32){c.beginPath();c.moveTo(32,y);c.lineTo(42,y+8);c.lineTo(32,y+16);c.lineTo(22,y+8);c.fill()}});
const rgT=cvs(256,256,c=>{c.translate(128,128);const cl=['#ff5a8a','#ffd24a','#ffffff','#3ac4a0','#ff8a2a'];for(let r=0;r<5;r++){const R0=120-r*22;c.fillStyle=cl[r];for(let i=0;i<12;i++){c.rotate(.5236);c.beginPath();c.ellipse(0,-R0*.7,R0*.16,R0*.34,0,0,6.283);c.fill()}}c.fillStyle='#8a1a14';c.beginPath();c.arc(0,0,14,0,6.283);c.fill()});rgT.wrapS=rgT.wrapT=CL;
const flT=cvs(128,80,(c,w,h)=>{c.fillStyle='#e8791a';c.fillRect(0,0,w,h);c.fillStyle='#f6d34a';c.beginPath();c.arc(64,40,17,0,6.283);c.fill();c.fillStyle='#8a1a14';c.beginPath();c.arc(64,40,7,0,6.283);c.fill()});flT.wrapS=flT.wrapT=CL;
const auT=cvs(128,128,c=>{const g=c.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,'rgba(255,232,150,.85)');g.addColorStop(1,'rgba(255,170,40,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});auT.wrapS=auT.wrapT=CL;
/* ---- Rajmarg (shahi sadak) + kerb + rangoli + carpet ---- */
{const t=rdT.clone();t.needsUpdate=true;t.repeat.set(2,14);fl(4.4,27.6,po(t,6),0,.09,26.2);for(const s of[-1,1])bx(.3,.18,27.6,s*2.35,.09,26.2,stD);
fl(3.6,3.6,po(rgT,8,1),0,.1,19.5).geometry=new T.CircleGeometry(1.8,32).rotateX(-Math.PI/2);
const c1=cpT.clone();c1.needsUpdate=true;c1.repeat.set(1,2);fl(1.7,3.6,po(c1,7),0,.095,14.2);fl(1.7,3.9,po(c1,7),0,.245,10.5)}
/* ---- Swagat Torana (z=30) + phool-mala ---- */
for(const s of[-1,1]){cy(.3,.38,6.2,s*3.5,3.1,30,marble);add(new T.Mesh(new T.SphereGeometry(.38,10,8),gold),s*3.5,6.4,30);cy(.45,.45,.25,s*3.5,.12,30,stD);col(s*3.5,30,.5)}
bx(8,.5,.55,0,5.95,30,red);bx(8.3,.12,.7,0,6.25,30,gold);
for(const[z,ry]of[[30.32,0],[29.68,Math.PI]]){const b=new T.Mesh(new T.PlaneGeometry(6.2,1.1),new T.MeshStandardMaterial({map:bnT('SWAGAT  MAHARSHI'),roughness:.8}));b.rotation.y=ry;add(b,0,5.2,z)}
{const it=[];for(let k=0;k<=27;k++){const x=-3.5+7*k/27;it.push([x,4.55-.7*(1-(x/3.5)**2),k])}
inst(new T.SphereGeometry(.14,7,6),new T.MeshStandardMaterial({color:0xffffff,roughness:.8}),it,(p,d,c)=>{d.position.set(YX+p[0],YH+p[1],YZ+29.8);c.setHex(p[2]%2?0xffb020:0xff6a1a)})}
/* ---- diye (dono taraf) + jhande ---- */
{const it=[];for(let z=36;z>=15.5;z-=2.5)for(const s of[-1,1])it.push([s*2.75,z]);
inst(new T.CylinderGeometry(.13,.08,.08,8),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),it,(p,d,c)=>{d.position.set(YX+p[0],YH+.13,YZ+p[1]);c.setHex(0xb5522b)});
inst(new T.ConeGeometry(.05,.16,6),new T.MeshBasicMaterial({color:0xffb347}),it,(p,d)=>{d.position.set(YX+p[0],YH+.26,YZ+p[1])})}
const FG=[];for(const s of[-1,1])for(const z of[34,25.5,19])for(const[x,ry]of[[s*3.75,s>0?Math.PI:0]]){cy(.05,.07,5,x,2.5,z,wood,6);const f=new T.Mesh(new T.PlaneGeometry(1.5,.95).translate(.75,0,0),mat(0xffffff,.9,{map:flT,side:T.DoubleSide}));add(f,x,4.6,z);f.userData.r=ry;FG.push(f)}
/* ---- Rajsabha (Raja Dasharath ka darbar) ---- */
bx(13,.22,6,0,.11,9.4,marble);bx(7,.6,2,0,.3,7.4,stD);bx(7.6,.4,.5,0,.2,8.65,marble);
bx(1.5,.5,1,0,.85,7,gold);bx(1.5,1.9,.18,0,1.55,6.55,gold);bx(1.3,.12,.8,0,1.16,7,red);for(const s of[-1,1])bx(.14,.4,.9,s*.72,1.3,7,gold);
cy(.05,.05,2.2,0,3.3,6.5,gold,6);add(new T.Mesh(new T.SphereGeometry(1.6,18,8,0,6.283,0,Math.PI/2),gold),0,2.5,6.9);
bx(13.4,.35,6.4,0,4.5,9.4,sand);bx(13.4,.5,.14,0,4.1,12.65,mat(0xe8791a,.9));
{const b=new T.Mesh(new T.PlaneGeometry(5.2,.9),new T.MeshStandardMaterial({map:bnT('RAJSABHA  AYODHYA'),roughness:.8}));add(b,0,3.7,12.72)}
for(const s of[-1,1])for(const z of[7.2,9.4,11.6]){cy(.28,.32,4.2,s*5.8,2.3,z,marble,12);cy(.36,.36,.18,s*5.8,.4,z,gold,12);col(s*5.8,z,.35)}
for(let x=-2.4;x<=2.4;x+=1.2)col(x,8.6,.7);
/* ---- NPC banane ka helper ---- */
const npc=(x,y,z,ry,o,k=1)=>{const h=human(o);h.g.scale.setScalar(k);h.g.rotation.y=ry;add(h.g,x,y,z);col(x,z,.4);return h};
const beard=(h,l=.3,c=0xeeeeee)=>{const b=new T.Mesh(new T.ConeGeometry(.1,l,8),mat(c,1));b.rotation.x=Math.PI;b.position.set(0,.56-.14-l/2+.04,.1);h.up.add(b)};
const staff=(h,len=1.7,tip)=>{const s=new T.Mesh(new T.CylinderGeometry(.025,.025,len,6),wood);s.position.set(0,-.5,.06);h.ra.add(s);if(tip){const c=new T.Mesh(new T.ConeGeometry(.05,.22,6),mat(0xbfc4c8,.3,{metalness:.6}));c.position.set(0,-.5+len/2+.1,.06);h.ra.add(c)}};
const KG=npc(0,.9,7,0,{cl:0xb3202a,sw:0xf1c232,hr:0xdddddd});{beard(KG,.34);const cr=new T.Mesh(new T.CylinderGeometry(.13,.17,.22,10),gold),kn=new T.Mesh(new T.SphereGeometry(.05,8,6),gold),ml=new T.Mesh(new T.TorusGeometry(.2,.03,6,14),mat(0xff8a1a,.8));cr.position.set(0,.74,0);kn.position.set(0,.88,0);ml.rotation.x=Math.PI/2;ml.position.set(0,.38,.02);KG.up.add(cr,kn,ml)}
const VS=npc(2.8,.6,7.6,0,{cl:0xf1ead8,sw:0xe8791a,hr:0xdddddd});beard(VS,.3);staff(VS);
const SU=npc(-2.8,.6,7.6,0,{cl:0x2a4a8a,sw:0xe8c84a,hr:0x1a1008});{const tb=new T.Mesh(new T.SphereGeometry(.17,10,8),mat(0xf2e2b6,.9));tb.position.set(0,.66,0);tb.scale.y=.8;SU.up.add(tb)}
const PAL=[0xc0392b,0x2e86c1,0x27ae60,0xf4d03f,0xe67e22,0x8e44ad,0xecf0f1,0x16a085];
[[-4.4,9.4],[-4.4,11],[4.4,9.4],[4.4,11]].forEach(([x,z],i)=>npc(x,.22,z,x<0?Math.PI/2:-Math.PI/2,{cl:PAL[i*2],sw:0xf1c232,hr:0x2a1a0c}));
const guard=(x,z)=>{const h=npc(x,x*0+(z<13?.22:0),z,0,{cl:0x6a1a10,sw:0xf1c232,hr:0x0b0b10});staff(h,2.2,1);const hm=new T.Mesh(new T.SphereGeometry(.16,10,6,0,6.283,0,Math.PI/2),gold);hm.position.set(0,.6,0);h.up.add(hm)};
for(const s of[-1,1]){guard(s*1.9,11.9);guard(s*2.4,29);guard(s*2.4,16.4)}
/* ---- nagarvasi (bheed) ---- */
const CR=[];for(let i=0;i<8;i++)for(const s of[-1,1]){const x=s*(4.4+(i%2)*1.1),z=35-i*2.6,k=(i+(s>0))%4===0?.75:1;
const h=npc(x,0,z,Math.atan2(-s,0),{cl:PAL[(i*2+(s>0))%8],sw:PAL[(i*3+1)%8],hr:[0x1a1008,0x2a1a0c,0x3a2a1a][i%3]},k);CR.push({h,x,z,ph:rs()*6.28})}
/* ---- Maharshi Vishwamitra ---- */
const vh=human({cl:0xd9892a,sw:0xc2631a,hr:0xc9c9c9});
{beard(vh,.55);const jt=new T.Mesh(new T.SphereGeometry(.12,8,6),mat(0xb8b8b8,1)),ml=new T.Mesh(new T.TorusGeometry(.17,.015,6,14),mat(0x5a3a1a,1)),bk=new T.Mesh(new T.CylinderGeometry(.14,.1,.7,8),mat(0xc9c9c9,1));
jt.position.set(0,.76,-.03);jt.scale.y=1.15;ml.rotation.x=Math.PI/2;ml.position.set(0,.4,.02);bk.position.set(0,.3,-.13);vh.up.add(jt,ml,bk);
const st=new T.Mesh(new T.CylinderGeometry(.03,.03,2,6),wood),kt=new T.Mesh(new T.SphereGeometry(.09,8,6),mat(0xb5522b,.8));st.position.set(0,-.4,.06);kt.position.set(0,-.55,.1);vh.ra.add(st);vh.la.add(kt)}
vh.g.scale.setScalar(1.12);
const au=new T.Sprite(new T.SpriteMaterial({map:auT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:.5}));au.scale.set(2.8,2.8,1);au.position.set(0,1.5,-.15);
const sg=new T.Group();sg.add(sh(vh.g),au);sg.visible=false;CT.add(sg);const S={x:0,z:36,ry:Math.PI};
/* ---- pushp-varsha (petals) ---- */
const PN=90,pp0=[],pgg=new T.BufferGeometry(),ppa=new Float32Array(PN*3);for(let i=0;i<PN;i++)pp0.push([rb(-4,4),rb(0,5),rb(-4,4)]);pgg.setAttribute('position',new T.BufferAttribute(ppa,3));
const pm=new T.PointsMaterial({color:0xff9a3a,size:.16,transparent:true,opacity:.4,depthWrite:false,fog:false}),pt=new T.Points(pgg,pm);pt.frustumCulled=false;pt.visible=false;CT.add(pt);
sh(CT);
/* ---- mission logic ---- */
const PT=[[0,36],[0,29.2],[0,16.2],[0,11.8],[0,11]],SL=['','1/4 Maharshi se milo','2/4 Pranam karo (E)','3/4 Rajsabha tak escort','4/4 Raja Dasharath se milo'],TH=[0,7];
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));bm.visible=false;sc.add(bm);
const lock=()=>{if(!isTouch)try{cv.requestPointerLock()}catch(e){}},psage=()=>Math.hypot(P.x-YX-S.x,P.z-YZ-S.z);
function start(){M5.stop();M6.stop();M7.stop();M8.stop();M.on=true;M.step=1;M.hold=false;M.wi=0;M.warn=0;M.burst=0;S.x=0;S.z=36;S.ry=Math.PI;sg.rotation.y=Math.PI;
for(const i of['m2p','m3p','m4p','m5p','m6p','m7p','m8p','m8v'])$(i).style.display='none';$('m9p').style.display='';
missionTimeout(()=>say('\uD83D\uDCDC Mission 9 \u00B7 The Messenger Arrives','Ayodhya Nagar ke <b>Dakshin Dwar</b> ke bahar Maharshi <b>Vishwamitra</b> padhare hain. Unse milo, pranam karo aur unhe <b>Swagat Torana</b> aur nagar dwar se guzaar kar <b>Raja Dasharath ki Rajsabha</b> tak escort karo.'),400)}
function stop(){M.on=false;M.step=0;M.hold=false;$('m9p').style.display=$('m9d').style.display='none';bm.visible=false;sg.visible=false;pt.visible=false}
function arrive(i){M.burst=3;blip(392,784);missionTimeout(()=>blip(523,1046),250);
if(i===1)say('Dwarpal','Swagat hai, Maharshi Vishwamitra! Ayodhya aapke charan-kamalon se pavitra hui. <b>E</b> (touch: \uD83D\uDE4F) se aashirwad lo.');
else if(i===2)say('Nagar Dwarpal','Maharshi ki jai! Rajmarg par pushp-varsha ho rahi hai. Rajsabha is dwar ke us paar hai. <b>E / \uD83D\uDE4F</b> se aage badho.');
else say('Sumantra','<b>Maharaj Dasharath ki jai!</b> Maharshi Vishwamitra padhare hain! Unhe sabha mein le aaiye. <b>E / \uD83D\uDE4F</b> dabao.');
toast('\uD83D\uDE4F E / \uD83D\uDE4F \u2014 Maharshi ka aashirwad lo')}
function pr(){if(!M.on||!started||won)return;const s=M.step;
if(s===2){if(psage()>5.5)return toast('Maharshi ke paas jao');M.step=3;M.wi=1;M.burst=2;blip(523,1046);say(GN,'Ayushman bhav! Chalo, mujhe Maharaj ki sabha tak le chalo. Mere saath-saath chalna \u2014 bheed bahut hai. Har padav par rukkar aashirwad lo.',10000)}
else if(s===3&&M.hold){if(psage()>6)return toast('Maharshi ke paas jao');M.hold=false;M.wi++;M.burst=2.5;blip(523,1046);toast('\uD83C\uDF38 Pushp-varsha! Maharshi aage badh rahe hain')}}
function tick(dt){const tc=isTouch&&M.on&&started&&!won;$('m9d').style.display=tc&&(M.step===2||M.hold)?'block':'none';
if(!M.on||!started||won)return;if(M.burst>0)M.burst-=dt;M.mv=false;
const lx=P.x-YX,lz=P.z-YZ,ps=psage(),s=M.step;
if(s===1&&ps<4.5){M.step=2;blip(500,800);say(GN,'Jai Shri Ram, rajkumar! Main Kaushik Vishwamitra, Raja Dasharath se bhent karne aaya hoon. <b>E</b> (touch: \uD83D\uDE4F) se pranam karo.',11000)}
else if(s===3){const t=PT[M.wi],dx=t[0]-S.x,dz=t[1]-S.z,d=Math.hypot(dx,dz);
if(!M.hold){if(d<.12){if(M.wi===4){M.step=4;blip(660,990);say(GN,'Maharaj ke darshan karao, rajkumar. <b>Singhasan</b> ke paas jao.',9000)}else{M.hold=true;arrive(M.wi)}}
else if(ps<10){const st=Math.min(d,2.3*Math.min(SM,3)*dt);S.x+=dx/d*st;S.z+=dz/d*st;S.ry=Math.atan2(dx,dz);M.mv=true}
else{M.warn-=dt;if(M.warn<=0){M.warn=5;toast('\uD83E\uDDD8 Maharshi ruk gaye \u2014 unke saath chalo')}}}}
else if(s===4&&Math.hypot(lx-TH[0],lz-TH[1])<5.4){M.step=5;blip(1046,1568);missionTimeout(()=>blip(1046,1568),450);say('Raja Dasharath','Maharshi Vishwamitra! Aapke charan padhare to Ayodhya dhanya hui. Kahiye, kya aagya hai? Aap jo maangenge, main dunga.',11000);
markMissionComplete(9);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m9win').style.display='flex'},4500)}
$('m9s').textContent=s>4?'Poora \u2705':SL[s];
let t=null;if(s<=2||(s===3&&M.hold))t=[YX+S.x,YZ+S.z,s===3?'Maharshi (E)':GN];else if(s===3)t=[YX+PT[M.wi][0],YZ+PT[M.wi][1],'Rajmarg'];else if(s===4)t=[YX+TH[0],YZ+TH[1],'Raja Dasharath'];
const a=$('oa');if(s>4){$('og').textContent='\u2705 Mission 9 poora';$('od').textContent='';a.style.display='none';bm.visible=false;return}
const dx=t[0]-P.x,dz=t[1]-P.z;$('og').textContent=t[2]+':';$('od').textContent=Math.round(Math.hypot(dx,dz))+' m';a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;
bm.visible=true;bm.position.set(t[0],H(t[0],t[1])+20,t[1])}
function anim(t,dt){const on=M.on;
if(!on&&Math.hypot(P.x-YX,P.z-YZ)>85&&M.k<.01)return;
sg.visible=on;pt.visible=on;
if(on){sg.position.set(S.x,M.mv?Math.abs(Math.sin(t*5))*.03:0,S.z);let e=S.ry-sg.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));sg.rotation.y+=e*Math.min(1,dt*5);
const sw=M.mv?Math.sin(t*5)*.45:0;vh.ra.rotation.x=sw;vh.la.rotation.x=-sw;au.material.opacity=.45+.12*Math.sin(t*2);
for(let i=0;i<PN;i++){const p=pp0[i];ppa[i*3]=S.x+p[0]+Math.sin(t*.9+i)*.35;ppa[i*3+1]=((p[1]-t*.7)%5+5)%5;ppa[i*3+2]=S.z+p[2]+Math.cos(t*.7+i)*.3}pgg.attributes.position.needsUpdate=true;pm.opacity=.35+.6*Math.min(1,Math.max(0,M.burst));bm.material.opacity=.16+.08*Math.sin(t*3)}
FG.forEach((f,i)=>{f.rotation.y=f.userData.r+Math.sin(t*3+i)*.22});
for(const c of CR){const n=on&&Math.hypot(c.x-S.x,c.z-S.z)<9;c.h.ra.rotation.x=n?-2.6+Math.sin(t*7+c.ph)*.4:0;c.h.up.rotation.z=n?Math.sin(t*3+c.ph)*.05:0}
M.k+=((M.step>=5?1:0)-M.k)*Math.min(1,dt*2.5);KG.g.position.y=.9-.3*M.k;KG.ra.rotation.x=KG.la.rotation.x=-1.25*M.k;
{const dx=P.x-YX,dz=P.z-YZ;if(Math.hypot(dx,dz-7)<14){let e=Math.atan2(dx,dz-7)-0;e=Math.atan2(Math.sin(e),Math.cos(e));VS.g.rotation.y+=(Math.max(-.6,Math.min(.6,e))-VS.g.rotation.y)*Math.min(1,dt*3)}}}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.repeat)return;if(e.code==='KeyE')pr()});
$('m9d').addEventListener('click',pr);$('m9d').addEventListener('touchstart',e=>{e.preventDefault();pr()},{passive:false});
return{tick,anim,start,stop,npc:{KG,VS,SU},CR}})();

