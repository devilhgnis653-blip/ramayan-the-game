const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync(new URL('../src/missions/mission-03.js','file://'+__filename),'utf8');
const motion=src.slice(src.indexOf('if(M.live){const sp='),src.indexOf('F.sk=Math.max'));
const unsafe=motion.replace('if(d>0){F.x+=dx/d*sp*dt;F.z+=dz/d*sp*dt}', 'F.x+=dx/d*sp*dt;F.z+=dz/d*sp*dt;');
const make=s=>new Function('P','F','M','CX','CZ','dt','const dx=P.x-F.x,dz=P.z-F.z,d=Math.hypot(dx,dz);if(true){'+s+';return [F.x,F.z]');
const candidate=make(motion),legacy=make(unsafe);
test('same-position NPC/player does not poison scene or tracked collider; old movement evaluated 0/0',()=>{
 const p={x:11,z:22},f={...p},bad={...p};
 assert(legacy(p,bad,{live:true},10,20,.016).every(Number.isNaN));
 assert.deepEqual(candidate(p,f,{live:true},10,20,.016),[11,22]);
 assert.deepEqual(candidate(p,f,{live:true},10,20,.016),[11,22]);
 // Player moves away; ordinary finite motion resumes next tick.
 p.x+=.01;const a=candidate(p,f,{live:true},10,20,.016);
 assert(a.every(Number.isFinite));assert.notEqual(a[0],11);
});
test('nonzero offsets, paused rounds and ring bounds retain exact authored movement',()=>{
 for(const d of [.000001,.2,1.49,1.5,2.69,2.7,2.700001,3,15])for(let angle=0;angle<16;angle++){
  const f={x:10+1.9*Math.cos(angle),z:20+1.9*Math.sin(angle)},p={x:f.x+d*Math.cos(angle*.3),z:f.z+d*Math.sin(angle*.3)};
  for(const live of [true,false]){
   const a={...f},b={...f};
   assert.deepEqual(candidate(p,a,{live},10,20,.05),legacy(p,b,{live},10,20,.05));
  }
 }
});
test('actual M3 animation leaves collider and visible fighter position finite at the overlap',()=>{
 const anim=src.slice(src.indexOf('function anim('),src.indexOf("addEventListener('keydown'",src.indexOf('function anim(')));
 const vec=()=>({x:0,y:0,z:0,set(x,y,z){Object.assign(this,{x,y,z})},lerpVectors(a,b,k){this.set(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,a.z+(b.z-a.z)*k)}});
 const obj=()=>({rotation:vec(),position:vec(),visible:false}),F={x:11,z:22,ty:0,sk:0,stun:0,a:0,l:0,k:0,g:obj(),ra:obj(),la:obj(),up:obj(),shd:obj(),warn:obj()},P={x:11,z:22},CF=[F.x,F.z,.5];
 const M={on:true,step:4,live:true,got:true,r:0,hp:3},fpS=obj(),fpD=obj(),bm={material:{opacity:0}},nodes={},$=id=>nodes[id]??={style:{}};
 const run=new Function('M','P','F','CF','fpS','fpD','bm','$','const CX=10,CZ=20,KY=2,dy=[],sA={x:0,y:0,z:0},sB={x:1,y:1,z:1},isTouch=true,blk=()=>false;let st="guard",t3=1,swt=0,bkv=0;'+anim+'\nreturn anim')(M,P,F,CF,fpS,fpD,bm,$);
 run(0,.016);
 assert.deepEqual(CF,[11,22,.5]);assert.deepEqual([F.g.position.x,F.g.position.y,F.g.position.z],[11,2,22]);
 assert.equal(F.g.visible,true);
 P.x+=.1;run(.016,.016);
 assert(CF.every(Number.isFinite));assert.notEqual(CF[0],11);assert.equal(F.g.position.x,CF[0]);assert.equal(F.g.position.z,CF[1]);
});
