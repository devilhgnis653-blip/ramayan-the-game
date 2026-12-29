const T=THREE,$=id=>document.getElementById(id);
const isTouch='ontouchstart' in window||navigator.maxTouchPoints>0;
if(isTouch){$('ctl').textContent='Left stick = chalna (poora dabao = daudna) · Right side swipe = dekhna';$('hint').style.display='none'}
let seed=7;const R=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+(b-a)*R();
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const tx=z=>14*Math.sin(z*.03)+6*Math.sin(z*.07+1);
const base=(x,z)=>3.2*Math.sin(x*.025+1)*Math.cos(z*.02)+1.4*Math.sin(x*.08+z*.06)+.6*Math.sin(x*.21)*Math.sin(z*.19)+2.2*Math.sin(z*.035);
const AZ=-70,AX=tx(AZ)+17;/* Rishi Ashram (Mission 1) */
const H0=(x,z)=>{const d=Math.abs(x-tx(z));return base(x,z)*(.3+.7*sm(2,14,d))-.1*(1-sm(0,2.5,d))+.04*Math.sin(x*3.1)*Math.sin(z*2.7)};
const FH=H0(AX,AZ);
const YX=84,YZ=-105,YH=H0(YX,YZ);/* Ayodhya nagar (Mission 6) */
const KX=tx(-130)-28,KZ=-130,KH=H0(KX,KZ);/* Gurukul (Mission 2) */
const BZ=-162,BX=tx(BZ)+31,BH=H0(BX,BZ);/* Dhanurvidya Maidan (Mission 4) */
const SZ=-42,SX=tx(SZ)-42,RX=SX-15,SH=H0(SX,SZ);/* Sarayu tat (Mission 5) */
// Outside a blend's outer radius, the smoothstep is exactly one. Keep the
// authored arithmetic (including H1's blend roundoff), and use the original
// distance at all boundaries and nonfinite samples.
const radialBlend=(a,b,dx,dz)=>(Math.abs(dx)>b+1||Math.abs(dz)>b+1)&&Number.isFinite(dx)&&Number.isFinite(dz)?1:sm(a,b,Math.hypot(dx,dz));
const H1=(x,z)=>{const h=H0(x,z),k=radialBlend(9,16,x-AX,z-AZ),v=FH+(h-FH)*k;const w=KH+(v-KH)*radialBlend(15,22,x-KX,z-KZ);return BH+(w-BH)*radialBlend(19,26,x-BX,z-BZ)};
const H2=(x,z)=>{const h=H1(x,z),k=radialBlend(26,38,x-SX,z-SZ);return k>=1?h:SH+(h-SH)*k-1.5*(1-sm(3,8,Math.abs(x-RX)))*(1-k)};
const H3=(x,z)=>{const h=H2(x,z),k=radialBlend(40,50,x-YX,z-YZ);return k>=1?h:YH+(h-YH)*k};
const VZ=-100,VX=tx(VZ)-46,VH=H0(VX,VZ);/* Vashistha Gyan Mandap (Mission 7) */
const H4=(x,z)=>{const h=H3(x,z),k=radialBlend(16,24,x-VX,z-VZ);return k>=1?h:VH+(h-VH)*k};
const QZ=-20,QX=tx(QZ)+40,QH=H0(QX,QZ);/* Rajodyan shahi bagh (Mission 8) */
const H5=(x,z)=>{const h=H4(x,z),k=radialBlend(28,36,x-QX,z-QZ);return k>=1?h:QH+(h-QH)*k};
/* Mission 12: Siddhashrama marg + Tapovan (far west). FOOT = 1 kadam = 1.7 m (game ke walking-step sound ka gap). Tapovan baaki sabhi assets se 450 kadam (765 m) door. */
const FOOT=1.7,M12X=-925,M12Z=-95,M12XS=-88.4,M12ZS=-71.5,M12XE=M12X+25,WX0=M12X-60,M12H=H5(M12X,M12Z),M12PX=M12X+2,M12PZ=M12Z-18;
const PZ12=x=>{const u=Math.min(1,Math.max(0,(M12XS-x)/(M12XS-M12XE)));return M12ZS+(M12Z-M12ZS)*sm(0,1,u)+14*Math.sin(u*Math.PI*7)*sm(0,.06,u)*(1-sm(.94,1,u))};
/* Mission 13: Entering the Dark Forest (Tataka Vana, south). Dwar (GZ13) purane sabhi assets se 450+ kadam (FOOT=1.7 m) door; marg z=48 se shuru. */
const M13Z0=48,HZ13=1052,GZ13=828;
/* Mission 14: Tracking Tataka (Dandaka Seema, far south). Seema (GZ14) baaki sabhi purane assets se 450+ kadam (FOOT=1.7 m) door; marg ujde ashram (z=1052) se shuru. */
const GZ14=1915,LZ14=2330,M14ZE=2375;
const PX14=z=>150+26*Math.sin((z-1052)/95)*sm(1052,1180,z)+28*Math.sin((z-1915)/60)*sm(1915,1990,z);
const PX13=z=>{const u=sm(45,800,z);let x=14+136*u+9*Math.sin(z*.011)*sm(60,200,z)*(1-sm(700,800,z));if(z>828)x+=24*Math.sin((z-828)/34)*sm(828,870,z)*(1-sm(1030,1052,z));return x};
const HX13=PX13(HZ13),GX13=PX13(GZ13),M13H=H5(HX13,HZ13);
/* Mission 15: Ambush of the Yakshas (Yaksha Ghati, Tataka ki gufa ke purab mein). Ghati (M15AX) baaki sabhi purane assets se 450+ kadam (FOOT=1.7 m) door; marg gufa (x=190) se shuru. */
const M15AX=1110,PZ15=x=>2336-8*(1-sm(190,235,x))+64*sm(420,1000,x)+14*Math.sin(x/65)*sm(340,420,x)*(1-sm(1000,1060,x)),M15AZ=PZ15(M15AX),M15AH=H5(M15AX,M15AZ);
const W15=(x,z,r=Math.hypot(x-M15AX,z-M15AZ),d=Math.abs(z-PZ15(x)))=>{const o=Math.min(x<M15AX?Math.max(0,d-12):1e9,Math.max(0,r-44));return 17*sm(900,1000,x)*sm(0,14,o)*(1+.12*Math.sin(x*.31)*Math.cos(z*.27)+.08*Math.sin(x*.9+z*.7))};
const H15=(x,z,r=Math.hypot(x-M15AX,z-M15AZ),w=W15(x,z,r))=>{const h=H5(x,z),a=1-sm(36,48,r);return h+(M15AH+.15*Math.sin(x*.7)*Math.sin(z*.6)-h)*a+w};
const H=(x,z)=>{if(x>880&&z>2200)return H15(x,z);const h=H5(x,z);if(z>700){const d=Math.hypot(x-HX13,z-HZ13);return d<42?M13H+(h-M13H)*sm(22,38,d):h}if(x>-140)return h;const d=Math.hypot(x-M12X,z-M12Z);if(d>40)return h;const k=sm(25,38,d),y=M12H+(h-M12H)*k;return y-1.7*(1-sm(4.8,8.6,Math.hypot(x-M12PX,z-M12PZ)))*(1-k)};
// Authored terrain height is pure and immutable. Reuse only the exact last
// player coordinate, including during camera/rider sync; no coordinate rounding,
// interpolation, collision change or unbounded world-wide cache.
function createPlayerGroundSample(height){
 let ready=false,lastX,lastZ,lastHeight;
 return (x,z)=>{
  if(!ready||!Object.is(x,lastX)||!Object.is(z,lastZ)){
   lastHeight=height(x,z);lastX=x;lastZ=z;ready=true;
  }
  return lastHeight;
 }
}
const playerGround=createPlayerGroundSample(H);
// Keep a separate exact sample for objective markers so regular player ground
// reads never evict a stationary navigation target.
const objectiveGround=createPlayerGroundSample(H);
// Startup scenery keeps the same strict clearing boundary; avoid full distances only for remote finite axes.
const insideClearRadius=(r,dx,dz)=>(Math.abs(dx)>r+1||Math.abs(dz)>r+1)&&Number.isFinite(dx)&&Number.isFinite(dz)?false:Math.hypot(dx,dz)<r;
const inClear=(x,z)=>(x<-80&&x>-142&&Math.abs(z-PZ12(x))<3.8)||insideClearRadius(15,x-AX,z-AZ)||(Math.abs(z-AZ)<3&&x>tx(AZ)-1&&x<AX)||insideClearRadius(18,x-KX,z-KZ)||insideClearRadius(23,x-BX,z-BZ)||insideClearRadius(36,x-SX,z-SZ)||insideClearRadius(44,x-YX,z-YZ)||insideClearRadius(25,x-VX,z-VZ)||(Math.abs(z-VZ)<3.4&&x>VX&&x<tx(VZ)+1)||(Math.abs(z-YZ)<3.2&&x>tx(YZ)-1&&x<YX)||insideClearRadius(31,x-QX,z-QZ)||(Math.abs(z-QZ)<3.4&&x>tx(QZ)-1&&x<QX);
const GX=tx(-190),GZ=-190;

