/* ======== MISSION 8 : Night Patrol (Rajodyan - shahi bagh mein raat-gasht) ======== */
const M8=(()=>{
const {mat,sh,human}=M4,{say,toast,blip}=MM,GN='Mantri Jayant';
const M={on:false,step:0,cloak:false,sneak:false,sa:0,caught:0,alerts:0,grace:0,flash:0,dawn:false,nt:0,t:0,lit:false};
const rs=(()=>{let s=8008;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})(),rb=(a,b)=>a+(b-a)*rs();
const CT=new T.Group();CT.position.set(QX,QH,QZ);sc.add(CT);
const add=(o,x,y,z)=>{o.position.set(x,y,z);CT.add(o);return o},col=(x,z,r)=>cols.push([QX+x,QZ+z,r]);
const marble=mat(0xd9d3c4,.7),stone=mat(0x9a9488,.95),stD=mat(0x6e685e,1),gold=mat(0xf1c232,.4,{metalness:.5}),wood=mat(0x8a6a3a,.9),sand=mat(0xe2cfa0,.9),domeM=mat(0xe9c46a,.4,{metalness:.4}),leafM=mat(0x2c6a2e,1),darkC=mat(0x141c2e,1);
const GP=[QX-14.2,QZ+6.4],SP=[QX-14.6,QZ+4.0],cl8=(a,b)=>Math.hypot(P.x-a,P.z-b);
/* ---- textures ---- */
const brickT=cvs(128,128,(c,w,h)=>{c.fillStyle='#8a5a3c';c.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<4;x++){const v=130+rs()*50|0;c.fillStyle=`rgb(${v+20},${v-30},${v-60})`;c.fillRect(x*32+(y%2?16:0)-16+2,y*16+2,28,12)}});brickT.repeat.set(6,1);
const hedgeT=cvs(64,64,(c,w,h)=>{c.fillStyle='#1f5a2a';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){const v=60+rs()*80|0;c.fillStyle=`rgb(${v*.4|0},${v},${v*.4|0})`;c.fillRect(rs()*w,rs()*h,3,3)}});
const lawnT=cvs(128,128,(c,w,h)=>{c.fillStyle='#4a7a38';c.fillRect(0,0,w,h);for(let i=0;i<1400;i++){const v=90+rs()*90|0;c.fillStyle=`rgb(${v*.5|0},${v},${v*.35|0})`;c.fillRect(rs()*w,rs()*h,2,3)}});lawnT.repeat.set(10,9);
const tileT=cvs(128,128,(c,w,h)=>{c.fillStyle='#d4cab2';c.fillRect(0,0,w,h);c.strokeStyle='#9b8f74';c.lineWidth=3;c.strokeRect(0,0,w,h);for(let i=0;i<300;i++){const v=170+rs()*50|0;c.fillStyle=`rgba(${v},${v-8},${v-30},.4)`;c.fillRect(rs()*w,rs()*h,3,3)}});
const plT=cvs(256,256,(c,w,h)=>{c.fillStyle='#d4cab2';c.fillRect(0,0,w,h);c.translate(128,128);c.strokeStyle='#8a7a58';c.lineWidth=4;for(const r of[120,86,50]){c.beginPath();c.arc(0,0,r,0,6.283);c.stroke()}for(let i=0;i<12;i++){c.rotate(.5236);c.beginPath();c.moveTo(0,-50);c.lineTo(0,-120);c.stroke()}});plT.wrapS=plT.wrapT=T.ClampToEdgeWrapping;
const glT=cvs(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,210,120,.9)');g.addColorStop(1,'rgba(255,160,60,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});glT.wrapS=glT.wrapT=T.ClampToEdgeWrapping;
const mnT=cvs(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,240,1)');g.addColorStop(.35,'rgba(250,250,225,.95)');g.addColorStop(.4,'rgba(200,215,255,.35)');g.addColorStop(1,'rgba(150,170,255,0)');c.fillStyle=g;c.fillRect(0,0,128,128)});mnT.wrapS=mnT.wrapT=T.ClampToEdgeWrapping;
const iconT=(txt,clr)=>{const t=cvs(64,64,(c,w,h)=>{c.font='bold 54px sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=6;c.strokeStyle='#000';c.strokeText(txt,32,34);c.fillStyle=clr;c.fillText(txt,32,34)});t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
const ringT=cvs(64,64,c=>{c.strokeStyle='#ffd24a';c.lineWidth=5;c.beginPath();c.arc(32,32,24,0,6.283);c.stroke();c.fillStyle='#ffd24a';c.beginPath();c.arc(32,32,5,0,6.283);c.fill()});ringT.wrapS=ringT.wrapT=T.ClampToEdgeWrapping;
/* ---- lawn, pagdandi, paved cross-paths, plaza ---- */
const flat=(w,d,m,x,y,z,po)=>{const g=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),m);g.receiveShadow=true;return add(g,x,y,z)};
const po=n=>({polygonOffset:true,polygonOffsetFactor:-n,polygonOffsetUnits:-n});
flat(34,31,mat(0xffffff,1,Object.assign({map:lawnT},po(2))),0,.06,0);
{const t1=tileT.clone();t1.needsUpdate=true;t1.repeat.set(11,1);const t2=tileT.clone();t2.needsUpdate=true;t2.repeat.set(1,10);
flat(34,3.2,mat(0xffffff,1,Object.assign({map:t1},po(3))),0,.07,0);flat(3.2,31,mat(0xffffff,1,Object.assign({map:t2},po(3))),0,.07,0);
const pl=new T.Mesh(new T.CircleGeometry(6,36).rotateX(-Math.PI/2),mat(0xffffff,1,Object.assign({map:plT},po(4))));pl.receiveShadow=true;add(pl,0,.08,0)}
{const xa=tx(QZ)-1.5,xb=QX-17,w=xb-xa,g=new T.PlaneGeometry(w,3.2,Math.ceil(w),1);g.rotateX(-Math.PI/2);const p=g.attributes.position,mx=(xa+xb)/2;for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i)+mx,QZ)+.07);
const t=cvs(128,128,(c,w2,h2)=>{c.fillStyle='#a8845a';c.fillRect(0,0,w2,h2);for(let i=0;i<900;i++){const v=120+rs()*80|0;c.fillStyle=`rgb(${v+30},${v},${v-40})`;c.fillRect(rs()*w2,rs()*h2,2,2)}});t.repeat.set(w/3,1);
const q=new T.Mesh(g,mat(0xffffff,1,{map:t,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));q.position.set(mx,0,QZ);q.receiveShadow=true;sc.add(q)}
sign(tx(QZ)+3,QZ+3.5,'RAJODYAN');
/* ---- boundary wall (brick) + gate pillars + torana ---- */
const brickM=mat(0xffffff,.95,{map:brickT});
const wall=(x1,z1,x2,z2)=>{const l=Math.hypot(x2-x1,z2-z1),a=Math.atan2(z2-z1,x2-x1),m=new T.Mesh(new T.BoxGeometry(l,2.4,.5),brickM);m.rotation.y=-a;add(sh(m),(x1+x2)/2,1.2,(z1+z2)/2);
const cp=new T.Mesh(new T.BoxGeometry(l+.1,.2,.7),stD);cp.rotation.y=-a;add(cp,(x1+x2)/2,2.5,(z1+z2)/2);for(let s=0;s<=l;s+=1.2)col(x1+(x2-x1)*s/l,z1+(z2-z1)*s/l,.7)};
wall(-17,-15.5,17,-15.5);wall(-17,15.5,17,15.5);wall(-17,-15.5,-17,-2.4);wall(-17,2.4,-17,15.5);wall(17,-15.5,17,-2.4);wall(17,2.4,17,15.5);
for(const[gx,gz]of[[-17,-2.9],[-17,2.9],[17,-2.9],[17,2.9]]){add(sh(new T.Mesh(new T.CylinderGeometry(.35,.42,4.2,10),marble)),gx,2.1,gz);add(new T.Mesh(new T.SphereGeometry(.34,10,8),gold),gx,4.4,gz);col(gx,gz,.5)}
add(sh(new T.Mesh(new T.BoxGeometry(.5,.45,6.4),marble)),-17,4.1,0);add(new T.Mesh(new T.BoxGeometry(.3,.25,6.0),gold),-17,3.7,0);
/* ---- hedges (cover) ---- */
const hedgeM=mat(0xffffff,1,{map:hedgeT}),HG=[[-13,-8,-6,-8],[6,-8,13,-8],[-13,8,-6,8],[6,8,13,8],[-6,-8,-6,-4],[6,-8,6,-4],[-6,8,-6,4],[6,8,6,4],[-12,-3.5,-9,-3.5],[9,3.5,12,3.5],[-12,3.5,-9,3.5],[9,-3.5,12,-3.5]],HB=[];
for(const[a,b,c,d]of HG){const l=Math.hypot(c-a,d-b),an=Math.atan2(d-b,c-a),m=new T.Mesh(new T.BoxGeometry(l+.8,1.7,1.1),hedgeM);m.rotation.y=-an;add(sh(m),(a+c)/2,.85,(b+d)/2);
for(let s=0;s<=l;s+=.8){const x=a+(c-a)*s/l,z=b+(d-b)*s/l;col(x,z,.65);HB.push([QX+x,QZ+z,.7])}}
/* ---- fountain (jal-kund) ---- */
const waterM=new T.MeshStandardMaterial({color:0x2a6a82,roughness:.15,metalness:.2,transparent:true,opacity:.88,emissive:0x0a2a3a,emissiveIntensity:.4});
{const g=new T.Group();g.add(new T.Mesh(new T.CylinderGeometry(3.1,3.3,.8,28).translate(0,.4,0),marble),new T.Mesh(new T.CylinderGeometry(2.8,2.8,.05,28).translate(0,.72,0),waterM),new T.Mesh(new T.CylinderGeometry(.3,.45,1.9,12).translate(0,1.6,0),marble),new T.Mesh(new T.CylinderGeometry(1.3,.9,.4,20).translate(0,2.4,0),marble),new T.Mesh(new T.CylinderGeometry(1.1,1.1,.05,20).translate(0,2.62,0),waterM),new T.Mesh(new T.SphereGeometry(.22,10,8).translate(0,2.95,0),gold));add(sh(g),0,.05,0);col(0,0,3.3)}
const SN=44,spA=[],spg=new T.BufferGeometry(),spp=new Float32Array(SN*3);for(let i=0;i<SN;i++)spA.push(rs()*6.283);spg.setAttribute('position',new T.BufferAttribute(spp,3));
add(new T.Points(spg,new T.PointsMaterial({color:0xcfe8ff,size:.13,transparent:true,opacity:.85,depthWrite:false})),0,.05,0).frustumCulled=false;
/* ---- pavilion (chhatri) ---- */
{const g=new T.Group();g.add(new T.Mesh(new T.CylinderGeometry(2.6,2.7,.3,24).translate(0,.15,0),marble));for(const[sx,sz]of[[1,1],[1,-1],[-1,1],[-1,-1]]){g.add(new T.Mesh(new T.CylinderGeometry(.16,.2,2.8,10).translate(sx*1.8,1.7,sz*1.8),marble));col(sx*1.8,11.4+sz*1.8,.3)}
g.add(new T.Mesh(new T.CylinderGeometry(2.7,2.7,.2,24).translate(0,3.2,0),marble),new T.Mesh(new T.SphereGeometry(2.2,20,10,0,6.2832,0,1.5708).translate(0,3.3,0),domeM),new T.Mesh(new T.ConeGeometry(.12,.6,8).translate(0,5.8,0),gold));
const bn=new T.Mesh(new T.BoxGeometry(2.4,.4,.6).translate(0,.5,1.5),wood);g.add(bn);add(sh(g),0,.06,11.4)}
/* ---- statues: archer + simha ---- */
{const g=new T.Group();g.add(new T.Mesh(new T.BoxGeometry(1.3,1.1,1.3).translate(0,.55,0),stD));const st=human({cl:0xbdb6a6,sw:0xbdb6a6,hr:0x8d867a});st.g.position.y=1.1;st.g.scale.setScalar(1.15);st.la.rotation.x=-1.2;g.add(st.g);add(sh(g),0,.06,-11.6);col(0,-11.6,.9)}
for(const z of[-3.6,3.6]){const g=new T.Group();g.add(new T.Mesh(new T.BoxGeometry(1.4,.7,1.9).translate(0,.35,0),stD),new T.Mesh(new T.BoxGeometry(.9,.8,1.2).translate(0,1.1,-.2),marble),new T.Mesh(new T.SphereGeometry(.45,10,8).translate(0,1.6,.5),marble),new T.Mesh(new T.SphereGeometry(.6,10,8).translate(0,1.5,.35).scale(1,1,.5),stone));g.rotation.y=-Math.PI/2;add(sh(g),-19.6,.06,z);col(-19.6,z,.9)}
/* ---- ornamental trees ---- */
for(const[x,z]of[[-15,-13.5],[15,-13.5],[-15,13.5],[15,13.5],[-15,-10],[15,10]]){const g=new T.Group();g.add(new T.Mesh(new T.CylinderGeometry(.25,.4,3.4,8).translate(0,1.7,0),darkW0()));for(let i=0;i<3;i++)g.add(new T.Mesh(new T.IcosahedronGeometry(1.5-i*.2,1).translate(rb(-.4,.4),3.6+i*.9,rb(-.4,.4)),leafM));add(sh(g),x,.06,z);col(x,z,.55)}
function darkW0(){return mat(0x4a3626,1)}
/* ---- flower beds (instanced) ---- */
{const FB=[];for(const z of[-14.2,14.2])for(let x=-14;x<=14;x+=.8)for(let k=0;k<2;k++)FB.push({x:x+rb(-.2,.2),z:z+rb(-.5,.5),h:rs()});
inst(new T.SphereGeometry(.16,6,5),new T.MeshStandardMaterial({color:0xffffff,roughness:.8}),FB,(f,d,c)=>{d.position.set(QX+f.x,QH+.35,QZ+f.z);c.setHSL(f.h<.5?.95+f.h*.1:.1+f.h*.1,.8,.6)});
const bd=new T.Mesh(new T.BoxGeometry(30,.3,1.6),mat(0x4a3220,1));add(bd,0,.15,-14.2);add(bd.clone(),0,.15,14.2)}
/* ---- palace wing (Antahpur) ---- */
const winM=new T.MeshStandardMaterial({color:0x3a2a14,emissive:0xffc860,emissiveIntensity:.15,roughness:.8});
{const g=new T.Group();g.add(new T.Mesh(new T.BoxGeometry(7,5.2,21).translate(23,2.6,0),sand),new T.Mesh(new T.BoxGeometry(7.4,.5,21.4).translate(23,5.45,0),stD),new T.Mesh(new T.SphereGeometry(2.6,20,12,0,6.2832,0,1.5708).translate(22.6,5.7,0),domeM),new T.Mesh(new T.ConeGeometry(.14,.9,8).translate(22.6,8.7,0),gold),new T.Mesh(new T.BoxGeometry(.6,.5,21).translate(19,4.85,0),marble));
for(let i=0;i<8;i++)g.add(new T.Mesh(new T.CylinderGeometry(.26,.3,4.6,10).translate(19,2.3,-9.45+i*2.7),marble));
for(const z of[-8,-5.4,-2.8,2.8,5.4,8])g.add(new T.Mesh(new T.BoxGeometry(.1,1.6,1).translate(19.52,2.5,z),winM));
g.add(new T.Mesh(new T.BoxGeometry(.14,2.6,1.9).translate(19.52,1.3,0),mat(0x3a2410,.9)),new T.Mesh(new T.BoxGeometry(.16,.2,2.1).translate(19.52,2.7,0),gold));
for(const z of[-9.6,9.6])g.add(new T.Mesh(new T.SphereGeometry(.9,12,8,0,6.2832,0,1.5708).translate(22.6,5.7,z),domeM));
for(let i=0;i<3;i++)g.add(new T.Mesh(new T.BoxGeometry(1.2-i*.3,.2,4.6-i*.4).translate(18.9+i*.3,.1+i*.2,0),marble));
add(sh(g),0,.05,0);
for(let z=-10.6;z<=10.7;z+=1.6)col(20.2,z,1);for(let x=21.5;x<=27;x+=1.6){col(x,-10.8,1);col(x,10.8,1)}for(let z=-10;z<=10;z+=1.6)col(27,z,1)}
/* ---- torches, halos, real lights ---- */
const TP=[[-15.5,-2.8],[-15.5,2.8],[-6.4,2.2],[6.4,-2.2],[2.2,6.4],[-2.2,-6.4],[15.5,-4],[15.5,4],[-14,-12.5],[14,-12.5],[-14,12.5],[14,12.5]],FLS=[],FLM=new T.MeshBasicMaterial({color:0xffa23a}),HALO=new T.SpriteMaterial({map:glT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,opacity:0});
for(const[x,z]of TP){const g=new T.Group();g.add(new T.Mesh(new T.CylinderGeometry(.06,.09,1.8,6).translate(0,.9,0),wood),new T.Mesh(new T.CylinderGeometry(.22,.1,.2,10).translate(0,1.85,0),gold));const f=new T.Mesh(new T.ConeGeometry(.14,.5,7).translate(0,2.2,0),FLM);g.add(f);FLS.push(f);const h=new T.Sprite(HALO);h.scale.set(3.4,3.4,1);h.position.y=2.2;g.add(h);add(sh(g),x,.06,z);col(x,z,.18)}
const LT=[[0,3.6,0,20],[-14,3.4,0,16],[15,3.6,0,18]].map(a=>{const l=new T.PointLight(0xffb060,0,a[3]);l.position.set(QX+a[0],QH+a[1],QZ+a[2]);sc.add(l);return l});
/* ---- Mantri Jayant + chhaya-vastra stand ---- */
const jy=human({cl:0xf3e6c8,sw:0x2a4a8a,hr:0x1a1008});{const ln=new T.Mesh(new T.BoxGeometry(.14,.2,.14),new T.MeshBasicMaterial({color:0xffd27a}));ln.position.set(0,-.5,.14);jy.ra.add(ln);jy.ra.rotation.x=-.6;const pg=new T.Mesh(new T.CylinderGeometry(.16,.18,.14,10),mat(0xe8791a,.9));pg.position.set(0,.7,0);jy.up.add(pg)}
jy.g.position.set(GP[0]-QX,.06,GP[1]-QZ);CT.add(sh(jy.g));col(GP[0]-QX,GP[1]-QZ,.5);
const cloakG=new T.Group();{const sd=new T.Group();for(const s of[-1,1])sd.add(new T.Mesh(new T.CylinderGeometry(.05,.07,1.7,6).translate(s*.5,.85,0),wood));sd.add(new T.Mesh(new T.BoxGeometry(1.2,.07,.07).translate(0,1.65,0),wood));add(sh(sd),SP[0]-QX,.06,SP[1]-QZ);
cloakG.add(new T.Mesh(new T.BoxGeometry(.9,1.2,.05).translate(0,1.05,0),darkC),new T.Mesh(new T.BoxGeometry(.9,.05,.08).translate(0,1.65,0),gold));add(cloakG,SP[0]-QX,.06,SP[1]-QZ);col(SP[0]-QX,SP[1]-QZ,.7)}
/* ---- night sky: stars + moon + jugnu ---- */
const SKN=520,skp=new Float32Array(SKN*3);for(let i=0;i<SKN;i++){const a=rs()*6.283,e=.08+rs()*1.4,r=200;skp[i*3]=Math.cos(a)*Math.cos(e)*r;skp[i*3+1]=Math.sin(e)*r;skp[i*3+2]=Math.sin(a)*Math.cos(e)*r}
const skg=new T.BufferGeometry();skg.setAttribute('position',new T.BufferAttribute(skp,3));const stars=new T.Points(skg,new T.PointsMaterial({color:0xffffff,size:1.7,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));stars.frustumCulled=false;stars.visible=false;sc.add(stars);
const moon=new T.Sprite(new T.SpriteMaterial({map:mnT,transparent:true,opacity:0,fog:false,depthWrite:false}));moon.scale.set(34,34,1);moon.visible=false;sc.add(moon);
const FN=50,ffp=new Float32Array(FN*3);for(let i=0;i<FN;i++){ffp[i*3]=rb(-16,16);ffp[i*3+1]=.6+rs()*3;ffp[i*3+2]=rb(-14,14)}
const ffg=new T.BufferGeometry();ffg.setAttribute('position',new T.BufferAttribute(ffp,3));const ffm=new T.PointsMaterial({color:0xd8ff7a,size:.2,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false});add(new T.Points(ffg,ffm),0,0,0).frustumCulled=false;
const hemi=sc.children.find(o=>o.isHemisphereLight),dayC=new T.Color(0xa7b6ae),nightC=new T.Color(0x070b16),hD=new T.Color(0xdfe9e4),hN=new T.Color(0x6f86c8),sD=new T.Color(0xfff0cf),sN=new T.Color(0x8fa6ff),tmpC=new T.Color();
/* ---- intruders (chhadmaveshi ghuspaithiye) ---- */
const qM=new T.SpriteMaterial({map:iconT('?','#ffd24a'),transparent:true,depthWrite:false,fog:false}),eM=new T.SpriteMaterial({map:iconT('!','#ff4a3a'),transparent:true,depthWrite:false,fog:false}),rgM=new T.SpriteMaterial({map:ringT,transparent:true,depthTest:false,depthWrite:false,fog:false});
const coneG=new T.CircleGeometry(1,18,-Math.PI/2-.988,1.976).rotateX(-Math.PI/2),coneM=new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide,fog:false});
const IR=[[[-11,-6],[-7.5,-6],[-7.5,-1],[-14.5,-1],[-14.5,-6]],[[11,6],[7.5,6],[7.5,1],[14.5,1],[14.5,6]],[[4.2,-4.2],[-4.2,-4.2],[-4.2,4.2],[4.2,4.2]]];
const IN=IR.map(r=>{const h=human({cl:0x1b2330,sw:0x141922,hr:0x0b0b10}),dk=mat(0x10141b,1);
const hood=new T.Mesh(new T.SphereGeometry(.17,10,8),dk);hood.position.set(0,.58,-.02);hood.scale.set(1,1.05,1.1);
const bag=new T.Mesh(new T.SphereGeometry(.2,8,6),mat(0x6b4a2a,1));bag.position.set(0,.3,-.26);bag.scale.set(1,.9,.8);
const mk=new T.Mesh(new T.BoxGeometry(.2,.08,.05),mat(0x050506,.6));mk.position.set(0,.56,.135);
const rope=new T.Mesh(new T.TorusGeometry(.26,.03,6,14),mat(0xc9a35a,1));rope.rotation.x=Math.PI/2;rope.position.set(0,.15,0);rope.visible=false;
const dg=new T.Mesh(new T.BoxGeometry(.04,.04,.3),mat(0xbfc4c8,.3,{metalness:.6}));dg.position.set(0,-.5,.2);h.ra.add(dg);
h.up.add(hood,bag,mk,rope);h.g.scale.setScalar(1.08);const g=new T.Group();g.add(h.g);sh(g);g.visible=false;sc.add(g);
const sp=new T.Sprite(qM);sp.scale.set(.6,.6,1);sp.position.set(0,2.4,0);sp.visible=false;g.add(sp);
const rg=new T.Sprite(rgM);rg.scale.set(1.5,1.5,1);rg.position.set(0,1.1,0);rg.visible=false;rg.renderOrder=10;g.add(rg);
const cone=new T.Mesh(coneG,coneM);cone.position.y=.12;cone.visible=false;g.add(cone);
const w=r.map(p=>[QX+p[0],QZ+p[1]]);return{g,h,sp,rg,cone,rope,r:w,wi:1,x:w[0][0],z:w[0][1],ry:0,ry0:0,pt:0,pt0:0,st:'walk',det:0,wait:0,inv:0,lx:0,lz:0,dist:0,caught:false}});
/* ---- pagchinh (footprints) ---- */
const PRM=new T.MeshBasicMaterial({color:0x2c2418,transparent:true,opacity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),PRG=new T.PlaneGeometry(.22,.38).rotateX(-Math.PI/2),PR=[];
for(let i=0;i<IN.length*10;i++){const m=new T.Mesh(PRG,PRM);m.visible=false;sc.add(m);PR.push(m)}let prI=0;
function print(I){const m=PR[prI++%PR.length];m.position.set(I.x+Math.cos(I.ry)*.12*(prI%2?1:-1),H(I.x,I.z)+.09,I.z-Math.sin(I.ry)*.12*(prI%2?1:-1));m.rotation.y=I.ry;m.visible=true}
function clearTrail(){prI=0;PR.forEach(m=>{m.visible=false;m.scale.setScalar(1)});IN.forEach(I=>{I.dist=0})}
function resetI(){IN.forEach((I,i)=>{I.caught=false;I.det=0;I.st='walk';I.wi=1;I.x=I.r[0][0];I.z=I.r[0][1];const n=I.r[1];I.ry=Math.atan2(n[0]-I.x,n[1]-I.z);I.rope.visible=false;I.h.up.rotation.x=0;I.h.ra.rotation.x=I.h.la.rotation.x=0;I.g.visible=M.on;I.g.position.set(I.x,H(I.x,I.z),I.z);I.g.rotation.y=I.ry})}
resetI();
/* ---- stealth logic ---- */
const noiseR=()=>{const v=Math.hypot(P.vx,P.vz)/Math.max(1,SM);return v<.4?0:v<2.2?2.6:v<4.5?6.5:11.5};
const blocked=(ax,az,bx,bz)=>{const d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d/.9);for(let i=1;i<n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;for(const h of HB)if(Math.hypot(x-h[0],z-h[1])<h[2])return true}return false};
const vr0=()=>14*(M.cloak?.8:1)*(M.sneak?.75:1)*(M.lit?1.4:1);
function look(I){const dx=P.x-I.x,dz=P.z-I.z,d=Math.hypot(dx,dz);if(!(Math.abs(P.x-QX)<17.5&&Math.abs(P.z-QZ)<15.5)&&d>3)return 0;const vr=vr0();if(d>vr)return 0;
if((dx*Math.sin(I.ry)+dz*Math.cos(I.ry))/(d||1)<.55&&d>1.6)return 0;if(blocked(I.x,I.z,P.x,P.z))return 0;return Math.max(.15,1-d/vr)}
function busted(){M.alerts++;M.grace=3;M.flash=1;blip(300,120);toast('\uD83D\uDEA8 Ghuspaithiye sachet ho gaye! Phir se chhup ke jao.');
P.x=QX-15.5;P.z=QZ+.6;P.vx=P.vz=0;yaw=-Math.PI/2;pitch=0;IN.forEach(I=>{if(I.caught)return;I.det=0;I.st='walk';I.wi=1;I.x=I.r[0][0];I.z=I.r[0][1];const n=I.r[1];I.ry=Math.atan2(n[0]-I.x,n[1]-I.z)});
say(GN,'Dhairya, vatsa! Ghuspaithiye sachet ho gaye the. <b>Dabe pair (C)</b>, andhere aur hedge ki aad se peeche se jao.',8000)}
function ai(dt,act){M.t+=dt;const fx=M7.fx()>0;
for(const I of IN){if(I.caught)continue;I.pt+=dt;
const k=act?look(I):0,d=Math.hypot(P.x-I.x,P.z-I.z);
if(k>0){I.det=Math.min(1.2,I.det+dt*(.7+1.6*k));I.lx=P.x;I.lz=P.z}else if(act&&d<noiseR()){I.det=Math.min(1.2,I.det+dt*.22);I.lx=P.x;I.lz=P.z}else I.det=Math.max(0,I.det-dt*.3);
if(I.det>=1){busted();return}
if(I.det>.4&&I.st!=='inv'){I.st='inv';I.inv=3.5}
let tx2=0,tz2=0,sp=0;
if(I.st==='walk'){const w=I.r[I.wi];tx2=w[0];tz2=w[1];sp=1.3;if(Math.hypot(tx2-I.x,tz2-I.z)<.3){I.st='look';I.wait=1.6+rs()*1.2;I.ry0=I.ry;I.pt0=I.pt}}
else if(I.st==='look'){I.wait-=dt;I.ry=I.ry0+Math.sin((I.pt-I.pt0)*2.2)*1.1;if(I.wait<=0){I.st='walk';I.wi=(I.wi+1)%I.r.length}}
else{tx2=I.lx;tz2=I.lz;sp=1.9;I.inv-=dt;if(Math.hypot(tx2-I.x,tz2-I.z)<1)sp=0;if(I.inv<=0&&I.det<.4){I.st='look';I.wait=2.2;I.ry0=I.ry;I.pt0=I.pt}}
if(sp>0){const ax=tx2-I.x,az=tz2-I.z,l=Math.hypot(ax,az)||1;I.x+=ax/l*sp*dt;I.z+=az/l*sp*dt;let e=Math.atan2(ax,az)-I.ry;e=Math.atan2(Math.sin(e),Math.cos(e));I.ry+=e*Math.min(1,dt*4);I.dist+=sp*dt;if(I.dist>1.5){I.dist=0;print(I)}}
const sw=sp>0?Math.sin(I.pt*7):0;I.g.position.set(I.x,H(I.x,I.z)+Math.abs(sw)*.03,I.z);I.g.rotation.y=I.ry;I.h.ra.rotation.x=sw*.5;I.h.la.rotation.x=-sw*.5;
I.sp.visible=I.det>.15;I.sp.material=I.det>.7?eM:qM;I.rg.visible=fx;I.cone.visible=fx;if(fx){const v=vr0();I.cone.scale.set(v,1,v)}}}
function grab(){if(!M.on||M.step!==3||!started||won)return;let b=null,bd=1e9;for(const I of IN){if(I.caught)continue;const d=Math.hypot(I.x-P.x,I.z-P.z);if(d<bd){bd=d;b=I}}
if(!b||bd>2.4){toast('\uD83E\uDEA2 Koi ghuspaithiya paas nahi');return}
const c=((P.x-b.x)*Math.sin(b.ry)+(P.z-b.z)*Math.cos(b.ry))/(bd||1);
if(c>-.15||b.det>.8){b.det=Math.min(.95,b.det+.4);blip(220,150);toast('\u26A0 Samne se nahi! Peeche se jao.');return}
b.caught=true;b.rope.visible=true;b.h.up.rotation.x=.55;b.h.ra.rotation.x=b.h.la.rotation.x=-.9;b.sp.visible=b.rg.visible=b.cone.visible=false;b.g.position.y=H(b.x,b.z)-.15;M.caught++;blip(660,990);missionTimeout(()=>blip(880,1320),200);
if(M.caught<3){toast('\uD83E\uDEA2 Ghuspaithiya pakda gaya ('+M.caught+'/3)');say(GN,'Shabash! Ek ghuspaithiya rassi se bandh gaya. <b>'+(3-M.caught)+'</b> aur baaki hain — chupchap!',6000)}
else{M.step=4;toast('\uD83E\uDEA2 Teeno ghuspaithiye pakde gaye!');say(GN,'Adbhut! Teeno pakde gaye. Ab <b>Mantri Jayant</b> ke paas wapas jao.',9000)}}
const SL=['','1/4 Mantri se milo','2/4 Chhaya-vastra lo','3/4 Ghuspaithiye','4/4 Mantri ko batao'];
const bm=new T.Mesh(new T.CylinderGeometry(.35,.35,40,12,1,true),new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));bm.visible=false;sc.add(bm);
const lock=()=>{if(!isTouch)try{cv.requestPointerLock()}catch(e){}};
function start(){cancelInput();M5.stop();M6.stop();M7.stop();M.on=true;M.step=1;M.cloak=false;M.sneak=false;M.sa=0;M.flash=0;M.caught=0;M.alerts=0;M.grace=0;M.dawn=false;cloakG.visible=true;clearTrail();resetI();$('m8fx').style.opacity=0;
for(const i of['m2p','m3p','m4p','m5p','m6p','m7p'])$(i).style.display='none';$('m8p').style.display=$('m8v').style.display='';
let has=false;try{has=!!localStorage.getItem('ft_dharma')}catch(e){}
missionTimeout(()=>say('\uD83D\uDCDC Mission 8 \u00B7 Night Patrol','Raat ho gayi hai. <b>Rajodyan</b> (trail ke east side, <b>RAJODYAN</b> sign) mein <b>Mantri Jayant</b> se milo. Shahi bagh mein ghuspaithiye ghus aaye hain \u2014 <b>chupchap</b> unhe pakdo!'+(has?'':' (Dharma Focus Mission 7 se milta hai.)'),11000),400)}
function stop(){cancelInput();M.on=false;M.sneak=false;M.sa=0;M.flash=0;M.grace=0;clearTrail();$('m8p').style.display=$('m8v').style.display=$('m8s').style.display=$('m8d').style.display='none';bm.visible=false;$('m8fx').style.opacity=0;$('oa').style.display='inline-block';IN.forEach(I=>{I.g.visible=false;I.cone.visible=I.rg.visible=I.sp.visible=false})}
function tick(dt){const tc=isTouch&&M.on&&started&&!won;$('m8s').style.display=tc?'block':'none';$('m8d').style.display=tc&&M.step===3?'block':'none';
if(!M.on||!started||won)return;M.sa+=((M.sneak?1:0)-M.sa)*Math.min(1,dt*8);if(M.grace>0)M.grace-=dt;
M.lit=TP.some(p=>Math.hypot(P.x-QX-p[0],P.z-QZ-p[1])<6.5);
const s=M.step;
if(s===1&&cl8(GP[0],GP[1])<4.2){M.step=2;blip(500,800);say(GN,'Jai Shri Ram, yuvraj! Aadhi raat ko <b>teen chhadmaveshi ghuspaithiye</b> shahi bagh mein ghus aaye hain. Pehle <b>chhaya-vastra</b> (kaala vastra) lo \u2014 woh paas ke stand par hai.',11000)}
else if(s===2&&cl8(SP[0],SP[1])<2.6){M.step=3;M.cloak=true;cloakG.visible=false;blip(523,1046);toast('\uD83E\uDDE5 Chhaya-vastra pehna \u2014 ab andhere mein kam dikhoge');say(GN,'Ab chupchap ghuspaithiyon ko dhoondho. <b>C</b> = dabe pair (touch: \uD83E\uDD77), <b>E</b> = peeche se rassi se pakdo (touch: \uD83E\uDEA2). Roshni se bacho, hedge ki aad lo, aur unke <b>pagchinh</b> ka peecha karo!',14000)}
else if(s===4&&cl8(GP[0],GP[1])<4.2){M.step=5;blip(1046,1568);missionTimeout(()=>blip(1046,1568),450);say(GN,'Sadhu! Bina shor kiye ghuspaithiye pakde gaye. Yahi rajkumar ki asli seva hai.',9000);markMissionComplete(8);missionTimeout(()=>{if(document.exitPointerLock)document.exitPointerLock();$('m8win').style.display='flex'},3500)}
ai(dt,s===3&&M.grace<=0);
const bar=Math.max(0,...IN.map(i=>i.caught?0:Math.min(1,i.det)));$('m8f').style.width=Math.round(bar*100)+'%';setNavText('m8e',(bar>.35?'Shak!':M.lit?'Roshni mein':'Andhere mein')+(M.sneak?' \u00B7 dabe pair':''));
const n=M.caught;setNavText('m8s2',s>4?'Poora \u2705':SL[s]+(s===3?' '+n+'/3':''));
let t=null;if(s===1||s===4)t=[GP[0],GP[1],GN];else if(s===2)t=[SP[0],SP[1],'Chhaya-vastra'];else if(s===3){let b=1e9;IN.forEach(I=>{if(I.caught)return;const d=Math.hypot(I.x-P.x,I.z-P.z);if(d<b){b=d;t=[I.x,I.z,'Ghuspaithiya']}})}
const a=$('oa');if(s>4){setNavText('og','\u2705 Mission 8 poora');setNavText('od','');a.style.display='none';bm.visible=false;return}
const dx=t[0]-P.x,dz=t[1]-P.z,dist=Math.hypot(dx,dz);setNavText('og',t[2]+':');setNavText('od',s===3?'~'+Math.max(5,Math.round(dist/5)*5)+' m':Math.round(dist)+' m');a.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;
if(s===3)bm.visible=false;else{bm.visible=true;bm.position.set(t[0],objectiveGround(t[0],t[1])+20,t[1])}}
function anim(t,dt){
const tg=(M.on&&!M.dawn)?1:0;M.nt+=(tg-M.nt)*Math.min(1,dt*1.1);if(Math.abs(M.nt-tg)<.003)M.nt=tg;const k=M.nt;
sc.background.copy(dayC).lerp(nightC,k);sc.fog.color.copy(sc.background);
if(hemi){hemi.intensity=.9-.68*k;hemi.color.copy(hD).lerp(hN,k)}sun.intensity=1.15-.85*k;sun.color.copy(sD).lerp(sN,k);
stars.visible=moon.visible=k>.01;stars.material.opacity=moon.material.opacity=k;stars.position.set(P.x,P.y,P.z);moon.position.set(P.x+125,P.y+75,P.z-30);ffm.opacity=.9*k;
HALO.opacity=k*(.55+.08*Math.sin(t*9));winM.emissiveIntensity=.15+1.3*k;LT.forEach((l,i)=>l.intensity=k*1.6*(1+.07*Math.sin(t*11+i*2)));
if(M.flash>0){M.flash-=dt*.8;$('m8fx').style.opacity=Math.max(0,M.flash)}
if(Math.hypot(P.x-QX,P.z-QZ)>90)return;
FLS.forEach((f,i)=>f.scale.set(1+.1*Math.sin(t*8+i),1+.25*Math.sin(t*10+i*1.7),1+.1*Math.cos(t*9+i)));
const sa=spg.attributes.position;for(let i=0;i<SN;i++){const ph=(t*.8+i/SN)%1,r=ph*2.4;sa.setXYZ(i,Math.cos(spA[i])*r,2.9+1.5*ph-3.6*ph*ph,Math.sin(spA[i])*r)}sa.needsUpdate=true;
const fa=ffg.attributes.position;for(let i=0;i<FN;i++)fa.setY(i,fa.getY(i)+Math.sin(t*.9+i)*.004);fa.needsUpdate=true;
{const dx=P.x-GP[0],dz=P.z-GP[1];if(Math.hypot(dx,dz)<16){let e=Math.atan2(dx,dz)-jy.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));jy.g.rotation.y+=e*Math.min(1,dt*6)}}
const fx=M7.fx()>0;PR.forEach(m=>{if(!m.visible)return;const d=Math.hypot(m.position.x-P.x,m.position.z-P.z);m.scale.setScalar(d<(fx?40:14)?1:0)});PRM.color.setHex(fx?0xffd24a:0x2c2418);PRM.opacity=fx?.9:.55;
bm.material.opacity=.16+.08*Math.sin(t*3)}
const tgl=()=>{if(M.on&&started&&!won){M.sneak=!M.sneak;toast(M.sneak?'\uD83E\uDD77 Dabe pair \u2014 dheere aur shaant':'\uD83D\uDEB6 Normal chaal')}};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.repeat)return;if(e.code==='KeyC')tgl();else if(e.code==='KeyE')grab()});
const actionTouches=new Map();
function cancelInput(){actionTouches.clear()}
for(const[id,fn]of[['m8s',tgl],['m8d',grab]]){
const button=$(id);
button.addEventListener('click',()=>{if(worldTouchAllowed()&&!actionTouches.has(id))fn()});
button.addEventListener('touchstart',e=>{e.preventDefault();if(!M.on||!worldTouchAllowed()||actionTouches.has(id))return;const touch=e.changedTouches[0];if(!touch)return;actionTouches.set(id,touch.identifier);fn()},{passive:false});
const end=e=>{for(const t of e.changedTouches)if(actionTouches.get(id)===t.identifier){actionTouches.delete(id);break}};
button.addEventListener('touchend',end);button.addEventListener('touchcancel',end);
}
return{tick,anim,start,stop,cancelInput,sf:()=>M.on&&M.sneak?.47:1,sn:()=>M.on&&M.sneak,dy:()=>M.on?M.sa*.5:0}})();

