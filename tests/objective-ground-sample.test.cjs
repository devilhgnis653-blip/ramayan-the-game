const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=process.env.OBJECTIVE_GROUND_BASELINE||path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const world=read('src/core/world.js');
const shape=world.slice(world.indexOf('const sm='),world.indexOf('// Authored terrain height'));
const sample=world.slice(world.indexOf('function createPlayerGroundSample'),world.indexOf('const playerGround='));
const {H:terrain,createPlayerGroundSample}=new Function(shape+'\n'+sample+'\nreturn {H,createPlayerGroundSample}')();
const missions=[2,3,4,5,6,7,8,9,10,12,13,14];
const calls=missions.map(n=>{
 const source=read('src/missions/mission-'+String(n).padStart(2,'0')+'.js');
 const expressions=[...source.matchAll(/bm\.position\.set\(([^\n]*?\+20,[^\n]*?\))/g)].map(m=>m[0]).filter(e=>/\b(?:H|objectiveGround)\(/.test(e));
 // M4 reads the terrain at the same point and guards only the live beacon's position write.
 if(n===4){const guarded=source.match(/^const y=objectiveGround[^\n]*,p=bm\.position;\nif\([^\n]*\)p\.set\([^\n]*?\)/m);if(guarded)expressions.push(guarded[0])}
 assert.equal(expressions.length,1,'one navigation terrain call in M'+n);
 return new Function('H','objectiveGround','bm','t','tg','YX','YZ',expressions[0]);
});
test('actual mission marker placement avoids repeated terrain evaluations without interfering with player terrain reads',()=>{
 let count=0;const H=(x,z)=>{count++;return terrain(x,z)},objectiveGround=createPlayerGroundSample(H);
 const playerGround=createPlayerGroundSample(terrain),bm={position:{set(...v){this.v=v;[this.x,this.y,this.z]=v}}};
 calls.forEach((placement,i)=>{
  const point=[-500+i*42.125,-145+i*79.25];const X=missions[i]===10?84:0,Z=missions[i]===10?-105:0;
  for(let frame=0;frame<60;frame++){
   // The player moves on every frame while the current objective stays fixed.
   playerGround(point[0]+frame*.125,point[1]-frame*.35);
   bm.position.v=[999,999,999];Object.assign(bm.position,{x:999,y:999,z:999});
   placement(H,objectiveGround,bm,point,point,84,-105);
   const x=point[0]+X,z=point[1]+Z;
   assert.deepEqual(bm.position.v,[x,terrain(x,z)+20,z]);
  }
 });
 assert.equal(count,12,'720 old terrain evaluations, one for each distinct objective now');
});
test('marker height remains exact across movement, teleports, boundary coordinates and signed zero',()=>{
 let count=0;const H=(x,z)=>{count++;return terrain(x,z)},objectiveGround=createPlayerGroundSample(H);
 const points=[[0,0],[-0,0],[0,-0],[-0,-0],[-925,-95],[-923,-113],[150,828],[150,1052],[950,2355],[1110,2400],[-140,700],[880,2200],[-25,-162],[NaN,1],[1,Infinity]];
 for(let i=0;i<180;i++)points.push([-40+i*.1234567,-42+Math.sin(i*.1)*2]);
 const bm={position:{set(...v){this.v=v;[this.x,this.y,this.z]=v}}};
 for(const point of points){
  calls[0](H,objectiveGround,bm,point,point,84,-105);
  assert.deepEqual(bm.position.v,[point[0],terrain(...point)+20,point[1]]);
  calls[0](H,objectiveGround,bm,point,point,84,-105);
  assert.deepEqual(bm.position.v,[point[0],terrain(...point)+20,point[1]]);
 }
 assert.equal(count,points.length);
 assert(world.includes('const objectiveGround=createPlayerGroundSample(H);'));
});
