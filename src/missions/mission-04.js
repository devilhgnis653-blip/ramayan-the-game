/* ======== MISSION 4 : Target Practice (Dhanurvidya Maidan, chalte clay targets par training bow) ======== */
const M4=(()=>{
const mat=(c,r=.9,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r},o));
const {say,toast,blip}=MM,BY=H(BX,BZ),dd=a=>Math.hypot(P.x-a[0],P.z-a[1]),GN='Guru Vashistha';
const rs=(()=>{let s=4004;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const sh=o=>{o.traverse(m=>{if(m.isMesh&&m.material.blending!==T.AdditiveBlending){m.castShadow=m.receiveShadow=true}});return o};
const put=(o,x,z,y=0)=>{o.position.set(BX+x,BY+y,BZ+z);sc.add(sh(o));return o};
const col=(x,z,r)=>cols.push([BX+x,BZ+z,r]);
const wood=mat(0x8a6a3a,.9),dark=mat(0x4a3626,1),saf=mat(0xe8791a,.9,{side:T.DoubleSide}),skin=mat(0xa87048,.8),cord=mat(0xc9a35a,1);

/* ---- textures ---- */
const dirt=cvs(128,128,(g,w,h)=>{g.fillStyle='#8f7350';g.fillRect(0,0,w,h);for(let i=0;i<700;i++){const v=110+rs()*70|0;g.fillStyle=`rgb(${v+25},${v},${v-30})`;g.fillRect(rs()*w,rs()*h,2,2)}});dirt.repeat.set(7,7);
const lane=cvs(128,128,(g,w,h)=>{g.fillStyle='#d6bd85';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){const v=170+rs()*60|0;g.fillStyle=`rgb(${v+20},${v},${v-50})`;g.fillRect(rs()*w,rs()*h,2,2)}g.strokeStyle='rgba(120,90,50,.3)';for(let y=6;y<h;y+=10){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}});lane.repeat.set(4,6);
const hay=cvs(128,64,(g,w,h)=>{g.fillStyle='#c9a13c';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){const v=150+rs()*90|0;g.strokeStyle=`rgb(${v},${v*.82|0},${v*.3|0})`;g.beginPath();const x=rs()*w,y=rs()*h;g.moveTo(x,y);g.lineTo(x+rb(-14,14),y+rb(-3,3));g.stroke()}g.strokeStyle='#6a4a1a';g.lineWidth=3;for(const x of[30,98]){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}});
const thatch=cvs(128,128,(g,w,h)=>{g.fillStyle='#b8933f';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){const v=120+rs()*90|0;g.strokeStyle=`rgb(${v},${v*.8|0},${v*.35|0})`;g.beginPath();const x=rs()*w,y=rs()*h;g.moveTo(x,y);g.lineTo(x+rb(-3,3),y+rb(8,22));g.stroke()}});thatch.repeat.set(4,2);
const ringT=cvs(128,128,(g,w,h)=>{const cl=['#e8651a','#fff3d6','#e8651a','#1a1008','#e8651a'];for(let i=0;i<5;i++){g.fillStyle=cl[i];g.beginPath();g.arc(64,64,62-i*12,0,6.283);g.fill()}});ringT.wrapS=ringT.wrapT=T.ClampToEdgeWrapping;

/* ---- maidan floor, shooting lane, pagdandi, shooting pad ---- */
const flat=(g,c,p,m)=>{const q=new T.Mesh(g,mat(c,1,{map:m,polygonOffset:true,polygonOffsetFactor:p,polygonOffsetUnits:p}));q.rotation.x=-Math.PI/2;q.receiveShadow=true;return q};
put(flat(new T.CircleGeometry(18.5,48),0xffffff,-2,dirt),0,0,.06);
put(flat(new T.PlaneGeometry(16,24),0xffffff,-4,lane),0,-2,.08);
put(flat(new T.CircleGeometry(1.15,28),0xe8791a,-6),0,10,.1);
put(flat(new T.RingGeometry(1.15,1.3,32),0xa8452a,-8),0,10,.12);
put(flat(new T.PlaneGeometry(16,.14),0xf3e6c8,-6),0,11.6,.1);
{const pz=BZ+8,x0=tx(pz)+2.2,x1=BX-14,L=x1-x0,g=new T.PlaneGeometry(L,2.2,Math.ceil(L),1);g.rotateX(-Math.PI/2);
const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i)+(x0+x1)/2,pz+p.getZ(i))+.07);
const pt=dirt.clone();pt.needsUpdate=true;pt.repeat.set(L/2.5,1);
const q=new T.Mesh(g,mat(0xffffff,1,{map:pt,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));q.position.set((x0+x1)/2,0,pz);q.receiveShadow=true;sc.add(q)}
sign(tx(BZ+8)+3.4,BZ+10.4,'DHANURVIDYA');

