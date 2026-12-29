/* ======== Mission 14: Tracking Tataka (Dandaka Seema - far south; Seema/pad-chinh/gufa baaki sabhi purane assets se 450+ kadam door) ======== */
const M14=(()=>{try{
const {mat,sh,human}=M4,{say,toast,blip}=MM,PI=Math.PI,Z0=1068,ZE=LZ14,GZ=GZ14,FT=FOOT;
const rs=(()=>{let s=1414141;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const G=new T.Group();sc.add(G);G.visible=false;
const wood=mat(0x6a4e2e,.95),dkw=mat(0x2a1f16,1),stone=mat(0x77705f,.95),stoneD=mat(0x4a463e,1),bone=mat(0xd9d2bc,.9),blk=mat(0x050403,1),rag=mat(0x7a1a12,.95,{side:T.DoubleSide}),cloth=mat(0xe8791a,.9,{side:T.DoubleSide}),ashM=mat(0xe0dacb,1),redB=mat(0xb02a1a,.9);
const mesh=(geo,m,x,y,z,p)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)p.add(o);return o};
const put=(g,x,z,y=0)=>{g.position.set(x,H(x,z)+y,z);G.add(sh(g));return g};
const clampT=t=>{t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
const glowW=clampT(cvs(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}));
const glow=(s,o,c)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:glowW,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:o,fog:false}));sp.scale.set(s,s,1);return sp};
const addM=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});
const _o=new T.Object3D();
function gm(list){const gs=list.map(([g,x,y,z,rx,ry,rz,sx,sy,sz])=>{_o.position.set(x,y,z);_o.rotation.set(rx||0,ry||0,rz||0);_o.scale.set(sx||1,sy||1,sz||1);_o.updateMatrix();g.applyMatrix4(_o.matrix);return g});return merge(gs)}
const inst2=(...a)=>{const im=inst(...a);sc.remove(im);G.add(im);return im};
const sg=(x,z,t)=>{const g=sign(x,z,t);sc.remove(g);G.add(g);return g};
const bkM=new T.MeshStandardMaterial({map:bark,roughness:1});
const UP=new T.Vector3(0,1,0),NRM=new T.Vector3();
function place(d,x,z,a,lift){const e=1.2,hx=(H(x+e,z)-H(x-e,z))/(2*e),hz=(H(x,z+e)-H(x,z-e))/(2*e);NRM.set(-hx,1,-hz).normalize();d.quaternion.setFromUnitVectors(UP,NRM);d.rotateY(a);d.position.set(x,H(x,z)+(lift||.05),z)}

/* ---- Marg: polyline (arc-length) ---- */
const PT=[{x:PX14(Z0),z:Z0,s:0}];
{let px=PT[0].x,pz=Z0,s=0,acc=0;for(let z=Z0+.25;z<=ZE;z+=.25){const x=PX14(z);acc+=Math.hypot(x-px,z-pz);px=x;pz=z;if(acc>=2){s+=acc;acc=0;PT.push({x,z,s})}}
const x=PX14(ZE);s+=acc;PT.push({x,z:ZE,s})}
const L=PT[PT.length-1].s;
function at(s){s=Math.max(0,Math.min(L,s));let lo=0,hi=PT.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(PT[m].s<=s)lo=m;else hi=m}const a=PT[lo],b=PT[hi],k=b.s>a.s?(s-a.s)/(b.s-a.s):0;return{x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k}}
function dirAt(s){const a=at(s-1.5),b=at(s+1.5);return Math.atan2(b.x-a.x,b.z-a.z)}
function sAtZ(z){for(let i=0;i<PT.length;i++)if(PT[i].z>=z)return PT[i].s;return L}
let ip=0,offd=0;
function prog(){let best=ip,bd=1e9;const a=Math.max(0,ip-40),b=Math.min(PT.length-1,ip+60);for(let i=a;i<=b;i++){const d=(PT[i].x-P.x)**2+(PT[i].z-P.z)**2;if(d<bd){bd=d;best=i}}ip=best;offd=Math.sqrt(bd);return PT[best].s}
const sGate=sAtZ(GZ),GXg=PX14(GZ),GA=dirAt(sGate),TL=L-sGate;
const DEC=[[2040,1],[2175,-1]].map(([z,d])=>{const ax=PX14(z);return{ax,az:z,bx:ax+d*34,bz:z+28}});
const segD=(x,z,a)=>{const vx=a.bx-a.ax,vz=a.bz-a.az,t=Math.max(0,Math.min(1,((x-a.ax)*vx+(z-a.az)*vz)/(vx*vx+vz*vz)));return Math.hypot(x-(a.ax+vx*t),z-(a.az+vz*t))};
const pd=(x,z)=>{let d=Math.abs(x-PX14(z))*.82;for(const a of DEC)d=Math.min(d,segD(x,z,a));return d};
/* Gufa (lair) - marg ke aakhir se aage */
const aL=dirAt(L),eL=at(L),LA=aL+PI,LX0=eL.x+Math.sin(aL)*16,LZ0=eL.z+Math.cos(aL)*16,ca=Math.cos(LA),sa=Math.sin(LA),W=(lx,lz)=>[LX0+lx*ca+lz*sa,LZ0-lx*sa+lz*ca],LF=W(0,11);

/* ---- Terrain: jungle se sookhi zameen, Seema ke baad jhulsi hui laal-bhuri mitti ---- */
{const X0=20,X1=335,ZA=1100,ZB=2385,gt2=gt.clone();gt2.needsUpdate=true;gt2.repeat.set((X1-X0)/3.1,(ZB-ZA)/3.2);
const g2=new T.PlaneGeometry(X1-X0,ZB-ZA,126,514);g2.rotateX(-PI/2);g2.translate((X0+X1)/2,0,(ZA+ZB)/2);
const Pp=g2.attributes.position,cl=new Float32Array(Pp.count*3);
// All vertices in a grid row share the same immutable path and color terms.
// Use exact z equality, not rounded coordinates; height and per-vertex arithmetic stay authored.
let rowZ,dr,sx,rowN,rowD,rowPath;
for(let i=0;i<Pp.count;i++){const x=Pp.getX(i),z=Pp.getZ(i);Pp.setY(i,H(x,z));
if(!Object.is(rowZ,z)){rowZ=z;dr=sm(1100,1880,z);sx=sm(1895,1950,z);rowN=Math.sin(z*.37);rowD=Math.sin(z*1.1);rowPath=PX14(z)}
const n=.5+.5*Math.sin(x*.4)*rowN,dd=Math.abs(x-rowPath)*.82+Math.sin(x*1.3)*rowD*.5,k=sm(1.6,3.4,dd),lr=1-sm(14,34,Math.hypot(x-LX0,z-LZ0));
let r=(.07+.07*n)*(1-dr)+(.5+.06*n)*dr,g=(.11+.04*n)*(1-dr)+(.42+.06*n)*dr,b=.06*(1-dr)+.22*dr;
r+=(.38+.05*n-r)*sx*.8;g+=(.24+.04*n-g)*sx*.8;b+=(.15-b)*sx*.8;
const tw=(1-k)*(1-.75*sx);r+=(.22+.2*dr-r)*tw;g+=(.17+.14*dr-g)*tw;b+=(.12+.09*dr-b)*tw;
r+=(.11-r)*lr*.85;g+=(.09-g)*lr*.85;b+=(.07-b)*lr*.85;
cl[i*3]=r;cl[i*3+1]=g;cl[i*3+2]=b}
g2.setAttribute('color',new T.BufferAttribute(cl,3));g2.computeVertexNormals();
addTerrainTiles(T,G,g2,new T.MeshStandardMaterial({map:gt2,vertexColors:true,roughness:.95,polygonOffset:true,polygonOffsetFactor:4,polygonOffsetUnits:4}),'dandaka')}

