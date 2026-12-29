const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),T=require('../vendor/three-r128.min.js');
const world=fs.readFileSync(path.join(root,'src/core/world.js'),'utf8'),mission=fs.readFileSync(path.join(root,'src/missions/mission-15.js'),'utf8');
const terrain=world.slice(world.indexOf('const sm='),world.indexOf('// Authored terrain height'));
const block=mission.slice(mission.indexOf('{const XA=330'),mission.indexOf('/* ---- Marg ke sookhe'));
const oldTerrain=terrain.replace(/const W15=.*?;\n/,'const W15=(x,z)=>{const r=Math.hypot(x-M15AX,z-M15AZ),d=Math.abs(z-PZ15(x)),o=Math.min(x<M15AX?Math.max(0,d-12):1e9,Math.max(0,r-44));return 17*sm(900,1000,x)*sm(0,14,o)*(1+.12*Math.sin(x*.31)*Math.cos(z*.27)+.08*Math.sin(x*.9+z*.7))};\n').replace(/const H15=.*?;\n/,'const H15=(x,z)=>{const h=H5(x,z),r=Math.hypot(x-M15AX,z-M15AZ),a=1-sm(36,48,r);return h+(M15AH+.15*Math.sin(x*.7)*Math.sin(z*.6)-h)*a+W15(x,z)};\n');
const oldBlock=block.replace(/\/\/ The immutable wall sample[^\n]*\n/,'').replace(/for\(let i=0;i<Pp.count;i\+\+\)\{[^\n]*\nconst [^\n]*;\n/,'for(let i=0;i<Pp.count;i++){const x=Pp.getX(i),z=Pp.getZ(i);Pp.setY(i,H(x,z));\nconst w=W15(x,z),n=.5+.5*Math.sin(x*.4)*Math.sin(z*.37),d=Math.abs(z-PZ15(x))*.82+Math.sin(x*1.3)*Math.sin(z*1.1)*.5,tr=1-sm(1.6,3.4,d),rk=sm(.4,7,w),ar=1-sm(32,46,Math.hypot(x-CX,z-CZ));\n');
function load(code,mesh){
 const counts={hypot:0,sin:0,cos:0},math=Object.create(Math);for(const k of Object.keys(counts))math[k]=(...a)=>{counts[k]++;return Math[k](...a)};
 let geo;const context=vm.createContext({Math:math,T,gt:new T.Texture(),G:{},addTerrainTiles:(t,g,v)=>{geo=v}});
 vm.runInContext(code+';const PI=Math.PI,CX=M15AX,CZ=M15AZ;',context);
 for(const k of Object.keys(counts))counts[k]=0;
 if(mesh)vm.runInContext(mesh,context);
 return {geo,counts,H:vm.runInContext('H',context),H15:vm.runInContext('H15',context),W15:vm.runInContext('W15',context)};
}
test('Mission 15 terrain shares wall/arena/path samples with exact geometry',()=>{
 const old=load(oldTerrain,oldBlock),next=load(terrain,block);
 assert.equal(next.geo.attributes.position.count,23166);
 for(const k of Object.keys(old.geo.attributes))assert.deepEqual(Buffer.from(next.geo.attributes[k].array.buffer),Buffer.from(old.geo.attributes[k].array.buffer),k);
 assert.deepEqual(Buffer.from(next.geo.index.array.buffer),Buffer.from(old.geo.index.array.buffer));
 console.log('M15 actual grid operation counts',old.counts,next.counts);
 assert(next.counts.hypot<old.counts.hypot*.65);
 assert(next.counts.sin<old.counts.sin);assert(next.counts.cos<old.counts.cos);
 for(const x of [0,880,880.0001,900,1000,1110,1158,1262,NaN,Infinity,-Infinity,-0])for(const z of [2200,2200.0001,2250,2400,2448,2640,NaN,Infinity,-Infinity,-0])for(const k of ['H','H15','W15'])assert(Object.is(next[k](x,z),old[k](x,z)),k+' '+x+','+z);
});
