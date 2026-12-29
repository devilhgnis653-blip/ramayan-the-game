/* ======== Mission 15: Ambush of the Yakshas (Yaksha Ghati - Tataka ki gufa ke purab mein; ghati baaki sabhi purane assets se 450+ kadam door) ======== */
const M15=(()=>{try{
const {mat,sh,human}=M4,{say,toast,blip}=MM,PI=Math.PI,FT=FOOT,CX=M15AX,CZ=M15AZ,X0=190,VN='Maharshi Vishwamitra';
const rs=(()=>{let s=1515151;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const G=new T.Group();sc.add(G);G.visible=false;
const wood=mat(0x6a4e2e,.95),dkw=mat(0x2a1f16,1),stone=mat(0x6d625a,.95),stoneD=mat(0x3c3631,1),bone=mat(0xd9d2bc,.9),blk=mat(0x050403,1),redB=mat(0xb02a1a,.9),hide=mat(0x6a4a30,1,{side:T.DoubleSide}),iron=mat(0x2c2a2a,.6,{metalness:.5}),metal=mat(0x9a9fa6,.4,{metalness:.7}),edge=mat(0xc8ccd2,.25,{metalness:.8}),clay=mat(0xa9552a,.8),gold=mat(0xf1c232,.4,{metalness:.6}),leather=mat(0x5a3a22,.9);
const mesh=(geo,m,x,y,z,p)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)p.add(o);return o};
const put=(g,x,z,y=0)=>{g.position.set(x,H(x,z)+y,z);G.add(sh(g));return g};
const clampT=t=>{t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
const glowW=clampT(cvs(64,64,g=>{const q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}));
const glow=(s,o,c)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:glowW,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:o,fog:false}));sp.scale.set(s,s,1);return sp};
const addM=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});
const inst2=(...a)=>{const im=inst(...a);sc.remove(im);G.add(im);return im};
const sg=(x,z,t)=>{const g=sign(x,z,t);sc.remove(g);G.add(g);return g};
const bkM=new T.MeshStandardMaterial({map:bark,roughness:1});
const A=(r,th)=>[CX+r*Math.cos(th),CZ+r*Math.sin(th)];
const CM=[],colAdd=(x,z,r)=>{const c=[x,z,r];cols.push(c);CM.push(c);return c};
const FLG=[];

/* ---- Marg: polyline (arc-length), Tataka ki gufa se Yaksha Ghati tak ---- */
const PT=[{x:X0,z:PZ15(X0),s:0}];{let px=X0,pz=PT[0].z,s=0;for(let x=X0+2;x<=CX+2;x+=2){const z=PZ15(x);s+=Math.hypot(x-px,z-pz);px=x;pz=z;PT.push({x,z,s})}}
const L=PT[PT.length-1].s;
function at(s){s=Math.max(0,Math.min(L,s));let lo=0,hi=PT.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(PT[m].s<=s)lo=m;else hi=m}const a=PT[lo],b=PT[hi],k=b.s>a.s?(s-a.s)/(b.s-a.s):0;return{x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k}}
function dirAt(s){const a=at(s-1.5),b=at(s+1.5);return Math.atan2(b.x-a.x,b.z-a.z)}
function sAtX(x){for(let i=0;i<PT.length;i++)if(PT[i].x>=x)return PT[i].s;return L}
let ip=0,offd=0;
function prog(){let best=ip,bd=1e9;const a=Math.max(0,ip-40),b=Math.min(PT.length-1,ip+60);for(let i=a;i<=b;i++){const d=(PT[i].x-P.x)**2+(PT[i].z-P.z)**2;if(d<bd){bd=d;best=i}}ip=best;offd=Math.sqrt(bd);return PT[best].s}
const sGate=sAtX(1010);

/* ---- Terrain: sookhi zameen -> laal chattaanon wali Ghati -> raakh ka akhada ---- */
{const XA=330,XB=1262,ZA=2250,ZB=2640,gtx=gt.clone();gtx.needsUpdate=true;gtx.repeat.set((XB-XA)/3.1,(ZB-ZA)/3.2);
const g2=new T.PlaneGeometry(XB-XA,ZB-ZA,233,98);g2.rotateX(-PI/2);g2.translate((XA+XB)/2,0,(ZA+ZB)/2);
const Pp=g2.attributes.position,cl=new Float32Array(Pp.count*3);
// The immutable wall sample, path offset and arena distance feed both height and color.
for(let i=0;i<Pp.count;i++){const x=Pp.getX(i),z=Pp.getZ(i),radius=Math.hypot(x-CX,z-CZ),pathOffset=Math.abs(z-PZ15(x)),w=W15(x,z,radius,pathOffset);Pp.setY(i,x>880&&z>2200?H15(x,z,radius,w):H(x,z));
const n=.5+.5*Math.sin(x*.4)*Math.sin(z*.37),d=pathOffset*.82+Math.sin(x*1.3)*Math.sin(z*1.1)*.5,tr=1-sm(1.6,3.4,d),rk=sm(.4,7,w),ar=1-sm(32,46,radius);
let r=.5+.06*n,g=.42+.05*n,b=.22;r+=(.36+.07*n-r)*rk;g+=(.19+.04*n-g)*rk;b+=(.13-b)*rk;r+=(.2+.03*n-r)*ar;g+=(.15+.02*n-g)*ar;b+=(.12-b)*ar;
const k=tr*(1-rk)*(1-.7*ar);r+=(.26-r)*k;g+=(.18-g)*k;b+=(.12-b)*k;cl[i*3]=r;cl[i*3+1]=g;cl[i*3+2]=b}
g2.setAttribute('color',new T.BufferAttribute(cl,3));g2.computeVertexNormals();
addTerrainTiles(T,G,g2,new T.MeshStandardMaterial({map:gtx,vertexColors:true,roughness:.95,polygonOffset:true,polygonOffsetFactor:4,polygonOffsetUnits:4}),'yaksha')}

/* ---- Marg ke sookhe ped, patthar, haddiyan ---- */
const brG=new T.CylinderGeometry(.05,.1,1,5);brG.translate(0,.5,0);
{const DT=[];for(let n=0;DT.length<140&&n<4000;n++){const x=rb(350,1010),z=PZ15(x)+rb(-75,75);if(Math.abs(z-PZ15(x))<5||W15(x,z)>1.2)continue;const t={x,z,h:rb(6,15),r:rb(.22,.42)};t.groundY=H(x,z);DT.push(t);cols.push([x,z,t.r+.15])}
inst2(trunkG,bkM,DT,(t,d,c)=>{d.position.set(t.x,t.groundY-.3,t.z);d.scale.set(t.r,t.h,t.r);c.setRGB(.5,.44,.4)},true);
const BR=[];for(const t of DT)for(let k=0;k<3;k++)BR.push({x:t.x,z:t.z,groundY:t.groundY,y:t.h*(.5+.15*k),a:rb(0,PI*2),len:rb(1.6,3.8),tl:rb(.8,1.2)});
inst2(brG,bkM,BR,(b,d,c)=>{d.position.set(b.x,b.groundY+b.y,b.z);d.rotation.set(0,b.a,0);d.rotateZ(b.tl);d.scale.set(1,b.len,1);c.setRGB(.5,.44,.4)},false);
const RK=[];for(let n=0;RK.length<220&&n<5000;n++){const x=rb(350,1150),z=rb(2252,2638),d=Math.abs(z-PZ15(x));if(d<4||Math.hypot(x-CX,z-CZ)<47||(x<900&&d>95))continue;const s=rb(.5,2.2);RK.push({x,z,s});if(s>.9&&W15(x,z)<1)cols.push([x,z,s*.9])}
for(let x=905;x<1062;x+=7)for(const sd of[-1,1]){const z=PZ15(x)+sd*(24+rb(0,6));RK.push({x,z,s:rb(2.5,5)})}
for(let i=0;i<46;i++){const th=PI*.3+i/46*(PI*1.7),[x,z]=A(rb(58,66),th);RK.push({x,z,s:rb(2.5,6)})}
inst2(rg,new T.MeshStandardMaterial({color:0xffffff,roughness:.95}),RK,(r,d,c)=>{d.position.set(r.x,H(r.x,r.z)-r.s*.2,r.z);d.scale.set(r.s,r.s*rb(.8,1.1),r.s*rb(.8,1.2));d.rotation.y=rb(0,6);c.setHSL(.04,.32,rb(.2,.36))},true)}
function skull(x,z,r,k=1,y=0){const g=new T.Group();mesh(new T.SphereGeometry(.16,8,6),bone,0,.16,0,g).scale.set(1,.9,1.1);mesh(new T.BoxGeometry(.16,.07,.12),bone,0,.05,.12,g);
for(const s of[-1,1])mesh(new T.SphereGeometry(.04,5,4),blk,s*.06,.19,.13,g);g.rotation.y=r;g.scale.setScalar(k);put(g,x,z,y);return g}
function bones(x,z,r,k=1){const g=new T.Group();for(let i=0;i<3;i++){const b=mesh(new T.CylinderGeometry(.025,.03,rb(.4,.7),5),bone,rb(-.2,.2),.04,rb(-.2,.2),g);b.rotation.set(PI/2,0,rb(0,PI))}g.rotation.y=r;g.scale.setScalar(k);put(g,x,z);return g}
for(let i=0;i<30;i++){const x=rb(600,1060),z=PZ15(x)+(rs()<.5?-1:1)*rb(5,18);if(W15(x,z)>1.5)continue;if(i%2)skull(x,z,rb(0,6.28));else bones(x,z,rb(0,6.28))}

