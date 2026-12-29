/* ======== Mission 12: Bala & Atibala (Siddhashrama marg + Tapovan, baaki sabhi assets se 450 kadam door) ======== */
const M12=(()=>{
const {mat,sh,human}=M4,{say,toast,blip}=MM,PI=Math.PI;
const TX=M12X,TZ=M12Z,TH=H(TX,TZ),VH=.6,PX=M12PX,PZ=M12PZ;
const rs=(()=>{let s=121212;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const wood=mat(0x8a6a3a,.9),dark=mat(0x4a3626,1),saf=mat(0xe8791a,.9,{side:T.DoubleSide}),thatch=mat(0x9a8440,1),stone=mat(0x8d8a80,.95),mud=mat(0xb89a68,.95);
const mesh=(geo,m,x,y,z,p)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)p.add(o);return o};
const put=(g,x,z,y=0)=>{g.position.set(x,H(x,z)+y,z);sc.add(sh(g));return g};
const loc=(g,dx,dz,y=0)=>put(g,TX+dx,TZ+dz,y);
const col=(dx,dz,r)=>cols.push([TX+dx,TZ+dz,r]);
const clampT=t=>{t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
const glowT=clampT(cvs(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,236,170,.9)');q.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}));
const glow=(s,o)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:glowT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:o,fog:false}));sp.scale.set(s,s,1);return sp};
const addM=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});

/* ---- Siddhashrama marg: polyline (arc-length) ---- */
const PT=[{x:M12XS,z:PZ12(M12XS),s:0}];
{let px=M12XS,pz=PT[0].z,s=0,acc=0;for(let x=M12XS-.25;x>=M12XE;x-=.25){const z=PZ12(x);acc+=Math.hypot(x-px,z-pz);px=x;pz=z;if(acc>=2){s+=acc;acc=0;PT.push({x,z,s})}}
const z=PZ12(M12XE);s+=acc+Math.hypot(M12XE-px,z-pz);PT.push({x:M12XE,z,s})}
const L=PT[PT.length-1].s;
function at(s){s=Math.max(0,Math.min(L,s));let lo=0,hi=PT.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(PT[m].s<=s)lo=m;else hi=m}const a=PT[lo],b=PT[hi],k=b.s>a.s?(s-a.s)/(b.s-a.s):0;return{x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k}}
function dirAt(s){const a=at(s-1.5),b=at(s+1.5);return Math.atan2(b.x-a.x,b.z-a.z)}
let ip=0;function prog(){let best=ip,bd=1e9;const a=Math.max(0,ip-40),b=Math.min(PT.length-1,ip+60);for(let i=a;i<=b;i++){const d=(PT[i].x-P.x)**2+(PT[i].z-P.z)**2;if(d<bd){bd=d;best=i}}ip=best;return PT[best].s}

/* ---- Far-west terrain (Marg + Tapovan zameen) ---- */
{const FW0=M12X-155,FW1=-140,Z0=-250,Z1=70,gt2=gt.clone();gt2.needsUpdate=true;gt2.repeat.set((FW1-FW0)/3.1,(Z1-Z0)/3.2);
const g2=new T.PlaneGeometry(FW1-FW0,Z1-Z0,376,128);g2.rotateX(-PI/2);g2.translate((FW0+FW1)/2,0,(Z0+Z1)/2);
const Pp=g2.attributes.position,cl=new Float32Array(Pp.count*3);
for(let i=0;i<Pp.count;i++){const x=Pp.getX(i),z=Pp.getZ(i);Pp.setY(i,H(x,z));
const d=Math.abs(z-PZ12(x))+Math.sin(x*1.3)*Math.sin(z*1.1)*.5,k0=sm(1.6,3.4,d),n=.5+.5*Math.sin(x*.4)*Math.sin(z*.37),c=1-sm(16,25,Math.hypot(x-TX,z-TZ));
const k=k0*(1-.85*c);
cl[i*3]=.42*(1-k)+(.17+.07*n)*k;cl[i*3+1]=.31*(1-k)+(.30+.1*n)*k;cl[i*3+2]=.21*(1-k)+.11*k;
if(c>0){cl[i*3]+=(.30-cl[i*3])*c*.8;cl[i*3+1]+=(.40-cl[i*3+1])*c*.8;cl[i*3+2]+=(.15-cl[i*3+2])*c*.8}}
g2.setAttribute('color',new T.BufferAttribute(cl,3));g2.computeVertexNormals();
addTerrainTiles(T,sc,g2,new T.MeshStandardMaterial({map:gt2,vertexColors:true,roughness:.95}),'west')}

