/* ======== Active mission lifecycle ======== */
const missionModules=[null,MM,M2,M3,M4,M5,M6,M7,M8,M9,M10,M11,M12,M13,M14,M15];
function releaseInput(){for(const k of Object.keys(K))K[k]=0;drag=false;jid=lid=null;jx=jy=0;jb.style.display='none';jk.style.transform='';P.vx=P.vz=0;setAuto(false);for(const m of missionModules)m?.cancelInput?.()}
function leaveMission(){
 document.body.classList.remove('mission-15');cancelMissionTimers();if(activeMission)missionModules[activeMission].stop();
 activeMission=completedMission=0;started=false;won=false;releaseInput();
 for(let i=1;i<=15;i++){$('m'+i+'p').style.display='none';$('m'+i+'win').style.display='none'}
 for(const id of ['win','m15lose','dlg','toast','m7q','missionMenu','m8v','m10b','m12b','m12z','m13b','m14b','m15b','m15bs'])$(id).style.display='none';
 $('dlg').textContent=$('toast').textContent='';$('oa').style.display='inline-block';$('og').textContent='--';$('od').textContent='--';$('m15hit').style.opacity=0;
 cam.fov=70;cam.updateProjectionMatrix();
}
function spawnForMission(id){switch(id){
 case 1: resetGame();break;
 case 2:case 3:P.x=KX+17;P.z=KZ;yaw=Math.PI/2;break;
 case 4:P.x=BX-21;P.z=BZ+8;yaw=-Math.PI/2;break;
 case 5:P.x=SX+16;P.z=SZ+22;yaw=Math.PI/2;break;
 case 6:P.x=YX-34;P.z=YZ+30;yaw=-Math.PI/2;break;
 case 7:P.x=VX+28;P.z=VZ;yaw=Math.PI/2;break;
 case 8:P.x=QX-27;P.z=QZ;yaw=-Math.PI/2;break;
 case 9:P.x=YX-10;P.z=YZ+42;yaw=Math.atan2(-10,6);break;
 case 10:P.x=YX;P.z=YZ+15.5;yaw=0;break;
 case 11:P.x=RX+10.5;P.z=SZ+19;yaw=Math.PI/2;break;
 case 12:P.x=RX-8.4;P.z=SZ-29.5;yaw=Math.PI/2;break;
 }pitch=0;P.vx=P.vz=0}
function launchMission(id,direct){
 if(!Number.isInteger(id)||id<1||id>15)return;
 leaveMission();$('sel').style.display='none';
 // Missions 1–12 have authored direct-menu spawns. Continue normally retains the
 // ending location, except the original 10→11 crossing teleport.
 if(direct||id===11)spawnForMission(id);
 activeMission=id;if(id===15)document.body.classList.add('mission-15');missionModules[id].start();P.y=H(P.x,P.z)+1.7;
 $('go').click();$('missionMenu').style.display='';clock.getDelta();
}
MM.stop(); // Mission 1 pickup markers are not active before selecting it.
addEventListener('blur',releaseInput);
addEventListener('pagehide',()=>{releaseInput();pauseGameplay('pagehide')});
addEventListener('pageshow',()=>{releaseInput();resumeGameplay('pagehide')});
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement!==cv)releaseInput()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseInput();pauseGameplay('hidden')}else resumeGameplay('hidden')});
if(document.hidden)pauseGameplay('hidden');


/* A restored WebGL context must not resume invisible gameplay or old held input. */
const gameContextRecovery=(()=>{
 const panel=$('gameContextRecovery'),retry=$('contextReload'),message=$('contextMessage');let state='ready';const oldInert=new Map();
 function lose(e){e?.preventDefault();if(state!=='ready'){state='lost';return}state='lost';pauseGameplay('graphics');releaseInput();
  if(document.pointerLockElement===cv&&document.exitPointerLock)document.exitPointerLock();
  message.textContent='Graphics ruk gaye hain. Game ruka hai; graphics wapas aane par yahin se jaari hoga.';panel.hidden=false;
  for(const child of document.body.children)if(child!==panel){oldInert.set(child,child.inert);child.inert=true}retry.focus();
 }
 cv.addEventListener('webglcontextlost',lose);cv.addEventListener('webglcontextrestored',()=>{if(state==='lost')state='restoring'});
 retry.addEventListener('click',()=>location.reload());
 for(const type of ['keydown','keyup'])addEventListener(type,e=>{if(state==='ready')return;e.stopImmediatePropagation();if(e.target!==retry||!['Enter',' '].includes(e.key))e.preventDefault()},true);
 function recover(){if(state==='ready'&&rn.getContext().isContextLost())lose();if(state==='ready')return false;
  if(state==='restoring'&&!document.hidden&&!rn.getContext().isContextLost()){
   if(started){try{const before=rn.info.render.frame;rn.render(sc,cam);if(rn.getContext().isContextLost()||rn.info.render.frame===before)return true}catch(e){console.error('Context restoration failed',e);state='lost';message.textContent='Graphics wapas nahi aaye. Dobara load karein.';return true}}
   // Keep the game clock and all owned mission delays at their pre-loss value.
   releaseInput();resumeGameplay('graphics');state='ready';panel.hidden=true;for(const [child,inert] of oldInert)child.inert=inert;oldInert.clear();
   retry.blur();
  }
  return true;
 }
 return {recover};
})();