/* ---- Sookha Dandaka jungle: patle ped, mare hue ped, kaante-jhaadi, patthar, sookhi ghaas, deemak ke tile ---- */
function gen(n,zl,zh,sp,acc,hl,hh){const out=[];for(let k=0;out.length<n&&k<n*40;k++){const z=rb(zl,zh),x=Math.max(26,Math.min(332,PX14(z)+rb(-sp,sp)));if(rs()>acc)continue;
if(pd(x,z)<4.8||Math.hypot(x-GXg,z-GZ)<16||Math.hypot(x-LX0,z-LZ0)<36)continue;out.push({x,z,h:rb(hl,hh),l:rb(.2,.3)})}return out}
const cn7=new T.ConeGeometry(1,1,7);cn7.translate(0,.5,0);
const dryM=new T.MeshStandardMaterial({color:0xffffff,roughness:1});wind(dryM,.025);
const LT=gen(330,1125,1500,72,.85,13,26).concat(gen(190,1500,1900,72,.6,11,22));
for(const t of LT){cols.push([t.x,t.z,.3+t.h*.016+.15]);t.groundY=H(t.x,t.z)}
inst2(trunkG,bkM,LT,(t,d,c)=>{const r=.3+t.h*.016;d.position.set(t.x,t.groundY-.3,t.z);d.scale.set(r,t.h,r);c.setRGB(.8,.72,.62)},true);
for(let i=0;i<3;i++)inst2(cn7,dryM,LT,(t,d,c)=>{const q=sm(1125,1900,t.z);d.position.set(t.x,t.groundY+t.h*(.2+.2*i),t.z);d.scale.set(t.h*(.15-.03*i)*(1-.35*q),t.h*(.36-.04*i),t.h*(.15-.03*i)*(1-.35*q));d.rotation.y=t.x;c.setHSL(.2-.1*q,.38,t.l*(1.15-.35*q)+i*.015)},false);
const DD=gen(170,1700,2330,80,.8,8,16);for(const t of DD){t.r=rb(.3,.5);t.groundY=H(t.x,t.z);cols.push([t.x,t.z,t.r+.15])}
const brG=new T.CylinderGeometry(.05,.1,1,5);brG.translate(0,.5,0);
inst2(trunkG,bkM,DD,(t,d,c)=>{d.position.set(t.x,t.groundY-.3,t.z);d.scale.set(t.r,t.h,t.r);c.setRGB(.55,.5,.45)},true);
const BR=[];for(const t of DD)for(let k=0;k<3;k++)BR.push({x:t.x,z:t.z,groundY:t.groundY,y:t.h*(.5+.15*k),a:rb(0,PI*2),len:rb(1.8,4.2),tl:rb(.8,1.2)});
inst2(brG,bkM,BR,(b,d,c)=>{d.position.set(b.x,b.groundY+b.y,b.z);d.rotation.set(0,b.a,0);d.rotateZ(b.tl);d.scale.set(1,b.len,1);c.setRGB(.55,.5,.45)},false);
{const SB=[];for(let n=0;SB.length<200&&n<2000;n++){const z=rb(1300,2330),x=PX14(z)+rb(-70,70);if(pd(x,z)<3.5||Math.hypot(x-LX0,z-LZ0)<30||Math.hypot(x-GXg,z-GZ)<14)continue;SB.push({x,z,s:rb(.6,1.5)})}
inst2(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:0xffffff,roughness:1}),SB,(b,d,c)=>{d.position.set(b.x,H(b.x,b.z)+.2,b.z);d.scale.set(b.s,b.s*.55,b.s);c.setHSL(.12,.3,rb(.16,.26))},true);
const DG=[];for(let n=0;DG.length<700&&n<6000;n++){const z=rb(1130,2330),x=PX14(z)+rb(-45,45);if(pd(x,z)<2||Math.hypot(x-LX0,z-LZ0)<26)continue;DG.push({x,z,s:rb(.7,1.5)})}
inst2(merge(fg),fernM,DG,(f,d,c)=>{d.position.set(f.x,H(f.x,f.z)-.02,f.z);d.scale.setScalar(f.s);d.rotation.y=rb(0,6.28);c.setHSL(rb(.1,.16),.45,rb(.5,.8))});
const RK=[];for(let i=0;i<150;i++){const z=rb(1130,2340),x=PX14(z)+rb(-60,60);if(pd(x,z)<2.6||Math.hypot(x-LX0,z-LZ0)<24)continue;const s=rb(.4,1.7);RK.push({x,z,s});if(s>.7)cols.push([x,z,s*.9])}
inst2(rg,new T.MeshStandardMaterial({color:0xffffff,roughness:.95}),RK,(r,d,c)=>{d.position.set(r.x,H(r.x,r.z)-r.s*.2,r.z);d.scale.set(r.s,r.s,r.s*rb(.8,1.2));d.rotation.y=rb(0,6);c.setHSL(.07,.18,rb(.3,.48))},true);
const TM=[];for(let i=0;i<14;i++){const z=rb(1300,2300),x=PX14(z)+rb(-50,50);if(pd(x,z)<4||Math.hypot(x-LX0,z-LZ0)<28)continue;TM.push({x,z,s:rb(.8,1.5)});cols.push([x,z,1.3*TM[TM.length-1].s])}
inst2(cn7,new T.MeshStandardMaterial({color:0x8a5a3a,roughness:1}),TM,(m,d,c)=>{d.position.set(m.x,H(m.x,m.z)-.1,m.z);d.scale.set(2.6*m.s,4*m.s,2.6*m.s);c.setHSL(.06,.35,rb(.3,.42))},true)}

