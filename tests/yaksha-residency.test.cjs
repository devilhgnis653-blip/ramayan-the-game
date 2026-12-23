const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),T=require(path.join(root,'vendor/three-r128.min.js')),src=read('src/missions/mission-15.js'),world=read('src/core/world.js'),m4=read('src/missions/mission-04.js');
const stripResidency=require('./yaksha-residency-source.cjs');
const prior=stripResidency(src);
const line=(s,needle)=>s.split('\n').find(x=>x.startsWith(needle));
const digest=a=>crypto.createHash('sha256').update(Buffer.from(a.buffer,a.byteOffset,a.byteLength)).digest('hex');
function snapshot(g){g.updateMatrixWorld(true);const out=[];g.traverse(o=>{const geo=o.geometry,m=o.material;out.push({type:o.type,visible:o.visible,local:o.matrix.toArray(),world:o.matrixWorld.toArray(),cast:o.castShadow,receive:o.receiveShadow,order:o.renderOrder,geo:geo?{type:geo.type,attributes:Object.fromEntries(Object.entries(geo.attributes).map(([k,a])=>[k,[a.itemSize,a.normalized,digest(a.array)]])),index:geo.index?digest(geo.index.array):null,groups:geo.groups.map(x=>({...x}))}:null,mat:m?{type:m.type,color:m.color?.getHex(),emissive:m.emissive?.getHex(),opacity:m.opacity,transparent:m.transparent,roughness:m.roughness,metalness:m.metalness,blending:m.blending,side:m.side,depthWrite:m.depthWrite,depthTest:m.depthTest,fog:m.fog,map:!!m.map}:null})});return out}
function fixture(source){const sc=new T.Scene(),ctx=vm.createContext({T,sc,cvs:()=>new T.Texture()});const a=world.indexOf('const sm='),b=world.indexOf('const inClear='),models=source.slice(source.indexOf('function yak('),source.indexOf('/* ---- Projectiles'));
const js=world.slice(a,b)+'\n'+line(m4,'const mat=')+'\n'+line(m4,'const sh=')+'\nconst PI=Math.PI,CX=M15AX,CZ=M15AZ;\n'+['const rs=','const G=','const wood=','const mesh=','const put=','const clampT=','const glowW=','const glow=','const A='].map(k=>line(source,k)).join('\n')+'\nconst FLG=[],bnT=new T.Texture();\n'+line(source,'const bnM=')+'\n'+line(source,'const bnG=')+'\n'+models+'\n'+`globalThis.state=()=>({G,EN,CAP,FLG,wood,dkw,stone,stoneD,bone,blk,iron,metal,gold,glowW,bnT,bnG,bnM});globalThis.rebuild=buildEnemies;globalThis.nextRandom=rs;`;
vm.runInContext(js,ctx);return ctx;
}
function inspect(q){const s=q.state(),enemyRoots=new Set(s.EN.map(e=>e.m.g)),platforms=s.G.children.filter(o=>!enemyRoots.has(o));return {s,platforms,models:Array.from(s.EN,e=>({stats:Object.fromEntries(Object.entries(e).filter(([k])=>k!=='m')),mesh:snapshot(e.m.g)}))}};
function owned(s){const meshes=new Set(),privateMats=new Set(),shared=new Set([s.wood,s.dkw,s.stone,s.stoneD,s.bone,s.blk,s.iron,s.metal,s.gold,s.glowW,s.bnT,s.bnG,s.bnM]);for(const e of s.EN){e.m.g.traverse(o=>{if(o.isMesh)meshes.add(o.geometry);if(o.isSprite)shared.add(o.geometry);if(o.material&&!shared.has(o.material))privateMats.add(o.material)})}return{meshes,privateMats,shared}}
function watch(set){const events=new Map();for(const x of set){events.set(x,0);x.addEventListener('dispose',()=>events.set(x,events.get(x)+1))}return events}
function sum(m){return [...m.values()].reduce((a,b)=>a+b,0)}
test('real Three r128 rebuild keeps the original two platforms and exactly disposes retired model-only resources',()=>{
 const a=fixture(prior),b=fixture(src);let aa=inspect(a),bb=inspect(b);const model0=aa.models,platform0=aa.platforms.map(snapshot),kept=bb.platforms.slice();assert.deepEqual(bb.models,model0);assert.deepEqual(bb.platforms.map(snapshot),platform0);assert.equal(aa.platforms.length,2);assert.equal(bb.platforms.length,2);
 const allOld=[];let disposedG=0,disposedM=0;
 for(let i=0;i<6;i++){
   const ao=owned(aa.s),bo=owned(bb.s);assert.equal(ao.meshes.size,bo.meshes.size);assert.equal(ao.privateMats.size,bo.privateMats.size);
   for(const e of bb.s.EN){const local=new Set();e.m.g.traverse(o=>{if(o.isMesh)local.add(o.geometry)});assert.equal(e.m.ownedGeometries.size,local.size);for(const g of local)assert(e.m.ownedGeometries.has(g));for(const m of e.m.ownedMaterials)assert(bo.privateMats.has(m))}
   const oldA=watch(ao.meshes),oldB=watch(bo.meshes),oldAM=watch(ao.privateMats),oldBM=watch(bo.privateMats),sharedA=watch(ao.shared),sharedB=watch(bo.shared);const oldRoots=bb.s.EN.map(e=>e.m.g);allOld.push(...bo.meshes,...bo.privateMats);a.rebuild();b.rebuild();aa=inspect(a);bb=inspect(b);
   assert.equal(sum(oldA),0);assert.equal(sum(oldAM),0);assert.equal(sum(oldB),bo.meshes.size);assert.equal(sum(oldBM),bo.privateMats.size);assert([...oldB.values(),...oldBM.values()].every(x=>x===1));assert.equal(sum(sharedA),0);assert.equal(sum(sharedB),0);disposedG+=sum(oldB);disposedM+=sum(oldBM);
   assert(oldRoots.every(g=>g.parent===null));assert(!bb.s.EN.some(e=>oldRoots.includes(e.m.g)));assert.deepEqual(bb.models,aa.models);assert.deepEqual(bb.platforms,kept);assert.deepEqual(bb.platforms.map(snapshot),platform0);assert.equal(bb.s.CAP,bb.s.EN[6]);assert.equal(bb.s.EN.length,7);assert.equal(bb.s.FLG.length,2);assert.equal(aa.s.FLG.length,2*(i+2));assert.equal(aa.platforms.length,2*(i+2));
   const current=owned(bb.s);assert(!allOld.some(x=>current.meshes.has(x)||current.privateMats.has(x)));assert.equal(a.nextRandom(),b.nextRandom());
 }
 console.log(`six rebuilds: platform groups ${aa.platforms.length} -> ${bb.platforms.length}, flags ${aa.s.FLG.length} -> ${bb.s.FLG.length}, retired mesh geometries ${disposedG} and private materials ${disposedM} correctly disposed, shared resources untouched`);
});
if(process.env.YAKSHA_RESIDENCY_BASELINE)test('negative control exactly matches previous mission source',()=>assert.equal(prior,fs.readFileSync(path.join(process.env.YAKSHA_RESIDENCY_BASELINE,'src/missions/mission-15.js'),'utf8')));