/* ---- torana gate (maidan ka pravesh dwar) ---- */
{const g=new T.Group();for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.12,.15,3.4,8),wood);p.position.set(0,1.7,s*1.7);g.add(p)}
const b=new T.Mesh(new T.BoxGeometry(.22,.22,4.2),wood);b.position.y=3.4;g.add(b);
for(let i=0;i<9;i++){const m=new T.Mesh(new T.SphereGeometry(.13,8,6),mat(i%2?0xe8791a:0xf1c232,.8));m.position.set(0,3.15-.2*Math.sin(i/8*Math.PI),-1.6+i*.4);g.add(m)}
for(let i=0;i<7;i++){const f=new T.Mesh(new T.ConeGeometry(.14,.5,3),saf);f.rotation.x=Math.PI;f.position.set(0,3.1,-1.2+i*.4);g.add(f)}
put(g,-14,8);col(-14,6.3,.35);col(-14,9.7,.35)}

/* ---- bow + arrow models ---- */
const bowG=new T.TorusGeometry(.5,.016,6,22,Math.PI);bowG.rotateZ(-Math.PI/2);bowG.rotateY(Math.PI/2);
const bowM=mat(0x6a3f1c,.7),strM=mat(0xf1ead8,1),gripM=mat(0xc0301a,.9);
const bowMesh=()=>{const g=new T.Group(),l=new T.Mesh(bowG,bowM),s=new T.Mesh(new T.CylinderGeometry(.004,.004,1,4),strM),gp=new T.Mesh(new T.CylinderGeometry(.022,.022,.16,8),gripM);g.add(l,s,gp);return g};
const shaftG=new T.CylinderGeometry(.013,.013,.8,5).rotateX(Math.PI/2),tipG=new T.ConeGeometry(.028,.12,6).rotateX(Math.PI/2).translate(0,0,.46),fG=new T.PlaneGeometry(.12,.05).translate(0,0,-.34);
const shM=mat(0xd8c08a,.7),tipM=mat(0x888888,.4,{metalness:.6}),fM=mat(0xc0301a,.8,{side:T.DoubleSide});
const arrowMesh=()=>{const g=new T.Group(),a=new T.Mesh(shaftG,shM),b=new T.Mesh(tipG,tipM),f1=new T.Mesh(fG,fM),f2=f1.clone();f2.rotation.z=Math.PI/2;g.add(a,b,f1,f2);return g};

/* ---- dhanush stand: training bows + tarkash ---- */
const tools=new T.Group();
{const g=new T.Group();for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.07,.08,1.9,6),wood);p.position.set(s*1.3,.95,0);g.add(p)}
const br=new T.Mesh(new T.BoxGeometry(2.8,.09,.09),wood);br.position.y=1.75;g.add(br);
for(let i=0;i<3;i++){const b=bowMesh();b.position.set(-.8+i*.8,1.2,.12);b.rotation.y=Math.PI;tools.add(b)}
const q=new T.Mesh(new T.CylinderGeometry(.12,.09,.7,10),mat(0x5a3a1c,.9));q.position.set(1.9,.35,.3);q.rotation.z=-.12;tools.add(q);
for(let i=0;i<5;i++){const a=arrowMesh();a.scale.setScalar(.75);a.rotation.set(-1.45+i*.05,0,0);a.rotation.order='YXZ';a.rotation.y=Math.PI;a.position.set(1.9+(i-2)*.03,.75,.3+(i-2)*.02);tools.add(a)}
g.add(tools);put(g,-7,12.5);col(-8.3,12.5,.15);col(-5.7,12.5,.15)}

/* ---- target rails (chalte lakshya) ---- */
const RZ=[-8,-12.5],RY=[4.6,5.4];
for(let i=0;i<2;i++){const g=new T.Group(),hw=11.4+i*.6;for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.14,.18,RY[i]+.7,8),wood);p.position.set(s*hw,(RY[i]+.7)/2,0);g.add(p);col(s*hw,RZ[i],.3);
const f=new T.Mesh(new T.PlaneGeometry(.8,.5).translate(.4,0,0),saf);f.position.set(s*hw,RY[i]+.45,0);f.rotation.y=s>0?Math.PI:0;g.add(f)}
const bm=new T.Mesh(new T.BoxGeometry(hw*2,.14,.14),dark);bm.position.y=RY[i]+.1;g.add(bm);put(g,0,RZ[i])}

/* ---- clay target launchers (trap) ---- */
const LA=[];
for(const s of[-1,1]){const g=new T.Group(),b=new T.Mesh(new T.BoxGeometry(1.1,.6,1.1),dark),pl=new T.Mesh(new T.CylinderGeometry(.08,.1,.7,8),wood),arm=new T.Group(),ab=new T.Mesh(new T.BoxGeometry(1.5,.07,.14),wood),cup=new T.Mesh(new T.CylinderGeometry(.2,.17,.05,12),mat(0xe8651a,.7));
b.position.y=.3;pl.position.y=.95;arm.position.y=1.3;ab.position.x=-s*.6;cup.position.set(-s*1.3,.06,0);arm.add(ab,cup);g.add(b,pl,arm);
for(let i=0;i<4;i++){const c=new T.Mesh(new T.CylinderGeometry(.2,.16,.06,12),mat(0xe8651a,.7));c.position.set(s*.2,.63+i*.06,.2);g.add(c)}
put(g,s*12.5,-3);col(s*12.5,-3,.85);LA.push({arm,s,k:0})}

