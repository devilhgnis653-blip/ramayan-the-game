const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),T=require('../vendor/three-r128.min.js');
const world=fs.readFileSync(path.join(root,'src/core/world.js'),'utf8'),mission=fs.readFileSync(path.join(root,'src/missions/mission-13.js'),'utf8');
const terrain=world.slice(world.indexOf('const sm='),world.indexOf('// Authored terrain height'));
const route=mission.slice(mission.indexOf('const DEC='),mission.indexOf('/* ---- South terrain'));
const block=mission.slice(mission.indexOf('{const X0=-66'),mission.indexOf('/* ---- Jungle:'));
const legacy=block.replace(/\/\/ Exact immutable[^\n]*\nlet rowZ[^\n]*\n/,'').replace(/if\(!Object.is\(rowZ,z\)\)\{[^\n]*\}\nconst dk=[^\n]*;\n/,'const dk=DKf(z),d=pd(x,z)+Math.sin(x*1.3)*Math.sin(z*1.1)*.5,k=sm(1.6,3.4,d),n=.5+.5*Math.sin(x*.4)*Math.sin(z*.37),c=1-sm(13,24,Math.hypot(x-TX,z-TZ));\n');
function load(mesh){
 const counts={hypot:0,sin:0,cos:0},math=Object.create(Math);for(const k of Object.keys(counts))math[k]=(...a)=>{counts[k]++;return Math[k](...a)};
 let geo;const ctx=vm.createContext({Math:math,T,gt:new T.Texture(),sc:{},addTerrainTiles:(t,g,v)=>{geo=v}});
 vm.runInContext(terrain+';const PI=Math.PI,TX=HX13,TZ=HZ13,GX=GX13,GZ=GZ13;'+route,ctx);
 for(const k of Object.keys(counts))counts[k]=0;
 vm.runInContext(mesh,ctx);return {geo,counts};
}
test('M13 authored terrain exact row color terms and bounded tint',()=>{
 const old=load(legacy),next=load(block);
 assert.equal(next.geo.attributes.position.count,58022);
 for(const k of Object.keys(old.geo.attributes))assert.deepEqual(Buffer.from(next.geo.attributes[k].array.buffer),Buffer.from(old.geo.attributes[k].array.buffer),k);
 assert.deepEqual(Buffer.from(next.geo.index.array.buffer),Buffer.from(old.geo.index.array.buffer));
 console.log('M13 terrain counts',old.counts,next.counts);
 assert(next.counts.hypot<old.counts.hypot-57000);
 assert.equal(old.counts.sin-next.counts.sin,2*(58022-433));
 assert.equal(next.counts.cos,old.counts.cos);
});
test('M13 tint retains signed-zero, radius, margin and nonfinite semantics',()=>{
 const ctx=vm.createContext({Math});vm.runInContext(terrain,ctx);
 const offsets=[-Infinity,-1e308,-25.00001,-25,-24.00001,-24,-13,-0,0,13,24,24.00001,25,25.00001,1e308,Infinity,NaN];
 for(const dx of offsets)for(const dz of offsets){ctx.dx=dx;ctx.dz=dz;const [a,b]=vm.runInContext('[1-sm(13,24,Math.hypot(dx,dz)),1-radialBlend(13,24,dx,dz)]',ctx);assert(Object.is(a,b));}
});
