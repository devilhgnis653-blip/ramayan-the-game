const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const root=require('node:path').resolve(__dirname,'..'),read=(n,dir='src/missions')=>fs.readFileSync(require('node:path').join(root,dir,'mission-'+String(n).padStart(2,'0')+'.js'),'utf8');
const functionLine=(s,n)=>{const l=s.split('\n').find(x=>x.startsWith('function '+n+'('));assert(l);return l};
function m5State(){const meshes=Array.from({length:3},()=>({life:.96,m:{visible:true}})),ui={},ctx={M:{on:true,live:true,bow:true,rd:true,waiting:'next'},draw:true,pow:.8,cd:.2,kick:.6,pull:.39,FR:meshes,clear(){ctx.cleared=true},FB:{visible:true},bm:{visible:true},$:id=>ui[id]??=( {style:{}}),HZ:{g:{position:{set(){}}}},HP:[8,3],H:()=>7};return {ctx,meshes}}
function m6State(){const obstacles=Array.from({length:2},()=>({on:true,hit:true,life:2.2,g:{visible:true}})),ctx={M:{rd:true},bm:{visible:true},RV_:{g:{visible:true}},ckM:[{emissiveIntensity:.9}],OB:obstacles,cam:{fov:75,updateProjectionMatrix(){}},setPark(){ctx.parked=true}};return {ctx,obstacles}}
test('M5 exit clears pending charge/cooldown and visible fragments; all pool state reusable on normal re-entry',()=>{
 const {ctx,meshes}=m5State();vm.runInNewContext(functionLine(read(5),'stop')+'\nstop()',ctx);assert.deepEqual(ctx.M,{on:false,live:false,bow:false,rd:false,waiting:''});assert.equal(ctx.draw,false);for(const k of ['pow','cd','kick','pull'])assert.equal(ctx[k],0,k);assert(meshes.every(x=>x.life===0&&!x.m.visible));assert(ctx.cleared);assert(!ctx.FB.visible&&!ctx.bm.visible);
});
test('M6 rider exit deactivates already-hidden knocked obstacle timers, preventing stale off-mission work',()=>{
 const {ctx,obstacles}=m6State();vm.runInNewContext(functionLine(read(6),'stopRider')+'\nstopRider()',ctx);assert(!ctx.M.rd&&!ctx.bm.visible&&!ctx.RV_.g.visible);assert(obstacles.every(o=>!o.on&&!o.hit&&o.life===0&&!o.g.visible));assert.equal(ctx.cam.fov,70);assert(ctx.parked);
});
test('M5 touch tutorial reflects existing touch controls, desktop tutorial unchanged',()=>{
 const line=read(5).split('\n').find(l=>l.includes('left stick aage'));
 const expr=line.split("say(SN,")[1].split(",16000)")[0];
 const touch=vm.runInNewContext(expr,{isTouch:true}),desk=vm.runInNewContext(expr,{isTouch:false});
 assert(touch.includes('left stick')&&touch.includes('🏹 dabaye rakho')&&touch.includes('right-side swipe'));
 assert(desk.includes('W / S')&&desk.includes('F / Space / mouse'));
});
// Historical negative controls are optional exact pre-fix exported source.
if(process.env.RIDER_BASELINE){
 test('exact prior M5 and M6 stop handlers reproduce residual fragment and obstacle state',()=>{
  const base=(n)=>fs.readFileSync(require('node:path').join(process.env.RIDER_BASELINE,'src/missions','mission-0'+n+'.js'),'utf8');
  const m5=m5State();vm.runInNewContext(functionLine(base(5),'stop')+'\nstop()',m5.ctx);assert(m5.meshes.every(f=>f.life>0&&f.m.visible));assert(m5.ctx.cd>0&&m5.ctx.pull>0);
  const m6=m6State();vm.runInNewContext(functionLine(base(6),'stopRider')+'\nstopRider()',m6.ctx);assert(m6.obstacles.every(o=>!o.g.visible&&o.hit&&o.life>0));
  const legacyLine=base(5).split('\n').find(l=>l.includes('Dhanush stand')&&l.includes('16000'))||base(5).split('\n').find(l=>l.includes('F / Space / mouse dabaye rakho')&&l.includes('16000'));
  const currentLine=read(5).split('\n').find(l=>l.includes('left stick aage'));
  const expr=l=>l.split('say(SN,')[1].split(',16000)')[0];
  assert.equal(vm.runInNewContext(expr(legacyLine),{isTouch:false}),vm.runInNewContext(expr(currentLine),{isTouch:false}));
 });
}

test('M6 touch mount and normal retry directions match actual left-stick steering; desktop and custom retry text unchanged',()=>{
 const mount=read(6).split('\n').find(l=>l.includes('Rath par sawar!')),expr=mount.split('say(SN,')[1].split(',15000)')[0];
 const touch=vm.runInNewContext(expr,{isTouch:true}),desk=vm.runInNewContext(expr,{isTouch:false});
 assert(touch.includes('Left stick aage')&&touch.includes('peeche')&&touch.includes('daayen/baayen'));assert(desk.includes('<b>W</b>')&&desk.includes('<b>A / D</b>'));
 const line=functionLine(read(6),'roundFail').split('say(SN,')[1].split(',6500)')[0];
 assert(vm.runInNewContext(line,{isTouch:true,r:null}).includes('Left stick aage'));
 assert(vm.runInNewContext(line,{isTouch:false,r:null}).includes('W se gati'));
 for(const isTouch of [true,false])assert.equal(vm.runInNewContext(line,{isTouch,r:'custom retry'}),'custom retry');
 if(process.env.M6_GUIDANCE_BASELINE){
  const bas=fs.readFileSync(require('node:path').join(process.env.M6_GUIDANCE_BASELINE,'src/missions/mission-06.js'),'utf8');
  const oldMount=bas.split('\n').find(l=>l.includes('Rath par sawar!')).split('say(SN,')[1].split(',15000)')[0];
  const oldRetry=functionLine(bas,'roundFail').split('say(SN,')[1].split(',6500)')[0];
  assert.equal(desk,vm.runInNewContext(oldMount,{}));assert.equal(vm.runInNewContext(line,{isTouch:false,r:null}),vm.runInNewContext(oldRetry,{r:null}));
  assert(!vm.runInNewContext(oldRetry,{r:null}).includes('Left stick'));
 }
});