/* ---- haybale backstop (tir rokne ki deewar) + flags ---- */
{const hm=mat(0xffffff,1,{map:hay}),bg=new T.BoxGeometry(1.5,.75,.8);
for(let r=0;r<3;r++)for(let i=0;i<14;i++){const x=-10+(r%2?.75:0)+i*1.5;if(Math.abs(x)>10.4)continue;const wx=BX+x,wz=BZ-14.8,m=new T.Mesh(bg,hm);m.position.set(wx,H(wx,wz)+.375+r*.75,wz);m.rotation.y=(rs()-.5)*.06;sc.add(sh(m))}
for(let x=-10;x<=10;x+=1.5)col(x,-14.8,.9)}
const FLG=[];
const flag=(x,z,h)=>{const g=new T.Group(),p=new T.Mesh(new T.CylinderGeometry(.04,.05,h,6),wood),f=new T.Mesh(new T.PlaneGeometry(.9,.55).translate(.45,0,0),saf);p.position.y=h/2;f.position.y=h-.35;g.add(p,f);put(g,x,z);FLG.push(f)};
for(const x of[-8.8,8.8])for(const z of[-4,3,10])flag(x,z,3);
flag(-10.8,-14.8,4.6);flag(10.8,-14.8,4.6);

/* ---- darshak mandap (pavilion) ---- */
{const g=new T.Group(),fl=new T.Mesh(new T.BoxGeometry(4.2,.15,3.4),wood);fl.position.y=.08;g.add(fl);
for(const sx of[-1,1])for(const sz of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.1,.12,2.6,8),wood);p.position.set(sx*1.8,1.3,sz*1.4);g.add(p);col(12.5+sx*1.8,7.5+sz*1.4,.3)}
const rf=new T.Mesh(new T.ConeGeometry(2.9,1.5,4),mat(0xffffff,1,{map:thatch,side:T.DoubleSide}));rf.rotation.y=Math.PI/4;rf.position.y=3.35;g.add(rf);
const bn=new T.Mesh(new T.BoxGeometry(2.8,.1,.5),dark);bn.position.set(0,.55,-1.0);g.add(bn);
for(const s of[-1,1]){const l=new T.Mesh(new T.BoxGeometry(.1,.45,.4),dark);l.position.set(s*1.2,.3,-1.0);g.add(l)}
put(g,12.5,7.5)}