/* ---- Sign + KADAM patthar (har 50 kadam par) ---- */
{const g=sg(X0+9,PZ15(X0+9)+4,'YAKSHA GHATI');g.rotation.y=-PI/2}
for(let k=1;k*50*FT<L-30;k++){const s=k*50*FT,p=at(s),a=dirAt(s),x=p.x+Math.cos(a)*2.7,z=p.z-Math.sin(a)*2.7,g=new T.Group();
mesh(new T.BoxGeometry(.8,1.05,.5),stone,0,.52,0,g);mesh(new T.ConeGeometry(.5,.35,4).rotateY(PI/4),stone,0,1.2,0,g);
const t=clampT(cvs(128,64,c=>{c.fillStyle='#cfcab8';c.fillRect(0,0,128,64);c.fillStyle='#2e2418';c.textAlign='center';c.textBaseline='middle';c.font='bold 28px sans-serif';c.fillText(String(k*50),64,22);c.font='bold 17px sans-serif';c.fillText('KADAM',64,48)}));
mesh(new T.PlaneGeometry(.66,.5),new T.MeshStandardMaterial({map:t,roughness:.9}),0,.6,.26,g);put(g,x,z);g.rotation.y=a+PI;cols.push([x,z,.6])}

/* ---- Yaksha banner (canvas texture) + totem ---- */
const bnT=clampT(cvs(64,128,g=>{g.fillStyle='#5a0f0c';g.fillRect(0,0,64,128);g.fillStyle='#1a0504';for(let i=0;i<4;i++)g.fillRect(0,16+i*28,64,8);g.fillStyle='#f1c232';g.beginPath();g.ellipse(32,56,18,10,0,0,PI*2);g.fill();g.fillStyle='#120202';g.beginPath();g.ellipse(32,56,5,10,0,0,PI*2);g.fill();g.fillStyle='#d9d2bc';g.beginPath();g.moveTo(14,92);g.lineTo(22,118);g.lineTo(30,92);g.moveTo(34,92);g.lineTo(42,118);g.lineTo(50,92);g.fill()}));
const bnM=new T.MeshStandardMaterial({map:bnT,side:T.DoubleSide,roughness:1});
const bnG=new T.PlaneGeometry(1.1,2.1).translate(.55,-1.05,0);
function totem(x,z,h,a){const g=new T.Group();mesh(new T.CylinderGeometry(.22,.3,h,8),dkw,0,h/2,0,g);
for(let i=0;i<3;i++){const y=h*(.45+i*.2);mesh(new T.SphereGeometry(.3,8,6),bone,0,y,0,g).scale.set(1,.9,1.1);mesh(new T.BoxGeometry(.3,.14,.22),bone,0,y-.2,.12,g);
for(const s of[-1,1])mesh(new T.SphereGeometry(.07,5,4),blk,s*.11,y+.04,.26,g);for(const s of[-1,1])mesh(new T.ConeGeometry(.07,.4,5),bone,s*.28,y+.28,0,g).rotation.z=-s*.5}
mesh(new T.BoxGeometry(2.4,.14,.14),dkw,0,h-.4,0,g);FLG.push(mesh(bnG,bnM,.35,h-.45,.1,g));FLG.push(mesh(bnG,bnM,-1.45,h-.45,.1,g));
put(g,x,z);g.rotation.y=a||0;cols.push([x,z,.6]);return g}
function brazier(x,z){const g=new T.Group();mesh(new T.CylinderGeometry(.08,.12,1.2,6),dkw,0,.6,0,g);mesh(new T.CylinderGeometry(.5,.28,.34,9),iron,0,1.3,0,g);const f=mesh(new T.ConeGeometry(.3,.9,6),addM(0xff7a1c,.75),0,1.85,0,g);const gl=glow(2.2,.55,0xff7a2a);gl.position.set(0,1.9,0);g.add(gl);put(g,x,z);cols.push([x,z,.5]);FL.push({f,gl,p:rb(0,6)});return g}
const FL=[];