/* ---- Marg ke sign + kadam ke patthar (har 50 kadam par) ---- */
{const g=sg(PX14(Z0+4)+3.4,Z0+4,'DANDAKA SEEMA');g.rotation.y=PI}
for(let k=1;k*50*FT<L-30;k++){const s=k*50*FT,p=at(s),a=dirAt(s),x=p.x+Math.cos(a)*2.7,z=p.z-Math.sin(a)*2.7,g=new T.Group();
mesh(new T.BoxGeometry(.8,1.05,.5),stone,0,.52,0,g);mesh(new T.ConeGeometry(.5,.35,4).rotateY(PI/4),stone,0,1.2,0,g);
const t=clampT(cvs(128,64,c=>{c.fillStyle='#cfcab8';c.fillRect(0,0,128,64);c.fillStyle='#2e2418';c.textAlign='center';c.textBaseline='middle';c.font='bold 28px sans-serif';c.fillText(String(k*50),64,22);c.font='bold 17px sans-serif';c.fillText('KADAM',64,48)}));
mesh(new T.PlaneGeometry(.66,.5),new T.MeshStandardMaterial({map:t,roughness:.9}),0,.6,.26,g);put(g,x,z);g.rotation.y=a+PI;cols.push([x,z,.6])}

/* ---- Haddi / khopdi ---- */
function skull(x,z,r,k=1,y=0){const g=new T.Group();mesh(new T.SphereGeometry(.16,8,6),bone,0,.16,0,g).scale.set(1,.9,1.1);mesh(new T.BoxGeometry(.16,.07,.12),bone,0,.05,.12,g);
for(const s of[-1,1])mesh(new T.SphereGeometry(.04,5,4),blk,s*.06,.19,.13,g);g.rotation.y=r;g.scale.setScalar(k);put(g,x,z,y);return g}
function bones(x,z,r,k=1){const g=new T.Group();for(let i=0;i<3;i++){const b=mesh(new T.CylinderGeometry(.025,.03,rb(.4,.7),5),bone,rb(-.2,.2),.04,rb(-.2,.2),g);b.rotation.set(PI/2,0,rb(0,PI))}g.rotation.y=r;g.scale.setScalar(k);put(g,x,z);return g}
for(let i=0;i<14;i++){const z=rb(GZ+10,ZE-30),x=PX14(z)+(rs()<.5?-1:1)*rb(6,16);if(pd(x,z)<4)continue;if(i%2)skull(x,z,rb(0,6.28));else bones(x,z,rb(0,6.28))}

