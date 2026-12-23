/* ======== MISSION 1 : The Putrakameshti Yajna (Ayodhya & Royal Training, 1-10) ======== */
const MM=(()=>{
const rs=(()=>{let s=20261130;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})();
const rb=(a,b)=>a+(b-a)*rs();
const AY=H(AX,AZ);
const mat=(c,r=.9,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r},o));
const glowM=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
const shade=o=>o.traverse(m=>{if(m.isMesh&&m.material.blending!==T.AdditiveBlending){m.castShadow=true;m.receiveShadow=true}});
const put=(o,lx,lz,y=0)=>{o.position.set(AX+lx,AY+y,AZ+lz);sc.add(o);return o};
const addCol=(lx,lz,r)=>cols.push([AX+lx,AZ+lz,r]);
const M={herbs:0,wood:0,needH:5,needW:6,phase:0,met:false,lastHint:0,lit:false};

/* clear old trees/rocks/logs colliders from the ashram clearing */
for(let i=cols.length;i--;)if(inClear(cols[i][0],cols[i][1]))cols.splice(i,1);

/* ---- textures ---- */
const dirt=cvs(128,128,(g,w,h)=>{g.fillStyle='#8a6a48';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const v=100+rs()*70|0;g.fillStyle=`rgb(${v+30},${v},${v-30})`;g.fillRect(rs()*w,rs()*h,2,2)}});dirt.repeat.set(5,5);
const thatch=cvs(128,128,(g,w,h)=>{g.fillStyle='#b8933f';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){const v=120+rs()*90|0;g.strokeStyle=`rgb(${v},${v*.8|0},${v*.35|0})`;g.beginPath();const x=rs()*w,y=rs()*h;g.moveTo(x,y);g.lineTo(x+rb(-3,3),y+rb(8,22));g.stroke()}});thatch.repeat.set(6,2);
const wallTex=cvs(128,64,(g,w,h)=>{g.fillStyle='#8a6a3a';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=6){g.fillStyle=`rgb(${110+rs()*50|0},${80+rs()*40|0},${40+rs()*25|0})`;g.fillRect(i,0,5,h)}});wallTex.repeat.set(5,1);
const omTex=cvs(128,96,(g,w,h)=>{g.fillStyle='#e8791a';g.fillRect(0,0,w,h);g.fillStyle='#fff3d6';g.font='bold 58px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('\u0950',w/2,h/2+4)});
omTex.wrapS=omTex.wrapT=T.ClampToEdgeWrapping;

/* ---- clearing floor ---- */
const disc=new T.Mesh(new T.CircleGeometry(8.2,40),mat(0xffffff,1,{map:dirt,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
disc.rotation.x=-Math.PI/2;disc.position.set(AX,AY+.05,AZ);disc.receiveShadow=true;sc.add(disc);
sign(tx(AZ)+3.4,AZ+2.4,'RISHI ASHRAM');

/* ---- Parnakuti (leaf hut) ---- */
const HX=4.4,HZ=-3.8;
const hut=new T.Group();
const wall=new T.Mesh(new T.CylinderGeometry(2.7,2.7,2.3,28,1,true,.55,Math.PI*2-1.1),mat(0xffffff,.95,{map:wallTex,side:T.DoubleSide}));wall.position.y=1.15;
const roof=new T.Mesh(new T.ConeGeometry(3.7,2.6,28,1,true),mat(0xffffff,1,{map:thatch,side:T.DoubleSide}));roof.position.y=3.55;
const floor=new T.Mesh(new T.CircleGeometry(2.7,24),mat(0x6e5436,1));floor.rotation.x=-Math.PI/2;floor.position.y=.07;
const postM=mat(0x5a4636,1);
for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.1,.12,2.4,8),postM);p.position.set(s*1.41,1.2,2.3);hut.add(p)}
const lint=new T.Mesh(new T.BoxGeometry(3,.18,.2),postM);lint.position.set(0,2.35,2.3);
const kmat=new T.Mesh(new T.CylinderGeometry(.75,.75,.05,16),mat(0x9a7b3a,1));kmat.position.set(-.7,.1,-.6);
const lampB=new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:0xffc060}));lampB.position.set(.5,.2,-.9);
const hl=new T.PointLight(0xffa850,.9,9);hl.position.set(0,1.1,0);
hut.add(wall,roof,floor,lint,kmat,lampB,hl);
hut.rotation.y=Math.atan2(0-HX,0-HZ);shade(hut);put(hut,HX,HZ);
for(let a=0;a<Math.PI*2;a+=.5){const w=a>Math.PI?a-Math.PI*2:a;if(Math.abs(w)<.7)continue;addCol(HX+2.7*Math.sin(a+hut.rotation.y),HZ+2.7*Math.cos(a+hut.rotation.y),.55)}

