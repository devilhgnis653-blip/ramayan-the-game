const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-11.js'),'utf8');
const nav=fs.readFileSync(path.resolve(__dirname,'../src/core/loop.js'),'utf8').match(/function setNavText[^\n]+/)[0];
const prior=src.replace("// finish() has already dismounted and authored a shore spawn.\nif(M.rd){P.x=R.x;P.z=R.z;P.vx=P.vz=0}}","P.x=R.x;P.z=R.z;P.vx=P.vz=0}");
function execute(source,variant='finish'){
 const RX=10,SZ=20,WY=2,PI=Math.PI;
 const G=[[RX-1.5,SZ+6],[RX-3.2,SZ-3.5],[RX+2.2,SZ-12.5],[RX-3.2,SZ-21]],LD=[RX-4.6,SZ-28.5],KP=[RX+8.3,SZ+17.2],WP=[[RX+.8,SZ+.5],[RX-1.2,SZ-8],[RX+.5,SZ-17]],WR=3;
 const pos=variant==='finish'?LD:variant==='gate'?G[0]:variant==='miss'?[RX+1,SZ-34]:[RX+3,SZ+12],R={x:pos[0],z:pos[1],h:.5,vx:.2,vz:-.2,rl:0},P={x:R.x,z:R.z,vx:0,vz:0},M={on:true,step:3,rd:true,gi:variant==='finish'?4:variant==='miss'?2:0,pen:1,cd:0,t:2};
 const events=[],timers=[],ui={},beam={visible:true,position:{set(){}}};
 const ctx={RX,SZ,WY,PI,G,LD,KP,WP,WR,R,P,M,LG:[],K:{KeyW:true},jx:0,jy:0,yaw:R.h,pitch:.12,started:true,won:false,SL:['','1/4 Kewat se milo','2/4 Bele par chadho','',''],bm:beam,$:id=>ui[id]??={textContent:'',style:{}},foll:dt=>events.push(['foll',dt]),resetTrail:(...args)=>events.push(['resetTrail',P.x,P.z,...args]),d2:a=>Math.hypot(P.x-a[0],P.z-a[1]),blip:(...args)=>events.push(['blip',...args]),say:(...args)=>events.push(['say',...args]),toast:x=>events.push(['toast',x]),markMissionComplete:i=>events.push(['complete',i]),missionTimeout:(f,ms)=>{timers.push({f,ms});events.push(['timer',ms])},document:{exitPointerLock:()=>events.push(['unlock'])}};
 const calc=source.split('\n').find(l=>l.startsWith('const prof='));
 const body=source.slice(source.indexOf('function finish(){'),source.indexOf('function cam_(){'));
 vm.runInNewContext(nav+'\n'+calc+'\n'+body+'\ntick(.05)',ctx);
 for(const timer of timers)timer.f();
 return {R,P,M,yaw:ctx.yaw,pitch:ctx.pitch,events,ui,beam:beam.visible};
}
test('real final four-gate tick and finish retain authored shore dismount, follower trail, completion, HUD and original timers',()=>{
 const a=execute(prior),b=execute(src);
 assert.equal(a.M.rd,false);assert.equal(a.M.step,5);assert.notDeepEqual([a.P.x,a.P.z],[10-8.4,20-29.5]);
 assert.equal(b.M.rd,false);assert.equal(b.M.step,5);assert.equal(b.M.gi,4);assert.equal(b.P.x,10-8.4);assert.equal(b.P.z,20-29.5);assert.equal(b.P.vx,0);assert.equal(b.P.vz,0);assert.equal(b.yaw,Math.PI/2);assert.equal(b.pitch,0);
 assert.deepEqual(a.R,b.R);assert.deepEqual(a.M,b.M);assert.deepEqual(a.events,b.events);assert.deepEqual(a.ui,b.ui);assert.equal(b.beam,false);
 assert(b.events.some(x=>x[0]==='resetTrail'&&x[1]===b.P.x&&x[2]===b.P.z));assert(b.events.some(x=>x[0]==='complete'&&x[1]===11));
 assert.deepEqual(b.events.filter(x=>x[0]==='timer').map(x=>x[1]),[400,4800]);assert.equal(b.ui.m11x.textContent,1);assert.equal(b.ui.m11win.style.display,'flex');assert.equal(b.ui.og.textContent,'✅ Mission 11 poora');
});
test('ordinary afloat, gate crossing, missed-gate restart match exact legacy pose, velocity, HUD and events',()=>{
 for(const variant of ['afloat','gate','miss']){const a=execute(prior,variant),b=execute(src,variant);assert.deepEqual(a,b);assert.equal(b.M.rd,true);assert.deepEqual([b.P.x,b.P.z],[b.R.x,b.R.z])}
 const gate=execute(src,'gate'),miss=execute(src,'miss');assert.equal(gate.M.gi,1);assert.equal(miss.M.gi,2);assert.equal(miss.P.x,10-3.2);assert.equal(miss.P.z,20-3.5+3);assert.equal(miss.R.vx,0);assert.equal(miss.R.vz,0);assert(miss.events.some(x=>x[0]==='toast'&&x[1].includes('dobara')));
});
if(process.env.RAFT_FINAL_BASELINE)test('negative source exactly matches previous committed mission11',()=>assert.equal(prior,fs.readFileSync(path.join(process.env.RAFT_FINAL_BASELINE,'src/missions/mission-11.js'),'utf8')));