/* ---- lakshya board: har jeete round par ek diya/lantern ---- */
const LN=[];
{const g=new T.Group();for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.06,.07,2.7,6),wood);p.position.set(s*1.3,1.35,0);g.add(p)}
const bt=cvs(256,64,c=>{c.fillStyle='#7a5a3a';c.fillRect(0,0,256,64);c.fillStyle='#f3e6c8';c.font='bold 30px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('LAKSHYA',128,34)});bt.wrapS=bt.wrapT=T.ClampToEdgeWrapping;
const bd=new T.Mesh(new T.BoxGeometry(2.8,.6,.08),new T.MeshStandardMaterial({map:bt,roughness:.9}));bd.position.y=2.5;g.add(bd);
for(let i=0;i<3;i++){const m=mat(0x553322,.6,{emissive:0x000000}),l=new T.Mesh(new T.SphereGeometry(.2,10,8),m);l.position.set(-.8+i*.8,1.85,0);const c=new T.Mesh(new T.CylinderGeometry(.01,.01,.45,4),cord);c.position.set(-.8+i*.8,2.3,0);g.add(l,c);LN.push(m)}
g.rotation.y=-.9;put(g,11,1.5);col(11,1.5,.9)}
const lit=(m,on)=>{m.color.setHex(on?0xffd070:0x553322);m.emissive.setHex(on?0xffa020:0);m.emissiveIntensity=on?1.6:0};

/* ---- NPCs: Guru Vashistha + 2 shishya archers ---- */
// Immutable NPC primitive buffers are identical across every human factory
// call. Mesh pose/materials remain independent; never mutate or dispose
// these shared geometry handles per NPC.
const humanGeo={eye:new T.SphereGeometry(.018,5,4),robe:new T.CylinderGeometry(.2,.34,.9,10),torso:new T.CylinderGeometry(.19,.23,.45,10),head:new T.SphereGeometry(.14,10,8),arm:new T.CylinderGeometry(.045,.04,.5,6).translate(0,-.25,0)};
function human(o){const g=new T.Group(),up=new T.Group(),eg=humanGeo.eye,em=mat(0x111111,.4),sw=o.sw?mat(o.sw,.9):skin,
dh=new T.Mesh(humanGeo.robe,mat(o.cl,.95)),to=new T.Mesh(humanGeo.torso,sw),hd=new T.Mesh(humanGeo.head,skin),hr=new T.Mesh(humanGeo.head,mat(o.hr,1)),e1=new T.Mesh(eg,em),e2=e1.clone();
dh.position.y=.45;to.position.y=.22;hd.position.y=.56;hr.scale.set(1.1,.85,1.1);hr.position.set(0,.6,-.02);e1.position.set(-.05,.58,.125);e2.position.set(.05,.58,.125);up.add(to,hd,hr,e1,e2);up.position.y=.9;
const arm=s=>{const a=new T.Group();a.position.set(s*.25,.38,0);a.add(new T.Mesh(humanGeo.arm,sw));up.add(a);return a},ra=arm(1),la=arm(-1);
g.add(dh,up);return{g,up,ra,la}}
const guru=human({cl:0xf1ead8,sw:0xe8791a,hr:0xdddddd});
{const bd=new T.Mesh(new T.ConeGeometry(.09,.3,8),mat(0xeeeeee,1));bd.rotation.x=Math.PI;bd.position.set(0,.34,.1);guru.up.add(bd);
const st=new T.Mesh(new T.CylinderGeometry(.025,.025,1.7,6),wood);st.position.set(0,-.5,.06);guru.ra.add(st)}
guru.g.scale.setScalar(1.02);put(guru.g,-3.5,12.5);col(-3.5,12.5,.5);
const AC=[],ACT=[[6,12.2,0],[8.3,12.2,1.7]];
for(const [x,z,off] of ACT){const a=human({cl:0xf1ead8,hr:0x1a1008}),b=bowMesh(),ar=arrowMesh();b.position.set(-.25,.4,.62);b.rotation.y=Math.PI;ar.position.set(-.25,.4,.3);a.up.add(b,ar);a.la.rotation.x=-1.45;a.g.rotation.y=Math.PI;a.g.scale.setScalar(.95);put(a.g,x,z);col(x,z,.45);AC.push({a,ar,off})}

/* ---- clay targets (tootne wale) ---- */
const mkDisc=()=>{const g=new T.Group(),m=new T.Mesh(new T.CylinderGeometry(.27,.21,.07,18),[mat(0xe8651a,.6),mat(0xffffff,.6,{map:ringT}),mat(0xe8651a,.6)]);m.rotation.x=Math.PI/2;g.add(m);g.visible=false;sc.add(sh(g));return{g,m}};
const TG=[];
for(let i=0;i<8;i++){const d=mkDisc(),k=i<5?'rail':'fly',o={k,g:d.g,m:d.m,alive:false,on:false,rs:0,x:0,y:2.4,z:RZ[0],vx:0,vy:0,vz:0,lane:0,A:8,w:.5,ph:0,y0:2.4,bob:0,car:null,rope:null};
if(k==='rail'){o.car=new T.Mesh(new T.BoxGeometry(.4,.14,.2),dark);o.rope=new T.Mesh(new T.CylinderGeometry(.012,.012,1,4),cord);o.car.visible=o.rope.visible=false;sc.add(o.car,o.rope)}
TG.push(o)}
const FR=[],fgm=new T.BoxGeometry(.09,.02,.07),fmm=mat(0xe8651a,.7);
for(let i=0;i<36;i++){const m=new T.Mesh(fgm,fmm);m.visible=false;sc.add(m);FR.push({m,v:new T.Vector3(),life:0})}
function shatter(x,y,z,v){let k=0;for(const f of FR){if(f.life>0)continue;f.life=.9+rs()*.3;f.m.visible=true;f.m.scale.setScalar(1);f.m.position.set(x,y,z);f.v.set(rb(-2.5,2.5)+v.x*.25,rb(.5,3)+v.y*.25,rb(-2.5,2.5)+v.z*.25);f.m.rotation.set(rs()*6,rs()*6,rs()*6);if(++k>=9)break}}

/* ---- arrows ---- */
const AR=[];for(let i=0;i<16;i++){const g=arrowMesh();g.visible=false;sc.add(sh(g));AR.push({g,p:new T.Vector3(),q:new T.Vector3(),v:new T.Vector3(),on:false,stuck:false,life:0,end:0})}
const SEG=new T.Vector3(),AV=new T.Vector3();
const near=(a,tg)=>{const wx=BX+tg.x,wy=BY+tg.y,wz=BZ+tg.z;SEG.subVectors(a.p,a.q);const l2=SEG.lengthSq()||1e-6;AV.set(wx-a.q.x,wy-a.q.y,wz-a.q.z);let t=AV.dot(SEG)/l2;t=Math.max(0,Math.min(1,t));const dx=a.q.x+SEG.x*t-wx,dy=a.q.y+SEG.y*t-wy,dz=a.q.z+SEG.z*t-wz;return dx*dx+dy*dy+dz*dz<.36};

/* ---- first-person training bow ---- */
const FB=new T.Group(),fbow=new T.Mesh(bowG,bowM),fgp=new T.Mesh(new T.CylinderGeometry(.024,.024,.17,8),gripM),
sg=new T.BufferGeometry().setFromPoints([new T.Vector3(0,.5,0),new T.Vector3(0,0,0),new T.Vector3(0,-.5,0)]),fstr=new T.Line(sg,new T.LineBasicMaterial({color:0xf1ead8})),
lh=new T.Mesh(new T.SphereGeometry(.05,8,6),skin),fa=arrowMesh(),rh=new T.Group();
const limb=(a,b,r)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r*.85,1,6).rotateX(Math.PI/2),skin);m.position.copy(a).add(b).multiplyScalar(.5);m.scale.z=a.distanceTo(b);m.lookAt(b);return m};
fa.rotation.y=Math.PI;rh.add(new T.Mesh(new T.SphereGeometry(.05,8,6),skin),limb(new T.Vector3(0,0,0),new T.Vector3(.25,-.5,.7),.04));
FB.add(fbow,fgp,fstr,lh,fa,rh,limb(new T.Vector3(0,-.02,0),new T.Vector3(-.2,-.55,.8),.045));
FB.scale.setScalar(.6);FB.visible=false;cam.add(FB);
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));bm.visible=false;sc.add(bm);

