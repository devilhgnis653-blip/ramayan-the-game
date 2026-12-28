/* ======== MISSION 5 : Mounted Archery (Sarayu ke kinare shahi ghode par lakshyabhed) ======== */
const M5=(()=>{
const {mat,sh,human,arrowMesh,bowG,bowM,gripM,skin}=M4;
const {say,toast,blip}=MM,SY=SH,dd=a=>Math.hypot(P.x-a[0],P.z-a[1]),SN='Sumantra';
const rs=(()=>{let s=5005;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const put=(o,x,z,y=0)=>{o.position.set(SX+x,H(SX+x,SZ+z)+y,SZ+z);sc.add(sh(o));return o};
const col=(x,z,r)=>cols.push([SX+x,SZ+z,r]);
const wood=mat(0x8a6a3a,.9),dark=mat(0x4a3626,1),saf=mat(0xe8791a,.9,{side:T.DoubleSide}),cord=mat(0xc9a35a,1);

/* ---- textures ---- */
const sandT=cvs(128,128,(g,w,h)=>{g.fillStyle='#cdb98a';g.fillRect(0,0,w,h);for(let i=0;i<600;i++){const v=170+rs()*60|0;g.fillStyle=`rgb(${v+15},${v},${v-45})`;g.fillRect(rs()*w,rs()*h,2,2)}});
const dirtT=cvs(128,128,(g,w,h)=>{g.fillStyle='#8f7350';g.fillRect(0,0,w,h);for(let i=0;i<700;i++){const v=110+rs()*70|0;g.fillStyle=`rgb(${v+25},${v},${v-30})`;g.fillRect(rs()*w,rs()*h,2,2)}});
const wtT=cvs(128,128,(g,w,h)=>{g.fillStyle='#3b7f8a';g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.22)';for(let i=0;i<40;i++){const x=rs()*w,y=rs()*h;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+10,y-3,x+22,y);g.stroke()}});wtT.repeat.set(4,14);
const wa=cvs(16,128,(g,w,h)=>{const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#000');f.addColorStop(.14,'#fff');f.addColorStop(.86,'#fff');f.addColorStop(1,'#000');g.fillStyle=f;g.fillRect(0,0,w,h)});wa.wrapS=wa.wrapT=T.ClampToEdgeWrapping;wa.encoding=T.LinearEncoding;
const chk=cvs(64,16,(g,w,h)=>{for(let i=0;i<16;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#1a1008':'#fff3d6';g.fillRect(i*4,j*4,4,4)}});
const ringT=cvs(128,128,(g,w,h)=>{const cl=['#e8651a','#fff3d6','#e8651a','#1a1008','#e8651a'];for(let i=0;i<5;i++){g.fillStyle=cl[i];g.beginPath();g.arc(64,64,62-i*12,0,6.283);g.fill()}});ringT.wrapS=ringT.wrapT=T.ClampToEdgeWrapping;

/* ---- terrain strips that follow the ground ---- */
const strip=(x0,x1,z0,z1,nx,nz,map,rx,rz,po,dy,c=0xffffff)=>{const g=new T.PlaneGeometry(x1-x0,z1-z0,nx,nz);g.rotateX(-Math.PI/2);const p=g.attributes.position,mx=SX+(x0+x1)/2,mz=SZ+(z0+z1)/2;
for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i)+mx,p.getZ(i)+mz)+dy);
const t=map.clone();t.needsUpdate=true;t.repeat.set(rx,rz);const q=new T.Mesh(g,mat(c,1,{map:t,polygonOffset:true,polygonOffsetFactor:po,polygonOffsetUnits:po}));q.position.set(mx,0,mz);q.receiveShadow=true;sc.add(q);return q};
strip(-24,-5,-32,32,30,64,sandT,5,12,-2,.04);/* Sarayu ka retila tat */
strip(-4.6,-1.4,-30,30,2,60,dirtT,1.5,24,-3,.07);/* ghudsawari patri */
strip(-4.6,-1.4,20.4,21.2,1,1,sandT,1,1,-6,.1,0xfff3d6);/* start line */
strip(-4.6,-1.4,-26.5,-25.7,1,1,chk,1,1,-6,.1);/* finish line */
{const pz=10,x1=tx(SZ+pz)-SX-2.2;strip(2,x1,pz-1.1,pz+1.1,Math.ceil(x1-2),1,dirtT,(x1-2)/2.5,1,-3,.07)}
sign(tx(SZ+10)-3.6,SZ+12.5,'SARAYU TAT');

/* ---- Sarayu nadi (behta paani) ---- */
const wm=new T.Mesh(new T.PlaneGeometry(20,78),new T.MeshStandardMaterial({color:0xffffff,map:wtT,alphaMap:wa,transparent:true,opacity:.88,roughness:.15,metalness:.05,depthWrite:false}));
wm.rotation.x=-Math.PI/2;wm.position.set(RX,SY-.5,SZ);sc.add(wm);

/* ---- narkul (reeds) + kankad (pebbles) ---- */
{const it=[];for(let i=0;i<240;i++){const w=rs()<.4;it.push({x:w?rb(-24,-20):rb(-10.5,-7.4),z:rb(-31,31),h:rb(.8,1.9),c:rs()})}
const rm=new T.MeshStandardMaterial({color:0xffffff,roughness:.9,side:T.DoubleSide});wind(rm,.025);
inst(new T.ConeGeometry(.05,1,4).translate(0,.5,0),rm,it,(r,d,c)=>{const wx=SX+r.x,wz=SZ+r.z;d.position.set(wx,H(wx,wz)-.05,wz);d.scale.set(1,r.h,1);d.rotation.set(rb(-.12,.12),0,rb(-.12,.12));c.setHSL(.2+r.c*.07,.45,.22+r.c*.2)});
const pb=[];for(let i=0;i<70;i++)pb.push({x:rs()<.5?rb(-12.5,-8):rb(-23,-18),z:rb(-30,30),s:rb(.1,.4)});
inst(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({color:0xffffff,roughness:1}),pb,(p,d,c)=>{const wx=SX+p.x,wz=SZ+p.z;d.position.set(wx,H(wx,wz)+p.s*.2,wz);d.scale.set(p.s,p.s*.7,p.s*1.2);d.rotation.y=rs()*6;c.setHSL(.1,.05,.35+rs()*.2)},true)}

/* ---- ghat (seedhiyan) + naav ---- */
{const g=new T.Group();for(let i=0;i<4;i++){const s=new T.Mesh(new T.BoxGeometry(.9,.22,3.2),mat(0xb8a98a,.95));s.position.set(-i*.85,-i*.2+.1,0);g.add(s)}
for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.07,.09,2.2,6),wood);p.position.set(.3,1.1,s*1.8);g.add(p)}put(g,-5.4,1)}
const boat=new T.Group();
{const hm=mat(0x7a5530,.9),b=new T.Mesh(new T.BoxGeometry(1.3,.3,3.6),hm);b.position.y=.15;boat.add(b);
for(const s of[-1,1]){const w=new T.Mesh(new T.BoxGeometry(.1,.45,3.4),hm);w.position.set(s*.62,.4,0);w.rotation.z=s*.15;boat.add(w);const pr=new T.Mesh(new T.ConeGeometry(.65,.9,4),hm);pr.rotation.set(Math.PI/2*s,Math.PI/4,0);pr.position.set(0,.3,s*2.0);pr.scale.set(1,1,.45);boat.add(pr)}
const cn=new T.Mesh(new T.CylinderGeometry(.7,.7,1.5,10,1,true,0,Math.PI),saf);cn.rotation.set(0,0,Math.PI/2);cn.rotation.order='YZX';cn.rotation.y=Math.PI/2;cn.position.set(0,.85,-.2);boat.add(cn);
const oar=new T.Mesh(new T.BoxGeometry(.06,.06,2.4),wood);oar.position.set(.9,.7,.3);oar.rotation.y=.4;boat.add(oar);
boat.position.set(SX-12.5,SY-.42,SZ+9);boat.rotation.y=.25;sc.add(sh(boat))}

/* ---- torana (start / finish) ---- */
const torana=(x,z,txt)=>{const g=new T.Group();for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.13,.16,3.6,8),wood);p.position.set(s*3.4,1.8,0);g.add(p)}
const b=new T.Mesh(new T.BoxGeometry(7.2,.24,.24),wood);b.position.y=3.6;g.add(b);
for(let i=0;i<17;i++){const m=new T.Mesh(new T.SphereGeometry(.13,8,6),mat(i%2?0xe8791a:0xf1c232,.8));m.position.set(-3.2+i*.4,3.35-.2*Math.sin(i/16*Math.PI),0);g.add(m)}
const bt=cvs(256,64,c=>{c.fillStyle='#7a5a3a';c.fillRect(0,0,256,64);c.fillStyle='#f3e6c8';c.font='bold 30px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,128,34)});bt.wrapS=bt.wrapT=T.ClampToEdgeWrapping;
const bd=new T.Mesh(new T.BoxGeometry(2.8,.6,.08),new T.MeshStandardMaterial({map:bt,roughness:.9}));bd.position.y=3.95;g.add(bd);put(g,x,z)};
torana(-3,21,'PRARAMBH');torana(-3,-26,'VIJAY DWAR');
const FLG=[];
for(const z of[14,4,-6,-16])for(const x of[1.2]){const g=new T.Group(),p=new T.Mesh(new T.CylinderGeometry(.04,.05,3,6),wood),f=new T.Mesh(new T.PlaneGeometry(.9,.55).translate(.45,0,0),saf);p.position.y=1.5;f.position.y=2.65;g.add(p,f);put(g,x,z);FLG.push(f)}

/* ---- ashwashala (shahi astabal): chhappar, ghaas, paani ki doni ---- */
{const g=new T.Group(),fl=new T.Mesh(new T.BoxGeometry(5.2,.15,3.8),wood);fl.position.y=.08;g.add(fl);
for(const sx of[-1,1])for(const sz of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.1,.12,2.8,8),wood);p.position.set(sx*2.4,1.4,sz*1.7);g.add(p);col(15+sx*2.4,27+sz*1.7,.3)}
const th=cvs(128,128,(c,w,h)=>{c.fillStyle='#b8933f';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){const v=120+rs()*90|0;c.strokeStyle=`rgb(${v},${v*.8|0},${v*.35|0})`;c.beginPath();const x=rs()*w,y=rs()*h;c.moveTo(x,y);c.lineTo(x+rb(-3,3),y+rb(8,22));c.stroke()}});th.repeat.set(4,2);
const rf=new T.Mesh(new T.ConeGeometry(3.6,1.6,4),mat(0xffffff,1,{map:th,side:T.DoubleSide}));rf.rotation.y=Math.PI/4;rf.position.y=3.6;g.add(rf);
const hc=cvs(64,32,(c,w,h)=>{c.fillStyle='#c9a13c';c.fillRect(0,0,w,h);for(let i=0;i<120;i++){const v=150+rs()*90|0;c.strokeStyle=`rgb(${v},${v*.82|0},${v*.3|0})`;c.beginPath();const x=rs()*w,y=rs()*h;c.moveTo(x,y);c.lineTo(x+rb(-8,8),y+rb(-2,2));c.stroke()}});
for(let i=0;i<4;i++){const hb=new T.Mesh(new T.BoxGeometry(1.2,.6,.7),mat(0xffffff,1,{map:hc}));hb.position.set(-1.6+i*.4,.45+(i>1?.6:0),-1.3);hb.rotation.y=(rs()-.5)*.2;g.add(hb)}
const tr=new T.Mesh(new T.BoxGeometry(2,.5,.6),dark);tr.position.set(1.3,.4,1.2);g.add(tr);const tw_=new T.Mesh(new T.BoxGeometry(1.8,.04,.45),mat(0x3b7f8a,.2));tw_.position.set(1.3,.62,1.2);g.add(tw_);
put(g,15,27)}

