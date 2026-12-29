const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),T=require('../vendor/three-r128.min.js');
const world=fs.readFileSync(path.join(root,'src/core/world.js'),'utf8'),mission=fs.readFileSync(path.join(root,'src/missions/mission-14.js'),'utf8');
const terrain=world.slice(world.indexOf('const sm='),world.indexOf('// Authored terrain height'));
const route=mission.slice(mission.indexOf('const PT='),mission.indexOf('/* ---- Terrain:'));
const block=mission.slice(mission.indexOf('{const X0=20'),mission.indexOf('/* ---- Sookha Dandaka'));
const oldblock=block.replace(/\/\/ All vertices[^\n]*\n\/\/ Use exact[^\n]*\nlet rowZ[^\n]*\n/,'').replace(/if\(!Object.is\(rowZ,z\)\)\{[^\n]*\}\nconst n=[^\n]*;\n/,'const dr=sm(1100,1880,z),sx=sm(1895,1950,z),n=.5+.5*Math.sin(x*.4)*Math.sin(z*.37),dd=Math.abs(x-PX14(z))*.82+Math.sin(x*1.3)*Math.sin(z*1.1)*.5,k=sm(1.6,3.4,dd),lr=1-radialBlend(14,34,x-LX0,z-LZ0);\n');
function load(mesh){
 const counts={hypot:0,sin:0,cos:0},math=Object.create(Math);for(const k of Object.keys(counts))math[k]=(...a)=>{counts[k]++;return Math[k](...a)};
 let geo;const context=vm.createContext({Math:math,T,gt:new T.Texture(),G:{},addTerrainTiles:(t,g,v)=>{geo=v}});
 vm.runInContext(terrain+';const PI=Math.PI,Z0=1068,ZE=LZ14,GZ=GZ14,FT=FOOT;'+route,context);
 for(const k of Object.keys(counts))counts[k]=0;
 vm.runInContext(mesh,context);return {geo,counts};
}
test('M14 actual terrain color grid reuses exact immutable row values',()=>{
 const old=load(oldblock),next=load(block);
 assert.equal(next.geo.attributes.position.count,65405);
 for(const k of Object.keys(old.geo.attributes))assert.deepEqual(Buffer.from(next.geo.attributes[k].array.buffer),Buffer.from(old.geo.attributes[k].array.buffer),k);
 assert.deepEqual(Buffer.from(next.geo.index.array.buffer),Buffer.from(old.geo.index.array.buffer));
 console.log('M14 terrain counts',old.counts,next.counts);
 assert.equal(next.counts.hypot,old.counts.hypot);assert.equal(next.counts.cos,old.counts.cos);
 assert(next.counts.sin<old.counts.sin*.8);
});

test('M14 cave tint avoids remote distances without changing authored terrain',()=>{
 const legacy=block.replace('lr=1-radialBlend(14,34,x-LX0,z-LZ0)','lr=1-sm(14,34,Math.hypot(x-LX0,z-LZ0))');
 const old=load(legacy),next=load(block);
 assert.equal(next.geo.attributes.position.count,65405);
 for(const k of Object.keys(old.geo.attributes))assert.deepEqual(Buffer.from(next.geo.attributes[k].array.buffer),Buffer.from(old.geo.attributes[k].array.buffer),k);
 assert.deepEqual(Buffer.from(next.geo.index.array.buffer),Buffer.from(old.geo.index.array.buffer));
 console.log('M14 cave tint counts',old.counts,next.counts);
 assert.equal(next.counts.sin,old.counts.sin);assert.equal(next.counts.cos,old.counts.cos);
 assert.equal(old.counts.hypot,130810);assert.equal(next.counts.hypot,66189);
 const ctx=vm.createContext({Math});vm.runInContext(terrain,ctx);
 const offsets=[-Infinity,-1e308,-35.000001,-35,-34.000001,-34,-14,-0,0,14,34,34.000001,35,35.000001,1e308,Infinity,NaN];
 for(const dx of offsets)for(const dz of offsets){ctx.dx=dx;ctx.dz=dz;const [a,b]=vm.runInContext('[1-sm(14,34,Math.hypot(dx,dz)),1-radialBlend(14,34,dx,dz)]',ctx);assert(Object.is(a,b));}
});
