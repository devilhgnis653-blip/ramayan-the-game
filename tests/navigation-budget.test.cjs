const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const loop=fs.readFileSync(new URL('../src/core/loop.js','file://'+__filename),'utf8');
const source=loop.slice(loop.indexOf('function setNavText('),loop.indexOf('function update(dt)'));
const old=source.replace(/let navVector,navArrowText,navArrowValue;\n/,'').replace(/function updateNavigationHud\(\)\{[\s\S]*? if\(started&&!won\)/,`function updateNavigationHud(){
 const dx=GX-P.x,dz=GZ-P.z;setNavText('ds',Math.round(Math.hypot(dx,dz))+' m');
 setNavText('cp',DIRS[Math.round((((-yaw*180/Math.PI)%360)+360)%360/45)%8]);
 $('ar').style.transform=\`rotate(\${-(Math.atan2(-dx,-dz)-yaw)}rad)\`;
 if(started&&!won)`);
function fixture(code,normalize){
 let hypot=0,atan=0,writes=0,transform='';const math=Object.create(Math);
 math.hypot=(...a)=>{hypot++;return Math.hypot(...a)};math.atan2=(...a)=>{atan++;return Math.atan2(...a)};
 const style={get transform(){return transform},set transform(v){writes++;if(v.includes('NaN')||v.includes('Infinity'))return;transform=normalize?v.replace(/(-?\d+\.\d+)rad/,(_,n)=>Number(n).toFixed(6)+'rad'):v}};
 const nodes={ds:{},cp:{},tm:{},ar:{style}};
 const ctx=vm.createContext({Math:math,$:id=>nodes[id],P:{x:0,z:0},GX:20,GZ:25,yaw:0,started:true,won:false,t0:0,performance:{now:()=>61000},DIRS:['N','NE','E','SE','S','SW','W','NW']});
 vm.runInContext(code,ctx);return{ctx,style,run:()=>vm.runInContext('updateNavigationHud()',ctx),counts:()=>[hypot,atan,writes],snapshot:()=>[nodes.ds.textContent,nodes.cp.textContent,nodes.tm.textContent,style.transform]};
}
test('stationary navigation avoids duplicate distances, bearings and CSS transforms, repairs externally changed arrows',()=>{
 for(const normalized of [false,true]){
  const a=fixture(source,normalized),b=fixture(old,normalized);
  for(let i=0;i<60;i++){a.run();b.run();assert.deepEqual(a.snapshot(),b.snapshot())}
  assert.deepEqual(b.counts(),[60,60,60]);assert.deepEqual(a.counts(),[1,1,1]);
  for(const [x,z,yaw] of [[1,2,0],[1,2,.123],[1,2,.123],[20,25,-0],[20,25,Math.PI],[-0,0,0],[Infinity,0,0],[NaN,0,0],[1,2,.123]]){
   for(const f of [a,b]){f.ctx.P.x=x;f.ctx.P.z=z;f.ctx.yaw=yaw;f.run()}
   assert.deepEqual(a.snapshot(),b.snapshot());
  }
  for(const f of [a,b]){f.style.transform='rotate(0rad)';f.run()}
  assert.deepEqual(a.snapshot(),b.snapshot());
 }
});