/* ---- Yaksha Ghati ka Dwar (gorge mouth, x=1004) ---- */
{const gx=1030,gz=PZ15(gx),g=new T.Group();
for(const s of[-1,1]){mesh(new T.CylinderGeometry(.5,.7,11,9),dkw,s*10.5,5.5,0,g);mesh(new T.SphereGeometry(.7,8,6),bone,s*10.5,11.4,0,g).scale.set(1,.9,1.1);for(const q of[-1,1])mesh(new T.ConeGeometry(.16,.9,5),bone,s*10.5+q*.6,12.1,0,g).rotation.z=-q*.5;
for(let i=0;i<3;i++)mesh(new T.CylinderGeometry(.74,.74,.2,9),redB,s*10.5,2+i*2.4,0,g)}
mesh(new T.BoxGeometry(22,.55,.55),dkw,0,9.6,0,g);
const bt=clampT(cvs(512,128,c=>{c.fillStyle='#1c1210';c.fillRect(0,0,512,128);c.strokeStyle='#c9892a';c.lineWidth=5;c.strokeRect(5,5,502,118);c.fillStyle='#ecdcb6';c.font='bold 52px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('YAKSHA GHATI',256,50);c.fillStyle='#e0603a';c.font='bold 24px sans-serif';c.fillText('TATAKA KE GUPTCHAR - SAAVDHAN',256,98)}));
const bd=mesh(new T.BoxGeometry(8,1.5,.14),new T.MeshStandardMaterial({map:bt,roughness:.9}),0,7.7,0,g);bd.rotation.y=PI;
for(let i=0;i<9;i++)mesh(new T.SphereGeometry(.26,7,6),bone,-8+i*2,9.1,.05,g).scale.set(1,.9,1.1);
for(const s of[-1,1])for(const q of[-.5,.5]){FLG.push(mesh(bnG,bnM,s*5.3+q*3.1,9.35,0,g))}
put(g,gx,gz);g.rotation.y=dirAt(sAtX(gx));
for(const s of[-1,1]){const a=dirAt(sAtX(gx));cols.push([gx+s*10.5*Math.cos(a),gz-s*10.5*Math.sin(a),.9]);brazier(gx+s*6.5*Math.cos(a),gz-s*6.5*Math.sin(a))}}

/* ---- Yaksha shivir (camp) ---- */
function tent(x,z,a){const g=new T.Group();mesh(new T.ConeGeometry(2.7,3.6,8),hide,0,1.8,0,g);mesh(new T.PlaneGeometry(1.1,1.9),blk,0,.95,2.0,g).rotation.x=-.5;mesh(new T.CylinderGeometry(.05,.05,1.4,5),dkw,0,4.1,0,g);mesh(new T.SphereGeometry(.2,7,6),bone,0,4.9,0,g);
for(let i=0;i<3;i++)mesh(new T.CylinderGeometry(.04,.04,2.4,5),dkw,Math.cos(i*2.1)*2.4,.9,Math.sin(i*2.1)*2.4,g).rotation.z=.5;put(g,x,z);g.rotation.y=a;colAdd(x,z,2.6)}
function rack(x,z,a){const g=new T.Group();for(const s of[-1,1])mesh(new T.CylinderGeometry(.07,.09,1.9,6),wood,s*1.1,.95,0,g);mesh(new T.BoxGeometry(2.4,.1,.1),wood,0,1.5,0,g);mesh(new T.BoxGeometry(2.4,.1,.1),wood,0,.7,0,g);
for(let i=0;i<5;i++){const sp=mesh(new T.CylinderGeometry(.025,.025,2.4,5),wood,-.9+i*.45,1.15,.1,g);sp.rotation.z=.12;mesh(new T.ConeGeometry(.07,.25,5),metal,-.9+i*.45+.14,2.4,.1,g).rotation.z=.12}put(g,x,z);g.rotation.y=a;colAdd(x,z,1.1)}
function cauldron(x,z){const g=new T.Group();for(let i=0;i<3;i++){const a=i*2.1,l=mesh(new T.CylinderGeometry(.04,.04,1.5,5),dkw,Math.cos(a)*.6,.7,Math.sin(a)*.6,g);l.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3)}
mesh(new T.CylinderGeometry(.85,.65,.85,10),iron,0,1.25,0,g);mesh(new T.TorusGeometry(.85,.07,6,14),iron,0,1.68,0,g).rotation.x=PI/2;const gl=glow(2,.5,0x6aff4a);gl.position.set(0,1.9,0);g.add(gl);FL.push({f:null,gl,p:1.3,g:1});put(g,x,z);colAdd(x,z,1.1)}
function altar(x,z){const g=new T.Group();mesh(new T.BoxGeometry(6.4,.5,6.4),stoneD,0,.25,0,g);mesh(new T.BoxGeometry(4.6,.5,4.6),stone,0,.75,0,g);mesh(new T.BoxGeometry(3.4,1.3,1.5),stoneD,0,1.65,-.4,g);mesh(new T.CylinderGeometry(.22,.22,.1,8),addM(0xff3a2a,.9),0,2.35,-.4,g);
for(const sx of[-1,1])for(const sz of[-1,1])mesh(new T.SphereGeometry(.24,7,6),bone,sx*2.1,1.15,sz*2.1,g).scale.set(1,.9,1.1);
const rn=clampT(cvs(256,256,c=>{c.clearRect(0,0,256,256);c.strokeStyle='#ff4a2a';c.lineWidth=5;c.shadowColor='#ff2a10';c.shadowBlur=12;for(const r of[120,96]){c.beginPath();c.arc(128,128,r,0,PI*2);c.stroke()}c.beginPath();for(let i=0;i<=5;i++){const q=i*PI*4/5-PI/2;c[i?'lineTo':'moveTo'](128+Math.cos(q)*96,128+Math.sin(q)*96)}c.stroke();for(let i=0;i<16;i++){const q=i/16*PI*2;c.beginPath();c.moveTo(128+Math.cos(q)*100,128+Math.sin(q)*100);c.lineTo(128+Math.cos(q)*114,128+Math.sin(q)*114);c.stroke()}}));
const rm=new T.MeshBasicMaterial({map:rn,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});RUNE=rm;
const rc=mesh(new T.PlaneGeometry(15,15),rm,0,.06,0);rc.rotation.x=-PI/2;g.add(rc);const gl=glow(3,.4,0xff3a2a);gl.position.set(0,2.6,-.4);g.add(gl);
put(g,x,z);g.rotation.y=Math.atan2(CX-x,CZ-z);colAdd(x,z,3.2)}
let RUNE=null;
{const f=new T.Group();for(let i=0;i<7;i++){const a=i/7*PI*2,l=mesh(new T.CylinderGeometry(.1,.12,1.6,6),wood,Math.cos(a)*.7,.25,Math.sin(a)*.7,f);l.rotation.set(Math.sin(a)*1.25,0,-Math.cos(a)*1.25)}
for(let i=0;i<9;i++){const a=i/9*PI*2;mesh(new T.DodecahedronGeometry(.3,0),stoneD,Math.cos(a)*1.5,.2,Math.sin(a)*1.5,f)}
const f1=mesh(new T.ConeGeometry(.55,1.5,7),addM(0xff7a1c,.8),0,.9,0,f),f2=mesh(new T.ConeGeometry(.3,1.1,6),addM(0xffd24a,.85),0,.75,0,f);FL.push({f:f1,f2,gl:null,p:0,big:1});
const g=glow(7,.6,0xff7a2a);g.position.set(0,1.2,0);f.add(g);FL[FL.length-1].gl=g;put(f,CX+3,CZ);colAdd(CX+3,CZ,1.6);for(let i=0;i<3;i++){const[a,b]=A(rb(6,9),rb(0,6.28));skull(a,b,rb(0,6),1.6)}}
const emL=new T.PointLight(0xff6a2a,1.4,48);{const y=H(CX+3,CZ)+2.4;emL.position.set(CX+3,y,CZ);emL.visible=false;G.add(emL)}
{let t=A(30,PI*.58);tent(t[0],t[1],-.3);t=A(30,-PI*.58);tent(t[0],t[1],.3);t=A(34,PI*.2);rack(t[0],t[1],PI);t=A(14,-PI*.17);cauldron(t[0],t[1]);t=A(36,0);altar(t[0],t[1]);
for(const[r,th]of[[35,PI*.32],[35,-PI*.32],[38,PI*.9],[38,-PI*.9]]){t=A(r,th);totem(t[0],t[1],7.5,Math.atan2(CX-t[0],CZ-t[1]))}
for(let i=0;i<6;i++){t=A(rb(18,30),rb(0,6.28));if(i%2)bones(t[0],t[1],rb(0,6),2);else skull(t[0],t[1],rb(0,6),2.2)}}

/* ---- Supplies: Soma kalash (+40 HP) aur Tarkash (+12 tir) ---- */
const PK=[];
function pickup(k,x,z){const g=new T.Group();
if(k==='h'){mesh(new T.SphereGeometry(.38,10,8),clay,0,.5,0,g).scale.set(1,1.15,1);mesh(new T.CylinderGeometry(.14,.2,.25,8),clay,0,1.0,0,g);mesh(new T.TorusGeometry(.17,.04,5,10),gold,0,1.14,0,g).rotation.x=PI/2;mesh(new T.TorusGeometry(.37,.03,5,12),gold,0,.62,0,g).rotation.x=PI/2}
else{mesh(new T.CylinderGeometry(.16,.13,.9,8),leather,0,.55,0,g);for(let i=0;i<6;i++){const a=i/6*PI*2;mesh(new T.CylinderGeometry(.012,.012,.5,4),wood,Math.cos(a)*.07,1.15,Math.sin(a)*.07,g);mesh(new T.PlaneGeometry(.07,.16),redB,Math.cos(a)*.07,1.45,Math.sin(a)*.07,g)}
for(let i=0;i<3;i++){const a=i*2.1;mesh(new T.CylinderGeometry(.03,.03,.9,5),dkw,Math.cos(a)*.3,.4,Math.sin(a)*.3,g).rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3)}}
const gl=glow(2.2,.55,k==='h'?0x9bff7a:0xffd24a);gl.position.set(0,.9,0);g.add(gl);put(g,x,z);PK.push({k,x,z,g,on:true})}
{let t=A(20,PI*.74);pickup('h',t[0],t[1]);t=A(20,-PI*.74);pickup('h',t[0],t[1]);t=A(24,PI*.28);pickup('a',t[0],t[1]);t=A(24,-PI*.28);pickup('a',t[0],t[1])}

/* ---- Rockfall (ghati ka rasta band): 5 chattaanein ---- */
const RFX=1050,RFZ=PZ15(RFX),RF=[];
for(const[dz,s,dy]of[[-8.5,4.4,0],[-4.2,3.6,0],[0,4.8,0],[4.2,3.6,0],[8.5,4.4,0]]){const m=mesh(rg,new T.MeshStandardMaterial({color:0x5a463a,roughness:.95}),RFX+rb(-1,1),H(RFX,RFZ+dz)+s*.5,RFZ+dz);m.scale.set(s,s*.85,s);m.castShadow=m.receiveShadow=true;m.visible=false;G.add(m);RF.push({m,s,x:m.position.x,z:RFZ+dz,y:m.position.y,col:null,t:0,sk:0})}

/* ---- Yaksha model ---- */
function yak(o){const k=o.k||1,g=new T.Group(),skin=mat(o.sk,.8,{emissive:0x000000}),cl=mat(o.cl,.95,{emissive:0x000000}),hn=mat(0xd8d0b8,.7),eye=new T.MeshBasicMaterial({color:0xff3a1a,fog:false});
const part=(geo,m,x,y,z,p)=>mesh(geo,m,x,y,z,p||g);
const lg=s=>{const l=new T.Group();l.position.set(s*.15,.95,0);part(new T.CylinderGeometry(.11,.08,.95,7).translate(0,-.47,0),cl,0,0,0,l);part(new T.BoxGeometry(.17,.1,.3),stoneD,0,-.95,.06,l);g.add(l);return l},ll=lg(-1),rl=lg(1);
const body=new T.Group();g.add(body);part(new T.CylinderGeometry(.32,.25,.78,9),skin,0,1.32,0,body);part(new T.CylinderGeometry(.33,.33,.12,9),iron,0,.98,0,body);part(new T.CylinderGeometry(.27,.33,.3,9),cl,0,.8,0,body);
if(o.arm){for(const s of[-1,1])part(new T.SphereGeometry(.24,8,6),iron,s*.4,1.65,0,body).scale.set(1,.6,1);part(new T.CylinderGeometry(.34,.3,.4,9),iron,0,1.4,0,body)}
const hd=new T.Group();hd.position.y=1.88;body.add(hd);part(new T.SphereGeometry(.2,9,8),skin,0,0,0,hd);part(new T.BoxGeometry(.3,.06,.12),blk,0,.07,.16,hd);
for(const s of[-1,1]){part(new T.SphereGeometry(.045,6,5),eye,s*.075,.03,.18,hd);part(new T.ConeGeometry(.03,.16,5),hn,s*.08,-.1,.17,hd).rotation.x=PI;part(new T.ConeGeometry(.06,.34,5),hn,s*.14,.2,0,hd).rotation.z=-s*.5}
if(o.crown)part(new T.CylinderGeometry(.22,.24,.14,8),gold,0,.18,0,hd);
const arm=s=>{const a=new T.Group();a.position.set(s*.4,1.58,0);part(new T.CylinderGeometry(.08,.065,.7,6).translate(0,-.35,0),skin,0,0,0,a);body.add(a);return a},ra=arm(1),la=arm(-1);
let wp=null;const wg=glow(1.6,0,0xff2a10);
if(o.w==='s'){wp=new T.Group();const sh_=mesh(new T.CylinderGeometry(.03,.03,2.6,6),wood,0,0,0,wp);sh_.rotation.x=PI/2;mesh(new T.ConeGeometry(.08,.35,6),metal,0,0,1.45,wp).rotation.x=PI/2;wp.position.set(0,-.7,.5);ra.add(wp);wg.position.set(0,0,1.5);wp.add(wg)}
else if(o.w==='b'){wp=new T.Group();const bg=new T.TorusGeometry(.6,.025,5,16,PI);bg.rotateZ(-PI/2);bg.rotateY(-PI/2);mesh(bg,wood,0,0,0,wp);mesh(new T.CylinderGeometry(.006,.006,1.2,3),bone,0,0,-.0,wp);wp.position.set(0,-.7,.15);la.add(wp);wg.position.set(0,0,.2);wp.add(wg)}
else{wp=new T.Group();mesh(new T.CylinderGeometry(.09,.2,1.5,8),dkw,0,0,0,wp).position.y=.5;for(let i=0;i<8;i++){const a=i/8*PI*2;mesh(new T.ConeGeometry(.05,.22,4),metal,Math.cos(a)*.2,.9+.12*Math.sin(i*2),Math.sin(a)*.2,wp).rotation.set(Math.sin(a)*1.4,0,-Math.cos(a)*1.4)}wp.position.set(0,-.7,.2);wp.rotation.x=0;ra.add(wp);wg.position.set(0,1.3,0);wp.add(wg)}
g.scale.setScalar(k);
const bar=new T.Group(),bgM=new T.MeshBasicMaterial({color:0x120a08,transparent:true,opacity:.7,depthTest:false,fog:false}),fM=new T.MeshBasicMaterial({color:0xe03a2a,depthTest:false,fog:false}),b1=mesh(new T.PlaneGeometry(1,.1).translate(.5,0,0),bgM,-.5,0,0,bar),b2=mesh(new T.PlaneGeometry(.98,.07).translate(.49,0,0),fM,-.49,0,.001,bar);b1.renderOrder=20;b2.renderOrder=21;bar.position.y=2.55*k+.3;g.add(bar);
g.visible=false;G.add(sh(g));
// Every mesh geometry created by yak() belongs exclusively to this model. Sprite geometry and shared world materials/textures are not owned.
const ownedGeometries=new Set();g.traverse(o=>{if(o.isMesh)ownedGeometries.add(o.geometry)});const ownedMaterials=[skin,cl,hn,eye,bgM,fM,wg.material];
return{g,ll,rl,ra,la,hd,wp,wg,skin,cl,bar,b2,eye,ownedGeometries,ownedMaterials}}
const ST_={g:{sk:0x3b4a6b,cl:0x5a1a14,w:'s',k:1.05,hp:70,spd:4.3,hr:.9,hc:1.2},a:{sk:0x4a3f6b,cl:0x2a1a30,w:'b',k:1,hp:45,spd:0,hr:.8,hc:1.2},c:{sk:0x5a2a3a,cl:0x1a1a1a,w:'c',k:1.6,arm:1,crown:1,hp:280,spd:3.7,hr:1.5,hc:1.9}};
const EN=[];
function mkE(k,th,r,lth,lr){const d=ST_[k],y=yak({sk:d.sk,cl:d.cl,w:d.w,k:d.k,arm:d.arm,crown:d.crown}),[sx,sz]=A(r,th),[lx,lz]=lth==null?[sx,sz]:A(lr,lth);
const e=Object.assign({k,m:y,hp:d.hp,mx:d.hp,spd:d.spd,hr:d.hr,hc:d.hc,x:sx,z:sz,y:H(sx,sz),sx,sz,lx,lz,st:'hid',t:0,cd:0,fl:0,ph:rb(0,6),n:0,dl:0,dx:0,dz:0,face:0},{});EN.push(e);return e}
const CF=[];CF.push(PI*.2,-PI*.2,PI*.62,-PI*.62);
let CAP=null,platformsBuilt=false;
function disposeYak(m){m.g.parent&&m.g.parent.remove(m.g);for(const g of m.ownedGeometries)g.dispose();for(const material of m.ownedMaterials)material.dispose()}
function buildEnemies(){for(const e of EN)disposeYak(e.m);EN.length=0;
const gs=[[PI*.2,50,PI*.13,20],[-PI*.2,50,-PI*.13,22],[PI*.62,50,PI*.72,22],[-PI*.62,50,-PI*.72,20]];gs.forEach((q,i)=>{const e=mkE('g',q[0],q[1],q[2],q[3]);e.dl=i*.4});
for(const s of[-1,1]){const e=mkE('a',s*PI*.42,52);e.dl=1.7+(s>0?.4:0);e.cd=rb(1,2)}
if(!platformsBuilt){for(const s of[-1,1]){const[lx,lz]=A(52,s*PI*.42),g=new T.Group();mesh(new T.BoxGeometry(4.2,.7,4.2),stoneD,0,-.15,0,g);mesh(new T.BoxGeometry(4.6,.25,4.6),stone,0,.2,0,g);for(const q of[-1,1])mesh(new T.CylinderGeometry(.06,.07,2.4,5),dkw,q*1.9,1.2,1.9,g);FLG.push(mesh(bnG,bnM,-1.9,2.3,1.9,g));put(g,lx,lz,.1);g.rotation.y=Math.atan2(CX-lx,CZ-lz);const gl=glow(1.8,.5,0xff7a2a);gl.position.set(1.9,2.5,1.9);g.add(gl)}platformsBuilt=true}
CAP=mkE('c',0,53,.02,17);CAP.dl=0;for(const e of EN){G.add(e.m.g);e.m.g.visible=false}}
buildEnemies();

/* ---- Projectiles, telegraph ring ---- */
const arrG=new T.Group();{mesh(new T.CylinderGeometry(.012,.012,.9,4).rotateX(PI/2),wood,0,0,0,arrG);mesh(new T.ConeGeometry(.03,.14,5).rotateX(PI/2),metal,0,0,.52,arrG);mesh(new T.PlaneGeometry(.06,.16),redB,0,0,-.4,arrG)}
const AW=[];for(let i=0;i<16;i++){const g=arrG.clone();g.visible=false;G.add(g);AW.push({g,on:false,x:0,y:0,z:0,vx:0,vy:0,vz:0,own:0,life:0,dmg:0})}
const ringM=new T.Mesh(new T.RingGeometry(.92,1,44).rotateX(-PI/2),addM(0xff3a1a,.8));ringM.visible=false;G.add(ringM);
const lineM=new T.Mesh(new T.PlaneGeometry(1.6,1).rotateX(-PI/2).translate(0,0,.5),addM(0xff3a1a,.35));lineM.visible=false;G.add(lineM);

/* ---- Maharshi Vishwamitra, Lakshman, Sita ---- */
const VM=human({cl:0xd9892a,sw:0xc2631a,hr:0xc9c9c9}),LK=human({cl:0xe9e0c8,sw:0x2a6a9a,hr:0x1a1008}),SF=human({cl:0xe8c24a,sw:0xc2335a,hr:0x120a06});
{const b=new T.Mesh(new T.ConeGeometry(.1,.55,8),mat(0xeeeeee,1));b.rotation.x=PI;b.position.set(0,.185,.1);VM.up.add(b);mesh(new T.CylinderGeometry(.03,.03,1.7,6),wood,.34,.85,.12,VM.g);
const ha=glow(1.1,.3,0xffd978);ha.position.set(0,.6,-.02);VM.up.add(ha);mesh(new T.CylinderGeometry(.025,.025,1.5,6),wood,-.34,.8,.05,LK.g);
const lb=new T.Mesh(new T.CylinderGeometry(.04,.04,.9,6),metal);lb.position.set(.12,.4,-.2);lb.rotation.z=.3;LK.up.add(lb);
const cr=new T.Mesh(new T.ConeGeometry(.08,.16,8),mat(0xf1c232,.4,{metalness:.5}));cr.position.set(0,.78,0);SF.up.add(cr);
const br=new T.Mesh(new T.CylinderGeometry(.035,.02,.55,6),mat(0x120a06,1));br.position.set(0,.3,-.17);SF.up.add(br)}
for(const h of[VM,LK,SF]){G.add(sh(h.g));h.g.visible=false}

/* ---- First-person khadga + dhanush ---- */
const swd=new T.Group();{mesh(new T.BoxGeometry(.06,.95,.014),edge,0,.55,0,swd);mesh(new T.BoxGeometry(.04,.95,.016),metal,0,.55,0,swd);mesh(new T.BoxGeometry(.3,.05,.06),gold,0,.07,0,swd);mesh(new T.CylinderGeometry(.025,.025,.22,6),leather,0,-.07,0,swd);mesh(new T.SphereGeometry(.04,6,5),gold,0,-.19,0,swd);swd.position.set(.38,-.5,-.65);swd.rotation.set(.45,0,-.3);swd.visible=false;cam.add(swd)}
const bw=new T.Group(),bwArr=new T.Group();{const bg=new T.TorusGeometry(.5,.022,6,18,PI);bg.rotateZ(-PI/2);bg.rotateY(PI/2);mesh(bg,wood,0,0,0,bw);mesh(new T.CylinderGeometry(.004,.004,1,3),bone,0,0,.0,bw);mesh(new T.CylinderGeometry(.01,.01,.8,4).rotateX(PI/2),wood,0,0,-.05,bwArr);mesh(new T.ConeGeometry(.025,.12,5).rotateX(-PI/2),metal,0,0,-.5,bwArr);bwArr.position.set(0,0,.1);bw.add(bwArr);bw.position.set(-.18,-.28,-.7);bw.visible=false;cam.add(bw)}
sc.add(cam);

/* ---- HUD / overlays ---- */
const hitE=$('m15hit'),hpF=$('m15h'),bsF=$('m15f'),bsB=$('m15bs');
const PL={hp:100,arw:30,sw:0,sh:0,dn:false,draw:0,iv:0,hit:0};

/* ---- Mission state ---- */
const M={on:false,step:0,t:0,walked:0,lx:0,lz:0,u:0,sg:4,fin:0,kills:0,dead:false,sealed:false,wave:0,tt:0,fl:[0,0,0],hint:0,aw:0,hw:0};
const SL=['','1/5 Maharshi se milo','2/5 Yaksha Ghati','3/5 Ghati ke andar','4/5 Yaksha dasta','5/5 Yaksha Senapati','Poora ✅'];
const ASEC=['m2p','m3p','m4p','m5p','m6p','m7p','m8p','m8v','m9p','m10p','m10b','m11p','m12p','m12b','m12z','m12d','m13p','m13b','m13d','m14p','m14b'];
const lock=()=>{if(!isTouch)try{cv.requestPointerLock()}catch(e){}},clamp01=x=>Math.max(0,Math.min(1,x));
function faceTo(h,a,dt){let e=a-h.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));h.g.rotation.y+=e*Math.min(1,dt*8)}
function walkTo(h,x,z,spd,dt){const g=h.g,dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz);let mv=false;
if(d>.06){const k=Math.min(d,spd*dt)/d;g.position.x+=dx*k;g.position.z+=dz*k;mv=true;faceTo(h,Math.atan2(dx,dz),dt)}
g.position.y=H(g.position.x,g.position.z)+(mv?Math.abs(Math.sin(M.t*7))*.03:0);const s_=mv?Math.sin(M.t*7)*.5:0;h.ra.rotation.x=s_;h.la.rotation.x=-s_;return mv}
const alive=e=>e.st!=='hid'&&e.st!=='dead'&&e.st!=='fall';
function setHp(){hpF.style.width=PL.hp+'%';$('m15a').textContent=PL.arw}
let fightEpoch=0;
function fightTimeout(fn,ms){const epoch=fightEpoch;return missionTimeout(()=>{if(epoch===fightEpoch)fn()},ms)}
function resetFight(){fightEpoch++;PL.touchOwner=null;PL.hp=100;PL.arw=30;PL.sw=0;PL.dn=false;PL.draw=0;PL.iv=0;PL.hit=0;hitE.style.opacity=0;M.kills=0;M.wave=0;M.sealed=false;M.dead=false;M.tt=0;M.aw=0;M.hw=0;M.cw=0;M.cf=0;M.shk=0;
buildEnemies();for(const r of RF){r.m.visible=false;if(r.col){const i=cols.indexOf(r.col);if(i>=0)cols.splice(i,1);r.col=null}r.t=0;r.sk=0}
for(const p of PK){p.on=true;p.g.visible=true}ringM.visible=false;lineM.visible=false;for(const a of AW){a.on=false;a.g.visible=false}bsB.style.display='none';$('m15lose').style.display='none';setHp()}
function reset(){M.step=1;M.walked=0;M.u=0;M.fin=0;M.hint=0;M.fl=[0,0,0];M.sg=4;ip=0;resetFight();
P.x=X0-.5;P.z=PZ15(X0)+1.5;P.vx=P.vz=0;yaw=-PI/2;pitch=0;
const a=at(4);VM.g.position.set(a.x,H(a.x,a.z),a.z);VM.g.rotation.y=PI/2;VM.g.visible=true;
for(const[h,o]of[[SF,-1.5],[LK,1.5]]){h.g.position.set(X0-6,H(X0-6,PZ15(X0)+o),PZ15(X0)+o);h.g.visible=true;h.g.rotation.y=PI/2}}
function start(){for(const m of[M5,M6,M7,M8,M9,M10,M11,M12,M13,M14])m.stop();M.on=true;reset();
for(const i of ASEC)$(i).style.display='none';$('m15p').style.display='';$('m15b').style.display='none';
missionTimeout(()=>say('📜 Mission 15 · Ambush of the Yakshas','Tataka ke <b>Yaksha scouts</b> ko <b>Yaksha Ghati</b> mein dekha gaya hai — Tataka ki gufa ke <b>purab mein, 450 kadam se bhi zyada</b> door. Woh hamare marg ki khabar Tataka tak pahunchate hain. Un scouts ko rokna hoga. Pehle Maharshi se milo.',15000),400)}
function stop(){fightEpoch++;PL.touchOwner=null;M.on=false;M.step=0;M.sealed=false;for(const r of RF){if(r.col){const j=cols.indexOf(r.col);if(j>=0)cols.splice(j,1);r.col=null}r.t=r.sk=0;r.m.visible=false}for(const a of AW){a.on=false;a.g.visible=false}PL.hit=0;hitE.style.opacity=0;for(const i of['m15p','m15b','m15d','m15e'])$(i).style.display='none';bsB.style.display='none';ringM.visible=false;lineM.visible=false;VM.g.visible=LK.g.visible=SF.g.visible=false;swd.visible=bw.visible=false;for(const e of EN)e.m.g.visible=false}
function finish(){M.step=6;M.fin=0;blip(784,1568);fightTimeout(()=>blip(1046,1568),400);fightTimeout(()=>blip(1318,1976),800);bsB.style.display='none';
say(VN,'Shabaash, Ram! Tataka ka poora <b>Yaksha dasta</b> aur unka senapati gir gaya. Ab Tataka ko hamari khabar nahi milegi — par uska krodh jaag chuka hai. Agle charan mein uska samna hoga.',13000);
markMissionComplete(15);fightTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m15x').textContent=M.kills;$('m15win').style.display='flex'},5200)}
function lose(){if(M.dead)return;M.dead=true;cancelInput();PL.sw=PL.sh=0;blip(200,60);fightTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m15lose').style.display='flex'},900)}

/* ---- Combat ---- */
function hurt(n){if(!M.on||M.dead||M.step<4||M.step>5||PL.iv>0||PL.hp<=0)return;PL.hp=Math.max(0,PL.hp-n);PL.iv=.4;PL.hit=1;blip(150,70);setHp();if(PL.hp<=0)lose()}
function dmgE(e,n,kx,kz,kb){if(!alive(e))return;e.hp-=n;e.fl=.28;blip(260,130);if(e.k!=='a'&&e.st!=='leap'){e.x+=kx*kb;e.z+=kz*kb}
if(e.hp<=0){e.st='fall';e.t=0;e.m.wg.material.opacity=0;M.kills++;blip(400,120);toast(e.k==='c'?'💀 Yaksha Senapati gir gaya!':'💀 Yaksha gira — '+Math.min(6,M.kills)+'/6');if(e.k==='c'){bsB.style.display='none';ringM.visible=false;lineM.visible=false}}}
function doSlash(){const fx=-Math.sin(yaw),fz=-Math.cos(yaw);for(const e of EN){if(!alive(e)||e.st==='leap')continue;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d<3.4+e.hr*.5&&(dx*fx+dz*fz)/Math.max(d,.01)>.25&&Math.abs(e.y-(P.y-1.7))<2.4)dmgE(e,e.k==='c'?30:36,fx,fz,e.k==='c'?.3:1)}}
function slash(){if(!M.on||M.dead||M.step<3||M.step>5||PL.sw>0||PL.dn)return;PL.sw=.001;PL.sh=0;blip(190,95)}
function bowDown(){if(!M.on||M.dead||M.step<3||M.step>5||PL.sw>0)return;if(PL.arw<=0){toast('🏹 Tir khatam — khadga se ladho ya tarkash dhoondho');return}PL.dn=true}
function bowUp(){if(!PL.dn)return;PL.dn=false;const f=PL.draw;PL.draw=0;if(f>.2&&PL.arw>0)shoot(f)}
function newArrow(){for(const a of AW)if(!a.on)return a;return AW[0]}
function shoot(f){PL.arw--;setHp();const cp=Math.cos(pitch),fx=-Math.sin(yaw)*cp,fy=Math.sin(pitch),fz=-Math.cos(yaw)*cp,sp=50+30*f,ox=P.x+fx*.7,oy=P.y-.2,oz=P.z+fz*.7;let dx=fx,dy=fy,dz=fz,bd=.985;
for(const e of EN){if(!alive(e))continue;const tx=e.x-ox,ty=e.y+e.hc-oy,tz=e.z-oz,d=Math.hypot(tx,ty,tz),dot=(tx*fx+ty*fy+tz*fz)/d;if(dot>bd&&d<95){bd=dot;const t=d/sp;dx=tx;dy=ty+.5*9*t*t;dz=tz}}
const l=Math.hypot(dx,dy,dz),a=newArrow();a.on=true;a.own=0;a.x=ox;a.y=oy;a.z=oz;a.vx=dx/l*sp;a.vy=dy/l*sp;a.vz=dz/l*sp;a.life=3;a.dmg=22+34*f;a.g.visible=true;blip(520,880)}
function eArrow(e){const ox=e.x,oy=e.y+1.7,oz=e.z,tx=P.x+P.vx*.35,ty=P.y-.7,tz=P.z+P.vz*.35,d=Math.hypot(tx-ox,ty-oy,tz-oz),sp=36,t=d/sp,l=d,a=newArrow();a.on=true;a.own=1;a.x=ox;a.y=oy;a.z=oz;a.vx=(tx-ox)/l*sp;a.vy=(ty-oy+.5*6*t*t)/l*sp;a.vz=(tz-oz)/l*sp;a.life=4;a.dmg=11;a.g.visible=true;blip(300,420)}
function updArrows(dt){for(const a of AW){if(!a.on)continue;a.life-=dt;const g=a.own?6:9,n=Math.ceil(Math.hypot(a.vx,a.vy,a.vz)*dt/.7);let dead=a.life<=0;
for(let i=0;i<n&&!dead;i++){const q=dt/n;a.x+=a.vx*q;a.y+=a.vy*q;a.z+=a.vz*q;a.vy-=g*q;
if(a.y<H(a.x,a.z)){dead=true;break}
if(a.own){if(Math.hypot(a.x-P.x,a.z-P.z)<.7&&Math.abs(a.y-(P.y-.7))<1.2){hurt(a.dmg);dead=true}}
else for(const e of EN){if(!alive(e)||e.st==='leap')continue;if(Math.hypot(a.x-e.x,a.z-e.z)<e.hr*.75&&a.y>e.y-.2&&a.y<e.y+e.hc*2+.4){dmgE(e,a.dmg,a.vx*.01,a.vz*.01,.3);dead=true;break}}}
a.g.position.set(a.x,a.y,a.z);a.g.rotation.order='YXZ';a.g.rotation.y=Math.atan2(a.vx,a.vz);a.g.rotation.x=-Math.atan2(a.vy,Math.hypot(a.vx,a.vz));if(dead){a.on=false;a.g.visible=false}}}

/* ---- Enemy AI ---- */
function colPush(e,r){for(const c of CM){const ax=e.x-c[0],az=e.z-c[1],rr=c[2]+r,d2=ax*ax+az*az;if(d2<rr*rr){const d=Math.sqrt(d2)||.001;e.x=c[0]+ax/d*rr;e.z=c[1]+az/d*rr}}}
function pose(e,dt,mv){const m=e.m;e.ph+=dt*(mv?e.spd*1.6:0);const s=mv?Math.sin(e.ph)*.7:0;m.ll.rotation.x=s;m.rl.rotation.x=-s;if(e.st!=='wind'&&e.st!=='rec'&&e.st!=='draw'&&e.st!=='charge'){m.ra.rotation.x=-s*.6-(e.k==='g'?.7:.3);if(e.k!=='a')m.la.rotation.x=s*.6}}
function updE(e,dt){const m=e.m,d=ST_[e.k];
if(e.st==='hid'){if(M.wave&&M.tt>=e.dl&&(e.k==='c'?M.wave===2:M.wave===1)){e.st=e.k==='a'?'rise':'leap';e.t=0;m.g.visible=true;e.y0=e.y=H(e.sx,e.sz);if(e.k==='a')m.g.scale.setScalar(.01);else blip(180,320)}return}
if(e.fl>0){e.fl-=dt;const f=Math.max(0,e.fl)*3;m.skin.emissive.setRGB(f,f*.1,f*.1);m.cl.emissive.setRGB(f*.6,0,0)}
const dx=P.x-e.x,dz=P.z-e.z,dist=Math.hypot(dx,dz),ang=Math.atan2(dx,dz);
if(e.st==='dead'){e.t+=dt;if(e.t>7){m.g.visible=false}return}
if(e.st==='fall'){e.t+=dt;const k=Math.min(1,e.t/.7);m.g.rotation.x=-k*PI/2;m.g.position.y=e.y+(1-k)*.2-k*.15*(e.k==='c'?1.5:1);m.bar.visible=false;m.wg.material.opacity=0;if(k>=1)e.st='dead';return}
m.bar.visible=true;m.b2.scale.x=Math.max(.001,e.hp/e.mx);m.bar.rotation.y=Math.atan2(P.x-e.x,P.z-e.z)-m.g.rotation.y;
if(e.st==='leap'){e.t+=dt;const T_=e.k==='c'?1.4:1.1,k=Math.min(1,e.t/T_);e.x=e.sx+(e.lx-e.sx)*k;e.z=e.sz+(e.lz-e.sz)*k;const y1=H(e.lx,e.lz);e.y=e.y0+(y1-e.y0)*k;m.g.position.set(e.x,e.y+Math.sin(PI*k)*(e.k==='c'?9:6.5),e.z);m.g.rotation.y=ang;m.ra.rotation.x=-2.2;m.la.rotation.x=-2.2;
if(k>=1){e.x=e.lx;e.z=e.lz;e.y=y1;e.st='chase';e.cd=.5;blip(110,60);if(e.k==='c'){toast('🔥 Yaksha Senapati kood pada!');say('Yaksha Senapati','<b>Hahaha!</b> Manushya-putron! Tataka-maa ke kshetra mein kadam rakhne ka dand — <b>mrityu!</b>',7000);bsB.style.display='';}}return}
if(e.st==='rise'){e.t+=dt;const k=Math.min(1,e.t/.7);m.g.scale.setScalar(k*d.k);m.g.position.set(e.x,e.y,e.z);m.g.rotation.y=ang;if(k>=1){e.st='idle';e.t=0;toast('🏹 Upar chattaanon par Yaksha dhanurdhari! Dhanush (E) se maaro')}return}
if(e.k==='a'){if(dist>90){m.g.position.set(e.x,e.y,e.z);return}
m.g.rotation.y+=((()=>{let q=ang-m.g.rotation.y;return Math.atan2(Math.sin(q),Math.cos(q))})())*Math.min(1,dt*6);
if(e.st==='idle'){e.t+=dt;m.la.rotation.x=-.4;m.ra.rotation.x=-.3;if(e.t>=e.cd){e.st='draw';e.t=0}}
else if(e.st==='draw'){e.t+=dt;m.la.rotation.x=-PI/2+.15;m.ra.rotation.x=-PI/2+.1-Math.min(1,e.t/.9)*.2;m.wg.material.opacity=.4+.5*Math.min(1,e.t/.9);if(e.t>=.9){eArrow(e);e.st='idle';e.t=0;e.cd=rb(1.6,3);m.wg.material.opacity=0}}
m.g.position.set(e.x,e.y,e.z);return}
/* ground enemies: grunt + senapati */
let mv=false;const sp=e.spd;
if(e.st==='chase'){m.g.rotation.y+=((()=>{let q=ang-m.g.rotation.y;return Math.atan2(Math.sin(q),Math.cos(q))})())*Math.min(1,dt*7);e.cd-=dt;const rng=e.k==='c'?3.6:2.1;
if(dist>rng*.9){e.x+=dx/dist*sp*dt;e.z+=dz/dist*sp*dt;mv=true}
else if(e.cd<=0){e.n++;
// An exactly overlapping player/NPC has no direction vector. Use the
// current finite visual heading instead of injecting NaN into the scene.
const dirX=dist>0?dx/dist:Math.sin(m.g.rotation.y),dirZ=dist>0?dz/dist:Math.cos(m.g.rotation.y);
if(e.k==='c'&&e.n%3===0){e.st='charge';e.t=0;e.dx=dirX;e.dz=dirZ;blip(120,200);toast('⚠ Senapati dahaad raha hai — side mein hato!')}else{e.st='wind';e.t=0;e.dx=dirX;e.dz=dirZ}}}
else if(e.st==='wind'){e.t+=dt;const WT=e.k==='c'?1.05:.55,k=Math.min(1,e.t/WT);m.ra.rotation.x=-.5-k*2.1;m.wg.material.opacity=.3+.6*k;m.g.rotation.y+=((()=>{let q=ang-m.g.rotation.y;return Math.atan2(Math.sin(q),Math.cos(q))})())*Math.min(1,dt*(e.k==='c'?2:4));
if(e.k==='c'){ringM.visible=true;const r=4.2*k;ringM.scale.set(r,1,r);ringM.position.set(e.x,H(e.x,e.z)+.15,e.z)}
if(e.t>=WT){m.wg.material.opacity=0;ringM.visible=false;m.ra.rotation.x=.4;
if(e.k==='c'){blip(90,40);if(dist<4.5)hurt(22);M.shk=.5}else if(dist<2.8&&(dx*Math.sin(m.g.rotation.y)+dz*Math.cos(m.g.rotation.y))/Math.max(dist,.01)>.2)hurt(12);e.st='rec';e.t=0}}
else if(e.st==='charge'){e.t+=dt;if(e.t<.8){m.g.position.y=e.y-.15*Math.sin(Math.min(1,e.t/.8)*PI);m.ra.rotation.x=-1;lineM.visible=true;lineM.position.set(e.x,H(e.x,e.z)+.15,e.z);lineM.rotation.y=Math.atan2(e.dx,e.dz);lineM.scale.set(1,1,14)}
else{lineM.visible=false;const q=dt*11;e.x+=e.dx*q;e.z+=e.dz*q;mv=true;if(Math.hypot(P.x-e.x,P.z-e.z)<2.3&&!e.hitc){e.hitc=1;hurt(18)}if(e.t>1.5){e.hitc=0;e.st='rec';e.t=0;e.dl2=1}}}
else if(e.st==='rec'){e.t+=dt;const RT=e.dl2?1.3:e.k==='c'?.9:.8;m.ra.rotation.x=.4-Math.min(1,e.t/RT)*.9;if(e.t>=RT){e.dl2=0;e.hitc=0;e.st='chase';e.cd=e.k==='c'?.5:.35}}
colPush(e,e.hr*.5);
e.y=H(e.x,e.z);m.g.position.set(e.x,e.y,e.z);pose(e,dt,mv)}

/* ---- Lakshman (sahayak) ---- */
function updLK(dt){let tg=null,bd=1e9;for(const e of EN){if(!alive(e)||e.k==='a'||e.st==='leap')continue;const d=Math.hypot(e.x-LK.g.position.x,e.z-LK.g.position.z);if(d<bd){bd=d;tg=e}}
if(tg){const dd=Math.hypot(tg.x-LK.g.position.x,tg.z-LK.g.position.z);if(dd>2.8)walkTo(LK,tg.x,tg.z,5.2,dt);else{faceTo(LK,Math.atan2(tg.x-LK.g.position.x,tg.z-LK.g.position.z),dt);M.hw+=dt;LK.ra.rotation.x=-1.2+Math.sin(M.hw*14)*.7;if(M.hw>1.1){M.hw=0;dmgE(tg,tg.k==='c'?7:11,0,0,0)}}}
else walkTo(LK,P.x-3,P.z+2,5,dt)}

/* ---- Confine + tick ---- */
function confine(){if(P.x<960||P.z<2200)return;const r=Math.hypot(P.x-CX,P.z-CZ),pz=PZ15(P.x),d=Math.abs(P.z-pz),hw=11.5+60*(1-sm(960,1010,P.x)),inC=P.x<CX&&d<hw;if(r<43||inC)return;
const eC=r-43,eD=P.x<CX?d-hw:1e9;if(eC<=eD){const k=43/r;P.x=CX+(P.x-CX)*k;P.z=CZ+(P.z-CZ)*k}else P.z=pz+(P.z>pz?1:-1)*hw}
function seal(){M.sealed=true;blip(70,30);toast('🪨 Ghati ka dwar chattaanon se band ho gaya!');RF.forEach((r,i)=>{r.t=-i*.12;r.sk=0;r.col=[r.x,r.z,r.s*.95];cols.push(r.col)})}
function unseal(){M.sealed=false;for(const r of RF){if(r.col){const i=cols.indexOf(r.col);if(i>=0)cols.splice(i,1);r.col=null}r.sk=.001}}
function ambush(){M.step=4;M.wave=1;M.tt=0;M.kills=0;seal();blip(110,260);
const k=LK.g.position;if(k.x<1062){k.x=P.x-3;k.z=P.z+2}
say('Yaksha','<b>MARO! Manushya ghus aaye!</b> — Tataka-maa ke naam par, ek bhi zinda na jaaye!',6500);
fightTimeout(()=>say(VN,'<b>Sambhalo, Ram!</b> Yeh ambush hai — chattaanon ke peeche se Yaksha kood rahe hain! <b>Khadga</b>: F / Space / click · <b>Dhanush</b>: E dabaye rakho, chhodo. Upar ke dhanurdhari ko tir se maaro. Lakshman tumhare saath hain!',12000),2200)}
function tick(dt){if(P.z>2200)confine();
for(const r of RF){if(M.sealed&&r.t<1){r.t+=dt/.55;if(r.t>0){r.m.visible=true;const k=Math.min(1,r.t);r.m.position.set(r.x,r.y+(1-k)*(1-k)*34,r.z);r.m.rotation.set(k*.8,k*2,0)}}
else if(r.sk>0){r.sk+=dt/3;r.m.position.y=r.y-r.sk*r.s*1.6;if(r.sk>=1){r.m.visible=false;r.sk=0}}}
if(!M.on)return;const s=M.step;M.tt+=dt;
if(PL.iv>0)PL.iv-=dt;PL.hit=Math.max(0,PL.hit-dt*1.8);hitE.style.opacity=PL.hit*.85;
if(M.shk>0){M.shk-=dt;yaw+=Math.sin(M.t*60)*M.shk*.012}
const sp=prog();
if(s===1){if(Math.hypot(P.x-VM.g.position.x,P.z-VM.g.position.z)<4.5){M.step=2;M.lx=P.x;M.lz=P.z;M.walked=0;blip(500,800);
say(VN,'Jai Shri Ram, Ram! Tataka ke <b>Yaksha scouts</b> ek sookhe ghati-marg se hamari khabar le jaate hain — <b>Yaksha Ghati</b>, purab mein, <b>450 kadam se bhi zyada</b> door. Har 50 kadam par patthar milega. Mere peeche aao; Sita aur Lakshman saath hain. Hathiyar taiyaar rakho: <b>khadga</b> (F / Space / click), <b>dhanush</b> (E dabaye rakho, chhodo).',17000)}}
else if(s===2){const d=Math.hypot(P.x-M.lx,P.z-M.lz);if(d<30)M.walked+=d;M.lx=P.x;M.lz=P.z;M.u=clamp01(sp/sGate);
if(M.u>.3&&!M.fl[0]){M.fl[0]=1;toast('🌄 Zameen laal-bhuri hoti ja rahi hai…')}
if(M.u>.62&&!M.fl[1]){M.fl[1]=1;toast('🪶 Door aasmaan mein giddh mandra rahe hain')}
if(M.u>.88&&!M.fl[2]){M.fl[2]=1;toast('🥁 Hawa mein nagaade jaisi gadgadahat…')}
if(P.x>1004){M.step=3;blip(523,1046);say(VN,'Yahi hai <b>Yaksha Ghati</b>, Ram. Hawa mein bhay ka gandh hai — Tataka ke guptchar yahin kahin hain. Main aur Sita yahin rukte hain; <b>Lakshman</b> tumhare saath jaayenge. Andar <b>chaukanne</b> rehna.',13000)}}
else if(s===3){if(Math.hypot(P.x-CX,P.z-CZ)<41)ambush()}
else if(s===4){if(!M.dead&&M.kills>=6&&!M.cw){M.cw=1;fightTimeout(()=>{if(M.dead||M.step!==4)return;M.step=5;M.wave=2;M.tt=0;say(VN,'Pehla dasta gir gaya, par neeche se <b>bhaari kadmon</b> ki awaaz aa rahi hai — yeh unka <b>Senapati</b> hai! Uski gada ke vaar se bacho, Ram; jab woh dahaade to side mein hato!',11000)},1800)}}
else if(s===5){if(!M.dead&&(CAP.st==='dead'||CAP.st==='fall')){if(!M.cf){M.cf=1;fightTimeout(()=>{if(M.dead||M.step!==5)return;finish();unseal()},1600)}}}
else if(s===6){M.fin+=dt}
/* combat input timers */
if(PL.sw>0){PL.sw+=dt/.4;if(!PL.sh&&PL.sw>.35){PL.sh=1;doSlash()}if(PL.sw>=1)PL.sw=0}
if(PL.dn)PL.draw=Math.min(1,PL.draw+dt/.8);
if(s>=4&&s<=5&&!M.dead){for(const e of EN)updE(e,dt);updArrows(dt);updLK(dt);
for(const p of PK)if(p.on&&Math.hypot(P.x-p.x,P.z-p.z)<1.8){if(p.k==='h'&&PL.hp<100){p.on=false;p.g.visible=false;PL.hp=Math.min(100,PL.hp+40);blip(660,990);toast('🏺 Soma-rasa: +40 shakti')}else if(p.k==='a'){p.on=false;p.g.visible=false;PL.arw+=12;blip(660,990);toast('🏹 Tarkash: +12 tir')}setHp()}}
else if(s>=4&&s<=6){for(const e of EN)if(e.st==='fall'||e.st==='dead')updE(e,dt);updArrows(dt)}
ui(dt)}
function ui(dt){const s=M.step,a=$('oa');$('m15b').style.display=s>=2?'':'none';if(isTouch){const f=s>=3&&s<=5&&!M.dead;$('m15d').style.display=f?'':'none';$('m15e').style.display=f?'':'none'}setNavText('m15k',String(Math.floor(M.walked/FT)));setNavText('m15v',Math.min(6,M.kills)+'/6');
setNavText('m15s',s===2?'2/5 Yaksha Ghati '+Math.max(0,Math.ceil((sGate-PT[Math.min(ip,PT.length-1)].s)/FT))+' kadam':SL[s]);
if(s===5&&CAP)bsF.style.width=Math.max(0,CAP.hp/CAP.mx*100)+'%';
if(s>=6){a.style.display='none';setNavText('og','✅ Mission 15 poora');setNavText('od','');return}
let tg,lb;if(s===1){tg=[VM.g.position.x,VM.g.position.z];lb='Maharshi'}else if(s===2){tg=[1030,PZ15(1030)];lb='Yaksha Ghati'}else if(s===3){tg=[CX,CZ];lb='Ghati ke andar'}else{a.style.display='none';setNavText('og',s===4?'⚔ Yaksha dasta:':'👹 Senapati:');setNavText('od',s===4?(6-Math.min(6,M.kills))+' bache':CAP.hp>0?Math.max(1,Math.ceil(CAP.hp/CAP.mx*100))+'%':'0%');return}
const dx=tg[0]-P.x,dz=tg[1]-P.z,d=Math.hypot(dx,dz);setNavText('og',lb+':');setNavText('od',s===2?Math.ceil(d/FT)+' kadam':Math.round(d)+' m');a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`}
function sf(){return 1}

/* ---- Anim: environment + first-person weapons + followers ---- */
const HAZE2=new T.Color(0x6a3a30),DUSK=new T.Color(0x3a2220),vu=[];{const vg=new T.BufferGeometry();vg.setAttribute('position',new T.BufferAttribute(new Float32Array([-1.6,0,-.3,0,0,.6,0,0,-.5,1.6,0,-.3,0,0,.6,0,0,-.5]),3));const vm=new T.MeshBasicMaterial({color:0x0a0806,side:T.DoubleSide,fog:false});for(let i=0;i<6;i++){const m=new T.Mesh(vg,vm);m.frustumCulled=false;G.add(m);vu.push({m,r:rb(18,40),h:rb(26,40),p:rb(0,6.28),v:rb(.2,.4)})}}
const DN=70,dA=new Float32Array(DN*3),dO=Array.from({length:DN},()=>[rb(0,28),rb(0,12),rb(0,28),rb(.3,1.2)]),dG=new T.BufferGeometry();dG.setAttribute('position',new T.BufferAttribute(dA,3));
const dust=new T.Points(dG,new T.PointsMaterial({color:0xe6a878,size:.16,map:glowW,transparent:true,opacity:.55,depthWrite:false}));dust.frustumCulled=false;G.add(dust);
const wrap=(v,m)=>((v%m)+m)%m;
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),addM(0xff5a3a,.2));bm.visible=false;G.add(bm);
const birdGroundY=H(CX,CZ);
function anim(t,dt){const zone=P.x>300&&P.z>2200;G.visible=zone;if(!zone){swd.visible=bw.visible=false;return}
const on=M.on,k=sm(850,1070,P.x),near=1-sm(10,80,Math.hypot(P.x-CX,P.z-CZ));
if(k>.002){sc.background.lerp(HAZE2,k*.5);sc.fog.color.copy(sc.background);sc.fog.density*=1+.35*k}
FLG.forEach((f,i)=>f.rotation.y=Math.sin(t*3+i)*.3);
for(const q of FL){const fl=.85+.15*Math.sin(t*11+q.p)+.08*Math.sin(t*23+q.p*2);if(q.f)q.f.scale.set(fl,1.1-.2*Math.sin(t*9+q.p),fl);if(q.f2)q.f2.scale.set(fl,1.05-.2*Math.sin(t*13+q.p),fl);if(q.gl)q.gl.material.opacity=(q.g?.35:.5)*fl}
const nearC=Math.hypot(P.x-CX,P.z-CZ)<120;emL.visible=nearC;emL.intensity=1.2+.3*Math.sin(t*9)+.15*Math.sin(t*17);
if(RUNE)RUNE.opacity=.55+.3*Math.sin(t*2.2);
for(const p of PK)if(p.on){p.g.rotation.y=t*1.2;p.g.children[p.g.children.length-1].material.opacity=.4+.2*Math.sin(t*4)}
for(const v of vu){const q=v.p+t*v.v;v.m.position.set(CX+Math.cos(q)*v.r,birdGroundY+v.h+Math.sin(t*.9+v.p)*1.5,CZ+Math.sin(q)*v.r);v.m.rotation.set(0,-q+PI/2,Math.sin(t*5+v.p)*.35)}
if(P.x>600){for(let i=0;i<DN;i++){const o=dO[i];dA[i*3]=P.x-14+wrap(o[0]+t*o[3]-(P.x-14),28);dA[i*3+1]=P.y-1.8+wrap(o[1]+t*.25,12);dA[i*3+2]=P.z-14+wrap(o[2]+t*o[3]*.6-(P.z-14),28)}dG.attributes.position.needsUpdate=true}
bm.material.opacity=.14+.08*Math.sin(t*3);
const fight=on&&M.step>=3&&M.step<=5&&!M.dead;swd.visible=fight&&!PL.dn;bw.visible=fight&&PL.dn;
if(swd.visible){const u=PL.sw>0?Math.min(1,PL.sw):0,k2=Math.sin(u*PI);swd.rotation.set(.45-k2*1.9,k2*.5,-.3+k2*1.1);swd.position.set(.38-k2*.25,-.5+k2*.12,-.65-k2*.15)}
if(bw.visible){const d=PL.draw;bwArr.position.z=.1+d*.45;bw.position.set(-.18,-.28+Math.sin(t*20)*.002*d,-.7)}
if(!on)return;const s=M.step;M.t=t;
if(s===1){faceTo(VM,Math.atan2(P.x-VM.g.position.x,P.z-VM.g.position.z),dt);for(const[h,o]of[[SF,-1.5],[LK,1.5]])walkTo(h,Math.min(P.x-8,X0-6),PZ15(X0)+o,3,dt)}
else if(s===2||s===3){const spp=PT[Math.min(ip,PT.length-1)].s;const tg=Math.min(sGate-6,spp+8);M.sg+=(tg-M.sg)*Math.min(1,dt*2.5);const v=at(M.sg);walkTo(VM,v.x,v.z,s===3?3.4:40,dt);
const hv=at(Math.min(sGate-12,Math.max(0,spp-14))),lv=at(Math.max(0,spp-6));walkTo(SF,hv.x,hv.z+2,s===3?3.6:5.5,dt);walkTo(LK,lv.x,lv.z-2,5.5,dt)}
else{const v=at(sGate-6),w=at(sGate-12);walkTo(VM,v.x,v.z,3.4,dt);walkTo(SF,w.x,w.z+2,3.4,dt);if(s===6)walkTo(LK,P.x-3,P.z+2,4,dt)}}
$('m15re').onclick=()=>{resetFight();M.step=3;P.x=1020;P.z=PZ15(1020);P.vx=P.vz=0;yaw=-PI/2;pitch=0;LK.g.position.set(1012,H(1012,PZ15(1012)),PZ15(1012)+2);$('m15lose').style.display='none';lock();fightTimeout(()=>say(VN,'Dubara saans lo, Ram — aur is baar chaukanne rehna. Ambush ke baad <b>Soma kalash</b> aur <b>tarkash</b> andar shivir mein rakhe hain.',9000),400)};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.repeat)return;if(e.code==='KeyF'||e.code==='Space')slash();else if(e.code==='KeyE')bowDown()});
addEventListener('keyup',e=>{if(e.code==='KeyE'&&PL.touchOwner==null)bowUp()});
cv.addEventListener('contextmenu',e=>e.preventDefault());cv.addEventListener('mousedown',e=>{if(e.button===0&&document.pointerLockElement===cv)slash();else if(e.button===2&&document.pointerLockElement===cv)bowDown()});addEventListener('mouseup',e=>{if(e.button===2&&PL.touchOwner==null)bowUp()});
function cancelInput(){PL.touchOwner=null;PL.dn=false;PL.draw=0}
const tb=(id,dn,up)=>{const b=$(id),owns=e=>Array.from(e.changedTouches).some(t=>t.identifier===PL.touchOwner);b.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();if(!up){dn();return}if(PL.touchOwner!=null||PL.dn||!e.changedTouches.length)return;dn();if(PL.dn)PL.touchOwner=e.changedTouches[0].identifier},{passive:false});if(up){b.addEventListener('touchend',e=>{e.preventDefault();if(PL.touchOwner==null||!owns(e))return;PL.touchOwner=null;up()},{passive:false});b.addEventListener('touchcancel',e=>{if(PL.touchOwner!=null&&owns(e))cancelInput()})}};
tb('m15d',slash);tb('m15e',bowDown,bowUp);
return{tick,anim,start,stop,cancelInput,sf,rd:()=>false,dbg:()=>({M,PL,EN,PK,RF,PT,L,sGate,at,CX,CZ,VM,LK,SF,resetFight,ambush,finish})}
}catch(e){console.error('Mission 15 load error',e);return{tick(){},anim(){},start(){},stop(){},sf:()=>1,rd:()=>false}}})();

