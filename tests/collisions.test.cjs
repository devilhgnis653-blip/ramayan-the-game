const assert=require('node:assert/strict'),test=require('node:test');
const {ColliderList,OrderedCollisionGrid}=require('../src/core/collisions.js');
function brute(circles,x,z){for(const c of circles){const ax=x-c[0],az=z-c[1],r=c[2]+.4,d2=ax*ax+az*az;if(d2<r*r){const d=Math.sqrt(d2)||.001;x=c[0]+ax/d*r;z=c[1]+az/d*r}}return[x,z]}
function equal(grid,cols,x,z){const a=grid.resolve(x,z);assert.deepEqual(a.slice(0,2),brute(cols,x,z));return a}
test('exact order, chained corrections and cell boundaries',()=>{
 const cols=new ColliderList([-.2,0,1.5],[-2,0,3],[3.8,0,1.2],[8,0,3],[-8,0,.6],[0,0,.1],[-8,-8,3.6]);
 for(const size of[.5,2,8,16]){
  const g=new OrderedCollisionGrid(cols,size);
  for(let x=-15;x<=15;x+=.25)for(const z of[-8,-.5,0,.01,.4,7.999999999,8])equal(g,cols,x,z);
  equal(g,cols,8-(3+.4),0);equal(g,cols,-8+(.6+.4),0)
 }
});
test('moving centers, push/splice and re-add order match the legacy solver',()=>{
 const fighter=[1e5,1e5,.5],barrier=[1,0,1],rock=[2,0,2];
 const cols=new ColliderList([0,0,.2],fighter,barrier,[3,0,.5]);
 cols.trackMoving(fighter);const g=new OrderedCollisionGrid(cols);
 equal(g,cols,.4,0);const builds=g.rebuilds;fighter[0]=.5;fighter[1]=0;
 equal(g,cols,.4,0);assert.equal(g.rebuilds,builds);
 cols.splice(cols.indexOf(barrier),1);cols.push(rock);equal(g,cols,1.1,0);assert.equal(g.rebuilds,builds+1);
 cols.splice(cols.indexOf(rock),1);cols.push(barrier);equal(g,cols,1.1,0);assert.equal(g.rebuilds,builds+2);
 fighter[0]=800;fighter[1]=-750;equal(g,cols,800.1,-750.2);
});
test('seeded dense world and 20x-style movement substeps preserve exact coordinates',()=>{
 let seed=1234;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const cols=new ColliderList();for(let i=0;i<6501;i++)cols.push([rand()*2400-1100,rand()*2800-250,rand()*4.8+.1]);
 // Additional packed wall / overlapping circles challenge ordering.
 for(let i=0;i<80;i++)cols.push([20+i*.22,-17,1.25]);
 const g=new OrderedCollisionGrid(cols);let checks=0,queries=0;
 for(let i=0;i<450;i++){const c=cols[i*13%cols.length],a=equal(g,cols,c[0]+rand()*4-2,c[1]+rand()*4-2);checks+=a[2];queries++}
 let x=12,z=-17.1;
 for(let i=0;i<160;i++){const a=equal(g,cols,x+.3,z+(i%2?.01:-.01));x=a[0];z=a[1];checks+=a[2];queries++}
 assert(checks<queries*cols.length*.05);
});