// The packaged Android WebView renders the same authored scene at a bounded
// pixel budget. Hosted browser/desktop rendering keeps the original cap.
function isPackagedAndroid(location,ua){
 return location.origin==='https://appassets.androidplatform.net'&&location.pathname==='/assets/index.html'&&/Android/i.test(ua);
}
function createRenderBudget(native,dpr){
 const cap=Math.min(dpr,native?1:1.5),levels=[cap,...(native?[.9,.8,.7,.65].filter(x=>x<cap):[])];
 let i=0,slow=0,fast=0,epoch=null;
 function reset(){slow=fast=0;epoch=null}
 function observe(seconds,mission){
  if(!native)return null;
  if(epoch!==mission){reset();epoch=mission;return null}
  // Hidden/resume gaps and very large startup/shader stalls are not sustained samples.
  if(!Number.isFinite(seconds)||seconds<=0||seconds>.25){slow=fast=0;return null}
  if(seconds>=.042){slow++;fast=0}
  else if(seconds<=.026){fast++;slow=0}
  else{slow=fast=0}
  if(slow>=90){slow=fast=0;if(i<levels.length-1)return levels[++i]}
  if(fast>=240){slow=fast=0;if(i>0)return levels[--i]}
  return null;
 }
 return{initial:cap,observe,reset};
}
const pixelBudget=createRenderBudget(isPackagedAndroid(location,navigator.userAgent),devicePixelRatio);
const rn=new T.WebGLRenderer({canvas:$('c'),antialias:!isTouch});
rn.setPixelRatio(pixelBudget.initial);
rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFSoftShadowMap;
rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=.95;rn.outputEncoding=T.sRGBEncoding;
const sc=new T.Scene(),FOG=0xa7b6ae;sc.background=new T.Color(FOG);sc.fog=new T.FogExp2(FOG,.017);
const cam=new T.PerspectiveCamera(70,1,.1,260);cam.rotation.order='YXZ';
sc.add(new T.HemisphereLight(0xdfe9e4,0x3a3a28,.9));
const sun=new T.DirectionalLight(0xfff0cf,1.15);sun.castShadow=true;
sun.shadow.mapSize.set(isTouch?1024:2048,isTouch?1024:2048);
Object.assign(sun.shadow.camera,{left:-50,right:50,top:50,bottom:-50,near:1,far:150});sun.shadow.bias=-.0006;
sc.add(sun,sun.target);