/* ---- Dandaka Seema Dwar (patthar ke do stambh, seema-patthar, bhasm ki rekha) ---- */
const FLG=[];
{const g=new T.Group();
for(const s of[-1,1]){mesh(new T.BoxGeometry(1.7,7.4,1.7),stone,s*4.4,3.7,0,g);mesh(new T.BoxGeometry(2.2,.55,2.2),stoneD,s*4.4,.28,0,g);mesh(new T.BoxGeometry(2.1,.5,2.1),stoneD,s*4.4,7.55,0,g);mesh(new T.ConeGeometry(1.3,1.1,4).rotateY(PI/4),stone,s*4.4,8.3,0,g);
for(let i=0;i<4;i++)mesh(new T.BoxGeometry(1.8,.16,1.8),redB,s*4.4,1.8+i*1.4,0,g);
mesh(new T.CylinderGeometry(.03,.03,2.2,5),dkw,s*4.4,6.2,.95,g);mesh(new T.SphereGeometry(.28,8,6),bone,s*4.4,5.05,.95,g).scale.set(1,.9,1.1);
FLG.push(mesh(new T.PlaneGeometry(.9,1.5).translate(.45,-.75,0),rag,s*4.4+.9,8.6,0,g))}
const bt=clampT(cvs(512,128,c=>{c.fillStyle='#2a2016';c.fillRect(0,0,512,128);c.strokeStyle='#c9892a';c.lineWidth=5;c.strokeRect(5,5,502,118);c.fillStyle='#ecdcb6';c.font='bold 46px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('DANDAKARANYA SEEMA',256,50);c.fillStyle='#e0603a';c.font='bold 25px sans-serif';c.fillText('AAGE RAKSHAS-BHUMI - SAAVDHAN',256,98)}));
const bd=mesh(new T.BoxGeometry(6.6,1.25,.12),new T.MeshStandardMaterial({map:bt,roughness:.9}),0,6.1,0,g);bd.rotation.y=PI;
for(const sd of[-1,1]){mesh(new T.CylinderGeometry(.04,.04,1.6,5),dkw,sd*3.1,6.95,0,g);mesh(new T.CylinderGeometry(.04,.04,1.6,5),dkw,sd*1.1,6.95,0,g)}
for(let i=0;i<7;i++)mesh(new T.CylinderGeometry(.015,.015,rb(.9,1.5),4),dkw,-3.2+i*1.06,5.2,.05,g);
put(g,GXg,GZ);g.rotation.y=GA;
for(const s of[-1,1])cols.push([GXg+s*4.4*Math.cos(GA),GZ-s*4.4*Math.sin(GA),1.3])}
for(const sd of[-1,1])for(let i=0;i<5;i++){const lx=sd*(8+i*4.5),x=GXg+lx*Math.cos(GA),z=GZ-lx*Math.sin(GA),g=new T.Group();mesh(new T.BoxGeometry(.7,1.1+.1*i,.5),stone,0,.55,0,g);mesh(new T.BoxGeometry(.72,.12,.52),ashM,0,.9,0,g);put(g,x,z);g.rotation.y=GA+rb(-.1,.1);cols.push([x,z,.55])}
{const ar=mesh(new T.PlaneGeometry(46,.9),new T.MeshStandardMaterial({color:0xe6e0d0,roughness:1,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),0,0,0);ar.rotation.order='YXZ';ar.rotation.set(-PI/2,GA,0);ar.position.set(GXg+Math.sin(GA)*-1.6,H(GXg,GZ)+.08,GZ+Math.cos(GA)*-1.6);G.add(ar)}

/* ---- Vishal pad-chinh (Tataka ke) + chhote hiran ke pad-chinh (dhokha) ---- */
function drawPrint(g,fillS,strokeS,lw,blur,blurC){g.beginPath();g.ellipse(64,92,34,64,0,0,PI*2);
const toes=[[104,196,15,20],[82,206,14,19],[60,210,13,18],[39,205,12,17],[21,194,10,15]];
for(const[x,y,rx,ry]of toes){g.moveTo(x+rx,y);g.ellipse(x,y,rx,ry,0,0,PI*2)}
for(const[x,y,rx,ry]of toes){g.moveTo(x-5,y+ry-2);g.lineTo(x,y+ry+15);g.lineTo(x+5,y+ry-2)}
g.shadowColor=blurC;g.shadowBlur=blur;g.fillStyle=fillS;g.fill();g.shadowBlur=0;g.lineWidth=lw;g.strokeStyle=strokeS;g.stroke()}
const fpT1=clampT(cvs(128,256,g=>drawPrint(g,'rgba(26,15,9,.9)','rgba(160,126,86,.6)',6,9,'rgba(0,0,0,.7)')));
const fpT2=clampT(cvs(128,256,g=>drawPrint(g,'rgba(255,170,40,.25)','rgba(255,214,96,1)',6,14,'#ffb030')));
const hfT=clampT(cvs(64,96,g=>{g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=4;g.fillStyle='rgba(30,20,12,.85)';for(const x of[22,42]){g.beginPath();g.ellipse(x,44,9,26,x<30?.12:-.12,0,PI*2);g.fill()}}));
const fpG=new T.PlaneGeometry(1.9,3.7);fpG.rotateX(-PI/2);
const fpM=new T.MeshStandardMaterial({map:fpT1,transparent:true,roughness:1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
const fpGM=new T.MeshBasicMaterial({map:fpT2,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
const FP=[];{let fl=1;for(let s=sGate-17;s<L-10;s+=5.6){const p=at(s),a=dirAt(s),o=.95*fl;fl=-fl;FP.push({x:p.x+Math.cos(a)*o,z:p.z-Math.sin(a)*o,a:a+rb(-.12,.12)})}}
inst2(fpG,fpM,FP,(f,d)=>place(d,f.x,f.z,f.a,.05));
inst2(fpG,fpGM,FP,(f,d)=>{place(d,f.x,f.z,f.a,.09);d.scale.set(1.1,1,1.1)});
const hfG=new T.PlaneGeometry(.5,.75);hfG.rotateX(-PI/2);
const hfM=new T.MeshStandardMaterial({map:hfT,transparent:true,roughness:1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
const DP=[];for(const a of DEC){const l2=Math.hypot(a.bx-a.ax,a.bz-a.az),an=Math.atan2(a.bx-a.ax,a.bz-a.az);let f=1;for(let t=3;t<l2-1;t+=1.5,f=-f)DP.push({x:a.ax+(a.bx-a.ax)*t/l2+Math.cos(an)*.35*f,z:a.az+(a.bz-a.az)*t/l2-Math.sin(an)*.35*f,a:an+rb(-.1,.1)})}
inst2(hfG,hfM,DP,(f,d)=>place(d,f.x,f.z,f.a,.04));
/* sukha talab (decoy ke aakhir mein) */
const crT=clampT(cvs(128,128,g=>{g.fillStyle='#4a3a28';g.fillRect(0,0,128,128);g.strokeStyle='#1e150c';g.lineWidth=2;for(let i=0;i<26;i++){g.beginPath();let x=rb(0,128),y=rb(0,128);g.moveTo(x,y);for(let k=0;k<4;k++){x+=rb(-26,26);y+=rb(-26,26);g.lineTo(x,y)}g.stroke()}}));
for(const a of DEC){const g=new T.Group();const dk=mesh(new T.CircleGeometry(4.6,24),new T.MeshStandardMaterial({map:crT,roughness:1,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),0,.07,0,g);dk.rotation.x=-PI/2;put(g,a.bx,a.bz);skull(a.bx+1.5,a.bz-1,.7,2.2);bones(a.bx-1.8,a.bz+.8,1.9,1.5)}

/* ---- Toote hue ped: stump + gira hua upri hissa, ukhde hue ped ---- */
const stumpG=gm([[new T.CylinderGeometry(.62,.92,4.8,9),0,2.4,0],...Array.from({length:9},(_,i)=>{const a=i/9*PI*2,h=rb(1.1,2.5);return[new T.ConeGeometry(rb(.1,.2),h,4),Math.cos(a)*.38,4.8+h*.42,Math.sin(a)*.38,Math.sin(a)*.32,a,-Math.cos(a)*.32]})]);
const logParts=[[new T.CylinderGeometry(.34,.55,11,9),0,.55,5.5,PI/2,0,0],...Array.from({length:6},(_,i)=>{const a=i/6*PI*2;return[new T.ConeGeometry(.1,1.3,4),Math.cos(a)*.3,.55+Math.sin(a)*.3,-.4,-PI/2,0,Math.cos(a)*.25]})],lvParts=[];
for(const sd of[-1,1])for(const zz of[4,6.2,8.4]){logParts.push([new T.CylinderGeometry(.04,.09,2.6,5),sd*.9,1.2,zz,0,0,-sd*.9]);lvParts.push([new T.SphereGeometry(rb(.7,1.1),6,5),sd*1.9,2.0,zz,0,0,0,1.3,.7,1.2])}
const logG=gm(logParts),lvG=gm(lvParts);
const rootG=gm([[new T.CylinderGeometry(2,2.3,.6,10),0,1.9,-.3,PI/2,0,0],[new T.CylinderGeometry(.4,.7,12,9),0,1.0,6,PI/2,0,0],...Array.from({length:9},(_,i)=>{const a=i/9*PI*2;return[new T.ConeGeometry(.16,2.6,5),Math.cos(a)*1.4,1.9+Math.sin(a)*1.4,-1.5,-PI/2,0,0]})]);
const leafM=new T.MeshStandardMaterial({color:0xffffff,roughness:1,side:T.DoubleSide});
const ST=[],LG=[],RT=[];
for(let s=sGate+14;s<L-24;s+=rb(20,32)){const p=at(s),a=dirAt(s),sd=rs()<.5?-1:1,off=rb(3.4,6.5),x=p.x+Math.cos(a)*off*sd,z=p.z-Math.sin(a)*off*sd,psi=a+sd*rb(.5,1.1);
if(rs()<.65){ST.push({x,z});LG.push({x,z,psi});cols.push([x,z,.9]);for(let t=1.5;t<11;t+=2.2)cols.push([x+Math.sin(psi)*t,z+Math.cos(psi)*t,.5])}
else{RT.push({x,z,psi});cols.push([x,z,2.1]);for(let t=2.5;t<12;t+=2.2)cols.push([x+Math.sin(psi)*t,z+Math.cos(psi)*t,.55])}}
const tilt=(x,z,psi,len)=>-Math.atan2(H(x+Math.sin(psi)*len,z+Math.cos(psi)*len)-H(x,z),len);
inst2(stumpG,bkM,ST,(o,d,c)=>{d.position.set(o.x,H(o.x,o.z)-.1,o.z);c.setRGB(.8,.7,.6)},true);
inst2(logG,bkM,LG,(o,d,c)=>{d.rotation.order='YXZ';d.rotation.set(tilt(o.x,o.z,o.psi,11),o.psi,0);d.position.set(o.x,H(o.x,o.z)-.05,o.z);c.setRGB(.75,.66,.56)},true);
inst2(lvG,leafM,LG,(o,d,c)=>{d.rotation.order='YXZ';d.rotation.set(tilt(o.x,o.z,o.psi,11),o.psi,0);d.position.set(o.x,H(o.x,o.z)-.05,o.z);c.setHSL(.13,.4,.28)},false);
inst2(rootG,bkM,RT,(o,d,c)=>{d.rotation.order='YXZ';d.rotation.set(tilt(o.x,o.z,o.psi,12),o.psi,0);d.position.set(o.x,H(o.x,o.z)-.05,o.z);c.setRGB(.7,.6,.5)},true);

/* ---- Pad-chinh dhoondhne ke 5 nishan + Ram ke kesari dhwaj aur naap-baans ---- */
const sC=[8,.22*TL,.44*TL,.66*TL,.86*TL].map(v=>sGate+v);
const CL=[];
const ringG=new T.RingGeometry(2.1,2.6,36);ringG.rotateX(-PI/2);
function flagSet(x,z,a){const g=new T.Group();mesh(new T.CylinderGeometry(.04,.05,3.4,6),wood,0,1.7,0,g);FLG.push(mesh(new T.PlaneGeometry(1,.62).translate(.5,0,0),cloth,0,3.0,0,g));
const gl=glow(1.3,.55,0xff9a30);gl.position.set(0,3.4,0);g.add(gl);
const bs=mesh(new T.CylinderGeometry(.05,.05,3.2,6),wood,1.4,.1,.6,g);bs.rotation.z=PI/2;for(const t of[-1,0,1])mesh(new T.CylinderGeometry(.062,.062,.12,6),redB,1.4+t*1,.1,.6,g).rotation.z=PI/2;
put(g,x,z);g.rotation.y=a;g.visible=false;return g}
function decor(i,x,z,a){const g=new T.Group();
if(i===0){for(let k=0;k<9;k++){const q=k/9*PI*2+.3;if(Math.abs(Math.sin(q))>.88)continue;const r=mesh(new T.DodecahedronGeometry(rb(.22,.4),0),stone,Math.cos(q)*3.2,.18,Math.sin(q)*3.2,g);r.rotation.set(rb(0,3),rb(0,3),0)}}
else if(i===1){for(const sd of[-1,1]){const c=mesh(new T.CylinderGeometry(.35,.5,6,8),bkM,sd*1.2,2.6,0,g);c.rotation.z=-sd*.42;for(let k=0;k<4;k++)mesh(new T.ConeGeometry(.09,1.2,4),bkM,sd*(.1+k*.14),5.5,0,g).rotation.z=-sd*.3}
mesh(new T.CylinderGeometry(.5,.8,2.4,8),bkM,0,1.1,0,g)}
else if(i===2){mesh(new T.CylinderGeometry(.55,.85,9,9),bkM,0,4.5,0,g);const sm_=mat(0xd8cba8,1);for(let k=0;k<4;k++){const c=mesh(new T.BoxGeometry(.07,2.2,.05),sm_,-.45+k*.3,3.4+k*.08,.74,g);c.rotation.z=.1}
for(let k=0;k<3;k++){const f=mesh(new T.PlaneGeometry(.35,rb(1,1.7)).translate(0,-.8,0),rag,rb(-.8,.8),rb(5,7),.9,g);FLG.push(f)}}
else if(i===3){for(let k=0;k<7;k++){const q=rb(0,PI*2),r=rb(.8,3);mesh(new T.ConeGeometry(rb(.3,.7),rb(.6,1.4),5),stone,Math.cos(q)*r,.4,Math.sin(q)*r,g).rotation.set(rb(-.5,.5),rb(0,3),rb(-.5,.5))}
mesh(new T.CylinderGeometry(1.3,1.5,.1,12),mat(0x1a1410,1),0,.06,0,g)}
else{for(let k=0;k<3;k++){const c=mesh(new T.CylinderGeometry(.35,.5,6,8),bkM,0,.6+k*.5,0,g);c.rotation.set(PI/2,0,0);c.rotation.z=k*1.05-1.05;c.position.x=(k-1)*.3}
const mud=mesh(new T.CircleGeometry(2.8,18),mat(0x2a1c10,.4),2.2,.07,2.6,g);mud.rotation.x=-PI/2}
put(g,x,z);g.rotation.y=a;if(i===0||i===3||i===4)g.rotation.y=0;return g}
sC.forEach((s,i)=>{const p=at(s),a=dirAt(s),sd=i%2?1:-1,off=i?3.6:0,x=p.x+Math.cos(a)*off*sd,z=p.z-Math.sin(a)*off*sd;
const ring=mesh(ringG,addM(0xffb030,.5),0,0,0);ring.position.set(x,H(x,z)+.14,z);G.add(ring);
const fx=x+Math.cos(a)*(sd?-2.4*sd:2.4),fz=z-Math.sin(a)*(sd?-2.4*sd:2.4);
CL.push({s,x,z,ring,flag:flagSet(fx,fz,a+.4),dec:decor(i,x+Math.cos(a)*(i===0?0:1)*0,z,a)})});

/* ---- Tataka ki Gufa (lair): chattaanon ki pahadi, gufa-mukh, khandahar stambh, ashti-dher, aag ka kund ---- */
{const rocks=[],defs=[[-7.5,-1,0,5.4,5.2,5],[7.5,-1,0,5.4,5.4,5],[-4,-7,0,6.4,6.6,5.5],[4,-7,0,6.4,6.4,5.5],[0,-13,0,8,8,6.5],[-12,-6,0,4.6,3.6,4],[12,-6,0,4.6,3.8,4],[0,-4.6,5.6,3.6,2.6,3.2],[0,-1.3,5.9,3.3,1.5,2.6],[-9,-12,0,5,4.4,5],[9,-12,0,5,4.8,5]];
for(const[lx,lz,y,sx,sy,sz]of defs){const[x,z]=W(lx,lz);rocks.push({x,z,y,sx,sy,sz,ry:rb(0,6)});if(y===0)cols.push([x,z,Math.min(sx,sz)*.85])}
inst2(rg,new T.MeshStandardMaterial({color:0xffffff,roughness:.95}),rocks,(r,d,c)=>{d.position.set(r.x,H(r.x,r.z)+r.y+r.sy*.45,r.z);d.scale.set(r.sx,r.sy,r.sz);d.rotation.y=r.ry;c.setHSL(.07,.1,rb(.2,.3))},true)}
{const g=new T.Group();
const mouth=mesh(new T.CircleGeometry(2.9,24,0,PI),blk,0,0,.5,g);mouth.scale.set(1,1.65,1);mesh(new T.PlaneGeometry(5.8,.2),blk,0,0,.5,g);
const dp=mesh(new T.PlaneGeometry(5.8,4.8),blk,0,2.4,-.4,g);
for(const s of[-1,1]){const e=glow(.7,.95,0xff2a10);e.position.set(s*.75,1.7,.75);g.add(e)}
const ec=glow(3.2,.2,0xff3a14);ec.position.set(0,2,.9);g.add(ec);
for(const s of[-1,1]){const pl=mesh(new T.BoxGeometry(1.3,6.6,1.3),stone,s*9,3.3,7,g);mesh(new T.BoxGeometry(1.7,.4,1.7),stoneD,s*9,.2,7,g);for(let i=0;i<3;i++)mesh(new T.BoxGeometry(1.34,.12,1.34),redB,s*9,1.4+i*1.5,7,g);
const br=mesh(new T.BoxGeometry(1.4,1.8,1.4),stone,s*9+s*2.6,.9,8.4,g);br.rotation.set(.3,.5,.2)}
const fl=mesh(new T.BoxGeometry(1.4,6,1.3),stone,-3.4,.7,13.4,g);fl.rotation.z=PI/2-.12;fl.rotation.y=.4;
for(let i=0;i<8;i++){const q=i/8*PI*2;mesh(new T.BoxGeometry(.5,.4,.5),stoneD,Math.cos(q)*1.2,.2,6+Math.sin(q)*1.2,g).rotation.y=q}
for(const k of[-1,1]){mesh(new T.CylinderGeometry(.05,.07,3.8,6),dkw,k*3.6,1.9,3.6,g);FLG.push(mesh(new T.PlaneGeometry(1,1.5).translate(.5,-.75,0),rag,k*3.6,3.7,3.6,g))}
put(g,LX0,LZ0);g.rotation.y=LA;
for(const s of[-1,1]){const[x,z]=W(s*9,7);cols.push([x,z,1.2])}}
const FIRE=W(0,6),emL=new T.PointLight(0xff6a2a,.9,14);emL.position.set(FIRE[0],H(FIRE[0],FIRE[1])+1.2,FIRE[1]);emL.visible=false;G.add(emL);
const EMG=glow(2.4,.55,0xff6a2a);EMG.position.set(FIRE[0],H(FIRE[0],FIRE[1])+.8,FIRE[1]);G.add(EMG);
for(let i=0;i<6;i++){const[x,z]=W(rb(-6,6),rb(2,12));if(i%2)skull(x,z,rb(0,6.28),3.6);else bones(x,z,rb(0,6.28),2.6)}
cols.push([FIRE[0],FIRE[1],1.5]);
/* giddh (vultures) gufa ke upar chakkar kaatte hue */
const VU=[];{const vg=new T.BufferGeometry();vg.setAttribute('position',new T.BufferAttribute(new Float32Array([-1.6,0,-.3,0,0,.6,0,0,-.5,1.6,0,-.3,0,0,.6,0,0,-.5]),3));const vm=new T.MeshBasicMaterial({color:0x0a0806,side:T.DoubleSide,fog:false});
for(let i=0;i<6;i++){const m=new T.Mesh(vg,vm);m.frustumCulled=false;G.add(m);VU.push({m,r:rb(16,34),h:rb(20,34),p:rb(0,6.28),v:rb(.25,.45)})}}
/* dhool ke kan */
const DN=70,dA=new Float32Array(DN*3),dO=Array.from({length:DN},()=>[rb(0,28),rb(0,12),rb(0,28),rb(.3,1.2)]);
const dG=new T.BufferGeometry();dG.setAttribute('position',new T.BufferAttribute(dA,3));
const dust=new T.Points(dG,new T.PointsMaterial({color:0xe6c88e,size:.16,map:glowW,transparent:true,opacity:.55,depthWrite:false}));dust.frustumCulled=false;G.add(dust);
const wrap=(v,m)=>((v%m)+m)%m;

/* ---- Maharshi Vishwamitra, Lakshman, Sita (peeche-peeche chalte hue) ---- */
const VM=human({cl:0xd9892a,sw:0xc2631a,hr:0xc9c9c9}),LK=human({cl:0xe9e0c8,sw:0x2a6a9a,hr:0x1a1008}),SF=human({cl:0xe8c24a,sw:0xc2335a,hr:0x120a06});
{const b=new T.Mesh(new T.ConeGeometry(.1,.55,8),mat(0xeeeeee,1));b.rotation.x=PI;b.position.set(0,.185,.1);VM.up.add(b);mesh(new T.CylinderGeometry(.03,.03,1.7,6),wood,.34,.85,.12,VM.g);
const ha=glow(1.1,.3,0xffd978);ha.position.set(0,.6,-.02);VM.up.add(ha);
mesh(new T.CylinderGeometry(.025,.025,1.5,6),wood,-.34,.8,.05,LK.g);mesh(new T.CylinderGeometry(.06,.06,.5,6),dkw,.12,.45,-.2,LK.up).rotation.z=.3;
const cr=new T.Mesh(new T.ConeGeometry(.08,.16,8),mat(0xf1c232,.4,{metalness:.5}));cr.position.set(0,.78,0);SF.up.add(cr);
const br=new T.Mesh(new T.CylinderGeometry(.035,.02,.55,6),mat(0x120a06,1));br.position.set(0,.3,-.17);SF.up.add(br);
const pl=new T.Mesh(new T.PlaneGeometry(.5,.6),mat(0xe8791a,.9,{side:T.DoubleSide}));pl.position.set(0,.2,-.12);SF.up.add(pl)}
for(const h of[VM,LK,SF]){G.add(sh(h.g));h.g.visible=false}
const TRL=[],trailLengths=[],FS={s:1.7,l:3.4,t:0,mode:0},FGAP=10*FT,FNEAR=2.4,FCYC=60,FHOLD=7;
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
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),addM(0xffd24a,.2));bm.visible=false;G.add(bm);

/* ---- Mission logic ---- */
const M={on:false,step:0,t:0,walked:0,lx:0,lz:0,u:0,sg:4,ci:0,fin:0,wt:0,hint:0,wrong:0,fl:[0,0]};
const SL=['','1/5 Maharshi se milo','2/5 Dandaka Seema','3/5 Pehla pad-chinh','','5/5 Tataka ki gufa','Poora ✅'],VN='Maharshi Vishwamitra';
const CT=['Dekho, Ram — yeh pad-chinh teen haath se bhi lamba hai! Itna bada pair kisi manushya ka nahi. Yahi <b>Tataka</b> ka raasta hai. Naap-baans aur kesari dhwaj yahin gaad do. Aage <b>bade pad-chinh</b> aur <b>toote ped</b> dekhna; <b>chhote hiran ke pad-chinh</b> wali pagdandi dhokha hai. (<b>Q</b> — Dharma Focus — se asli pad-chinh chamakte hain.)','Yeh ped neeche se tootkar ek hi disha mein gire hain, jaise kisi ne tinke ki tarah tod diye hon. Pad-chinh seedhe aage ja rahe hain — kisi chhoti pagdandi par mat mudna.','Is ped par nakhoon ke gehre nishan hain aur shikaar ke phate kapde latak rahe hain. Tataka yahan se guzri hai. Aage phir raaste do ho sakte hain — bade pad-chinh hi sahi marg hain.','Yahan ek vishal patthar chakna-chur ho gaya hai — Yaksha-shakti ka praman. Haddiyon ka dher bata raha hai ki guha ab door nahi.','Taaza keechad aur ukhde hue ped… Tataka bahut paas hai. Ab guha ke mukh tak chalo — chupchap aur sambhal kar.'];
const ASEC=['m2p','m3p','m4p','m5p','m6p','m7p','m8p','m8v','m9p','m10p','m10b','m11p','m12p','m12b','m12z','m12d','m13p','m13b','m13d'];
const lock=()=>{if(!isTouch)try{cv.requestPointerLock()}catch(e){}},clamp01=x=>Math.max(0,Math.min(1,x));
function faceTo(h,a,dt){let e=a-h.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));h.g.rotation.y+=e*Math.min(1,dt*8)}
function walkTo(h,x,z,spd,dt){const g=h.g,dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz);let mv=false;
if(d>.06){const k=Math.min(d,spd*dt)/d;g.position.x+=dx*k;g.position.z+=dz*k;mv=true;faceTo(h,Math.atan2(dx,dz),dt)}
const px=g.position.x,pz=g.position.z;g.position.y=H(px,pz)+(mv?Math.abs(Math.sin(M.t*7))*.03:0);
const s_=mv?Math.sin(M.t*7)*.5:0;h.ra.rotation.x=s_;h.la.rotation.x=-s_;return mv}
function resetC(){for(const c of CL){c.flag.visible=false;c.ring.material.color.setHex(0xffb030);c.ring.material.opacity=.5;c.ring.visible=true}}
function reset(){M.step=1;M.walked=0;M.u=0;M.ci=0;M.fin=0;M.wt=0;M.hint=0;M.wrong=0;M.fl=[0,0];ip=0;M.sg=4;resetC();
P.x=PX14(Z0);P.z=Z0;P.vx=P.vz=0;yaw=PI;pitch=0;
const a=at(4);VM.g.position.set(a.x,H(a.x,a.z),a.z);VM.g.rotation.y=PI;VM.g.visible=true;fReset()}
function start(){for(const m of[M5,M6,M7,M8,M9,M10,M11,M12,M13])m.stop();M.on=true;reset();
for(const i of ASEC)$(i).style.display='none';$('m14p').style.display='';$('m14b').style.display='none';
missionTimeout(()=>say('📜 Mission 14 · Tracking Tataka','Ujde ashram se aage <b>Tataka</b> ke bade pad-chinh <b>Dandaka Seema</b> ki taraf jaate hain. Seema baaki sabhi jagahon se <b>450 kadam se zyada</b> door, south mein hai. Wahan <b>vishal pad-chinh</b> aur <b>toote ped</b> dekhkar uska peecha karo. Pehle Maharshi se milo.',15000),400)}
function stop(){M.on=false;M.step=0;for(const i of['m14p','m14b'])$(i).style.display='none';bm.visible=false;VM.g.visible=LK.g.visible=SF.g.visible=false}
function finish(){M.step=6;M.fin=0;blip(784,1568);missionTimeout(()=>blip(1046,1568),400);missionTimeout(()=>blip(1318,1976),800);
say(VN,'Yahi hai <b>Tataka ki gufa</b>, Ram. Tumne vishal pad-chinh aur toote pedon ke sahare use dhoondh nikaala. Ab ruko, sansein sambhalo — Tataka se samna agle charan mein hoga.',13000);
markMissionComplete(14);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m14x').textContent=M.wrong;$('m14win').style.display='flex'},5200)}
function inspect(c){M.ci++;c.flag.visible=true;c.ring.material.color.setHex(0x6aff8a);c.ring.material.opacity=.3;blip(660,990);toast('👣 Nishan '+M.ci+'/5 mil gaya — kesari dhwaj gaad diya');
say(VN,CT[M.ci-1],M.ci===1?17000:12000);
if(M.ci===1)M.step=4;else if(M.ci>=5)M.step=5}
function tick(dt){if(!M.on)return;const s=M.step,sp=prog();
if(s===1){if(Math.hypot(P.x-VM.g.position.x,P.z-VM.g.position.z)<4.5){M.step=2;M.lx=P.x;M.lz=P.z;M.walked=0;blip(500,800);
say(VN,'Jai Shri Ram, Ram! Tataka ne yahan se <b>Dandaka Seema</b> ki taraf prasthan kiya hai. Seema <b>450 kadam se bhi zyada</b> door hai — har 50 kadam par patthar milega. Mere peeche aao; Sita aur Lakshman bhi saath hain.',14000)}}
else if(s===2){const d=Math.hypot(P.x-M.lx,P.z-M.lz);if(d<30)M.walked+=d;M.lx=P.x;M.lz=P.z;M.u=clamp01(sp/sGate);
if(M.u>.3&&!M.fl[0]){M.fl[0]=1;toast('🌾 Jungle patla ho raha hai, zameen sookhti ja rahi hai…')}
if(M.u>.7&&!M.fl[1]){M.fl[1]=1;toast('🦅 Door aasmaan mein giddh chakkar kaat rahe hain')}
if(Math.hypot(P.x-GXg,P.z-GZ)<6){M.step=3;blip(523,1046);say(VN,'Yahi hai <b>Dandaka Seema</b> — iske paar Rakshas-bhumi hai. Zameen par dekho, Ram: <b>pehla vishal pad-chinh</b> seema ke theek andar hai. Uske paas jaakar use parkho.',13000)}}
else if(s===3||s===4){const c=CL[M.ci];if(c&&Math.hypot(P.x-c.x,P.z-c.z)<4.6)inspect(c)}
else if(s===5){if(Math.hypot(P.x-LF[0],P.z-LF[1])<7)finish()}
else if(s===6)M.fin+=dt;
M.wt-=dt;
if((s===3||s===4||s===5)&&M.wt<=0){for(const a of DEC)if(Math.hypot(P.x-a.bx,P.z-a.bz)<7){M.wt=9;M.wrong++;toast('🦌 Yeh to hiran ke pad-chinh the — sukha talab! Bade pad-chinh par lautao');blip(220,110);say(VN,'Yeh hiran ki pagdandi thi, Ram — dhokha. <b>Bade pad-chinh</b> aur toote ped hi Tataka ka asli raasta hain. Lautkar mere paas aao.',9000)}
if(M.wt<=0&&offd>24){M.wt=8;toast('🧭 Pad-chinh kho gaye — bade pad-chinh aur toote ped dhoondo')}}
ui(dt)}
function ui(dt){const s=M.step,a=$('oa');
$('m14b').style.display=s>=2?'':'none';setNavText('m14a',M.ci+'/5');setNavText('m14k',String(Math.floor(M.walked/FT)));
const sp=PT[Math.min(ip,PT.length-1)].s;
setNavText('m14s',s===2?'2/5 Dandaka Seema '+Math.max(0,Math.ceil((sGate-sp)/FT))+' kadam':s===4?'4/5 Pad-chinh '+M.ci+'/5':SL[s]);
if(s>=6){a.style.display='none';setNavText('og','✅ Mission 14 poora');setNavText('od','');bm.visible=false;return}
let tg,lb;if(s===1){tg=[VM.g.position.x,VM.g.position.z];lb='Maharshi'}else if(s===2){tg=[GXg,GZ];lb='Dandaka Seema'}
else if(s===3||s===4){const c=CL[Math.min(M.ci,4)];tg=[c.x,c.z];lb=s===3?'Pehla pad-chinh':'Agla nishan'}else{tg=[LF[0],LF[1]];lb='Tataka ki gufa'}
const dx=tg[0]-P.x,dz=tg[1]-P.z,d=Math.hypot(dx,dz);setNavText('og',lb+':');
setNavText('od',s===2?Math.ceil(d/FT)+' kadam':s===4?'~'+Math.max(5,Math.round(d/5)*5)+' m':Math.round(d)+' m');
a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;bm.visible=s!==4;bm.position.set(tg[0],objectiveGround(tg[0],tg[1])+20,tg[1])}
function sf(){return 1}
const HEMI=sc.children.find(o=>o.isHemisphereLight),HAZE=new T.Color(0xcfae7e),WARM=new T.Color(0xffd9a0);
const birdGroundY=H(LX0,LZ0);
function anim(t,dt){M.t=t;const zone=P.z>1040;G.visible=zone;if(!zone)return;
const on=M.on,w=sm(1120,1320,P.z),lp=1-sm(10,70,Math.hypot(P.x-LX0,P.z-LZ0));
if(w>.002){sc.background.lerp(HAZE,w*.75);sc.fog.color.copy(sc.background);sc.fog.density=(M7.fx()>0?.0085:.017)*(1-.3*w);sun.color.lerp(WARM,w*.6);if(lp>0){sc.background.lerp(DARKC2,lp*.35);sc.fog.color.copy(sc.background);sun.intensity*=1-.3*lp}}
fpGM.opacity+=((on&&M.step>=2&&M7.fx()>0?.95:0)-fpGM.opacity)*Math.min(1,dt*6);
for(const c of CL)if(c.ring.visible)c.ring.material.opacity=(M.ci>CL.indexOf(c)?.28:.4+.2*Math.sin(t*3));
FLG.forEach((f,i)=>f.rotation.y=Math.sin(t*3+i)*.3);
const nearL=Math.hypot(P.x-LX0,P.z-LZ0)<110;emL.visible=nearL;emL.intensity=.9+.3*Math.sin(t*9);EMG.material.opacity=.45+.15*Math.sin(t*7);
for(const v of VU){const q=v.p+t*v.v;v.m.position.set(LX0+Math.cos(q)*v.r,birdGroundY+v.h+Math.sin(t*.9+v.p)*1.5,LZ0+Math.sin(q)*v.r);v.m.rotation.set(0,-q+PI/2,Math.sin(t*5+v.p)*.35)}
if(P.z>1700){for(let i=0;i<DN;i++){const o=dO[i];dA[i*3]=P.x-14+wrap(o[0]+t*o[3]-(P.x-14),28);dA[i*3+1]=P.y-1.8+wrap(o[1]+t*.25,12);dA[i*3+2]=P.z-14+wrap(o[2]+t*o[3]*.6-(P.z-14),28)}dG.attributes.position.needsUpdate=true}
bm.material.opacity=.16+.08*Math.sin(t*3);
if(!on)return;const s=M.step;
if(s===1){faceTo(VM,Math.atan2(P.x-VM.g.position.x,P.z-VM.g.position.z),dt);fFollow(dt)}
else if(s===2||s===4||s===5){const sp=PT[Math.min(ip,PT.length-1)].s;let tg=Math.min(L-12,sp+8);if(s===2)tg=Math.min(sGate-2,tg);if(s===4){const c=CL[Math.min(M.ci,4)];tg=Math.min(tg,c.s-3)}
M.sg+=(tg-M.sg)*Math.min(1,dt*2.5);const v=at(M.sg);walkTo(VM,v.x,v.z,40,dt);fFollow(dt)}
else if(s===3){const v=at(sGate+3);walkTo(VM,v.x,v.z,3.4,dt);fFollow(dt)}
else{const v=at(L-6);walkTo(VM,v.x,v.z,3.2,dt);fFollow(dt)}}
const DARKC2=new T.Color(0x3a2a22);
return{tick,anim,start,stop,sf,rd:()=>false,dbg:()=>({M,sGate,L,CL,DEC,GXg,LX0,LZ0,LF,at,PT,VM,G})}
}catch(e){console.error('Mission 14 load error',e);return{tick(){},anim(){},start(){},stop(){},sf:()=>1,rd:()=>false}}})();

