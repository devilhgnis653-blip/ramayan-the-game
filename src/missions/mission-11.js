/* ======== Mission 11: Crossing the Sarayu (Kewat ka bela, tez dhaara, Dhaara Dwar, bhanwar aur bahte lakde) ======== */
const M11=(()=>{
const {mat,sh,human}=M4,{say,toast,blip}=MM,WY=SH-.5,PI=Math.PI;
const M={on:false,step:0,rd:false,gi:0,pen:0,cd:0,t:0};
const R={x:RX+4.5,z:SZ+17,h:.5,vx:0,vz:0,rl:0};
const G=[[RX-1.5,SZ+6],[RX-3.2,SZ-3.5],[RX+2.2,SZ-12.5],[RX-3.2,SZ-21]],LD=[RX-4.6,SZ-28.5],KP=[RX+8.3,SZ+17.2],WP=[[RX+.8,SZ+.5],[RX-1.2,SZ-8],[RX+.5,SZ-17]],WR=3;
const rs=(()=>{let s=1111;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const wood=mat(0x8a6a3a,.9),dark=mat(0x4a3626,1),bam=mat(0xb9a24a,.85),saf=mat(0xe8791a,.9,{side:T.DoubleSide}),rope=mat(0xc9a35a,1),thatch=mat(0x9a8440,1);
const put=(g,x,z,y=0)=>{g.position.set(x,H(x,z)+y,z);sc.add(sh(g));return g};
const mesh=(geo,m,x,y,z,p)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
const prof=x=>.5+.5*(1-Math.min(1,Math.abs(x-RX)/5.5)),cur=t=>2+.4*Math.sin(t*.6);
/* ---- bela (raft): bans ke gathe, rassi, mast, jhanda, laalten + Maharshi aur Lakshman ---- */
const RG=new T.Group();
for(let i=0;i<7;i++)mesh(new T.CylinderGeometry(.16,.16,3.6,8).rotateX(PI/2),i%2?bam:wood,-1.02+i*.34,.16,0,RG);
for(const z of[-1.1,1.1]){mesh(new T.BoxGeometry(2.5,.08,.14),dark,0,.36,z,RG);for(const x of[-1.05,1.05])mesh(new T.TorusGeometry(.18,.025,5,10).rotateX(PI/2),rope,x,.3,z,RG)}
mesh(new T.CylinderGeometry(.04,.05,2.4,6),wood,0,1.5,-1.55,RG);
{const f=new T.Mesh(new T.PlaneGeometry(.9,.55).translate(.45,0,0),saf);f.position.set(0,2.45,-1.55);RG.add(f);RG.userData.fl=f}
mesh(new T.SphereGeometry(.1,8,6),mat(0xffd24a,.4,{emissive:0xff9a20,emissiveIntensity:.8}),.9,.8,-1.3,RG);
const mk=(o,x,z)=>{const h=human(o);h.g.rotation.y=PI;h.g.position.set(x,.3,z);RG.add(h.g);return h};
const vm=mk({cl:0xd9892a,sw:0xc2631a,hr:0xc9c9c9},-.75,.55),lk=mk({cl:0xe9e0c8,sw:0x2a6a9a,hr:0x1a1008},.75,.25);
{const b=new T.Mesh(new T.ConeGeometry(.1,.55,8),mat(0xeeeeee,1));b.rotation.x=PI;b.position.set(0,.56-.14-.275+.04,.1);vm.up.add(b);const bw=new T.Mesh(new T.CylinderGeometry(.025,.025,1.5,6),wood);bw.position.set(.28,.2,.1);lk.up.add(bw)}
sc.add(sh(RG));
/* ---- Sita + Lakshman: Ram (player) ke peeche ~10 kadam chalte hain, beech-beech mein paas aate hain ---- */
const mkS=()=>{const h=human({cl:0xe8c24a,sw:0xc2335a,hr:0x120a06});const cr=new T.Mesh(new T.ConeGeometry(.08,.16,8),mat(0xf1c232,.4,{metalness:.5}));cr.position.set(0,.78,0);h.up.add(cr);const br=new T.Mesh(new T.CylinderGeometry(.035,.02,.55,6),mat(0x120a06,1));br.position.set(0,.3,-.17);h.up.add(br);const pl=new T.Mesh(new T.PlaneGeometry(.5,.6),mat(0xe8791a,.9,{side:T.DoubleSide}));pl.position.set(0,.2,-.12);h.up.add(pl);return h};
const sv=mkS();sv.g.rotation.y=PI;sv.g.position.set(.7,.3,.95);RG.add(sv.g);
const SF=mkS(),LF=human({cl:0xe9e0c8,sw:0x2a6a9a,hr:0x1a1008});
{const bw=new T.Mesh(new T.CylinderGeometry(.025,.025,1.5,6),wood);bw.position.set(.28,.2,-.1);LF.up.add(bw)}
SF.g.visible=LF.g.visible=false;sc.add(sh(SF.g));sc.add(sh(LF.g));
const TR=[],trailLengths=[],FS={s:2.6,l:5.2,t:0,lx:0,lz:0};
function at(d){const n=TR.length;for(let i=0;i<n-1;i++){const p=TR[i],q=TR[i+1],L=trailLengths[i]??(trailLengths[i]=Math.hypot(q.x-p.x,q.z-p.z));if(d<=L||i===n-2){const k=L>0?Math.min(1,d/L):0;return{x:p.x+(q.x-p.x)*k,z:p.z+(q.z-p.z)*k}}d-=L}return TR[0]}
function upd(h,sd,dt){const p=at(sd),a=at(Math.max(0,sd-1)),g=h.g,mv=Math.hypot(p.x-g.position.x,p.z-g.position.z)>.004;
const ang=mv?Math.atan2(a.x-p.x,a.z-p.z):Math.atan2(P.x-p.x,P.z-p.z);let e=ang-g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));g.rotation.y+=e*Math.min(1,dt*8);
const sw=mv?Math.sin(FS.t*7)*.5:0;h.ra.rotation.x=sw;h.la.rotation.x=-sw;g.position.set(p.x,H(p.x,p.z)+(mv?Math.abs(Math.sin(FS.t*7))*.03:0),p.z)}
function resetTrail(dx,dz){trailLengths.length=0;TR.length=0;for(let i=0;i<=24;i++)TR.push({x:P.x+dx*i*2.5,z:P.z+dz*i*2.5});FS.s=2.6;FS.l=5.2;FS.lx=P.x;FS.lz=P.z;FS.t=0;SF.g.position.set(P.x+dx*2.6,0,P.z+dz*2.6);LF.g.position.set(P.x+dx*5.2,0,P.z+dz*5.2)}
function foll(dt){if(M.rd||TR.length<2){FS.lx=P.x;FS.lz=P.z;SF.g.visible=LF.g.visible=false;return}
const d=Math.hypot(P.x-FS.lx,P.z-FS.lz);FS.lx=P.x;FS.lz=P.z;FS.t+=dt;
trailLengths.length=0;TR[0].x=P.x;TR[0].z=P.z;if(Math.hypot(TR[1].x-P.x,TR[1].z-P.z)>.25){TR.unshift({x:P.x,z:P.z});if(TR.length>320)TR.pop()}
const cl=FS.t%17>11,Ds=cl?2.4:7,v=4+d/Math.max(dt,.001)*1.25;FS.s+=d;FS.l+=d;
if(FS.s>Ds)FS.s=Math.max(Ds,FS.s-v*dt);const Dl=FS.s+Ds;if(FS.l>Dl)FS.l=Math.max(Dl,FS.l-v*dt);FS.l=Math.max(FS.l,FS.s+1.8);
SF.g.visible=LF.g.visible=M.step>=1;upd(SF,FS.s,dt);upd(LF,FS.l,dt)}
/* ---- Naav Ghat: jetty, kutir, Kewat, sign ---- */
{const j=new T.Group();mesh(new T.BoxGeometry(1.8,.14,5.4),wood,0,.1,0,j);for(const z of[-2.4,2.4])for(const x of[-.8,.8])mesh(new T.CylinderGeometry(.07,.07,1.1,6),dark,x,-.2,z,j);put(j,RX+7.6,SZ+17.4,.05)}
{const k=new T.Group();mesh(new T.BoxGeometry(2.8,1.9,2.4),mat(0xb89a68,.95),0,.95,0,k);mesh(new T.ConeGeometry(2.4,1.3,4).rotateY(PI/4),thatch,0,2.55,0,k);put(k,RX+12.6,SZ+21.5);cols.push([RX+12.6,SZ+21.5,1.9])}
const kw=human({cl:0xcdbf9c,sw:0x8a6a3a,hr:0x1a1008});{const pl=new T.Mesh(new T.CylinderGeometry(.03,.03,2.4,6),wood);pl.position.set(0,-.4,.06);kw.ra.add(pl)}
put(kw.g,KP[0],KP[1]);kw.g.rotation.y=-PI/2;
sign(RX+9.6,SZ+20.6,'NAAV GHAT');
/* ---- Paar Ghat: west bank pier + torana ---- */
{const p=new T.Group();mesh(new T.BoxGeometry(3,.14,2.6),wood,0,.1,0,p);put(p,RX-7.2,SZ-28.5,.05);
const g=new T.Group();for(const s of[-1,1])mesh(new T.CylinderGeometry(.13,.16,3.6,8),wood,s*3,1.8,0,g);mesh(new T.BoxGeometry(6.4,.24,.24),wood,0,3.6,0,g);
for(let i=0;i<15;i++)mesh(new T.SphereGeometry(.13,8,6),mat(i%2?0xe8791a:0xf1c232,.8),-2.8+i*.4,3.35-.2*Math.sin(i/14*PI),0,g);
const bt=cvs(256,64,c=>{c.fillStyle='#7a5a3a';c.fillRect(0,0,256,64);c.fillStyle='#f3e6c8';c.font='bold 30px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('PAAR GHAT',128,34)});bt.wrapS=bt.wrapT=T.ClampToEdgeWrapping;
mesh(new T.BoxGeometry(2.8,.6,.08),new T.MeshStandardMaterial({map:bt,roughness:.9}),0,3.95,0,g);put(g,RX-9.4,SZ-28.5);g.rotation.y=PI/2}
/* ---- Dhaara Dwar (4 gates), bhanwar (whirlpools), bahte lakde, jhaag ---- */
const gm=c=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide});
const GT=G.map((p,i)=>{const g=new T.Group();for(const s of[-1,1])mesh(new T.CylinderGeometry(.1,.13,3,8),wood,s*1.8,1.1,0,g);mesh(new T.BoxGeometry(3.9,.14,.14),wood,0,2.55,0,g);
for(let k=0;k<9;k++)mesh(new T.SphereGeometry(.12,8,6),mat(k%2?0xe8791a:0xf1c232,.8),-1.6+k*.4,2.35-.18*Math.sin(k/8*PI),0,g);
const gl=mesh(new T.CylinderGeometry(1.9,1.9,22,14,1,true),gm(0xffd24a),0,11,0,g);g.position.set(p[0],WY,p[1]);sc.add(g);return{g,gl}});
const spT=cvs(128,128,c=>{c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=4;for(let a=0;a<4;a++){c.beginPath();for(let r=4;r<62;r+=2){const q=r*.17+a*1.571;c.lineTo(64+Math.cos(q)*r,64+Math.sin(q)*r)}c.stroke()}});spT.wrapS=spT.wrapT=T.ClampToEdgeWrapping;
const WH=WP.map(p=>{const m=new T.Mesh(new T.PlaneGeometry(WR*2,WR*2).rotateX(-PI/2),new T.MeshBasicMaterial({map:spT,transparent:true,opacity:.75,depthWrite:false}));m.position.set(p[0],WY+.04,p[1]);sc.add(m);return m});
const LG=[],lgm=mat(0x5a3d22,1);for(let i=0;i<6;i++){const m=new T.Mesh(new T.CylinderGeometry(.22,.26,2.8,8).rotateZ(PI/2),lgm);m.rotation.y=rb(-.5,.5);sc.add(sh(m));LG.push({g:m,x:RX+rb(-4,4),z:SZ+rb(-30,26),r:rb(0,6)})}
const FM=[],fmm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.4,depthWrite:false});for(let i=0;i<46;i++){const m=new T.Mesh(new T.PlaneGeometry(.12,rb(.8,1.8)).rotateX(-PI/2),fmm);m.position.set(RX+rb(-5,5),WY+.05,SZ+rb(-34,34));sc.add(m);FM.push(m)}
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),gm(0xffd24a));bm.visible=false;sc.add(bm);
const lock=()=>{if(!isTouch)try{cv.requestPointerLock()}catch(e){}},d2=a=>Math.hypot(P.x-a[0],P.z-a[1]);
const SL=['','1/4 Kewat se milo','2/4 Bele par chadho','',''];
function reset(){R.x=RX+4.5;R.z=SZ+17;R.h=.5;R.vx=R.vz=0;R.rl=0;M.step=1;M.gi=0;M.pen=0;M.cd=0;M.rd=false}
function start(){M5.stop();M6.stop();M7.stop();M8.stop();M9.stop();M10.stop();M.on=true;reset();resetTrail(1,0);
for(const i of['m2p','m3p','m4p','m5p','m6p','m7p','m8p','m8v','m9p','m10p','m10b'])$(i).style.display='none';$('m11p').style.display='';
missionTimeout(()=>say('📜 Mission 11 · Crossing the Sarayu','Maharshi Vishwamitra ke saath Siddhashrama ka marg Sarayu ke us paar se hai. <b>NAAV GHAT</b> par nauka-chalak <b>Kewat</b> se milo, phir <b>bele</b> par chadhkar tez dhaara mein <b>4 Dhaara Dwar</b> paar karo aur <b>PAAR GHAT</b> pahuncho. Sita aur Lakshman tumhare peeche-peeche chalenge.',13000),400)}
function stop(){M.on=false;M.step=0;M.rd=false;$('m11p').style.display='none';bm.visible=false;cam.rotation.z=0;SF.g.visible=LF.g.visible=false}
function finish(){M.step=5;M.rd=false;P.x=RX-8.4;P.z=SZ-29.5;P.vx=P.vz=0;yaw=PI/2;pitch=0;resetTrail(0,1);blip(784,1568);missionTimeout(()=>blip(1046,1568),400);
say('Maharshi Vishwamitra','Sadhu, Ram! Sarayu ki dhaar ne bhi tumhara sanyam dekha. Ab Siddhashrama ka marg khula hai — wahan <b>Bala aur Atibala</b> vidya milegi.',11000);
markMissionComplete(11);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m11x').textContent=M.pen;$('m11win').style.display='flex'},4800)}
function tick(dt){if(!M.on)return;foll(dt);const s=M.step;if(M.cd>0)M.cd-=dt;
if(s===1&&d2(KP)<4.5){M.step=2;blip(500,800);say('Kewat (Nishad)','Pranam, Rajkumar! Sarayu ki dhaar aaj tez hai, par Maharshi ka aadesh hai. Wo raha mera <b>bela</b> — chadho, <b>W</b> se pau chalao, <b>A/D</b> se mudo. Lakde aur <b>bhanwar</b> se bacho!',13000)}
else if(s===2&&d2([R.x,R.z])<4.5){M.step=3;M.rd=true;yaw=R.h;pitch=0;blip(523,1046);toast('🛶 Sita aur Lakshman bhi bele par! Pehla Dhaara Dwar')}
else if(s===3&&started&&!won){const t=M.t,fwd=Math.max(-1,Math.min(1,((K.KeyW||K.ArrowUp)?1:0)-(K.KeyS||K.ArrowDown?1:0)-jy)),str=Math.max(-1,Math.min(1,(K.KeyD?1:0)-(K.KeyA?1:0)+jx));
let dh=-str*dt*1.4;const c=cur(t)*prof(R.x),th=fwd>0?4.6:2.4;
const tvx=-Math.sin(R.h)*fwd*th,tvz=-c-Math.cos(R.h)*fwd*th,a=Math.min(1,dt*1.5);R.vx+=(tvx-R.vx)*a;R.vz+=(tvz-R.vz)*a;
for(const w of WP){const dx=w[0]-R.x,dz=w[1]-R.z,d=Math.hypot(dx,dz);if(d<WR&&d>.05){const k=(1-d/WR)*dt*1.2;R.vx+=(dx/d*2.2-dz/d*4.2)*k;R.vz+=(dz/d*2.2+dx/d*4.2)*k;dh+=k*1.6;if(M.cd<=0&&d<1.2){M.cd=1.5;toast('🌀 Bhanwar! Pau chalakar nikalo')}}}
for(const l of LG){const dx=R.x-l.x,dz=R.z-l.z,d=Math.hypot(dx,dz);if(d<1.7&&M.cd<=0){M.cd=1.2;M.pen++;R.vx+=dx/(d||1)*2.4;R.vz*=.3;blip(160,90);toast('🪵 Bahte lakde se takkar! ('+M.pen+')')}}
R.h+=dh;yaw+=dh;R.rl+=(-str*.07-R.rl)*Math.min(1,dt*3);R.x+=R.vx*dt;R.z+=R.vz*dt;
if(Math.abs(R.x-RX)>5){R.x=RX+Math.sign(R.x-RX)*5;R.vx*=-.25}
if(M.gi<4&&Math.hypot(R.x-G[M.gi][0],R.z-G[M.gi][1])<2.7){M.gi++;blip(660,990);toast(M.gi<4?'🏮 Dhaara Dwar '+M.gi+'/4 paar!':'🏮 Charon Dwar paar! Ab PAAR GHAT')}
if(M.gi>=4&&Math.hypot(R.x-LD[0],R.z-LD[1])<3.8)finish();
else if(R.z<SZ-33){const p=M.gi>0?G[M.gi-1]:[RX+4.5,SZ+17];R.x=p[0];R.z=p[1]+(M.gi>0?3:0);R.h=0;yaw=0;R.vx=R.vz=0;toast('🌊 Dhaara bahaa le gayi — pichhle dwar se dobara')}
// finish() has already dismounted and authored a shore spawn.
if(M.rd){P.x=R.x;P.z=R.z;P.vx=P.vz=0}}
$('m11s').textContent=M.step>=5?'Poora ✅':M.step===3?'3/4 Dhaara Dwar '+M.gi+'/4'+(M.gi>=4?' → PAAR GHAT':'')+' · 🪵'+M.pen:SL[M.step];
const a=$('oa');if(M.step>=5){$('og').textContent='✅ Mission 11 poora';$('od').textContent='';a.style.display='none';bm.visible=false;return}
const tg=s===1?KP:s===2?[R.x,R.z]:M.gi<4?G[M.gi]:LD,dx=tg[0]-P.x,dz=tg[1]-P.z;$('og').textContent=(s===1?'Kewat':s===2?'Bela':M.gi<4?'Dhaara Dwar':'PAAR GHAT')+':';$('od').textContent=Math.round(Math.hypot(dx,dz))+' m';
a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;bm.visible=true;bm.position.set(tg[0],WY+20,tg[1])}
function cam_(){if(!M.rd)return;cam.position.set(R.x,WY+1.55+Math.sin(M.t*1.7)*.04,R.z);cam.rotation.z=Math.sin(M.t*1.3)*.012+R.rl*.4}
function anim(t,dt){M.t=t;if(!M.on&&Math.hypot(P.x-SX,P.z-SZ)>90)return;
RG.position.set(R.x,WY+.08+Math.sin(t*1.9)*.035+(M.rd?Math.sin(t*3.1)*.012:0),R.z);RG.rotation.set(Math.sin(t*1.4)*.015,R.h,R.rl);RG.userData.fl.rotation.y=Math.sin(t*3)*.3;
const sw=Math.sin(t*1.6)*.03;vm.up.rotation.z=sw;lk.up.rotation.z=-sw;lk.g.visible=sv.g.visible=M.rd;sv.up.rotation.z=sw;kw.up.rotation.y=Math.sin(t*.8)*.2;
for(const l of LG){const c=cur(t)*prof(l.x);l.z-=c*dt*.9;l.x+=Math.sin(t*.5+l.r)*dt*.15;l.x=Math.max(RX-4.8,Math.min(RX+4.8,l.x));if(l.z<SZ-36){l.z=SZ+24+rb(0,8);l.x=RX+rb(-4,4)}l.g.position.set(l.x,WY+.05+Math.sin(t*2+l.r)*.04,l.z);l.g.rotation.z=Math.sin(t*1.3+l.r)*.1}
for(const f of FM){f.position.z-=cur(t)*prof(f.position.x)*dt*1.1;if(f.position.z<SZ-34)f.position.z=SZ+34}
for(const w of WH)w.rotation.y=-t*1.8;
GT.forEach((o,i)=>{const nx=M.on&&M.step===3&&i===M.gi,ps=M.on&&M.step>=3&&M.gi>i;o.gl.material.color.setHex(ps?0x44dd66:0xffd24a);o.gl.material.opacity=ps?.26:nx?.34+.12*Math.sin(t*4):.07});
bm.material.opacity=.16+.08*Math.sin(t*3)}
return{tick,anim,start,stop,cam:cam_,rd:()=>M.rd,vm}})();

