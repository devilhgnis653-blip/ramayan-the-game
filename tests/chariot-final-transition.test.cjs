const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-06.js'),'utf8');
function run(source,round=2,finish=true,won=true){
 const slice=(n,next)=>source.slice(source.indexOf('function '+n+'('),source.indexOf('function '+next+'(',source.indexOf('function '+n+'(')));
 const pos=()=>({x:0,y:0,z:0,set(x,y,z){this.x=x;this.y=y;this.z=z}});
 const rider=()=>({g:{position:pos(),rotation:{y:0},visible:true},fl:{rotation:{y:0}},hs:[],W:[{rotation:{x:0}}]});
 const events=[],PR=rider(),RV_=rider(),P={x:84,z:-82,vx:0,vz:0};
 const ctx={isTouch:true,M:{on:true,step:3,r:round,rd:true,lap:0,cn:8,t:18.7,pen:0,fin:won?1:-1,waiting:''},flags:[],SP:[],sum:{g:{rotation:{y:0}}},P,GP:[79.5,-74.5],YX:84,YZ:-105,YH:2,K:{},jx:0,jy:0,ph:2,sp:10,st:0,cx:82.8,cz:-82.1,hd:1.5,ldt:.05,cyaw:1.5,yaw:1.5,pitch:0,cdn:0,endT:finish?.01:5,sR:180,offR:1.6,vR:11.2,galR:1,gal:1,RVS:[8.6,10,11.2],LAPS:[1,1,2],L:184,PR,RV_,OB:[],ckM:[],LN:[0,1,2],bm:{visible:true,material:{opacity:.16}},cam:{fov:75,updateProjectionMatrix(){}},PK:[88,-74.5],setPark(){PR.g.position.set(88,2,-74.5);PR.g.rotation.y=Math.PI/2},sdf:()=>({d:0,gx:0,gz:0}),pp:s=>[s,0,1,0],WX:q=>q[0]+84,WZ:q=>q[1]-105,lit:(...a)=>events.push(['lit',...a]),blip:(...a)=>events.push(['blip',...a]),missionTimeout:(_,ms)=>events.push(['timeout',ms]),say:(...a)=>events.push(['say',...a]),toast:(...a)=>events.push(['toast',...a]),SN:'Sumantra'};
 const script=slice('stopRider','roundWin')+slice('roundWin','roundFail')+slice('roundFail','start')+source.slice(source.indexOf('function anim(t,dt)'),source.indexOf('return{tick,anim,start,stop,cam:cam_'));
 vm.runInNewContext(script+'\nanim(4,.05)',ctx);
 return {M:ctx.M,P,yaw:ctx.yaw,pitch:ctx.pitch,cam:ctx.cam.fov,PR:[PR.g.position.x,PR.g.position.y,PR.g.position.z],RV:[RV_.g.position.x,RV_.g.position.y,RV_.g.position.z],parkYaw:PR.g.rotation.y,rivalWheel:RV_.W[0].rotation.x,rivalSpeed:ctx.vR,rivalVisible:RV_.g.visible,events};
}
const orig=src.replace(/\/\/ roundWin may have dismounted[^\n]*\n\/\/ Do not overwrite[^\n]*\nif\(M.rd\)\{\n/,'').replace('RV_.W.forEach(w=>w.rotation.x-=vR*dt/.52)}}','RV_.W.forEach(w=>w.rotation.x-=vR*dt/.52)}');
test('actual final chariot anim frame respects authored dismount return spawn and parked vehicle, no undefined rival speed',()=>{
 const a=run(orig),b=run(src);
 assert.equal(a.M.step,4);assert.equal(a.M.rd,false);assert.notEqual(a.P.x,82.8,'original overwrites authored spawn with integrated race position');
 assert.notEqual(a.P.z,-73.5);assert(Number.isNaN(a.rivalSpeed));assert(Number.isNaN(a.rivalWheel));assert(a.RV.some(Number.isNaN));
 assert.equal(b.M.step,4);assert.equal(b.M.r,3);assert.equal(b.M.rd,false);assert.deepEqual(b.P,{x:82.8,z:-73.5,vx:0,vz:0});
 assert.equal(b.yaw,Math.PI/2);assert.equal(b.pitch,0);assert.equal(b.cam,70);assert.deepEqual([...b.PR,b.parkYaw],[88,2,-74.5,Math.PI/2]);assert.equal(b.rivalVisible,false);assert(Number.isFinite(b.rivalSpeed));assert(Number.isFinite(b.rivalWheel));assert(b.RV.every(Number.isFinite));assert.deepEqual(a.events,b.events);
});
test('ordinary mounted and nonfinal winning frames stay exactly identical',()=>{for(const round of [0,1,2])assert.deepEqual(run(src,round,false),run(orig,round,false));for(const round of [0,1])assert.deepEqual(run(src,round,true),run(orig,round,true));for(const round of [0,1,2])assert.deepEqual(run(src,round,true,false),run(orig,round,true,false));});

if(process.env.CHARIOT_FINAL_BASELINE)test('negative control matches exact previously committed source',()=>{const prev=fs.readFileSync(path.join(process.env.CHARIOT_FINAL_BASELINE,'src/missions/mission-06.js'),'utf8');assert.equal(orig,prev);assert.deepEqual(run(prev),run(orig));});
