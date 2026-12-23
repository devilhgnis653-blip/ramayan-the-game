const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),T=require('../vendor/three-r128.min.js');
const src=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-04.js'),'utf8'),block=src.slice(src.indexOf('const humanGeo='),src.indexOf('const guru=human'));
const unshared=block.slice(block.indexOf('function human(o)')).replaceAll('humanGeo.eye','new T.SphereGeometry(.018,5,4)').replaceAll('humanGeo.robe','new T.CylinderGeometry(.2,.34,.9,10)').replaceAll('humanGeo.torso','new T.CylinderGeometry(.19,.23,.45,10)').replaceAll('humanGeo.head','new T.SphereGeometry(.14,10,8)').replaceAll('humanGeo.arm','new T.CylinderGeometry(.045,.04,.5,6).translate(0,-.25,0)');
function construct(factory){
 const mat=(c,r=.9,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r},o)),skin=mat(0xa87048,.8),ctx=vm.createContext({T,mat,skin});
 vm.runInContext(factory,ctx);
 const result=vm.runInContext('Array.from({length:12},(_,i)=>human({cl:0x100000+i*137,sw:i%2?0x9a7030:undefined,hr:0x111111+i*27}))',ctx),geos=new Set(),rows=[];
 for(const [i,h] of result.entries()){h.g.position.set(i,.1,-i);h.g.scale.setScalar(.75+i*.03);h.ra.rotation.x=i*.2;h.la.rotation.z=-i*.14;h.up.rotation.y=i*.07;h.g.updateMatrixWorld(true);
  h.g.traverse(o=>{if(!o.isMesh)return;geos.add(o.geometry);rows.push({matrix:o.matrixWorld.toArray(),attributes:Object.fromEntries(Object.entries(o.geometry.attributes).map(([k,v])=>[k,Array.from(v.array)])),index:Array.from(o.geometry.index.array),groups:o.geometry.groups,material:{color:o.material.color.getHex(),roughness:o.material.roughness,metalness:o.material.metalness,side:o.material.side}})});
 }
 const bytes=[...geos].reduce((n,g)=>n+Object.values(g.attributes).reduce((a,b)=>a+b.array.byteLength,0)+g.index.array.byteLength,0);
 return {rows,geometryCount:geos.size,bytes};
}
test('actual human primitive factory shares only 5 immutable geometries, preserves every independently posed mesh attribute/material/transform',()=>{
 const a=construct(unshared),b=construct(block);assert.deepEqual(a.rows,b.rows);assert.equal(a.rows.length,96);assert.equal(a.geometryCount,84);assert.equal(b.geometryCount,5);assert(b.bytes<a.bytes);console.log('HUMAN FIXTURE GEOMETRY',a.geometryCount,b.geometryCount,'source bytes',a.bytes,b.bytes);
});
if(process.env.HUMAN_GEOMETRY_BASELINE)test('unshared factory is exact previously committed human source',()=>{const s=fs.readFileSync(path.join(process.env.HUMAN_GEOMETRY_BASELINE,'src/missions/mission-04.js'),'utf8');assert.equal(unshared,s.slice(s.indexOf('function human(o)'),s.indexOf('const guru=human')));});