/* ---- shahi ghoda (Vayuvega) ---- */
function mkHorse(c){const g=new T.Group(),bm=mat(c,.8),dm=mat(0x1a1008,.9),sd=mat(0xa8301a,.8),gold=mat(0xf1c232,.5,{metalness:.4});
const body=new T.Mesh(new T.SphereGeometry(1,14,10),bm);body.scale.set(.5,.5,1.1);body.position.y=1.25;
const ch=new T.Mesh(new T.SphereGeometry(.5,12,8),bm);ch.position.set(0,1.35,-.75);
const nk=new T.Mesh(new T.CylinderGeometry(.14,.22,.95,8),bm);nk.position.set(0,1.6,-.95);nk.rotation.x=-.75;
const hd=new T.Mesh(new T.BoxGeometry(.2,.22,.6),bm);hd.position.set(0,1.95,-1.5);hd.rotation.x=-.6;
const mz=new T.Mesh(new T.BoxGeometry(.16,.16,.16),dm);mz.position.set(0,1.78,-1.78);
const mn=new T.Mesh(new T.BoxGeometry(.06,.12,.9),dm);mn.position.set(0,1.8,-1.0);mn.rotation.x=-.75;
const br=new T.Mesh(new T.BoxGeometry(.24,.04,.04),gold);br.position.set(0,1.97,-1.43);
g.add(body,ch,nk,hd,mz,mn,br);
for(const s of[-1,1]){const e=new T.Mesh(new T.ConeGeometry(.04,.14,5),bm);e.position.set(s*.07,2.12,-1.3);g.add(e)}
const tail=new T.Group();tail.position.set(0,1.5,1.0);tail.rotation.x=.4;tail.add(new T.Mesh(new T.ConeGeometry(.09,.9,6).translate(0,-.45,0),dm));g.add(tail);
const legs=[];for(const [x,z] of[[-.25,-.65],[.25,-.65],[-.25,.7],[.25,.7]]){const l=new T.Group();l.position.set(x,1.15,z);l.add(new T.Mesh(new T.CylinderGeometry(.07,.05,1.1,6).translate(0,-.55,0),bm),new T.Mesh(new T.BoxGeometry(.12,.1,.14).translate(0,-1.1,0),dm));g.add(l);legs.push(l)}
const cl=new T.Mesh(new T.BoxGeometry(.64,.05,.85),sd);cl.position.set(0,1.74,.05);const st=new T.Mesh(new T.BoxGeometry(.4,.1,.5),sd);st.position.set(0,1.81,.1);g.add(cl,st);
for(const s of[-1,1]){const cp=new T.Mesh(new T.PlaneGeometry(.9,.55),saf);cp.rotation.y=Math.PI/2;cp.position.set(s*.52,1.38,.05);g.add(cp);const tr=new T.Mesh(new T.BoxGeometry(.03,.04,.9),gold);tr.position.set(s*.52,1.1,.05);g.add(tr)}
return{g,legs,tail}}
const HZ=mkHorse(0x7a4422);put(HZ.g,-3,25.5);col(-3,25.5,1.0);
for(const [x,z,r,c] of[[14,24.8,2.4,0x3a2a1c],[17.4,25,3.6,0xc9b48a]]){const h=mkHorse(c);h.g.rotation.y=r;put(h.g,x,z);col(x,z,.9);h.tail.rotation.x=.4}