/* ---- Yajna Kund (sacred fire pit) ---- */
const kund=new T.Group();
const stone=mat(0x8d8478,.95),brick=mat(0xa4573a,.95);
const kb=new T.Mesh(new T.BoxGeometry(3.2,.16,3.2),stone);kb.position.y=.08;kund.add(kb);
for(const[sx,sz,w,d]of[[0,1,2.4,.36],[0,-1,2.4,.36],[1,0,.36,1.7],[-1,0,.36,1.7]]){const r=new T.Mesh(new T.BoxGeometry(w,.42,d),brick);r.position.set(sx,.37,sz);kund.add(r)}
const ash=new T.Mesh(new T.BoxGeometry(1.65,.06,1.65),mat(0x2a2420,1));ash.position.y=.24;kund.add(ash);
const ember=new T.Mesh(new T.SphereGeometry(.4,10,6),new T.MeshBasicMaterial({color:0xff6a1a}));ember.scale.y=.3;ember.position.y=.3;kund.add(ember);
const kLogs=new T.Group();const lgm=mat(0x5a4636,1);
for(let i=0;i<5;i++){const l=new T.Mesh(new T.CylinderGeometry(.09,.09,1.5,7),lgm);l.rotation.z=Math.PI/2;l.rotation.y=i*Math.PI/5;l.position.y=.3+(i%2)*.14;kLogs.add(l)}
kLogs.visible=false;kund.add(kLogs);
shade(kund);
const flames=[];
for(const[r,h,c,o,ox,oz]of[[.5,1.7,0xff4a10,.7,0,0],[.38,1.4,0xff8a1a,.8,.2,.1],[.32,1.2,0xff7a18,.8,-.22,-.1],[.26,1.0,0xffc238,.85,.05,-.2],[.2,.8,0xfff0a0,.9,-.05,.15]]){
const g=new T.ConeGeometry(r,h,10,1,true);g.translate(0,h/2,0);const f=new T.Mesh(g,glowM(c,o));f.position.set(ox,.3,oz);f.visible=false;kund.add(f);flames.push(f)}
const fireL=new T.PointLight(0xff8a30,.5,18);fireL.position.set(0,1.2,0);kund.add(fireL);
const sparks=[];const spG=new T.SphereGeometry(.035,5,4),spM=new T.MeshBasicMaterial({color:0xffc060});
for(let i=0;i<22;i++){const s=new T.Mesh(spG,spM);s.userData.p=rs();s.visible=false;kund.add(s);sparks.push(s)}
put(kund,0,0);addCol(0,0,1.35);

