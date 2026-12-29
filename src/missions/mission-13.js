/* ======== Mission 13: Entering the Dark Forest (Tataka Vana - south; gate baaki sabhi purane assets se 450+ kadam door) ======== */
const M13=(()=>{
const {mat,sh,human}=M4,{say,toast,blip}=MM,PI=Math.PI,Z0=M13Z0,ZE=HZ13,TX=HX13,TZ=HZ13,TH=H(TX,TZ),GX=GX13,GZ=GZ13;
const rs=(()=>{let s=1313131;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const wood=mat(0x6a4e2e,.95),dkw=mat(0x2a1f16,1),stone=mat(0x6d6b64,.95),bone=mat(0xd9d2bc,.9),blk=mat(0x0a0806,1),thorn=mat(0x24351a,1),thorn2=mat(0x3a2a18,1),leafd=mat(0x1f3a1c,1,{side:T.DoubleSide}),thick=mat(0x1a2a14,1),cloth=mat(0xe8791a,.9,{side:T.DoubleSide}),rag=mat(0x6a1a14,.95,{side:T.DoubleSide}),metal=mat(0x9a9fa6,.4,{metalness:.7}),edge=mat(0xc8ccd2,.25,{metalness:.8});
const mesh=(geo,m,x,y,z,p)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)p.add(o);return o};
const put=(g,x,z,y=0)=>{g.position.set(x,H(x,z)+y,z);sc.add(sh(g));return g};
const clampT=t=>{t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
const glowW=clampT(cvs(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}));
const glow=(s,o,c)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:glowW,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:o,fog:false}));sp.scale.set(s,s,1);return sp};
const addM=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});
const _o=new T.Object3D();
function mmesh(list,m){const gs=list.map(([g,x,y,z,rx,ry,rz,sx,sy,sz])=>{_o.position.set(x,y,z);_o.rotation.set(rx||0,ry||0,rz||0);_o.scale.set(sx||1,sy||1,sz||1);_o.updateMatrix();g.applyMatrix4(_o.matrix);return g});return new T.Mesh(merge(gs),m)}
const bkM=new T.MeshStandardMaterial({map:bark,roughness:1});

/* ---- Marg: polyline (arc-length), z ke saath badhta hai ---- */
const PT=[{x:PX13(Z0),z:Z0,s:0}];
{let px=PT[0].x,pz=Z0,s=0,acc=0;for(let z=Z0+.25;z<=ZE;z+=.25){const x=PX13(z);acc+=Math.hypot(x-px,z-pz);px=x;pz=z;if(acc>=2){s+=acc;acc=0;PT.push({x,z,s})}}
const x=PX13(ZE);s+=acc;PT.push({x,z:ZE,s})}
const L=PT[PT.length-1].s;
function at(s){s=Math.max(0,Math.min(L,s));let lo=0,hi=PT.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(PT[m].s<=s)lo=m;else hi=m}const a=PT[lo],b=PT[hi],k=b.s>a.s?(s-a.s)/(b.s-a.s):0;return{x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k}}
function dirAt(s){const a=at(s-1.5),b=at(s+1.5);return Math.atan2(b.x-a.x,b.z-a.z)}
function sAtZ(z){for(let i=0;i<PT.length;i++)if(PT[i].z>=z)return PT[i].s;return L}
let ip=0,offd=0;
function prog(){let best=ip,bd=1e9;const a=Math.max(0,ip-40),b=Math.min(PT.length-1,ip+60);for(let i=a;i<=b;i++){const d=(PT[i].x-P.x)**2+(PT[i].z-P.z)**2;if(d<bd){bd=d;best=i}}ip=best;offd=Math.sqrt(bd);return PT[best].s}
const sGate=sAtZ(GZ),BZ=[868,920,972,1020],sB=BZ.map(sAtZ);
const DEC=[[896,1],[996,-1]].map(([z,d])=>{const ax=PX13(z);return{ax,az:z,bx:ax+d*30,bz:z+34}});
const segD=(x,z,a)=>{const vx=a.bx-a.ax,vz=a.bz-a.az,t=Math.max(0,Math.min(1,((x-a.ax)*vx+(z-a.az)*vz)/(vx*vx+vz*vz)));return Math.hypot(x-(a.ax+vx*t),z-(a.az+vz*t))};
const pd=(x,z)=>{let d=Math.abs(x-PX13(z))*.82;for(const a of DEC)d=Math.min(d,segD(x,z,a));return d};
const gateD=(x,z)=>Math.hypot(x-GX,z-GZ),DKf=z=>sm(520,860,z);

/* ---- South terrain (marg + Tataka Vana zameen) ---- */
{const X0=-66,X1=266,ZA=36,ZB=1125,gt2=gt.clone();gt2.needsUpdate=true;gt2.repeat.set((X1-X0)/3.1,(ZB-ZA)/3.2);
const g2=new T.PlaneGeometry(X1-X0,ZB-ZA,133,432);g2.rotateX(-PI/2);g2.translate((X0+X1)/2,0,(ZA+ZB)/2);
const Pp=g2.attributes.position,cl=new Float32Array(Pp.count*3);
// Exact immutable color row terms; retain existing path distance and height.
let rowZ,rowDK,rowSinPath,rowSinNoise;
for(let i=0;i<Pp.count;i++){const x=Pp.getX(i),z=Pp.getZ(i);Pp.setY(i,H(x,z));
if(!Object.is(rowZ,z)){rowZ=z;rowDK=DKf(z);rowSinPath=Math.sin(z*1.1);rowSinNoise=Math.sin(z*.37)}
const dk=rowDK,d=pd(x,z)+Math.sin(x*1.3)*rowSinPath*.5,k=sm(1.6,3.4,d),n=.5+.5*Math.sin(x*.4)*rowSinNoise,c=1-radialBlend(13,24,x-TX,z-TZ);
const pr=.42-.2*dk,pg=.31-.14*dk,pb=.21-.09*dk,gr=(.17+.07*n)*(1-.6*dk),gg_=(.30+.1*n)*(1-.62*dk),gb=.11*(1-.45*dk);
let r=pr*(1-k)+gr*k,g=pg*(1-k)+gg_*k,b=pb*(1-k)+gb*k;
if(c>0){r+=(.13-r)*c*.9;g+=(.1-g)*c*.9;b+=(.08-b)*c*.9}
cl[i*3]=r;cl[i*3+1]=g;cl[i*3+2]=b}
g2.setAttribute('color',new T.BufferAttribute(cl,3));g2.computeVertexNormals();
addTerrainTiles(T,sc,g2,new T.MeshStandardMaterial({map:gt2,vertexColors:true,roughness:.95,polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}),'south')}

