/* ======== MISSION 6 : Chariot Maneuvering (Ayodhya ki bahri diwaron ki parikrama, training rath) ======== */
const M6=(()=>{
const {mat,sh,human}=M4,{say,toast,blip}=MM,{mkHorse}=M5,dd=a=>Math.hypot(P.x-a[0],P.z-a[1]),SN='Sumantra';
const rs=(()=>{let s=6006;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const wood=mat(0x8a6a3a,.9),dark=mat(0x4a3626,1),saf=mat(0xe8791a,.9,{side:T.DoubleSide}),gold=mat(0xf1c232,.45,{metalness:.5}),terra=mat(0xb5522b,.9),stD=mat(0xa88f66,.95);
/* ---- textures ---- */
const brickT=cvs(128,128,(g,w,h)=>{g.fillStyle='#c9ab7c';g.fillRect(0,0,w,h);g.strokeStyle='rgba(90,60,30,.45)';for(let y=0;y<8;y++){g.beginPath();g.moveTo(0,y*16);g.lineTo(w,y*16);g.stroke();for(let x=0;x<4;x++){const o=(y%2)*16+x*32;g.beginPath();g.moveTo(o,y*16);g.lineTo(o,y*16+16);g.stroke()}}for(let i=0;i<500;i++){const v=150+rs()*70|0;g.fillStyle=`rgba(${v},${v*.82|0},${v*.55|0},.25)`;g.fillRect(rs()*w,rs()*h,3,2)}});
// City brick maps/materials are immutable after construction (all callers
// use exact repeat values, same source canvas and material parameters).
// Cache by exact numeric repeat pair; future disposal must respect sharing.
const brickMaterials=new Map();
const bmat=(rx,ry)=>{let row=brickMaterials.get(rx);if(!row)brickMaterials.set(rx,row=new Map());if(row.has(ry))return row.get(ry);
const t=brickT.clone();t.needsUpdate=true;t.repeat.set(rx,ry);const m=mat(0xffffff,.95,{map:t});row.set(ry,m);return m};
const trkT=cvs(128,128,(g,w,h)=>{g.fillStyle='#a8845a';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const v=120+rs()*80|0;g.fillStyle=`rgb(${v+30},${v},${v-40})`;g.fillRect(rs()*w,rs()*h,2,2)}g.fillStyle='rgba(70,45,25,.25)';g.fillRect(34,0,6,h);g.fillRect(88,0,6,h)});
const flT=cvs(128,80,(g,w,h)=>{g.fillStyle='#e8791a';g.fillRect(0,0,w,h);g.fillStyle='#f6d34a';g.beginPath();g.arc(52,40,16,0,6.283);g.fill();g.strokeStyle='#f6d34a';g.lineWidth=3;for(let i=0;i<12;i++){const a=i*.5236;g.beginPath();g.moveTo(52+Math.cos(a)*20,40+Math.sin(a)*20);g.lineTo(52+Math.cos(a)*30,40+Math.sin(a)*30);g.stroke()}});flT.wrapS=flT.wrapT=T.ClampToEdgeWrapping;
const flagM=mat(0xffffff,.9,{map:flT,side:T.DoubleSide});
const chkT=cvs(128,16,(g,w,h)=>{for(let i=0;i<32;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#1a1008':'#fff3d6';g.fillRect(i*4,j*4,4,4)}});chkT.wrapS=chkT.wrapT=T.ClampToEdgeWrapping;
const clT=cvs(256,32,(g,w,h)=>{g.fillStyle='#e8791a';g.fillRect(0,0,w,h);g.fillStyle='#f1c232';g.fillRect(0,0,w,4);g.fillRect(0,h-4,w,4);for(let i=0;i<16;i++){g.beginPath();g.arc(8+i*16,16,5,0,6.283);g.fill()}});clT.wrapS=clT.wrapT=T.ClampToEdgeWrapping;
const baleT=cvs(64,64,(g,w,h)=>{g.fillStyle='#c9a13c';g.fillRect(0,0,w,h);for(let i=0;i<160;i++){const v=150+rs()*90|0;g.strokeStyle=`rgb(${v},${v*.82|0},${v*.3|0})`;g.beginPath();const x=rs()*w,y=rs()*h;g.moveTo(x,y);g.lineTo(x+rb(-9,9),y+rb(-2,2));g.stroke()}g.fillStyle='#8a3a1a';g.fillRect(0,28,w,5)});
const signT=(txt,w=256,h=64)=>cvs(w,h,c=>{c.fillStyle='#6a1a10';c.fillRect(0,0,w,h);c.strokeStyle='#f1c232';c.lineWidth=4;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#ffe9b0';c.font='bold 34px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2+2)});

/* ---- parikrama path: gol-kone wala aayat (clockwise, diwar daayen haath par) ---- */
const LA=27,LB=23,RR=9,hx=LA-RR,hz=LB-RR,ARC=Math.PI/2*RR,SG=[hx,ARC,2*hz,ARC,2*hx,ARC,2*hz,ARC,hx],L=SG.reduce((a,b)=>a+b);
function pp(s){s=((s%L)+L)%L;let i=0;while(i<8&&s>SG[i]){s-=SG[i];i++}const a=(cx_,cz_,t0)=>{const t=t0+s/RR;return[cx_+RR*Math.cos(t),cz_+RR*Math.sin(t),-Math.sin(t),Math.cos(t)]};
switch(i){case 0:return[-s,LB,-1,0];case 1:return a(-hx,hz,Math.PI/2);case 2:return[-LA,hz-s,0,-1];case 3:return a(-hx,-hz,Math.PI);case 4:return[-hx+s,-LB,1,0];case 5:return a(hx,-hz,Math.PI*1.5);case 6:return[LA,-hz+s,0,1];case 7:return a(hx,hz,0);default:return[hx-s,LB,-1,0]}}
function sdf(x,z){const ax=Math.abs(x),az=Math.abs(z),qx=ax-hx,qz=az-hz;let d,gx,gz;if(qx>0&&qz>0){const l=Math.hypot(qx,qz);d=l-RR;gx=Math.sign(x)*qx/l;gz=Math.sign(z)*qz/l}else if(qx>qz){d=qx-RR;gx=Math.sign(x);gz=0}else{d=qz-RR;gx=0;gz=Math.sign(z)}return{d,gx,gz}}
const WX=(q,k,d)=>YX+q[0]-q[3]*k*d,WZ=(q,k,d)=>YZ+q[1]+q[2]*k*d;

/* ---- Ayodhya ki bahri diwar, burj, dwar, mahal, ghar ---- */
// Immutable city meshes of the same primitive type and exact numeric
// constructor parameters share geometry. Exclude instanced packs and
// translated/custom planes; never mutate or dispose shared geometry per mesh.
const cityGeometries=new Map();
function cityGeometry(Type,...args){let cache=cityGeometries.get(Type);if(!cache)cityGeometries.set(Type,cache=new Map());const key=args.join(',');if(!cache.has(key))cache.set(key,new Type(...args));return cache.get(key)}
const CT=new T.Group();CT.position.set(YX,YH,YZ);
const WH=6,WT=2.2,HX=18,HZ=14,GW=5.6,flags=[];
const wb=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(cityGeometry(T.BoxGeometry,w,h,d),m||bmat(Math.max(w,d)/4,h/4));o.position.set(x,y,z);CT.add(o);return o};
for(const sz of[-1,1])for(const sx of[-1,1])wb(16.3,WH,WT,sx*10.95,WH/2,sz*HZ);
for(const sx of[-1,1])for(const sz of[-1,1])wb(WT,WH,12.3,sx*HX,WH/2,sz*8.95);
for(const sz of[-1,1]){wb(GW+.2,1.8,WT,0,5.1,sz*HZ);wb(GW+.6,.25,WT+.3,0,4.2,sz*HZ,gold)}
for(const sx of[-1,1]){wb(WT,1.8,GW+.2,sx*HX,5.1,0);wb(WT+.3,.25,GW+.6,sx*HX,4.2,0,gold)}
const gate=(x,z,ry)=>{for(const s of[-1,1]){const gx=ry?x:x+s*(GW/2+.6),gz=ry?z+s*(GW/2+.6):z,p=new T.Mesh(cityGeometry(T.BoxGeometry,1.2,7,WT+.7),bmat(.4,1.6)),r=new T.Mesh(cityGeometry(T.ConeGeometry,1.1,1.5,4),saf);
p.position.set(gx,3.5,gz);r.rotation.y=Math.PI/4;r.position.set(gx,7.7,gz);if(ry){p.rotation.y=Math.PI/2;r.rotation.y=Math.PI/4}CT.add(p,r);
const lf=new T.Mesh(cityGeometry(T.BoxGeometry,2.6,3.9,.16),wood);lf.position.set(ry?x+(x>0?-1.4:1.4):gx-s*1.2,1.95,ry?gz-s*1.2:z+(z>0?-1.4:1.4));lf.rotation.y=ry?0:Math.PI/2-.2;CT.add(lf)}};
for(const sz of[-1,1])gate(0,sz*HZ,0);for(const sx of[-1,1])gate(sx*HX,0,1);
{const g=new T.Mesh(new T.PlaneGeometry(4.2,1.05),new T.MeshStandardMaterial({map:signT('AYODHYA'),roughness:.8}));g.position.set(-HX-1.25,5.1,0);g.rotation.y=-Math.PI/2;CT.add(g)}
/* kangure (merlons) */
{const it=[];for(let t=-HX-1;t<=HX+1;t+=1.6){if(Math.abs(t)>GW/2+1)for(const sz of[-1,1])it.push([t,sz*(HZ+WT/2-.3),0])}
for(let t=-HZ+1;t<=HZ-1;t+=1.6){if(Math.abs(t)>GW/2+1)for(const sx of[-1,1])it.push([sx*(HX+WT/2-.3),t,1])}
const im=new T.InstancedMesh(new T.BoxGeometry(.8,.7,.6),bmat(.3,.2),it.length),d=new T.Object3D();it.forEach((p,i)=>{d.position.set(p[0],WH+.35,p[1]);d.rotation.y=p[2]?Math.PI/2:0;d.updateMatrix();im.setMatrixAt(i,d.matrix)});im.position.set(YX,YH,YZ);im.frustumCulled=false;im.castShadow=true;sc.add(im)}
/* burj (corner towers) + jhande */
const flag=(x,y,z,s=1)=>{const f=new T.Mesh(new T.PlaneGeometry(1.6*s,1*s).translate(.8*s,0,0),flagM);f.position.set(x,y,z);CT.add(f);flags.push(f)};
for(const sx of[-1,1])for(const sz of[-1,1]){const x=sx*HX,z=sz*HZ,b=new T.Mesh(cityGeometry(T.CylinderGeometry,2.5,2.9,9,14),bmat(3,2.2));b.position.set(x,4.5,z);const c=new T.Mesh(cityGeometry(T.CylinderGeometry,3.1,3.1,.45,14),stD);c.position.set(x,9.2,z);
const r=new T.Mesh(cityGeometry(T.ConeGeometry,3.2,2.8,14),terra);r.position.set(x,10.8,z);const k=new T.Mesh(cityGeometry(T.SphereGeometry,.3,8,6),gold);k.position.set(x,12.4,z);const m=new T.Mesh(cityGeometry(T.CylinderGeometry,.04,.05,3,6),dark);m.position.set(x,13.7,z);CT.add(b,c,r,k,m);flag(x,14.6,z)}
/* mahal (Raja Dasharath ka rajmahal) */
{const bx=(w,h,d,x,y,z,m)=>wb(w,h,d,x,y,z,m);bx(15,1.4,11,0,.7,0,stD);bx(10,4,6.4,0,3.4,0);bx(11,.5,7.4,0,5.65,0,stD);bx(6.6,2.4,4.4,0,7.1,0);bx(4.8,2.2,3.2,0,9.4,0,stD);bx(3,2,2.1,0,11.5,0);
for(let i=0;i<8;i++){const p=new T.Mesh(cityGeometry(T.CylinderGeometry,.26,.3,3.2,8),gold);p.position.set(-4.2+i*1.2,3.0,3.5);CT.add(p)}
const sp=new T.Mesh(cityGeometry(T.ConeGeometry,1.3,3,10),gold);sp.position.set(0,14,0);const kl=new T.Mesh(cityGeometry(T.SphereGeometry,.4,8,6),gold);kl.position.set(0,15.7,0);const pm=new T.Mesh(cityGeometry(T.CylinderGeometry,.04,.05,2.4,6),dark);pm.position.set(0,16.9,0);CT.add(sp,kl,pm);flag(0,17.6,0,1.2);
for(const s of[-1,1]){bx(3,3,3,s*6.4,2.9,0);const dm=new T.Mesh(cityGeometry(T.SphereGeometry,1.9,14,8,0,6.283,0,Math.PI/2),terra);dm.position.set(s*6.4,4.4,0);CT.add(dm)}}
/* ghar */
for(const [x,z] of[[-13,-8],[-13,8],[13,-8],[13,8],[-14.5,0],[14.5,0]]){wb(4,3,3.6,x,1.5,z);const r=new T.Mesh(cityGeometry(T.ConeGeometry,3.3,1.8,4),terra);r.rotation.y=Math.PI/4;r.position.set(x,3.9,z);CT.add(r)}
{const pl=new T.Mesh(new T.PlaneGeometry(34,26),bmat(9,7));pl.rotation.x=-Math.PI/2;pl.position.y=.04;CT.add(pl)}
sh(CT);sc.add(CT);
for(let t=-HX;t<=HX;t+=1.6)if(Math.abs(t)>GW/2+.5)for(const sz of[-1,1])cols.push([YX+t,YZ+sz*HZ,1.1]);
for(let t=-HZ;t<=HZ;t+=1.6)if(Math.abs(t)>GW/2+.5)for(const sx of[-1,1])cols.push([YX+sx*HX,YZ+t,1.1]);
for(const sx of[-1,1])for(const sz of[-1,1])cols.push([YX+sx*HX,YZ+sz*HZ,2.7]);
cols.push([YX,YZ,5.5],[YX+13,YZ+8,2.2],[YX-13,YZ+8,2.2],[YX+13,YZ-8,2.2],[YX-13,YZ-8,2.2]);

/* ---- parikrama patri (mitti ka track), road, rassi-khoonte ---- */
{const N=Math.ceil(L/.5),pos=[],uv=[],nr=[],ix=[];for(let i=0;i<=N;i++){const s=i*L/N,q=pp(s);for(const k of[-1,1]){pos.push(WX(q,k,3.5),YH+.07,WZ(q,k,3.5));uv.push(k<0?0:1,s/6);nr.push(0,1,0)}if(i<N){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('normal',new T.Float32BufferAttribute(nr,3));g.setIndex(ix);
const m=new T.Mesh(g,mat(0xffffff,1,{map:trkT,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));m.receiveShadow=true;sc.add(m)}
{const xa=tx(YZ)+1.5,xb=YX-LA-3.5,w=xb-xa,g=new T.PlaneGeometry(w,3.2,Math.ceil(w),1);g.rotateX(-Math.PI/2);const p=g.attributes.position,mx=(xa+xb)/2;for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i)+mx,YZ)+.07);
const t=trkT.clone();t.needsUpdate=true;t.repeat.set(w/3,1);const q=new T.Mesh(g,mat(0xffffff,1,{map:t,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));q.position.set(mx,0,YZ);q.receiveShadow=true;sc.add(q)}
sign(tx(YZ)+3,YZ+3.5,'AYODHYA NAGAR');
{const pst=[];for(let s=0;s<L;s+=3)for(const k of[-1,1]){const q=pp(s);pst.push([WX(q,k,4.5),WZ(q,k,4.5),Math.floor(s/3)%2])}
const im=new T.InstancedMesh(new T.CylinderGeometry(.07,.09,.9,6).translate(0,.45,0),new T.MeshStandardMaterial({color:0xffffff,roughness:.8}),pst.length),d=new T.Object3D(),c=new T.Color();
pst.forEach((p,i)=>{d.position.set(p[0],YH,p[1]);d.updateMatrix();im.setMatrixAt(i,d.matrix);im.setColorAt(i,c.set(p[2]?0xe8651a:0xfff3d6))});im.frustumCulled=false;im.castShadow=true;sc.add(im)}

/* ---- checkpoint dwar (8) ---- */
const CK=[],ckM=[];
for(let i=1;i<=8;i++){const q=pp(i*L/8),g=new T.Group(),fin=i===8,cm=new T.MeshStandardMaterial({map:fin?chkT:clT,roughness:.8,side:T.DoubleSide,emissive:0xff8a20,emissiveIntensity:0});
for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.1,.13,5.2,8),wood);p.position.set(s*4.9,2.6,0);const l=new T.Mesh(new T.SphereGeometry(.22,8,6),gold);l.position.set(s*4.9,5.3,0);g.add(p,l)}
const b=new T.Mesh(new T.BoxGeometry(10,.2,.2),wood);b.position.y=5.1;const c=new T.Mesh(new T.PlaneGeometry(9.6,1),cm);c.position.y=4.5;g.add(b,c);
g.position.set(YX+q[0],YH,YZ+q[1]);g.rotation.y=Math.atan2(-q[2],-q[3]);sc.add(sh(g));CK.push({x:YX+q[0],z:YZ+q[1],tx:q[2],tz:q[3]});ckM.push(cm)}
{const q=pp(0),m=new T.Mesh(new T.PlaneGeometry(7,.9),new T.MeshStandardMaterial({map:chkT,roughness:.9,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));m.rotation.order='YXZ';m.rotation.set(-Math.PI/2,Math.atan2(-q[2],-q[3]),0);m.position.set(YX+q[0],YH+.1,YZ+q[1]);sc.add(m)}

/* ---- rath (training chariot) ---- */
function mkRath(fc,hcs,withH=true){const g=new T.Group(),body=new T.Group(),W=[],hs=[];
const bx=(w,h,d,x,y,z,m,p=body)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);p.add(o);return o};
bx(1.7,.14,1.8,0,.62,.1,wood);bx(1.7,.8,.1,0,1.05,-.75,wood);bx(1.76,.07,.16,0,1.47,-.75,gold);for(const s of[-1,1]){bx(.08,.5,1.7,s*.85,.92,.1,wood);bx(.1,.06,1.7,s*.85,1.2,.1,gold)}
g.add(body);const ax=new T.Mesh(new T.CylinderGeometry(.07,.07,2.5,8),dark);ax.rotation.z=Math.PI/2;ax.position.set(0,.55,.15);g.add(ax);
for(const s of[-1,1]){const w=new T.Group();w.position.set(s*1.2,.55,.15);const rim=new T.Mesh(new T.TorusGeometry(.52,.07,6,18),wood);rim.rotation.y=Math.PI/2;const hub=new T.Mesh(new T.CylinderGeometry(.13,.13,.2,8),gold);hub.rotation.z=Math.PI/2;w.add(rim,hub);
for(let i=0;i<4;i++){const k=new T.Mesh(new T.BoxGeometry(.06,1.04,.06),wood);k.rotation.x=i*Math.PI/4;w.add(k)}g.add(w);W.push(w)}
const mast=new T.Mesh(new T.CylinderGeometry(.03,.04,2.2,6),dark);mast.position.set(.65,1.7,.75);const fl=new T.Mesh(new T.PlaneGeometry(1,.65).translate(.5,0,0),fc===0?flagM:mat(fc,.9,{side:T.DoubleSide}));fl.position.set(.65,2.55,.75);g.add(mast,fl);
if(withH){bx(.1,.1,3.7,0,.8,-2.3,wood,g);bx(1.5,.09,.09,0,1.72,-3.95,gold,g);hcs.forEach((c,i)=>{const h=mkHorse(c);h.g.position.set((i?1:-1)*.62,0,-3.0);g.add(h.g);hs.push(h)})}
return{g,W,hs,fl,body}}
const PR=mkRath(0,[0x7a4422,0x3a2a1c]),RV_=mkRath(0x2f5a8a,[0xc9b48a,0x1a1008]);
const dv=human({cl:0xe8791a,sw:0xf3e6c8,hr:0x1a1008});dv.g.position.set(0,.69,.2);dv.g.rotation.y=Math.PI;dv.ra.rotation.x=dv.la.rotation.x=-1.25;PR.body.add(dv.g);
const dr=human({cl:0x2f5a8a,sw:0xe9e0c8,hr:0x1a1008});dr.g.position.set(0,.69,.2);dr.g.rotation.y=Math.PI;dr.ra.rotation.x=dr.la.rotation.x=-1.25;RV_.body.add(dr.g);
sh(PR.g);sh(RV_.g);sc.add(PR.g,RV_.g);RV_.g.visible=false;
const PK=[YX+4,YZ+30.5],GP=[YX-4.5,YZ+30.5],setPark=()=>{PR.g.position.set(PK[0],YH,PK[1]);PR.g.rotation.y=Math.PI/2};setPark();
/* rath-shala */
{const g=new T.Group(),fl=new T.Mesh(new T.BoxGeometry(7,.15,4.6),wood);fl.position.y=.08;g.add(fl);for(const sx of[-1,1])for(const sz of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.12,.14,3.2,8),wood);p.position.set(sx*3.2,1.6,sz*2);g.add(p);cols.push([YX+14+sx*3.2,YZ+33.5+sz*2,.3])}
const th=cvs(128,128,(c,w,h)=>{c.fillStyle='#b8933f';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){const v=120+rs()*90|0;c.strokeStyle=`rgb(${v},${v*.8|0},${v*.35|0})`;c.beginPath();const x=rs()*w,y=rs()*h;c.moveTo(x,y);c.lineTo(x+rb(-3,3),y+rb(8,22));c.stroke()}});th.repeat.set(4,2);
const rf=new T.Mesh(new T.ConeGeometry(4.6,1.8,4),mat(0xffffff,1,{map:th,side:T.DoubleSide}));rf.rotation.y=Math.PI/4;rf.position.y=4.1;g.add(rf);
const sp=mkRath(0xe8791a,[],false);sp.g.scale.setScalar(.95);sp.g.rotation.y=Math.PI/2;sp.g.position.set(-1,0,0);g.add(sp.g);
const tb=new T.Mesh(new T.BoxGeometry(.9,.5,2),dark);tb.position.set(2.3,.4,0);g.add(tb);
for(let i=0;i<3;i++){const b=new T.Mesh(new T.CylinderGeometry(.5,.5,1,12).rotateZ(Math.PI/2),mat(0xffffff,1,{map:baleT}));b.position.set(2.4,.5+(i>1?.9:0),-1.4+(i%2)*1.2);g.add(b)}
g.position.set(YX+14,YH,YZ+33.5);sc.add(sh(g))}
/* Sumantra (shahi sarathi) */
const sum=human({cl:0xe9e0c8,sw:0x2f5a8a,hr:0x1a1008});{const tb=new T.Mesh(new T.SphereGeometry(.15,10,8),mat(0xe8791a,.9));tb.scale.set(1.2,.8,1.2);tb.position.set(0,.68,0);sum.up.add(tb)}
sum.g.rotation.y=Math.PI/2;sum.g.position.set(GP[0],YH,GP[1]);sc.add(sh(sum.g));cols.push([GP[0],GP[1],.5]);
/* darshak (spectators) */
const SP=[];for(let i=0;i<16;i++){const s=rb(0,L),q=pp(s),h=human({cl:[0xe9e0c8,0xd9822b,0x8a2a2a,0x2f6a4a,0xf3e6c8][i%5],sw:[0xc9a13c,0x2f5a8a,0xe8791a,0xf3e6c8][i%4],hr:0x1a1008});h.g.position.set(WX(q,-1,6.6+rb(0,1.2)),YH,WZ(q,-1,6.6+rb(0,1.2)));h.g.rotation.y=Math.atan2(-q[3],q[2]);sc.add(sh(h.g));SP.push(h)}
/* hay-bale rukavat (obstacles) */
const OB=[];for(let i=0;i<14;i++){const g=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(.58,.58,1.2,14).rotateZ(Math.PI/2),mat(0xffffff,1,{map:baleT}));b.position.y=.58;g.add(b);g.visible=false;sc.add(sh(g));OB.push({g,on:false,hit:false,x:0,z:0,s:0,off:0,v:new T.Vector3(),life:0})}
/* lakshya board (har jeete round par diya) */
const LN=[];{const g=new T.Group();for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.06,.07,2.7,6),wood);p.position.set(s*1.3,1.35,0);g.add(p)}
const bd=new T.Mesh(new T.BoxGeometry(2.8,.6,.08),new T.MeshStandardMaterial({map:signT('RATHAROHI',256,56),roughness:.9}));bd.position.y=2.5;g.add(bd);
for(let i=0;i<3;i++){const m=mat(0x553322,.6,{emissive:0x000000}),l=new T.Mesh(new T.SphereGeometry(.2,10,8),m);l.position.set(-.8+i*.8,1.85,0);g.add(l);LN.push(m)}g.rotation.y=Math.PI;g.position.set(YX-8,YH,YZ+31);sc.add(sh(g));cols.push([YX-8,YZ+31,.9])}
const lit=(m,on)=>{m.color.setHex(on?0xffd070:0x553322);m.emissive.setHex(on?0xffa020:0);m.emissiveIntensity=on?1.6:0};
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));bm.visible=false;sc.add(bm);