/* ---- Divine payasam pot (appears after yajna) ---- */
const potPts=[[0,0],[.22,0],[.34,.12],[.42,.32],[.38,.52],[.26,.62],[.3,.68],[0,.68]].map(p=>new T.Vector2(p[0],p[1]));
const pot=new T.Group();
const potM=new T.Mesh(new T.LatheGeometry(potPts,20),mat(0xe0b030,.35,{metalness:.5,emissive:0x5a3c00,side:T.DoubleSide}));
const potGlow=new T.Sprite(new T.SpriteMaterial({map:mt,color:0xffd060,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));potGlow.scale.set(4,4,1);potGlow.position.y=.4;
const potL=new T.PointLight(0xffd060,1.6,14);potL.position.y=.4;
pot.add(potM,potGlow,potL);pot.visible=false;put(pot,0,0,3);

/* ---- Rishi Rishyasringa (seated sage) ---- */
function limb(a,b,r,m){const d=new T.Vector3().subVectors(b,a),L=d.length();const me=new T.Mesh(new T.CylinderGeometry(r,r*.85,L,8),m);me.position.copy(a).addScaledVector(d,.5);me.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return me}
const rishi=new T.Group();
const skin=mat(0xb07a50,.8),saff=mat(0xe07a1f,.95),hairM=mat(0x2a1a10,1),white=mat(0xf1ead8,.9);
const sm1=new T.Mesh(new T.CylinderGeometry(.85,.85,.05,20),mat(0x9a7b3a,1));sm1.position.y=.025;
const legs=new T.Mesh(new T.SphereGeometry(.5,14,10),saff);legs.scale.set(1.15,.4,.85);legs.position.y=.22;
const tl=new T.Mesh(new T.CylinderGeometry(.3,.4,.35,12),saff);tl.position.y=.5;
const tu=new T.Mesh(new T.CylinderGeometry(.27,.3,.42,12),skin);tu.position.y=.88;
const thr=new T.Mesh(new T.BoxGeometry(.03,.55,.02),white);thr.position.set(0,.9,.285);thr.rotation.z=.6;
const mala=new T.Mesh(new T.TorusGeometry(.26,.025,6,16),mat(0x5a3a1a,.9));mala.rotation.x=Math.PI/2;mala.position.y=1.06;
const head=new T.Mesh(new T.SphereGeometry(.19,14,12),skin);head.position.y=1.28;
const cap=new T.Mesh(new T.SphereGeometry(.2,14,10,0,Math.PI*2,0,Math.PI*.55),hairM);cap.position.y=1.29;
const bun=new T.Mesh(new T.SphereGeometry(.1,10,8),hairM);bun.position.y=1.52;
const horn=new T.Mesh(new T.ConeGeometry(.025,.17,6),mat(0xd8b050,.5));horn.position.set(0,1.46,.13);horn.rotation.x=.55;
const beard=new T.Mesh(new T.SphereGeometry(.12,10,8),mat(0x4a3a30,1));beard.scale.set(1,1.25,.7);beard.position.set(0,1.12,.12);
const eyeM=mat(0x111111,.4);
const e1=new T.Mesh(new T.SphereGeometry(.025,6,5),eyeM),e2=e1.clone();e1.position.set(-.07,1.31,.17);e2.position.set(.07,1.31,.17);
const tilak=new T.Mesh(new T.BoxGeometry(.025,.06,.01),mat(0xc0301a,.8));tilak.position.set(0,1.38,.19);
rishi.add(sm1,legs,tl,tu,thr,mala,head,cap,bun,horn,beard,e1,e2,tilak);
for(const s of[-1,1]){rishi.add(limb(new T.Vector3(s*.3,1.0,0),new T.Vector3(s*.3,.78,.2),.06,skin),limb(new T.Vector3(s*.3,.78,.2),new T.Vector3(s*.04,.98,.3),.055,skin))}
shade(rishi);
const RX=2.7,RZ=.2;put(rishi,RX,RZ);rishi.rotation.y=-Math.PI/2;addCol(RX,RZ,.7);

/* ---- Ashram props ---- */
const plateM=mat(0xd0a020,.4,{metalness:.4});
const plate=new T.Mesh(new T.CylinderGeometry(.38,.34,.05,18),plateM);put(plate,1.15,-1.3,.05);shade(plate);
const potClay=new T.Mesh(new T.LatheGeometry([[0,0],[.18,0],[.3,.15],[.34,.32],[.2,.5],[.22,.58],[0,.58]].map(p=>new T.Vector2(p[0],p[1])),16),mat(0xb87333,.5,{metalness:.3,side:T.DoubleSide}));put(potClay,1.7,1.9);shade(potClay);
/* gate (torana) with marigold garland */
const toran=new T.Group();
for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.12,.14,3.1,8),postM);p.position.set(0,1.55,s*1.5);toran.add(p)}
const tb=new T.Mesh(new T.BoxGeometry(.2,.22,3.4),mat(0xc9791a,.9));tb.position.y=3.1;toran.add(tb);
const mgM=new T.MeshStandardMaterial({color:0xffa31a,emissive:0x5a3000,roughness:.8});
for(let i=0;i<13;i++){const z=-1.5+i*.25,m=new T.Mesh(new T.SphereGeometry(.09,7,5),mgM);m.position.set(0,2.85-.18*Math.sin(Math.PI*i/12),z);toran.add(m)}
shade(toran);put(toran,-8.2,0);addCol(-8.2,-1.5,.35);addCol(-8.2,1.5,.35);
/* saffron flag with Om */
const flag=new T.Group();const fp=new T.Mesh(new T.CylinderGeometry(.04,.06,4.4,6),postM);fp.position.y=2.2;
const fc=new T.Mesh(new T.PlaneGeometry(1.3,.9),new T.MeshStandardMaterial({map:omTex,side:T.DoubleSide,roughness:.9}));fc.geometry.translate(.65,0,0);fc.position.y=3.85;
flag.add(fp,fc);shade(flag);put(flag,-5.2,3.9);addCol(-5.2,3.9,.2);
/* tulsi altar (Vrindavan) */
function plant(s){const g=new T.Group();
const lg=new T.CircleGeometry(.13,8);lg.scale(1,1.7,1);lg.translate(0,.22,0);
const lm=mat(0x37a046,.7,{side:T.DoubleSide,emissive:0x0a3010});
const st=new T.Mesh(new T.CylinderGeometry(.015,.025,.7,5),mat(0x5a7a30));st.position.y=.35;g.add(st);
for(let i=0;i<10;i++){const l=new T.Mesh(lg,lm);l.rotation.order='YXZ';l.rotation.set(.9-i*.03,i*2.4,0);l.position.y=.1+i*.055;g.add(l)}
const fl=new T.Mesh(new T.ConeGeometry(.05,.25,6),mat(0x8a4bd0,.6,{emissive:0x2a1050}));fl.position.y=.82;g.add(fl);
g.scale.setScalar(s);return g}
const altar=new T.Group();
const ab=new T.Mesh(new T.BoxGeometry(1,.6,1),brick);ab.position.y=.3;const at=new T.Mesh(new T.CylinderGeometry(.34,.28,.22,12),mat(0x3a2a1c,1));at.position.y=.7;
const ap=plant(1.15);ap.position.y=.8;altar.add(ab,at,ap);shade(altar);put(altar,-4.3,-4.1);addCol(-4.3,-4.1,.7);
/* herbs placed on the plate once delivered */
const plateHerbs=new T.Group();for(let i=0;i<5;i++){const p=plant(.38);p.rotation.y=i*1.3;p.position.set(Math.sin(i*1.26)*.14,.05,Math.cos(i*1.26)*.14);p.rotation.z=.8;plateHerbs.add(p)}
plateHerbs.visible=false;put(plateHerbs,1.15,-1.3,.05);
/* wood pile near the hut */
{const pg=new T.CylinderGeometry(.12,.12,1.8,7),pm=mat(0x6a5038,1),wp=new T.Group();
[[0,0],[.28,0],[-.28,0],[.14,.24],[-.14,.24],[0,.48]].forEach(([x,y],i)=>{const l=new T.Mesh(pg,pm);l.rotation.z=Math.PI/2;l.rotation.y=Math.PI/2;l.position.set(0,.14+y,x);wp.add(l)});
shade(wp);put(wp,7,-.2);addCol(7,-.2,1)}

