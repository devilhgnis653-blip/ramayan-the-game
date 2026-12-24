const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const loop=fs.readFileSync(new URL('../src/core/loop.js','file://'+__filename),'utf8');
const source=loop.slice(loop.indexOf('function setNavText('),loop.indexOf('function update(dt)'));
function fixture(){
 const writes={ds:0,cp:0,tm:0},nodes={ar:{style:{}}},values={};
 for(const id of Object.keys(writes))nodes[id]={get textContent(){return values[id]??''},set textContent(v){writes[id]++;values[id]=v}};
 const ctx=vm.createContext({$:id=>nodes[id],P:{x:0,z:0},GX:20,GZ:25,yaw:0,started:true,won:false,t0:0,time:200,performance:{now:()=>ctx.time},DIRS:['N','NE','E','SE','S','SW','W','NW']});
 vm.runInContext(source,ctx);return{ctx,nodes,writes,values,tick:()=>vm.runInContext('updateNavigationHud()',ctx),clear:()=>{for(const k of Object.keys(writes))writes[k]=0}};
}
test('stable common HUD omits redundant text writes while retaining changed navigation and time',()=>{
 const f=fixture();f.tick();assert.deepEqual(f.values,{ds:'32 m',cp:'N',tm:'0:00'});f.clear();
 for(let i=0;i<60;i++)f.tick();assert.deepEqual(f.writes,{ds:0,cp:0,tm:0});
 f.ctx.P.x=4;f.ctx.yaw=-Math.PI/2;f.ctx.time=61000;f.tick();
 assert.deepEqual(f.values,{ds:'30 m',cp:'E',tm:'1:01'});assert.deepEqual(f.writes,{ds:1,cp:1,tm:1});
 assert.equal(f.nodes.ar.style.transform,'rotate('+(-(Math.atan2(-16,-25)+Math.PI/2))+'rad)');
 f.clear();f.ctx.won=true;f.ctx.time=65000;f.tick();assert.equal(f.values.tm,'1:01');assert.equal(f.writes.tm,0);
 f.ctx.won=false;f.ctx.started=false;f.tick();assert.equal(f.writes.tm,0);
 f.ctx.started=true;f.tick();assert.equal(f.values.tm,'1:05');assert.equal(f.writes.tm,1);
});
test('externally replaced label is repaired on next frame without a stale cache',()=>{
 const f=fixture();f.tick();f.nodes.cp.textContent='--';f.clear();f.tick();assert.equal(f.values.cp,'N');assert.deepEqual(f.writes,{ds:0,cp:1,tm:0});
});