/* ---- logic ---- */
const M={on:false,step:0,r:0,rd:false,lap:0,cn:0,t:0,pen:0,fin:0,waiting:''};
let cx=PK[0],cz=PK[1],hd=Math.PI/2,sp=0,st=0,gal=0,galR=0,cdn=0,endT=0,cyaw=0,pa=-9,sR=0,offR=0,vR=0,tRf=0,ph=3,ldt=.016,bump=0;
const LAPS=[1,1,2],RVS=[8.6,10,11.2],NOB=[0,10,14],OFF=[-1.9,1.9,0,1.9,-1.9,0],SL=['','1/4 Sumantra se milo','2/4 Training rath','','4/4 Sumantra ko pranam'];
function setObs(r){OB.forEach((o,k)=>{const n=NOB[r];o.hit=false;o.life=0;if(k>=n){o.on=false;o.g.visible=false;return}o.on=true;o.s=(k+.5)*L/n;o.off=OFF[k%6];const q=pp(o.s);o.x=WX(q,1,o.off);o.z=WZ(q,1,o.off);o.g.visible=true;o.g.position.set(o.x,YH,o.z);o.g.rotation.set(0,Math.atan2(-q[2],-q[3]),0)})}
function hiCk(){ckM.forEach((m,i)=>m.emissiveIntensity=(M.rd&&i===M.cn%8)?.9:0);const c=CK[M.cn%8];bm.position.set(c.x,YH+20,c.z)}
function startRun(){M.waiting='';const q=pp(0);cx=YX+q[0];cz=YZ+q[1];hd=Math.atan2(-q[2],-q[3]);cyaw=hd;sp=0;st=0;M.lap=0;M.cn=0;M.t=0;M.pen=0;M.fin=0;ph=0;cdn=3.6;pa=-9;sR=-5;offR=1.6;vR=RVS[M.r];tRf=(L*LAPS[M.r]+5)/RVS[M.r];setObs(M.r);hiCk();bm.visible=true;RV_.g.visible=true;
toast('🐎 Daud '+(M.r+1)+'/3 — taiyaar! '+LAPS[M.r]+' parikrama'+(NOB[M.r]?', '+NOB[M.r]+' rukavat':''))}
function stopRider(){M.rd=false;bm.visible=false;RV_.g.visible=false;ckM.forEach(m=>m.emissiveIntensity=0);OB.forEach(o=>{o.on=false;o.hit=false;o.life=0;o.g.visible=false});cam.fov=70;cam.updateProjectionMatrix();setPark()}
function roundWin(){lit(LN[M.r],true);M.r++;blip(660,990);missionTimeout(()=>blip(880,1320),300);
if(M.r>=3){stopRider();M.step=4;P.x=YX-1.2;P.z=YZ+31.5;P.vx=P.vz=0;yaw=Math.PI/2;pitch=0;say(SN,'Shabash, rajkumar! Teeno daud sampann — rath par tumhara niyantran adbhut hai. Ab mere paas aao.',9000)}
else{M.waiting='next';say(SN,'Uttam! Daud '+M.r+' jeeti. '+(M.r===1?'Ab raste mein bhoose ki rukavatein hain — mod kaat kar nikalo!':'Ab do parikrama aur adhik rukavatein — Rajkumar Bharat bhi tez aa rahe hain!'),6500);missionTimeout(()=>{if(M.on&&M.step===3)startRun()},3800)}}
function roundFail(r){M.waiting='retry';say(SN,r||(isTouch?'Dhairya, rajkumar. Bharat pahle pahunch gaye. Left stick aage = gati, peeche = brake, daayen/baayen = mod. Rukavat se bacho, mod par gati kam karo — phir se!':'Dhairya, rajkumar. Bharat pahle pahunch gaye. W se gati, A/D se mod, rukavat se bacho aur mod par gati thodi kam karo — phir se!'),6500);missionTimeout(()=>{if(M.on&&M.step===3)startRun()},3300)}
function start(){M.waiting='';M5.stop();M.on=true;M.step=1;M.r=0;M.rd=false;ph=3;LN.forEach(m=>lit(m,false));OB.forEach(o=>{o.on=false;o.g.visible=false});RV_.g.visible=false;setPark();
$('m6p').style.display='';for(const i of['m2p','m3p','m4p','m5p'])$(i).style.display='none';
missionTimeout(()=>say('📜 Mission 6 · Chariot Maneuvering','<b>Ayodhya nagar</b> (trail ke east side, <b>AYODHYA NAGAR</b> sign) ki bahri diwaron ke paas shahi sarathi Sumantra se milo. Training rath par diwaron ki parikrama karni hai!',11000),400)}
function stop(){M.waiting='';M.on=false;stopRider();$('m6p').style.display='none';$('oa').style.display='inline-block'}
function tgt(){const s=M.step;if(s===1||s===4)return[GP[0],GP[1],SN];if(s===2)return[PK[0],PK[1],'Training rath'];return null}
function tick(){if(!M.on)return;const s=M.step;
if(s===1&&dd(GP)<4.2){M.step=2;say(SN,'Jai Shri Ram, rajkumar! Sarathi-vidya sikhni hai — Ayodhya ki <b>bahri diwaron ki parikrama</b>, rath par. Wahan khade <b>training rath</b> ke paas jao.',10000)}
else if(s===2&&dd(PK)<4.5){M.rd=true;M.step=3;M.r=0;blip(500,800);say(SN,isTouch?'Rath par sawar! <b>Left stick aage</b> = gati, <b>peeche</b> = brake, <b>daayen/baayen</b> = mod. Saffron <b>dwaron</b> se gujro, rukavat se bacho, mod par gati kam karo. Rajkumar Bharat se pehle pahuncho!':'Rath par sawar! <b>W</b> = gati, <b>S</b> = brake, <b>A / D</b> = mod (touch: left stick). Saffron <b>dwaron</b> se gujro, rukavat se bacho, mod par gati kam karo. Rajkumar Bharat se pehle pahuncho!',15000);startRun()}
else if(s===4&&dd(GP)<4.2){M.step=5;blip(1046,1568);missionTimeout(()=>blip(1046,1568),450);say(SN,'Sadhu! Sarathi ke samaan rath ka niyantran. Ayodhya ka ashirwad tumhare saath hai.',9000);markMissionComplete(6);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m6win').style.display='flex'},3500)}
let g=0;if(M.step===3){const c=CK[M.cn%8],ds=Math.hypot(cx-c.x,cz-c.z),sPl=M.cn*L/8+Math.max(0,L/8-ds);g=sPl-sR}
$('m6s').textContent=M.step>4?'Poora ✅':M.step===3?(M.waiting?'Daud '+(M.r+1)+'/3 · '+(M.waiting==='retry'?'Dobara taiyaar':'Agli daud — taiyaar'):'Daud '+(M.r+1)+'/3 · ⏱'+(M.t+M.pen).toFixed(1)+'s · ⚡'+Math.round(Math.abs(sp)*3.6)+' · 🏇 '+(g>=0?'+':'')+Math.round(g)+'m'):SL[M.step];
const t=tgt(),a=$('oa');
if(M.step>4){$('og').textContent='✅ Mission 6 poora';$('od').textContent='';a.style.display='none';bm.visible=false;return}
if(M.step===3){$('og').textContent=M.waiting||ph===0?'Taiyaar:':'Parikrama '+(M.lap+1)+'/'+LAPS[M.r]+' · Dwar';$('od').textContent=M.waiting?'--':ph===0?Math.max(0,Math.ceil(cdn))+'s':(M.cn%8)+'/8';a.style.display='none';return}
const dx=t[0]-P.x,dz=t[1]-P.z;$('og').textContent=t[2]+':';$('od').textContent=Math.round(Math.hypot(dx,dz))+' m';a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;bm.visible=true;bm.position.set(t[0],H(t[0],t[1])+20,t[1])}
function cam_(){if(!M.on||!M.rd)return;let e=hd-cyaw;e=Math.atan2(Math.sin(e),Math.cos(e));cyaw+=e*Math.min(1,ldt*5);const f0=-Math.sin(cyaw),f1=-Math.cos(cyaw),bk=7.6+Math.abs(sp)*.12;
cam.position.set(cx-f0*bk,YH+3.6+Math.abs(sp)*.03,cz-f1*bk);cam.lookAt(cx+f0*6,YH+1.7,cz+f1*6);const fv=68+Math.abs(sp)*.55;if(Math.abs(cam.fov-fv)>.1){cam.fov=fv;cam.updateProjectionMatrix()}}
function anim(t,dt){ldt=dt;
flags.forEach((f,i)=>{f.rotation.y=Math.sin(t*2.2+i)*.35});PR.fl.rotation.y=Math.sin(t*5)*.3;RV_.fl.rotation.y=Math.sin(t*5+1)*.3;
if(Math.hypot(P.x-YX,P.z-YZ)<90)SP.forEach((h,i)=>{h.ra.rotation.z=-2.5+.4*Math.sin(t*7+i*1.7);h.la.rotation.z=2.5-.4*Math.sin(t*6+i);h.g.position.y=YH+Math.abs(Math.sin(t*5+i))*.06});
{const dx=P.x-GP[0],dz=P.z-GP[1];if(Math.hypot(dx,dz)<14){let e=Math.atan2(dx,dz)-sum.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));sum.g.rotation.y+=e*Math.min(1,dt*6)}}
if(M.on&&M.rd){
const f=Math.max(-1,Math.min(1,((K.KeyW||K.ArrowUp)?1:0)-((K.KeyS||K.ArrowDown)?1:0)-jy)),str=Math.max(-1,Math.min(1,((K.KeyD||K.ArrowRight)?1:0)-((K.KeyA||K.ArrowLeft)?1:0)+jx));
if(ph===0){sp=0;cdn-=dt;if(cdn<=0){ph=1;toast('🏁 Daud shuru — jao!');blip(660,990)}}
else{const q0=sdf(cx-YX,cz-YZ),mv=Math.abs(q0.d)>3.6?7.5:14,tv=ph===2?0:f>0?mv*f:f<0?-3.5*(-f):0;
sp+=(tv-sp)*Math.min(1,dt*(f>0&&sp<tv?1:f<0?2.6:.6));if(sp>mv)sp+=(mv-sp)*Math.min(1,dt*3);
st+=((ph===2?0:str)-st)*Math.min(1,dt*7);hd-=st*1.55*Math.min(1,Math.abs(sp)/5)*(sp<0?-1:1)*dt;sp-=sp*Math.abs(st)*Math.min(1,Math.abs(sp)/14)*.15*dt;
cx+=-Math.sin(hd)*sp*dt;cz+=-Math.cos(hd)*sp*dt;
const q=sdf(cx-YX,cz-YZ),dc=Math.max(-6.2,Math.min(6.2,q.d));if(dc!==q.d){cx+=q.gx*(dc-q.d);cz+=q.gz*(dc-q.d);sp*=1-Math.min(1,dt*2.5);bump-=dt;if(bump<=0&&Math.abs(sp)>3){bump=1.2;blip(180,80);toast('💥 Diwar / rassi se takkar!')}}
if(ph===1){M.t+=dt;
const f0=-Math.sin(hd),f1=-Math.cos(hd);
for(const o of OB){if(!o.on||o.hit)continue;if(Math.hypot(o.x-cx,o.z-cz)<1.7||Math.hypot(o.x-cx-f0*3.3,o.z-cz-f1*3.3)<1.6){o.hit=true;o.life=2.4;o.v.set(f0*Math.abs(sp)*.6+rb(-2,2),rb(4,7),f1*Math.abs(sp)*.6+rb(-2,2));sp*=.55;M.pen+=1.5;blip(220,90);toast('🌾 Rukavat takrayi! +1.5s dand')}}
const c=CK[M.cn%8],a=(cx-c.x)*c.tx+(cz-c.z)*c.tz;
if(Math.hypot(cx-c.x,cz-c.z)<7.5&&pa<0&&a>=0){M.cn++;pa=-9;blip(880,1320);
if(M.cn>=8*LAPS[M.r]){ph=2;const tP=M.t+M.pen;if(tP<tRf){M.fin=1;endT=1.8;toast('🏁 Vijay dwar paar! '+tP.toFixed(1)+'s')}else{M.fin=-1;endT=1.2;toast('🏁 Paar kiya, par Bharat aage the')}}
else if(M.cn%8===0){M.lap++;setObs(M.r);toast('🔁 Parikrama '+M.lap+' poori — ek aur!')}else toast('✅ Dwar '+(M.cn%8)+'/8');
hiCk()}else pa=a;
if(ph===1&&M.t>tRf){ph=2;M.fin=-1;endT=1.2;toast('🏇 Bharat jeet gaye!')}}
else if(ph===2){endT-=dt;if(endT<=0&&M.fin!==0){const w=M.fin;M.fin=0;if(w>0)roundWin();else roundFail()}}}
// roundWin may have dismounted and parked the chariot on the final run.
// Do not overwrite that authored return spawn/park or index a fourth rival.
if(M.rd){
P.x=cx;P.z=cz;P.vx=P.vz=0;yaw=hd;pitch=0;
PR.g.position.set(cx,YH+Math.abs(Math.sin(gal*1.2))*.05*Math.min(1,Math.abs(sp)/6),cz);PR.g.rotation.y=hd;
/* rival */
if(ph>=1){vR+=((ph===2&&M.fin!==0&&sR>=L*LAPS[M.r]?0:RVS[M.r])-vR)*Math.min(1,dt*2);sR+=vR*dt}
let tg=0;for(const o of OB){if(!o.on)continue;const ds=((o.s-sR)%L+L)%L;if(ds<9)tg=o.off>.6?-2:2}offR+=(tg-offR)*Math.min(1,dt*2.5);
const rq=pp(sR);RV_.g.position.set(WX(rq,1,offR),YH,WZ(rq,1,offR));RV_.g.rotation.y=Math.atan2(-rq[2],-rq[3]);galR+=dt*vR*1.6;RV_.W.forEach(w=>w.rotation.x-=vR*dt/.52)}}
gal+=dt*(M.rd?Math.abs(sp):0)*1.6;const gl=M.rd&&Math.abs(sp)>.5;
const lg=(R,p0,on)=>R.hs.forEach(h=>{h.legs.forEach((l,i)=>{l.rotation.x+=((on?Math.sin(p0+(i%2?Math.PI:0)+(i>1?.8:0))*.75:0)-l.rotation.x)*Math.min(1,dt*14)});h.tail.rotation.z=Math.sin(t*(on?9:1.6))*(on?.25:.1)});
lg(PR,gal,gl);lg(RV_,galR,M.rd&&vR>.5);if(M.rd)PR.W.forEach(w=>w.rotation.x-=sp*dt/.52);
for(const o of OB){if(!o.hit||o.life<=0)continue;o.life-=dt;o.v.y-=9.8*dt;o.g.position.addScaledVector(o.v,dt);if(o.g.position.y<YH){o.g.position.y=YH;o.v.set(o.v.x*.4,0,o.v.z*.4)}o.g.rotation.x+=4*dt;o.g.rotation.z+=3*dt;if(o.life<=0)o.g.visible=false}
bm.material.opacity=.16+.08*Math.sin(t*3)}
return{tick,anim,start,stop,cam:cam_,rd:()=>M.rd}})();