/* ---- Collectibles ---- */
const items=[];
const beamG=new T.CylinderGeometry(.22,.22,14,10,1,true);
function spot(r0,r1,a0,taken,relax){for(let n=0;n<300;n++){const a=a0+rb(-.4,.4),r=rb(r0,r1)*(relax?rb(.6,1.5):1),x=AX+Math.cos(a)*r,z=AZ+Math.sin(a)*r;
if(x<-122||x>122||z<-205||z>28||Math.abs(x-tx(z))<3.5||inClear(x,z))continue;
if(cols.some(c=>Math.hypot(x-c[0],z-c[1])<c[2]+1.6))continue;
if(taken.some(t=>Math.hypot(x-t[0],z-t[1])<(relax?4:11)))continue;return[x,z]}return null}
const taken=[];
function mk(type,i,n,a0){let p=spot(type==='h'?24:15,type==='h'?50:36,a0+i*2*Math.PI/n,taken,false)||spot(10,60,a0+i*2*Math.PI/n,taken,true)||[AX-20-i*4,AZ+10];taken.push(p);
const [x,z]=p,y=H(x,z),g=new T.Group(),col=type==='h'?0x7dff9a:0xffa040;
let ring;
if(type==='h'){const pl=plant(1.6);g.add(pl);ring=new T.Mesh(new T.TorusGeometry(.7,.04,6,24),new T.MeshBasicMaterial({color:0xffd24a}));
const gl=new T.Sprite(new T.SpriteMaterial({map:mt,color:0x9aff9a,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}));gl.scale.set(3,3,1);gl.position.y=.5;g.add(gl)}
else{const bm=mat(0x6a5038,1),lm2=new T.CylinderGeometry(.08,.08,1.3,7);
[[-.17,.1],[.17,.1],[0,.1],[-.09,.26],[.09,.26],[0,.4]].forEach(([zz,yy],k)=>{const l=new T.Mesh(lm2,bm);l.rotation.z=Math.PI/2;l.position.set(0,yy,zz);g.add(l)});
for(const xx of[-.35,.35]){const r=new T.Mesh(new T.TorusGeometry(.3,.025,5,12),mat(0x2a1c10,1));r.rotation.y=Math.PI/2;r.position.set(xx,.24,0);g.add(r)}
g.rotation.y=rb(0,6.28);ring=new T.Mesh(new T.TorusGeometry(.9,.04,6,24),new T.MeshBasicMaterial({color:0xff9a30}))}
ring.rotation.x=Math.PI/2;ring.position.y=.08;g.add(ring);
const beam=new T.Mesh(beamG,new T.MeshBasicMaterial({color:col,transparent:true,opacity:.22,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));beam.position.y=7;g.add(beam);
shade(g);g.position.set(x,y,z);sc.add(g);items.push({t:type,x,z,g,ring,beam,got:false})}
for(let i=0;i<M.needH;i++)mk('h',i,M.needH,.3);
for(let i=0;i<M.needW;i++)mk('w',i,M.needW,.9);

/* ---- UI helpers ---- */
let dT=0,tT=0;
function say(who,txt,ms=8000){const d=$('dlg');d.innerHTML='<b>'+who+'</b>'+txt;d.style.display='block';cancelMissionTimeout(dT);dT=missionTimeout(()=>d.style.display='none',ms)}
function toast(txt){const d=$('toast');d.textContent=txt;d.style.display='block';cancelMissionTimeout(tT);tT=missionTimeout(()=>d.style.display='none',2600)}
function blip(a,b){if(!AC||muted)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+.15);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.15,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.35);o.connect(g);g.connect(master);o.start(t);o.stop(t+.38)}
function bell(){[0,.45,.9].forEach(d=>missionTimeout(()=>blip(1046,1568),d*1000))}
function segD(ax,az,bx,bz,px,pz){const dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz;let t=l2?((px-ax)*dx+(pz-az)*dz)/l2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(ax+dx*t-px,az+dz*t-pz)}
const RN='Rishi Rishyasringa';
function start(){Object.assign(M,{herbs:0,wood:0,phase:0,met:false,lastHint:0,lit:false});for(const it of items){it.got=false;it.g.visible=true}kLogs.visible=false;plateHerbs.visible=false;pot.visible=false;fire=.08;$('m1p').style.display='';missionTimeout(()=>say('\uD83D\uDCDC Mission 1 \u00B7 The Putrakameshti Yajna','Rishi Rishyasringa ke ritual ke liye jungle se <b>5 pavitra jadi-booti \uD83C\uDF3F</b> aur <b>6 lakdi ke gathe \uD83E\uDEB5</b> ikatthi karo, phir ashram ke yajna kund par pahuncho. Chamakti kirnon ko dhoondho!',11000),700)}
function stop(){for(const it of items)it.g.visible=false;$('m1p').style.display='none'}