/* ---- Far-west jungle: ped, ferns, patthar ---- */
{const FT=[],cs=[];for(let n=0;FT.length<1000&&n<40000;n++){const x=rb(M12X-150,-142),z=Math.max(-248,Math.min(68,PZ12(x)+rb(-88,88)));
if(Math.abs(z-PZ12(x))<4.6||Math.hypot(x-TX,z-TZ)<29||Math.hypot(x-PX,z-PZ)<12)continue;
const h=rb(15,32);FT.push({x,z,h,l:rb(.13,.2)});cols.push([x,z,.3+h*.016+.15])}
// Ground is immutable across each tree's trunk and four foliage tiers.
for(const t of FT)t.groundY=H(t.x,t.z);
const c7=new T.ConeGeometry(1,1,7);c7.translate(0,.5,0);
inst(trunkG,new T.MeshStandardMaterial({map:bark,roughness:1}),FT,(t,d)=>{const r=.3+t.h*.016;d.position.set(t.x,t.groundY-.3,t.z);d.scale.set(r,t.h,r)},true);
for(let i=0;i<4;i++)inst(c7,coneM,FT,(t,d,c)=>{d.position.set(t.x,t.groundY+t.h*(.16+.19*i),t.z);d.scale.set(t.h*(.17-.03*i),t.h*(.4-.04*i),t.h*(.17-.03*i));d.rotation.y=t.x;c.setHSL(.37,.42,t.l+i*.012)},true);
const FN=[];for(let n=0;FN.length<750&&n<9000;n++){const x=rb(M12X-120,-142),z=PZ12(x)+rb(-26,26);if(Math.abs(z-PZ12(x))<2||Math.hypot(x-TX,z-TZ)<24)continue;FN.push({x,z,s:rb(.8,1.7)})}
inst(merge(fg),fernM,FN,(f,d,c)=>{d.position.set(f.x,H(f.x,f.z)-.02,f.z);d.scale.setScalar(f.s);d.rotation.y=rb(0,6.28);c.setHSL(rb(.22,.34),.35,rb(.6,.9))});
const RK=[];for(let i=0;i<90;i++){const x=rb(M12X-120,-142),z=PZ12(x)+rb(-30,30),d=Math.abs(z-PZ12(x));if(d<1.6||Math.hypot(x-TX,z-TZ)<26)continue;const s=rb(.3,1.2);RK.push({x,z,s});if(s>.65)cols.push([x,z,s*.9])}
inst(rg,new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),RK,(r,d,c)=>{d.position.set(r.x,H(r.x,r.z)-r.s*.2,r.z);d.scale.set(r.s,r.s,r.s*rb(.8,1.2));d.rotation.y=rb(0,6);c.setHSL(.1,.05,rb(.3,.5))},true)}

/* ---- Marg ke sign + kadam ke patthar (har 50 kadam par) ---- */
{const g=sign(M12XS-4.6,M12ZS+3.6,'TAPOVAN >>');g.rotation.y=PI/2}
for(let k=1;k<=9;k++){const s=k*50*FOOT,p=at(s),a=dirAt(s),nx=Math.cos(a),nz=-Math.sin(a),x=p.x+nx*2.7,z=p.z+nz*2.7,g=new T.Group();
mesh(new T.BoxGeometry(.8,1.05,.5),stone,0,.52,0,g);mesh(new T.ConeGeometry(.5,.35,4).rotateY(PI/4),stone,0,1.2,0,g);
const t=clampT(cvs(128,64,c=>{c.fillStyle='#d9d4c4';c.fillRect(0,0,128,64);c.fillStyle='#3a2a18';c.textAlign='center';c.textBaseline='middle';c.font='bold 28px sans-serif';c.fillText(String(k*50),64,22);c.font='bold 17px sans-serif';c.fillText('KADAM',64,48)}));
mesh(new T.PlaneGeometry(.66,.5),new T.MeshStandardMaterial({map:t,roughness:.9}),0,.6,.26,g);put(g,x,z);g.rotation.y=a+PI;cols.push([x,z,.6])}

