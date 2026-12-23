/* ======== MISSION 7 : Wisdom of Vashistha (Vashistha Gyan Mandap - darshanik paheliyan, "Dharma Focus" skill) ======== */
const M7=(()=>{
const {mat,sh,human}=M4,{say,toast,blip}=MM,dd=a=>Math.hypot(P.x-a[0],P.z-a[1]),GN='Guru Vashistha';
const M={on:false,step:0,q:false,fx:0,cd:0,ok:[0,0,0],cur:-1,qi:0,lock:-1};
let has=false;try{has=!!localStorage.getItem('ft_dharma')}catch(e){}
const rs=(()=>{let s=7007;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})();
const stone=mat(0x9a9488,.95),stD=mat(0x6e685e,1),gold=mat(0xf1c232,.4,{metalness:.5}),wood=mat(0x8a6a3a,.9),thatch=mat(0xc9a13c,1),leaf=mat(0x2f6b2a,1),pink=mat(0xf4a6c0,.7,{side:T.DoubleSide}),flM=new T.MeshBasicMaterial({color:0xffb347});
const CT=new T.Group();CT.position.set(VX,VH,VZ);sc.add(CT);
const add=(o,x,y,z)=>{o.position.set(x,y,z);CT.add(o);return o},col=(x,z,r)=>cols.push([VX+x,VZ+z,r]);
const GP=[VX+4.4,VZ-1.8],CP=[VX,VZ],SL=['','1/5 Guru se milo','2/5 Pragya Shila','3/5 Dharma Chakra','4/5 Dharma Focus','5/5 Guru ko pranam'];
const RD=[['Jo baantne par badhta hai aur chhupane par ghatta hai — kya?',['Dhan','Gyan','Bhay','Shakti'],1],
['Dikhta nahi, par sabko chalata hai; wahi bandhan hai, wahi mukti. Kya?',['Man','Vayu','Samay','Agni'],0],
['Chor chura nahi sakta, aur mrityu ke baad bhi saath jaata hai. Kya?',['Mahal','Yash','Karm','Sona'],2],
['Sarovar shaant ho to chaand saaf dikhta hai. Man ka kaunsa gun satya ko saaf dikhata hai?',['Krodh','Shanti','Lobh','Irshya'],1],
['Dhanush se chhoota tir lautta nahi. Mukh se nikli kaun-si cheez bhi nahi lautti?',['Vachan','Mauna','Sapna','Smriti'],0],
['Raja ka sabse bada dharm kya hai?',['Yuddh jeetna','Dhan jodna','Prajaa ki raksha aur nyay','Mahal banana'],2]];
/* ---- textures ---- */
const flT=cvs(256,256,(g,w,h)=>{g.fillStyle='#b9ad92';g.fillRect(0,0,w,h);g.translate(128,128);g.strokeStyle='#7a5a2a';g.lineWidth=3;for(const r of[120,96,40]){g.beginPath();g.arc(0,0,r,0,6.283);g.stroke()}for(let i=0;i<8;i++){g.rotate(.7854);g.beginPath();g.ellipse(0,-68,12,26,0,0,6.283);g.stroke()}g.fillStyle='#e8791a';g.beginPath();g.arc(0,0,14,0,6.283);g.fill()});flT.wrapS=flT.wrapT=T.ClampToEdgeWrapping;
const faceT=cvs(128,256,(g,w,h)=>{g.fillStyle='#8d867a';g.fillRect(0,0,w,h);for(let i=0;i<300;i++){const v=110+rs()*70|0;g.fillStyle=`rgba(${v},${v-6},${v-16},.35)`;g.fillRect(rs()*w,rs()*h,3,2)}g.strokeStyle='#5a4a2a';g.lineWidth=4;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#e8a21a';g.textAlign='center';g.textBaseline='middle';g.font='bold 70px serif';g.fillText('ॐ',w/2,96);g.font='bold 22px sans-serif';g.fillText('PRAGYA',w/2,190)});faceT.wrapS=faceT.wrapT=T.ClampToEdgeWrapping;
/* ---- gyan mandap floor, pillars, thatch roof, dharma chakra platform ---- */
const fl=new T.Mesh(new T.CircleGeometry(9.5,40),mat(0xffffff,1,{map:flT,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;add(fl,0,.06,0);
for(let i=0;i<8;i++){const a=.3927+i*.7854,x=Math.cos(a)*6,z=Math.sin(a)*6;add(sh(new T.Mesh(new T.CylinderGeometry(.22,.28,3.6,10),stone)),x,1.9,z);add(new T.Mesh(new T.CylinderGeometry(.34,.3,.25,10),gold),x,3.78,z);col(x,z,.5)}
add(sh(new T.Mesh(new T.TorusGeometry(6,.12,6,40),wood).rotateX(Math.PI/2)),0,3.95,0);
add(sh(new T.Mesh(new T.ConeGeometry(7.6,3,32),thatch)),0,5.5,0);add(new T.Mesh(new T.SphereGeometry(.3,10,8),gold),0,7.15,0);add(new T.Mesh(new T.ConeGeometry(.12,.6,8),gold),0,7.6,0);
[2.6,2.2,1.8].forEach((r,i)=>add(sh(new T.Mesh(new T.CylinderGeometry(r,r+.1,.25,24),i%2?stone:stD)),0,.2+i*.25,0));
add(sh(new T.Mesh(new T.CylinderGeometry(.35,.5,1.1,12),stone)),0,1.3,0);col(0,0,1.9);
const cm=mat(0xf1c232,.35,{metalness:.6,emissive:0xff9a1a,emissiveIntensity:.15}),ck=new T.Group(),wh=new T.Group();
wh.add(new T.Mesh(new T.TorusGeometry(1.1,.09,8,32),cm),new T.Mesh(new T.CylinderGeometry(.18,.18,.16,12).rotateX(Math.PI/2),cm));
for(let i=0;i<8;i++){const s=new T.Mesh(new T.BoxGeometry(.07,2.1,.07),cm);s.rotation.z=i*.3927;wh.add(s)}
ck.add(wh);ck.rotation.y=Math.PI/2;add(sh(ck),0,2.85,0);
/* ---- 3 Pragya Shila (paheli patthar) ---- */
const ST=[120,180,240].map(d=>{const a=d*Math.PI/180,x=Math.cos(a)*8.6,z=Math.sin(a)*8.6,g=new T.Group(),fm=new T.MeshStandardMaterial({map:faceT,roughness:.9,emissive:0xff9a1a,emissiveIntensity:0});
const b=new T.Mesh(new T.BoxGeometry(1.3,2.4,.5),[stone,stone,stone,stone,fm,stone]);b.position.y=1.4;g.add(b);
const bs=new T.Mesh(new T.BoxGeometry(1.7,.35,.9),stD);bs.position.y=.18;const tp=new T.Mesh(new T.ConeGeometry(.4,.5,4),stone);tp.position.y=2.85;tp.rotation.y=.785;
const bw=new T.Mesh(new T.CylinderGeometry(.22,.12,.12,10),gold);bw.position.set(0,3.4,0);const fm2=new T.Mesh(new T.SphereGeometry(.13,8,6),flM);fm2.position.set(0,3.55,0);fm2.scale.y=1.5;fm2.visible=false;
g.add(bs,tp,bw,fm2);g.rotation.y=Math.atan2(-x,-z);add(sh(g),x,.06,z);col(x,z,.85);return{x:VX+x,z:VZ+z,fm,fl:fm2}});
/* ---- sacred banyan (bargad) ---- */
{const g=new T.Group(),bk=mat(0x5a4632,1),tr=new T.Mesh(new T.CylinderGeometry(.9,1.5,7,10),bk);tr.position.y=3.5;g.add(tr);
for(let i=0;i<7;i++){const a=i*.9,r=1.6+rs()*2.8,rt=new T.Mesh(new T.CylinderGeometry(.06,.1,7,5),bk);rt.position.set(Math.cos(a)*r,3.5,Math.sin(a)*r);g.add(rt)}
for(let i=0;i<9;i++){const b=new T.Mesh(new T.IcosahedronGeometry(2.4+rs(),1),leaf);b.position.set(Math.cos(i*.7)*3.6,7.5+Math.sin(i*1.3)*.8,Math.sin(i*.7)*3.6);b.scale.y=.6;g.add(b)}
const c=new T.Mesh(new T.IcosahedronGeometry(3.6,1),leaf);c.position.y=8;c.scale.y=.6;g.add(c);add(sh(g),-11,0,6);col(-11,6,1.5)}
/* ---- kamal sarovar (lotus pond) ---- */
const LT=[];{const pw=new T.Mesh(new T.CircleGeometry(2.7,24),new T.MeshStandardMaterial({color:0x2a6a82,roughness:.15,metalness:.2,transparent:true,opacity:.85}));pw.rotation.x=-Math.PI/2;add(pw,7.5,.14,-10);
add(sh(new T.Mesh(new T.TorusGeometry(2.8,.25,6,28).rotateX(Math.PI/2),stone)),7.5,.2,-10);col(7.5,-10,2.6);
for(let i=0;i<9;i++){const a=i*2.4,r=.4+rs()*1.9,x=7.5+Math.cos(a)*r,z=-10+Math.sin(a)*r,pd=new T.Mesh(new T.CircleGeometry(.45,10),leaf);pd.rotation.x=-Math.PI/2;add(pd,x,.17,z);
if(i%2===0){const f=new T.Group();for(let k=0;k<6;k++){const p=new T.Mesh(new T.SphereGeometry(.16,6,5),pink);p.scale.set(.6,1.3,.6);p.position.set(Math.cos(k*1.047)*.16,.18,Math.sin(k*1.047)*.16);p.rotation.set(Math.sin(k*1.047)*.5,0,-Math.cos(k*1.047)*.5);f.add(p)}f.add(new T.Mesh(new T.SphereGeometry(.07,6,5),gold).translateY(.12));add(f,x,.2,z);LT.push(f)}}}
/* ---- diya stands ---- */
const FL=[];for(const[x,z]of[[11,3.6],[11,-3.6],[0,10.4],[0,-10.4]]){const g=new T.Group();g.add(new T.Mesh(new T.CylinderGeometry(.06,.09,1.5,6).translate(0,.75,0),wood),new T.Mesh(new T.CylinderGeometry(.24,.12,.14,10).translate(0,1.55,0),gold));const f=new T.Mesh(new T.SphereGeometry(.12,8,6),flM);f.position.y=1.8;f.scale.y=1.6;g.add(f);FL.push(f);add(sh(g),x,.06,z);col(x,z,.2)}
/* ---- torana, sign, pagdandi ---- */
{const g=new T.Group();for(const s of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.16,.2,5,8),wood);p.position.set(0,2.5,s*2.8);const k=new T.Mesh(new T.SphereGeometry(.24,8,6),gold);k.position.set(0,5.1,s*2.8);g.add(p,k);col(14,s*2.8,.35)}
const l1=new T.Mesh(new T.BoxGeometry(.3,.3,6.4),wood);l1.position.y=4.8;const l2=new T.Mesh(new T.BoxGeometry(.2,.2,5.6),gold);l2.position.y=4.3;const mg=new T.Mesh(new T.BoxGeometry(.05,.5,5.4),mat(0xf0a020,.9));mg.position.y=3.95;g.add(l1,l2,mg);add(sh(g),14,.06,0)}
sign(tx(VZ)-3,VZ+3.5,'GYAN MANDAP');
{const xa=VX+15,xb=tx(VZ)-1.5,w=xb-xa,g=new T.PlaneGeometry(w,3.2,Math.ceil(w),1);g.rotateX(-Math.PI/2);const p=g.attributes.position,mx=(xa+xb)/2;for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i)+mx,VZ)+.07);
const t=cvs(128,128,(c,w2,h2)=>{c.fillStyle='#a8845a';c.fillRect(0,0,w2,h2);for(let i=0;i<900;i++){const v=120+rs()*80|0;c.fillStyle=`rgb(${v+30},${v},${v-40})`;c.fillRect(rs()*w2,rs()*h2,2,2)}});t.repeat.set(w/3,1);
const q=new T.Mesh(g,mat(0xffffff,1,{map:t,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));q.position.set(mx,0,VZ);q.receiveShadow=true;sc.add(q)}
/* ---- Guru Vashistha + 4 baithe shishya ---- */
const gu=human({cl:0xf4ecd6,sw:0xf4ecd6,hr:0xf2f2f2});{const bd=new T.Mesh(new T.ConeGeometry(.1,.4,8),mat(0xf2f2f2,1));bd.rotation.x=Math.PI;bd.position.set(0,.43,.1);gu.up.add(bd);const sf=new T.Mesh(new T.CylinderGeometry(.025,.025,1.9,6),wood);sf.position.set(.3,.95,.1);gu.g.add(sf)}
add(sh(gu.g),GP[0]-VX,.06,GP[1]-VZ);col(GP[0]-VX,GP[1]-VZ,.6);
const SS=[100,160,200,260].map((d,i)=>{const a=d*Math.PI/180,h=human({cl:[0xe8791a,0xf3e6c8,0xd9a441,0xe8791a][i],sw:0xf3e6c8,hr:0x1a1008}),mt=new T.Mesh(new T.CylinderGeometry(.6,.6,.04,14),mat(0xc9b46a,1));
h.g.position.y=-.5;h.ra.rotation.x=h.la.rotation.x=-1.1;const g=new T.Group();g.add(h.g,mt);mt.position.y=.02-.0;g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a));add(sh(g),Math.cos(a)*3.8,.08,Math.sin(a)*3.8);return h});
/* ---- gyan ke jugnu (golden motes) ---- */
const MN=70,mp=new Float32Array(MN*3);for(let i=0;i<MN;i++){const a=rs()*6.283,r=rs()*14;mp[i*3]=VX+Math.cos(a)*r;mp[i*3+1]=VH+.6+rs()*5;mp[i*3+2]=VZ+Math.sin(a)*r}
const mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(mp,3));sc.add(new T.Points(mg,new T.PointsMaterial({color:0xffe28a,size:.22,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false,fog:false})));
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));bm.visible=false;sc.add(bm);
/* ---- paheli (riddle) UI + logic ---- */
const lock=()=>{if(!isTouch)try{cv.requestPointerLock()}catch(e){}};
function showQ(){const r=RD[M.cur*2+M.qi];$('m7qt').textContent='Paheli '+(M.qi+1)+'/2 · '+r[0];$('m7qh').textContent='';const o=$('m7qo');o.innerHTML='';
r[1].forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{if(i===r[2]){blip(660,990);if(M.qi===0){M.qi=1;toast('✅ Sahi! Ek aur paheli');showQ()}else solve()}else{blip(200,100);b.disabled=true;b.style.opacity=.35;$('m7qh').textContent='Guru: dhairya se vichar karo, vatsa.'}};o.appendChild(b)})}
function openQ(k){M.cur=k;M.qi=0;M.q=true;if(document.exitPointerLock)document.exitPointerLock();$('m7q').style.display='flex';showQ()}
function closeQ(){M.q=false;$('m7q').style.display='none';lock()}
function solve(){const k=M.cur;M.ok[k]=1;ST[k].fm.emissiveIntensity=.7;ST[k].fl.visible=true;closeQ();blip(880,1320);missionTimeout(()=>blip(1046,1568),250);const n=M.ok[0]+M.ok[1]+M.ok[2];
if(n<3)say(GN,'Satya vachan! Pragya Shila ka deepak jal utha. <b>'+n+'/3</b> — agli shila par jao.',6000);else{M.step=3;say(GN,'Adbhut, vatsa! Teeno shila jagrat hui. Ab mandap ke beech <b>Dharma Chakra</b> ke paas jao.',9000)}}
function focus(){if(!has||!started||won||M.q)return;if(M.fx>0)return;if(M.cd>0)return toast('🧘 Dhyan ko vishram — '+Math.ceil(M.cd)+'s');M.fx=6;M.cd=14;$('m7fx').style.opacity=1;blip(400,1200);toast('🧘 Dharma Focus — dhyan jaagrat!');
if(M.on&&M.step===4){M.step=5;missionTimeout(()=>say(GN,'Shabash! Dharma Focus se door tak spasht dikhta hai, man shaant hota hai. Ab mere paas aao.',9000),800)}}
function start(){M5.stop();M6.stop();M.on=true;M.step=1;M.q=false;M.ok=[0,0,0];M.lock=-1;ST.forEach(o=>{o.fm.emissiveIntensity=0;o.fl.visible=false});
$('m7p').style.display='';for(const i of['m2p','m3p','m4p','m5p','m6p'])$(i).style.display='none';
missionTimeout(()=>say('📜 Mission 7 · Wisdom of Vashistha','<b>Vashistha Gyan Mandap</b> (trail ke west side, <b>GYAN MANDAP</b> sign) mein Guru Vashistha se milo. Darshanik paheliyan suljhao aur <b>Dharma Focus</b> skill unlock karo!',11000),400)}
function stop(){M.on=false;M.q=false;$('m7q').style.display='none';$('m7p').style.display='none';bm.visible=false;$('oa').style.display='inline-block'}
function tick(){$('m7d').style.display=isTouch&&has&&started&&!won&&!M.q?'block':'none';if(!M.on)return;const s=M.step;
if(s===1&&dd(GP)<4.2){M.step=2;blip(500,800);say(GN,'Jai Shri Ram, vatsa! Gyan hi sachchi shakti hai. Mandap ke bahar teen <b>Pragya Shila</b> hain — har par do paheliyan. Teeno shila jagao.',11000)}
else if(s===2&&!M.q){if(M.lock>=0&&dd([ST[M.lock].x,ST[M.lock].z])>6)M.lock=-1;for(let k=0;k<3;k++)if(!M.ok[k]&&k!==M.lock&&dd([ST[k].x,ST[k].z])<3.4){openQ(k);break}}
else if(s===3&&dd(CP)<3.4){has=true;try{localStorage.setItem('ft_dharma','1')}catch(e){}M.step=4;blip(523,1046);missionTimeout(()=>blip(784,1568),300);toast('🔱 Dharma Focus skill unlock!');say(GN,'Dharma Chakra ne tumhein <b>Dharma Focus</b> diya! <b>Q</b> dabao (touch: 🧘 button) — 6 second ke liye dhyan jaagrat hoga. Abhi ek baar prayog karo.',13000)}
else if(s===5&&dd(GP)<4.2){M.step=6;blip(1046,1568);missionTimeout(()=>blip(1046,1568),450);say(GN,'Sadhu! Gyan, dhairya aur dharma — yahi Ayodhya ke rajkumar ki asli shiksha hai.',9000);markMissionComplete(7);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m7win').style.display='flex'},3500)}
const n=M.ok[0]+M.ok[1]+M.ok[2];$('m7s').textContent=s>5?'Poora ✅':SL[s]+(s===2?' '+n+'/3':'');
let t=null;if(s===1||s===5)t=[GP[0],GP[1],GN];else if(s===2){let b=1e9;ST.forEach((o,k)=>{if(M.ok[k])return;const d=dd([o.x,o.z]);if(d<b){b=d;t=[o.x,o.z,'Pragya Shila']}})}else if(s===3)t=[CP[0],CP[1],'Dharma Chakra'];
const a=$('oa');if(s>5){$('og').textContent='✅ Mission 7 poora';$('od').textContent='';a.style.display='none';bm.visible=false;return}
if(!t){$('og').textContent='🧘 Dharma Focus:';$('od').textContent=isTouch?'🧘 button':'Q dabao';a.style.display='none';bm.visible=false;return}
const dx=t[0]-P.x,dz=t[1]-P.z;$('og').textContent=t[2]+':';$('od').textContent=Math.round(Math.hypot(dx,dz))+' m';a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;bm.visible=true;bm.position.set(t[0],H(t[0],t[1])+20,t[1])}
function anim(t,dt){
if(M.fx>0){M.fx-=dt;if(M.fx<=0)$('m7fx').style.opacity=0}if(M.cd>0)M.cd-=dt;
const ft=M.fx>0?.0085:.017;if(Math.abs(sc.fog.density-ft)>.0002)sc.fog.density+=(ft-sc.fog.density)*Math.min(1,dt*3);
if(Math.hypot(P.x-VX,P.z-VZ)>80)return;
wh.rotation.z+=dt*(M.ok[0]+M.ok[1]+M.ok[2]===3||M.fx>0?1.3:.3);cm.emissiveIntensity=.15+(has?.5:0)+(M.fx>0?.5:0)+.1*Math.sin(t*3);
FL.forEach((f,i)=>f.scale.set(1,1.5+.25*Math.sin(t*9+i*2),1));ST.forEach((o,i)=>{if(o.fl.visible)o.fl.scale.y=1.5+.25*Math.sin(t*9+i)});
SS.forEach((h,i)=>{h.up.scale.y=1+.012*Math.sin(t*1.4+i)});LT.forEach((f,i)=>f.position.y=.2+.02*Math.sin(t*1.5+i));
const pa=mg.attributes.position;for(let i=0;i<MN;i++)pa.setY(i,pa.getY(i)+Math.sin(t*.8+i)*.004);pa.needsUpdate=true;
{const dx=P.x-GP[0],dz=P.z-GP[1];if(Math.hypot(dx,dz)<16){let e=Math.atan2(dx,dz)-gu.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));gu.g.rotation.y+=e*Math.min(1,dt*6)}}
bm.material.opacity=.16+.08*Math.sin(t*3)}
$('m7cl').onclick=()=>{M.lock=M.cur;closeQ()};
addEventListener('keydown',e=>{if(e.code==='KeyQ'&&!e.repeat&&e.target.tagName!=='INPUT')focus()});
$('m7d').addEventListener('click',focus);$('m7d').addEventListener('touchstart',e=>{e.preventDefault();focus()},{passive:false});
return{tick,anim,start,stop,rd:()=>M.q,fx:()=>M.fx}})();