const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const U={value:0};
function wind(m,amp){m.userData.windAmplitude=amp;m.onBeforeCompile=s=>{s.uniforms.uT=U;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
float ph=instanceMatrix[3].x*.3+instanceMatrix[3].z*.2;
transformed.x+=sin(uT*1.5+ph+position.y*.5)*${amp}*position.y;
transformed.z+=cos(uT*1.2+ph)*${amp}*position.y;`)}}
function inst(g,m,items,fn,shadow){const im=new T.InstancedMesh(g,m,items.length),d=new T.Object3D(),c=new T.Color();
items.forEach((it,i)=>{d.position.set(0,0,0);d.rotation.set(0,0,0);d.scale.set(1,1,1);c.set(0xffffff);fn(it,d,c);d.updateMatrix();im.setMatrixAt(i,d.matrix);im.setColorAt(i,c)});
compactCollapsedInstances(T,im);im.frustumCulled=false;setStaticInstanceBounds(T,im,m.userData.windAmplitude||0);im.castShadow=!!shadow;im.receiveShadow=true;sc.add(im);return im}
function merge(gs){const p=[],u=[],n=[],ix=[];let o=0;for(const g of gs){p.push(...g.attributes.position.array);u.push(...g.attributes.uv.array);n.push(...g.attributes.normal.array);for(const k of g.index.array)ix.push(k+o);o+=g.attributes.position.count}
const m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(p,3));m.setAttribute('uv',new T.Float32BufferAttribute(u,2));m.setAttribute('normal',new T.Float32BufferAttribute(n,3));m.setIndex(ix);return m}

/* ---- Terrain (dirt trail + needles + moss) ---- */
const gt=cvs(256,256,(g,w,h)=>{g.fillStyle='#bdbdbd';g.fillRect(0,0,w,h);for(let i=0;i<2500;i++){const v=150+R()*100|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(R()*w,R()*h,1+R()*2,1+R()*2)}
for(let i=0;i<180;i++){g.strokeStyle=`rgb(${200+R()*55|0},${150+R()*60|0},${90+R()*50|0})`;g.beginPath();const x=R()*w,y=R()*h,a=R()*6.28;g.moveTo(x,y);g.lineTo(x+Math.cos(a)*7,y+Math.sin(a)*7);g.stroke()}});
gt.repeat.set(90,85);
{const gg=new T.PlaneGeometry(280,270,200,190);gg.rotateX(-Math.PI/2);gg.translate(0,0,-90);
{const P=gg.attributes.position,col=new Float32Array(P.count*3);
 // Plane rows share an immutable z; reuse only identical coordinates.
 const ashramTrail=tx(AZ);let colorRowZ,colorTrail,colorNoiseZ,colorGrainZ;
for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);P.setY(i,H(x,z));
if(i===0||!Object.is(z,colorRowZ)){colorRowZ=z;colorTrail=tx(z);colorNoiseZ=Math.sin(z*1.1);colorGrainZ=Math.sin(z*.37)}
const noise=Math.sin(x*1.3)*colorNoiseZ*.5,d=Math.abs(x-colorTrail)+noise,k0=Math.min(sm(1.6,3.4,d),x<-84?sm(1.6,3.4,Math.abs(z-PZ12(x))+noise):1),pd=Math.abs(z-AZ),k=(x>ashramTrail&&x<AX-6&&pd<1.9)?k0*sm(.9,1.9,pd):k0,n=.5+.5*Math.sin(x*.4)*colorGrainZ;
col[i*3]=.42*(1-k)+(.17+.07*n)*k;col[i*3+1]=.31*(1-k)+(.30+.1*n)*k;col[i*3+2]=.21*(1-k)+.11*k;const ay=1-radialBlend(36,48,x-YX,z-YZ);if(ay>0){col[i*3]+=(.46-col[i*3])*ay;col[i*3+1]+=(.40-col[i*3+1])*ay;col[i*3+2]+=(.24-col[i*3+2])*ay}}
gg.setAttribute('color',new T.BufferAttribute(col,3));gg.computeVertexNormals()}
addTerrainTiles(T,sc,gg,new T.MeshStandardMaterial({map:gt,vertexColors:true,roughness:.95}),'base');}

/* ---- Trees ---- */
const bark=cvs(64,128,(g,w,h)=>{g.fillStyle='#5a4636';g.fillRect(0,0,w,h);for(let i=0;i<160;i++){const v=40+R()*60|0;g.fillStyle=`rgba(${v},${v*.8|0},${v*.6|0},.55)`;g.fillRect(R()*w,0,1+R()*3,h)}});
bark.repeat.set(3,4);
const cols=new ColliderList(),trees=[];
for(let n=0;trees.length<650&&n<5000;n++){const x=rr(-132,132),z=rr(-218,36);
if(Math.abs(x-tx(z))<4.5||Math.hypot(x-GX,z-GZ)<10)continue;
// Keep every RNG draw and attempted-tree count; reuse the immutable clearing decision.
trees.push({x,z,h:rr(15,32),l:rr(.13,.2),clear:inClear(x,z)});if(!trees[trees.length-1].clear)cols.push([x,z,.3+trees[trees.length-1].h*.016+.15])}
for(let i=trees.length;i--;)if(trees[i].clear)trees.splice(i,1);
// Reuse each immutable terrain height across its trunk and four foliage tiers.
for(const t of trees)t.groundY=H(t.x,t.z);
const trunkG=new T.CylinderGeometry(.55,1,1,8);trunkG.translate(0,.5,0);
const coneG=new T.ConeGeometry(1,1,9);coneG.translate(0,.5,0);
inst(trunkG,new T.MeshStandardMaterial({map:bark,roughness:1}),trees,(t,d)=>{const r=.3+t.h*.016;d.position.set(t.x,t.groundY-.3,t.z);d.scale.set(r,t.h,r)},true);
const coneM=new T.MeshStandardMaterial({color:0xffffff,roughness:.95});wind(coneM,.03);
for(let i=0;i<4;i++)inst(coneG,coneM,trees,(t,d,c)=>{d.position.set(t.x,t.groundY+t.h*(.16+.19*i),t.z);d.scale.set(t.h*(.17-.03*i),t.h*(.4-.04*i),t.h*(.17-.03*i));d.rotation.y=t.x;c.setHSL(.37,.42,t.l+i*.012)},true);

/* ---- Ferns ---- */
const ft=cvs(128,128,(g,w,h)=>{g.strokeStyle='#2f6b22';g.lineWidth=3;g.beginPath();g.moveTo(w/2,h);g.lineTo(w/2,6);g.stroke();
for(let i=0;i<22;i++){const y=h-8-i*(h-16)/22,len=(w/2-6)*(1-i/26);for(const s of[-1,1]){g.strokeStyle=i%2?'#3f8a2c':'#4c9a34';g.lineWidth=3.2-i*.08;g.beginPath();g.moveTo(w/2,y);g.lineTo(w/2+s*len,y-len*.45);g.stroke()}}});
ft.wrapS=ft.wrapT=T.ClampToEdgeWrapping;
const fg=[];for(let i=0;i<6;i++){const g=new T.PlaneGeometry(.9,1.1);g.translate(0,.55,0);g.rotateX(-.75);g.rotateY(i*Math.PI/3+rr(0,.3));fg.push(g)}
const fernM=new T.MeshStandardMaterial({map:ft,alphaTest:.5,side:T.DoubleSide,roughness:.9});wind(fernM,.08);
const ferns=[];for(let n=0;ferns.length<2600&&n<9000;n++){const x=rr(-130,130),z=rr(-215,35),d=Math.abs(x-tx(z));if(d<2||(d>25&&R()>.5))continue;ferns.push({x,z,s:rr(.8,1.7)})}
inst(merge(fg),fernM,ferns,(f,d,c)=>{d.position.set(f.x,H(f.x,f.z)-.02,f.z);d.scale.setScalar(f.s);d.rotation.y=R()*6.28;c.setHSL(rr(.22,.34),.35,rr(.6,.9));if(inClear(f.x,f.z))d.scale.setScalar(0)});

/* ---- Bushes, rocks, roots, logs, flowers ---- */
const bushes=[];for(let n=0;bushes.length<220&&n<2000;n++){const x=rr(-125,125),z=rr(-215,35);if(Math.abs(x-tx(z))>2.8)bushes.push({x,z,s:rr(.6,1.4)})}
inst(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:0xffffff,roughness:1}),bushes,(b,d,c)=>{d.position.set(b.x,H(b.x,b.z)+.2,b.z);d.scale.set(b.s,b.s*.6,b.s);c.setHSL(.3,.4,rr(.12,.22));if(inClear(b.x,b.z))d.scale.setScalar(0)},true);
const rg=new T.DodecahedronGeometry(1,1),rp=rg.attributes.position;
for(let i=0;i<rp.count;i++){const k=1+.18*Math.sin(rp.getX(i)*5)*Math.cos(rp.getZ(i)*4+rp.getY(i)*3);rp.setXYZ(i,rp.getX(i)*k,rp.getY(i)*k*.7,rp.getZ(i)*k)}rg.computeVertexNormals();
const rocks=[];for(let i=0;i<170;i++){const z=rr(-215,35),near=R()<.35,x=near?tx(z)+rr(-6,6):rr(-125,125),d=Math.abs(x-tx(z));let s=rr(.2,1.1);if(d<1.5)s=rr(.12,.25);rocks.push({x,z,s});if(s>.6&&!inClear(x,z))cols.push([x,z,s*.9])}
inst(rg,new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),rocks,(r,d,c)=>{d.position.set(r.x,H(r.x,r.z)-r.s*.2,r.z);d.scale.set(r.s,r.s,r.s*rr(.8,1.2));d.rotation.y=R()*6;c.setHSL(.1,.05,rr(.3,.5));if(inClear(r.x,r.z))d.scale.setScalar(0)},true);
const roots=[];for(let i=0;i<80;i++){const z=rr(-195,5);roots.push({x:tx(z)+rr(-2.3,2.3),z})}
const rootG=new T.TorusGeometry(.5,.08,6,12,Math.PI);
inst(rootG,new T.MeshStandardMaterial({map:bark,roughness:1}),roots,(r,d)=>{d.position.set(r.x,H(r.x,r.z)-.03,r.z);d.scale.set(rr(1,2.2),rr(.5,1),1);d.rotation.y=R()*6.28},true);
const logs=[];for(let n=0;logs.length<28&&n<300;n++){const x=rr(-120,120),z=rr(-210,30);if(Math.abs(x-tx(z))<3.8)continue;
const len=rr(4,9),rad=rr(.35,.55),a=R()*6.28;logs.push({x,z,len,rad,a});
if(!inClear(x,z))for(let t=-len/2;t<=len/2;t+=.6)cols.push([x+Math.cos(a)*t,z-Math.sin(a)*t,rad*.9])}
const logG=new T.CylinderGeometry(1,1,1,10);logG.rotateZ(Math.PI/2);
const mossG=new T.CylinderGeometry(1.05,1.05,1,10,1,true,Math.PI/2-1.1,2.2);mossG.rotateZ(Math.PI/2);
// Paired meshes share immutable height and clearing classification.
for(const l of logs){l.ground=H(l.x,l.z);l.clear=inClear(l.x,l.z)}
const lf=(l,d)=>{d.position.set(l.x,l.ground+l.rad*.35,l.z);d.rotation.y=l.a;d.scale.set(l.len,l.rad,l.rad);if(l.clear)d.scale.setScalar(0)};
inst(logG,new T.MeshStandardMaterial({map:bark,roughness:1}),logs,lf,true);
inst(mossG,new T.MeshStandardMaterial({color:0x3f7a2e,roughness:1,side:T.DoubleSide}),logs,lf,false);
const fl=[];for(let c=0;c<90;c++){const z=rr(-210,30),x=tx(z)+rr(-30,30);if(Math.abs(x-tx(z))<2)continue;for(let k=0;k<5;k++)fl.push({x:x+rr(-1.5,1.5),z:z+rr(-1.5,1.5)})}
for(const f of fl){f.ground=H(f.x,f.z);f.clear=inClear(f.x,f.z)}
const stG=new T.CylinderGeometry(.01,.012,.3,4);stG.translate(0,.15,0);
inst(stG,new T.MeshStandardMaterial({color:0x3c7a2a}),fl,(f,d)=>{d.position.set(f.x,f.ground-.02,f.z);if(f.clear)d.scale.setScalar(0)});
inst(new T.SphereGeometry(.05,6,4),new T.MeshStandardMaterial({color:0xf4d03f,emissive:0x6b5300}),fl,(f,d)=>{d.position.set(f.x,f.ground+.3,f.z);if(f.clear)d.scale.setScalar(0)});

/* ---- Atmosphere: mist sprites + light shafts ---- */
const mt=cvs(128,128,g=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(235,242,238,.55)');gr.addColorStop(1,'rgba(235,242,238,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)});
const mist=[];for(let i=0;i<40;i++){const s=new T.Sprite(new T.SpriteMaterial({map:mt,transparent:true,opacity:.25,depthWrite:false}));const z=rr(-215,30),x=tx(z)+rr(-40,40);
s.scale.set(30,10,1);s.position.set(x,H(x,z)+rr(2,5),z);s.userData={x,i};sc.add(s);mist.push(s)}
const shaftM=new T.MeshBasicMaterial({color:0xfff2c8,transparent:true,opacity:.05,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
for(let i=0;i<14;i++){const z=-i*14-6,x=tx(z)+rr(-6,6),m=new T.Mesh(new T.CylinderGeometry(.4,3,26,12,1,true),shaftM);m.position.set(x,H(x,z)+12,z);m.rotation.set(-.3,0,-.5);sc.add(m)}

/* ---- Signs + goal beacon ---- */
function sign(x,z,txt){const g=new T.Group(),p=new T.Mesh(new T.BoxGeometry(.2,2.6,.2),new T.MeshStandardMaterial({map:bark,roughness:1}));p.position.y=1.3;
const bt=cvs(256,64,c=>{c.fillStyle='#7a5a3a';c.fillRect(0,0,256,64);c.fillStyle='#f3e6c8';c.font='bold 28px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,128,34)});
const b=new T.Mesh(new T.BoxGeometry(1.8,.45,.08),new T.MeshStandardMaterial({map:bt,roughness:.9}));b.position.set(0,2.2,.12);
p.castShadow=b.castShadow=true;g.add(p,b);g.position.set(x,H(x,z),z);sc.add(g);return g}
sign(tx(2)+2.5,2,'TRAILHEAD');
sign(GX,GZ,'LOOKOUT POINT');
const lamp=new T.Mesh(new T.SphereGeometry(.18,10,8),new T.MeshBasicMaterial({color:0xffd27a}));lamp.position.set(GX+.6,H(GX,GZ)+2.7,GZ);sc.add(lamp);
const pl=new T.PointLight(0xffc060,1.4,16);pl.position.copy(lamp.position);sc.add(pl);
const beam=new T.Mesh(new T.CylinderGeometry(.6,.6,60,12,1,true),new T.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.18,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));
beam.position.set(GX,H(GX,GZ)+30,GZ);sc.add(beam);

/* ---- Audio (procedural) ---- */
let AC,master,nb,muted=false;
function initAudio(){if(AC){AC.resume();return}
try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
master=AC.createGain();master.gain.value=.8;master.connect(AC.destination);
const len=AC.sampleRate*3;nb=AC.createBuffer(1,len,AC.sampleRate);const d=nb.getChannelData(0);let l=0;for(let i=0;i<len;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}
const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=420;
const wg=AC.createGain();wg.gain.value=.5;const lfo=AC.createOscillator();lfo.frequency.value=.12;const lg=AC.createGain();lg.gain.value=.25;lfo.connect(lg);lg.connect(wg.gain);lfo.start();
s.connect(f);f.connect(wg);wg.connect(master);s.start();
setInterval(()=>{if(Math.random()<.6)bird()},3500)}
function bird(){if(!AC||muted)return;const n=2+Math.random()*3|0,f0=2200+Math.random()*1800;
for(let i=0;i<n;i++){const t=AC.currentTime+i*.14,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*1.5,t+.08);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.1);o.connect(g);g.connect(master);o.start(t);o.stop(t+.12)}}
function step(run){if(!AC)return;const s=AC.createBufferSource();s.buffer=nb;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=700+Math.random()*300;
const g=AC.createGain(),t=AC.currentTime;g.gain.setValueAtTime(run?.9:.6,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*2,.16)}
function toggleMute(){muted=!muted;if(master)master.gain.value=muted?0:.8}

/* ---- Input ---- */
const K={};let yaw=0,pitch=0,started=false,drag=false,won=false,t0=0;
// All authored mission timers belong to a single run; switching/replaying invalidates callbacks.
let activeMission=0,missionEpoch=0,completedMission=0,saveMissionCompletion=()=>{};
const missionTimers=new Map();let missionTimerSerial=0,missionTimersPaused=false;
function armMissionTimer(id,r){const token=++r.token;r.due=performance.now()+r.remaining;r.handle=setTimeout(()=>{if(missionTimers.get(id)!==r||r.token!==token)return;missionTimers.delete(id);if(r.epoch===missionEpoch)r.fn()},r.remaining)}
function missionTimeout(fn,ms){const id=++missionTimerSerial,r={fn,remaining:ms,epoch:missionEpoch,handle:null,token:0,due:0};missionTimers.set(id,r);if(!missionTimersPaused)armMissionTimer(id,r);return id}
function cancelMissionTimeout(id){const r=missionTimers.get(id);if(r){clearTimeout(r.handle);r.token++;missionTimers.delete(id)}}
function cancelMissionTimers(){missionEpoch++;for(const id of missionTimers.keys())cancelMissionTimeout(id)}
function pauseMissionTimers(){if(missionTimersPaused)return;missionTimersPaused=true;const now=performance.now();for(const r of missionTimers.values()){r.remaining=Math.max(0,r.due-now);clearTimeout(r.handle);r.token++;r.handle=null}}
function resumeMissionTimers(){if(!missionTimersPaused)return;missionTimersPaused=false;for(const[id,r]of missionTimers)armMissionTimer(id,r)}
// The simulation loop is paused both when hidden and while graphics recover.
// Keep authored delayed actions and the visible clock on the same timeline,
// including overlapping interruptions, rather than resuming on the first exit.
const gameplayPauseReasons=new Set();let gameplayPausedAt=0;
function pauseGameplay(reason){
 if(gameplayPauseReasons.has(reason))return;
 if(!gameplayPauseReasons.size){gameplayPausedAt=performance.now();pauseMissionTimers()}
 gameplayPauseReasons.add(reason);
}
function resumeGameplay(reason){
 if(!gameplayPauseReasons.delete(reason)||gameplayPauseReasons.size)return;
 if(started)t0+=performance.now()-gameplayPausedAt;
 resumeMissionTimers();
}
function markMissionComplete(id){if(activeMission===id&&completedMission!==id){completedMission=id;saveMissionCompletion(id)}}
let SM=1;const SPDS=[1,2,5,10,15,20];
function setSpeed(m){SM=m;document.querySelectorAll('#spd button[data-m]').forEach(b=>b.classList.toggle('on',+b.dataset.m===m))}
document.querySelectorAll('#spd button[data-m]').forEach(b=>b.onclick=()=>{setSpeed(+b.dataset.m);b.blur()});setSpeed(1);
let AR=false;function setAuto(v){AR=v;const a=$('auto');a.classList.toggle('on',v);a.textContent='Auto-run: '+(v?'ON':'OFF')}
$('auto').onclick=function(){setAuto(!AR);this.blur()};
addEventListener('keydown',e=>{K[e.code]=1;if(e.code==='KeyM')toggleMute();if(e.code==='KeyR')setAuto(!AR);const di=['Digit1','Digit2','Digit3','Digit4','Digit5','Digit6'].indexOf(e.code);if(di>=0)setSpeed(SPDS[di]);if(e.code.startsWith('Arrow'))e.preventDefault()});
addEventListener('keyup',e=>K[e.code]=0);
const look=(dx,dy,s)=>{yaw-=dx*s;pitch=Math.max(-1.2,Math.min(1.2,pitch-dy*s))};
const cv=$('c');
cv.addEventListener('click',()=>{if(started&&!isTouch&&document.pointerLockElement!==cv){try{cv.requestPointerLock()}catch(e){}}});
addEventListener('mousemove',e=>{if(document.pointerLockElement===cv||drag)look(e.movementX,e.movementY,.0025)});
cv.addEventListener('mousedown',()=>drag=true);addEventListener('mouseup',()=>drag=false);
let jx=0,jy=0,jid=null,lid=null,lx=0,ly=0,jc={x:0,y:0};const jb=$('jb'),jk=$('jk');
function releaseWorldTouch(){jid=lid=null;jx=jy=0;jb.style.display='none';jk.style.transform=''}
function worldTouchAllowed(){return started&&!won&&!document.hidden&&!gameplayPauseReasons.size}
cv.addEventListener('touchstart',e=>{e.preventDefault();if(!worldTouchAllowed())return;for(const t of e.changedTouches){
if(t.identifier===jid||t.identifier===lid)continue;
if(t.clientX<innerWidth*.45){if(jid===null){jid=t.identifier;jc={x:t.clientX,y:t.clientY};jb.style.cssText=`display:block;left:${t.clientX}px;top:${t.clientY}px`}}
else if(lid===null){lid=t.identifier;lx=t.clientX;ly=t.clientY}}},{passive:false});
cv.addEventListener('touchmove',e=>{e.preventDefault();if(!worldTouchAllowed()){releaseWorldTouch();return}for(const t of e.changedTouches){
if(t.identifier===jid){let dx=(t.clientX-jc.x)/50,dy=(t.clientY-jc.y)/50;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}jx=dx;jy=dy;jk.style.transform=`translate(${dx*35}px,${dy*35}px)`}
else if(t.identifier===lid){look(t.clientX-lx,t.clientY-ly,.005);lx=t.clientX;ly=t.clientY}}},{passive:false});
const tend=e=>{for(const t of e.changedTouches){if(t.identifier===jid){jid=null;jx=jy=0;jb.style.display='none';jk.style.transform=''}if(t.identifier===lid)lid=null}};
cv.addEventListener('touchend',tend);cv.addEventListener('touchcancel',tend);

/* ---- Game loop ---- */
const P={x:tx(0),z:0,vx:0,vz:0,y:0};P.y=H(P.x,P.z)+1.7;
let bobT=0,stepAcc=0,clock=new T.Clock(),gt_=0;
function resetGame(){setAuto(false);P.x=tx(0);P.z=0;P.vx=P.vz=0;yaw=0;pitch=0;won=false;t0=performance.now()}
let touchViewportWidth=innerWidth,touchViewportHeight=innerHeight,viewportSized=false;
function resize(){const w=innerWidth,h=innerHeight,changed=w!==touchViewportWidth||h!==touchViewportHeight;
 // A duplicate viewport event has no new size or camera aspect. Avoid clearing
 // the drawing buffer and interrupting sustained mobile pixel-budget sampling.
 if(viewportSized&&!changed)return;
 if(changed){touchViewportWidth=w;touchViewportHeight=h;releaseWorldTouch()}
 pixelBudget.reset();rn.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();viewportSized=true
}
addEventListener('resize',resize);resize();
$('go').onclick=()=>{started=true;$('start').style.display='none';initAudio();t0=performance.now();if(!isTouch){try{cv.requestPointerLock()}catch(e){}}};
$('again').onclick=()=>{$('win').style.display='none';resetGame();if(!isTouch){try{cv.requestPointerLock()}catch(e){}}};