/* ---- dhanush stand ---- */
const tools=new T.Group();
{const g=new T.Group();for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.07,.08,1.9,6),wood);p.position.set(s*1.3,.95,0);g.add(p)}
const bar=new T.Mesh(new T.BoxGeometry(2.8,.09,.09),wood);bar.position.y=1.75;g.add(bar);
for(let i=0;i<3;i++){const b=new T.Mesh(bowG,bowM);b.position.set(-.8+i*.8,1.2,.12);b.rotation.y=Math.PI;tools.add(b)}
const q=new T.Mesh(new T.CylinderGeometry(.12,.09,.7,10),mat(0x5a3a1c,.9));q.position.set(1.9,.35,.3);q.rotation.z=-.12;tools.add(q);
for(let i=0;i<5;i++){const a=arrowMesh();a.scale.setScalar(.75);a.rotation.order='YXZ';a.rotation.set(-1.45+i*.05,Math.PI,0);a.position.set(1.9+(i-2)*.03,.75,.3+(i-2)*.02);tools.add(a)}
g.add(tools);g.rotation.y=Math.PI/2;put(g,9.5,24);col(9.5,22.7,.15);col(9.5,25.3,.15)}

/* ---- lakshya board: har jeete run par ek diya ---- */
const LN=[];
{const g=new T.Group();for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.06,.07,2.7,6),wood);p.position.set(s*1.3,1.35,0);g.add(p)}
const bt=cvs(256,64,c=>{c.fillStyle='#7a5a3a';c.fillRect(0,0,256,64);c.fillStyle='#f3e6c8';c.font='bold 28px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('ASHVAROHI',128,34)});bt.wrapS=bt.wrapT=T.ClampToEdgeWrapping;
const bd=new T.Mesh(new T.BoxGeometry(2.8,.6,.08),new T.MeshStandardMaterial({map:bt,roughness:.9}));bd.position.y=2.5;g.add(bd);
for(let i=0;i<3;i++){const m=mat(0x553322,.6,{emissive:0x000000}),l=new T.Mesh(new T.SphereGeometry(.2,10,8),m);l.position.set(-.8+i*.8,1.85,0);const c=new T.Mesh(new T.CylinderGeometry(.01,.01,.45,4),cord);c.position.set(-.8+i*.8,2.3,0);g.add(l,c);LN.push(m)}
g.rotation.y=-.5;put(g,7,17);col(7,17,.9)}
const lit=(m,on)=>{m.color.setHex(on?0xffd070:0x553322);m.emissive.setHex(on?0xffa020:0);m.emissiveIntensity=on?1.6:0};

/* ---- Sumantra (shahi sarathi) ---- */
const sum=human({cl:0xe9e0c8,sw:0x2f5a8a,hr:0x1a1008});
{const tb=new T.Mesh(new T.SphereGeometry(.15,10,8),mat(0xe8791a,.9));tb.scale.set(1.2,.8,1.2);tb.position.set(0,.68,0);sum.up.add(tb)}
sum.g.rotation.y=-Math.PI/2;put(sum.g,4,21);col(4,21,.5);

/* ---- lakshya (target boards) ---- */
const CF=[
[[5,14],[5,8],[5,2],[5,-4],[5,-10],[5,-16]],
[[5.5,15],[-10.5,10],[5.5,5],[-10.5,0],[5.5,-5],[-10.5,-10],[5.5,-15],[-10.5,-20]],
[[5.5,15,1.3,0],[-10.5,10,1.3,2],[5.5,5,1.6,1],[-10.5,0,1.3,3],[5.5,-5,1.6,2],[-10.5,-10,1.3,4],[5.5,-15,1.6,0],[-10.5,-20,1.3,1]]];
const TG=[];
for(let i=0;i<8;i++){const g=new T.Group(),pole=new T.Mesh(new T.CylinderGeometry(.06,.08,1,6),wood),bd=new T.Mesh(new T.CylinderGeometry(.62,.62,.07,20),[mat(0xe8651a,.6),mat(0xffffff,.6,{map:ringT}),mat(0xe8651a,.6)]);bd.rotation.z=Math.PI/2;g.add(pole,bd);g.visible=false;sc.add(sh(g));
TG.push({g,pole,bd,alive:false,on:false,x:0,z:0,z0:0,y:0,A:0,w:1.1,ph:0,vz:0,vy:0})}
const FR=[],fgm=new T.BoxGeometry(.1,.03,.08),fmm=mat(0xe8651a,.7);
for(let i=0;i<36;i++){const m=new T.Mesh(fgm,fmm);m.visible=false;sc.add(m);FR.push({m,v:new T.Vector3(),life:0})}
function shatter(x,y,z){let k=0;for(const f of FR){if(f.life>0)continue;f.life=.9+rs()*.3;f.m.visible=true;f.m.scale.setScalar(1);f.m.position.set(x,y,z);f.v.set(rb(-2.5,2.5),rb(.5,3),rb(-2.5,2.5));f.m.rotation.set(rs()*6,rs()*6,rs()*6);if(++k>=9)break}}

/* ---- arrows ---- */
const AR=[];for(let i=0;i<16;i++){const g=arrowMesh();g.visible=false;sc.add(sh(g));AR.push({g,p:new T.Vector3(),q:new T.Vector3(),v:new T.Vector3(),on:false,stuck:false,life:0,end:0})}
const SEG=new T.Vector3(),AV=new T.Vector3();
const near=(a,tg)=>{const wx=SX+tg.x,wy=tg.y,wz=SZ+tg.z;SEG.subVectors(a.p,a.q);const l2=SEG.lengthSq()||1e-6;AV.set(wx-a.q.x,wy-a.q.y,wz-a.q.z);let t=AV.dot(SEG)/l2;t=Math.max(0,Math.min(1,t));const dx=a.q.x+SEG.x*t-wx,dy=a.q.y+SEG.y*t-wy,dz=a.q.z+SEG.z*t-wz;return dx*dx+dy*dy+dz*dz<.6};

/* ---- first-person bow ---- */
const FB=new T.Group(),fbow=new T.Mesh(bowG,bowM),fgp=new T.Mesh(new T.CylinderGeometry(.024,.024,.17,8),gripM),
sg=new T.BufferGeometry().setFromPoints([new T.Vector3(0,.5,0),new T.Vector3(0,0,0),new T.Vector3(0,-.5,0)]),fstr=new T.Line(sg,new T.LineBasicMaterial({color:0xf1ead8})),
lh=new T.Mesh(new T.SphereGeometry(.05,8,6),skin),fa=arrowMesh(),rh=new T.Group();
const limb=(a,b,r)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r*.85,1,6).rotateX(Math.PI/2),skin);m.position.copy(a).add(b).multiplyScalar(.5);m.scale.z=a.distanceTo(b);m.lookAt(b);return m};
fa.rotation.y=Math.PI;rh.add(new T.Mesh(new T.SphereGeometry(.05,8,6),skin),limb(new T.Vector3(0,0,0),new T.Vector3(.25,-.5,.7),.04));
FB.add(fbow,fgp,fstr,lh,fa,rh,limb(new T.Vector3(0,-.02,0),new T.Vector3(-.2,-.55,.8),.045));
FB.scale.setScalar(.6);FB.visible=false;cam.add(FB);
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));bm.visible=false;sc.add(bm);