function collect(it){it.got=true;it.g.visible=false;
if(it.t==='h'){M.herbs++;toast('\uD83C\uDF3F Pavitra Tulsi mili ('+M.herbs+'/'+M.needH+')');blip(660,990)}
else{M.wood++;toast('\uD83E\uDEB5 Lakdi ka gatha mila ('+M.wood+'/'+M.needW+')');blip(330,520)}
if(M.herbs>=M.needH&&M.wood>=M.needW){M.phase=1;missionTimeout(()=>say(RN+' (ashram)','Sab saamaan mil gaya! Ab ashram ke <b>yajna kund</b> par jao.',7000),900)}}
function finish(){M.phase=2;M.lit=true;kLogs.visible=true;plateHerbs.visible=true;pot.visible=true;bell();
say(RN,'Sadhu, sadhu, vatsa! \uD83D\uDD25 <i>Om Agnaye Swaha!</i> Yajna sampann hua \u2014 Agni Dev prasann hue aur divya kheer (payasam) prakat hui. Raja Dasharath ko putra-prapti ka ashirwad mila.',10000);
markMissionComplete(1);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m1win').style.display='flex'},3500)}

function tick(px0,pz0){
if(!started||activeMission!==1)return;
if(M.phase===0)for(const it of items){if(!it.got&&segD(px0,pz0,P.x,P.z,it.x,it.z)<(it.t==='h'?2.4:2.6))collect(it)}
const kd=Math.hypot(P.x-AX,P.z-AZ),now=performance.now();
if(!M.met&&kd<16){M.met=true;if(M.phase===0)say(RN,'Pranam, vatsa! Ayodhya ke Maharaj Dasharath ke liye Putrakameshti Yajna hona hai. Jungle se <b>5 Tulsi-jadi</b> aur <b>6 sukhi lakdi</b> ke gathe laao. Jahan peeli-hari roshni chamke, wahan dekhna.',11000)}
if(M.phase===1&&kd<6.5)finish();
else if(M.phase===0&&kd<6&&now-M.lastHint>10000){M.lastHint=now;say(RN,'Abhi <b>'+(M.needH-M.herbs)+'</b> jadi-booti aur <b>'+(M.needW-M.wood)+'</b> lakdi ke gathe baaki hain, vatsa.',6000)}
$('hb').textContent=M.herbs+'/'+M.needH;$('wb').textContent=M.wood+'/'+M.needW;
let tx2=AX,tz2=AZ,lab='Rishi';
if(M.phase===0){let b=1e9;for(const it of items)if(!it.got){const d=Math.hypot(it.x-P.x,it.z-P.z);if(d<b){b=d;tx2=it.x;tz2=it.z;lab=it.t==='h'?'Jadi-booti':'Lakdi'}}}
if(M.phase===2){$('og').textContent='\u2705 Mission 1 poora';$('od').textContent='';$('oa').style.display='none'}
else{const dx=tx2-P.x,dz=tz2-P.z;$('og').textContent=lab+':';$('oa').style.display='inline-block';$('od').textContent=Math.round(Math.hypot(dx,dz))+' m';$('oa').style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`}}

let fire=.08;
function anim(t,dt){
for(const it of items){if(it.got)continue;it.ring.rotation.z=t*1.6;it.beam.material.opacity=.16+.08*Math.sin(t*3+it.x);it.g.children[0].position.y=it.t==='h'?Math.sin(t*2+it.x)*.05:0}
fire+=((M.lit?1:.08)-fire)*Math.min(1,dt*1.2);
flames.forEach((f,i)=>{f.visible=fire>.2;const k=fire*(1+.18*Math.sin(t*9+i*1.7)+.1*Math.sin(t*15+i));f.scale.set(1+.1*Math.sin(t*7+i),k,1+.1*Math.cos(t*8+i))});
fireL.intensity=.5+fire*2.2+.3*Math.sin(t*13);ember.scale.y=.3+.1*Math.sin(t*6);
sparks.forEach((s,i)=>{s.visible=fire>.5;const q=(t*.7+s.userData.p)%1;s.position.set(Math.sin(s.userData.p*40+t*2)*.5*q,.5+q*3,Math.cos(s.userData.p*30+t*2)*.5*q);s.scale.setScalar(1-q*.7)});
if(pot.visible){pot.position.y=AY+3+Math.sin(t*1.5)*.15;potM.rotation.y=t*.8}
fc.rotation.y=.25*Math.sin(t*1.8);fc.rotation.z=.05*Math.sin(t*2.3);
let tg=-Math.PI/2;const rdx=P.x-(AX+RX),rdz=P.z-(AZ+RZ);if(Math.hypot(rdx,rdz)<22)tg=Math.atan2(rdx,rdz);
let d=tg-rishi.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));rishi.rotation.y+=d*Math.min(1,dt*2);
hl.intensity=.8+.15*Math.sin(t*7)}
return{tick,anim,start,stop,say,toast,blip}})();

