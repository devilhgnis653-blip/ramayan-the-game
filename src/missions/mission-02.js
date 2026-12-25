/* ======== MISSION 2 : Gurukul Shiksha (Guru Vashistha ka Gurukul) ======== */
const M2=(()=>{
const rs=(()=>{let s=77123;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const mat=(c,r=.9,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r},o));
const KY=H(KX,KZ),SPOTS=[[-5,-3],[2,-4],[5,4],[-5,6],[1,8],[-8,-1],[6,7],[-1,-6]],HUTD=[],SPX=[6,9,12],SPZ=[.5,2.5,.5],KAL=[-.5,-3.6];
const sh=o=>o.traverse(m=>{if(m.isMesh&&m.material.blending!==T.AdditiveBlending){m.castShadow=m.receiveShadow=true}});
const put=(o,x,z,y=0)=>{o.position.set(KX+x,KY+y,KZ+z);sh(o);sc.add(o);return o};
const col=(x,z,r)=>cols.push([KX+x,KZ+z,r]);
const woodM=mat(0x8a6a3a,.9),darkW=mat(0x4a3626,1),copper=mat(0xb87333,.5,{metalness:.3}),pageM=mat(0xf0e4c0,.9),eyeM=mat(0x111111,.4);
const dirt=cvs(128,128,(g,w,h)=>{g.fillStyle='#9a7a52';g.fillRect(0,0,w,h);for(let i=0;i<700;i++){const v=110+rs()*70|0;g.fillStyle=`rgb(${v+25},${v},${v-25})`;g.fillRect(rs()*w,rs()*h,2,2)}});dirt.repeat.set(6,6);
const flat=(r,c,po,map)=>{const m=new T.Mesh(new T.CircleGeometry(r,40),mat(c,1,{map,polygonOffset:true,polygonOffsetFactor:po,polygonOffsetUnits:po}));m.rotation.x=-Math.PI/2;return m};
put(flat(15,0xffffff,-2,dirt),0,0,.06);put(flat(6.6,0xd9c28c,-4),9,-1,.09);
sign(KX+23,KZ+3,'GURUKUL');
/* huts */
function hut(x,z,r,hh){const g=new T.Group(),w=new T.Mesh(new T.CylinderGeometry(r,r,hh,20),mat(0x9a7340,1)),rf=new T.Mesh(new T.ConeGeometry(r*1.45,hh*.9,20),mat(0xb8933f,1)),dr=new T.Mesh(new T.BoxGeometry(.7,1.5,.2),mat(0x2a1c10,1));
w.position.y=hh/2;rf.position.y=hh*1.45;dr.position.set(0,.75,r);g.add(w,rf,dr);g.rotation.y=Math.atan2(-x,-z);put(g,x,z);col(x,z,r+.3);
const L=Math.hypot(x,z),dx=x-x/L*(r+1.4),dz=z-z/L*(r+1.4);HUTD.push([dx,dz,Math.atan2(x-dx,z-dz)])}
hut(-10,-5,2.4,2.5);hut(-12,4,1.8,2.1);hut(-8,10,1.8,2.1);hut(0,12,1.8,2.1);
/* well */
{const g=new T.Group(),rg=new T.Mesh(new T.CylinderGeometry(.95,1.05,.7,16,1,true),mat(0x8d8478,.95,{side:T.DoubleSide})),wa=new T.Mesh(new T.CircleGeometry(.9,14),new T.MeshBasicMaterial({color:0x2a5a78})),bm=new T.Mesh(new T.BoxGeometry(2.4,.12,.12),woodM),bk=new T.Mesh(new T.CylinderGeometry(.14,.12,.22,8),copper);
rg.position.y=.35;wa.rotation.x=-Math.PI/2;wa.position.y=.45;bm.position.y=2.1;bk.position.y=1.6;
for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.07,.08,2.1,6),woodM);p.position.set(s*1.15,1.05,0);g.add(p)}
g.add(rg,wa,bm,bk);put(g,3,-9);col(3,-9,1.4)}
/* wood stump + logs */
{const g=new T.Group(),s=new T.Mesh(new T.CylinderGeometry(.42,.48,.5,10),darkW);s.position.y=.25;g.add(s);
for(let i=0;i<5;i++){const l=new T.Mesh(new T.CylinderGeometry(.1,.1,.9,6),woodM);l.rotation.z=Math.PI/2;l.rotation.y=i*1.2;l.position.set(Math.cos(i*1.8)*1.3+.4,.1,Math.sin(i*1.8)*1.3+.4);g.add(l)}put(g,-4,-10);col(-4,-10,.6)}
/* weapon rack */
{const g=new T.Group();for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.06,.07,1.4,6),woodM);p.position.set(s*1,.7,0);g.add(p)}
const b=new T.Mesh(new T.BoxGeometry(2.1,.08,.08),woodM);b.position.y=1;g.add(b);
for(let i=0;i<4;i++){const s=new T.Mesh(new T.BoxGeometry(.05,.9,.025),woodM);s.position.set(-.7+i*.46,.65,.12);s.rotation.x=-.25;g.add(s)}put(g,13.5,1.5)}
/* training dummies (putle) */
const D=[];
function dummy(x,z){const g=new T.Group(),pv=new T.Group(),hm=mat(0xd0b070,.9),po=new T.Mesh(new T.CylinderGeometry(.07,.09,1.7,6),woodM),cr=new T.Mesh(new T.BoxGeometry(1,.12,.12),woodM),tr=new T.Mesh(new T.CylinderGeometry(.28,.32,.8,10),mat(0xc8a860,1)),hd=new T.Mesh(new T.SphereGeometry(.2,10,8),hm);
po.position.y=.85;cr.position.y=1.3;tr.position.y=1.05;hd.position.y=1.8;pv.add(po,cr,tr,hd);g.add(pv);put(g,x,z);col(x,z,.5);D.push({pv,hm,gx:KX+x,gz:KZ+z,hp:3,w:0})}
dummy(6,-5.5);dummy(9,-6.2);dummy(12,-5.5);
/* guru's kalash */
{const g=new T.Group(),k=new T.Mesh(new T.LatheGeometry([[0,0],[.18,0],[.3,.15],[.34,.32],[.2,.5],[.22,.58],[0,.58]].map(p=>new T.Vector2(p[0],p[1])),16),mat(0xe0b030,.35,{metalness:.5,emissive:0x3a2800,side:T.DoubleSide})),st=new T.Mesh(new T.CylinderGeometry(.35,.4,.35,10),mat(0x8d8478,.95)),gl=new T.Sprite(new T.SpriteMaterial({map:mt,color:0xffd060,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}));
st.position.y=.17;k.position.y=.35;gl.scale.set(2.2,2.2,1);gl.position.y=.8;g.add(st,k,gl);put(g,KAL[0],KAL[1])}
/* ---- people: sages (rishi) & students (shishya) ---- */
const gh=new T.SphereGeometry(.14,10,8),gdh=new T.CylinderGeometry(.2,.34,.9,10),gto=new T.CylinderGeometry(.19,.23,.45,10),gar=new T.CylinderGeometry(.045,.04,.5,6).translate(0,-.25,0),eyeG=new T.SphereGeometry(.018,5,4),
swG=new T.BoxGeometry(.05,.75,.025).translate(0,-.35,0),stG=new T.CylinderGeometry(.02,.02,.9,5).translate(0,-.35,0),bkG=new T.BoxGeometry(.2,.04,.26),potG=new T.SphereGeometry(.15,10,8),axH=new T.BoxGeometry(.04,.14,.2),brG=new T.ConeGeometry(.12,.3,8);
function person(o){const g=new T.Group(),up=new T.Group(),sk=mat(o.sk,.8),dh=new T.Mesh(gdh,mat(o.cl,.95)),to=new T.Mesh(gto,o.bare?sk:mat(o.top,.9)),hd=new T.Mesh(gh,sk),hr=new T.Mesh(gh,mat(o.hair,1)),e1=new T.Mesh(eyeG,eyeM),e2=e1.clone();
to.position.y=.22;hd.position.y=.56;hr.scale.set(1.1,.85,1.1);hr.position.set(0,.6,-.02);e1.position.set(-.05,.58,.125);e2.position.set(.05,.58,.125);up.add(to,hd,hr,e1,e2);
if(o.old){const b=new T.Mesh(gh,mat(0xeeeeee,1)),j=new T.Mesh(gh,mat(0xdddddd,1));b.scale.set(.8,1.5,.6);b.position.set(0,.43,.07);j.scale.set(.75,.75,.75);j.position.set(0,.74,-.03);up.add(b,j)}
const arms=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.25,.38,0);a.add(new T.Mesh(gar,sk));up.add(a);return a});
const sw=new T.Mesh(swG,woodM),br=new T.Group(),ax=new T.Group(),bk=new T.Mesh(bkG,pageM),pot=new T.Mesh(potG,copper);
sw.position.y=-.5;const bh=new T.Mesh(brG,mat(0xb8933f,1));bh.position.y=-.8;br.add(new T.Mesh(stG,woodM),bh);br.position.y=-.5;br.rotation.x=.95;
const ah=new T.Mesh(axH,mat(0x777777,.5,{metalness:.5}));ah.position.set(0,-.75,.08);ax.add(new T.Mesh(stG,woodM),ah);ax.position.y=-.5;
bk.position.set(0,.3,.22);bk.rotation.x=-.4;pot.position.y=.78;
arms[1].add(sw,br,ax);up.add(bk,pot);up.position.y=.9;dh.position.y=.45;g.add(dh,up);g.scale.setScalar(o.s);
return{g,up,dh,arms,pot,it:{sw,br,ax,bk}}}
const CL=[0xf1ead8,0xe9d9b0,0xe07a1f,0xf6f0e0],SK=[0xb07a50,0xc08a60,0x9a6a44,0xa87048],N=[];
function mk(role,o){const old=!!o.old,p=person({sk:SK[rs()*4|0],cl:o.cl||CL[rs()*4|0],top:o.top||0xe9d9b0,bare:!old,hair:old?0xeeeeee:0x1a1008,old,s:o.s||(old?1:.8+rs()*.12)});
const n={p,x:o.x,z:o.z,role,q:[],ty:0,sit:0,ph:rs()*6.28,sub:'med',carry:false,si:o.si,seat:o.seat,sf:o.sf};put(p.g,n.x,n.z);N.push(n);return n}
const guru=mk('g',{old:1,x:-2,z:2,s:1.12,cl:0xf1ead8,top:0xe07a1f});
{const lb=cvs(256,64,(g,w,h)=>{g.fillStyle='rgba(20,14,6,.7)';g.fillRect(0,8,w,48);g.fillStyle='#e8c84a';g.font='bold 26px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Guru Vashistha',w/2,33)});lb.wrapS=lb.wrapT=T.ClampToEdgeWrapping;
const ls=new T.Sprite(new T.SpriteMaterial({map:lb,transparent:true,depthWrite:false}));ls.scale.set(2.4,.6,1);ls.position.y=2;guru.p.g.add(ls)}
mk('m',{old:1,x:-6,z:-2});mk('m',{old:1,x:4,z:6});mk('w',{old:1,x:-1,z:-6});mk('x',{old:1,x:8.5,z:-3.4});mk('c',{old:1,x:-3,z:-5});
for(let i=0;i<6;i++)mk('s',{si:i,x:14,z:-4+i*1.1});
for(let i=0;i<6;i++){const a=i*Math.PI/3+.5,sx=-2+Math.cos(a)*2.7,sz=2+Math.sin(a)*2.7;mk('l',{x:sx+rb(-2,2),z:sz+rb(-2,2),seat:[sx,sz],sf:Math.atan2(-2-sx,2-sz)})}
for(let i=0;i<6;i++){const s=SPOTS[i];mk('c',{x:s[0],z:s[1]})}
function chore(){const r=rs(),s=SPOTS[rs()*8|0],h=HUTD[rs()*HUTD.length|0];
if(r<.3)return[{k:'go',x:s[0],z:s[1]},{k:'sweep',d:rb(9,15),f:rb(0,6.28)}];
if(r<.5)return[{k:'go',x:-4.6,z:-8.6},{k:'chop',d:rb(8,13),f:Math.atan2(.6,-1.4)}];
if(r<.8)return[{k:'go',x:3,z:-7.4},{k:'fill',d:3,f:Math.PI},{k:'go',x:h[0],z:h[1],p:1},{k:'pour',d:2.5,f:h[2]}];
return[{k:'go',x:s[0],z:s[1]},{k:'idle',d:rb(4,8),f:rb(0,6.28)}]}
function plan(n){const q=n.q,sp=SPOTS[rs()*8|0];
if(n.role==='g')q.push({k:'sit',sub:'teach',d:1e9,f:0});
else if(n.role==='x')q.push({k:'go',x:8.5,z:-3.4},{k:'idle',d:1e9,f:0});
else if(n.role==='m')q.push({k:'go',x:sp[0],z:sp[1]},{k:'sit',sub:'med',d:rb(25,50),f:rb(0,6.28)});
else if(n.role==='w')q.push({k:'go',x:sp[0],z:sp[1]},{k:'idle',d:rb(3,7),f:rb(0,6.28)});
else if(n.role==='l')q.push({k:'go',x:n.seat[0],z:n.seat[1]},{k:'sit',sub:'read',d:rb(25,45),f:n.sf},...chore());
else q.push(...chore())}
function mv(n,x,z,sp,dt){const dx=x-n.x,dz=z-n.z,d=Math.hypot(dx,dz);if(d<.15)return true;const k=Math.min(1,sp*dt/d);n.x+=dx*k;n.z+=dz*k;n.ty=Math.atan2(dx,dz);return false}
function pose(n,m,t){const P=n.p,I=P.it,w=Math.sin(t*6+n.ph);
let l=0,r=0,ln=0,bob=0;I.sw.visible=I.br.visible=I.ax.visible=I.bk.visible=false;P.pot.visible=n.carry;P.dh.rotation.z=0;
if(m==='walk'){r=w*.6;l=-w*.6;bob=Math.abs(w)*.05;P.dh.rotation.z=w*.05;if(n.carry)r=l=-2.8}
else if(m==='sit'){if(n.sub==='read'){I.bk.visible=true;r=l=-1.2;ln=.2}else if(n.sub==='teach'){r=-1.2+Math.sin(t*2)*.5;l=-.8}else r=l=-.8}
else if(m==='sweep'){I.br.visible=true;r=-.95+Math.sin(t*5+n.ph)*.25;l=-.95;ln=.3}
else if(m==='chop'){I.ax.visible=true;r=l=-2.7+Math.max(0,Math.sin(t*3.2+n.ph))*2.5;ln=.15}
else if(m==='fill'){r=l=-1.5;ln=.6}
else if(m==='pour'){r=l=-1.1;ln=.1+Math.sin(t*2)*.1}
else if(m==='spar'){I.sw.visible=true;r=-1.3+Math.sin(t*6+n.ph)*.9;l=-.4;ln=.1}
else if(n.role==='x'||n.role==='g'){r=-1.1+Math.sin(t*1.7)*.4;l=-.3}
P.arms[0].rotation.x=l;P.arms[1].rotation.x=r;P.up.rotation.x=ln;P.up.position.y=.9-.5*n.sit+bob;P.dh.scale.y=1-.55*n.sit;P.dh.position.y=.45*P.dh.scale.y}
/* ---- Mission 2 logic ---- */
const M={on:false,step:0,water:false},SL=['','1/4 Gurukul Pravesh','2/4 Jal Seva','3/4 Gurukul Basics','4/4 Guru ko pranam'],GP=[KX-2,KZ+2],KP=[KX+KAL[0],KZ+KAL[1]],WP=[KX+3,KZ-9];
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));bm.visible=false;sc.add(bm);
const say=MM.say,toast=MM.toast,blip=MM.blip,GN='Guru Vashistha',dd=a=>Math.hypot(P.x-a[0],P.z-a[1]);
function tgt(){const s=M.step;if(s===1||s===4)return[GP[0],GP[1],GN];if(s===2)return M.water?[KP[0],KP[1],'Guru ka kalash']:[WP[0],WP[1],'Kuan (jal)'];
if(s===3){let b=null,bd=1e9;for(const d of D)if(d.hp>0){const q=Math.hypot(d.gx-P.x,d.gz-P.z);if(q<bd){bd=q;b=d}}return b&&[b.gx,b.gz,'Putla']}return null}
let sw=0;const sword=new T.Group();
{const b=new T.Mesh(new T.BoxGeometry(.07,.8,.03),woodM),h=new T.Mesh(new T.CylinderGeometry(.03,.03,.22,6),darkW);b.position.y=.4;h.position.y=-.1;sword.add(b,h)}
sword.position.set(.4,-.45,-.6);sword.rotation.set(.3,0,-.4);sword.visible=false;cam.add(sword);sc.add(cam);
function swing(){if(!M.on||M.step!==3||sw>0)return;sw=.001;const fx=-Math.sin(yaw),fz=-Math.cos(yaw);let hit=0;
for(const d of D){const dx=d.gx-P.x,dz=d.gz-P.z,L=Math.hypot(dx,dz);if(d.hp>0&&L<3.4&&(dx*fx+dz*fz)/L>.55){d.hp--;d.w=1;hit=1;blip(150,90);toast('\u2694 Waar! '+(d.hp>0?d.hp+' baar aur':'Putla haar gaya!'));if(!d.hp)d.hm.color.set(0x7dff9a)}}
if(!hit)toast('Putle ke paas jao aur uski taraf dekho');
if(D.every(d=>d.hp<=0)){M.step=4;missionTimeout(()=>say(GN,'Shabash, vatsa! Lakdi ki talwar ka pehla paath poora hua. Ab mere paas aao.',8000),700)}}
function start(){M.on=true;M.step=1;M.water=false;sw=0;for(const d of D){d.hp=3;d.w=0;d.hm.color.setHex(0xd0b070)}$('m2p').style.display='';missionTimeout(()=>say('\uD83D\uDCDC Mission 2 \u00B7 Gurukul Shiksha','Ashram ke baad ab <b>Guru Vashistha ke Gurukul</b> chalo \u2014 trail ke west side, <b>GURUKUL</b> sign. Wahan seva aur shastra-shiksha shuru hogi.',11000),400)}
function stop(){M.on=false;sword.visible=false;sw=0;bm.visible=false;$('swb').style.display=$('m2p').style.display='none'}
function tick(){if(!M.on)return;const s=M.step;
if(s===1&&dd(GP)<4.2){M.step=2;say(GN,'Pranam, vatsa! Gurukul mein swagat hai. Pehli seva: <b>kuen se jal</b> lekar mere <b>kalash</b> mein bharo.',10000)}
else if(s===2){if(!M.water&&dd(WP)<3){M.water=true;toast('\uD83D\uDCA7 Jal bhar liya \u2014 ab Guru ke kalash tak jao');blip(500,700)}
else if(M.water&&dd(KP)<2.8){M.step=3;blip(660,990);say(GN,'Uttam! Ab <b>Gurukul Basics</b>: lakdi ki talwar se <b>3 putlon</b> par 3-3 vaar karo. Putle ke paas jao, uski taraf dekho, phir <b>F / Space / click / \u2694</b> dabao.',13000)}}
else if(s===4&&dd(GP)<4.2){M.step=5;blip(1046,1568);missionTimeout(()=>blip(1046,1568),450);say(GN,'Sadhu! Tumne seva aur shastra-shiksha dono mein pratibha dikhayi. Gurukul ka aashirwad tumhare saath hai.',9000);markMissionComplete(2);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m2win').style.display='flex'},3500)}
const t=tgt();$('m2s').textContent=M.step>4?'Poora \u2705':SL[M.step];
if(M.step>4){$('og').textContent='\u2705 Mission 2 poora';$('od').textContent='';$('oa').style.display='none';bm.visible=false;return}
if(t){const dx=t[0]-P.x,dz=t[1]-P.z,a=$('oa');$('og').textContent=t[2]+':';$('od').textContent=Math.round(Math.hypot(dx,dz))+' m';a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;bm.visible=true;bm.position.set(t[0],H(t[0],t[1])+20,t[1])}}
// All NPC routines remain live; only visual synchronization can be omitted
// beyond the camera's entire frustum and the player-centred shadow region.
// Include a conservative 80 m Gurukul footprint/next-frame movement margin.
function gurukulRenderNear(){
 const reach=cam.far*Math.hypot(1,Math.tan(cam.fov*Math.PI/360)*Math.hypot(1,cam.aspect))+80;
 return Math.hypot(P.x-KX,P.z-KZ)<=Math.max(400,reach)||Math.hypot(cam.position.x-KX,cam.position.z-KZ)<=reach;
}
function anim(t,dt){
const renderNear=gurukulRenderNear();
for(const n of N){let m='idle',s=n.q[0];
if(n.role==='s'){const act=(t%28)<19,pr=n.si>>1,sd=n.si&1,tx_=act?SPX[pr]+(sd?-.9:.9):14+sd*1.3,tz_=act?SPZ[pr]:-4+n.si*1.1;
if(!mv(n,tx_,tz_,1.8,dt))m='walk';else{m=act?'spar':'sit';n.sub='med';n.ty=act?(sd?1.57:-1.57):-1.57}}
else{if(!s){plan(n);s=n.q[0]}
if(s.k==='go'){n.carry=!!s.p;if(mv(n,s.x,s.z,s.p?1.1:1.25,dt))n.q.shift();else m='walk'}
else{n.carry=false;m=s.k;n.ty=s.f;n.sub=s.sub||'med';s.d-=dt;if(s.d<=0)n.q.shift()}}
if((n.role==='g'||n.role==='x')&&Math.hypot(P.x-KX-n.x,P.z-KZ-n.z)<10)n.ty=Math.atan2(P.x-KX-n.x,P.z-KZ-n.z);
const g=n.p.g;if(n.ry===undefined)n.ry=g.rotation.y;let d=n.ty-n.ry;d=Math.atan2(Math.sin(d),Math.cos(d));n.ry+=d*Math.min(1,dt*7);n.sit+=((m==='sit'?1:0)-n.sit)*Math.min(1,dt*6);
if(renderNear){g.rotation.y=n.ry;g.position.set(KX+n.x,KY,KZ+n.z);pose(n,m,t)}}
const on3=M.on&&M.step===3;sword.visible=on3;
if(sw>0){sw+=dt*3.2;const k=Math.sin(Math.min(1,sw)*Math.PI);sword.rotation.set(.3-k*1.5,k*.6,-.4+k*.9);if(sw>=1){sw=0;sword.rotation.set(.3,0,-.4)}}
for(const d of D){d.w*=Math.max(0,1-dt*2.5);d.pv.rotation.z=Math.sin(t*20)*.22*d.w}
bm.material.opacity=.16+.08*Math.sin(t*3);$('swb').style.display=on3&&isTouch?'block':'none'}
addEventListener('keydown',e=>{if((e.code==='KeyF'||e.code==='Space')&&e.target.tagName!=='INPUT'){e.preventDefault();swing()}});
cv.addEventListener('mousedown',()=>{if(document.pointerLockElement===cv)swing()});
$('swb').addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation();swing()},{passive:false});
return{tick,anim,swing,start,stop}})();

