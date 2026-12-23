const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-10.js'),'utf8'),prior=src.replace('function stop(){M.on=false;M.step=0;M.dip=0;','function stop(){M.on=false;M.step=0;').replace('function cam_(){if(!M.on||M.dip<=0)return;','function cam_(){if(M.dip<=0)return;');
const line=(s,n)=>s.split('\n').find(l=>l.startsWith('function '+n+'('));
function run(source,{on=true,stop=false,dt=.05,dip=.5}={}){
 const ui={},M={on,step:3,dip,mv:false,burst:0},cam={rotation:{x:.2},position:{y:1.7}},ctx={M,cam,dt,$:id=>ui[id]??={style:{}},bm:{visible:true},VM:{visible:true},pt:{visible:true},L:{mv:true},started:true,won:false};
 const decay=source.split('\n').find(l=>l.startsWith('if(!M.on||!started||won)return;M.mv=false;'));assert(decay);
 vm.runInNewContext(line(source,'stop')+'\n'+line(source,'cam_')+'\nfunction decay(dt){'+decay+'}\n'+(stop?'stop();':'')+'decay(dt);cam_();',ctx);
 return {M,cam,ui,beam:ctx.bm.visible,vm:ctx.VM.visible,petals:ctx.pt.visible,mv:ctx.L.mv};
}
test('exit mid-pranam clears previously stale cross-mission camera dip and hides same UI',()=>{
 const a=run(prior,{stop:true}),b=run(src,{stop:true});assert.equal(a.M.on,false);assert.equal(a.M.dip,.5);assert.notEqual(a.cam.position.y,1.7);
 assert.equal(b.M.on,false);assert.equal(b.M.dip,0);assert.deepEqual(b.cam,{rotation:{x:.2},position:{y:1.7}});for(const k of ['ui','beam','vm','petals','mv'])assert.deepEqual(a[k],b[k]);
});
test('inactive camera guard ignores residual dip; active original decay and pose unchanged',()=>{
 const a=run(prior,{on:false}),b=run(src,{on:false});assert.notEqual(a.cam.position.y,1.7);assert.equal(b.cam.position.y,1.7);assert.equal(b.M.dip,.5);
 for(const dip of [0,.1,.5,1])for(const dt of [.01,.05])assert.deepEqual(run(src,{dip,dt}),run(prior,{dip,dt}));
});
if(process.env.FAREWELL_CAMERA_BASELINE)test('negative source exactly matches previous committed M10',()=>assert.equal(prior,fs.readFileSync(path.join(process.env.FAREWELL_CAMERA_BASELINE,'src/missions/mission-10.js'),'utf8')));