/* ---- Tapovan: torana (dwar) ---- */
const FLG=[];
{const g=new T.Group();for(const s of[-1,1])mesh(new T.CylinderGeometry(.14,.18,4.2,8),wood,s*3.3,2.1,0,g);
mesh(new T.BoxGeometry(7.2,.28,.28),wood,0,4.2,0,g);mesh(new T.BoxGeometry(6.4,.16,.2),wood,0,3.7,0,g);
for(let i=0;i<17;i++)mesh(new T.SphereGeometry(.14,8,6),mat(i%2?0xe8791a:0xf1c232,.8),-3.2+i*.4,3.4-.22*Math.sin(i/16*PI),0,g);
const bt=clampT(cvs(256,64,c=>{c.fillStyle='#7a5a3a';c.fillRect(0,0,256,64);c.fillStyle='#f3e6c8';c.font='bold 34px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('TAPOVAN',128,34)}));
mesh(new T.BoxGeometry(3,.65,.08),new T.MeshStandardMaterial({map:bt,roughness:.9}),0,4.75,0,g);
loc(g,25,0);g.rotation.y=PI/2;col(25,-3.3,.4);col(25,3.3,.4)}
const flag=(dx,dz,h)=>{const g=new T.Group(),p=mesh(new T.CylinderGeometry(.04,.05,h,6),wood,0,h/2,0,g),f=mesh(new T.PlaneGeometry(.95,.6).translate(.47,0,0),saf,0,h-.4,0,g);loc(g,dx,dz);FLG.push(f)};
flag(24,-5.2,4.6);flag(24,5.2,4.6);flag(-1,-12,3.4);flag(-1,12,3.4);
const omT=clampT(cvs(128,128,(g,w,h)=>{g.fillStyle='#8f8b80';g.fillRect(0,0,w,h);g.fillStyle='#3a1a0a';g.font='bold 90px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('\u0950',64,70)}));
for(const z of[-6.6,6.6]){const g=new T.Group();mesh(new T.DodecahedronGeometry(.9,0),stone,0,.9,0,g).scale.set(1,1.25,.75);mesh(new T.PlaneGeometry(.95,.95),new T.MeshStandardMaterial({map:omT,roughness:.9}),0,.95,.56,g);loc(g,22.3,z);g.rotation.y=PI/2;col(22.3,z,.9)}

/* ---- Vedi (dhyan manch) + asan ---- */
const SEATR=[TX+.9,TZ-1.1],SEATL=[TX+.9,TZ+1.1],SEATV=[TX-2.6,TZ];
{const g=new T.Group();mesh(new T.CylinderGeometry(4.5,4.7,.22,40),stone,0,.11,0,g);mesh(new T.CylinderGeometry(4.0,4.2,.2,40),stone,0,.32,0,g);
const vt=clampT(cvs(256,256,(c,w,h)=>{c.fillStyle='#d8c9a0';c.fillRect(0,0,w,h);c.translate(w/2,h/2);c.strokeStyle='#b5651d';c.lineWidth=3;for(let i=0;i<12;i++){c.rotate(PI/6);c.beginPath();c.ellipse(0,-76,15,40,0,0,7);c.stroke()}c.beginPath();c.arc(0,0,40,0,7);c.stroke();c.beginPath();c.arc(0,0,120,0,7);c.stroke();c.fillStyle='#c1440e';c.font='bold 64px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('\u0950',0,4)}));
mesh(new T.CylinderGeometry(3.6,3.8,.2,40),[stone,new T.MeshStandardMaterial({map:vt,roughness:.9}),stone],0,.5,0,g);loc(g,0,0)}
{const kush=cvs(64,64,g=>{g.fillStyle='#b9a24a';g.fillRect(0,0,64,64);for(let i=0;i<64;i+=3){g.fillStyle=`rgb(${150+rs()*60|0},${130+rs()*50|0},${50+rs()*30|0})`;g.fillRect(i,0,2,64)}});
const dsk=cvs(64,64,g=>{g.fillStyle='#a8743c';g.fillRect(0,0,64,64);g.fillStyle='#f1e6d0';for(let i=0;i<22;i++){g.beginPath();g.arc(rs()*64,rs()*64,1.8,0,7);g.fill()}});
const km=new T.MeshStandardMaterial({map:kush,roughness:1}),dm=new T.MeshStandardMaterial({map:dsk,roughness:1});
const asan=(p,rot,skin)=>{const g=new T.Group();mesh(new T.BoxGeometry(1.05,.06,1.05),km,0,.03,0,g);if(skin)mesh(new T.CylinderGeometry(.5,.5,.03,18),dm,0,.075,0,g);g.rotation.y=rot;g.position.set(p[0],TH+VH,p[1]);sc.add(sh(g))};
asan(SEATR,0,false);asan(SEATL,0,false);asan(SEATV,0,true)}

/* ---- Ashwattha (pipal) ka vishal ped ---- */
const TREE=new T.Group();
{const bk=new T.MeshStandardMaterial({map:bark,roughness:1}),lt=cvs(128,128,(g,w,h)=>{g.fillStyle='#3f8a34';g.fillRect(0,0,w,h);for(let i=0;i<220;i++){g.fillStyle=`hsl(${95+rs()*30},${45+rs()*20}%,${28+rs()*22}%)`;g.beginPath();g.ellipse(rs()*w,rs()*h,4,7,rs()*6,0,7);g.fill()}});lt.repeat.set(3,2);
const lm=new T.MeshStandardMaterial({map:lt,roughness:.9});
mesh(new T.CylinderGeometry(.95,1.9,10,12),bk,0,5,0,TREE);
for(let i=0;i<7;i++){const a=i/7*PI*2,r=mesh(new T.ConeGeometry(.55,2.4,6),bk,Math.cos(a)*1.55,1.0,Math.sin(a)*1.55,TREE);r.rotation.set(-Math.sin(a)*.5,0,Math.cos(a)*.5)}
for(let i=0;i<4;i++){const a=i*1.6+.4,b=mesh(new T.CylinderGeometry(.22,.4,5,7),bk,Math.cos(a)*1.9,10,Math.sin(a)*1.9,TREE);b.rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8)}
for(let i=0;i<11;i++){const a=i*2.4,r=rb(2,6.5);mesh(new T.IcosahedronGeometry(rb(3,4.4),1),lm,Math.cos(a)*r,rb(11,15.5),Math.sin(a)*r,TREE)}
mesh(new T.IcosahedronGeometry(4.2,1),lm,0,15.5,0,TREE);
for(let i=0;i<14;i++){const a=rb(0,6.28),r=rb(3.5,7),len=rb(3,5.5);mesh(new T.CylinderGeometry(.04,.025,len,5),bk,Math.cos(a)*r,11-len/2,Math.sin(a)*r,TREE)}
for(const y of[2.4,3.1,3.8])mesh(new T.TorusGeometry(1.9-.095*y+.05,.04,6,24).rotateX(PI/2),mat(0xc0392b,.8),0,y,0,TREE);
loc(TREE,-13,-4);col(-13,-4,1.9)}

/* ---- Sarovar (kamal + ghat + kamandalu) ---- */
const water=mesh(new T.CircleGeometry(8.2,40),new T.MeshStandardMaterial({color:0x2f7f86,roughness:.12,metalness:.15,transparent:true,opacity:.82}),PX,TH-.55,PZ);water.rotation.x=-PI/2;sc.add(water);
const rpT=clampT(cvs(128,128,g=>{g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;for(let r=10;r<62;r+=14){g.beginPath();g.arc(64,64,r,0,7);g.stroke()}}));
const RP=[0,1,2].map(i=>{const m=new T.Mesh(new T.PlaneGeometry(3,3).rotateX(-PI/2),new T.MeshBasicMaterial({map:rpT,transparent:true,opacity:.3,depthWrite:false}));m.position.set(PX+rb(-3,3),TH-.52,PZ+rb(-3,3));sc.add(m);return m});
{const lotM=mat(0xf4a6c0,.6,{emissive:0x4a1a28,emissiveIntensity:.35}),padM=mat(0x2f7a3a,.8,{side:T.DoubleSide});
for(let i=0;i<10;i++){const a=rb(0,PI*2),r=rb(.5,5.6),g=new T.Group();mesh(new T.CylinderGeometry(.5,.5,.02,14),padM,0,0,0,g);
if(i%2===0)for(let k=0;k<8;k++){const q=k*.785,p=mesh(new T.ConeGeometry(.09,.34,5),lotM,Math.cos(q)*.1,.17,Math.sin(q)*.1,g);p.rotation.set(Math.sin(q)*.55,0,-Math.cos(q)*.55)}
g.position.set(PX+Math.cos(a)*r,TH-.52,PZ+Math.sin(a)*r);sc.add(g)}
for(let i=0;i<3;i++)sc.add(sh(mesh(new T.BoxGeometry(3.4,.5,.8),stone,PX,TH+.04-.25-i*.22,PZ+8.6-i*.8)));
const kd=new T.Group();mesh(new T.SphereGeometry(.22,10,8),mat(0xb8702a,.4,{metalness:.6}),0,.24,0,kd).scale.y=.9;mesh(new T.CylinderGeometry(.06,.09,.2,8),mat(0xb8702a,.4,{metalness:.6}),0,.5,0,kd);put(kd,PX+2.3,PZ+9.4)}
const ACH=[PX,PZ+10.4];

/* ---- Havan kund ---- */
let fireL;const FL=[];const SPK=[];
{const g=new T.Group();[[2.4,.18,0],[1.9,.18,.18],[1.4,.14,.36]].forEach(([w,h,y])=>mesh(new T.BoxGeometry(w,h,w),stone,0,y+h/2,0,g));
for(let i=0;i<5;i++){const l=mesh(new T.CylinderGeometry(.06,.07,.9,6),wood,0,.58,0,g);l.rotation.set(0,i*1.256,1.15)}
for(let i=0;i<3;i++)FL.push(mesh(new T.ConeGeometry(.3-.07*i,.95+.3*i,8),new T.MeshBasicMaterial({color:[0xff7a1a,0xffa630,0xffe27a][i],transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}),0,.95+.1*i,0,g));
loc(g,9,5);col(9,5,1.4);fireL=new T.PointLight(0xff9a40,1.4,11);fireL.position.set(TX+9,TH+1.6,TZ+5);fireL.visible=false;sc.add(fireL)}
{const g=new T.BufferGeometry(),a=new Float32Array(30*3);g.setAttribute('position',new T.BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({color:0xffb347,size:.12,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));p.frustumCulled=false;sc.add(p);SPK.push(p,a)}

/* ---- Parnakuti + 4 diya + shishya sadhak + hiran ---- */
{const g=new T.Group();mesh(new T.CylinderGeometry(2.1,2.2,1.9,14),mud,0,.95,0,g);mesh(new T.ConeGeometry(3.0,1.9,14),thatch,0,2.85,0,g);mesh(new T.BoxGeometry(.9,1.4,.1),dark,0,.7,2.12,g);
for(const x of[-1.5,1.5])mesh(new T.CylinderGeometry(.08,.09,1.9,6),wood,x,.95,2.9,g);mesh(new T.BoxGeometry(3.6,.08,1.5),thatch,0,1.95,2.6,g);
loc(g,-16,13);g.rotation.y=2.25;col(-16,13,2.6)}
const DY=[];
for(const[dx,dz]of[[5.6,5.6],[-5.6,5.6],[5.6,-5.6],[-5.6,-5.6]]){const g=new T.Group();mesh(new T.CylinderGeometry(.05,.07,1.1,6),wood,0,.55,0,g);mesh(new T.CylinderGeometry(.2,.12,.07,10),mat(0xb8702a,.5,{metalness:.5}),0,1.12,0,g);
const f=mesh(new T.ConeGeometry(.07,.22,6),addM(0xffc040,.95),0,1.28,0,g),gl=glow(.9,.5);gl.position.set(0,1.3,0);g.add(gl);loc(g,dx,dz);DY.push({f,gl,p:rs()*6})}
const MD=[];
function pose(h,sit){const dh=h.g.children[0];if(sit){dh.scale.set(1.55,.4,1.55);dh.position.y=.18;h.up.position.y=.37;h.ra.rotation.x=h.la.rotation.x=-.85}else{dh.scale.set(1,1,1);dh.position.y=.45;h.up.position.y=.9;h.ra.rotation.x=h.la.rotation.x=0}}
[[-6,10,0xd8c8a0,0xc2631a],[-9.8,-5.5,0xe9e0c8,0x8a4a2a],[9,-9,0xc9b27a,0xa83a1a]].forEach(([dx,dz,c,s])=>{const h=human({cl:c,sw:s,hr:0xdddddd});pose(h,true);h.g.rotation.y=Math.atan2(-dx,-dz);loc(h.g,dx,dz,.05);MD.push(h)});
const DR=[];
function deer(dx,dz,rot){const g=new T.Group(),bm=mat(0xa8743c,.9),wm=mat(0xf1e6d0,.9);mesh(new T.SphereGeometry(.5,12,10),bm,0,.95,0,g).scale.set(.7,.75,1.35);
for(const x of[-.2,.2])for(const z of[-.5,.5])mesh(new T.CylinderGeometry(.05,.04,.9,6),bm,x,.45,z,g);
for(let i=0;i<8;i++)mesh(new T.SphereGeometry(.04,5,4),wm,rb(-.2,.2),1.2+rb(-.05,.05),rb(-.5,.5),g);
mesh(new T.ConeGeometry(.07,.2,5),wm,0,1.0,-.72,g).rotation.x=-1.9;
const nk=new T.Group();nk.position.set(0,1.1,.55);mesh(new T.CylinderGeometry(.09,.13,.7,7),bm,0,.35,0,nk);const hd=mesh(new T.SphereGeometry(.14,9,7),bm,0,.78,.08,nk);hd.scale.set(.9,.9,1.4);
for(const x of[-.1,.1]){mesh(new T.ConeGeometry(.04,.16,5),bm,x,.92,0,nk).rotation.z=x>0?-.5:.5}g.add(nk);
if(rs()>.4)for(const x of[-.06,.06]){const a=mesh(new T.CylinderGeometry(.012,.018,.4,4),dark,x,1.08,.04,nk);a.rotation.z=x>0?-.5:.5}
loc(g,dx,dz);g.rotation.y=rot;DR.push({nk,p:rs()*6})}
deer(-5,-11,.6);deer(9,-12,-1.4);

/* ---- Rishi Vishwamitra + Lakshman ---- */
const VM=human({cl:0xd9892a,sw:0xc2631a,hr:0xc9c9c9}),LK=human({cl:0xe9e0c8,sw:0x2a6a9a,hr:0x1a1008});
{const b=new T.Mesh(new T.ConeGeometry(.1,.55,8),mat(0xeeeeee,1));b.rotation.x=PI;b.position.set(0,.185,.1);VM.up.add(b);const st=mesh(new T.CylinderGeometry(.03,.03,1.7,6),wood,.34,.85,.12,VM.g);
const ha=glow(1.25,.3);ha.position.set(0,.6,-.02);VM.up.add(ha);VM.ha=ha;
mesh(new T.CylinderGeometry(.025,.025,1.5,6),wood,-.34,.8,.05,LK.g);
const tq=mesh(new T.CylinderGeometry(.06,.06,.5,6),dark,.12,.45,-.2,LK.up);tq.rotation.z=.3}
sc.add(sh(VM.g));sc.add(sh(LK.g));VM.g.visible=LK.g.visible=false;
/* ---- Sita + Lakshman Ram (player) ke peeche: Sita 10 kadam (FOOT) peeche, Lakshman Sita se 10 kadam peeche; har ~60 sec mein 7 sec ke liye dono paas aate hain ---- */
const SF=human({cl:0xe8c24a,sw:0xc2335a,hr:0x120a06});
{const cr=new T.Mesh(new T.ConeGeometry(.08,.16,8),mat(0xf1c232,.4,{metalness:.5}));cr.position.set(0,.78,0);SF.up.add(cr);const br=new T.Mesh(new T.CylinderGeometry(.035,.02,.55,6),mat(0x120a06,1));br.position.set(0,.3,-.17);SF.up.add(br);const pl=new T.Mesh(new T.PlaneGeometry(.5,.6),mat(0xe8791a,.9,{side:T.DoubleSide}));pl.position.set(0,.2,-.12);SF.up.add(pl)}
sc.add(sh(SF.g));SF.g.visible=false;
const TRL=[],trailLengths=[],FS={s:1.7,l:3.4,t:0,mode:0,lx:0,lz:0},FGAP=10*FOOT,FNEAR=2.4,FCYC=60,FHOLD=7;
function tat(d){const n=TRL.length;for(let i=0;i<n-1;i++){const a=TRL[i],b=TRL[i+1],l=trailLengths[i]??(trailLengths[i]=Math.hypot(b.x-a.x,b.z-a.z));if(d<=l||i===n-2){const k=l>0?Math.min(1,d/l):0;return{x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k}}d-=l}return TRL[0]}
function fupd(h,sd,dt,mvd){const p=tat(sd),q=tat(Math.max(0,sd-1)),g=h.g,mv=Math.hypot(p.x-g.position.x,p.z-g.position.z)>.004;
const ang=mv&&mvd?Math.atan2(q.x-p.x,q.z-p.z):Math.atan2(P.x-p.x,P.z-p.z);let e=ang-g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));g.rotation.y+=e*Math.min(1,dt*8);
const sw=mv?Math.sin(M.t*7)*.5:0;h.ra.rotation.x=sw;h.la.rotation.x=-sw;g.position.set(p.x,H(p.x,p.z)+(mv?Math.abs(Math.sin(M.t*7))*.03:0),p.z)}
function fReset(){trailLengths.length=0;TRL.length=0;for(let i=0;i<=160;i++)TRL.push({x:P.x,z:P.z+i*.5});FS.s=1.7;FS.l=3.4;FS.t=0;FS.mode=0;FS.lx=P.x;FS.lz=P.z;
let a=tat(FS.s),b=tat(FS.l);SF.g.position.set(a.x,H(a.x,a.z),a.z);LK.g.position.set(b.x,H(b.x,b.z),b.z);SF.g.rotation.y=LK.g.rotation.y=PI/2;SF.g.visible=true}
function fFollow(dt){const d=Math.min(30,Math.hypot(P.x-FS.lx,P.z-FS.lz));FS.lx=P.x;FS.lz=P.z;
trailLengths.length=0;TRL[0].x=P.x;TRL[0].z=P.z;if(Math.hypot(TRL[1].x-P.x,TRL[1].z-P.z)>.25){TRL.unshift({x:P.x,z:P.z});if(TRL.length>900)TRL.pop()}
FS.s+=d;FS.l+=d;
if(FS.mode===0){FS.t+=dt;if(FS.t>=FCYC-FHOLD-3){FS.mode=1;FS.t=0}}
else if(FS.mode===1){if(FS.s<=FNEAR+1.2&&FS.l<=2*FNEAR+1.6){FS.mode=2;FS.t=0}}
else{FS.t+=dt;if(FS.t>=FHOLD){FS.mode=0;FS.t=0}}
const near=FS.mode!==0,gs=near?FNEAR:FGAP,ts=gs,v=(near?9:4.2)+d/Math.max(dt,.001)*1.25,bk=2.2;
if(FS.s>ts)FS.s=Math.max(ts,FS.s-v*dt);else if(FS.s<ts)FS.s=Math.min(ts,FS.s+bk*dt);
const tl=FS.s+gs;if(FS.l>tl)FS.l=Math.max(tl,FS.l-v*dt);else if(FS.l<tl)FS.l=Math.min(tl,FS.l+bk*dt);
SF.g.visible=true;const fw=(FS.s>ts+.01||d>.001);fupd(SF,FS.s,dt,fw);fupd(LK,FS.l,dt,fw)}

/* ---- Tej kan + prakash stambh ---- */
const PN=90,pp0=[];for(let i=0;i<PN;i++){const a=rs()*PI*2,r=rb(.8,5);pp0.push([Math.cos(a)*r,rb(0,7),Math.sin(a)*r,rb(.5,1.4)])}
const ppa=new Float32Array(PN*3),pgg=new T.BufferGeometry();pgg.setAttribute('position',new T.BufferAttribute(ppa,3));
const pm=new T.PointsMaterial({color:0xffd978,size:.5,map:glowT,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false});
const pts=new T.Points(pgg,pm);pts.frustumCulled=false;pts.position.set(TX,TH+VH,TZ);sc.add(pts);
const shaft=mesh(new T.CylinderGeometry(.5,3.2,18,16,1,true),addM(0xffe9a0,0),TX,TH+VH+9,TZ);sc.add(shaft);
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),addM(0xffd24a,.2));bm.visible=false;sc.add(bm);

/* ---- Mission logic ---- */
const M={on:false,step:0,sit:false,t:0,walked:0,lx:0,lz:0,u:0,Hn:0,F:0,H0:1,F0:1,dh:0,medT:0,hold:false,pr:0,sg:0,fin:0,fl:[0,0,0,0],ph:0,fx:0};
const SL=['','1/6 Maharshi se milo','','3/6 Sarovar par achaman','4/6 Dhyan-asan par baitho','','','Poora ✅'],CY=[6.4,5.2],VN='Maharshi Vishwamitra';
const ASEC=['m2p','m3p','m4p','m5p','m6p','m7p','m8p','m8v','m9p','m10p','m10b','m11p'];
const lock=()=>{if(!isTouch)try{cv.requestPointerLock()}catch(e){}},clamp01=x=>Math.max(0,Math.min(1,x));
function walkTo(h,x,z,spd,dt){const g=h.g,dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz);let mv=false;
if(d>.06){const k=Math.min(d,spd*dt)/d;g.position.x+=dx*k;g.position.z+=dz*k;mv=true;faceTo(h,Math.atan2(dx,dz),dt)}
const px=g.position.x,pz=g.position.z;g.position.y=H(px,pz)+VH*(1-sm(4,5.2,Math.hypot(px-TX,pz-TZ)))+(mv?Math.abs(Math.sin(M.t*7))*.03:0);
const sw=mv?Math.sin(M.t*7)*.5:0;h.ra.rotation.x=sw;h.la.rotation.x=-sw;return mv}
function faceTo(h,a,dt){let e=a-h.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));h.g.rotation.y+=e*Math.min(1,dt*8)}
function setSeat(h,p,rot){h.g.position.set(p[0],TH+VH+.06,p[1]);h.g.rotation.y=rot;pose(h,true)}
function reset(){M.touchOwner=null;M.hold=false;M.step=1;M.sit=false;M.walked=0;M.u=0;M.Hn=0;M.F=0;M.dh=0;M.medT=0;M.fin=0;M.fl=[0,0,0,0];M.sg=4;M.sv=M.sl=M.ss=0;M.ok=true;M.ph=0;M.pr=0;M.fx=0;ip=0;pose(VM,false);pose(LK,false);
const a=at(4),b=at(1.5);VM.g.position.set(a.x,H(a.x,a.z),a.z);VM.g.rotation.y=PI/2;LK.g.position.set(b.x,H(b.x,b.z),b.z+1.7);LK.g.rotation.y=PI/2;VM.g.visible=LK.g.visible=true;fReset()}
function start(){M5.stop();M6.stop();M7.stop();M8.stop();M9.stop();M10.stop();M11.stop();M.on=true;
P.x=RX-8.4;P.z=SZ-29.5;P.vx=P.vz=0;yaw=PI/2;pitch=0;if(M11.vm)M11.vm.g.visible=false;reset();
for(const i of ASEC)$(i).style.display='none';$('m12p').style.display='';$('m12b').style.display='none';$('m12z').style.display='none';
missionTimeout(()=>say('📜 Mission 12 · Bala & Atibala','<b>Maharshi Vishwamitra</b> Ram-Lakshman ko <b>Bala aur Atibala</b> vidya denge — do mantra jo <b>bhookh aur thakaan</b> door karte hain. Pehle Maharshi se milo; phir <b>Tapovan</b> tak paidal chalo — wo baaki sabhi jagahon se poore <b>450 kadam</b> door hai.',14000),400)}
function stop(){M.touchOwner=null;M.on=false;M.step=0;M.sit=false;M.hold=false;M.fx=0;for(const i of['m12p','m12b','m12z','m12d'])$(i).style.display='none';bm.visible=false;cam.rotation.z=0;VM.g.visible=LK.g.visible=SF.g.visible=false;if(M11.vm)M11.vm.g.visible=true;pm.opacity=0;shaft.material.opacity=0;fireL.visible=false}
function ach(){const d=Math.hypot(P.x-ACH[0],P.z-ACH[1]);if(d>3.4)return toast('💧 Sarovar ke ghat ke paas jao');M.step=4;blip(520,880);missionTimeout(()=>blip(660,990),300);toast('💧 Achaman — tan aur man shuddh hue');
say(VN,'Jal se achaman karke man shaant hua. Ab mere saamne <b>dhyan-vedi</b> par apne <b>asan</b> par baitho.',10000)}
function press(v){M.hold=!!v;if(v&&M.on&&started&&!won&&M.step===3)ach()}
function sit(){M.sit=true;M.step=5;M.dh=0;M.medT=0;P.x=SEATR[0];P.z=SEATR[1];P.vx=P.vz=0;yaw=PI/2;pitch=-.03;blip(440,660);
say(VN,'Aankhein shaant rakho aur saans par dhyan do. Jab <b>ॐ ka chakra phoole</b> — saans bharo: <b>E dabaye rakho</b> (touch: 🧘 button dabaye rakho). Jab sikude — <b>chhod do</b>. Pehle <b>Bala</b> mantra.',14000)}
function finish(){M.touchOwner=null;M.step=7;M.fin=0;M.hold=false;blip(784,1568);missionTimeout(()=>blip(1046,1568),400);missionTimeout(()=>blip(1318,1976),800);
say(VN,'Sadhu, Ram! Bala aur Atibala — dono vidya ab tumhare paas hain. Ab bhookh aur thakaan tumhe parast nahi kar sakengi. Chalo, Siddhashrama ki ore.',12000);
markMissionComplete(12);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m12win').style.display='flex'},5200)}
function tick(dt){if(!M.on)return;const s=M.step;
if(s===1){if(Math.hypot(P.x-VM.g.position.x,P.z-VM.g.position.z)<4.5){M.step=2;M.lx=P.x;M.lz=P.z;M.walked=0;blip(500,800);
say(VN,'Jai Shri Ram, Ram! Siddhashrama ka marg lamba hai. Aage ek shaant <b>Tapovan</b> hai — yahan se poore <b>450 kadam</b>. Raste mein <b>bhookh aur thakaan</b> satayegi, par wahin main tumhe <b>Bala</b> aur <b>Atibala</b> vidya dunga. Mere peeche aao — har 50 kadam par patthar milega. Sita aur Lakshman bhi tumhare peeche-peeche aayenge.',14000)}}
else if(s===2){const d=Math.hypot(P.x-M.lx,P.z-M.lz);if(d<30)M.walked+=d;M.lx=P.x;M.lz=P.z;const sp=prog();M.u=clamp01(sp/L);M.Hn=clamp01(M.u*1.02);M.F=clamp01(M.u*1.12);
if(M.u>.25&&!M.fl[0]){M.fl[0]=1;toast('🍚 Bhookh badhne lagi…')}if(M.u>.5&&!M.fl[1]){M.fl[1]=1;toast('🥱 Thakaan se kadam bhaari ho rahe hain')}if(M.u>.78&&!M.fl[2]){M.fl[2]=1;toast('🪔 Maharshi: Tapovan bas paas hai, Ram!')}
if(Math.hypot(P.x-(TX+25),P.z-TZ)<3.6){M.step=3;M.H0=M.Hn=Math.max(M.Hn,.9);M.F0=M.F=Math.max(M.F,.95);blip(523,1046);
say(VN,'Yahi hai <b>Tapovan</b>. Pehle <b>Sarovar</b> ke ghat par jao aur <b>E</b> (touch: 🙏) se achaman karo.',11000)}}
else if(s===3||s===4){if(s===4&&Math.hypot(P.x-SEATR[0],P.z-SEATR[1])<2.4)sit()}
else if(s===5||s===6){P.x=SEATR[0];P.z=SEATR[1];P.vx=P.vz=0;M.medT+=dt;const cy=CY[s-5],ph=(M.medT%cy)/cy;M.ph=ph;
const ideal=ph<.5?1:0,lag=ph<.08||(ph>=.5&&ph<.58),ok=(M.hold?1:0)===ideal||lag;M.ok=ok;
M.dh=clamp01(M.dh+(ok?dt/22:-dt/34));
if(M.dh>=1){if(s===5){M.step=6;M.dh=0;M.medT=0;blip(660,990);missionTimeout(()=>blip(880,1320),300);toast('✨ Bala mantra siddh — thakaan shaant!');
say(VN,'<b>Bala</b> mantra siddh hua — thakaan ghul gayi. Ab <b>Atibala</b>: saans ki gati thodi tez hogi, dhyan mat todna.',11000)}else finish()}}
else if(s===7){M.fin+=dt}
ui(dt)}
function ui(dt){const s=M.step,a=$('oa');
$('m12b').style.display=s>=2?'':'none';
const prog2=s===5?M.dh:s>=6?1:0,prog3=s===6?M.dh:s>=7?1:0,F=s>=5?M.F0*(1-prog2):M.F,Hh=s>=5?M.H0*(1-prog3):M.Hn;M.Fs=F;
$('m12h').style.width=Math.round(Hh*100)+'%';$('m12f').style.width=Math.round(F*100)+'%';setNavText('m12k',String(Math.floor(M.walked/FOOT)));
const ml=s===5||s===6;$('m12z').style.display=ml?'':'none';
const bd=$('m12d');bd.style.display=(s===3||ml)?'':'none';setNavText('m12d',ml?'🧘':'🙏');
if(ml){const cy=CY[s-5],ph=M.ph,b=.5-.5*Math.cos(ph*PI*2);M.pr+=((M.hold?1:0)-M.pr)*Math.min(1,dt*3.5);
$('m12o').style.transform=`translate(-50%,-50%) scale(${.35+.65*b})`;$('m12q').style.transform=`translate(-50%,-50%) scale(${.3+.7*M.pr})`;$('m12q').style.opacity=M.ok?1:.45;
setNavText('m12t',(ph<.5?(isTouch?'↑ Saans bharo (🧘 dabaye rakho)':'↑ Saans bharo (E dabaye rakho)'):(isTouch?'↓ Saans chhodo (🧘 chhodo)':'↓ Saans chhodo (E chhodo)'))+(M.ok?'':'  ·  man bhatak gaya!'));$('m12g').style.width=Math.round(M.dh*100)+'%'}
setNavText('m12s',s>=7?SL[7]:s===2?'2/6 Tapovan '+Math.max(0,Math.ceil((L-M.u*L)/FOOT))+' kadam':s===5?'5/6 Bala mantra dhyan '+Math.round(M.dh*100)+'%':s===6?'6/6 Atibala mantra dhyan '+Math.round(M.dh*100)+'%':SL[s]);
if(s>=5){a.style.display='none';setNavText('og',s>=7?'✅ Mission 12 poora':'🧘 Dhyan');setNavText('od','');bm.visible=false;return}
let tg,lb;if(s===1){tg=[VM.g.position.x,VM.g.position.z];lb='Maharshi'}else if(s===2){tg=[TX+25,TZ];lb='Tapovan'}else if(s===3){tg=ACH;lb='Sarovar ghat'}else{tg=SEATR;lb='Dhyan-asan'}
const dx=tg[0]-P.x,dz=tg[1]-P.z,d=Math.hypot(dx,dz);setNavText('og',lb+':');setNavText('od',s===2?Math.ceil(d/FOOT)+' kadam':Math.round(d)+' m');
a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;bm.visible=true;bm.position.set(tg[0],objectiveGround(tg[0],tg[1])+20,tg[1])}
function cam_(){if(!M.on)return;if(M.sit){cam.position.set(SEATR[0],TH+VH+1.1+Math.sin(M.t*1.1)*.012,SEATR[1]);cam.rotation.z=Math.sin(M.t*.7)*.004}
else if(M.step>=2&&M.step<=4&&M.F>.35){cam.position.y+=Math.sin(M.t*5.5)*.025*M.F;cam.rotation.z=Math.sin(M.t*1.3)*.035*M.F}}
function anim(t,dt){M.t=t;const near=Math.hypot(P.x-TX,P.z-TZ)<130,on=M.on;
if(near||on){fireL.visible=on&&near;FL.forEach((f,i)=>{f.scale.set(1+.1*Math.sin(t*7+i),1+.18*Math.sin(t*9+i*1.7),1+.1*Math.cos(t*8+i));f.visible=true});fireL.intensity=1.2+.3*Math.sin(t*13);
const a=SPK[1];for(let i=0;i<30;i++){const q=(t*.7+i/30)%1;a[i*3]=TX+9+Math.sin(i*40+t*2)*.5*q;a[i*3+1]=TH+1+q*3;a[i*3+2]=TZ+5+Math.cos(i*30+t*2)*.5*q}SPK[0].geometry.attributes.position.needsUpdate=true;
DY.forEach(d=>{const k=1+.2*Math.sin(t*9+d.p)+.1*Math.sin(t*15+d.p);d.f.scale.set(1,k,1);d.gl.material.opacity=.4+.12*Math.sin(t*8+d.p)});
RP.forEach((m,i)=>{const q=(t*.3+i/3)%1;m.scale.setScalar(.4+q*2);m.material.opacity=.35*(1-q)});
DR.forEach(d=>{d.nk.rotation.x=.5+(.5+.5*Math.sin(t*.4+d.p))*.9});
FLG.forEach((f,i)=>f.rotation.y=Math.sin(t*3+i)*.3);TREE.rotation.z=Math.sin(t*.6)*.004;
MD.forEach((h,i)=>{h.up.rotation.x=.03*Math.sin(t*1.1+i*2)})}
let aur=0;if(on){const s=M.step;aur=s===5?.3+.4*M.dh:s===6?.7+.3*M.dh:s>=7?1:0}M.fx+=(aur-M.fx)*Math.min(1,dt*1.5);
pm.opacity=.85*M.fx;shaft.material.opacity=.14*M.fx;VM.ha.material.opacity=.3+.5*M.fx;
if(M.fx>.01){for(let i=0;i<PN;i++){const p=pp0[i];ppa[i*3]=p[0]+Math.sin(t*.5+i)*.3;ppa[i*3+1]=(p[1]+t*p[3])%7;ppa[i*3+2]=p[2]+Math.cos(t*.4+i)*.3}pgg.attributes.position.needsUpdate=true}
bm.material.opacity=.16+.08*Math.sin(t*3);
if(!on)return;const s=M.step;
if(s===1){faceTo(VM,Math.atan2(P.x-VM.g.position.x,P.z-VM.g.position.z),dt);fFollow(dt)}
else if(s===2){const sp=M.u*L,tg=Math.min(L-3,sp+8);M.sg+=(tg-M.sg)*Math.min(1,dt*2.5);const v=at(M.sg),l=at(Math.max(0,sp-3.5)),dl=dirAt(Math.max(0,sp-3.5));
walkTo(VM,v.x,v.z,40,dt);fFollow(dt)}
else if(s===3){walkTo(VM,TX+6.2,TZ-3.4,3.4,dt);walkTo(LK,TX+6.8,TZ+1.6,3.4,dt);walkTo(SF,TX+7.8,TZ-.6,3.4,dt)}
else if(s>=4){if(!M.sv){if(!walkTo(VM,SEATV[0],SEATV[1],3.2,dt))M.sv=1}else{setSeat(VM,SEATV,PI/2);VM.up.rotation.x=.04*Math.sin(t*1.1);if(s===7){VM.ra.rotation.set(-1.9,0,-.5);VM.la.rotation.set(-1.9,0,.5)}}
if(!M.sl){if(!walkTo(LK,SEATL[0],SEATL[1],3.2,dt))M.sl=1}else setSeat(LK,SEATL,-PI/2);
if(!walkTo(SF,TX+3.2,TZ,3.2,dt))faceTo(SF,-PI/2,dt)}}
const bd=$('m12d'),owns=e=>Array.from(e.changedTouches).some(t=>t.identifier===M.touchOwner);bd.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();if(M.touchOwner!=null||M.hold||!e.changedTouches.length)return;M.touchOwner=e.changedTouches[0].identifier;press(1)},{passive:false});bd.addEventListener('touchend',e=>{e.preventDefault();if(M.touchOwner==null||!owns(e))return;M.touchOwner=null;press(0)},{passive:false});bd.addEventListener('touchcancel',e=>{if(M.touchOwner!=null&&owns(e))cancelInput()});bd.addEventListener('mousedown',()=>{if(M.touchOwner==null)press(1)});bd.addEventListener('mouseup',()=>{if(M.touchOwner==null)press(0)});bd.addEventListener('mouseleave',()=>{if(M.touchOwner==null)press(0)});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.repeat)return;if(e.code==='KeyE'&&M.touchOwner==null)press(1)});addEventListener('keyup',e=>{if(e.code==='KeyE'&&M.touchOwner==null)press(0)});
function cancelInput(){M.touchOwner=null;M.hold=false}
return{tick,anim,start,stop,cancelInput,cam:cam_,rd:()=>M.on&&M.sit,sf:()=>M.on&&M.step>=2&&M.step<=4?1-.22*M.F:1}})();