/* ---- logic ---- */
const M={on:false,step:0,r:0,h:0,ar:0,live:false,bow:false,waiting:''};
let touchOwner=null,draw=false,pow=0,cd=0,kick=0,t4=0,lt=1,pull=0,tw=false;
const ARR=[10,10,12],NEED=[3,4,5],SL=['','1/5 Guru se milo','2/5 Dhanush stand','3/5 Shooting pad','','5/5 Guru ko pranam'];
const GP=[BX-3.5,BZ+12.5],SP=[BX-7,BZ+12.5],CP=[BX,BZ+10];
function clear(){for(const tg of TG){tg.alive=false;tg.on=false;tg.g.visible=false}}
function setup(r){clear();const R=TG.filter(x=>x.k==='rail'),
cf=r===0?[[0,8,.5,0,2.3,0],[0,8,.5,2.1,2.8,0],[0,8,.5,4.2,2.3,0]]:r===1?[[0,8.5,.85,0,2.4,.4],[0,8.5,.85,3.1,2.9,.4],[1,9.2,-.65,1,2.9,.5],[1,9.2,-.65,4.1,2.4,.5]]:[];
cf.forEach((c,i)=>{const tg=R[i];Object.assign(tg,{lane:c[0],A:c[1],w:c[2],ph:c[3],y0:c[4],bob:c[5],z:RZ[c[0]],on:true,alive:true,rs:0});tg.g.visible=true})}
function startRound(){M.waiting='';M.h=0;M.live=false;M.ar=ARR[M.r];setup(M.r);t4=2.4;toast('\uD83C\uDFF9 Round '+(M.r+1)+'/3 \u2014 taiyaar ho jao!')}
function roundWin(){M.live=false;clear();lit(LN[M.r],true);M.r++;blip(660,990);missionTimeout(()=>blip(880,1320),300);
if(M.r>=3){M.step=5;say(GN,'Shabash, vatsa! Teeno rounds mein chalte lakshya bhed diye. Ab mere paas aao.',9000)}
else{M.waiting='next';say(GN,'Uttam! Round '+M.r+' jeeta. '+(M.r===1?'Ab do patriyon par aur tez lakshya \u2014 dhyan se!':'Ab hawa mein uchhalte clay \u2014 unki chaal ke aage nishana lo!'),6500);missionTimeout(()=>{if(M.on&&M.step===4)startRound()},3800)}}
function roundFail(){M.waiting='retry';M.live=false;clear();say(GN,'Dhairya rakho, vatsa. Dhanush poora kheencho aur lakshya ki chaal ke thoda aage nishana lo \u2014 phir se koshish karo!',6500);missionTimeout(()=>{if(M.on&&M.step===4)startRound()},3200)}
function hitT(tg){const v={x:tg.vx,y:tg.vy,z:tg.vz};shatter(BX+tg.x,BY+tg.y,BZ+tg.z,v);tg.alive=false;tg.g.visible=false;tg.rs=1.3;
if(M.step===4&&M.live){M.h++;blip(660,990);toast('\uD83C\uDFAF Nishana laga! '+M.h+'/'+NEED[M.r]);if(M.h>=NEED[M.r])roundWin()}}
function dstart(){if(!M.on||!M.bow||M.step<3||M.step>5||cd>0||draw)return;if(M.step===4&&M.live&&M.ar<=0)return;draw=true;pow=0;tw=false}
function shoot(){const pw=pow;draw=false;pow=0;if(pw<.1)return;
if(M.step===4&&M.live){if(M.ar<=0)return;M.ar--}
const cy=Math.cos(pitch),dir=new T.Vector3(-Math.sin(yaw)*cy,Math.sin(pitch),-Math.cos(yaw)*cy),sp=18+34*pw,cp=cam.position,
org=new T.Vector3(cp.x+dir.x*.7+Math.cos(yaw)*.12,cp.y+dir.y*.7-.1,cp.z+dir.z*.7-Math.sin(yaw)*.12);
if(pw>.5&&M.step===4&&M.live){let best=isTouch?.975:.99,bd=null;
for(const tg of TG){if(!tg.alive)continue;const tp=new T.Vector3(BX+tg.x,BY+tg.y,BZ+tg.z),tt=tp.distanceTo(org)/sp;tp.x+=tg.vx*tt;tp.y+=tg.vy*tt+.5*9.8*tt*tt;tp.z+=tg.vz*tt;const d2=tp.sub(org).normalize(),c=d2.dot(dir);if(c>best){best=c;bd=d2}}
if(bd)dir.lerp(bd,.65).normalize()}
const a=AR.find(x=>!x.on)||AR[0];a.on=true;a.stuck=false;a.life=0;a.p.copy(org);a.q.copy(org);a.v.copy(dir).multiplyScalar(sp);a.g.visible=true;a.g.position.copy(org);a.g.lookAt(org.x+dir.x,org.y+dir.y,org.z+dir.z);
cd=.3;kick=1;blip(520,240);if(pw<.35&&!tw){tw=true;toast('Dhanush poora kheencho \u2014 zor se tir jayega')}}
function drel(){if(draw)shoot()}
function stepArrows(dt){const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;
for(const a of AR){if(!a.on)continue;a.life+=dt;
if(a.stuck){if(a.life>a.end){a.on=false;a.g.visible=false}continue}
for(let i=0;i<n&&a.on&&!a.stuck;i++){a.q.copy(a.p);a.p.addScaledVector(a.v,h);a.v.y-=9.8*h;
if(M.live)for(const tg of TG)if(tg.alive&&near(a,tg)){hitT(tg);a.on=false;a.g.visible=false;break}
if(!a.on)break;
const gy=H(a.p.x,a.p.z);
if(a.p.y<gy+.04){a.p.y=gy+.04;a.stuck=true}
else if(a.p.z<BZ-14.4&&a.p.y<BY+2.3&&Math.abs(a.p.x-BX)<10.6){a.p.z=BZ-14.4;a.stuck=true}
if(a.stuck)a.end=a.life+5}
if(!a.on)continue;
if(a.life>6||Math.hypot(a.p.x-BX,a.p.z-BZ)>120){a.on=false;a.g.visible=false;continue}
a.g.position.copy(a.p);if(!a.stuck)a.g.lookAt(a.p.x+a.v.x,a.p.y+a.v.y,a.p.z+a.v.z)}}
function launch(){const tg=TG.find(x=>x.k==='fly'&&!x.alive);if(!tg)return;const s=rs()<.5?-1:1;
Object.assign(tg,{alive:true,on:true,x:s*12.2,y:1.6,z:rb(-4.5,-1.5),vx:-s*rb(6.2,7.8),vy:rb(9,10.6),vz:rb(-1.6,-.5)});tg.g.visible=true;LA[s<0?0:1].k=1;blip(260,420)}
function start(){touchOwner=null;M.waiting='';M.on=true;M.step=1;M.r=0;M.h=0;M.live=false;M.bow=false;draw=false;pow=cd=kick=t4=pull=0;tools.visible=true;LN.forEach(m=>lit(m,false));clear();
$('m4p').style.display='';$('m2p').style.display=$('m3p').style.display='none';
missionTimeout(()=>say('\uD83D\uDCDC Mission 4 \u00B7 Target Practice','<b>Dhanurvidya Maidan</b> (trail ke east side, <b>DHANURVIDYA</b> sign) mein Guru Vashistha ke paas jao. Training bow se <b>chalte clay targets</b> par nishana lagana hai!',11000),400)}
function stop(){touchOwner=null;M.waiting='';M.on=false;M.live=false;M.bow=false;draw=false;pow=cd=kick=t4=pull=0;clear();for(const a of AR){a.on=false;a.g.visible=false}for(const f of FR){f.life=0;f.m.visible=false}FB.visible=bm.visible=false;cam.fov=70;cam.updateProjectionMatrix();$('m4x').style.display=$('m4d').style.display=$('m4p').style.display='none'}
// Navigation only: reuse exact deltas, preserving live yaw and external UI repairs.
let m4NavVector,m4ArrowNode,m4ArrowText,m4ArrowValue;
function tgt(){const s=M.step;if(s===1||s===5)return[GP[0],GP[1],GN];if(s===2)return[SP[0],SP[1],'Dhanush stand'];if(s===3)return[CP[0],CP[1],'Shooting pad'];return null}
function tick(){if(!M.on)return;const s=M.step;
if(s===1&&dd(GP)<4.2){M.step=2;say(GN,'Pranam, vatsa! Aaj ka paath hai <b>dhanurvidya</b> \u2014 chalte hue lakshya par nishana. Pehle <b>dhanush stand</b> se training bow aur tarkash uthao.',10000)}
else if(s===2&&dd(SP)<2.6){M.bow=true;tools.visible=false;M.step=3;blip(500,800);toast('\uD83C\uDFF9 Training bow + tarkash mil gaye');say(GN,'Ab <b>shooting pad</b> par jao. Dhanush kheenchne ke liye <b>F / Space / mouse dabaye rakho (ya \uD83C\uDFF9)</b> \u2014 jitna der kheenchoge utna zor; chhodte hi tir chalega. Lakshya ki chaal se thoda aage nishana lo!',15000)}
else if(s===3&&dd(CP)<2.4){M.step=4;startRound()}
else if(s===4&&M.live&&M.ar<=0&&!AR.some(a=>a.on&&!a.stuck))roundFail();
else if(s===5&&dd(GP)<4.2){M.step=6;blip(1046,1568);missionTimeout(()=>blip(1046,1568),450);say(GN,'Sadhu! Tumhara nishana ab chalte lakshya ko bhi bhed leta hai. Dhanurvidya ka mera ashirwad tumhare saath hai.',9000);markMissionComplete(4);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m4win').style.display='flex'},3500)}
setNavText('m4s',M.step>5?'Poora \u2705':M.step===4?(M.waiting?'Round '+(M.r+1)+'/3 · '+(M.waiting==='retry'?'Dobara taiyaar':'Agla round — taiyaar'):'Round '+(M.r+1)+'/3 \u00B7 \uD83C\uDFAF '+M.h+'/'+NEED[M.r]+' \u00B7 \uD83C\uDFF9 '+M.ar):SL[M.step]);
const t=tgt(),a=$('oa');
if(M.step>5){setNavText('og','\u2705 Mission 4 poora');setNavText('od','');if(a.style.display!=='none')a.style.display='none';if(bm.visible)bm.visible=false;return}
if(M.step===4){setNavText('og',M.waiting?'Taiyaar:':'Lakshya:');setNavText('od',M.waiting?'--':M.h+'/'+NEED[M.r]);if(a.style.display!=='none')a.style.display='none';if(bm.visible)bm.visible=false;return}
const dx=t[0]-P.x,dz=t[1]-P.z;
if(!m4NavVector||!Object.is(dx,m4NavVector.dx)||!Object.is(dz,m4NavVector.dz))m4NavVector={dx,dz,distance:Math.round(Math.hypot(dx,dz))+' m',bearing:Math.atan2(-dx,-dz)};
setNavText('og',t[2]+':');setNavText('od',m4NavVector.distance);
if(a.style.display!=='inline-block')a.style.display='inline-block';
const transform=`rotate(${-(m4NavVector.bearing-yaw)}rad)`;
// CSSOM may normalize the written value; a replaced arrow must receive its own update.
if(m4ArrowNode!==a||m4ArrowText!==transform||a.style.transform!==m4ArrowValue){a.style.transform=transform;m4ArrowNode=a;m4ArrowText=transform;m4ArrowValue=a.style.transform}
if(!bm.visible)bm.visible=true;
const y=objectiveGround(t[0],t[1])+20,p=bm.position;
if(!Object.is(p.x,t[0])||!Object.is(p.y,y)||!Object.is(p.z,t[1]))p.set(t[0],y,t[1])}
const sm4=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
function anim(t,dt){
/* targets */
if(M.on&&M.step===4&&!M.live&&t4>0){t4-=dt;if(t4<=0){M.live=true;lt=.6;toast('\uD83C\uDFAF Shuru!')}}
if(M.on&&M.step===4&&M.live&&M.r===2){lt-=dt;if(lt<=0&&TG.filter(x=>x.k==='fly'&&x.alive).length<2){lt=rb(1.1,1.7);launch()}}
for(const tg of TG){
if(tg.k==='rail'){
if(tg.on){const a=tg.w*t+tg.ph,b=1.3*t+tg.ph;tg.x=tg.A*Math.sin(a);tg.vx=tg.A*tg.w*Math.cos(a);tg.y=tg.y0+tg.bob*Math.sin(b);tg.vy=tg.bob*1.3*Math.cos(b);tg.vz=0;
if(!tg.alive&&M.live){tg.rs-=dt;if(tg.rs<=0){tg.alive=true;tg.g.visible=true}}}
const v=tg.on&&tg.alive;tg.car.visible=tg.rope.visible=v;
if(v){const by=BY+RY[tg.lane],ty=BY+tg.y;tg.car.position.set(BX+tg.x,by,BZ+tg.z);tg.rope.position.set(BX+tg.x,(by+ty)/2,BZ+tg.z);tg.rope.scale.y=Math.max(.1,by-ty);tg.m.rotation.y=Math.sin(t*1.7+tg.ph)*.12}}
else if(tg.alive){tg.x+=tg.vx*dt;tg.y+=tg.vy*dt;tg.z+=tg.vz*dt;tg.vy-=9.8*dt;tg.m.rotation.y+=10*dt;if(tg.y<.15||Math.abs(tg.x)>16){tg.alive=false;tg.g.visible=false}}
if(tg.alive)tg.g.position.set(BX+tg.x,BY+tg.y,BZ+tg.z)}
/* arrows + fragments */
if(cd>0)cd-=dt;if(draw)pow=Math.min(1,pow+dt/.85);
stepArrows(dt);
for(const f of FR){if(f.life<=0)continue;f.life-=dt;if(f.life<=0){f.m.visible=false;continue}f.v.y-=9.8*dt;f.m.position.x+=f.v.x*dt;f.m.position.y+=f.v.y*dt;f.m.position.z+=f.v.z*dt;f.m.rotation.x+=8*dt;f.m.rotation.z+=5*dt;if(f.life<.3)f.m.scale.setScalar(f.life/.3)}
/* launcher arms, flags, NPCs */
for(const l of LA){l.k=Math.max(0,l.k-dt*3);l.arm.rotation.z=-l.s*(-.5+1.2*l.k)}
FLG.forEach((f,i)=>{f.rotation.y=Math.sin(t*2.2+i)*.35});
{const dx=P.x-GP[0],dz=P.z-GP[1];if(Math.hypot(dx,dz)<14){let e=Math.atan2(dx,dz)-guru.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));guru.g.rotation.y+=e*Math.min(1,dt*6)}
guru.up.rotation.z=Math.sin(t*.8)*.02;guru.g.position.y=BY}
for(const q of AC){const p=(t+q.off)%3.6,pl=p<2?sm4(0,1.8,p):0,sh_=p<2.2;q.ar.visible=sh_;q.a.ra.rotation.set(-1.3,.7*pl,0);q.ar.position.z=.3-.2*pl}
/* first-person bow */
const on=M.on&&M.bow&&M.step>=3&&M.step<=5;
kick=Math.max(0,kick-dt*5);pull+=((draw?pow*.42:0)-pull)*Math.min(1,dt*(draw?10:30));
FB.visible=on;if(on){FB.position.set(-.3,-.14,-.85+.06*kick);FB.rotation.set(.05,.08,.1);
const pa=sg.attributes.position;if(!Object.is(pa.getZ(1),Math.fround(pull))){pa.setZ(1,pull);pa.needsUpdate=true}rh.position.z=pull;fa.position.z=pull-.4}fa.visible=on&&(draw||cd<=0);
if(M.on){const fv=on?70-10*(pull/.42):70;if(Math.abs(cam.fov-fv)>.05){cam.fov=fv;cam.updateProjectionMatrix()}}
/* bow HUD */
updateBowHud(on,draw,pow);bm.material.opacity=.16+.08*Math.sin(t*3)}
function updateBowHud(on,draw,pow){
 const display=on?'block':'none',width=(draw?pow*100:0)+'%',touch=on&&isTouch?'block':'none';
 const x=$('m4x').style,p=$('m4pw').style,d=$('m4d').style;
 if(x.display!==display)x.display=display;
 if(p.width!==width)p.width=width;
 setNavText('m4ar','\uD83C\uDFF9 '+(M.step===4?(M.waiting?'—':M.ar):'\u221E'));
 if(d.display!==touch)d.display=touch;
}
addEventListener('keydown',e=>{if((e.code==='KeyF'||e.code==='Space')&&e.target.tagName!=='INPUT'&&!e.repeat)dstart()});
addEventListener('keyup',e=>{if(e.code==='KeyF'||e.code==='Space')drel()});
cv.addEventListener('mousedown',e=>{if(e.button===0&&document.pointerLockElement===cv)dstart()});
addEventListener('mouseup',e=>{if(e.button===0)drel()});
function cancelInput(){touchOwner=null;draw=false;pow=0}
{const b=$('m4d'),owns=e=>Array.from(e.changedTouches).some(t=>t.identifier===touchOwner);
b.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();if(touchOwner!==null||draw||!e.changedTouches.length)return;dstart();if(draw)touchOwner=e.changedTouches[0].identifier},{passive:false});
b.addEventListener('touchend',e=>{e.preventDefault();if(touchOwner===null||!owns(e))return;touchOwner=null;drel()},{passive:false});
b.addEventListener('touchcancel',e=>{if(touchOwner!==null&&owns(e))cancelInput()})}
return{tick,anim,start,stop,cancelInput,human,arrowMesh,bowG,bowM,gripM,skin,mat,sh}})();

