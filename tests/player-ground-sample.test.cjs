const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const world=fs.readFileSync(new URL('../src/core/world.js','file://'+__filename),'utf8');
const shape=world.slice(world.indexOf('const sm='),world.indexOf('// Authored terrain height'));
const sample=world.slice(world.indexOf('function createPlayerGroundSample'),world.indexOf('const playerGround='));
function fixture(){
 const create=new Function(shape+'\n'+sample+'\nreturn {H,createPlayerGroundSample}')();
 let calls=0;const get=create.createPlayerGroundSample((x,z)=>{calls++;return create.H(x,z)});
 return {H:create.H,get,count:()=>calls};
}
test('exact player terrain caching omits repeated stationary/follower/camera evaluations across authored regions',()=>{
 const f=fixture(),points=[[0,0],[-25,-162],[84,-105],[-925,-95],[-923,-113],[150,828],[150,1052],[950,2355],[1110,2400],[-0,0]];
 let legacyCalls=0;
 for(const [x,z] of points)for(let frame=0;frame<60;frame++){
  // Simulate the common player ground use plus M5's rider and camera reads.
  for(let pass=0;pass<3;pass++){assert(Object.is(f.get(x,z),f.H(x,z)));legacyCalls++}
 }
 assert.equal(legacyCalls,1800);assert.equal(f.count(),points.length);
});
test('unrounded moving and teleported coordinates retain the exact ground and use one entry',()=>{
 const f=fixture();
 for(let i=0;i<240;i++){const x=-40+i*.1234567,z=-42+Math.sin(i*.1)*2;assert(Object.is(f.get(x,z),f.H(x,z)));assert(Object.is(f.get(x,z),f.H(x,z)));assert(Object.is(f.get(x,z),f.H(x,z)))}
 assert.equal(f.count(),240);
 // Revisiting earlier positions is a new sample. Tiny movement is not rounded.
 for(const [x,z] of [[-40,-42],[-40+1e-9,-42],[-40,-42]])assert(Object.is(f.get(x,z),f.H(x,z)));
 assert.equal(f.count(),243);
});
test('entry uses cache only for exact player ground; M5 still uses original terrain for target geometry',()=>{
 const loop=fs.readFileSync(new URL('../src/core/loop.js','file://'+__filename),'utf8'),m5=fs.readFileSync(new URL('../src/missions/mission-05.js','file://'+__filename),'utf8');
 assert(loop.includes('const g=playerGround(P.x,P.z)'));
 assert(m5.includes('cam.position.y=playerGround(P.x,P.z)+2.6'));
 assert(m5.includes('HZ.g.position.set(P.x,playerGround(P.x,P.z),P.z+.35)'));
 assert(m5.includes('gy=H(wx,wz)'));
});
