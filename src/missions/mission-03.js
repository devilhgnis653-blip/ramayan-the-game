/* ======== MISSION 3 : Gurukul Basics (lakdi ki talwar ka sparring, Guru Vashistha ke neeche) ======== */
const M3=(()=>{
const mat=(c,r=.9,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r},o));
const KY=H(KX,KZ),CX=KX+7,CZ=KZ+9,RAD=3.3,GP=[KX-2,KZ+2],SP=[KX+7.4,KZ+4.8],CP=[CX,CZ],GN='Guru Vashistha',BC=[0xc0301a,0x2a6ad0,0x2a9a3a],GT=[1.6,1.2,.9],WT=[.9,.62,.42],RT=[1.6,1.35,1.15];
const wood=mat(0x8a6a3a,.9),dark=mat(0x4a3626,1),{say,toast,blip}=MM,dd=a=>Math.hypot(P.x-a[0],P.z-a[1]);
const sh=o=>{o.traverse(m=>{if(m.isMesh&&m.material.blending!==T.AdditiveBlending){m.castShadow=m.receiveShadow=true}});return o};
const put=(o,x,z,y=0)=>{o.position.set(KX+x,KY+y,KZ+z);sc.add(sh(o));return o};
const dhaal=()=>{const g=new T.Group(),d=new T.Mesh(new T.CylinderGeometry(.3,.3,.05,20).rotateX(Math.PI/2),mat(0xc9791a,.7)),r=new T.Mesh(new T.TorusGeometry(.3,.03,6,20),dark),b=new T.Mesh(new T.SphereGeometry(.07,8,6),mat(0xd8b050,.4,{metalness:.6}));b.position.z=.04;g.add(d,r,b);return g};
/* ---- Akhada (sparring ring): sand floor, red circle, rope fence ---- */
const sand=cvs(128,128,(g,w,h)=>{g.fillStyle='#dcc590';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){const v=170+Math.random()*60|0;g.fillStyle=`rgb(${v+20},${v},${v-50})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.strokeStyle='rgba(120,90,50,.35)';for(let y=6;y<h;y+=10){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}});sand.repeat.set(4,4);
const pf=(g,c,p,m)=>{const q=new T.Mesh(g,mat(c,1,{map:m,polygonOffset:true,polygonOffsetFactor:p,polygonOffsetUnits:p}));q.rotation.x=-Math.PI/2;return q};
put(pf(new T.CircleGeometry(RAD,40),0xffffff,-6,sand),7,9,.1);put(pf(new T.RingGeometry(1.1,1.25,32),0xa8452a,-8),7,9,.12);
const ga=Math.atan2(-9,-7),PS=[];
for(let i=0;i<14;i++){const a=i*Math.PI/7;if(Math.abs(Math.atan2(Math.sin(a-ga),Math.cos(a-ga)))<.5){PS.push(null);continue}
const x=7+Math.cos(a)*RAD,z=9+Math.sin(a)*RAD,p=new T.Mesh(new T.CylinderGeometry(.07,.09,1.1,6),dark),c=new T.Mesh(new T.ConeGeometry(.1,.2,6),mat(0xe07a1f,.9)),g=new T.Group();p.position.y=.55;c.position.y=1.2;g.add(p,c);put(g,x,z);PS.push([x,z])}
for(let i=0;i<14;i++){const a=PS[i],b=PS[(i+1)%14];if(!a||!b)continue;for(const y of[.4,.8]){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=new T.Mesh(new T.CylinderGeometry(.025,.025,L,5).rotateZ(Math.PI/2),mat(0xc9a35a,1));m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);put(m,(a[0]+b[0])/2,(a[1]+b[1])/2,y)}}
sign(KX+3.3,KZ+8.6,'AKHADA');
/* ---- Shastra stand: wooden swords + dhaal (shields) ---- */
const tools=new T.Group(),stand=new T.Group();
for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.06,.07,1.5,6),wood);p.position.set(s*.8,.75,0);stand.add(p)}
const bar=new T.Mesh(new T.BoxGeometry(1.7,.08,.08),wood);bar.position.y=1.2;stand.add(bar);
for(let i=0;i<2;i++){const s=new T.Mesh(new T.BoxGeometry(.07,.9,.03),wood);s.position.set(-.45+i*.3,.75,.1);s.rotation.x=-.2;tools.add(s);const d=dhaal();d.position.set(.25+i*.4,.85,.1);tools.add(d)}
stand.add(tools);put(stand,7.4,4.8);
/* ---- Diya board: ek diya har jeete round par ---- */
const dy=[],board=new T.Group(),pole=new T.Mesh(new T.CylinderGeometry(.06,.07,1.2,6),wood),pl=new T.Mesh(new T.BoxGeometry(1.8,.08,.3),wood);pole.position.y=.6;pl.position.y=1.2;board.add(pole,pl);
for(let i=0;i<3;i++){const c=new T.Mesh(new T.CylinderGeometry(.14,.09,.08,10),mat(0xb87333,.5,{metalness:.3})),f=new T.Mesh(new T.ConeGeometry(.06,.24,8).translate(0,.12,0),new T.MeshBasicMaterial({color:0xffb030,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));c.position.set(-.6+i*.6,1.28,0);f.position.set(-.6+i*.6,1.32,0);f.visible=false;board.add(c,f);dy.push(f)}
board.rotation.y=-.6;put(board,10.9,6.6);
/* ---- Sparring shishya (talwar + dhaal) ---- */
const wt=cvs(64,64,c=>{c.fillStyle='#ff3b20';c.font='bold 54px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('!',32,34)});wt.wrapS=wt.wrapT=T.ClampToEdgeWrapping;
const F=(()=>{const g=new T.Group(),up=new T.Group(),sk=mat(0xa87048,.8),eg=new T.SphereGeometry(.018,5,4),em=mat(0x111111,.4),
dh=new T.Mesh(new T.CylinderGeometry(.2,.34,.9,10),mat(0xf1ead8,.95)),to=new T.Mesh(new T.CylinderGeometry(.19,.23,.45,10),sk),hd=new T.Mesh(new T.SphereGeometry(.14,10,8),sk),hr=new T.Mesh(new T.SphereGeometry(.14,10,8),mat(0x1a1008,1)),band=new T.Mesh(new T.TorusGeometry(.14,.025,5,14),mat(0xc0301a,.8)),e1=new T.Mesh(eg,em),e2=e1.clone();
dh.position.y=.45;to.position.y=.22;hd.position.y=.56;hr.scale.set(1.1,.85,1.1);hr.position.set(0,.6,-.02);band.rotation.x=Math.PI/2;band.position.y=.64;e1.position.set(-.05,.58,.125);e2.position.set(.05,.58,.125);up.add(to,hd,hr,band,e1,e2);up.position.y=.9;
const arm=s=>{const a=new T.Group();a.position.set(s*.25,.38,0);a.add(new T.Mesh(new T.CylinderGeometry(.045,.04,.5,6).translate(0,-.25,0),sk));up.add(a);return a},ra=arm(1),la=arm(-1);
ra.add(new T.Mesh(new T.BoxGeometry(.06,.8,.025).translate(0,-.9,0),wood));
const shd=dhaal();up.add(shd);const warn=new T.Sprite(new T.SpriteMaterial({map:wt,transparent:true,depthWrite:false}));warn.scale.set(.6,.6,1);warn.position.y=2.1;warn.visible=false;
g.add(dh,up,warn);g.scale.setScalar(.95);g.visible=false;sc.add(sh(g));
return{g,up,ra,la,shd,band,warn,x:CX+1.3,z:CZ+1.4,ty:0,a:-.7,l:0,k:1,sk:0,stun:0}})();
const CF=[1e5,1e5,.5];cols.push(CF);cols.trackMoving(CF);
/* ---- first-person talwar + dhaal ---- */
const fpS=new T.Group();{const b=new T.Mesh(new T.BoxGeometry(.07,.8,.03),wood),h=new T.Mesh(new T.CylinderGeometry(.03,.03,.22,6),dark);b.position.y=.4;h.position.y=-.1;fpS.add(b,h)}
fpS.position.set(.4,-.45,-.6);fpS.rotation.set(.3,0,-.4);fpS.visible=false;cam.add(fpS);
const fpD=dhaal();fpD.visible=false;cam.add(fpD);
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));bm.visible=false;sc.add(bm);
/* ---- logic ---- */
const M={on:false,step:0,r:0,h:0,hp:3,live:false,got:false};let st='guard',t3=1,swt=0,bkv=0,mR=false,tB=false;
const SL=['','1/5 Guru se milo','2/5 Shastra stand','3/5 Akhada mein jao','','5/5 Guru ko pranam'];
const flash=()=>{const h=$('hit');h.style.transition='none';h.style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>{h.style.transition='opacity .5s';h.style.opacity=0}))};
const blk=()=>!!K.KeyB||mR||tB;
function startRound(){M.h=0;M.hp=3;M.live=false;st='rest';t3=2.2;F.band.material.color.setHex(BC[M.r]);toast('\u2694 Round '+(M.r+1)+'/3 \u2014 taiyaar ho jao!')}
function win(){M.live=false;st='rest';dy[M.r].visible=true;M.r++;blip(660,990);missionTimeout(()=>blip(880,1320),300);
if(M.r>=3){M.step=5;say(GN,'Shabash, vatsa! Teeno sparring drills poore hue \u2014 vaar bhi, bachav bhi. Ab mere paas aao.',9000)}
else{say(GN,'Uttam! Round '+M.r+' jeeta. Ab agla shishya \u2014 uska vaar thoda tez hoga. Dhyan se!',6000);missionTimeout(()=>{if(M.on&&M.step===4)startRound()},3500)}}
function lose(){M.live=false;st='rest';t3=3;M.h=0;M.hp=3;say(GN,'Dhairya rakho, vatsa. Dhaal uthao, vaar ka intezaar karo \u2014 phir se koshish karo!',6000);missionTimeout(()=>{if(M.on&&M.step===4)startRound()},3000)}
function atk(){if(!M.on||M.step!==4||!M.live||swt>0||blk())return;swt=.001;
const fx=-Math.sin(yaw),fz=-Math.cos(yaw),dx=F.x-P.x,dz=F.z-P.z,L=Math.hypot(dx,dz);
if(L>3.4||(dx*fx+dz*fz)/L<.55){toast('Shishya ke paas jao aur uski taraf dekho');return}
if(st==='rec'){M.h++;F.stun=.4;st='guard';t3=.7;blip(150,90);toast('\u2694 Waar! '+M.h+'/3');if(M.h>=3)win()}
else{blip(220,140);toast('\uD83D\uDEE1 Dhaal ne roka! Uske vaar ke baad maaro')}}
function strike(){const d=Math.hypot(P.x-F.x,P.z-F.z);st='rec';F.sk=.2;t3=RT[M.r];
if(d>3.6){toast('Vaar khali gaya \u2014 ab maaro!');return}
if(blk()){t3*=1.5;blip(300,200);toast('\uD83D\uDEE1 Bachav! Ab uski dhaal khuli hai \u2014 maaro!')}
else{M.hp--;flash();blip(120,70);toast('\uD83D\uDCA5 Chot lagi! \u2764 '+Math.max(0,M.hp)+'/3');if(M.hp<=0)lose()}}
function start(){M.blockTouch=null;M.on=true;M.step=1;M.r=0;M.h=0;M.hp=3;M.live=false;M.got=false;st='guard';t3=1;swt=bkv=0;mR=tB=false;tools.visible=true;dy.forEach(f=>f.visible=false);F.x=CX+1.3;F.z=CZ+1.4;
$('m3p').style.display='';$('m2p').style.display='none';
missionTimeout(()=>say('\uD83D\uDCDC Mission 3 \u00B7 Gurukul Basics','Guru Vashistha ke neeche <b>lakdi ki talwar se sparring drills</b> poore karo. Pehle Guru ke paas jao.',11000),400)}
function stop(){M.blockTouch=null;M.on=false;M.live=false;M.got=false;mR=tB=false;swt=bkv=0;F.g.visible=false;CF[0]=1e5;fpS.visible=fpD.visible=bm.visible=false;$('m3a').style.display=$('m3b').style.display=$('m3p').style.display='none';$('hit').style.opacity=0}
function tgt(){const s=M.step;if(s===1||s===5)return[GP[0],GP[1],GN];if(s===2)return[SP[0],SP[1],'Shastra stand'];if(s===3)return[CX,CZ,'Akhada'];if(s===4)return[F.x,F.z,'Shishya (sparring)'];return null}
function tick(){if(!M.on)return;const s=M.step;
if(s===1&&dd(GP)<4.2){M.step=2;say(GN,'Pranam, vatsa! Gurukul Basics ka agla paath hai <b>lakdi ki talwar</b> se sparring. Pehle <b>shastra stand</b> se talwar aur dhaal uthao.',10000)}
else if(s===2&&dd(SP)<2.4){M.got=true;tools.visible=false;M.step=3;blip(500,800);toast('\u2694 Lakdi ki talwar + \uD83D\uDEE1 dhaal mil gayi');say(GN,'Ab <b>akhada</b> mein jao. Shishya apna vaar uthayega \u2014 <b>dhaal (B / right-click / \uD83D\uDEE1 dabaye rakho)</b> se roko, phir <b>F / Space / click / \u2694</b> se maaro. Har round mein 3 vaar!',14000)}
else if(s===3&&dd(CP)<2.6){M.step=4;startRound()}
else if(s===5&&dd(GP)<4.2){M.step=6;blip(1046,1568);missionTimeout(()=>blip(1046,1568),450);say(GN,'Sadhu! Tumne vaar aur bachav dono sikh liye. Gurukul Basics sampann hue \u2014 mera ashirwad tumhare saath hai.',9000);markMissionComplete(3);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m3win').style.display='flex'},3500)}
$('m3s').textContent=M.step>5?'Poora \u2705':M.step===4?'Round '+(M.r+1)+'/3 \u00B7 Vaar '+M.h+'/3 \u00B7 '+'\u2764'.repeat(Math.max(0,M.hp))+'\uD83D\uDDA4'.repeat(3-Math.max(0,M.hp)):SL[M.step];
const t=tgt(),a=$('oa');
if(!t){$('og').textContent='\u2705 Mission 3 poora';$('od').textContent='';a.style.display='none';bm.visible=false;return}
const dx=t[0]-P.x,dz=t[1]-P.z;$('og').textContent=t[2]+':';$('od').textContent=Math.round(Math.hypot(dx,dz))+' m';a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;bm.visible=M.step!==4;bm.position.set(t[0],H(t[0],t[1])+20,t[1])}
const sA=new T.Vector3(-.42,.28,0),sB=new T.Vector3(-.12,.34,.42);
function anim(t,dt){F.g.visible=M.on;if(!M.on){CF[0]=1e5;return}
const f=M.step===4,dx=P.x-F.x,dz=P.z-F.z,d=Math.hypot(dx,dz);
if(M.step>=3&&d<16)F.ty=Math.atan2(dx,dz);
if(f){t3-=dt;if(t3<=0){if(st==='rest'){if(M.hp>0&&M.r<3){st='guard';t3=1.4;M.live=true;toast('\u2694 Shuru!')}}else if(M.live){if(st==='guard'){st='wind';t3=WT[M.r]}else if(st==='wind')strike();else{st='guard';t3=GT[M.r]+Math.random()*.6}}}
if(M.live){const sp=d>2.7?1.6:d<1.5?-.9:0;
// Exact overlap has no direction; keep the last finite position rather than
// contaminating the moving collider, scene and navigation with 0/0.
if(d>0){F.x+=dx/d*sp*dt;F.z+=dz/d*sp*dt}const ox=F.x-CX,oz=F.z-CZ,r=Math.hypot(ox,oz);if(r>2.6){F.x=CX+ox/r*2.6;F.z=CZ+oz/r*2.6}}}
F.sk=Math.max(0,F.sk-dt);F.stun=Math.max(0,F.stun-dt);
const w=st==='wind',rc=st==='rec',ta=w?-2.9:rc?(F.sk>0?-.9:-.3):st==='rest'?-.4:-.7,tl=F.stun>0?-.35:rc?.3:w?-.1:0,tk=st==='guard'?1:w?.2:st==='rest'?.5:0,q=Math.min(1,dt*(w?6:14));
F.a+=(ta-F.a)*q;F.l+=(tl-F.l)*q;F.k+=(tk-F.k)*q;F.ra.rotation.x=F.a;F.la.rotation.x=-.5;F.up.rotation.x=F.l;F.shd.position.lerpVectors(sA,sB,F.k);F.shd.rotation.y=(1-F.k)*1.57;F.warn.visible=w&&Math.sin(t*30)>-.3;
let e=F.ty-F.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));F.g.rotation.y+=e*Math.min(1,dt*7);F.g.position.set(F.x,KY,F.z);CF[0]=F.x;CF[1]=F.z;
dy.forEach((x,i)=>{x.scale.y=1+.2*Math.sin(t*9+i*2)});
const on=M.got&&M.step>=3&&M.step<=5;fpS.visible=fpD.visible=on;
bkv+=((on&&blk()?1:0)-bkv)*Math.min(1,dt*14);fpD.position.set(-.5+.45*bkv,-.55+.43*bkv,-.7+.15*bkv);fpD.rotation.set(.5*(1-bkv),.5*(1-bkv),0);
if(swt>0){swt+=dt*3.2;const k=Math.sin(Math.min(1,swt)*Math.PI);fpS.rotation.set(.3-k*1.5,k*.6,-.4+k*.9);if(swt>=1){swt=0;fpS.rotation.set(.3,0,-.4)}}
fpS.position.y=-.45+.25*bkv;bm.material.opacity=.16+.08*Math.sin(t*3);
$('m3a').style.display=$('m3b').style.display=on&&isTouch?'block':'none'}
addEventListener('keydown',e=>{if((e.code==='KeyF'||e.code==='Space')&&e.target.tagName!=='INPUT')atk()});
cv.addEventListener('mousedown',e=>{if(e.button===2)mR=true;else if(document.pointerLockElement===cv)atk()});
addEventListener('mouseup',e=>{if(e.button===2)mR=false});addEventListener('contextmenu',e=>e.preventDefault());
const attackButton=$('m3a'),blockButton=$('m3b'),ownsBlock=e=>Array.from(e.changedTouches).some(t=>t.identifier===M.blockTouch);
attackButton.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();atk()},{passive:false});attackButton.addEventListener('touchend',e=>e.preventDefault(),{passive:false});
blockButton.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();if(M.blockTouch!=null||!e.changedTouches.length)return;M.blockTouch=e.changedTouches[0].identifier;tB=true},{passive:false});
const endBlock=e=>{if(M.blockTouch==null||!ownsBlock(e))return;M.blockTouch=null;tB=false};
blockButton.addEventListener('touchend',e=>{e.preventDefault();endBlock(e)},{passive:false});blockButton.addEventListener('touchcancel',endBlock);
function cancelInput(){M.blockTouch=null;mR=tB=false}
return{tick,anim,start,stop,cancelInput}})();

