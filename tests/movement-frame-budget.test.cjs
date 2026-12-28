const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync(new URL('../src/core/loop.js','file://'+__filename),'utf8');
const start=code.includes('let movementYaw,movementSin,movementCos;')?code.indexOf('let movementYaw,movementSin,movementCos;'):code.indexOf('function update(dt)');
const source=code.slice(start,code.indexOf('// The picker has no live scene.'));
const pinned=source.includes('let spd=0;')?source.replace('const px0=P.x,pz0=P.z;let spd=0;','const px0=P.x,pz0=P.z;').replace('// Collision substeps and subsequent bob/step calculations share the same velocity.\nspd=Math.hypot(P.vx,P.vz);const ns=Math.max(1,Math.ceil(spd*dt/.3));','const ns=Math.max(1,Math.ceil(Math.hypot(P.vx,P.vz)*dt/.3));').replace('bobT+=dt*spd/SM','const spd=Math.hypot(P.vx,P.vz);bobT+=dt*spd/SM').replace('const g=playerGround(P.x,P.z);','const g=playerGround(P.x,P.z),spd=Math.hypot(P.vx,P.vz);'):source;
const old=pinned.replace('let movementYaw,movementSin,movementCos;\n','').replace('if(!Object.is(movementYaw,yaw)){movementYaw=yaw;movementSin=Math.sin(yaw);movementCos=Math.cos(yaw)}\n','').replace('(-movementSin*f+movementCos*s)','(-Math.sin(yaw)*f+Math.cos(yaw)*s)').replace('(-movementCos*f-movementSin*s)','(-Math.cos(yaw)*f-Math.sin(yaw)*s)').replace('if(activeMission===0&&Math.hypot(GX-P.x,GZ-P.z)<','const d=Math.hypot(GX-P.x,GZ-P.z);\nif(activeMission===0&&d<');
function fixture(s){
 let counts={sin:0,cos:0,hypot:0},math=Object.create(Math),events=[],nodes={wt:{},win:{style:{}}};
 for(const key of Object.keys(counts))math[key]=(...a)=>{counts[key]++;return Math[key](...a)};
 const vector=()=>({v:[],set(...a){this.v=a}});
 const cam={position:vector(),rotation:vector()},sun={position:vector(),target:{position:vector(),updateMatrixWorld(){}}};
 const m=()=>({rd:()=>false,sf:()=>1,sn:()=>false,dy:()=>0,cam(){},tick(){}});
 const ctx=vm.createContext({Math:math,P:{x:0,z:0,y:1.7,vx:0,vz:0},started:true,won:false,yaw:0,pitch:0,K:{},jx:0,jy:0,AR:false,setAuto(v){ctx.AR=v},SM:1,M5:m(),M6:m(),M7:m(),M8:m(),M10:m(),M11:m(),M12:m(),M15:m(),MM:m(),missionModules:Array.from({length:16},m),WX0:-250,M14ZE:2600,collisionScratch:[],collisionGrid:{resolve(x,z,out){out[0]=x;out[1]=z}},bobT:0,stepAcc:0,step:r=>events.push(r),GX:90,GZ:30,activeMission:2,document:{exitPointerLock:()=>events.push('exit')},performance:{now:()=>61000},t0:0,$:id=>nodes[id],playerGround:()=>0,cam,sun,updateNavigationHud(){}});
 vm.runInContext(s,ctx);return{ctx,counts,tick:(dt=.016)=>vm.runInContext('update('+dt+')',ctx),snapshot:()=>[ctx.P.x,ctx.P.y,ctx.P.z,ctx.P.vx,ctx.P.vz,ctx.bobT,ctx.stepAcc,ctx.AR,ctx.won,cam.position.v.slice(),cam.rotation.v.slice(),sun.position.v.slice(),sun.target.position.v.slice(),nodes.wt.textContent,nodes.win.style.display,events.slice()]};
}
test('stationary heading and authored mission movement retire duplicate trig and unused free-wander distance',()=>{
 const a=fixture(source),b=fixture(old);for(let i=0;i<60;i++){a.tick();b.tick();assert.deepEqual(a.snapshot(),b.snapshot())}
 assert.deepEqual(b.counts,{sin:180,cos:120,hypot:360});assert.deepEqual(a.counts,{sin:61,cos:1,hypot:180});
 for(const [yaw,jx,jy,mission,keys,dt] of [[-.0,.3,.9,2,{},.05],[.25,0,0,3,{KeyW:true},.05],[.25,0,0,4,{KeyD:true},.05],[Math.PI,-.9,.1,5,{ShiftLeft:true},.016],[.25,0,0,0,{KeyW:true},.016],[.25,0,0,0,{ArrowRight:true},.016],[-0,0,0,6,{},.05]]){
  for(const f of [a,b])Object.assign(f.ctx,{yaw,jx,jy,activeMission:mission,K:keys});
  for(let j=0;j<10;j++){a.tick(dt);b.tick(dt);assert.deepEqual(a.snapshot(),b.snapshot())}
 }
 for(const f of [a,b])Object.assign(f.ctx,{yaw:0,activeMission:0,GX:f.ctx.P.x,GZ:f.ctx.P.z,K:{},jx:0,jy:0});a.tick();b.tick();assert.deepEqual(a.snapshot(),b.snapshot());assert.equal(a.ctx.won,true);
});

test('velocity magnitude is shared across collision, bob and camera; picker/win zero magnitude remains exact',()=>{
 const a=fixture(source),b=fixture(pinned);
 for(const f of [a,b])Object.assign(f.ctx,{K:{KeyW:true},yaw:.23,jx:.4,jy:-.5});
 for(let i=0;i<60;i++){a.tick();b.tick();assert.deepEqual(a.snapshot(),b.snapshot())}
 assert.equal(a.counts.hypot,180);assert.equal(b.counts.hypot,300);
 for(const [started,won,vx,vz] of [[false,false,2,-3],[true,true,-4,5],[true,false,-0,0],[true,false,NaN,0]]){
  for(const f of [a,b]){Object.assign(f.ctx,{started,won,K:{},jx:0,jy:0});Object.assign(f.ctx.P,{vx,vz})}
  a.tick();b.tick();assert.deepEqual(a.snapshot(),b.snapshot());
 }
});
