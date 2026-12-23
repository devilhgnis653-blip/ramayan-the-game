/* ======== Mission 10: Departure from Ayodhya (Shastragar mein hathiyar pack, parivar se vida, Maharshi ke saath prasthan) ======== */
const M10=(()=>{
const {mat,sh,human,arrowMesh,bowM,gripM}=M4,{say,toast,blip}=MM,CL=T.ClampToEdgeWrapping,{KG,VS}=M9.npc,CR=M9.CR;
const M={on:false,step:0,fi:0,got:0,wi:0,lw:-1,mv:false,warn:0,burst:0,dip:0};
const rs=(()=>{let s=1010;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const CT=new T.Group();CT.position.set(YX,YH,YZ);sc.add(CT);
const add=(o,x,y,z,p)=>{o.position.set(x,y,z);(p||CT).add(o);return o},col=(x,z,r)=>cols.push([YX+x,YZ+z,r]);
const bx=(w,h,d,x,y,z,m,p)=>add(new T.Mesh(new T.BoxGeometry(w,h,d),m),x,y,z,p),cy=(a,b,h,x,y,z,m,s,p)=>add(new T.Mesh(new T.CylinderGeometry(a,b,h,s||10),m),x,y,z,p),sp=(r,x,y,z,m,p)=>add(new T.Mesh(new T.SphereGeometry(r,10,8),m),x,y,z,p);
const fl=(w,d,m,x,y,z,p)=>{const o=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),m);o.receiveShadow=true;return add(o,x,y,z,p)};
const gold=mat(0xf1c232,.4,{metalness:.5}),red=mat(0x8a1a14,.8),marble=mat(0xd9d3c4,.7),stD=mat(0x6e685e,1),wood=mat(0x8a6a3a,.9),dark=mat(0x4a3626,1),terra=mat(0xb5522b,.9),steel=mat(0xc3c8cc,.3,{metalness:.7}),bronze=mat(0xb07a2a,.45,{metalness:.6}),leath=mat(0x6a3a1c,.9),saf=mat(0xe8791a,.9,{side:T.DoubleSide}),copper=mat(0xb8672a,.4,{metalness:.6});
const po=(map,n,tr)=>mat(0xffffff,1,{map,polygonOffset:true,polygonOffsetFactor:-n,polygonOffsetUnits:-n,transparent:!!tr,depthWrite:!tr});
const glow=c=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide});
/* ---- textures ---- */
const bnT=txt=>{const t=cvs(512,96,(c,w,h)=>{c.fillStyle='#8a1a14';c.fillRect(0,0,w,h);c.strokeStyle='#f1c232';c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#ffe9b0';c.font='bold 44px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2+3)});t.wrapS=t.wrapT=CL;return t};
const brT=cvs(128,128,(c,w,h)=>{c.fillStyle='#c9ab7c';c.fillRect(0,0,w,h);c.strokeStyle='rgba(90,60,30,.45)';for(let y=0;y<8;y++){c.beginPath();c.moveTo(0,y*16);c.lineTo(w,y*16);c.stroke();for(let x=0;x<4;x++){const o=(y%2)*16+x*32;c.beginPath();c.moveTo(o,y*16);c.lineTo(o,y*16+16);c.stroke()}}for(let i=0;i<400;i++){const v=150+rs()*70|0;c.fillStyle=`rgba(${v},${v*.82|0},${v*.55|0},.25)`;c.fillRect(rs()*w,rs()*h,3,2)}});
const bw=(rx,ry)=>{const t=brT.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return mat(0xffffff,.95,{map:t})};
const cpT=cvs(64,128,(c,w,h)=>{c.fillStyle='#8a1014';c.fillRect(0,0,w,h);c.strokeStyle='#f1c232';c.lineWidth=4;c.strokeRect(4,-4,w-8,h+8);c.lineWidth=2;c.strokeRect(10,-4,w-20,h+8);c.fillStyle='#f1c232';for(let y=8;y<h;y+=32){c.beginPath();c.moveTo(32,y);c.lineTo(42,y+8);c.lineTo(32,y+16);c.lineTo(22,y+8);c.fill()}});
const rgT=cvs(256,256,c=>{c.translate(128,128);const cl=['#ff8a2a','#ffd24a','#fff3d6','#e84a7a'];for(let r=0;r<4;r++){c.fillStyle=cl[r];const R0=118-r*26;for(let i=0;i<8;i++){c.rotate(.7854);c.beginPath();c.ellipse(0,-R0*.62,R0*.2,R0*.4,0,0,6.283);c.fill()}}c.fillStyle='#8a1a14';c.beginPath();c.arc(0,0,12,0,6.283);c.fill();c.fillStyle='#fff3d6';for(let i=0;i<24;i++){c.rotate(.2618);c.beginPath();c.arc(0,-122,3,0,6.283);c.fill()}});rgT.wrapS=rgT.wrapT=CL;
const flT=cvs(128,80,(c,w,h)=>{c.fillStyle='#e8791a';c.fillRect(0,0,w,h);c.fillStyle='#f6d34a';c.beginPath();c.arc(64,40,17,0,6.283);c.fill();c.fillStyle='#8a1a14';c.beginPath();c.arc(64,40,7,0,6.283);c.fill()});flT.wrapS=flT.wrapT=CL;
const auT=cvs(128,128,c=>{const g=c.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,'rgba(255,232,150,.85)');g.addColorStop(1,'rgba(255,170,40,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});auT.wrapS=auT.wrapT=CL;
const FLG=[],V3=new T.Vector3();
const flag=(x,y,z,p,i,pole)=>{if(pole)cy(.04,.05,y+.45,x,(y+.45)/2,z,wood,6,p);const f=new T.Mesh(new T.PlaneGeometry(1.4,.9).translate(.7,0,0),mat(0xffffff,.9,{map:flT,side:T.DoubleSide}));add(f,x,y,z,p);f.userData={r:0,i};FLG.push(f)};

/* ======== SHASTRAGAR (armoury) : mahal ke uttar-pashchim mein ======== */
const AX0=-6.5,AZ0=-9.6,AG=new T.Group();AG.position.set(AX0,0,AZ0);CT.add(AG);
const ab=(w,h,d,x,y,z,m)=>bx(w,h,d,x,y,z,m,AG),ac=(a,b,h,x,y,z,m,s)=>cy(a,b,h,x,y,z,m,s,AG);
ab(7,.1,4.8,0,.05,0,stD);ab(6.6,.2,4.4,0,.2,0,marble);
ab(6.6,3.4,.35,0,2.0,-2.0,bw(1.7,.9));
for(const sx of[-1,1])for(const sz of[-1,1]){const x=sx*3,z=sz*1.9;ac(.22,.26,3.4,x,2.0,z,marble,12);ac(.34,.34,.18,x,.39,z,gold,12);ac(.32,.32,.16,x,3.78,z,gold,12);col(AX0+x,AZ0+z,.35)}
for(const sz of[-1,1])ab(6.9,.28,.28,0,3.85,sz*1.9,wood);for(const sx of[-1,1])ab(.28,.28,4.2,sx*3,3.85,0,wood);
{const g=new T.ConeGeometry(4.75,1.7,4);g.rotateY(Math.PI/4);const r=new T.Mesh(g,terra);r.scale.z=.68;add(r,0,4.84,0,AG)}
sp(.2,0,5.8,0,gold,AG);ac(.03,.03,1.0,0,6.4,0,dark,6);flag(0,6.6,0,AG,0);
{const b=new T.Mesh(new T.PlaneGeometry(4.2,.78),new T.MeshStandardMaterial({map:bnT('SHASTRAGAR'),roughness:.8}));add(b,0,3.2,2.12,AG)}
/* diwar par shastra: dhaal, tirchi talwarein, bhale, gadayein */
const shield=(r=.5)=>{const g=new T.Group(),d=new T.Mesh(new T.CylinderGeometry(r,r,.07,28).rotateX(Math.PI/2),bronze),rm=new T.Mesh(new T.TorusGeometry(r,.035,6,28),gold),bs=new T.Mesh(new T.SphereGeometry(r*.26,12,8),gold),ri=new T.Mesh(new T.TorusGeometry(r*.62,.02,5,24),red);
bs.scale.z=.6;bs.position.z=.05;ri.position.z=.04;g.add(d,rm,bs,ri);
for(let i=0;i<10;i++){const a=i/10*6.283,s=new T.Mesh(new T.SphereGeometry(.03,6,4),gold);s.position.set(Math.cos(a)*r*.8,Math.sin(a)*r*.8,.05);g.add(s)}return g};
const khadga=()=>{const g=new T.Group(),bl=new T.Mesh(new T.BoxGeometry(.075,.86,.014),steel),fu=new T.Mesh(new T.BoxGeometry(.02,.8,.018),mat(0x8a9096,.3,{metalness:.7})),tp=new T.Mesh(new T.ConeGeometry(.0535,.16,4),steel),gd=new T.Mesh(new T.BoxGeometry(.32,.045,.07),gold),gr=new T.Mesh(new T.CylinderGeometry(.024,.024,.2,8),red),pm=new T.Mesh(new T.SphereGeometry(.045,8,6),gold);
bl.position.y=.55;fu.position.y=.55;tp.rotation.y=Math.PI/4;tp.scale.z=.26;tp.position.y=1.06;gd.position.y=.1;gr.position.y=-.02;pm.position.y=-.15;g.add(bl,fu,tp,gd,gr,pm);return g};
const bowG2=new T.TorusGeometry(.5,.028,8,24,Math.PI).rotateZ(-Math.PI/2).rotateY(Math.PI/2);
const bowItem=()=>{const g=new T.Group(),l=new T.Mesh(bowG2,bowM),s=new T.Mesh(new T.CylinderGeometry(.005,.005,1,4),mat(0xf1ead8,1)),gp=new T.Mesh(new T.CylinderGeometry(.026,.026,.18,8),gripM);g.add(l,s,gp);g.scale.setScalar(1.2);return g};
const tarkash=()=>{const g=new T.Group(),q=new T.Mesh(new T.CylinderGeometry(.12,.09,.72,12),leath);g.add(q);for(const y of[-.22,.22]){const b=new T.Mesh(new T.CylinderGeometry(.125,.125,.05,12),gold);b.position.y=y;g.add(b)}
for(let i=0;i<6;i++){const a=arrowMesh(),an=i/6*6.283;a.scale.setScalar(.8);a.rotation.x=-Math.PI/2;a.position.set(Math.cos(an)*.05,.5,Math.sin(an)*.05);g.add(a)}g.rotation.z=.12;return g};
for(const s of[-1,1])add(shield(.5),s*1.15,2.55,-1.76,AG);
for(const s of[-1,1]){const b=new T.Mesh(new T.BoxGeometry(.07,1.2,.016),steel);b.rotation.z=s*.8;add(b,0,2.55,-1.76,AG)}
for(let i=0;i<5;i++){const x=-2.9+.35*i;ac(.025,.025,3,x,1.8,-1.62,wood,6);const t=new T.Mesh(new T.ConeGeometry(.05,.26,6),steel);add(t,x,3.43,-1.62,AG);sp(.045,x,3.2,-1.62,red,AG)}
ab(1.7,.08,.08,-2.2,1.4,-1.6,wood);ab(1.5,.08,.08,2.15,1.2,-1.6,wood);
for(let i=0;i<3;i++){const x=1.7+.45*i;ac(.03,.03,1.5,x,1.05,-1.6,wood,6);sp(.17,x,1.9,-1.6,gold,AG);for(let k=0;k<6;k++){const a=k/6*6.283,s=new T.Mesh(new T.ConeGeometry(.03,.1,5),steel);s.position.set(x+Math.cos(a)*.17,1.9,-1.6+Math.sin(a)*.17);s.rotation.set(Math.sin(a)*1.5,0,-Math.cos(a)*1.5);AG.add(s)}}
/* meza + yatra ka jhola */
ab(1.8,.1,.8,0,1.0,-1.25,wood);for(const sx of[-1,1])for(const sz of[-1,1])ac(.05,.05,.7,sx*.8,.65,-1.25+sz*.3,dark,6);col(AX0,AZ0-1.25,1.0);
ab(.6,.32,.36,0,1.21,-1.25,leath);ab(.64,.06,.4,0,1.4,-1.25,dark);ab(.1,.1,.04,0,1.3,-1.06,gold);
sp(.13,.6,1.18,-1.25,copper,AG);ac(.05,.07,.16,.6,1.35,-1.25,copper,8);{const r=new T.Mesh(new T.CylinderGeometry(.09,.09,.55,10).rotateZ(Math.PI/2),mat(0xe8d6a0,1));add(r,-.55,1.14,-1.25,AG)}
/* pedestal + 4 hathiyar */
const PD=[-2.25,-.75,.75,2.25],IC=['🏹','🎯','⚔','🛡'],NM=['Dhanush','Tarkash (tir ke saath)','Khadga (talwar)','Dhaal'],MK=[bowItem,tarkash,khadga,()=>shield(.5)],OY=[0,-.1,-.5,0];
const IT=PD.map((px,i)=>{ac(.3,.36,.8,px,.7,.2,wood,10);ac(.38,.38,.08,px,1.14,.2,gold,12);col(AX0+px,AZ0+.2,.45);
const w=new T.Group(),g=MK[i]();g.position.y=OY[i];w.add(g);add(w,px,1.9,.2,AG);
const rg=new T.Mesh(new T.TorusGeometry(.5,.03,6,24),new T.MeshBasicMaterial({color:0xffd24a}));rg.rotation.x=Math.PI/2;add(rg,px,.33,.2,AG);
const bm=new T.Mesh(new T.CylinderGeometry(.3,.3,3,10,1,true),glow(0xffd24a));add(bm,px,2.6,.2,AG);
return{i,g:w,ring:rg,beam:bm,x:AX0+px,z:AZ0+.2,x0:px,y0:1.9,z0:.2,st:0,fl:0,ph:i*1.3,ic:IC[i],nm:NM[i],got:false}});

/* ======== VIDAI AANGAN (royal farewell courtyard) : mahal ke uttar-purv mein ======== */
const VX0=6.8,VZ0=-9.6,VG=new T.Group();VG.position.set(VX0,0,VZ0);CT.add(VG);
const vb=(w,h,d,x,y,z,m)=>bx(w,h,d,x,y,z,m,VG),vc=(a,b,h,x,y,z,m,s)=>cy(a,b,h,x,y,z,m,s,VG);
vb(7.2,.12,5.0,0,.06,0,stD);vb(6.6,.18,4.4,0,.21,0,marble);
{const c1=cpT.clone();c1.needsUpdate=true;c1.repeat.set(1,2);fl(1.8,4.2,po(c1,7),0,.305,0,VG)}
for(const sx of[-1,1])for(const sz of[-1,1]){const x=sx*3,z=sz*1.9;vc(.17,.2,3.1,x,1.85,z,marble,12);vc(.26,.26,.14,x,.37,z,gold,12);vc(.23,.23,.12,x,3.36,z,gold,12);col(VX0+x,VZ0+z,.3)}
for(const sz of[-1,1])vb(6.5,.2,.2,0,3.5,sz*1.9,red);for(const sx of[-1,1])vb(.2,.2,3.9,sx*3,3.5,0,red);
{const g=new T.ConeGeometry(4.5,1.5,4);g.rotateY(Math.PI/4);const r=new T.Mesh(g,saf);r.scale.z=.68;add(r,0,4.35,0,VG)}
sp(.16,0,5.2,0,gold,VG);vc(.025,.025,.9,0,5.75,0,dark,6);
for(const sz of[-1,1]){vb(6.6,.5,.06,0,3.2,sz*1.95,red);vb(6.6,.06,.08,0,2.93,sz*1.95,gold)}
{const it=[];for(let k=0;k<=22;k++){const x=-3+6*k/22;it.push([x,2.9-.35*(1-(x/3)**2),k])}
inst(new T.SphereGeometry(.09,7,6),new T.MeshStandardMaterial({color:0xffffff,roughness:.8}),it,(p,d,c)=>{d.position.set(YX+VX0+p[0],YH+p[1],YZ+VZ0+2.0);c.setHex(p[2]%2?0xffb020:0xff6a1a)})}
{const r=fl(3.2,3.2,po(rgT,8,1),0,.1,3.7,VG);r.geometry=new T.CircleGeometry(1.6,32).rotateX(-Math.PI/2)}
{const it=[];for(let x=-3;x<=3;x+=1)it.push([x,2.9]);
inst(new T.CylinderGeometry(.13,.08,.08,8),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),it,(p,d,c)=>{d.position.set(YX+VX0+p[0],YH+.17,YZ+VZ0+p[1]);c.setHex(0xb5522b)});
inst(new T.ConeGeometry(.05,.16,6),new T.MeshBasicMaterial({color:0xffb347}),it,(p,d)=>{d.position.set(YX+VX0+p[0],YH+.3,YZ+VZ0+p[1])})}
const kalash=(x,y,z,p)=>{const g=new T.Group(),b=new T.Mesh(new T.SphereGeometry(.26,12,10),copper),n=new T.Mesh(new T.CylinderGeometry(.12,.17,.14,10),copper),c=new T.Mesh(new T.SphereGeometry(.12,10,8),mat(0x8a5a2a,.9));b.scale.y=.85;b.position.y=.24;n.position.y=.46;c.position.y=.62;g.add(b,n,c);
for(let i=0;i<6;i++){const a=i/6*6.283,l=new T.Mesh(new T.ConeGeometry(.05,.34,4),mat(0x2f8a3a,.8));l.position.set(Math.cos(a)*.1,.6,Math.sin(a)*.1);l.rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8);g.add(l)}return add(g,x,y,z,p)};
for(const s of[-1,1])kalash(s*3.3,.12,2.9,VG);
/* NPC helper */
const npc=(x,z,ry,o,k,y,p)=>{const h=human(o);h.g.scale.setScalar(k||1);h.g.rotation.y=ry;add(h.g,x,y||0,z,p);h.ry0=ry;return h};
const TN=[];
const collar=(h)=>{const n=new T.Mesh(new T.TorusGeometry(.2,.018,6,18),gold);n.rotation.x=Math.PI/2;n.position.set(0,.4,0);h.up.add(n)};
const queen=(x,z,cl,sw)=>{const h=npc(x,z,0,{cl,sw,hr:0x1a1008},1,.3,VG);
sp(.085,0,.62,-.12,mat(0x1a1008,1),h.up);cy(0,.1,.17,0,.8,0,gold,8,h.up);sp(.013,0,.585,.139,mat(0xc0102a,.5),h.up);collar(h);
bx(.44,.66,.035,0,.18,-.215,mat(sw,.9),h.up);bx(.46,.06,.04,0,-.12,-.215,gold,h.up);
{const hm=new T.Mesh(new T.TorusGeometry(.335,.02,5,18),gold);hm.rotation.x=Math.PI/2;hm.position.y=.03;h.g.add(hm)}
{const th=new T.Group(),pl=new T.Mesh(new T.CylinderGeometry(.16,.15,.025,14),gold),dy=new T.Mesh(new T.CylinderGeometry(.05,.035,.04,8),terra),fm=new T.Mesh(new T.ConeGeometry(.03,.09,6),new T.MeshBasicMaterial({color:0xffb347})),kt=new T.Mesh(new T.CylinderGeometry(.03,.025,.03,8),mat(0xc0102a,.6));
dy.position.y=.035;fm.position.y=.1;kt.position.set(.09,.03,.05);th.add(pl,dy,fm,kt);th.position.set(0,-.5,.1);th.rotation.x=1.3;h.ra.add(th);h.fm=fm}
h.ra.rotation.set(-1.3,0,.12);col(VX0+x,VZ0+z,.4);TN.push({h,cx:VX0+x,cz:VZ0+z,mx:.9});return h};
const prince=(x,z,cl,sw)=>{const h=npc(x,z,0,{cl,sw,hr:0x1a1008},1,.3,VG);cy(.1,.14,.2,0,.79,0,gold,10,h.up);sp(.04,0,.92,0,gold,h.up);collar(h);
h.ra.rotation.set(-1.1,0,-.35);h.la.rotation.set(-1.1,0,.35);col(VX0+x,VZ0+z,.4);TN.push({h,cx:VX0+x,cz:VZ0+z,mx:.9});return h};
const QK=queen(-1.8,-.5,0xf0e6c4,0xd9a21f),QS=queen(0,-.5,0x2a8a7a,0xe8c84a),QY=queen(1.8,-.5,0xb3202a,0xf1c232);
const BH=prince(-2.7,1.3,0xf1ead8,0x2f6a4a),SG=prince(2.7,1.3,0xf3e6c8,0x8a2a2a);

/* ---- Lakshman ---- */
const LK0=[-2.6,-7.4],L={x:LK0[0],z:LK0[1],ry:-Math.PI/2,mv:false};
const lk=npc(L.x,L.z,-Math.PI/2,{cl:0xe9e0c8,sw:0x2a6a9a,hr:0x1a1008});lk.ry0=-Math.PI/2;
cy(.1,.14,.2,0,.79,0,gold,10,lk.up);sp(.04,0,.92,0,gold,lk.up);collar(lk);
{const b=bowItem();b.scale.setScalar(.7);b.position.set(.02,.28,-.27);lk.up.add(b);
const q=new T.Group(),qc=new T.Mesh(new T.CylinderGeometry(.06,.05,.5,8),leath);q.add(qc);for(let i=0;i<3;i++){const a=arrowMesh();a.scale.setScalar(.55);a.rotation.x=-Math.PI/2;a.position.set((i-1)*.025,.4,0);q.add(a)}q.position.set(.15,.36,-.27);q.rotation.z=-.3;lk.up.add(q)}
lk.g.position.set(L.x,0,L.z);col(LK0[0],LK0[1],.4);

/* ---- Maharshi Vishwamitra (prasthan ke liye) + Lakshman ke saath ---- */
const beard=(h,l,c)=>{const b=new T.Mesh(new T.ConeGeometry(.1,l,8),mat(c||0xeeeeee,1));b.rotation.x=Math.PI;b.position.set(0,.56-.14-l/2+.04,.1);h.up.add(b)};
const vh=human({cl:0xd9892a,sw:0xc2631a,hr:0xc9c9c9});
{beard(vh,.55);const jt=new T.Mesh(new T.SphereGeometry(.12,8,6),mat(0xb8b8b8,1)),ml=new T.Mesh(new T.TorusGeometry(.17,.015,6,14),mat(0x5a3a1a,1)),bk=new T.Mesh(new T.CylinderGeometry(.14,.1,.7,8),mat(0xc9c9c9,1));
jt.position.set(0,.76,-.03);jt.scale.y=1.15;ml.rotation.x=Math.PI/2;ml.position.set(0,.4,.02);bk.position.set(0,.3,-.13);vh.up.add(jt,ml,bk);
const st=new T.Mesh(new T.CylinderGeometry(.03,.03,2,6),wood),kt=new T.Mesh(new T.SphereGeometry(.09,8,6),mat(0xb5522b,.8));st.position.set(0,-.4,.06);kt.position.set(0,-.55,.1);vh.ra.add(st);vh.la.add(kt)}
vh.g.scale.setScalar(1.12);
const au=new T.Sprite(new T.SpriteMaterial({map:auT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:.5}));au.scale.set(2.8,2.8,1);au.position.set(0,1.5,-.15);
const VM=new T.Group();VM.add(sh(vh.g),au);VM.visible=false;CT.add(VM);
const S={x:0,z:18.8,ry:Math.PI};

/* ======== PRASTHAN TORANA (Rajmarg ke ant par) ======== */
{const z=39,bT=bnT('PRASTHAN  ·  SHUBH YATRA');
for(const s of[-1,1]){cy(.5,.58,.4,s*3.8,.2,z,stD,12);cy(.3,.38,6.2,s*3.8,3.5,z,marble,14);cy(.46,.34,.5,s*3.8,6.75,z,gold,12);sp(.3,s*3.8,7.2,z,gold);col(s*3.8,z,.65);kalash(s*2.6,0,z+.5)}
bx(8.6,.55,.6,0,6.5,z,red);bx(8.9,.12,.75,0,6.86,z,gold);
for(const[zz,ry]of[[z+.32,0],[z-.32,Math.PI]]){const b=new T.Mesh(new T.PlaneGeometry(6.4,1.05),new T.MeshStandardMaterial({map:bT,roughness:.8}));b.rotation.y=ry;add(b,0,5.5,zz)}
const em=new T.Group(),dk=new T.Mesh(new T.CylinderGeometry(.8,.8,.14,28).rotateX(Math.PI/2),gold),dr=new T.Mesh(new T.CylinderGeometry(.46,.46,.17,24).rotateX(Math.PI/2),red);em.add(dk,dr);
for(let i=0;i<14;i++){const a=i/14*6.283,r=new T.Mesh(new T.ConeGeometry(.12,.5,4),gold);r.position.set(Math.sin(a)*1.15,Math.cos(a)*1.15,0);r.rotation.z=-a;em.add(r)}
add(em,0,8.0,z);M.em=em;
{const it=[];for(let x=-3.2;x<=3.2;x+=.8)it.push([x]);
inst(new T.CylinderGeometry(.13,.08,.08,8),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),it,(p,d,c)=>{d.position.set(YX+p[0],YH+.1,YZ+z-1.6);c.setHex(0xb5522b)});
inst(new T.ConeGeometry(.05,.16,6),new T.MeshBasicMaterial({color:0xffb347}),it,(p,d)=>{d.position.set(YX+p[0],YH+.23,YZ+z-1.6)})}}
flag(-8.2,4.6,34,CT,1,1);flag(8.2,4.6,34,CT,2,1);flag(-8.6,4.6,23,CT,3,1);flag(8.6,4.6,23,CT,4,1);
sh(CT);

/* ---- pushp-varsha (petals) ---- */
const PN=90,pp0=[],pgg=new T.BufferGeometry(),ppa=new Float32Array(PN*3);for(let i=0;i<PN;i++)pp0.push([rb(-4,4),rb(0,5),rb(-4,4)]);pgg.setAttribute('position',new T.BufferAttribute(ppa,3));
const pm=new T.PointsMaterial({color:0xff9a3a,size:.16,transparent:true,opacity:.4,depthWrite:false,fog:false}),pt=new T.Points(pgg,pm);pt.frustumCulled=false;pt.visible=false;CT.add(pt);

/* ======== mission logic ======== */
const FD=[
{n:'Mata Kaushalya',x:VX0-1.8,z:VZ0-.5,r:4.6,t:'Putra Ram, meri aankhon ke tare... Maharshi ki har aagya maanna, Lakshman ka haath mat chhodna. Mera <b>ashirwad</b> har kadam par tumhare saath hai. <i>Vijayi bhava!</i>',b:{h:QK,f:k=>QK.la.rotation.set(-1.7*k,0,.4*k)}},
{n:'Mata Sumitra',x:VX0,z:VZ0-.5,r:4.6,t:'Lakshman tumhara saaya hai, Ram. Jahan Ram, wahan Lakshman — ek-doosre ki raksha karna. Jao vatsa, Raghukul ka naam roshan karna.',b:{h:QS,f:k=>QS.la.rotation.set(-1.7*k,0,.4*k)}},
{n:'Mata Kaikeyi',x:VX0+1.8,z:VZ0-.5,r:4.6,t:'Ram, tum mujhe Bharat se bhi pyaare ho. Maharshi ki seva mein koi kami na rakhna, aur jaldi sakushal laut aana. <i>Shubham astu!</i>',b:{h:QY,f:k=>QY.la.rotation.set(-1.7*k,0,.4*k)}},
{n:'Bharat aur Shatrughna',x:VX0,z:VZ0+1.3,r:5.4,t:'<b>Bharat:</b> Bhaiya, aapke bina Ayodhya soona lagega. Jaldi lautna.<br><b>Shatrughna:</b> Hum aapki raah dekhenge, bhaiya! Jai Shri Ram!',b:{h:BH,f:k=>{BH.up.rotation.x=.4*k;SG.up.rotation.x=.4*k}}},
{n:'Guru Vashistha',x:2.8,z:7.6,r:5.2,t:'Dharma ka marg kathin hai, vatsa, par Maharshi Vishwamitra ke saath tum divya astra-vidya paoge. Gurukul ki shiksha yaad rakhna — <i>Vijayi bhava!</i>',b:{h:VS,f:k=>VS.la.rotation.set(-1.9*k,0,.2*k)}},
{n:'Raja Dasharath',x:0,z:7,r:5.4,t:'Putra Ram... mera hriday bhaari hai, par Raghukul ki reet hai — vachan nibhana. Jao, Maharshi ke saath, aur vijay ke saath laut aana. Ayodhya tumhari raah dekhegi.',b:{h:KG,f:k=>KG.ra.rotation.set(-1.9*k,0,-.2*k)}}];
const BL=FD.map(f=>Object.assign({t:0,k:0,on:false},f.b));
const PT=[[0,29.6],[0,36.5]],LW=[[-9.3,-7.0],[-9.3,12.5],[-3.2,17.5],[-1.2,19.3]];
const SL=['','1/5 Shastragar jao','','3/5 Parivar se vida','4/5 Maharshi se milo','5/5 Prasthan — Maharshi ke saath chalo'];
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));bm.visible=false;sc.add(bm);
const lock=()=>{if(!isTouch)try{cv.requestPointerLock()}catch(e){}},dpl=(x,z)=>Math.hypot(P.x-YX-x,P.z-YZ-z);
function hud(){document.querySelectorAll('#m10w i').forEach((e,i)=>e.classList.toggle('on',!!IT[i].got));$('m10f').textContent=M.fi+'/'+FD.length}
function conch(){if(!AC||muted)return;const t=AC.currentTime,o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(233,t);o.frequency.linearRampToValueAtTime(247,t+1.6);f.type='lowpass';f.frequency.value=900;
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.25);g.gain.setValueAtTime(.16,t+1.2);g.gain.exponentialRampToValueAtTime(.0001,t+1.9);o.connect(f);f.connect(g);g.connect(master);o.start(t);o.stop(t+2)}
function resetAll(){for(const it of IT){it.got=false;it.st=0;it.fl=0;it.g.visible=true;it.ring.visible=true;it.beam.visible=true;it.g.scale.setScalar(1);it.g.position.set(it.x0,it.y0,it.z0)}
for(const b of BL){b.t=0;b.k=0;b.f(0);b.on=false}
M.step=1;M.fi=0;M.got=0;M.wi=0;M.lw=-1;M.warn=0;M.burst=0;M.dip=0;S.x=0;S.z=18.8;S.ry=Math.PI;L.x=LK0[0];L.z=LK0[1];L.ry=-Math.PI/2;L.mv=false;lk.ry0=-Math.PI/2;lk.g.rotation.y=-Math.PI/2;VM.rotation.y=Math.PI;hud()}
function start(){M5.stop();M6.stop();M7.stop();M8.stop();M9.stop();M.on=true;resetAll();
for(const i of['m2p','m3p','m4p','m5p','m6p','m7p','m8p','m8v','m9p'])$(i).style.display='none';$('m10p').style.display=$('m10b').style.display='';
missionTimeout(()=>say('📜 Mission 10 · Departure from Ayodhya','Raja Dasharath ne Maharshi Vishwamitra ke saath jaane ki anumati de di hai. Pehle mahal ke uttar-pashchim mein <b>Shastragar</b> jaakar <b>hathiyar pack</b> karo, phir <b>royal parivar</b> se vida lo aur Maharshi ke saath <b>prasthan</b> karo.',12000),400)}
function stop(){M.on=false;M.step=0;M.dip=0;$('m10p').style.display=$('m10b').style.display=$('m10d').style.display='none';bm.visible=false;VM.visible=false;pt.visible=false;L.mv=false}
function grab(it){it.got=true;it.st=1;it.fl=0;it.ring.visible=false;it.beam.visible=false;M.got++;blip(660,990);toast(it.ic+' '+it.nm+' pack hua ('+M.got+'/4)');hud();
if(M.got>=4){M.step=3;M.fi=0;hud();missionTimeout(()=>{if(M.on&&M.step===3)say('Lakshman','Bhaiya, sab hathiyar pack ho gaye! Ab chaliye — <b>Mata Kaushalya, Mata Sumitra, Mata Kaikeyi</b> aur <b>Bharat–Shatrughna</b> Vidai Aangan (mahal ke uttar-purv) mein aapka intezaar kar rahe hain. Phir Guru Vashistha aur Pitashri.',12000)},900)}}
function pr(){if(!M.on||!started||won||M.step!==3)return;const f=FD[M.fi];if(dpl(f.x,f.z)>f.r)return toast('🙏 Unke paas jao');
M.burst=3;M.dip=1;BL[M.fi].t=4.2;BL[M.fi].on=true;blip(523,1046);missionTimeout(()=>blip(659,1318),220);say(f.n,f.t,10000);M.fi++;hud();
if(M.fi===4)M.lw=0;
if(M.fi>=FD.length){M.step=4;conch();missionTimeout(()=>{if(M.on&&M.step===4)say('Guru Vashistha','Ab Maharshi Vishwamitra aur Lakshman <b>Dakshin Dwar</b> par tumhari pratiksha kar rahe hain. Jao, Ram — prasthan ka samay ho gaya.',10000)},3800)}
else toast('🙏 Vida '+M.fi+'/'+FD.length)}
function tgt(){const s=M.step;if(s===1)return[AX0,AZ0+2.5,'Shastragar'];
if(s===2){let b=1e9,r=null;for(const it of IT)if(!it.got){const d=dpl(it.x,it.z);if(d<b){b=d;r=[it.x,it.z,it.nm]}}return r||[AX0,AZ0,'Shastragar']}
if(s===3){const f=FD[M.fi];return[f.x,f.z,f.n]}
if(s===4||s===5)return[S.x,S.z,'Maharshi'];return null}
const ft=(x,z,r0,mx)=>{const dx=P.x-YX-x,dz=P.z-YZ-z;if(Math.hypot(dx,dz)>14)return r0;let e=Math.atan2(dx,dz)-r0;e=Math.atan2(Math.sin(e),Math.cos(e));return r0+Math.max(-mx,Math.min(mx,e))};
const trn=(g,a,k)=>{let e=a-g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));g.rotation.y+=e*Math.min(1,k)};
function tick(dt){const tc=isTouch&&M.on&&started&&!won,f0=M.step===3?FD[M.fi]:null;
$('m10d').style.display=tc&&f0&&dpl(f0.x,f0.z)<f0.r?'block':'none';
if(!M.on||!started||won)return;M.mv=false;if(M.burst>0)M.burst-=dt;if(M.dip>0)M.dip-=dt*1.2;
const s=M.step;
if(s===1&&dpl(AX0,AZ0+1.6)<6.5){M.step=2;blip(500,800);say('Lakshman','Pranam bhaiya! Maine sab taiyaar rakha hai — <b>dhanush, tarkash, khadga aur dhaal</b>. Ek-ek ke paas jaakar unhe <b>pack</b> kar lijiye.',11000)}
else if(s===2){for(const it of IT)if(!it.got&&dpl(it.x,it.z)<2.3){grab(it);break}}
else if(s===4){if(dpl(S.x,S.z)<4.5){M.step=5;M.wi=0;M.burst=2.5;blip(523,1046);conch();say('Maharshi Vishwamitra','Ayushman bhav, Ram! Chalo — Sarayu ke tat par Bala aur Atibala vidya ka samay ho gaya. Mere saath-saath chalna; Rajmarg par Ayodhyavasi tumhein vida dene aaye hain.',11000)}
else S.ry=ft(S.x,S.z,Math.PI,.8)}
else if(s===5){const t=PT[M.wi],dx=t[0]-S.x,dz=t[1]-S.z,d=Math.hypot(dx,dz),ps=dpl(S.x,S.z);
if(d<.12){if(M.wi===PT.length-1){if(ps<5.5){M.step=6;blip(1046,1568);missionTimeout(()=>blip(1046,1568),450);M.burst=4;
say('Maharshi Vishwamitra','Prasthan! Ayodhya peeche rahi, ab dharm ka marg aage hai. Sarayu ki or chalo, Ram aur Lakshman — <b>Jai Shri Ram!</b>',11000);
markMissionComplete(10);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m10win').style.display='flex'},4800)}
else{M.warn-=dt;if(M.warn<=0){M.warn=5;toast('🧘 Maharshi aapki pratiksha kar rahe hain')}}}
else M.wi++}
else if(ps<10){const st=Math.min(d,2.4*Math.min(SM,3)*dt);S.x+=dx/d*st;S.z+=dz/d*st;S.ry=Math.atan2(dx,dz);M.mv=true}
else{M.warn-=dt;if(M.warn<=0){M.warn=5;toast('🧘 Maharshi ruk gaye — unke saath chalo')}}}
/* Lakshman: armoury se Dakshin Dwar tak chalte hain, phir Maharshi ke saath */
if(M.step<5&&M.lw>=0&&M.lw<LW.length){const t=LW[M.lw],dx=t[0]-L.x,dz=t[1]-L.z,d=Math.hypot(dx,dz),st=3.6*Math.min(SM,5)*dt;
if(d<=st){L.x=t[0];L.z=t[1];M.lw++;if(M.lw>=LW.length)lk.ry0=Math.PI}else{L.x+=dx/d*st;L.z+=dz/d*st;L.ry=Math.atan2(dx,dz)}L.mv=true}
else if(M.step<5){L.mv=false;L.ry=ft(L.x,L.z,lk.ry0,.9)}
if(M.step>=5){const ax=S.x+1.1,az=S.z-.9;L.x+=(ax-L.x)*Math.min(1,dt*3);L.z+=(az-L.z)*Math.min(1,dt*3);L.ry=S.ry;L.mv=M.mv}
$('m10s').textContent=M.step>5?'Poora ✅':M.step===2?'2/5 Hathiyar '+M.got+'/4':M.step===3?'3/5 Vida '+M.fi+'/'+FD.length+' — '+FD[Math.min(M.fi,FD.length-1)].n:SL[M.step];
const a=$('oa');if(M.step>5){$('og').textContent='✅ Mission 10 poora';$('od').textContent='';a.style.display='none';bm.visible=false;return}
const t=tgt(),dx=YX+t[0]-P.x,dz=YZ+t[1]-P.z;$('og').textContent=t[2]+':';$('od').textContent=Math.round(Math.hypot(dx,dz))+' m';a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;
bm.visible=true;bm.position.set(YX+t[0],H(YX+t[0],YZ+t[1])+20,YZ+t[1])}
function cam_(){if(!M.on||M.dip<=0)return;const k=Math.sin(Math.min(1,M.dip)*Math.PI);cam.rotation.x-=k*.32;cam.position.y-=k*.28}
function anim(t,dt){const on=M.on;if(!on&&Math.hypot(P.x-YX,P.z-YZ)>90)return;
for(const f of FLG)f.rotation.y=f.userData.r+Math.sin(t*3+f.userData.i)*.25;M.em.rotation.z=t*.25;
for(const it of IT){if(it.st===2)continue;
if(it.st===1){it.fl+=dt*1.8;const e=Math.min(1,it.fl),k=e*e*(3-2*e);V3.set(P.x,P.y-.35,P.z);AG.worldToLocal(V3);
it.g.position.set(it.x0+(V3.x-it.x0)*k,it.y0+(V3.y-it.y0)*k,it.z0+(V3.z-it.z0)*k);it.g.scale.setScalar(1-.92*k);it.g.rotation.y+=dt*8;if(e>=1){it.st=2;it.g.visible=false}}
else{it.g.rotation.y=t*.9+it.ph;it.g.position.y=it.y0+Math.sin(t*1.6+it.ph)*.07;it.beam.material.opacity=(on?.2:.09)+.07*Math.sin(t*3+it.ph)}}
for(const b of BL){if(b.t>0)b.t-=dt;b.k+=((b.t>0?1:0)-b.k)*Math.min(1,dt*5);if(b.k>.003||b.t>0)b.f(b.k);else if(b.on){b.f(0);b.on=false}}
for(const q of TN)trn(q.h.g,ft(q.cx,q.cz,q.h.ry0,q.mx),dt*4);
for(const h of[QK,QS,QY])h.fm.scale.y=1+.2*Math.sin(t*9+h.ry0*3+h.g.position.x);
/* Lakshman */
lk.g.position.set(L.x,0,L.z);trn(lk.g,L.ry,dt*(L.mv?8:4));{const sw=L.mv?Math.sin(t*5)*.45:0;lk.ra.rotation.x=sw;lk.la.rotation.x=-sw;lk.g.position.y=L.mv?Math.abs(Math.sin(t*5))*.03:0}
/* Maharshi */
VM.visible=on&&M.step>=4;
if(VM.visible){VM.position.set(S.x,M.mv?Math.abs(Math.sin(t*5))*.03:0,S.z);trn(VM,S.ry,dt*5);const sw=M.mv?Math.sin(t*5)*.45:0;vh.ra.rotation.x=sw;vh.la.rotation.x=-sw;au.material.opacity=.45+.12*Math.sin(t*2)}
/* nagarvasi vida dete hue */
if(on&&M.step===5)for(const c of CR){if(Math.hypot(c.x-S.x,c.z-S.z)<9){c.h.ra.rotation.x=-2.6+Math.sin(t*7+c.ph)*.4;c.h.up.rotation.z=Math.sin(t*3+c.ph)*.05}}
/* pushp-varsha */
const fx=on&&M.step>=5?S.x:P.x-YX,fz=on&&M.step>=5?S.z:P.z-YZ;pt.visible=on&&(M.burst>0||M.step===5);
if(pt.visible){for(let i=0;i<PN;i++){const p=pp0[i];ppa[i*3]=fx+p[0]+Math.sin(t*.9+i)*.35;ppa[i*3+1]=((p[1]-t*.7)%5+5)%5;ppa[i*3+2]=fz+p[2]+Math.cos(t*.7+i)*.3}pgg.attributes.position.needsUpdate=true;pm.opacity=.3+.6*Math.min(1,Math.max(0,M.burst))}
bm.material.opacity=.16+.08*Math.sin(t*3)}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.repeat)return;if(e.code==='KeyE')pr()});
$('m10d').addEventListener('click',pr);$('m10d').addEventListener('touchstart',e=>{e.preventDefault();pr()},{passive:false});
return{tick,anim,start,stop,cam:cam_}})();