/* ---- Jungle: ped (marg ke saath halka, Tataka Vana mein ghana aur kaala) ---- */
const BG=(()=>{const out=[];for(let i=0;i<BZ.length;i++)out.push(BZ[i]);return out})();
function genTrees(n,zl,zh,sp,acc){const out=[];for(let k=0;out.length<n&&k<n*40;k++){const z=rb(zl,zh),x=Math.max(-62,Math.min(262,PX13(z)+rb(-sp,sp)));if(rs()>acc)continue;
if(pd(x,z)<4.8||gateD(x,z)<15||Math.hypot(x-TX,z-TZ)<24)continue;let bad=0;for(const b of BG)if(Math.abs(z-b)<5&&Math.abs(x-PX13(b))<30)bad=1;if(bad)continue;
const dk=DKf(z);out.push({x:(z>1070&&Math.abs(x-PX14(z))<8)?PX14(z)+(x<PX14(z)?-1:1)*(8+Math.abs(x-PX14(z))):x,z,h:rb(15,32)*(1+.3*dk),l:rb(.13,.2)*(1-.6*dk)})}return out}
const c7=new T.ConeGeometry(1,1,7);c7.translate(0,.5,0);
const dcM=new T.MeshStandardMaterial({color:0xffffff,roughness:1});wind(dcM,.025);
const TRS=genTrees(1000,50,820,80,.7).concat(genTrees(1700,820,1112,72,1));
for(const t of TRS){cols.push([t.x,t.z,.3+t.h*.016+.15]);t.groundY=H(t.x,t.z)}
inst(trunkG,bkM,TRS,(t,d,c)=>{const r=.3+t.h*.016,v=1-.55*DKf(t.z);d.position.set(t.x,t.groundY-.3,t.z);d.scale.set(r,t.h,r);c.setRGB(v,v,v)},true);
for(let i=0;i<4;i++)inst(c7,dcM,TRS,(t,d,c)=>{d.position.set(t.x,t.groundY+t.h*(.16+.19*i),t.z);d.scale.set(t.h*(.17-.03*i),t.h*(.4-.04*i),t.h*(.17-.03*i));d.rotation.y=t.x;c.setHSL(.37,.38,t.l+i*.012)},false);
const DT=genTrees(170,810,1112,70,1);for(const t of DT){t.h=rb(9,17);t.r=rb(.35,.55);t.groundY=H(t.x,t.z);cols.push([t.x,t.z,t.r+.15])}
inst(trunkG,bkM,DT,(t,d,c)=>{d.position.set(t.x,t.groundY-.3,t.z);d.scale.set(t.r,t.h,t.r);c.setRGB(.6,.6,.6)},true);
const brG=new T.CylinderGeometry(.05,.1,1,5);brG.translate(0,.5,0);
const BR=[];for(const t of DT)for(let k=0;k<3;k++)BR.push({x:t.x,z:t.z,groundY:t.groundY,y:t.h*(.5+.16*k),a:rb(0,PI*2),len:rb(2,4.4),tl:rb(.8,1.2)});
inst(brG,bkM,BR,(b,d,c)=>{d.position.set(b.x,b.groundY+b.y,b.z);d.rotation.set(0,b.a,0);d.rotateZ(b.tl);d.scale.set(1,b.len,1);c.setRGB(.6,.6,.6)},false);
{const FN=[];for(let n=0;FN.length<900&&n<9000;n++){const z=rb(50,1105),x=PX13(z)+rb(-30,30);if(pd(x,z)<2||gateD(x,z)<8)continue;FN.push({x,z,s:rb(.8,1.7)})}
inst(merge(fg),fernM,FN,(f,d,c)=>{d.position.set(f.x,H(f.x,f.z)-.02,f.z);d.scale.setScalar(f.s);d.rotation.y=rb(0,6.28);c.setHSL(rb(.22,.34),.35,rb(.6,.9)*(1-.5*DKf(f.z)))})}
{const RK=[];for(let i=0;i<110;i++){const z=rb(60,1100),x=PX13(z)+rb(-40,40);if(pd(x,z)<2.4||Math.hypot(x-TX,z-TZ)<20)continue;const s=rb(.3,1.3);RK.push({x,z,s});if(s>.65)cols.push([x,z,s*.9])}
inst(rg,new T.MeshStandardMaterial({color:0xffffff,roughness:.95}),RK,(r,d,c)=>{d.position.set(r.x,H(r.x,r.z)-r.s*.2,r.z);d.scale.set(r.s,r.s,r.s*rb(.8,1.2));d.rotation.y=rb(0,6);c.setHSL(.28,.12,rb(.22,.4))},true)}

/* ---- Marg ke sign + kadam ke patthar (har 50 kadam par) ---- */
{const g=sign(PX13(Z0+4)+3.4,Z0+4,'TATAKA VANA');g.rotation.y=PI}
for(let k=1;k<=9;k++){const s=k*50*FOOT,p=at(s),a=dirAt(s),x=p.x+Math.cos(a)*2.7,z=p.z-Math.sin(a)*2.7,g=new T.Group();
mesh(new T.BoxGeometry(.8,1.05,.5),stone,0,.52,0,g);mesh(new T.ConeGeometry(.5,.35,4).rotateY(PI/4),stone,0,1.2,0,g);
const t=clampT(cvs(128,64,c=>{c.fillStyle='#cfcab8';c.fillRect(0,0,128,64);c.fillStyle='#2e2418';c.textAlign='center';c.textBaseline='middle';c.font='bold 28px sans-serif';c.fillText(String(k*50),64,22);c.font='bold 17px sans-serif';c.fillText('KADAM',64,48)}));
mesh(new T.PlaneGeometry(.66,.5),new T.MeshStandardMaterial({map:t,roughness:.9}),0,.6,.26,g);put(g,x,z);g.rotation.y=a+PI;cols.push([x,z,.6])}

