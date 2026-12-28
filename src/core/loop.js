const collisionGrid=new OrderedCollisionGrid(cols),collisionScratch=[0,0,0];
const DIRS=['N','NE','E','SE','S','SW','W','NW'];
// Text setters replace child text nodes even when the displayed value is unchanged.
function setNavText(id,value){const node=$(id);if(node.textContent!==value)node.textContent=value}
let navVector,navArrowText,navArrowValue;
function updateNavigationHud(){
 const dx=GX-P.x,dz=GZ-P.z;
 if(!navVector||!Object.is(dx,navVector.dx)||!Object.is(dz,navVector.dz))navVector={dx,dz,distance:Math.round(Math.hypot(dx,dz))+' m',bearing:Math.atan2(-dx,-dz)};
 setNavText('ds',navVector.distance);
 setNavText('cp',DIRS[Math.round((((-yaw*180/Math.PI)%360)+360)%360/45)%8]);
 const style=$('ar').style,transform=`rotate(${-(navVector.bearing-yaw)}rad)`;
 // CSSOM may normalize the assigned value; compare the observed serialization too.
 if(transform!==navArrowText||style.transform!==navArrowValue){style.transform=transform;navArrowText=transform;navArrowValue=style.transform}
 if(started&&!won){const s2=((performance.now()-t0)/1000)|0;setNavText('tm',Math.floor(s2/60)+':'+String(s2%60).padStart(2,'0'))}
}
let movementYaw,movementSin,movementCos;
function update(dt){
const px0=P.x,pz0=P.z;let spd=0;
if(!started||won){yaw+=started?0:dt*.05;P.vx=P.vz=0}
else{
yaw+=((K.ArrowLeft?1:0)-(K.ArrowRight?1:0))*dt*1.8;
let f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-jy,s=(K.KeyD?1:0)-(K.KeyA?1:0)+jx;
if(AR){if(f<0)setAuto(false);else f=1}if(M5.rd()||M6.rd()||M7.rd()||M11.rd()||M12.rd()){f=0;s=0}const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}
const run=AR||K.ShiftLeft||K.ShiftRight||Math.hypot(jx,jy)>.92,sp=(run?6.2:3.4)*SM*M8.sf()*M12.sf();
if(!Object.is(movementYaw,yaw)){movementYaw=yaw;movementSin=Math.sin(yaw);movementCos=Math.cos(yaw)}
const dx=(-movementSin*f+movementCos*s)*sp,dz=(-movementCos*f-movementSin*s)*sp,a=Math.min(1,dt*8);
P.vx+=(dx-P.vx)*a;P.vz+=(dz-P.vz)*a;
// Collision substeps and subsequent bob/step calculations share the same velocity.
spd=Math.hypot(P.vx,P.vz);const ns=Math.max(1,Math.ceil(spd*dt/.3));let nx=P.x,nz=P.z;
for(let i=0;i<ns;i++){nx+=P.vx*dt/ns;nz+=P.vz*dt/ns;
collisionGrid.resolve(nx,nz,collisionScratch);nx=collisionScratch[0];nz=collisionScratch[1]}
const ox_=P.x,oz_=P.z;nx=Math.max(WX0,Math.min(nz>2250?1250:nz>1100?335:264,nx));nz=Math.max(-215,Math.min(nx>335?2640:M14ZE,nz));if(nx>335&&nz<2250){if(ox_>335)nz=2250;else nx=335}
if(nz>38&&nx<-64){if(oz_>38)nx=-64;else nz=38}
if(nz<38&&nx>130){if(oz_<38)nx=130;else nz=38}
P.x=nx;P.z=nz;
bobT+=dt*spd/SM*1.7;stepAcc+=spd*dt;if(stepAcc>(run?2.3:1.7)*Math.max(1,SM/2)){stepAcc=0;if(SM<=5&&!M8.sn())step(run)}
if(activeMission===0&&Math.hypot(GX-P.x,GZ-P.z)<4+Math.min(8,spd*dt)){won=true;if(document.exitPointerLock)document.exitPointerLock();const s2=((performance.now()-t0)/1000)|0;$('wt').textContent='Aapne Lookout Point '+Math.floor(s2/60)+':'+String(s2%60).padStart(2,'0')+' mein pahunch liya.';$('win').style.display='flex'}
}
const g=playerGround(P.x,P.z);P.y+=(g+1.7-M8.dy()-P.y)*Math.min(1,dt*10);
cam.position.set(P.x,P.y+Math.sin(bobT)*.045*Math.min(1,spd/3),P.z);cam.rotation.set(pitch,yaw,0);M6.cam();M10.cam();M11.cam();M12.cam();
sun.position.set(P.x+35,P.y+55,P.z+22);sun.target.position.set(P.x,P.y,P.z);sun.target.updateMatrixWorld();
updateNavigationHud();
// Dharma Focus (M7) is a global unlocked skill. M15 also confines its region.
if(activeMission===1)MM.tick(px0,pz0);else if(activeMission&&activeMission!==7&&activeMission!==15)missionModules[activeMission].tick(dt);
M7.tick();M15.tick(dt);
}
// The picker has no live scene. Keep one pending frame while playing or
// recovering graphics, and wake from the ordinary start and context events.
let gameFramePending=false;
function scheduleGameFrame(){if(!gameFramePending){gameFramePending=true;requestAnimationFrame(loop)}}
function wakeGameLoop(){if(!gameFramePending){clock.getDelta();scheduleGameFrame()}}
function loop(){gameFramePending=false;const rawDt=clock.getDelta(),dt=Math.min(.05,rawDt);
 const blocked=gameStartup.failed()||gameContextRecovery.recover()||!started||document.hidden||gameplayPauseReasons.size;
 // Recovery may need multiple render probes, even while the mission is paused.
 if(started||gameplayPauseReasons.has('graphics'))scheduleGameFrame();
 if(blocked){pixelBudget.reset();return}if(won||completedMission)pixelBudget.reset();else{const ratio=pixelBudget.observe(rawDt,missionEpoch);if(ratio!==null)rn.setPixelRatio(ratio)}gt_+=dt;U.value=gt_;MM.anim(gt_,dt);M2.anim(gt_,dt);M3.anim(gt_,dt);M4.anim(gt_,dt);M5.anim(gt_,dt);M6.anim(gt_,dt);M7.anim(gt_,dt);M8.anim(gt_,dt);M9.anim(gt_,dt);M10.anim(gt_,dt);M11.anim(gt_,dt);M12.anim(gt_,dt);M13.anim(gt_,dt);M14.anim(gt_,dt);M15.anim(gt_,dt);
shaftM.opacity=.035+.02*Math.sin(gt_*.3);pl.intensity=1.3+.2*Math.sin(gt_*5);
for(const s of mist)s.position.x=s.userData.x+Math.sin(gt_*.05+s.userData.i)*6;
update(dt);rn.render(sc,cam)}
$('go').addEventListener('click',wakeGameLoop);
cv.addEventListener('webglcontextlost',wakeGameLoop);
cv.addEventListener('webglcontextrestored',wakeGameLoop);
loop();

gameStartup.complete();