/* ---- logic ---- */
const M={on:false,step:0,r:0,h:0,ar:0,live:false,bow:false,rd:false,waiting:''};
let touchOwner=null,draw=false,pow=0,cd=0,kick=0,pull=0,tw=false,lx=-3,hz=25,hv=0,ph=0,cdn=0,gal=0,endT=0;
const NEED=[4,6,6],ARR=[10,12,12],NT=[6,8,8],SL=['','1/5 Sumantra se milo','2/5 Dhanush stand','3/5 Shahi ghoda','','5/5 Sumantra ko pranam'];
const GP=[SX+4,SZ+21],SP=[SX+9.5,SZ+24],HP=[SX-3,SZ+25.5];
function clear(){for(const tg of TG){tg.alive=tg.on=false;tg.g.visible=false}for(const a of AR){a.on=false;a.g.visible=false}}
function setup(r){clear();CF[r].forEach((c,i)=>{const tg=TG[i],side=c[0]>-3?1:-1;Object.assign(tg,{x:c[0],z0:c[1],z:c[1],A:c[2]||0,ph:c[3]||0,on:true,alive:true});tg.bd.rotation.z=side*Math.PI/2;tg.pole.position.x=side*.09})}
function startRun(){M.waiting='';ph=0;cdn=3.6;hv=0;lx=-3;hz=24.5;M.h=0;M.live=false;M.ar=ARR[M.r];setup(M.r);yaw=0;pitch=0;toast('\uD83D\uDC0E Run '+(M.r+1)+'/3 \u2014 taiyaar ho jao! '+NT[M.r]+' lakshya, '+NEED[M.r]+' bhedne hain')}
function roundWin(){clear();lit(LN[M.r],true);M.r++;blip(660,990);missionTimeout(()=>blip(880,1320),300);
if(M.r>=3){M.rd=false;M.step=5;P.x=SX+2;P.z=SZ+22;P.vx=P.vz=0;yaw=Math.PI/2;pitch=0;HZ.g.position.set(HP[0],H(HP[0],HP[1]),HP[1]);say(SN,'Shabash, rajkumar! Teeno daud sampann \u2014 ghode par bhi tumhara nishana achook raha. Ab mere paas aao.',9000)}
else{M.waiting='next';say(SN,'Uttam! Daud '+M.r+' jeeti. '+(M.r===1?'Ab dono taraf \u2014 nadi ki ore bhi lakshya hain!':'Ab lakshya khud chal rahe hain \u2014 unki chaal ke aage nishana lo!'),6500);missionTimeout(()=>{if(M.on&&M.step===4)startRun()},3800)}}
function roundFail(){M.waiting='retry';clear();say(SN,'Dhairya, rajkumar. '+NEED[M.r]+' lakshya bhedne the, tumne '+M.h+' bhede. Dhanush poora kheencho aur ghode ki gati ke saath nishana lo \u2014 phir se!',6500);missionTimeout(()=>{if(M.on&&M.step===4)startRun()},3300)}
function hitT(tg){shatter(SX+tg.x,tg.y,SZ+tg.z);tg.alive=false;tg.g.visible=false;if(M.step===4&&M.live){M.h++;blip(660,990);toast('\uD83C\uDFAF Lakshya bhed diya! '+M.h+'/'+NEED[M.r])}}
function dstart(){if(!M.on||!M.bow||M.step<3||M.step>5||cd>0||draw)return;if(M.step===4&&M.live&&M.ar<=0)return;draw=true;pow=0;tw=false}
function shoot(){const pw=pow;draw=false;pow=0;if(pw<.1)return;
if(M.step===4&&M.live){if(M.ar<=0)return;M.ar--}
const cy=Math.cos(pitch),dir=new T.Vector3(-Math.sin(yaw)*cy,Math.sin(pitch),-Math.cos(yaw)*cy),sp=20+34*pw,cp=cam.position,
org=new T.Vector3(cp.x+dir.x*.7+Math.cos(yaw)*.12,cp.y+dir.y*.7-.1,cp.z+dir.z*.7-Math.sin(yaw)*.12),rv=new T.Vector3(0,0,M.rd?-hv:0),vel=dir.clone().multiplyScalar(sp).add(rv);
if(pw>.5&&M.step===4&&M.live){let best=isTouch?.92:.95,bn=null;
for(const tg of TG){if(!tg.alive)continue;const tp=new T.Vector3(SX+tg.x,tg.y,SZ+tg.z),t=Math.max(.05,tp.distanceTo(org)/sp);tp.z+=tg.vz*t;tp.y+=tg.vy*t+.5*9.8*t*t;
const nd=tp.sub(org).divideScalar(t).sub(rv),c=nd.clone().normalize().dot(dir);if(c>best){best=c;bn=nd}}
if(bn)vel.copy(bn)}
const a=AR.find(x=>!x.on)||AR[0];a.on=true;a.stuck=false;a.life=0;a.p.copy(org);a.q.copy(org);a.v.copy(vel);a.g.visible=true;a.g.position.copy(org);a.g.lookAt(org.x+vel.x,org.y+vel.y,org.z+vel.z);
cd=.3;kick=1;blip(520,240);if(pw<.35&&!tw){tw=true;toast('Dhanush poora kheencho \u2014 zor se tir jayega')}}
function drel(){if(draw)shoot()}
function stepArrows(dt){const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;
for(const a of AR){if(!a.on)continue;a.life+=dt;
if(a.stuck){if(a.life>a.end){a.on=false;a.g.visible=false}continue}
for(let i=0;i<n&&a.on&&!a.stuck;i++){a.q.copy(a.p);a.p.addScaledVector(a.v,h);a.v.y-=9.8*h;
for(const tg of TG)if(tg.alive&&near(a,tg)){hitT(tg);a.on=false;a.g.visible=false;break}
if(!a.on)break;
if(a.p.y<SY-.45&&Math.abs(a.p.x-RX)<9.5&&Math.abs(a.p.z-SZ)<34){a.on=false;a.g.visible=false;break}
if(a.p.y<H(a.p.x,a.p.z)+.04){a.p.y=H(a.p.x,a.p.z)+.04;a.stuck=true;a.end=a.life+5}}
if(!a.on)continue;
if(a.life>6||Math.hypot(a.p.x-SX,a.p.z-SZ)>120){a.on=false;a.g.visible=false;continue}
a.g.position.copy(a.p);if(!a.stuck)a.g.lookAt(a.p.x+a.v.x,a.p.y+a.v.y,a.p.z+a.v.z)}}
function start(){touchOwner=null;M.waiting='';M.on=true;M.step=1;M.r=0;M.h=0;M.live=false;M.bow=false;M.rd=false;draw=false;pow=0;tools.visible=true;LN.forEach(m=>lit(m,false));clear();
HZ.g.position.set(HP[0],H(HP[0],HP[1]),HP[1]);HZ.g.rotation.y=0;
$('m5p').style.display='';$('m2p').style.display=$('m3p').style.display=$('m4p').style.display='none';$('m6p').style.display='none';
missionTimeout(()=>say('\uD83D\uDCDC Mission 5 \u00B7 Mounted Archery','<b>Sarayu nadi ke tat</b> (trail ke west side, <b>SARAYU TAT</b> sign) par shahi sarathi Sumantra ke paas jao. Shahi ghode par sawar hokar daudte hue lakshya bhedne hain!',11000),400)}
function stop(){touchOwner=null;M.waiting='';M.on=false;M.live=false;M.bow=false;M.rd=false;draw=false;pow=cd=kick=pull=0;clear();for(const f of FR){f.life=0;f.m.visible=false}FB.visible=false;bm.visible=false;$('m5x').style.display=$('m5d').style.display='none';$('m5p').style.display='none';HZ.g.position.set(HP[0],H(HP[0],HP[1]),HP[1])}
function tgt(){const s=M.step;if(s===1||s===5)return[GP[0],GP[1],SN];if(s===2)return[SP[0],SP[1],'Dhanush stand'];if(s===3)return[HP[0],HP[1],'Shahi ghoda Vayuvega'];return null}
function tick(){if(!M.on)return;const s=M.step;
if(s===1&&dd(GP)<4.2){M.step=2;say(SN,'Jai Shri Ram, rajkumar! Raja Dasharath ke ashwa Vayuvega par <b>ashvaroh dhanurvidya</b> sikhni hai. Pehle <b>dhanush stand</b> se bow aur tarkash uthao.',10000)}
else if(s===2&&dd(SP)<2.6){M.bow=true;tools.visible=false;M.step=3;blip(500,800);toast('\uD83C\uDFF9 Bow + tarkash mil gaye');say(SN,'Ab <b>shahi ghode</b> ke paas jao \u2014 sawari apne aap ho jayegi. '+(isTouch?'Daud mein <b>left stick aage / peeche</b> se gati, <b>daayen / baayen</b> se kinare-kinare chalo. <b>🏹 dabaye rakho</b> aur right-side swipe se lakshya dekho, phir button chhodo.':'Daud mein <b>W / S</b> se gati, <b>A / D</b> se kinare-kinare chalo, dhanush ke liye <b>F / Space / mouse dabaye rakho</b> aur daayen-baayen ghoom kar lakshya dekho.'),16000)}
else if(s===3&&dd(HP)<3.4){M.rd=true;M.step=4;M.r=0;P.x=SX-3;P.z=SZ+24.5;P.vx=P.vz=0;blip(500,800);say(SN,'Vayuvega par sawar! Lakshya <b>daayen (jungle) ki ore</b> aur <b>baayen (nadi) ki ore</b> hain. Tir ko ghode ki gati ke aage chhodo \u2014 zor se kheenchne par halka aim-assist milta hai.',11000);startRun()}
else if(s===5&&dd(GP)<4.2){M.step=6;blip(1046,1568);missionTimeout(()=>blip(1046,1568),450);say(SN,'Sadhu! Ghode par chadhe hue bhi tumhara lakshya achook hai. Sarayu ka ashirwad tumhare saath hai.',9000);markMissionComplete(5);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m5win').style.display='flex'},3500)}
setNavText('m5s',M.step>5?'Poora \u2705':M.step===4?(M.waiting?'Run '+(M.r+1)+'/3 · '+(M.waiting==='retry'?'Dobara taiyaar':'Agli daud — taiyaar'):'Run '+(M.r+1)+'/3 \u00B7 \uD83C\uDFAF '+M.h+'/'+NEED[M.r]+' \u00B7 \uD83C\uDFF9 '+M.ar):SL[M.step]);
if(M.rd)cam.position.y=playerGround(P.x,P.z)+2.6+Math.sin(gal*2)*.05*Math.min(1,hv/5);
const t=tgt(),a=$('oa');
if(M.step>5){setNavText('og','\u2705 Mission 5 poora');setNavText('od','');a.style.display='none';bm.visible=false;return}
if(M.step===4){setNavText('og',M.waiting||ph===0?'Taiyaar:':'Lakshya:');setNavText('od',M.waiting?'--':ph===0?Math.max(0,Math.ceil(cdn))+'s':M.h+'/'+NEED[M.r]);a.style.display='none';bm.visible=false;return}
const dx=t[0]-P.x,dz=t[1]-P.z;setNavText('og',t[2]+':');setNavText('od',Math.round(Math.hypot(dx,dz))+' m');a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;bm.visible=true;bm.position.set(t[0],objectiveGround(t[0],t[1])+20,t[1])}
function anim(t,dt){
wtT.offset.y-=dt*.05;boat.position.y=SY-.42+Math.sin(t*1.1)*.03;boat.rotation.z=Math.sin(t*.9)*.02;
/* ghoda ki sawari */
if(M.on&&M.rd){
const fwd=Math.max(-1,Math.min(1,((K.KeyW||K.ArrowUp)?1:0)-((K.KeyS||K.ArrowDown)?1:0)-jy)),str=Math.max(-1,Math.min(1,(K.KeyD?1:0)-(K.KeyA?1:0)+jx));
if(ph===0){hv=0;cdn-=dt;if(cdn<=0){ph=1;M.live=true;toast('\uD83D\uDC0E Daud shuru \u2014 nishana lagao!');blip(660,990)}}
else if(ph===1){const tv=5.5+(fwd>0?fwd*3.5:fwd*2.5);hv+=(tv-hv)*Math.min(1,dt*2);hz-=hv*dt;lx=Math.max(-5.2,Math.min(-.6,lx+str*3.4*dt));
if(hz<=-26){ph=2;M.live=false;endT=1.4;toast('\uD83C\uDFC1 Vijay dwar paar!')}}
else if(ph===2){hv+=(0-hv)*Math.min(1,dt*3);hz-=hv*dt;endT-=dt;if(endT<=0){ph=3;if(M.h>=NEED[M.r])roundWin();else roundFail()}}
if(M.rd){P.x=SX+lx;P.z=SZ+hz;P.vx=P.vz=0;HZ.g.position.set(P.x,playerGround(P.x,P.z),P.z+.35);HZ.g.rotation.y=0}}
gal+=dt*(M.rd?hv:0)*1.9;
const gl=M.rd&&hv>.4;HZ.legs.forEach((l,i)=>{l.rotation.x+=((gl?Math.sin(gal+(i%2?Math.PI:0)+(i>1?.8:0))*.7:0)-l.rotation.x)*Math.min(1,dt*14)});HZ.tail.rotation.z=Math.sin(t*(gl?9:1.6))*(gl?.25:.1);
if(M.rd)HZ.g.position.y+=Math.abs(Math.sin(gal))*.06*Math.min(1,hv/5);
/* lakshya */
for(const tg of TG){if(!tg.on)continue;const a=tg.w*t+tg.ph,b=1.7*t+tg.ph;tg.z=tg.z0+tg.A*Math.sin(a);tg.vz=tg.A*tg.w*Math.cos(a);tg.y=SY+1.5+(tg.A?.2*Math.sin(b):0);tg.vy=tg.A?.34*Math.cos(b):0;
const wx=SX+tg.x,wz=SZ+tg.z,gy=H(wx,wz),hh=Math.max(.3,tg.y-gy);tg.g.position.set(wx,gy,wz);tg.bd.position.y=hh;tg.pole.scale.y=hh;tg.pole.position.y=hh/2;tg.g.visible=tg.alive}
if(cd>0)cd-=dt;if(draw)pow=Math.min(1,pow+dt/.85);
stepArrows(dt);
for(const f of FR){if(f.life<=0)continue;f.life-=dt;if(f.life<=0){f.m.visible=false;continue}f.v.y-=9.8*dt;f.m.position.x+=f.v.x*dt;f.m.position.y+=f.v.y*dt;f.m.position.z+=f.v.z*dt;f.m.rotation.x+=8*dt;f.m.rotation.z+=5*dt;if(f.life<.3)f.m.scale.setScalar(f.life/.3)}
FLG.forEach((f,i)=>{f.rotation.y=Math.sin(t*2.2+i)*.35});
{const dx=P.x-GP[0],dz=P.z-GP[1];if(Math.hypot(dx,dz)<14){let e=Math.atan2(dx,dz)-sum.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));sum.g.rotation.y+=e*Math.min(1,dt*6)}sum.up.rotation.z=Math.sin(t*.8)*.02}
/* first-person bow */
const on=M.on&&M.bow&&M.step>=3&&M.step<=5;
kick=Math.max(0,kick-dt*5);pull+=((draw?pow*.42:0)-pull)*Math.min(1,dt*(draw?10:30));
FB.visible=on;if(on){FB.position.set(-.3,-.14,-.85+.06*kick);FB.rotation.set(.05,.08,.1);
const pa=sg.attributes.position;if(!Object.is(pa.getZ(1),Math.fround(pull))){pa.setZ(1,pull);pa.needsUpdate=true}rh.position.z=pull;fa.position.z=pull-.4}fa.visible=on&&(draw||cd<=0);
if(M.on){const fv=on?70-10*(pull/.42):70;if(Math.abs(cam.fov-fv)>.05){cam.fov=fv;cam.updateProjectionMatrix()}}
updateBowHud(on,draw,pow);bm.material.opacity=.16+.08*Math.sin(t*3)}
function updateBowHud(on,draw,pow){
 const display=on?'block':'none',width=(draw?pow*100:0)+'%',touch=on&&isTouch?'block':'none';
 const x=$('m5x').style,p=$('m5pw').style,d=$('m5d').style;
 if(x.display!==display)x.display=display;
 if(p.width!==width)p.width=width;
 setNavText('m5ar','\uD83C\uDFF9 '+(M.step===4?(M.waiting?'—':M.ar):'\u221E'));
 if(d.display!==touch)d.display=touch;
}
addEventListener('keydown',e=>{if((e.code==='KeyF'||e.code==='Space')&&e.target.tagName!=='INPUT'&&!e.repeat)dstart()});
addEventListener('keyup',e=>{if(e.code==='KeyF'||e.code==='Space')drel()});
cv.addEventListener('mousedown',e=>{if(e.button===0&&document.pointerLockElement===cv)dstart()});
addEventListener('mouseup',e=>{if(e.button===0)drel()});
function cancelInput(){touchOwner=null;draw=false;pow=0}
{const b=$('m5d'),owns=e=>Array.from(e.changedTouches).some(t=>t.identifier===touchOwner);
b.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();if(touchOwner!==null||draw||!e.changedTouches.length)return;dstart();if(draw)touchOwner=e.changedTouches[0].identifier},{passive:false});
b.addEventListener('touchend',e=>{e.preventDefault();if(touchOwner===null||!owns(e))return;touchOwner=null;drel()},{passive:false});
b.addEventListener('touchcancel',e=>{if(touchOwner!==null&&owns(e))cancelInput()})}
return{tick,anim,start,stop,cancelInput,rd:()=>M.rd,mkHorse}})();