/* ---- Skull + haddi ---- */
function skull(x,z,r){const g=new T.Group();mesh(new T.SphereGeometry(.16,8,6),bone,0,.16,0,g).scale.set(1,.9,1.1);mesh(new T.BoxGeometry(.16,.07,.12),bone,0,.05,.12,g);
for(const s of[-1,1])mesh(new T.SphereGeometry(.04,5,4),blk,s*.06,.19,.13,g);g.rotation.y=r;put(g,x,z)}
function bones(x,z,r){const g=new T.Group();for(let i=0;i<3;i++){const b=mesh(new T.CylinderGeometry(.025,.03,rb(.4,.7),5),bone,rb(-.2,.2),.04,rb(-.2,.2),g);b.rotation.set(PI/2,0,rb(0,PI))}g.rotation.y=r;put(g,x,z)}
for(let i=0;i<18;i++){const z=rb(836,1046),sd=rs()<.5?-1:1,x=PX13(z)+sd*rb(3.5,9);if(i%2)skull(x,z,rb(0,6.28));else bones(x,z,rb(0,6.28))}

const FLG=[];
/* ---- Tataka Vana ka dwar (toota hua torana + kaala totem) ---- */
const GA=dirAt(sGate);
{const g=new T.Group();
for(const s of[-1,1]){mesh(new T.BoxGeometry(1.3,6.4,1.3),stone,s*3.9,3.2,0,g);mesh(new T.BoxGeometry(1.7,.5,1.7),stone,s*3.9,.25,0,g);mesh(new T.SphereGeometry(.42,9,7),bone,s*3.9,6.85,0,g).scale.set(1,.9,1.1)}
mesh(new T.BoxGeometry(4.6,.9,1.2),stone,-2.2,6.25,0,g).rotation.z=-.16;mesh(new T.BoxGeometry(2.8,.9,1.2),stone,2.7,5.95,0,g).rotation.z=.2;
const bt=clampT(cvs(512,128,c=>{c.fillStyle='#2a1d14';c.fillRect(0,0,512,128);c.strokeStyle='#8a2a1a';c.lineWidth=5;c.strokeRect(5,5,502,118);c.fillStyle='#e9dcc0';c.font='bold 56px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('TATAKA VANA',256,52);c.fillStyle='#d0402a';c.font='bold 26px sans-serif';c.fillText('SAAVDHAN - KOHRA AUR KANTE',256,100)}));
const bd=mesh(new T.BoxGeometry(5,1.25,.1),new T.MeshStandardMaterial({map:bt,roughness:.9}),0,4.3,0,g);bd.rotation.y=PI;
for(const s of[-1,1])mesh(new T.CylinderGeometry(.03,.03,1.5,5),dkw,s*2.2,5.2,0,g);
for(const s of[-1,1]){mesh(new T.CylinderGeometry(.08,.11,3.8,7),dkw,s*7.2,1.9,0,g);mesh(new T.SphereGeometry(.3,8,6),bone,s*7.2,4.0,0,g).scale.set(1,.9,1.1);
const f=mesh(new T.PlaneGeometry(.9,1.4).translate(.45,-.7,0),rag,s*7.2,3.7,0,g);FLG.push(f)}
put(g,GX,GZ);g.rotation.y=GA;
for(const s of[-1,1])cols.push([GX+s*3.9*Math.cos(GA),GZ-s*3.9*Math.sin(GA),1.1])}

/* ---- Kulhadi stand ---- */
function axeMesh(){const g=new T.Group();mesh(new T.CylinderGeometry(.03,.035,.9,6),wood,0,.45,0,g);mesh(new T.BoxGeometry(.34,.2,.05),metal,.14,.86,0,g);mesh(new T.BoxGeometry(.05,.22,.06),edge,.3,.86,0,g);return g}
const AXA=dirAt(sGate+9),AXC=at(sGate+9),AXP=[AXC.x+Math.cos(AXA)*2.2,AXC.z-Math.sin(AXA)*2.2];
{const g=new T.Group();for(const s of[-1,1])mesh(new T.CylinderGeometry(.07,.09,1.9,6),wood,s*.95,.95,0,g);mesh(new T.BoxGeometry(2.1,.12,.14),wood,0,1.55,0,g);mesh(new T.BoxGeometry(2.1,.12,.14),wood,0,.9,0,g);
for(let i=0;i<3;i++){const a=axeMesh();a.position.set(-.6+i*.6,.88,.08);a.rotation.z=.05*(i-1);g.add(a)}
const st=clampT(cvs(256,64,c=>{c.fillStyle='#5a3a1e';c.fillRect(0,0,256,64);c.fillStyle='#f3e6c8';c.font='bold 34px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('KULHADI',128,34)}));
mesh(new T.BoxGeometry(1.5,.38,.06),new T.MeshStandardMaterial({map:st,roughness:.9}),0,2.15,0,g);
const tg=glow(1.6,.6,0xff9a30);tg.position.set(1.3,2.2,0);g.add(tg);
put(g,AXC.x+Math.cos(AXA)*3.6,AXC.z-Math.sin(AXA)*3.6);g.rotation.y=AXA+PI/2;cols.push([AXC.x+Math.cos(AXA)*3.6,AXC.z-Math.sin(AXA)*3.6,.9])}

/* ---- Kesari nishan (sahi raaste ke) ---- */
const MK=[];
for(let s=sGate+14;s<L-18;s+=30){const p=at(s),a=dirAt(s),x=p.x+Math.cos(a)*3.2,z=p.z-Math.sin(a)*3.2,g=new T.Group();
mesh(new T.CylinderGeometry(.04,.05,3.2,6),wood,0,1.6,0,g);MK.push(mesh(new T.PlaneGeometry(.9,.55).translate(.45,0,0),cloth,0,2.9,0,g));
const gl=glow(1.3,.55,0xff9a30);gl.position.set(0,3.3,0);g.add(gl);put(g,x,z)}

/* ---- Kaante-baadh (overgrown barriers) ---- */
const B=BZ.map(zb=>{const bx=PX13(zb),a=Math.atan2(PX13(zb+1.5)-PX13(zb-1.5),3),ca=Math.cos(a),sa=Math.sin(a),g=new T.Group();
const W=(lx,lz)=>[bx+lx*ca+lz*sa,zb-lx*sa+lz*ca];
const vl=[];for(let i=0;i<40;i++)vl.push([new T.CylinderGeometry(rb(.04,.08),rb(.05,.1),rb(2.4,5),5),rb(-7.5,7.5),rb(.3,3.6),rb(-1.1,1.1),rb(-.5,.5),rb(0,PI),rb(0,PI)]);
g.add(mmesh(vl,thorn));
const tl=[];for(let i=0;i<80;i++)tl.push([new T.ConeGeometry(.045,.36,4),rb(-7.5,7.5),rb(.2,3.6),rb(-1.1,1.1),rb(-1.5,1.5),rb(0,PI),rb(-1.5,1.5)]);
g.add(mmesh(tl,thorn2));
const ll=[];for(let i=0;i<26;i++)ll.push([new T.SphereGeometry(rb(.5,1.1),6,5),rb(-7,7),rb(.5,3.2),rb(-1,1),0,rb(0,PI),0,1.3,.7,1]);
g.add(mmesh(ll,leafd));
const lg=mesh(new T.CylinderGeometry(.6,.65,11,8),bkM,0,.65,-.7,g);lg.rotation.z=PI/2;
const th=[];for(const sd of[-1,1])for(let i=0;i<8;i++)th.push([new T.SphereGeometry(rb(1.6,2.6),7,5),sd*(9+i*2),rb(.8,1.6),rb(-.8,.8),0,rb(0,PI),0,1.4,1.1,1.1]);
g.add(mmesh(th,thick));
g.position.set(bx,H(bx,zb),zb);g.rotation.y=a;sc.add(sh(g));
const cs=[];for(let lx=-7;lx<=7.01;lx+=2.1){const c=[...W(lx,0),1.25];cols.push(c);cs.push(c)}
for(const sd of[-1,1])for(let i=0;i<6;i++)cols.push([...W(sd*(9.5+i*3),0),1.8]);
return{x:bx,z:zb,a,g,cs,hp:4,shake:0,fall:0}});
const cur=()=>B.find(b=>b.hp>0);
const loc=b=>{const dx=P.x-b.x,dz=P.z-b.z;return{lx:dx*Math.cos(b.a)-dz*Math.sin(b.a),lz:dx*Math.sin(b.a)+dz*Math.cos(b.a)}};
const nearB=()=>{for(const b of B){if(b.hp<=0)continue;const{lx,lz}=loc(b);if(Math.abs(lx)<9&&lz<0&&lz>-7)return b}return null};

/* ---- Heart: Ujda ashram ---- */
{const disc=mesh(new T.CircleGeometry(12,40),mat(0x1a1410,1,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),TX,TH+.06,TZ);disc.rotation.x=-PI/2;disc.receiveShadow=true;sc.add(disc)}
{const g=new T.Group();[[2.6,.2,0],[2.1,.2,.2],[1.6,.16,.4]].forEach(([w,h,y])=>mesh(new T.BoxGeometry(w,h,w),stone,0,y+h/2,0,g));mesh(new T.CylinderGeometry(.9,.9,.1,16),blk,0,.52,0,g);
mesh(new T.BoxGeometry(1.2,.12,.8),stone,1.9,.12,.6,g).rotation.set(.2,.5,.15);put(g,TX,TZ);cols.push([TX,TZ,1.6])}
const emL=new T.PointLight(0xff5a2a,.8,9);emL.position.set(TX,TH+1,TZ);emL.visible=false;sc.add(emL);
const EM=glow(1.6,.5,0xff5a2a);EM.position.set(TX,TH+.7,TZ);sc.add(EM);
{const g=new T.Group();mesh(new T.ConeGeometry(2.8,1.5,10,1,true),mat(0x3a2e1a,1,{side:T.DoubleSide}),0,.7,0,g).rotation.set(.35,0,.3);
for(let i=0;i<7;i++){const a=i/7*PI*2,p=mesh(new T.CylinderGeometry(.06,.08,rb(1.4,2.6),6),dkw,Math.cos(a)*2.1,.9,Math.sin(a)*2.1,g);p.rotation.set(rb(-.7,.7),0,rb(-.7,.7))}
put(g,TX-8,TZ+5);g.rotation.y=.8;cols.push([TX-8,TZ+5,2.3])}
{const g=new T.Group();mesh(new T.CylinderGeometry(1.6,2.6,15,12),bkM,0,7.5,0,g);for(let i=0;i<5;i++){const a=i*1.25,b=mesh(new T.CylinderGeometry(.35,.6,7,7),bkM,Math.cos(a)*2.6,13,Math.sin(a)*2.6,g);b.rotation.set(Math.sin(a)*.9,0,-Math.cos(a)*.9)}
const lm=mat(0x1b3418,1);for(let i=0;i<9;i++){const a=i*2.3,r=rb(3,8);mesh(new T.SphereGeometry(rb(3.2,4.6),8,6),lm,Math.cos(a)*r,rb(15,19),Math.sin(a)*r,g)}
for(let i=0;i<24;i++){const a=rb(0,PI*2),r=rb(3.5,8),len=rb(4,9);mesh(new T.CylinderGeometry(.04,.025,len,5),dkw,Math.cos(a)*r,15-len/2,Math.sin(a)*r,g)}
put(g,TX+11,TZ-9);cols.push([TX+11,TZ-9,2.8])}
for(const[dx,dz]of[[-4,-5],[5,6],[7,-3]]){const g=new T.Group();const p=mesh(new T.CylinderGeometry(.04,.05,3.4,6),wood,0,1.7,0,g);p.rotation.z=dx>0?.25:-.25;
FLG.push(mesh(new T.PlaneGeometry(.9,.6).translate(.45,0,0),cloth,0,3.0,0,g));put(g,TX+dx,TZ+dz)}
skull(TX+3,TZ+2,.5);skull(TX-3.4,TZ-2.6,2.1);bones(TX+2.5,TZ-3,1);bones(TX-2,TZ+3.2,2);

/* ---- Vatavaran: kohre ke baadal, chamakti aankhein, bhatkati jyoti, makdi ke jaale ---- */
const mtT=clampT(cvs(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(215,225,220,.6)');q.addColorStop(1,'rgba(215,225,220,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}));
const FB=[];for(let i=0;i<64;i++){const z=rb(760,1110),x=PX13(z)+rb(-50,50),s=new T.Sprite(new T.SpriteMaterial({map:mtT,transparent:true,opacity:.17,depthWrite:false}));s.scale.set(rb(18,30),rb(7,11),1);s.position.set(x,H(x,z)+rb(1.2,3.5),z);s.userData={x,i};sc.add(s);FB.push(s)}
const EYN=40,eyeA=new Float32Array(EYN*2*3);
for(let i=0;i<EYN;i++){const z=rb(840,1040),x=PX13(z)+(rs()<.5?-1:1)*rb(8,24),y=H(x,z)+rb(1.2,6),a=rb(0,PI*2);eyeA.set([x,y,z,x+Math.cos(a)*.22,y,z-Math.sin(a)*.22],i*6)}
const eyeG=new T.BufferGeometry();eyeG.setAttribute('position',new T.BufferAttribute(eyeA,3));
const eyeM=new T.PointsMaterial({color:0xff4a2a,size:.3,map:glowW,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false});
const eyes=new T.Points(eyeG,eyeM);eyes.frustumCulled=false;sc.add(eyes);
const WS=[];function wisp(x,z,y){const g=glow(2.2,.75,0x6affd0),groundY=H(x,z);g.position.set(x,groundY+y,z);sc.add(g);WS.push({g,x,z,y,groundY,p:rs()*6})}
DEC.forEach(a=>{for(let i=0;i<5;i++)wisp(a.bx+rb(-3,3),a.bz+rb(-3,3),rb(1,2.4));for(let i=0;i<3;i++){const k=rb(.3,.9);wisp(a.ax+(a.bx-a.ax)*k+rb(-2,2),a.az+(a.bz-a.az)*k+rb(-2,2),rb(1,2))}});
for(let i=0;i<8;i++){const z=rb(840,1040),x=PX13(z)+rb(-40,40);if(pd(x,z)>5)wisp(x,z,rb(1,3))}
{const webT=clampT(cvs(128,128,g=>{g.strokeStyle='rgba(235,240,235,.8)';g.lineWidth=1;g.translate(64,64);for(let i=0;i<12;i++){g.rotate(PI/6);g.beginPath();g.moveTo(0,0);g.lineTo(0,62);g.stroke()}
for(let r=10;r<62;r+=9){g.beginPath();for(let i=0;i<=12;i++){const a=i*PI/6,q=r*(1+.1*Math.sin(i*3));g.lineTo(Math.sin(a)*q,Math.cos(a)*q)}g.stroke()}}));
const webM=new T.MeshBasicMaterial({map:webT,transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false});
for(let i=0;i<26;i++){const z=rb(840,1040),x=PX13(z)+(rs()<.5?-1:1)*rb(5,11),m=mesh(new T.PlaneGeometry(rb(3,5),rb(3,5)),webM,x,H(x,z)+rb(2,4.5),z);m.rotation.y=PI/2+rb(-.4,.4);sc.add(m)}}

/* ---- Patte ke tukde (jhaadi kaatne par) ---- */
const NP=90,PPos=new Float32Array(NP*3),PVel=new Float32Array(NP*3),PLf=new Float32Array(NP);for(let i=0;i<NP;i++)PPos[i*3+1]=-999;
const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(PPos,3));
const pts=new T.Points(pg,new T.PointsMaterial({color:0x6aa84f,size:.26,transparent:true,opacity:.95,depthWrite:false}));pts.frustumCulled=false;sc.add(pts);
let pn=0;
function burst(x,y,z,n){for(let k=0;k<n;k++){const i=pn++%NP;PPos[i*3]=x+rb(-1.2,1.2);PPos[i*3+1]=y+rb(-.4,.8);PPos[i*3+2]=z+rb(-1.2,1.2);PVel[i*3]=rb(-2.5,2.5);PVel[i*3+1]=rb(1,4.5);PVel[i*3+2]=rb(-2.5,2.5);PLf[i]=rb(.6,1.3)}}

/* ---- Kulhadi (first-person) ---- */
const axe=axeMesh();axe.scale.setScalar(1.1);axe.position.set(.42,-.5,-.7);axe.rotation.set(.3,0,-.5);axe.visible=false;cam.add(axe);sc.add(cam);
let sw=0;

/* ---- Maharshi Vishwamitra, Lakshman, Sita ---- */
const VM=human({cl:0xd9892a,sw:0xc2631a,hr:0xc9c9c9}),LK=human({cl:0xe9e0c8,sw:0x2a6a9a,hr:0x1a1008}),SF=human({cl:0xe8c24a,sw:0xc2335a,hr:0x120a06});
{const b=new T.Mesh(new T.ConeGeometry(.1,.55,8),mat(0xeeeeee,1));b.rotation.x=PI;b.position.set(0,.185,.1);VM.up.add(b);mesh(new T.CylinderGeometry(.03,.03,1.7,6),wood,.34,.85,.12,VM.g);
const ha=glow(1.1,.3,0xffd978);ha.position.set(0,.6,-.02);VM.up.add(ha);
mesh(new T.CylinderGeometry(.025,.025,1.5,6),wood,-.34,.8,.05,LK.g);mesh(new T.CylinderGeometry(.06,.06,.5,6),dkw,.12,.45,-.2,LK.up).rotation.z=.3;
const cr=new T.Mesh(new T.ConeGeometry(.08,.16,8),mat(0xf1c232,.4,{metalness:.5}));cr.position.set(0,.78,0);SF.up.add(cr);
const br=new T.Mesh(new T.CylinderGeometry(.035,.02,.55,6),mat(0x120a06,1));br.position.set(0,.3,-.17);SF.up.add(br);
const pl=new T.Mesh(new T.PlaneGeometry(.5,.6),mat(0xe8791a,.9,{side:T.DoubleSide}));pl.position.set(0,.2,-.12);SF.up.add(pl)}
for(const h of[VM,LK,SF]){sc.add(sh(h.g));h.g.visible=false}
const TRL=[],trailLengths=[],FS={s:1.7,l:3.4,t:0,mode:0},FGAP=10*FOOT,FNEAR=2.4,FCYC=60,FHOLD=7;
function tat(d){const n=TRL.length;for(let i=0;i<n-1;i++){const a=TRL[i],b=TRL[i+1],l=trailLengths[i]??(trailLengths[i]=Math.hypot(b.x-a.x,b.z-a.z));if(d<=l||i===n-2){const k=l>0?Math.min(1,d/l):0;return{x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k}}d-=l}return TRL[0]}
function fupd(h,sd,dt,mvd){const p=tat(sd),q=tat(Math.max(0,sd-1)),g=h.g,mv=Math.hypot(p.x-g.position.x,p.z-g.position.z)>.004;
const ang=mv&&mvd?Math.atan2(q.x-p.x,q.z-p.z):Math.atan2(P.x-p.x,P.z-p.z);let e=ang-g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));g.rotation.y+=e*Math.min(1,dt*8);
const sw_=mv?Math.sin(M.t*7)*.5:0;h.ra.rotation.x=sw_;h.la.rotation.x=-sw_;g.position.set(p.x,H(p.x,p.z)+(mv?Math.abs(Math.sin(M.t*7))*.03:0),p.z)}
function fReset(){trailLengths.length=0;TRL.length=0;for(let i=0;i<=160;i++)TRL.push({x:P.x,z:P.z-i*.5});FS.s=1.7;FS.l=3.4;FS.t=0;FS.mode=0;FS.lx=P.x;FS.lz=P.z;
const a=tat(FS.s),b=tat(FS.l);SF.g.position.set(a.x,H(a.x,a.z),a.z);LK.g.position.set(b.x,H(b.x,b.z),b.z);SF.g.rotation.y=LK.g.rotation.y=0;SF.g.visible=LK.g.visible=true}
function fFollow(dt){const d=Math.min(30,Math.hypot(P.x-FS.lx,P.z-FS.lz));FS.lx=P.x;FS.lz=P.z;
trailLengths.length=0;TRL[0].x=P.x;TRL[0].z=P.z;if(Math.hypot(TRL[1].x-P.x,TRL[1].z-P.z)>.25){TRL.unshift({x:P.x,z:P.z});if(TRL.length>900)TRL.pop()}
FS.s+=d;FS.l+=d;
if(FS.mode===0){FS.t+=dt;if(FS.t>=FCYC-FHOLD-3){FS.mode=1;FS.t=0}}
else if(FS.mode===1){if(FS.s<=FNEAR+1.2&&FS.l<=2*FNEAR+1.6){FS.mode=2;FS.t=0}}
else{FS.t+=dt;if(FS.t>=FHOLD){FS.mode=0;FS.t=0}}
const near=FS.mode!==0,gs=near?FNEAR:FGAP,ts=gs,v=(near?9:4.2)+d/Math.max(dt,.001)*1.25,bk=2.2;
if(FS.s>ts)FS.s=Math.max(ts,FS.s-v*dt);else if(FS.s<ts)FS.s=Math.min(ts,FS.s+bk*dt);
const tl=FS.s+gs;if(FS.l>tl)FS.l=Math.max(tl,FS.l-v*dt);else if(FS.l<tl)FS.l=Math.min(tl,FS.l+bk*dt);
SF.g.visible=true;LK.g.visible=true;const fw=(FS.s>ts+.01||d>.001);fupd(SF,FS.s,dt,fw);fupd(LK,FS.l,dt,fw)}

/* ---- Objective beam ---- */
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),addM(0xffd24a,.2));bm.visible=false;sc.add(bm);

/* ---- Mission logic ---- */
const M={on:false,step:0,t:0,walked:0,lx:0,lz:0,u:0,sg:4,cl:0,axe:false,fin:0,fog:0,wt:0,fl:[0,0,0,0],hint:0};
const SL=['','1/5 Maharshi se milo','','3/5 Kulhadi uthao','','5/5 Ujde ashram tak','Poora ✅'],VN='Maharshi Vishwamitra';
const ASEC=['m2p','m3p','m4p','m5p','m6p','m7p','m8p','m8v','m9p','m10p','m10b','m11p','m12p','m12b','m12z','m12d'];
const lock=()=>{if(!isTouch)try{cv.requestPointerLock()}catch(e){}},clamp01=x=>Math.max(0,Math.min(1,x));
function walkTo(h,x,z,spd,dt){const g=h.g,dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz);let mv=false;
if(d>.06){const k=Math.min(d,spd*dt)/d;g.position.x+=dx*k;g.position.z+=dz*k;mv=true;faceTo(h,Math.atan2(dx,dz),dt)}
const px=g.position.x,pz=g.position.z;g.position.y=H(px,pz)+(mv?Math.abs(Math.sin(M.t*7))*.03:0);
const s_=mv?Math.sin(M.t*7)*.5:0;h.ra.rotation.x=s_;h.la.rotation.x=-s_;return mv}
function faceTo(h,a,dt){let e=a-h.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));h.g.rotation.y+=e*Math.min(1,dt*8)}
function resetB(){for(const b of B){b.hp=4;b.shake=b.fall=0;b.g.visible=true;b.g.scale.set(1,1,1);b.g.rotation.set(0,b.a,0);for(const c of b.cs)if(cols.indexOf(c)<0)cols.push(c)}}
function reset(){M.step=1;M.walked=0;M.u=0;M.cl=0;M.axe=false;M.fin=0;M.wt=0;M.fl=[0,0,0,0];M.hint=0;resetB();ip=0;M.sg=4;
P.x=PX13(Z0);P.z=Z0;P.vx=P.vz=0;yaw=PI;pitch=0;
const a=at(4);VM.g.position.set(a.x,H(a.x,a.z),a.z);VM.g.rotation.y=PI;VM.g.visible=true;fReset()}
function start(){M5.stop();M6.stop();M7.stop();M8.stop();M9.stop();M10.stop();M11.stop();M12.stop();M.on=true;reset();
for(const i of ASEC)$(i).style.display='none';$('m13p').style.display='';$('m13b').style.display='none';
missionTimeout(()=>say('📜 Mission 13 · Entering the Dark Forest','<b>Maharshi Vishwamitra</b> ke saath ab <b>Tataka Vana</b> chalo — wo baaki sabhi jagahon se poore <b>450 kadam</b> se zyada door, south mein hai. Wahan ghana <b>kohra</b> aur ugi hui <b>jhaadi-baadh</b> raasta roke hain: <b>kulhadi</b> se raasta saaf karo aur <b>kesari nishan</b> dekhkar sahi raasta dhoondo. Pehle Maharshi se milo.',15000),400)}
function stop(){M.on=false;M.step=0;for(const i of['m13p','m13b','m13d'])$(i).style.display='none';bm.visible=false;VM.g.visible=LK.g.visible=SF.g.visible=false;axe.visible=false;if(M11.vm)M11.vm.g.visible=true}
function finish(){M.step=6;M.fin=0;blip(784,1568);missionTimeout(()=>blip(1046,1568),400);missionTimeout(()=>blip(1318,1976),800);
say(VN,'Yahi hai Tataka Vana ka <b>ujda ashram</b> — kabhi yahan rishiyon ke yajna hote the. Tumne kohre aur kaanton ke beech raasta nikaal liya, Ram. Aage ka sangharsh abhi baaki hai — chalo, tayyar raho.',13000);
markMissionComplete(13);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m13x').textContent=M.cl;$('m13win').style.display='flex'},5200)}
function clearB(b){b.fall=1;for(const c of b.cs){const i=cols.indexOf(c);if(i>=0)cols.splice(i,1)}M.cl=B.filter(x=>x.hp<=0).length;blip(330,660);
if(M.on&&M.step===4){if(M.cl>=4){M.step=5;say(VN,'Shabash, Ram! Chaaron <b>kaante-baadh</b> kat gaye. Ab seedhe <b>ujde ashram</b> tak chalo — kesari nishan hi sahi raasta hai.',11000)}
else say(VN,'Ek aur baadh kat gayi ('+M.cl+'/4). Aage badho — kohra aur ghana hota jayega. <b>Kesari nishan</b> ka peecha karo, <b>neeli jyoti</b> dhokha hai.',9000)}}
function swing(){if(sw>0)return;const b=nearB();if(M.on?!(M.step===4&&M.axe):!b)return;sw=.001;blip(130,70);
if(!b){toast('🌿 Kulhadi ke liye jhaadi-baadh ke saamne khade ho');return}
const fx=-Math.sin(yaw),fz=-Math.cos(yaw);if(fx*Math.sin(b.a)+fz*Math.cos(b.a)<.35){toast('↻ Jhaadi-baadh ki taraf dekho');return}
b.hp--;b.shake=1;blip(170,90);burst(P.x+fx*2.4,H(P.x,P.z)+1.6,P.z+fz*2.4,16);
toast('🪓 Waar! '+(b.hp>0?b.hp+' vaar aur':'Raasta khul gaya!'));if(b.hp<=0)clearB(b)}
function tick(dt){if(!M.on)return;const s=M.step,sp=prog();
if(s===1){if(Math.hypot(P.x-VM.g.position.x,P.z-VM.g.position.z)<4.5){M.step=2;M.lx=P.x;M.lz=P.z;M.walked=0;blip(500,800);
say(VN,'Jai Shri Ram, Ram! Tataka Vana yahan se south mein <b>450 kadam se bhi zyada</b> door hai. Raste mein har 50 kadam par patthar milega; jaise-jaise pass jaoge, <b>kohra</b> gehra hota jayega. Mere peeche aao — Sita aur Lakshman bhi saath hain.',14000)}}
else if(s===2){const d=Math.hypot(P.x-M.lx,P.z-M.lz);if(d<30)M.walked+=d;M.lx=P.x;M.lz=P.z;M.u=clamp01(sp/sGate);
if(M.u>.35&&!M.fl[0]){M.fl[0]=1;toast('🌫 Door kohra gehra dikh raha hai…')}if(M.u>.7&&!M.fl[1]){M.fl[1]=1;toast('🌲 Jungle kaala aur ghana hota ja raha hai')}
if(Math.hypot(P.x-GX,P.z-GZ)<4.5){M.step=3;blip(523,1046);say(VN,'Yahi hai <b>Tataka Vana</b> ka dwar. Ghana kohra aur kaante-baadh andar raasta roke hain. Dwar ke andar <b>Kulhadi stand</b> se kulhadi uthao.',12000)}}
else if(s===3){if(Math.hypot(P.x-AXP[0],P.z-AXP[1])<3.4){M.axe=true;M.step=4;blip(660,990);toast('🪓 Kulhadi mil gayi!');
say(VN,'Uttam! Raaste mein <b>4 kaante-baadh</b> hain. Har baadh ke saamne khade ho, uski taraf dekho aur <b>F / Space / click / 🪓</b> dabao (4 vaar). <b>Kesari nishan</b> wala raasta hi sahi hai — <b>neeli jyoti</b> bhool-bhulaiya mein le jaati hai.',15000)}}
else if(s===4){const b=cur();if(b&&P.z>b.z+.9&&Math.abs(P.x-b.x)<80){P.z=b.z-1.4;P.vx=P.vz=0;toast('🌿 Jhaadi-baadh ne raasta roka hai — kulhadi se kaato')}
else if(b&&M.hint<=0){const l=loc(b);if(Math.abs(l.lx)<9&&l.lz<0&&l.lz>-9){M.hint=9;toast(isTouch?'🪓 button dabao':'🪓 F / Space / click dabao')}}}
else if(s===5){if(Math.hypot(P.x-TX,P.z-TZ)<4.2)finish()}
else if(s===6)M.fin+=dt;
M.hint-=dt;M.wt-=dt;
if((s===4||s===5)&&M.wt<=0){for(const a of DEC)if(Math.hypot(P.x-a.bx,P.z-a.bz)<6){M.wt=8;toast('💀 Bhool-bhulaiya! Neeli jyoti dhokha hai — kesari nishan par lautao');blip(220,110)}
if(M.wt<=0&&offd>18){M.wt=8;toast('🌫 Raasta bhatak gaye — kesari nishan dhundo')}}
ui(dt)}
function ui(dt){const s=M.step,a=$('oa'),cl=M.cl;
$('m13b').style.display=s>=2?'':'none';setNavText('m13a',cl+'/4');$('m13f').style.width=Math.round(M.fog*100)+'%';setNavText('m13k',String(Math.floor(M.walked/FOOT)));
const sp=PT[Math.min(ip,PT.length-1)].s;
setNavText('m13s',s===2?'2/5 Tataka Vana '+Math.max(0,Math.ceil((sGate-sp)/FOOT))+' kadam':s===4?'4/5 Raasta saaf '+cl+'/4':SL[s]);
if(s>=6){a.style.display='none';setNavText('og','✅ Mission 13 poora');setNavText('od','');bm.visible=false;return}
let tg,lb;if(s===1){tg=[VM.g.position.x,VM.g.position.z];lb='Maharshi'}else if(s===2){tg=[GX,GZ];lb='Tataka Vana dwar'}else if(s===3){tg=AXP;lb='Kulhadi stand'}
else if(s===4){const b=cur();tg=b?[b.x,b.z]:[TX,TZ];lb='Jhaadi-baadh'}else{tg=[TX,TZ];lb='Ujda ashram'}
const dx=tg[0]-P.x,dz=tg[1]-P.z,d=Math.hypot(dx,dz);setNavText('og',lb+':');
setNavText('od',s===2?Math.ceil(d/FOOT)+' kadam':(s===4||s===5)?'~'+Math.max(5,Math.round(d/5)*5)+' m':Math.round(d)+' m');
a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;bm.visible=true;bm.position.set(tg[0],objectiveGround(tg[0],tg[1])+20,tg[1])}
function sf(){return 1}
const HEMI=sc.children.find(o=>o.isHemisphereLight),DARKC=new T.Color(0x56635e);
function anim(t,dt){M.t=t;const on=M.on,near=P.z>690;
/* kohra: z ke hisaab se (free-roam mein bhi) */
{const fz=(.4*sm(520,815,P.z)+.6*sm(815,905,P.z))*(1-sm(1090,1200,P.z));M.fog+=(fz-M.fog)*Math.min(1,dt*1.5);
if(M.fog>.002){const f=M.fog;sc.fog.density=(.017+f*(.05+.004*M.cl))*(M7.fx()>0?.6:1);sc.background.lerp(DARKC,f*.85);sc.fog.color.copy(sc.background);
if(HEMI)HEMI.intensity*=1-.4*f;sun.intensity*=1-.55*f}}
const nb=nearB(),ax=(on?(M.axe&&M.step>=4&&M.step<=5):!!nb);axe.visible=ax;
$('m13d').style.display=(isTouch&&(on?M.step===4:!!nb))?'block':'none';
if(sw>0){sw+=dt*3.2;const k=Math.sin(Math.min(1,sw)*PI);axe.rotation.set(.3-k*1.6,k*.5,-.5+k*1);if(sw>=1){sw=0;axe.rotation.set(.3,0,-.5)}}
if(near||on){
FB.forEach((s,i)=>{s.position.x=s.userData.x+Math.sin(t*.07+i)*8});
WS.forEach(w=>{const y=w.y+.4*Math.sin(t*1.3+w.p);w.g.position.set(w.x+Math.sin(t*.5+w.p)*.8,w.groundY+y,w.z+Math.cos(t*.4+w.p)*.8);w.g.material.opacity=.55+.25*Math.sin(t*2+w.p)});
eyeM.opacity=Math.sin(t*1.7)>-.85?.9:.05;
FLG.forEach((f,i)=>f.rotation.y=Math.sin(t*3+i)*.3);MK.forEach((f,i)=>f.rotation.y=Math.sin(t*3.4+i)*.35);
emL.visible=Math.hypot(P.x-TX,P.z-TZ)<90;emL.intensity=.8+.25*Math.sin(t*9);EM.material.opacity=.4+.15*Math.sin(t*7);
for(const b of B){if(b.shake>0){b.g.rotation.z=Math.sin(t*40)*.03*b.shake;b.shake=Math.max(0,b.shake-dt*3)}
if(b.fall>0){b.fall=Math.max(0,b.fall-dt*1.2);b.g.scale.set(1,Math.max(.03,b.fall),1);b.g.rotation.z=(1-b.fall)*.35;if(b.fall<=0)b.g.visible=false}}
let debrisChanged=false;for(let i=0;i<NP;i++){if(PLf[i]>0){debrisChanged=true;PLf[i]-=dt;PVel[i*3+1]-=9*dt;PPos[i*3]+=PVel[i*3]*dt;PPos[i*3+1]+=PVel[i*3+1]*dt;PPos[i*3+2]+=PVel[i*3+2]*dt;if(PLf[i]<=0)PPos[i*3+1]=-999}}if(debrisChanged)pg.attributes.position.needsUpdate=true}
bm.material.opacity=.16+.08*Math.sin(t*3);
if(!on)return;const s=M.step;
if(s===1){faceTo(VM,Math.atan2(P.x-VM.g.position.x,P.z-VM.g.position.z),dt);fFollow(dt)}
else if(s===2||s===4||s===5){const sp=PT[Math.min(ip,PT.length-1)].s;let tg=Math.min(L-6,sp+8);if(s===2)tg=Math.min(sGate-2,tg);if(s===4){const b=cur();if(b)tg=Math.min(tg,sAtZ(b.z)-3.2)}
M.sg+=(tg-M.sg)*Math.min(1,dt*2.5);const v=at(M.sg);walkTo(VM,v.x,v.z,40,dt);fFollow(dt)}
else if(s===3){const v=at(sGate+4);walkTo(VM,v.x,v.z,3.4,dt);fFollow(dt)}
else{walkTo(VM,TX-3.2,TZ-1.2,3.2,dt);fFollow(dt)}}
$('m13d').addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();swing()},{passive:false});$('m13d').addEventListener('mousedown',()=>swing());
addEventListener('keydown',e=>{if((e.code==='KeyF'||e.code==='Space')&&e.target.tagName!=='INPUT'&&!e.repeat)swing()});
cv.addEventListener('mousedown',e=>{if(e.button===0&&document.pointerLockElement===cv)swing()});
return{tick,anim,start,stop,sf,rd:()=>false,dbg:()=>({M,sGate,L,AXP,B,VM,GX,GZ,TX,TZ,DEC,swing})}})();

